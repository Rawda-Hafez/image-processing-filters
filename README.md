<div align="center">

# 🎨 Vision Lab — Interactive Image Processing Studio

**A modern, full-stack Digital Image Processing Studio with 37+ real-time filters, live 256-bin histograms, kernel matrix previews, camera capture, and step-by-step filter chaining.**

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![NumPy](https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white)](https://numpy.org/)
[![OpenCV](https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white)](https://opencv.org/)
[![scikit-image](https://img.shields.io/badge/scikit--image-FF6F00?style=for-the-badge&logo=scikit-learn&logoColor=white)](https://scikit-image.org/)
[![SciPy](https://img.shields.io/badge/SciPy-8CAAE6?style=for-the-badge&logo=scipy&logoColor=white)](https://scipy.org/)
[![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=for-the-badge&logo=jupyter&logoColor=white)](https://jupyter.org/)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Filters](https://img.shields.io/badge/Filters-37%2B_Interactive-blueviolet?style=for-the-badge)](#implemented-filters--techniques)
[![Zero CDN](https://img.shields.io/badge/Frontend-Zero_CDN-success?style=for-the-badge)](#)

</div>

---

> [!NOTE]
> **Single-Source-of-Truth Hot-Reload Architecture:** All filter implementations live inside `CS303_Image_Processing_Project.ipynb` (tagged `gui-setup` / `gui-filter`). The lightweight bridge (`image_processor.py`) dynamically compiles and hot-reloads modified notebook cells into FastAPI with **zero code duplication**.

---

## ✨ Key Features

- 🧩 **37+ Interactive Filters Across 8 Modules** — Channel extraction, point arithmetic, histogram stretching, image blending, 2D spatial convolution, morphological operations, Otsu segmentation, Floyd–Steinberg dithering, and 5-stage Canny edge detection.
- 🔍 **Interactive Comparison Viewport**
  - **Split Slider:** Drag-to-compare *Before vs. After* overlay.
  - **Side-by-Side & Output Only:** Clean dual or full-canvas inspection.
  - **2×2 RGB Quad View:** Simultaneous Original, Red, Green, and Blue channel visualization.
  - **Zoom & Pixel Inspector:** `Fit`, `2×`, and `4×` zoom with live `(x, y)` coordinates and RGB/intensity readout.
- ⛓️ **Pipeline & History Controls** — Switch between **Chain Filters** and **Single on Original**, navigate with **Step Back / Next Filter**, **Undo / Redo**, **Reset**, and lossless **PNG Download**.
- 📊 **Real-Time Telemetry & Explainability**
  - Live **256-bin Intensity Histogram** (*Output Only* or *Before vs. After* overlay).
  - Live **Kernel / Structuring Element Matrix** preview and mathematical formula card for every operation.
  - **SNR (dB)** quality metric, **Otsu Optimal Threshold ($T^*$)** readout, and execution time in milliseconds.
- 📸 **Camera Studio & Themes** — Built-in webcam capture with optional **Mirror** and **3s Timer**, drag-and-drop image upload, built-in sample images, and **Dark / Light** studio themes with zero external CDN dependencies.

---

## 🧪 Implemented Filters & Techniques

| Module | Operations (37 Interactive UI Filters) |
| :--- | :--- |
| **1. Image Basics** | Grayscale (Average), Grayscale (Weighted Luminance `0.30R + 0.59G + 0.11B`), Manual Binary Thresholding, Red / Green / Blue Channel Extraction (True RGB & Intensity), All 3 RGB Channels (2×2 Quad) |
| **2. Point Operations** | Addition (`+C`), Subtraction (`-C`), Multiplication (`×C`), Division (`÷C`), Photographic Complement / Negative (`255 - x`), Signed Brightness Adjustment, Solarize (Dark / Bright selective inversion) |
| **3. Histogram & Blending** | Histogram Computation (256-bin), Contrast / Histogram Stretching, Image Blending (Addition), Weighted Blending (`α·I₁ + (1-α)·I₂`), Image Subtraction (`\|I₁ - I₂\|` & Clipped) |
| **4. Neighborhood Operations** | Mean Filter, Median Filter, Min Filter (Salt removal), Max Filter (Pepper removal) — configurable odd window size & zero-padding |
| **5. Spatial Filtering & Convolution** | Average Smoothing (`1/k²`), Gaussian Smoothing (`σ`), Sharpen (`3×3`), Laplacian Edge (`3×3`), Emboss (`3×3`), Custom Odd-Square Kernel Convolution (`convolve_custom`) |
| **6. Image Restoration** | Salt & Pepper Impulse Noise Generator (configurable ratio & seed), Salt & Pepper Restoration (Median) with live **SNR (dB)** evaluation |
| **7. Morphological Operations** | Dilation, Erosion, Opening, Closing — configurable Structuring Element size & shape (`Square`, `Disk`, `Cross`) + optional Otsu pre-binarization |
| **8. Segmentation & Dithering** | Otsu Automatic Thresholding, Floyd–Steinberg Error-Diffusion Dithering (`7/16, 3/16, 5/16, 1/16`), 5-Stage Canny Edge Detector (Gaussian → Sobel → NMS → Double Threshold → Hysteresis) |

---

## 🛠️ Tech Stack & Tools

| Layer | Technologies |
| :--- | :--- |
| **Backend & API** | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) ![Uvicorn](https://img.shields.io/badge/Uvicorn-499848?style=flat-square&logo=gunicorn&logoColor=white) ![Pydantic](https://img.shields.io/badge/Pydantic-E92063?style=flat-square&logo=pydantic&logoColor=white) ![Pillow](https://img.shields.io/badge/Pillow-3776AB?style=flat-square&logo=python&logoColor=white) |
| **Image Processing & Math** | ![NumPy](https://img.shields.io/badge/NumPy-013243?style=flat-square&logo=numpy&logoColor=white) ![scikit-image](https://img.shields.io/badge/scikit--image-FF6F00?style=flat-square&logo=scikit-learn&logoColor=white) ![SciPy](https://img.shields.io/badge/SciPy-8CAAE6?style=flat-square&logo=scipy&logoColor=white) ![OpenCV](https://img.shields.io/badge/OpenCV-5C3EE8?style=flat-square&logo=opencv&logoColor=white) ![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C?style=flat-square) |
| **Frontend Studio** | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Canvas API](https://img.shields.io/badge/Canvas_API-FF5722?style=flat-square) |
| **Notebook & Launcher** | ![Jupyter](https://img.shields.io/badge/Jupyter_Notebook-F37626?style=flat-square&logo=jupyter&logoColor=white) ![Windows](https://img.shields.io/badge/Batch_Launcher-0078D6?style=flat-square&logo=windows&logoColor=white) |

---

## 📁 Project Structure

```text
├── app.py                              # FastAPI backend & REST endpoints (/api/health, /api/sample, /api/analyze, /api/process)
├── image_processor.py                  # Dynamic notebook bridge loader with mtime-based hot-reload
├── CS303_Image_Processing_Project.ipynb# Single-source-of-truth filter implementations, math formulas & visual demos
├── static/
│   ├── index.html                      # Studio workbench layout & Camera Studio modal
│   ├── styles.css                      # Dark & Light studio themes (zero external CSS/font CDNs)
│   └── app.js                          # Interactive state, pipeline stack, histogram canvas, pixel inspector & API client
├── sample_outputs/                     # Sample exported outputs (RGB, weighted grayscale, binary)
├── CS303_Filters_Summary.pdf           # Quick-reference filter formulas & summary guide
├── requirements.txt                    # Pinned Python dependencies
└── run_gui.bat                         # One-click Windows launcher
```

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/Rawda-Hafez/image-processing-filters.git
cd image-processing-filters
```

### 2. Create a Virtual Environment & Install Dependencies
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 3. Launch the Web Studio
- **Windows (One-Click):** Double-click `run_gui.bat`
- **Terminal / Cross-Platform:**
```bash
uvicorn app:app --host 127.0.0.1 --port 8000
```

> [!TIP]
> Open **`http://127.0.0.1:8000`** in your browser once the server starts to explore the interactive studio!

---

## 🔌 REST API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Serves the Vision Lab web studio interface |
| `GET` | `/api/health` | Checks server status & number of loaded notebook filter cells |
| `GET` | `/api/sample/{sample_key}` | Loads built-in samples (`chelsea`, `camera`, `coins`, `horse`, `coffee`, `astronaut`, `moon`, `demo_*`) |
| `POST` | `/api/analyze` | Analyzes an uploaded base64 image and returns metadata + 256-bin histogram |
| `POST` | `/api/process` | Executes any filter operation and returns processed PNG, SNR, Otsu $T$, histograms & kernel preview |
