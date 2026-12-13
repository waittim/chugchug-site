"""Share images (1200x630) for the game rule guides, one per language.

Usage (macOS, needs Pillow and the system Avenir Next / Hiragino Sans GB fonts):
    python3 scripts/guide-og.py

Reads the guide screenshots in public/screenshot/guides/<slug>/<lang>/ and writes
public/og/guides/<slug>-<lang>.jpg. Add an entry to GUIDES for each new guide.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
CANVAS = (13, 12, 16)
PAPER = (244, 241, 235)
MUTED = (175, 170, 162)
GOLD = (242, 207, 121)

LATIN = '/System/Library/Fonts/Avenir Next.ttc'
CJK = '/System/Library/Fonts/Hiragino Sans GB.ttc'

GUIDES = {
    'perudo': {
        'shots': ('ready', 'revealed'),
        'en': {
            'brand': 'CHUGCHUG',
            'title': 'Perudo Rules',
            'sub': "How to play Liar's Dice",
            'hook': 'No dice or cups? Just your phones.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'title': '大话骰规则',
            'sub': '怎么玩、怎么报点、怎么开',
            'hook': '没带骰盅？每人一部手机就能开局',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'title': '吹牛骰子規則',
            'sub': '怎麼玩、怎麼喊、怎麼開',
            'hook': '沒帶骰盅？每人一支手機就能開局',
        },
    },
}


def font(lang, weight, size):
    if lang == 'en':
        return ImageFont.truetype(LATIN, size, index={'bold': 8, 'medium': 5}[weight])
    return ImageFont.truetype(CJK, size, index={'bold': 2, 'medium': 0}[weight])


def glow(base, center, radius, color, alpha):
    layer = Image.new('RGBA', base.size, (0, 0, 0, 0))
    ImageDraw.Draw(layer).ellipse(
        (center[0] - radius, center[1] - radius, center[0] + radius, center[1] + radius),
        fill=(*color, alpha),
    )
    return Image.alpha_composite(base, layer.filter(ImageFilter.GaussianBlur(radius * 0.55)))


def phone(path, height, angle):
    shot = Image.open(path).convert('RGBA')
    width = round(shot.width * height / shot.height)
    shot = shot.resize((width, height), Image.LANCZOS)
    mask = Image.new('L', shot.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, height - 1), radius=round(width * 0.13), fill=255)
    shot.putalpha(mask)
    border = Image.new('RGBA', shot.size, (0, 0, 0, 0))
    ImageDraw.Draw(border).rounded_rectangle(
        (0, 0, width - 1, height - 1), radius=round(width * 0.13), outline=(255, 255, 255, 40), width=2
    )
    shot = Image.alpha_composite(shot, border)
    return shot.rotate(angle, resample=Image.BICUBIC, expand=True)


def shadow_under(base, sprite, xy, blur=28, alpha=150):
    shade = Image.new('RGBA', base.size, (0, 0, 0, 0))
    silhouette = Image.new('RGBA', sprite.size, (0, 0, 0, alpha))
    shade.paste(silhouette, (xy[0] + 6, xy[1] + 22), sprite.split()[3])
    return Image.alpha_composite(base, shade.filter(ImageFilter.GaussianBlur(blur)))


def fit(draw, text, lang, weight, size, max_width):
    while size > 20:
        face = font(lang, weight, size)
        if draw.textlength(text, font=face) <= max_width:
            return face
        size -= 2
    return font(lang, weight, size)


def render(slug, lang, copy, shots):
    image = Image.new('RGBA', (W, H), (*CANVAS, 255))
    image = glow(image, (170, 90), 360, (238, 182, 77), 70)
    image = glow(image, (1080, 600), 300, (150, 80, 160), 55)
    image = glow(image, (900, 330), 260, (238, 182, 77), 45)

    base = ROOT / 'public' / 'screenshot' / 'guides' / slug / lang
    back = phone(base / f'{shots[0]}.jpg', 470, 7)
    front = phone(base / f'{shots[1]}.jpg', 520, -5)
    back_xy = (W - back.width - 250, 92)
    front_xy = (W - front.width - 52, 58)
    image = shadow_under(image, back, back_xy)
    image.alpha_composite(back, back_xy)
    image = shadow_under(image, front, front_xy)
    image.alpha_composite(front, front_xy)

    draw = ImageDraw.Draw(image)
    left, text_width = 72, 560
    draw.text((left, 118), copy['brand'], font=font(lang, 'bold', 22), fill=GOLD)
    title = fit(draw, copy['title'], lang, 'bold', 92 if lang == 'en' else 96, text_width)
    draw.text((left, 160), copy['title'], font=title, fill=PAPER)
    sub = fit(draw, copy['sub'], lang, 'medium', 38, text_width)
    draw.text((left, 290), copy['sub'], font=sub, fill=MUTED)

    hook_face = fit(draw, copy['hook'], lang, 'bold', 28, text_width - 48)
    hook_w = draw.textlength(copy['hook'], font=hook_face)
    box = (left, 400, left + hook_w + 48, 466)
    draw.rounded_rectangle(box, radius=33, fill=(*GOLD, 255))
    draw.text((left + 24, 433), copy['hook'], font=hook_face, fill=(27, 22, 11), anchor='lm')

    out = ROOT / 'public' / 'og' / 'guides' / f'{slug}-{lang}.jpg'
    out.parent.mkdir(parents=True, exist_ok=True)
    image.convert('RGB').save(out, 'JPEG', quality=86, optimize=True, progressive=True)
    return out


if __name__ == '__main__':
    for slug, guide in GUIDES.items():
        for lang in ('en', 'zh', 'zh-Hant'):
            print(render(slug, lang, guide[lang], guide['shots']).relative_to(ROOT))
