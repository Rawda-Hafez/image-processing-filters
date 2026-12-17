"""
CS303 Image Processing — Notebook Bridge Loader
Single-Source-of-Truth loader: all filter implementations live solely inside
CS303_Image_Processing_Project.ipynb (code cells tagged 'gui-setup' / 'gui-filter').
"""

from __future__ import annotations

import json
import threading
from pathlib import Path
from typing import Any


NOTEBOOK_PATH = Path(__file__).resolve().parent / "CS303_Image_Processing_Project.ipynb"
_TARGET_TAGS = {"gui-setup", "gui-filter"}

_LOAD_LOCK = threading.RLock()
_LOADED_MTIME: float | None = None
_LOADED_KEYS: set[str] = set()
LOADED_CELL_COUNT: int = 0


def reload_from_notebook() -> int:
    """Parse and execute tagged filter cells from CS303_Image_Processing_Project.ipynb."""
    global _LOADED_MTIME, LOADED_CELL_COUNT

    with _LOAD_LOCK:
        if not NOTEBOOK_PATH.exists():
            raise FileNotFoundError(f"Filter notebook not found: {NOTEBOOK_PATH}")

        stat = NOTEBOOK_PATH.stat()
        nb = json.loads(NOTEBOOK_PATH.read_text(encoding="utf-8"))

        fresh_ns: dict[str, Any] = {"__name__": __name__, "__file__": str(NOTEBOOK_PATH)}
        cell_count = 0

        for idx, cell in enumerate(nb.get("cells", [])):
            if cell.get("cell_type") != "code":
                continue
            tags = set(cell.get("metadata", {}).get("tags", []))
            if not (tags & _TARGET_TAGS):
                continue

            source = "".join(cell.get("source", []))
            if not source.strip():
                continue

            code_obj = compile(source, f"{NOTEBOOK_PATH.name}#cell-{idx}", "exec")
            exec(code_obj, fresh_ns)
            cell_count += 1

        mod_globals = globals()
        for old_key in list(_LOADED_KEYS):
            if old_key not in fresh_ns and old_key in mod_globals:
                del mod_globals[old_key]

        new_keys = {k for k in fresh_ns if k not in ("__name__", "__file__")}
        for k in new_keys:
            mod_globals[k] = fresh_ns[k]

        _LOADED_KEYS.clear()
        _LOADED_KEYS.update(new_keys)
        _LOADED_MTIME = stat.st_mtime
        LOADED_CELL_COUNT = cell_count
        return cell_count


def ensure_latest() -> bool:
    """Reload notebook filters automatically if the .ipynb file changed on disk."""
    with _LOAD_LOCK:
        try:
            current_mtime = NOTEBOOK_PATH.stat().st_mtime
        except OSError:
            return False
        if _LOADED_MTIME is None or current_mtime != _LOADED_MTIME:
            reload_from_notebook()
            return True
        return False


reload_from_notebook()
