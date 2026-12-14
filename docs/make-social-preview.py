"""
Builds docs/social-preview.png: 1280x640, the size GitHub asks for.

Run from the repository root: python make-social-preview.py
"""

from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 640
BG = (15, 17, 20)
TEXT = (240, 239, 236)
MUTED = (150, 152, 158)
ACCENT = (250, 200, 90)

FONT_DIR = r"C:\Windows\Fonts"
serif = lambda size: ImageFont.truetype(rf"{FONT_DIR}\georgiab.ttf", size)
sans = lambda size: ImageFont.truetype(rf"{FONT_DIR}\segoeui.ttf", size)

image = Image.new("RGB", (W, H), BG)
image = image.convert("RGB")

# A soft warm glow behind the wordmark, so the card is not a flat rectangle.
glow = Image.new("RGB", (W, H), BG)
glow_draw = ImageDraw.Draw(glow)
for i in range(60, 0, -1):
    radius = i * 9
    shade = int(16 + (60 - i) * 0.22)
    glow_draw.ellipse(
        (250 - radius, 250 - radius, 250 + radius, 250 + radius),
        fill=(BG[0] + shade // 3, BG[1] + shade // 4, BG[2] + shade // 6),
    )
image = Image.blend(image, glow, 0.55)
draw = ImageDraw.Draw(image)

# Wordmark and pitch.
draw.text((72, 138), "TexFlow", font=serif(92), fill=TEXT)

draw.text((76, 268), "Markdown in.", font=sans(30), fill=TEXT)
draw.text((76, 312), "A typeset LaTeX document", font=sans(26), fill=MUTED)
draw.text((76, 348), "and a PDF out.", font=sans(26), fill=MUTED)

draw.text(
    (76, 418), "Pandoc conversion, A4 preview with", font=sans(20), fill=MUTED
)
draw.text((76, 446), "the real fonts, BibTeX citations.", font=sans(20), fill=MUTED)

# Small facts along the bottom left.
facts = ["Open source", "MIT", "Next.js 16", "CodeMirror 6"]
x = 76
for fact in facts:
    width = draw.textlength(fact, font=sans(17)) + 26
    draw.rounded_rectangle((x, 496, x + width, 532), radius=8, outline=(60, 62, 68), width=1)
    draw.text((x + 13, 505), fact, font=sans(17), fill=MUTED)
    x += width + 11

draw.text((76, 562), "github.com/iyesska/TexFlow", font=sans(19), fill=ACCENT)

# The application, inset on the right with a hairline border and a rounded mask.
shot = Image.open(r"docs\screenshots\fase-8-citas.png").convert("RGB")
target_w, target_h = 620, 388
ratio = max(target_w / shot.width, target_h / shot.height)
shot = shot.resize(
    (round(shot.width * ratio), round(shot.height * ratio)), Image.LANCZOS
)
left = (shot.width - target_w) // 2
top = (shot.height - target_h) // 2
shot = shot.crop((left, top, left + target_w, top + target_h))

mask = Image.new("L", (target_w, target_h), 0)
ImageDraw.Draw(mask).rounded_rectangle(
    (0, 0, target_w - 1, target_h - 1), radius=14, fill=255
)

# A one-pixel offset darker rectangle reads as a border once the screenshot sits on it.
x0, y0 = 592, 126
draw.rounded_rectangle(
    (x0 - 1, y0 - 1, x0 + target_w + 1, y0 + target_h + 1), radius=15, fill=(64, 66, 72)
)
image.paste(shot, (x0, y0), mask)

image.save(r"docs\social-preview.png", optimize=True)
print("docs/social-preview.png", image.size)
