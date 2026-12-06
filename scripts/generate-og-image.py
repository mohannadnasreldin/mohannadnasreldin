"""Generate the 1200x630 Open Graph share card into public/og-image.png.

Usage: python scripts/generate-og-image.py
Requires Pillow. Uses system UI fonts and falls back through a short list.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "public" / "og-image.png"

W, H = 1200, 630
BG = (7, 11, 20)
INK = (244, 247, 251)
MUTED = (154, 173, 194)
FAINT = (125, 144, 166)
ACCENT = (79, 195, 240)


def pick_font(*candidates):
    for candidate in candidates:
        if Path(candidate).exists():
            return candidate
    raise FileNotFoundError(f"No usable font among {candidates}")


FONT_BOLD = pick_font(
    "C:/Windows/Fonts/segoeuib.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
)
FONT_REG = pick_font(
    "C:/Windows/Fonts/segoeui.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
)
FONT_MONO = pick_font(
    "C:/Windows/Fonts/consola.ttf",
    "/System/Library/Fonts/Menlo.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
)
FONT_MONO_B = pick_font(
    "C:/Windows/Fonts/consolab.ttf",
    "/System/Library/Fonts/Menlo.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
)

img = Image.new("RGB", (W, H), BG)

# Ambient accent glow (top right + bottom left)
glow = Image.new("RGB", (W, H), (0, 0, 0))
gdraw = ImageDraw.Draw(glow)
gdraw.ellipse([W - 520, -320, W + 260, 360], fill=(14, 62, 92))
gdraw.ellipse([-360, H - 260, 420, H + 260], fill=(8, 40, 62))
glow = glow.filter(ImageFilter.GaussianBlur(150))
img = Image.blend(img, Image.blend(img, glow, 0.55), 0.85)

draw = ImageDraw.Draw(img)

# Availability chip
chip_font = ImageFont.truetype(FONT_MONO_B, 17)
chip_text = "OPEN TO ROLES  ·  GERMANY & EU"
bbox = draw.textbbox((0, 0), chip_text, font=chip_font)
chip_w = bbox[2] - bbox[0] + 66
chip_h = 40
chip_x, chip_y = 80, 74
draw.rounded_rectangle(
    [chip_x, chip_y, chip_x + chip_w, chip_y + chip_h],
    radius=20,
    outline=(40, 96, 118),
    width=1,
    fill=(10, 32, 46),
)
draw.ellipse([chip_x + 20, chip_y + 16, chip_x + 28, chip_y + 24], fill=ACCENT)
draw.text((chip_x + 40, chip_y + 11), chip_text, font=chip_font, fill=ACCENT)

# Name
name_font = ImageFont.truetype(FONT_BOLD, 108)
draw.text((74, 158), "Mohannad", font=name_font, fill=INK)
draw.text((74, 272), "Nasreldin", font=name_font, fill=ACCENT)

# Role
role_font = ImageFont.truetype(FONT_REG, 36)
draw.text((80, 414), "Software Engineer  ·  Full-stack, production systems", font=role_font, fill=MUTED)

# Divider
draw.line([80, 496, W - 80, 496], fill=(30, 42, 58), width=1)

# Companies
meta_font = ImageFont.truetype(FONT_MONO, 18)
draw.text((80, 522), "EGYPTAIR   ·   IFIN SERVICES   ·   AYDN LABS   ·   FLEXTOCK", font=meta_font, fill=FAINT)

# Domain
domain = "mohannadnasreldin.vercel.app"
dbox = draw.textbbox((0, 0), domain, font=meta_font)
draw.text((W - 80 - (dbox[2] - dbox[0]), 522), domain, font=meta_font, fill=ACCENT)

img.save(OUTPUT, "PNG", optimize=True)
print(f"wrote {OUTPUT.relative_to(ROOT)} {img.size}")
