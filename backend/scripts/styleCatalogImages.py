import argparse
import io
from pathlib import Path

from PIL import Image, ImageOps
from rembg import new_session, remove


ROOT = Path(__file__).resolve().parents[2]
INPUT_DIR = ROOT / "frontend" / "public" / "catalog" / "products"
OUTPUT_DIR = INPUT_DIR / "styled"
SUPPORTED_FORMATS = {".jpg", ".jpeg", ".png"}
CANVAS_SIZE = 1024
PRODUCT_SIZE = 840
BACKGROUND = (248, 243, 234)


def prepare_image(source_path, session):
    with Image.open(source_path) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGBA")

    white = Image.new("RGBA", image.size, (255, 255, 255, 255))
    white.alpha_composite(image)
    encoded = io.BytesIO()
    white.convert("RGB").save(encoded, format="PNG")

    cutout_bytes = remove(encoded.getvalue(), session=session, post_process_mask=True)
    cutout = Image.open(io.BytesIO(cutout_bytes)).convert("RGBA")
    alpha = cutout.getchannel("A").point(lambda value: 0 if value < 8 else value)
    cutout.putalpha(alpha)
    bounds = alpha.getbbox()
    if bounds is None:
        raise ValueError(f"Background removal found no product in {source_path.name}")

    cutout = cutout.crop(bounds)
    scale = min(PRODUCT_SIZE / cutout.width, PRODUCT_SIZE / cutout.height)
    cutout = cutout.resize(
        (
            max(1, round(cutout.width * scale)),
            max(1, round(cutout.height * scale)),
        ),
        Image.Resampling.LANCZOS,
    )

    canvas = Image.new("RGB", (CANVAS_SIZE, CANVAS_SIZE), BACKGROUND)
    position = (
        (CANVAS_SIZE - cutout.width) // 2,
        (CANVAS_SIZE - cutout.height) // 2,
    )
    canvas.paste(cutout, position, cutout)
    return canvas


def main():
    parser = argparse.ArgumentParser(
        description="Remove catalog photo backgrounds and create cream square copies."
    )
    parser.add_argument("--input-dir", type=Path, default=INPUT_DIR)
    parser.add_argument("--output-dir", type=Path, default=OUTPUT_DIR)
    parser.add_argument(
        "--model",
        choices=("u2net", "u2netp", "isnet-general-use"),
        default="u2netp",
        help="rembg model to use for product segmentation.",
    )
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument(
        "--only",
        nargs="+",
        help="Process only these source file stems, e.g. --only image1 image100",
    )
    selection.add_argument(
        "--limit", type=int, help="Process only the first N source files."
    )
    args = parser.parse_args()

    source_files = sorted(
        (
            path
            for path in args.input_dir.iterdir()
            if path.is_file() and path.suffix.lower() in SUPPORTED_FORMATS
        ),
        key=lambda path: path.name.lower(),
    )
    if args.only:
        requested = set(args.only)
        source_files = [path for path in source_files if path.stem in requested]
        found = {path.stem for path in source_files}
        missing = requested - found
        if missing:
            raise FileNotFoundError(
                f"Source image stems not found: {', '.join(sorted(missing))}"
            )
    elif args.limit is not None:
        if args.limit < 1:
            raise ValueError("--limit must be greater than zero.")
        source_files = source_files[: args.limit]

    if not source_files:
        raise FileNotFoundError(f"No supported images found in {args.input_dir}")

    stems = [path.stem for path in source_files]
    if len(stems) != len(set(stems)):
        raise ValueError("Source images contain duplicate filenames with different extensions.")

    args.output_dir.mkdir(parents=True, exist_ok=True)
    session = new_session(args.model)
    errors = []
    for index, source_path in enumerate(source_files, start=1):
        destination = args.output_dir / f"{source_path.stem}.jpg"
        try:
            styled = prepare_image(source_path, session)
            styled.save(destination, format="JPEG", quality=93, optimize=True)
            print(f"[{index}/{len(source_files)}] {source_path.name} -> {destination.name}")
        except Exception as error:
            errors.append((source_path.name, error))
            print(f"[{index}/{len(source_files)}] FAILED {source_path.name}: {error}")

    if errors:
        failed = ", ".join(name for name, _ in errors)
        raise RuntimeError(f"Image processing failed for {len(errors)} file(s): {failed}")

    print(f"Processed {len(source_files)} image(s) into {args.output_dir}")


if __name__ == "__main__":
    main()
