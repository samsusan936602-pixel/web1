from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image


IMAGE_EXTENSIONS = {".avif", ".jpg", ".jpeg", ".png", ".webp"}
KNOWN_TEXT_PATH_HINTS = (
    "porcelain-general",
    "micro-landscape",
    "glass-bottles-creativity",
    "500-1000-1800",
    "lodden",
    "lomint",
    "zizi",
    "kazk",
    "kanamek",
    "minimal",
    "starfish-shell",
    "stone-incense-plinth",
    "storage-bottle-with-cork",
    "european-retro",
    "pure-brass-hundred",
    "nordic-irregular",
    "slate-door-bowl",
)


def read_rgb(path: Path) -> np.ndarray:
    with Image.open(path) as image:
        return np.array(image.convert("RGB"))


def write_rgb(path: Path, rgb: np.ndarray) -> None:
    image = Image.fromarray(rgb.astype(np.uint8), "RGB")
    suffix = path.suffix.lower()
    if suffix in {".jpg", ".jpeg"}:
        image.save(path, quality=92, optimize=True)
    elif suffix == ".webp":
        image.save(path, quality=92, method=6)
    elif suffix == ".avif":
        image.save(path, quality=90)
    else:
        image.save(path)


def zone_mask(height: int, width: int) -> np.ndarray:
    zones = np.zeros((height, width), dtype=np.uint8)
    top = int(height * 0.18)
    bottom = int(height * 0.14)
    corner_width = int(width * 0.38)

    zones[:top, :] = 255
    zones[height - bottom :, :] = 255
    zones[: int(height * 0.34), :corner_width] = 255
    zones[: int(height * 0.34), width - corner_width :] = 255
    zones[height - int(height * 0.22) :, :corner_width] = 255
    zones[height - int(height * 0.22) :, width - corner_width :] = 255
    return zones


def text_pixel_mask(rgb: np.ndarray) -> np.ndarray:
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
    saturation = hsv[:, :, 1]
    value = hsv[:, :, 2]

    dark_neutral = ((gray < 115) & (saturation < 95)).astype(np.uint8) * 255
    very_dark = (gray < 45).astype(np.uint8) * 255
    red_or_orange = (((rgb[:, :, 0] > 150) & (rgb[:, :, 1] < 115) & (rgb[:, :, 2] < 115))).astype(np.uint8) * 255

    return cv2.bitwise_or(cv2.bitwise_or(dark_neutral, very_dark), red_or_orange)


def keep_text_like_components(mask: np.ndarray, image_area: int) -> np.ndarray:
    kept = np.zeros_like(mask)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask, 8)

    for label in range(1, count):
      x, y, width, height, area = stats[label]
      if area < 4:
          continue
      if area > image_area * 0.035:
          continue
      aspect = width / max(height, 1)
      is_text_stroke = height <= max(72, int(mask.shape[0] * 0.16)) and width <= int(mask.shape[1] * 0.9)
      is_line = aspect > 4 and height <= 18
      is_logo_piece = area <= image_area * 0.012 and height <= int(mask.shape[0] * 0.22)

      if is_text_stroke or is_line or is_logo_piece:
          kept[labels == label] = 255

    return kept


def add_known_target_masks(mask: np.ndarray, path: Path) -> np.ndarray:
    lower_path = str(path).lower()
    height, width = mask.shape
    targeted = mask.copy()

    if "porcelain-general" in lower_path:
        band = np.zeros_like(mask)
        band[int(height * 0.41) : int(height * 0.55), int(width * 0.10) : int(width * 0.92)] = 255
        targeted = cv2.bitwise_or(targeted, cv2.bitwise_and(mask, band))
        targeted[int(height * 0.405) : int(height * 0.555), int(width * 0.04) : int(width * 0.99)] = 255

    if "pure-brass-hundred" in lower_path:
        targeted[int(height * 0.04) : int(height * 0.18), : int(width * 0.34)] = 255

    if "european-retro" in lower_path:
        targeted[: int(height * 0.20), : int(width * 0.34)] = 255

    if "glass-bottles-creativity" in lower_path:
        targeted[int(height * 0.88) :, :] = 255

    if "micro-landscape" in lower_path or "glass-bottles-creativity" in lower_path:
        band = np.zeros_like(mask)
        band[int(height * 0.78) : int(height * 0.96), :] = 255
        targeted = cv2.bitwise_or(targeted, cv2.bitwise_and(mask, band))

    if any(hint in lower_path for hint in KNOWN_TEXT_PATH_HINTS):
        corners = np.zeros_like(mask)
        corners[: int(height * 0.24), : int(width * 0.35)] = 255
        corners[: int(height * 0.24), int(width * 0.65) :] = 255
        corners[int(height * 0.72) :, :] = 255
        targeted = cv2.bitwise_or(targeted, cv2.bitwise_and(mask, corners))

    return targeted


def build_watermark_mask(rgb: np.ndarray, path: Path) -> np.ndarray:
    height, width = rgb.shape[:2]
    image_area = height * width
    candidates = text_pixel_mask(rgb)
    lower_path = str(path).lower()

    if "micro-landscape" in lower_path or "glass-bottles-creativity" in lower_path:
        hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
        bright_neutral = (((hsv[:, :, 2] > 188) & (hsv[:, :, 1] < 72)).astype(np.uint8) * 255)
        candidates = cv2.bitwise_or(candidates, bright_neutral)

    zones = zone_mask(height, width)
    edge_candidates = cv2.bitwise_and(candidates, zones)

    if "size" in lower_path or "dimension" in lower_path:
        edge_candidates = candidates

    text_like = keep_text_like_components(edge_candidates, image_area)
    text_like = add_known_target_masks(text_like, path)

    if "porcelain-general" in lower_path:
        hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
        gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
        band = np.zeros((height, width), dtype=np.uint8)
        band[int(height * 0.42) : int(height * 0.54), int(width * 0.10) : int(width * 0.92)] = 255
        neutral_dark = (((gray < 172) & (hsv[:, :, 1] < 95)).astype(np.uint8) * 255)
        text_like = cv2.bitwise_or(text_like, cv2.bitwise_and(neutral_dark, band))

    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (5, 3))
    text_like = cv2.dilate(text_like, kernel, iterations=1)
    text_like = cv2.morphologyEx(text_like, cv2.MORPH_CLOSE, kernel, iterations=1)
    return text_like


def clean_image(path: Path, backup_root: Path, dry_run: bool) -> dict[str, object]:
    lower_path = str(path).lower()
    if not any(hint in lower_path for hint in KNOWN_TEXT_PATH_HINTS):
        return {"path": str(path), "changed": False, "coverage": 0.0, "reason": "not_targeted"}

    rgb = read_rgb(path)
    mask = build_watermark_mask(rgb, path)
    coverage = float(np.count_nonzero(mask)) / float(mask.size)

    if coverage < 0.00005:
        return {"path": str(path), "changed": False, "coverage": coverage, "reason": "no_mask"}

    if coverage > 0.18:
        return {"path": str(path), "changed": False, "coverage": coverage, "reason": "mask_too_large"}

    bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    cleaned = cv2.inpaint(bgr, mask, 3, cv2.INPAINT_TELEA)
    cleaned_rgb = cv2.cvtColor(cleaned, cv2.COLOR_BGR2RGB)

    if dry_run:
        return {"path": str(path), "changed": True, "coverage": coverage, "reason": "dry_run"}

    backup_path = backup_root / path
    backup_path.parent.mkdir(parents=True, exist_ok=True)
    if not backup_path.exists():
        shutil.copy2(path, backup_path)

    write_rgb(path, cleaned_rgb)
    return {"path": str(path), "changed": True, "coverage": coverage, "reason": "cleaned"}


def referenced_image_files(root: Path, referenced_from: Path | None) -> list[Path]:
    if referenced_from is None:
        return sorted(path for path in root.rglob("*") if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS)

    content = referenced_from.read_text(encoding="utf-8")
    matches = sorted(set(re.findall(r'"/images/imported/aliexpress/[^"]+\.(?:avif|jpe?g|png|webp)"', content, flags=re.IGNORECASE)))
    files: list[Path] = []
    for match in matches:
        path = Path("public") / match.strip('"').lstrip("/")
        if path.exists() and path.suffix.lower() in IMAGE_EXTENSIONS:
            files.append(path)
    return sorted(files)


def main() -> None:
    parser = argparse.ArgumentParser(description="Remove common marketplace brand, URL, and dimension watermarks from imported product images.")
    parser.add_argument("--root", default="public/images/imported/aliexpress")
    parser.add_argument("--backup-root", default="output/image-cleanup/originals")
    parser.add_argument("--referenced-from", default="src/lib/imported-products.ts")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    root = Path(args.root)
    backup_root = Path(args.backup_root)
    referenced_from = Path(args.referenced_from) if args.referenced_from else None
    files = referenced_image_files(root, referenced_from)

    results = []
    for index, path in enumerate(files, 1):
        results.append(clean_image(path, backup_root, args.dry_run))
        if index % 20 == 0 or index == len(files):
            print(f"Processed {index}/{len(files)}", file=sys.stderr, flush=True)
    changed = [result for result in results if result["changed"]]
    skipped = [result for result in results if not result["changed"]]

    report = {
        "root": str(root),
        "total": len(results),
        "changed": len(changed),
        "skipped": len(skipped),
        "skipped_reasons": {
            reason: sum(1 for result in skipped if result["reason"] == reason)
            for reason in sorted({str(result["reason"]) for result in skipped})
        },
        "changed_files": changed,
    }
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
