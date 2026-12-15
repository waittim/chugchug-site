"""Share images (1200x630) for the game rule guides, one per language.

Usage (macOS, needs Pillow and the system SF Rounded / Avenir Next / Hiragino Sans GB /
Hiragino Sans fonts):
    python3 scripts/guide-og.py            # every guide
    python3 scripts/guide-og.py undercover # only the guides named

Reads the guide screenshots in public/screenshot/guides/<slug>/<lang>/ and writes
public/og/guides/<slug>-<lang>.jpg. Add an entry to GUIDES for each new guide.

Layout: the text sits in the centre 600px, so chat apps that crop the card to a
square still show the whole title. Phones lean in from both edges; landscape games
(the app turns its UI sideways) show two wide screens under the text instead.
Keep `hook` identical to the page's hook in src/content/guides/<slug>.js.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
TEXT_WIDTH = 600
CANVAS = (13, 12, 16)
PAPER = (244, 241, 235)
SUB = (214, 209, 200)
GOLD = (242, 207, 121)

ROUNDED = '/System/Library/Fonts/SFNSRounded.ttf'
LATIN = '/System/Library/Fonts/Avenir Next.ttc'
CJK = '/System/Library/Fonts/Hiragino Sans GB.ttc'
# Hiragino Sans (Japanese), by weight: W8 for titles, W6 bold, W4 medium.
JA = '/System/Library/Fonts/ヒラギノ角ゴシック W{}.ttc'

GUIDES = {
    'perudo': {
        'shots': ('ready', 'revealed'),
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Perudo',
            'title': ' Rules',
            'sub': "How to play Liar's Dice",
            'hook': 'No dice or cups? One phone each is all you need.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '大话骰',
            'title': '规则',
            'sub': '怎么玩、怎么报点、怎么开',
            'hook': '没带骰盅？每人一部手机就能开局。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '吹牛骰子',
            'title': '規則',
            'sub': '怎麼玩、怎麼喊、怎麼開',
            'hook': '沒帶骰盅？每人一支手機就能開局。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': 'ライアーズダイス',
            'title': '',
            'sub': 'ルールと遊び方・宣言のコツ',
            'hook': 'サイコロもカップもない？ 1人1台のスマホがあれば遊べます。',
        },
    },
    'undercover': {
        'shots': ('word', 'result'),
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Undercover',
            'title': ' Rules',
            'sub': 'How to play Who Is the Spy',
            'hook': 'No word cards or game master? Your phones deal the words.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '谁是卧底',
            'title': '规则',
            'sub': '怎么玩、怎么描述、怎么投票',
            'hook': '不用写纸条，也不用有人当法官，手机直接发词。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '誰是臥底',
            'title': '規則',
            'sub': '怎麼玩、怎麼描述、怎麼投票',
            'hook': '不用寫紙條，也不用有人當法官，手機直接發詞。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': 'ワードウルフ',
            'title': '',
            'sub': 'ルールと遊び方・投票のコツ',
            'hook': 'お題カードも進行役もいらない。お題はスマホが配ります。',
        },
    },
    'truth-or-dare': {
        'shots': ('truth', 'dare'),
        'landscape': True,
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Truth or Dare',
            'title': ' Rules',
            'sub': 'How to play, plus ground rules',
            'hook': 'Out of ideas? Over 2,000 questions and dares on your phone.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '真心话大冒险',
            'title': '规则',
            'sub': '怎么玩、怎么定尺度',
            'hook': '想不出题？手机里有 2000 多道真心话和大冒险。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '真心話大冒險',
            'title': '規則',
            'sub': '怎麼玩、怎麼定尺度',
            'hook': '想不出題？手機裡有 2000 多道真心話和大冒險。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': '真実か挑戦か',
            'title': '',
            'sub': 'ルールと遊び方・遊ぶ前の約束',
            'hook': 'お題が思いつかない？ スマホに日本語のお題が300問。',
        },
    },
    'kings-game': {
        'shots': ('command', 'reveal'),
        'en': {
            'brand': 'CHUGCHUG',
            'accent': "King's Game",
            'title': ' Rules',
            'sub': 'How to play, with order ideas',
            'hook': 'No cards or chopsticks? Your phones deal the numbers.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '国王游戏',
            'title': '规则',
            'sub': '怎么玩、国王怎么下命令',
            'hook': '没带扑克牌？手机直接发号。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '國王遊戲',
            'title': '規則',
            'sub': '怎麼玩、國王怎麼下命令',
            'hook': '沒帶撲克牌？手機直接發號。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': '王様ゲーム',
            'title': '',
            'sub': 'ルールと遊び方・命令の例',
            'hook': '割り箸もトランプもない？ スマホが番号を配ります。',
        },
    },
    'most-likely-to': {
        'shots': ('question', 'point'),
        'landscape': True,
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Most Likely To',
            'title': ' Rules',
            'sub': 'How to play the pointing game',
            'hook': 'Three, two, one, point. Over 950 prompts on your phone.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '公开处刑',
            'title': '规则',
            'sub': '读题、倒数、一起指',
            'hook': '3、2、1，指！手机里有 780 多道题。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '公開處刑',
            'title': '規則',
            'sub': '讀題、倒數、一起指',
            'hook': '3、2、1，指！手機裡有 780 多道題。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': 'いちばん○○な人',
            'title': '',
            'sub': 'ルール：読んで、数えて、指差す',
            'hook': '3、2、1、指差し。スマホに日本語のお題が180問。',
        },
    },
    'charades': {
        'shots': ('word', 'correct'),
        'landscape': True,
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Heads Up',
            'title': ' Rules',
            'sub': 'Charades with the phone on your forehead',
            'hook': 'Phone on your forehead. Over 5,600 words on your phone.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '猜词游戏',
            'title': '规则',
            'sub': '手机举到额头，队友来比划',
            'hook': '手机举到额头上。手机里有 5000 多个词。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '猜詞遊戲',
            'title': '規則',
            'sub': '手機舉到額頭，隊友來比劃',
            'hook': '手機舉到額頭上。手機裡有 5500 多個詞。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': 'お題当て',
            'title': '',
            'sub': 'ルールと遊び方・ヒントの出し方',
            'hook': 'スマホをおでこに。日本語のお題が660問。',
        },
    },
    '36-questions': {
        'shots': ('question', 'finish'),
        'landscape': True,
        'en': {
            'brand': 'CHUGCHUG',
            'accent': '36 Questions',
            'title': ' Guide',
            'sub': 'How to do them together',
            'hook': 'Put your phones down, except this one. All 36 questions, in order.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '36问',
            'title': '怎么玩',
            'sub': '心理学家亚瑟·阿伦的 36 个问题',
            'hook': '放下别的手机，只留这一部。36 个问题，按顺序来。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '36問',
            'title': '怎麼玩',
            'sub': '心理學家亞瑟·阿倫的 36 個問題',
            'hook': '放下別的手機，只留這一支。36 個問題，按順序來。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': '36の質問',
            'title': '',
            'sub': '心理学者アーサー・アロンの質問',
            'hook': 'スマホは置いて、この1台だけ。36問すべてを順番に。',
        },
    },
    'six-out-one-pass': {
        'shots': ('sixes', 'ones'),
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Six-Out One-Pass',
            'title': ' Rules',
            'sub': 'The Red vs Blue dice race',
            'hook': 'No dice? One phone between two players.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '六一',
            'title': '规则',
            'sub': '掷到 6 移除，掷到 1 送给对方',
            'hook': '没带骰子？两个人一部手机就能玩。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '六一',
            'title': '規則',
            'sub': '擲到 6 移除，擲到 1 送給對方',
            'hook': '沒帶骰子？兩個人一支手機就能玩。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': '6抜き・1渡し',
            'title': '',
            'sub': 'ルール：6は抜く、1は渡す',
            'hook': 'サイコロがない？ 2人でスマホ1台あれば遊べます。',
        },
    },
    'dice-poker': {
        'shots': ('compare', 'save'),
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Lucky',
            'title': ' Rules',
            'sub': 'The dice poker duel',
            'hook': 'Lost the roll? Lock your best dice and save it.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': 'Lucky',
            'title': ' 规则',
            'sub': '两人骰子扑克对决',
            'hook': '摇输了？锁好骰子，重摇救场。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': 'Lucky',
            'title': ' 規則',
            'sub': '兩人骰子撲克對決',
            'hook': '搖輸了？鎖好骰子，重搖救場。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': 'Lucky',
            'title': '',
            'sub': 'ルール：ダイスポーカー対決',
            'hook': '負けた？ いい出目を固定して、振り直しで逆転。',
        },
    },
    'wavelength': {
        'shots': ('view', 'result'),
        'landscape': True,
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Wavelength',
            'title': ' Rules',
            'sub': 'Give one clue, find the target',
            'hook': 'No board needed: one phone is the dial.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '心电感应',
            'title': '规则',
            'sub': '一个例子，看你们有多默契',
            'hook': '不用买桌游，一部手机就是拨盘。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '心電感應',
            'title': '規則',
            'sub': '一個例子，看你們有多默契',
            'hook': '不用買桌遊，一支手機就是轉盤。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': '以心伝心',
            'title': '',
            'sub': 'ルール：ヒントで目標を当てる',
            'hook': 'ボードは不要。スマホ1台がダイヤルになります。',
        },
    },
    'card-drinking-games': {
        'shots': ('card', 'history'),
        'en': {
            'brand': 'CHUGCHUG',
            'accent': 'Card Drinking Games',
            'title': '',
            'sub': 'Kings Cup, Xiaojie Pai, Higher or Lower',
            'hook': 'No deck? Your phone is one.',
        },
        'zh': {
            'brand': '吨吨吨 · CHUGCHUG',
            'accent': '扑克喝酒游戏',
            'title': '',
            'sub': '小姐牌、大姐牌、猜大小',
            'hook': '没带扑克？手机就是一副牌。',
        },
        'zh-Hant': {
            'brand': 'CHUGCHUG',
            'accent': '撲克喝酒遊戲',
            'title': '',
            'sub': '小姐牌、大姐牌、猜大小',
            'hook': '沒帶撲克牌？手機就是一副牌。',
        },
        'ja': {
            'brand': 'CHUGCHUG',
            'accent': 'トランプの飲みゲーム',
            'title': '',
            'sub': 'キングスカップ、小姐牌、ハイ&ロー',
            'hook': 'トランプがない？ スマホがトランプになります。',
        },
    },
}


def font(lang, role, size):
    if lang == 'en':
        if role == 'title':
            face = ImageFont.truetype(ROUNDED, size)
            face.set_variation_by_name('Heavy')
            return face
        return ImageFont.truetype(LATIN, size, index={'bold': 0, 'medium': 5}[role])
    if lang == 'ja':
        return ImageFont.truetype(JA.format({'title': 8, 'bold': 6, 'medium': 4}[role]), size)
    return ImageFont.truetype(CJK, size, index=2 if role in ('title', 'bold') else 0)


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
    radius = round(min(width, height) * 0.13)
    mask = Image.new('L', shot.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, width - 1, height - 1), radius=radius, fill=255)
    shot.putalpha(mask)
    edge = Image.new('RGBA', shot.size, (0, 0, 0, 0))
    ImageDraw.Draw(edge).rounded_rectangle(
        (0, 0, width - 1, height - 1), radius=radius, outline=(255, 255, 255, 40), width=2
    )
    return Image.alpha_composite(shot, edge).rotate(angle, resample=Image.BICUBIC, expand=True)


def place(base, sprite, xy):
    shade = Image.new('RGBA', base.size, (0, 0, 0, 0))
    shade.paste(Image.new('RGBA', sprite.size, (0, 0, 0, 160)), (xy[0], xy[1] + 24), sprite.split()[3])
    base = Image.alpha_composite(base, shade.filter(ImageFilter.GaussianBlur(26)))
    base.alpha_composite(sprite, xy)
    return base


def fit(draw, text, lang, role, size, max_width):
    while size > 18:
        face = font(lang, role, size)
        if draw.textlength(text, font=face) <= max_width:
            return face
        size -= 2
    return face


def wrap(draw, text, face, max_width):
    """Two lines at most: after a question mark if there is one, else the most even split."""
    if draw.textlength(text, font=face) <= max_width:
        return [text]
    for mark in ('? ', '？'):
        if mark in text:
            head, tail = text.split(mark, 1)
            return [head + mark.strip(), tail.strip()]
    breaks = [i + 1 for i, ch in enumerate(text) if ch in ' ，。？、'] or [len(text) // 2]
    best = min(breaks, key=lambda i: abs(draw.textlength(text[:i], font=face) - draw.textlength(text[i:], font=face)))
    return [text[:best].strip(), text[best:].strip()]


def centred(draw, y, text, face, fill):
    width = draw.textlength(text, font=face)
    draw.text(((W - width) / 2, y), text, font=face, fill=fill)


def render(slug, lang, copy, shots, landscape=False):
    image = Image.new('RGBA', (W, H), (*CANVAS, 255))
    image = glow(image, (1040, 70), 340, (238, 182, 77), 62)
    image = glow(image, (150, 600), 320, (216, 139, 197), 44)

    base = ROOT / 'public' / 'screenshot' / 'guides' / slug / lang
    if landscape:
        # Wide screens side by side along the bottom edge; the text moves up.
        left = phone(base / f'{shots[0]}.jpg', 214, 4)
        right = phone(base / f'{shots[1]}.jpg', 214, -4)
        image = place(image, left, (W // 2 - left.width - 24, 396))
        image = place(image, right, (W // 2 + 24, 404))
    else:
        left = phone(base / f'{shots[0]}.jpg', 470, 9)
        right = phone(base / f'{shots[1]}.jpg', 500, -9)
        image = place(image, left, (-38, 110))
        image = place(image, right, (W - right.width + 38, 80))

    draw = ImageDraw.Draw(image)
    hook_face = font(lang, 'bold', 30)
    hook_lines = wrap(draw, copy['hook'], hook_face, TEXT_WIDTH - 40)
    if landscape:
        top = 26 if len(hook_lines) > 1 else 40
    else:
        top = 132 if len(hook_lines) > 1 else 154  # keep the block vertically centred
    centred(draw, top, copy['brand'], font(lang, 'bold', 22), GOLD)

    title_face = fit(draw, copy['accent'] + copy['title'], lang, 'title', 104, TEXT_WIDTH)
    accent_w = draw.textlength(copy['accent'], font=title_face)
    total_w = accent_w + draw.textlength(copy['title'], font=title_face)
    x = (W - total_w) / 2
    draw.text((x, top + 40), copy['accent'], font=title_face, fill=GOLD)
    draw.text((x + accent_w, top + 40), copy['title'], font=title_face, fill=PAPER)

    centred(draw, top + 186, copy['sub'], fit(draw, copy['sub'], lang, 'medium', 38, TEXT_WIDTH), SUB)

    for i, line in enumerate(hook_lines):
        centred(draw, top + 278 + i * 44, line, hook_face, GOLD)

    out = ROOT / 'public' / 'og' / 'guides' / f'{slug}-{lang}.jpg'
    out.parent.mkdir(parents=True, exist_ok=True)
    image.convert('RGB').save(out, 'JPEG', quality=86, optimize=True, progressive=True)
    return out


if __name__ == '__main__':
    for slug in sys.argv[1:] or GUIDES:
        guide = GUIDES[slug]
        for lang in ('en', 'zh', 'zh-Hant', 'ja'):
            out = render(slug, lang, guide[lang], guide['shots'], guide.get('landscape', False))
            print(out.relative_to(ROOT))
