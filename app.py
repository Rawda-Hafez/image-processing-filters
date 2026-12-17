"""
CS303 Vision Lab — FastAPI Backend
Serves the Minimal Studio Pro web interface and exposes REST endpoints
whose filter functions are loaded dynamically from CS303_Image_Processing_Project.ipynb.
"""

from __future__ import annotations

import base64
import io
import time
from pathlib import Path
from typing import Any

import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from PIL import Image
from pydantic import BaseModel, Field

import image_processor as ip

print(f"[CS303 Vision Lab] Loaded {ip.LOADED_CELL_COUNT} cells directly from {ip.NOTEBOOK_PATH.name}")


BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
STATIC_DIR.mkdir(exist_ok=True)

app = FastAPI(title="CS303 Vision Lab", version="1.0.0")


@app.middleware("http")
async def disable_local_cache(request, call_next):
    response = await call_next(request)
    if request.url.path == "/" or request.url.path.startswith("/static/"):
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
    return response


app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


class AnalyzeRequest(BaseModel):
    image_b64: str
    max_dim: int | None = 1000


class ProcessRequest(BaseModel):
    operation: str
    image1_b64: str
    image2_b64: str | None = None
    reference_b64: str | None = None
    params: dict[str, Any] = Field(default_factory=dict)


def _decode_b64_image(data_url: str, max_dim: int | None = None) -> np.ndarray:
    """Decode a base64 data URL (or raw base64 string) into a clean uint8 array."""
    raw = data_url.split(",", 1)[1] if "," in data_url else data_url
    try:
        img_bytes = base64.b64decode(raw)
        pil_img = Image.open(io.BytesIO(img_bytes))
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image data: {exc}") from exc

    if pil_img.mode in ("L", "1"):
        pil_img = pil_img.convert("L")
    elif pil_img.mode != "RGB":
        pil_img = pil_img.convert("RGB")

    if max_dim is not None and max(pil_img.size) > max_dim:
        pil_img.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)

    return np.array(pil_img, dtype=np.uint8)


def _encode_b64_png(arr: np.ndarray) -> str:
    """Encode a 2D/3D uint8 or bool array as a lossless base64 PNG data URL."""
    u8 = ip.to_uint8(arr)
    mode = "L" if u8.ndim == 2 else "RGB"
    pil_img = Image.fromarray(u8 if u8.ndim == 2 else u8[:, :, :3], mode=mode)
    buf = io.BytesIO()
    pil_img.save(buf, format="PNG")
    encoded = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/png;base64,{encoded}"


def _build_histogram_payload(arr: np.ndarray) -> dict[str, Any]:
    u8 = ip.to_uint8(arr)
    if u8.ndim == 2:
        return {"mode": "gray", "gray": ip.compute_histogram(u8).tolist()}
    hists = ip.compute_rgb_histograms(u8)
    return {
        "mode": "rgb",
        "r": hists["R"].tolist(),
        "g": hists["G"].tolist(),
        "b": hists["B"].tolist(),
    }


def _image_metadata(arr: np.ndarray) -> dict[str, Any]:
    u8 = ip.to_uint8(arr)
    if u8.ndim == 2:
        unique_count = len(np.unique(u8))
        img_type = "Binary" if unique_count <= 2 and set(np.unique(u8)).issubset({0, 255}) else "Grayscale"
    else:
        img_type = "RGB"
    return {
        "shape": list(u8.shape),
        "dtype": str(u8.dtype),
        "img_type": img_type,
        "min_val": int(u8.min()),
        "max_val": int(u8.max()),
        "hist": _build_histogram_payload(u8),
    }


def _parse_custom_kernel(text: str) -> np.ndarray:
    rows = [[float(v.strip()) for v in r.split(",") if v.strip()] for r in text.split(";") if r.strip()]
    kernel = np.array(rows, dtype=np.float64)
    if kernel.ndim != 2 or kernel.shape[0] != kernel.shape[1] or kernel.shape[0] % 2 == 0 or kernel.shape[0] < 3:
        raise ValueError("Custom kernel must be an odd square matrix (e.g., 3x3), rows separated by ';'.")
    return kernel


def _require_rgb(img: np.ndarray) -> None:
    if img.ndim != 3 or img.shape[2] < 3:
        raise HTTPException(status_code=400, detail="RGB color image is required for channel extraction.")


def _require_second_image(img2: np.ndarray | None) -> np.ndarray:
    if img2 is None:
        raise HTTPException(status_code=400, detail="Please load a 2nd image first for Blending or Subtraction.")
    return img2


def _format_matrix_preview(mat: np.ndarray, title: str) -> dict[str, Any]:
    """Format a 2D kernel or structuring element cleanly for frontend preview."""
    h, w = mat.shape
    display_title = title
    view = mat
    if h > 7 or w > 7:
        r0, c0 = h // 2 - 2, w // 2 - 2
        view = mat[r0:r0 + 5, c0:c0 + 5]
        display_title = f"{title} (center 5x5 of {h}x{w})"

    rows = []
    for row in view:
        formatted_row = []
        for v in row:
            fv = float(v)
            if abs(fv - round(fv)) < 1e-6:
                formatted_row.append(str(int(round(fv))))
            else:
                formatted_row.append(f"{fv:.3f}".rstrip("0").rstrip("."))
        rows.append(formatted_row)
    return {"title": display_title, "rows": rows}


def _build_rgb_quad(img1: np.ndarray, true_col: bool):
    """Build 2x2 composite image and individual panel payloads for all 3 RGB channels."""
    rgb = ip.to_uint8(img1[:, :, :3])
    planes, isolated = ip.extract_rgb_channels(rgb)
    if true_col:
        r_p, g_p, b_p = isolated
    else:
        r_p, g_p, b_p = (np.stack([ch, ch, ch], axis=-1) for ch in planes)

    top = np.concatenate([rgb, r_p], axis=1)
    bot = np.concatenate([g_p, b_p], axis=1)
    composite = np.concatenate([top, bot], axis=0)
    panels = [
        {"title": "Original RGB", "b64": _encode_b64_png(rgb)},
        {"title": "Red Channel", "b64": _encode_b64_png(r_p)},
        {"title": "Green Channel", "b64": _encode_b64_png(g_p)},
        {"title": "Blue Channel", "b64": _encode_b64_png(b_p)},
    ]
    return composite, panels


def _run_operation(op: str, img1: np.ndarray, img2: np.ndarray | None, p: dict[str, Any]):
    """Dispatch the requested image processing operation uniformly."""
    otsu_t: float | None = None
    kernel_preview: dict[str, Any] | None = None
    extra_panels: list[dict[str, str]] | None = None

    # 1. Image Basics
    if op == "gray_avg":
        out, label = ip.rgb_to_gray_average(img1), "RGB -> Grayscale (Average)"
    elif op == "gray_weighted":
        out, label = ip.rgb_to_gray_weighted(img1), "RGB -> Grayscale (Weighted)"
    elif op == "binary_manual":
        t = int(p.get("threshold", 128))
        out, label = ip.to_binary_manual(img1, t), f"Binary Threshold (T={t})"
    elif op in ("red_channel", "green_channel", "blue_channel"):
        _require_rgb(img1)
        idx_map = {"red_channel": (0, "Red"), "green_channel": (1, "Green"), "blue_channel": (2, "Blue")}
        idx, cname = idx_map[op]
        true_col = bool(p.get("true_color", True))
        out = ip.extract_single_channel(img1, idx, color_isolated=true_col)
        label = f"{cname} Channel ({'True RGB' if true_col else 'Intensity'})"
    elif op == "rgb_all_channels":
        _require_rgb(img1)
        true_col = bool(p.get("true_color", True))
        out, extra_panels = _build_rgb_quad(img1, true_col)
        label = f"All 3 RGB Channels ({'True RGB' if true_col else 'Intensity'})"

    # 2. Point Operations
    elif op == "point_add":
        c = float(p.get("constant", 60))
        out, label = ip.point_add(img1, c), f"Addition (+{c:g})"
    elif op == "point_subtract":
        c = float(p.get("constant", 60))
        out, label = ip.point_subtract(img1, c), f"Subtraction (-{c:g})"
    elif op == "point_multiply":
        f = float(p.get("factor", 1.6))
        out, label = ip.point_multiply(img1, f), f"Multiply (x{f:.2f})"
    elif op == "point_divide":
        d = max(0.1, float(p.get("divisor", 2.0)))
        out, label = ip.point_divide(img1, d), f"Divide (/{d:.2f})"
    elif op == "complement":
        out, label = ip.image_complement(img1), "Complement (255 - x)"
    elif op == "brightness":
        off = int(p.get("offset", 45))
        out, label = ip.adjust_brightness(img1, off), f"Brightness ({off:+d})"
    elif op == "solarize":
        t = int(p.get("threshold", 100))
        mode = str(p.get("solar_mode", "dark"))
        out, label = ip.solarize_image(img1, t, mode), f"Solarize ({mode}, T={t})"

    # 3. Histogram & Blending
    elif op == "hist_stretch":
        out, label = ip.histogram_stretching(img1), "Histogram Stretching"
    elif op == "blend_add":
        b = _require_second_image(img2)
        out, label = ip.blend_images_add(img1, b), "Image Blending (Addition)"
    elif op == "blend_weighted":
        b = _require_second_image(img2)
        alpha = float(p.get("alpha", 0.6))
        out, label = ip.blend_images_weighted(img1, b, alpha), f"Weighted Blending (alpha={alpha:.2f})"
    elif op == "subtract_img":
        b = _require_second_image(img2)
        mode = str(p.get("sub_mode", "abs"))
        out, label = ip.subtract_images(img1, b, mode), f"Image Subtraction ({mode})"

    # 4. Neighborhood Operations
    elif op in ("mean_filter", "median_filter", "min_filter", "max_filter"):
        k = int(p.get("filter_size", 3))
        zpad = bool(p.get("zero_padding", True))
        fn_map = {
            "mean_filter": (ip.mean_filter, "Mean Filter"),
            "median_filter": (ip.median_filter, "Median Filter"),
            "min_filter": (ip.min_filter, "Min Filter"),
            "max_filter": (ip.max_filter, "Max Filter"),
        }
        fn, title = fn_map[op]
        out, label = fn(img1, filter_size=k, zero_padding=zpad), f"{title} ({k}x{k})"
        if op == "mean_filter":
            kernel_preview = _format_matrix_preview(ip.average_kernel(k), f"Mean Window {k}x{k}")
        else:
            kernel_preview = _format_matrix_preview(np.ones((k, k), dtype=np.uint8), f"Neighborhood Mask {k}x{k}")

    # 5. Spatial Filtering
    elif op == "average_smooth":
        k = int(p.get("filter_size", 5))
        kern = ip.average_kernel(k)
        out, label = ip.convolve(img1, kern), f"Average Smoothing ({k}x{k})"
        kernel_preview = _format_matrix_preview(kern, f"Average Kernel {k}x{k}")
    elif op == "gaussian_smooth":
        k = int(p.get("filter_size", 5))
        sigma = float(p.get("sigma", 1.5))
        kern = ip.gaussian_kernel(k, sigma)
        out, label = ip.convolve(img1, kern), f"Gaussian Smoothing ({k}x{k}, sigma={sigma:.1f})"
        kernel_preview = _format_matrix_preview(kern, f"Gaussian Kernel {k}x{k} (σ={sigma:.1f})")
    elif op in ("convolve_sharpen", "convolve_edge", "convolve_emboss", "convolve_box"):
        preset_map = {
            "convolve_sharpen": "Sharpen",
            "convolve_edge": "Edge (Laplacian)",
            "convolve_emboss": "Emboss",
            "convolve_box": "Box Blur (3x3)",
        }
        pname = preset_map[op]
        kern = ip.CONV_PRESETS[pname]
        out, label = ip.convolve(img1, kern), f"2D Convolution ({pname})"
        kernel_preview = _format_matrix_preview(kern, f"{pname} Kernel 3x3")
    elif op == "convolve_custom":
        kernel = _parse_custom_kernel(str(p.get("kernel_text", "0,-1,0; -1,5,-1; 0,-1,0")))
        out, label = ip.convolve(img1, kernel), f"Custom Convolution ({kernel.shape[0]}x{kernel.shape[1]})"
        kernel_preview = _format_matrix_preview(kernel, f"Custom Kernel {kernel.shape[0]}x{kernel.shape[1]}")

    # 6. Image Restoration
    elif op == "salt_pepper_noise":
        ratio = float(p.get("noise_ratio", 0.15))
        seed = int(p.get("seed", 42))
        out, label = ip.add_salt_and_pepper_noise(img1, ratio, seed=seed), f"Salt & Pepper Noise ({ratio*100:.0f}%)"
    elif op == "remove_salt_pepper":
        k = int(p.get("filter_size", 3))
        out, label = ip.remove_salt_and_pepper(img1, k), f"S&P Removal (Median {k}x{k})"
        kernel_preview = _format_matrix_preview(np.ones((k, k), dtype=np.uint8), f"Median Window {k}x{k}")

    # 7. Morphological Operations
    elif op in ("morph_dilation", "morph_erosion", "morph_opening", "morph_closing"):
        se_size = int(p.get("se_size", 5))
        se_shape = str(p.get("se_shape", "square"))
        bin_first = bool(p.get("binarize_first", False))
        target = ip.otsu_thresholding(img1)[0] if bin_first else img1
        se = ip.create_structuring_element(se_size, se_shape)
        morph_map = {
            "morph_dilation": (ip.morph_dilation, "Dilation"),
            "morph_erosion": (ip.morph_erosion, "Erosion"),
            "morph_opening": (ip.morph_opening, "Opening"),
            "morph_closing": (ip.morph_closing, "Closing"),
        }
        fn, mname = morph_map[op]
        out, label = fn(target, se), f"Morph {mname} ({se_shape} {se_size}x{se_size})"
        kernel_preview = _format_matrix_preview(se, f"SE ({se_shape} {se_size}x{se_size})")

    # 8. Segmentation & Dithering
    elif op == "otsu_thresh":
        out, otsu_t = ip.otsu_thresholding(img1)
        label = f"Otsu Thresholding (T={otsu_t:.2f})"
    elif op == "floyd_steinberg":
        levels = int(p.get("levels", 2))
        gray_first = bool(p.get("gray_first", True))
        src = ip.ensure_grayscale(img1) if gray_first else img1
        out, label = ip.floyd_steinberg_dithering(src, levels=levels), f"Floyd-Steinberg ({levels} levels)"
        kernel_preview = {
            "title": "Error Diffusion Weights",
            "rows": [["0", "★", "7/16"], ["3/16", "5/16", "1/16"]],
        }
    elif op == "canny_edges":
        auto_t = bool(p.get("auto_thresh", True))
        if auto_t:
            out, label = ip.canny_edge_detector(img1), "Canny Edges (Auto)"
        else:
            tl = float(p.get("t_low", 35))
            th = float(p.get("t_high", 90))
            out, label = ip.canny_edge_detector(img1, t_low=tl, t_high=th), f"Canny Edges ({tl:.0f}/{th:.0f})"
        sobel_x = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], dtype=np.int32)
        kernel_preview = _format_matrix_preview(sobel_x, "Sobel Gx Operator (3x3)")
    else:
        raise HTTPException(status_code=400, detail=f"Unknown operation: {op}")

    return out, label, otsu_t, kernel_preview, extra_panels


def _sync_notebook_filters() -> None:
    """Hot-reload filter cells from CS303_Image_Processing_Project.ipynb if modified."""
    try:
        ip.ensure_latest()
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Failed loading filter cells from {ip.NOTEBOOK_PATH.name}: {exc}",
        ) from exc


@app.get("/")
def serve_home():
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/health")
def health_check():
    _sync_notebook_filters()
    return {"status": "ok", "source": ip.NOTEBOOK_PATH.name, "loaded_cells": ip.LOADED_CELL_COUNT}


@app.get("/api/sample/{sample_key}")
def get_sample(sample_key: str):
    _sync_notebook_filters()
    if sample_key.startswith("demo_"):
        kind = sample_key.replace("demo_", "", 1)
        img = ip.get_demo_matrix(kind)
    else:
        img = ip.load_image(sample=sample_key, as_gray=False)
    meta = _image_metadata(img)
    meta["image_b64"] = _encode_b64_png(img)
    return meta


@app.post("/api/analyze")
def analyze_image(req: AnalyzeRequest):
    _sync_notebook_filters()
    img = _decode_b64_image(req.image_b64, max_dim=req.max_dim)
    meta = _image_metadata(img)
    meta["image_b64"] = _encode_b64_png(img)
    return meta


@app.post("/api/process")
def process_image(req: ProcessRequest):
    _sync_notebook_filters()
    img1 = _decode_b64_image(req.image1_b64)
    img2 = _decode_b64_image(req.image2_b64) if req.image2_b64 else None
    ref = _decode_b64_image(req.reference_b64) if req.reference_b64 else img1

    t0 = time.perf_counter()
    try:
        out, label, otsu_t, kernel_preview, extra_panels = _run_operation(req.operation, img1, img2, req.params)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    elapsed_ms = (time.perf_counter() - t0) * 1000.0

    snr_val = ip.compute_snr(ref, out)
    snr_text = "Exact (∞)" if np.isinf(snr_val) else f"{snr_val:.2f} dB"

    meta = _image_metadata(out)
    meta.update(
        {
            "result_b64": _encode_b64_png(out),
            "label": label,
            "otsu_t": round(otsu_t, 2) if otsu_t is not None else None,
            "snr_text": snr_text,
            "elapsed_ms": round(elapsed_ms, 1),
            "input_hist": _build_histogram_payload(img1),
            "kernel_preview": kernel_preview,
            "extra_panels": extra_panels,
        }
    )
    return meta


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=False)
