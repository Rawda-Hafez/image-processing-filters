# CS303 Vision Lab — Image Processing Project

## Project Files
- `CS303_Image_Processing_Project.ipynb`: Single-Source-of-Truth Jupyter Notebook where **each filter lives in its own dedicated cell** (`gui-filter`), with explanations, formulas, visual demos, and automated checks across all 8 course sections.
- `image_processor.py`: Lightweight notebook bridge loader (~70 lines) that loads and hot-reloads filter cells directly from `CS303_Image_Processing_Project.ipynb` for the GUI (zero duplicate filter code).
- `app.py` + `static/`: **CS303 Vision Lab** — Minimal Studio Pro web application built with **FastAPI + HTML/CSS/JS** (zero external CDN dependencies, Dark Midnight Navy/Gold & Light Royal Navy/Gold themes, drag-and-drop image upload, live **Camera Studio** photo capture with optional mirror & 3s timer, **Arrow Stepper (`◀ Step Back` / `Next Filter ▶` + `Redo`)**, interactive Split Before/After slider, Side-by-Side view, filter chaining, live 256-bin histogram, SNR & Otsu metrics, and lossless PNG download).
- `run_gui.bat`: One-click Windows launcher that starts the FastAPI server inside `.venv` and opens `http://127.0.0.1:8000` in your browser.
- `requirements.txt`: Project Python dependencies.
- `.venv/`: Local virtual environment stored on `D:` (with `pip.ini` directing cache to `.pip_cache`).

## How to Run
### 1. Run the CS303 Vision Lab Web GUI
Double-click `run_gui.bat`, or run in PowerShell/CMD:
```powershell
cd "D:\Desktop\CS_4\Image Processing\Lab\progect"
.\.venv\Scripts\python.exe -m uvicorn app:app --host 127.0.0.1 --port 8000
```
Then open `http://127.0.0.1:8000` in your browser.

### 2. Run the Jupyter Notebook
Open `CS303_Image_Processing_Project.ipynb` in VS Code / Jupyter, select the `.venv` Python kernel, and click **Run All**.
