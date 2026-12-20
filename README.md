<a name="top"></a>
<div align="center">
<img src="./assets/vl-hero.svg" alt="CS303 Vision Lab — Interactive Image Processing Studio" width="100%"><img src="./assets/vl-highlights.svg" alt="Vision Lab Metrics — 37+ Filters, 8 Modules, 256-bin Histogram, 0 CDNs" width="100%"><img src="./assets/vl-pipeline.svg" alt="Single-Source-of-Truth Hot-Reload Pipeline" width="100%"><img src="./assets/vl-modules.svg" alt="8 Interactive Filter Modules" width="100%"><img src="./assets/vl-footer.svg" alt="CS303 Vision Lab Footer" width="100%">
<br/>
<p><sub><b>Sample Outputs</b> &nbsp;·&nbsp; <a href="CS303_Filters_Summary.pdf"><b>📄 Filters Summary PDF</b></a> &nbsp;·&nbsp; <a href="CS303_Image_Processing_Project.ipynb"><b>📓 Source Notebook</b></a></sub></p>
<img src="sample_outputs/chelsea_rgb.png" alt="Sample RGB Output" width="32%" />
<img src="sample_outputs/chelsea_gray_weighted.png" alt="Sample Weighted Grayscale Output" width="32%" />
<img src="sample_outputs/three_binary.png" alt="Sample Binary Output" width="32%" />
</div>

<br/>

<details>
<summary><sub><b>✦ &nbsp; Q U I C K &nbsp; S T A R T &nbsp; ( 1 - C L I C K &nbsp; &amp; &nbsp; T E R M I N A L )</b></sub></summary>
<br/>

```powershell
git clone https://github.com/Rawda-Hafez/image-processing-filters.git
cd image-processing-filters
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

- **Windows (One-Click):** Double-click `run_gui.bat`
- **Terminal / Cross-Platform:** `uvicorn app:app --host 127.0.0.1 --port 8000`
- Open **`http://127.0.0.1:8000`** in your browser.

</details>

<details>
<summary><sub><b>✦ &nbsp; A L L &nbsp; 3 7 + &nbsp; F I L T E R S &nbsp; &amp; &nbsp; T E C H N I Q U E S</b></sub></summary>
<br/>

| Module | Operations (37 Interactive UI Filters) |
| :--- | :--- |
| **1. Image Basics** | Grayscale (Average &amp; Weighted `0.30R + 0.59G + 0.11B`), Manual Binary Thresholding, R/G/B Channel Extraction, 2×2 RGB Quad View |
| **2. Point Operations** | Addition (`+C`), Subtraction (`-C`), Multiplication (`×C`), Division (`÷C`), Complement (`255 - x`), Brightness, Solarize |
| **3. Histogram &amp; Blending** | 256-bin Histogram, Contrast Stretching, Blending, Weighted Blending (`α·I₁ + (1-α)·I₂`), Image Subtraction |
| **4. Neighborhood Ops** | Mean, Median, Min (Salt removal), Max (Pepper removal) with odd window size &amp; zero-padding |
| **5. Spatial Convolution** | Average (`1/k²`), Gaussian (`σ`), Sharpen (`3×3`), Laplacian Edge (`3×3`), Emboss (`3×3`), Custom Kernel |
| **6. Image Restoration** | Salt &amp; Pepper Impulse Noise Generator, Median Restoration with live **SNR (dB)** |
| **7. Morphology** | Dilation, Erosion, Opening, Closing (`Square`, `Disk`, `Cross` structuring elements) |
| **8. Segmentation &amp; Dithering** | Otsu Automatic Thresholding, Floyd–Steinberg Dithering, 5-Stage Canny Edge Detector |

</details>

<details>
<summary><sub><b>✦ &nbsp; R E S T &nbsp; A P I &nbsp; &amp; &nbsp; P R O J E C T &nbsp; S T R U C T U R E</b></sub></summary>
<br/>

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Serves the Vision Lab web studio interface |
| `GET` | `/api/health` | Checks server status &amp; loaded notebook filter cells |
| `GET` | `/api/sample/{sample_key}` | Loads built-in samples (`chelsea`, `camera`, `coins`, `horse`, `coffee`, `astronaut`, `moon`) |
| `POST` | `/api/analyze` | Returns image metadata + 256-bin histogram |
| `POST` | `/api/process` | Runs any filter and returns processed PNG, SNR, Otsu $T$, histograms &amp; kernel preview |

```text
├── app.py                               # FastAPI backend & REST endpoints
├── image_processor.py                   # Dynamic notebook bridge with mtime hot-reload
├── CS303_Image_Processing_Project.ipynb # Single-source-of-truth filter implementations
├── static/                              # Studio UI (index.html, styles.css, app.js — zero CDNs)
├── sample_outputs/                      # Exported preview images
├── assets/                              # README showcase SVGs
├── CS303_Filters_Summary.pdf            # Quick-reference formulas guide
└── run_gui.bat                          # One-click Windows launcher
```

</details>

<br/>

<div align="center">
  <a href="#top"><sub>↑ Back to Top</sub></a>
</div>
