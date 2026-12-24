"""MagisData-film, 1920x1080, 60 fps. Alles wordt getekend uit de stijl van de website.

Gebruik (vanuit de hoofdmap van de repo):
  video/.venv/Scripts/python video/film.py still 5.2 12.7        losse beelden in video/work/
  video/.venv/Scripts/python video/film.py sheet 0 28 0.5        overzicht
  FORMAAT=staand ervoor geeft de staande versie (1080x1920).
  video/.venv/Scripts/python video/film.py render beeld 0 1710   beeld zonder geluid (geluid: zie score.py)

Regel van de film: alles draait om de blauwe M en zijn cirkelbaan. Wat erin gaat, komt er klaar uit.
"""
import math
import os
import sys
from functools import lru_cache
from pathlib import Path

HERE = Path(__file__).resolve().parent
SKILL = Path(os.environ.get("CINETIC", Path.home() / ".claude/skills/cinetic-studio/scripts"))
sys.path.insert(0, str(SKILL))

import numpy as np
import skia as sk
import lettering as lt
import stage as st

TALL = os.environ.get("FORMAAT") == "staand"  # 1080x1920 voor telefoon en social, zelfde timing en geluid
W, H, FPS = (1080, 1920, 60) if TALL else (1920, 1080, 60)
SECONDS = 28.5
BEAT = 60 / 123
FONT = str(HERE / "fonts/Inter.ttf")


def B(bar):
    """Tijd van een maat in de muziek (4 tellen)."""
    return bar * 4 * BEAT


def rgb(value, alpha=1.0):
    return sk.Color4f(((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255, max(0.0, min(1.0, alpha)))


def blend(a, b, p):
    p = max(0.0, min(1.0, p))
    return sum(round(st.mix((a >> s) & 255, (b >> s) & 255, p)) << s for s in (16, 8, 0))


BG, SOFT, WHITE = 0xF2F5FF, 0xE9EDFF, 0xFFFFFF
INK, MUTED, BLUE, LINE = 0x171C2B, 0x5F6880, 0x4F58FF, 0xCBD3E4
YELLOW, TINT = 0xFFE9AE, 0xDCE1FF

phase, travel, arrive, settle, mix = st.phase, st.travel, st.arrive, st.settle, st.mix


def fill(color, alpha=1.0):
    return sk.Paint(Color4f=rgb(color, alpha), AntiAlias=True)


def stroke(color, width=1.5, alpha=1.0, dash=None, phase_=0.0):
    paint = sk.Paint(Color4f=rgb(color, alpha), AntiAlias=True, Style=sk.Paint.kStroke_Style, StrokeWidth=width)
    if dash:
        paint.setPathEffect(sk.DashPathEffect.Make(dash, phase_))
    return paint


# ---------- letters ----------
@lru_cache(maxsize=None)
def line(text, weight, track):
    return lt.shape(FONT, text, tracking=track, axes={"wght": weight, "opsz": 32})


@lru_cache(maxsize=4096)
def placed(text, size, weight, track, align):
    return line(text, weight, track).place(size, 0, 0, align=align)


def text(c, value, x, y, size, color=INK, alpha=1.0, weight=500, track=-0.045, align=0.0):
    if alpha <= 0.003 or not value.strip():
        return
    c.save()
    c.translate(x, y)
    c.drawPath(placed(value, size, weight, track, align).path, fill(color, alpha))
    c.restore()


def width(value, size, weight=500, track=-0.045):
    return line(value, weight, track).width(size)


def headline(c, value, t, start, stop, y=400 if TALL else 146, size=84 if TALL else 76, color=INK, shared=0):
    """Eén regel boven het beeld. Komt snel scherp in positie, vertrekt zonder te zweven."""
    if not start <= t < stop + 0.2:
        return
    p = arrive(t, start, start + 0.38)
    q = phase(t, stop, stop + 0.18)
    alpha = min(1.0, phase(t, start, start + 0.16)) * (1 - q)
    text(c, value, W / 2, y + 26 * (1 - p) - 14 * q * q, size, color, alpha, align=0.5)


# ---------- iconen en vormen ----------
@lru_cache(maxsize=None)
def icon(name):
    dom = sk.SVGDOM.MakeFromStream(sk.MemoryStream.MakeCopy((HERE / f"assets/{name}.svg").read_bytes()))
    recorder = sk.PictureRecorder()
    dom.render(recorder.beginRecording(sk.Rect.MakeWH(24, 24)))
    return recorder.finishRecordingAsPicture()


def draw_icon(c, name, cx, cy, size, alpha=1.0, color=None):
    if alpha <= 0.003:
        return
    c.save()
    c.translate(cx - size / 2, cy - size / 2)
    c.scale(size / 24, size / 24)
    paint = sk.Paint(Alphaf=max(0.0, min(1.0, alpha)))
    if color is not None:
        paint.setColorFilter(sk.ColorFilters.Blend(sk.Color(*[(color >> s) & 255 for s in (16, 8, 0)]), sk.BlendMode.kSrcIn))
    c.drawPicture(icon(name), None, paint)
    c.restore()


def box(c, x, y, w, h, color=WHITE, border=LINE, alpha=1.0, thick=1.5, shadow=0.0):
    rect = sk.Rect.MakeXYWH(x, y, w, h)
    if shadow > 0:
        # Zachte schaduw uit gestapelde vlakken; veel sneller dan een echte vervaging.
        for k in range(12):
            grow = 26 - 4 * k
            near = 1 - abs(k - 5.5) / 7
            c.drawRoundRect(sk.Rect.MakeLTRB(x + 8 - grow, y + 22 - grow, x + w - 8 + grow, y + h + 10 + grow), max(0, grow + 20), max(0, grow + 20), fill(0x414B7D, 0.0165 * near * shadow * alpha))
    c.drawRect(rect, fill(color, alpha))
    if border is not None:
        c.drawRect(rect.makeInset(thick / 2, thick / 2), stroke(border, thick, alpha))


def ring(c, cx, cy, r, alpha=0.5, wide=1.6, color=BLUE):
    if r > 0 and alpha > 0.003:
        c.drawCircle(cx, cy, r, stroke(color, wide, alpha))


def core(c, cx, cy, size, alpha=1.0, label=1.0):
    """De blauwe M van het logo."""
    if size <= 1:
        return
    c.drawRect(sk.Rect.MakeXYWH(cx - size / 2, cy - size / 2, size, size), fill(BLUE, alpha))
    text(c, "M", cx, cy + size * 0.165, size * 0.46, WHITE, alpha * label, weight=800, track=0, align=0.5)


def polar(cx, cy, r, degrees):
    a = math.radians(degrees)
    return cx + r * math.cos(a), cy + r * math.sin(a)


def pointer(c, x, y, press=0.0, alpha=1.0):
    if alpha <= 0:
        return
    path = sk.Path()
    path.moveTo(0, 0)
    for px, py in ((0, 34), (8.6, 26.2), (14.2, 39), (20.4, 36.2), (14.8, 23.8), (26, 23)):
        path.lineTo(px, py)
    path.close()
    c.save()
    c.translate(x, y)
    s = 1.35 * (1 - 0.12 * press)
    c.scale(s, s)
    c.drawPath(path, fill(INK, alpha))
    c.drawPath(path, stroke(WHITE, 2, alpha))
    c.restore()


def euro(value):
    return "€ " + f"{round(value):,}".replace(",", ".")


# ---------- 1. de memo ----------
CX, CY = (540, 980) if TALL else (960, 604)
MEMO = [  # tekst, begintijd, regel, sleutel
    ("Groepenkast", -0.14, 0, "item"), ("vervangen", 0.42, 0, "item"), ("bij", 0.94, 0, None), ("De", 1.14, 0, "who"), ("Vries,", 1.38, 0, "who"),
    ("en", 1.98, 1, None), ("zes", 2.18, 1, "count"), ("stopcontacten", 2.46, 1, "count"), ("erbij.", 3.12, 1, None),
]
MEMO_SIZE, MEMO_Y = (96, (540, 682, 824, 966)) if TALL else (104, (356, 480))
if TALL:  # vier korte regels
    MEMO = [(word, start, next(i for i, row in enumerate((("Groepenkast", "vervangen"), ("bij", "De", "Vries,"), ("en", "zes", "stopcontacten"), ("erbij.",))) if word in row), key) for word, start, _, key in MEMO]
MIC_Y, WAVE_Y, WAVE_X = (384, 1270, 720) if TALL else (208, 742, 1310)
CHIPS = {  # sleutel: tekst, markering, hoek op de ring, antwoord, bron, icoon
    "item": ("Groepenkast vervangen", TINT, -152, "€ 780", "Tarieven", "table-2"),
    "who": ("De Vries", YELLOW, -28, "Fam. De Vries", "CRM", "users"),
    "count": ("zes stopcontacten", TINT, 90, "6 × € 70", "Tarieven", "table-2"),
}
# Plek op de baan: hoek, afstand, verschuiving opzij.
SPOTS = {"item": (-122, 440, 0), "who": (-44, 400, 0), "count": (87, 340, 0)} if TALL else {"item": (-152, 330, -150), "who": (-28, 330, 130), "count": (90, 300, 0)}


@lru_cache(maxsize=None)
def memo_layout():
    out = []
    space = width("a b", MEMO_SIZE, track=-0.055) - width("a", MEMO_SIZE, track=-0.055) - width("b", MEMO_SIZE, track=-0.055)
    for row in range(len(MEMO_Y)):
        words = [w for w in MEMO if w[2] == row]
        total = sum(width(w[0], MEMO_SIZE, track=-0.055) for w in words) + space * (len(words) - 1)
        x = W / 2 - total / 2
        for word in words:
            w = width(word[0], MEMO_SIZE, track=-0.055)
            out.append((*word, x, MEMO_Y[row], w))
            x += w + space
    return out


def voice(s):
    """Uitslag van de stem op tijd s. Vast patroon, gekoppeld aan de woorden."""
    base = 0.05 + 0.03 * abs(math.sin(s * 31))
    for word, start, *_ in MEMO:
        syllables = max(1, round(len(word) / 3.2))
        for k in range(syllables):
            mid = start + 0.05 + k * 0.145
            base += (0.95 - 0.12 * k) * math.exp(-((s - mid) / 0.055) ** 2) * (0.72 + 0.28 * math.sin(s * 173 + k))
    return min(1.0, abs(base))


NOW = 0.0  # tijd van het beeld zelf, voor tellers die niet mogen vervagen
BAR_DT = 0.03
BAR_COUNT = 134


def scene_voice(c, t):
    """Golf over de volle breedte, die daarna omkrult tot de cirkelbaan rond de M."""
    curl = travel(t, B(2.28), B(2.78), 2.4)
    thin = travel(t, B(2.8), B(3.05))
    now = min(t, 3.9)
    first = math.floor(now / BAR_DT) - 82
    head_x, y0, gap = WAVE_X, WAVE_Y, 15.6
    for n in range(BAR_COUNT):
        k = first + n
        s = k * BAR_DT
        x = head_x + (s - now) / BAR_DT * gap
        said = now >= s
        grow = phase(now, s, s + 0.09) if said else 0.0
        amp = voice(s) * grow
        h = 7 + 290 * amp
        color = BLUE if said else 0xB9C1E6
        angle = -90 + (n / BAR_COUNT) * 360 + 40 * curl
        ring_x, ring_y = polar(CX, CY, 236, angle)
        px, py = mix(x, ring_x, curl), mix(y0, ring_y, curl)
        length = mix(h, 8 + 60 * voice(s), curl) * (1 - thin) + 2 * thin
        turn = (angle + 90) * curl
        alpha = (1 - thin) * min(1.0, phase(px, -20, 90) * phase(-px, -W - 20, -W + 90) + curl)
        if alpha <= 0.01:
            continue
        c.save()
        c.translate(px, py)
        c.rotate(turn)
        c.drawRect(sk.Rect.MakeXYWH(-3.4, -length / 2, 6.8, length), fill(color, alpha))
        c.restore()
    head = 1 - phase(t, B(2) - 0.05, B(2) + 0.2)
    if head > 0:
        c.drawRect(sk.Rect.MakeXYWH(head_x + 5, y0 - 150, 2, 300), fill(INK, 0.55 * head))
        label = f"Spraakmemo  0:0{min(9, int(3 + t))}"
        wide = width(label, 30, 600, -0.01) + 44
        draw_icon(c, "mic", W / 2 - wide / 2 + 15, MIC_Y - 11, 34, head)
        text(c, label, W / 2 - wide / 2 + 44, MIC_Y, 30, MUTED, head, 600, -0.01)
    return curl


def chip_pose(key, t):
    """Waar het gemarkeerde woord is: eerst in de zin, dan op de ring, dan in de M."""
    degrees, radius, aside = SPOTS[key]
    words = [w for w in memo_layout() if w[3] == key]
    x0, y0 = words[0][4], words[0][5]
    w0 = words[-1][4] + words[-1][6] - x0
    order = list(CHIPS).index(key)
    go = travel(t, B(2.3) + order * 0.09, B(2.86) + order * 0.09, 2.3)
    orbit = degrees + (6 if TALL else 14) * phase(t, B(2.8), B(4))
    tx, ty = polar(CX, CY, radius, orbit)
    tx += aside
    sx, sy = x0 + w0 / 2, y0 - 34
    # Staand moet het derde woord om de M heen.
    via = (CX + 620, CY - 40) if TALL and key == "count" else ((sx + tx) / 2, min(sy, ty) - 120)
    mx, my = st.arc(go, (sx, sy), via, (tx, ty)) if go > 0 else (sx, sy)
    back = phase(t, B(3.76) + order * 0.045, B(3.97) + order * 0.012) ** 2.4
    return mix(mx, CX, back), mix(my, CY, back), mix(1.0, 0.54, go) * (1 - 0.86 * back), go, back, w0


def scene_words(c, t):
    leave = phase(t, B(2.22), B(2.42))
    marks = {"item": B(2), "who": B(2) + BEAT / 2, "count": B(2) + BEAT}
    for word, start, row, key, x, y, w in memo_layout():
        p = arrive(t, start, start + 0.24)
        a = phase(t, start, start + 0.1)
        if key is None:
            text(c, word, x, y + 20 * (1 - p) - 20 * leave, MEMO_SIZE, INK, a * (1 - leave), track=-0.055)
        elif t < marks[key]:
            text(c, word, x, y + 20 * (1 - p), MEMO_SIZE, INK, a, track=-0.055)
    for key, (label, tint, *_rest) in CHIPS.items():
        start = marks[key]
        if t < start or t >= B(4):
            continue
        x, y, s, go, back, w0 = chip_pose(key, t)
        sweep = arrive(t, start, start + 0.3)
        shown = label + ("," if key == "who" and go < 0.02 else "")
        c.save()
        c.translate(x, y)
        c.scale(s, s)
        # Antwoord uit de eigen systemen schuift onder het woord vandaan.
        _, _, _, answer, source, glyph = CHIPS[key]
        order = list(CHIPS).index(key)
        got = arrive(t, B(2.95) + order * BEAT, B(2.95) + order * BEAT + 0.34)
        pad_x, top, bottom = 26, -72, 64
        full = mix(w0 + 2 * pad_x, max(w0 + 2 * pad_x, 660), arrive(go, 0.3, 1))
        if got > 0:
            box(c, -full / 2, top, full, bottom - top + 172 * got, WHITE, BLUE, 1, 3.4, shadow=got)
            c.save()
            c.clipRect(sk.Rect.MakeXYWH(-full / 2, bottom, full, 172 * got))
            draw_icon(c, glyph, -full / 2 + 62, bottom + 82, 62)
            text(c, answer, -full / 2 + 112, bottom + 108, 74, BLUE, 1, 600)
            if key != "who":
                text(c, source, full / 2 - 30, bottom + 104, 50, MUTED, 1, 500, -0.02, 1.0)
            c.restore()
        c.drawRect(sk.Rect.MakeXYWH(-full / 2, top, full * sweep, bottom - top), fill(tint))
        if go > 0.02 and got <= 0:
            c.drawRect(sk.Rect.MakeXYWH(-full / 2, top, full, bottom - top), stroke(BLUE, 2.6, go))
        text(c, shown, -full / 2 + pad_x, 34, MEMO_SIZE, INK, 1, track=-0.055)
        c.restore()


def scene_lookup(c, t):
    """Lijnen vanuit de M naar de woorden, in de maat."""
    if not B(2.7) < t < B(3.95):
        return
    for order, key in enumerate(CHIPS):
        x, y, *_ = chip_pose(key, t)
        at = B(2.95) + order * BEAT
        p = arrive(t, at - 0.28, at)
        q = phase(t, B(3.74), B(3.86))
        if p <= 0:
            continue
        ex, ey = mix(CX, x, p), mix(CY, y, p)
        c.drawLine(CX, CY, ex, ey, stroke(BLUE, 2, 0.6 * (1 - q)))
        run = phase(t, at, at + 0.3)
        if 0 < run < 1:
            c.drawCircle(mix(x, CX, run), mix(y, CY, run), 8, fill(BLUE))


# ---------- 2. de offerte ----------
CARD_W, CARD_H, CARD_Y = 900, 640, 980 if TALL else 606
CARD_TOP = CARD_Y - CARD_H / 2
ZOOM = 1.08 if TALL else 1.42
ROWS = [("Groepenkast vervangen", 780), ("6 stopcontacten plaatsen", 420), ("Arbeid", 390)]
ROW_AT = [B(4) + BEAT * (i + 1) for i in range(3)]
TOTAL_AT = B(5)
BUTTON_AT = B(5.5)
EDIT_AT = B(6.75)
PRESS = B(7.75)


def card_camera(t):
    z = mix(1.0, ZOOM, travel(t, B(4) + 0.05, B(4.35))) if t < B(5) else mix(ZOOM, 1.0, travel(t, B(5.12), B(5.62)))
    follow = st.track(t, [(B(4), CARD_Y, 0), (ROW_AT[0], CARD_Y - 96, 0), (ROW_AT[2], CARD_Y + 20, 0), (B(5.1), CARD_Y + 106, 0), (B(5.62), CARD_Y, 0)]) if B(4) < t < B(5.62) else CARD_Y
    return z, follow


def digits(c, value_text, right, y, size, color, roll=1.0, weight=600):
    """Bedrag met cijfers die van onder inrollen."""
    glyphs = placed(value_text, size, weight, -0.03, 1.0)
    l, tp, r, b = glyphs.ink
    c.save()
    c.translate(right, y)
    c.clipRect(sk.Rect.MakeLTRB(l - 8, -size * 0.86, r + 8, size * 0.22))
    count = len(glyphs.clusters)
    for i, cluster in enumerate(glyphs.clusters):
        p = arrive(roll, i / (count + 3), (i + 4) / (count + 3))
        c.save()
        c.translate(0, size * 1.05 * (1 - p))
        c.drawPath(cluster.path, fill(color))
        c.restore()
    c.restore()


def card_body(c, t, w=CARD_W, h=CARD_H):
    """Inhoud van de offerte met de linkerbovenhoek op (0,0)."""
    a = phase(t, B(4) + 0.14, B(4) + 0.3)
    text(c, "Conceptofferte", 56, 96, 50, INK, a, 500)
    text(c, "Fam. De Vries", w - 56, 94, 32, MUTED, a, 500, -0.02, 1.0)
    c.drawRect(sk.Rect.MakeXYWH(56, 128, (w - 112) * arrive(t, B(4) + 0.2, B(4) + 0.6), 2), fill(BLUE, a))
    edited = phase(t, EDIT_AT, EDIT_AT + 0.28)
    for i, (name, price) in enumerate(ROWS):
        at = ROW_AT[i]
        if t < at - 0.12:
            continue
        p = arrive(t, at - 0.12, at + 0.2)
        y = 128 + 84 * i
        c.save()
        c.clipRect(sk.Rect.MakeXYWH(30, y + 2, w - 60, 84))
        c.translate(0, 70 * (1 - p))
        base = y + 56
        if i == 2:
            focus = phase(t, B(6.42), B(6.5)) * (1 - phase(t, B(7.02), B(7.14)))
            x_hours = 56 + width("Arbeid, ", 36, 500, -0.03) + 12
            text(c, "Arbeid,", 56, base, 36, INK, 1, 500, -0.03)
            if focus > 0:
                box(c, x_hours - 12, y + 16, 104, 54, SOFT, BLUE, focus, 2.4)
            if edited < 1:
                text(c, "6 uur", x_hours, base - 40 * edited, 36, INK, 1 - edited, 500, -0.03)
            if edited > 0:
                text(c, "5 uur", x_hours, base + 40 * (1 - arrive(edited, 0, 1)), 36, INK, edited, 500, -0.03)
            if edited <= 0:
                digits(c, euro(390), w - 56, base, 38, INK, phase(t, at, at + 0.42))
            else:
                digits(c, euro(325), w - 56, base, 38, BLUE if t < B(7.1) else INK, phase(t, EDIT_AT, EDIT_AT + 0.36))
        else:
            text(c, name, 56, base, 36, INK, 1, 500, -0.03)
            digits(c, euro(price), w - 56, base, 38, INK, phase(t, at, at + 0.42))
        c.restore()
        c.drawRect(sk.Rect.MakeXYWH(56, y + 84, (w - 112) * p, 1.5), fill(LINE))
    if t >= TOTAL_AT - 0.1:
        p = arrive(t, TOTAL_AT - 0.1, TOTAL_AT + 0.25)
        base = 462
        text(c, "Totaal excl. btw", 56, base + 24 * (1 - p), 38, INK, p, 600, -0.03)
        count = arrive(NOW, TOTAL_AT, TOTAL_AT + 0.72)
        value = 1590 * count if NOW < EDIT_AT else mix(1590, 1525, arrive(NOW, EDIT_AT + 0.05, EDIT_AT + 0.5))
        text(c, euro(value), w - 56, base + 4, 72, BLUE, p, 500, -0.05, 1.0)
    if t >= BUTTON_AT - 0.15:
        p = arrive(t, BUTTON_AT - 0.15, BUTTON_AT + 0.2)
        push = phase(t, PRESS - 0.07, PRESS) * (1 - phase(t, PRESS + 0.05, PRESS + 0.2))
        done = phase(t, PRESS + 0.06, PRESS + 0.2)
        bw, bh = (w - 112) * (1 - 0.022 * push), 84 * (1 - 0.06 * push)
        bx, by = 56 + (w - 112 - bw) / 2, 512 + (84 - bh) / 2 + 26 * (1 - p)
        c.drawRect(sk.Rect.MakeXYWH(bx, by, bw, bh), fill(blend(BLUE, 0x3D45D7, push), p))
        text(c, "Goedkeuren en versturen", w / 2, 566 + 26 * (1 - p) - 34 * done, 35, WHITE, p * (1 - done), 650, -0.02, 0.5)
        if done > 0:
            q = arrive(t, PRESS + 0.08, PRESS + 0.32)
            draw_icon(c, "check", w / 2 - 92, 554, 44 * q, done, WHITE)
            text(c, "Verstuurd", w / 2 + 26, 566 + 30 * (1 - q), 35, WHITE, done, 650, -0.02, 0.5)


def scene_card(c, t):
    grow = settle(t, B(4), B(4) + 0.5)
    pale = phase(t, B(4) + 0.03, B(4) + 0.2)
    w, h = mix(150, CARD_W, grow), mix(150, CARD_H, grow)
    z, focus = card_camera(t)
    c.save()
    near = 1 + 0.12 * travel(t, B(6.2), B(6.62), 1.8)
    if near > 1:
        c.translate(W / 2, CARD_TOP)
        c.scale(near, near)
        c.translate(-W / 2, -CARD_TOP)
    c.translate(W / 2, mix(CY, CARD_Y, grow))
    c.scale(z, z)
    c.translate(-W / 2, -focus)
    x, y = W / 2 - w / 2, CARD_Y - h / 2
    box(c, x, y, w, h, blend(BLUE, WHITE, pale), LINE if pale > 0.5 else None, 1, 1.5, shadow=grow)
    c.drawRect(sk.Rect.MakeXYWH(x, y, w, 10), fill(BLUE))
    if pale < 1:
        text(c, "M", W / 2, CARD_Y + 25, 69 * (1 + 0.6 * grow), WHITE, 1 - pale, 800, 0, 0.5)
    c.save()
    c.clipRect(sk.Rect.MakeXYWH(x, y, w, h))
    c.translate(W / 2 - CARD_W / 2, CARD_Y - CARD_H / 2)
    card_body(c, t)
    c.restore()
    c.restore()
    # Muis: uren aanpassen en dan goedkeuren.
    if B(6.1) < t < B(8):
        hx, hy = W / 2 - CARD_W / 2 + 252, CARD_Y - CARD_H / 2 + 128 + 168 + 52
        bx, by = W / 2 + 190, CARD_Y - CARD_H / 2 + 562
        a = travel(t, B(6.1), B(6.45))
        b = travel(t, B(7.08), B(7.52))
        px, py = st.arc(a, (W / 2 + 630, CARD_Y + 524), (W / 2 + 340, CARD_Y + 154), (hx, hy))
        if b > 0:
            px, py = st.arc(b, (hx, hy), (W / 2 - 90, CARD_Y + 254), (bx, by))
        push = max(phase(t, B(6.44), B(6.5)) * (1 - phase(t, B(6.52), B(6.6))), phase(t, PRESS - 0.07, PRESS) * (1 - phase(t, PRESS + 0.05, PRESS + 0.18)))
        near = 1 + 0.12 * travel(t, B(6.2), B(6.62), 1.8)
        px, py = W / 2 + (px - W / 2) * near, CARD_TOP + (py - CARD_TOP) * near
        pointer(c, px, py, push, phase(t, B(6.1), B(6.16)) * (1 - phase(t, B(7.9), B(7.98))))


# ---------- 3. de software eromheen ----------
NODES = [
    ("Offerte", "file-text", "Verstuurd"), ("Agenda", "calendar-days", "Tijd voorgesteld"), ("Facturatie", "receipt-text", "Factuur in concept"),
    ("Projecten", "square-kanban", "Klus aangemaakt"), ("E-mail", "mail", "Antwoord klaar"), ("CRM", "users", "Dossier bijgewerkt"),
]
NODE_ORDER = [5, 1, 4, 2, 3]
ORBIT_R = 344
NODE_W, NODE_H = 372, 142
WIDE, HIGH, NODE_SCALE = (0.96, 1.28, 0.9) if TALL else (1.32, 1.0, 1.0)  # vorm van de baan


def node_pose(i, t):
    spin = -90 + i * 60 + (3 if TALL else 10) * (t - B(8.4)) * phase(t, B(8), B(8.6))
    out = settle(t, B(8) + 0.04 + 0.035 * i, B(8) + 0.62 + 0.035 * i)
    x, y = polar(CX, CY + 6, ORBIT_R * out, spin - 70 * (1 - out))
    return CX + (x - CX) * WIDE, CY + 6 + (y - CY - 6) * HIGH, out


def scene_orbit(c, t):
    back = travel(t, B(9.36), B(9.72))
    grow = settle(t, B(8), B(8) + 0.6)
    for r, a in ((ORBIT_R, 0.5), (222, 0.3)):
        c.drawOval(sk.Rect.MakeLTRB(CX - r * WIDE * grow, CY + 6 - r * HIGH * grow, CX + r * WIDE * grow, CY + 6 + r * HIGH * grow), stroke(BLUE, 1.8, a * (1 - back)))
    poses = [node_pose(i, t) for i in range(6)]
    for beat, i in enumerate(NODE_ORDER):
        x, y, out = poses[i]
        at = B(8.25) + beat * BEAT * 0.75
        c.drawLine(CX, CY + 6, x, y, stroke(BLUE, 1.6, 0.4 * out * (1 - back), (7, 9), -t * 40))
        run = phase(t, at - 0.24, at)
        if 0 < run < 1:
            c.drawCircle(mix(CX, x, run), mix(CY + 6, y, run), 9, fill(BLUE))
    core(c, CX, CY + 6, 168 * settle(t, B(8) + 0.05, B(8) + 0.5) * (1 - back))
    for i, (name, glyph, result) in enumerate(NODES):
        x, y, out = poses[i]
        s = (0.5 + 0.5 * out) * (1 - back) * NODE_SCALE
        if i == 0:
            continue
        at = B(8.25) + NODE_ORDER.index(i) * BEAT * 0.75
        draw_node(c, x, y, s, name, glyph, result, arrive(t, at, at + 0.3))
    # De offerte zelf krimpt tot het eerste punt in de baan.
    x, y, out = poses[0]
    shrink = travel(t, B(8), B(8) + 0.5, 2.0)
    if shrink < 1:
        w, h = mix(CARD_W * 1.12, NODE_W * NODE_SCALE, shrink), mix(CARD_H * 1.12, NODE_H * NODE_SCALE, shrink)
        mx, my = mix(W / 2, x, shrink), mix(CARD_TOP + CARD_H * 0.56, y, shrink)
        box(c, mx - w / 2, my - h / 2, w, h, WHITE, LINE, 1, 1.5, 1)
        c.drawRect(sk.Rect.MakeXYWH(mx - w / 2, my - h / 2, w, mix(10, 4, shrink)), fill(BLUE))
        fade = 1 - phase(shrink, 0.35, 0.7)
        if fade > 0:
            c.save()
            c.clipRect(sk.Rect.MakeXYWH(mx - w / 2, my - h / 2, w, h))
            c.translate(mx, my)
            c.scale(w / CARD_W, w / CARD_W)
            c.translate(-CARD_W / 2, -CARD_H / 2)
            c.saveLayerAlpha(None, round(255 * fade))
            card_body(c, t)
            c.restore()
            c.restore()
        if shrink > 0.6:
            c.save()
            c.translate(mx, my)
            c.scale(NODE_SCALE, NODE_SCALE)
            node_text(c, 0, 0, "Offerte", "file-text", "Verstuurd", 1, phase(shrink, 0.6, 1))
            c.restore()
    else:
        draw_node(c, x, y, (1 - back) * NODE_SCALE, *NODES[0], 1)


def node_text(c, x, y, name, glyph, result, done, alpha=1.0):
    draw_icon(c, glyph, x - 138, y, 54, alpha)
    text(c, name, x - 92, y + mix(13, -8, done), 40, INK, alpha, 600, -0.03)
    if done > 0:
        text(c, result, x - 92, y + 36, 27, BLUE, alpha * done, 600, -0.01)


def draw_node(c, x, y, s, name, glyph, result, done):
    if s <= 0.02:
        return
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    box(c, -NODE_W / 2, -NODE_H / 2, NODE_W, NODE_H, WHITE, blend(LINE, BLUE, done), 1, 1.5 + done, 1)
    if done > 0:
        c.drawRect(sk.Rect.MakeXYWH(-NODE_W / 2, -NODE_H / 2, NODE_W * done, 4), fill(BLUE))
    node_text(c, 0, 0, name, glyph, result, done)
    c.restore()


# ---------- 4. opvolgen ----------
QUOTES = [("Hotel Waterland", 205, 0.66, 20), ("Familie Jansen", 322, 0.7, 12), ("Garage De Kom", 268, 0.93, 9), ("Bakkerij Zonneveld", 132, 0.62, 13), ("Praktijk Linde", 78, 0.95, 11)]
RADAR = (540, 800, 322) if TALL else (596, 606, 322)
MESSAGE = (160, 1210, 760, 500) if TALL else (1016, 356, 760, 500)
LETTER = ["Hoi Sanne,", "Twee weken terug stuurde ik je de offerte.", "Heb je nog vragen? Ik loop hem graag", "even met je door."]


WIPE = (B(10.72), B(11) - 0.08)  # de straal maakt één snelle ronde en veegt het standbeeld in beeld


def beam(t):
    """Hoek van de radarstraal, en hoeveel graden van de laatste ronde al geveegd zijn."""
    slow = -90 + 560 * phase(min(t, WIPE[0]), B(9.5), B(11))
    swept = 360 * phase(t, *WIPE) ** 1.5
    return slow + swept, swept


def scene_radar(c, t):
    p = settle(t, B(9.5) - 0.06, B(9.5) + 0.5)
    leave = travel(t, B(10.86), B(11.12), 2.0)
    shift = travel(t, B(9.82), B(10.12))
    rx, ry, r = mix(CX, RADAR[0], shift), mix(CY if TALL else RADAR[1], RADAR[1], shift), RADAR[2] * p
    keep = 1 - leave
    for k in (1.0, 0.68, 0.36):
        ring(c, rx, ry, r * k, 0.5 * keep, 1.8)
    c.drawLine(rx - r, ry, rx + r, ry, stroke(BLUE, 1.2, 0.18 * keep))
    c.drawLine(rx, ry - r, rx, ry + r, stroke(BLUE, 1.2, 0.18 * keep))
    turn, _ = beam(t)
    if keep > 0:
        wedge = sk.Path()
        wedge.moveTo(rx, ry)
        wedge.arcTo(sk.Rect.MakeLTRB(rx - r, ry - r, rx + r, ry + r), turn - 46, 46, False)
        wedge.close()
        c.drawPath(wedge, fill(BLUE, 0.1 * keep))
        c.drawLine(rx, ry, *polar(rx, ry, r, turn), stroke(BLUE, 2.6, keep))
    for i, (name, degrees, dist, size) in enumerate(QUOTES):
        seen = B(9.5) + (((degrees + 90) % 360) / 560) * (B(11) - B(9.5))
        a = settle(t, seen, seen + 0.3)
        x, y = polar(rx, ry, r * dist, degrees)
        if a > 0:
            c.drawCircle(x, y, size * a, fill(0xA9B1FF, keep))
    # De klant die aandacht vraagt.
    x, y = polar(rx, ry, r * 0.36, 28)
    hit = B(10)
    a = settle(t, B(9.62), B(9.62) + 0.3)
    if a > 0:
        c.drawCircle(x, y, 24 * a, fill(BLUE, keep))
        for k in (0, 1):
            q = phase(t, hit + k * BEAT, hit + k * BEAT + 0.6)
            if 0 < q < 1:
                ring(c, x, y, 24 + 58 * q, 0.8 * (1 - q) * keep, 3)
    s = arrive(t, hit - 0.12, hit + 0.26)
    if s > 0:
        bx, by, bw, bh = MESSAGE
        link = arrive(t, hit - 0.2, hit + 0.1)
        c.drawLine(x, y, x if TALL else mix(x, bx, link), mix(y, by, link) if TALL else y, stroke(BLUE, 2.6, keep))
        c.save()
        c.translate(60 * (1 - s) + 40 * leave, 0)
        c.saveLayerAlpha(None, round(255 * phase(t, hit - 0.12, hit) * (1 - phase(leave, 0, 0.6))))
        box(c, bx, by, bw, bh, WHITE, LINE, 1, 1.5, 1)
        c.drawRect(sk.Rect.MakeXYWH(bx, by, 6, bh), fill(BLUE))
        text(c, "Studio Noordzij", bx + 52, by + 88, 46, INK, 1, 500)
        text(c, "€ 6.800, 17 dagen stil", bx + 52, by + 136, 29, MUTED, 1, 500, -0.015)
        c.drawRect(sk.Rect.MakeXYWH(bx + 52, by + 168, bw - 104, 1.5), fill(LINE))
        for k, row in enumerate(LETTER):
            at = hit + 0.2 + k * 0.15
            q = arrive(t, at, at + 0.26)
            text(c, row, bx + 52, by + 232 + k * 46 + 14 * (1 - q), 33, INK, phase(t, at, at + 0.14), 450, -0.02)
        q = arrive(t, B(10.44), B(10.44) + 0.3)
        c.drawRect(sk.Rect.MakeXYWH(bx + 52, by + 408, 232 * q, 58), fill(BLUE))
        if q > 0.55:
            text(c, "Klaar om te sturen", bx + 52 + 116, by + 445, 23, WHITE, phase(q, 0.55, 0.95), 650, -0.01, 0.5)
        c.restore()
        c.restore()


# ---------- 5. slot ----------
HERO_WIDE = 2720 if TALL else 2010


@lru_cache(maxsize=1)
def statue():
    """Eenmalig vergroot met een scherp filter, daarna goedkoop te tekenen."""
    import cv2
    raw = np.fromfile(HERE.parent / "scripts/source-assets/public-originals/magisdata-hero.png", np.uint8)
    big = cv2.resize(cv2.imdecode(raw, cv2.IMREAD_COLOR), (HERO_WIDE, round(HERO_WIDE * 941 / 1672)), interpolation=cv2.INTER_CUBIC)
    return cv2.cvtColor(big, cv2.COLOR_BGR2RGBA)


HERO = (540, 860, 598) if TALL else (960, 482, 442)  # de cirkel die al in het beeld zit


LOGO_Y, FULL = (860, 1330) if TALL else (470, 1240)


def scene_statue(c, t):
    opening = travel(t, B(11) - 0.14, B(11.32), 2.0)
    closing = travel(t, B(13) - 0.1, B(13) + 0.42, 2.2)
    turn, swept = beam(t)
    if swept <= 0 or closing >= 1:
        return
    x0, y0 = mix(RADAR[0], HERO[0], opening), mix(RADAR[1], HERO[1], opening)
    r = mix(RADAR[2], FULL, opening) if closing <= 0 else mix(FULL, 60, closing)
    y0 = mix(y0, LOGO_Y, closing)
    c.save()
    clip = sk.Path()
    if swept < 360:
        clip.moveTo(x0, y0)
        clip.arcTo(sk.Rect.MakeLTRB(x0 - r, y0 - r, x0 + r, y0 + r), turn - swept, swept, False)
        clip.close()
    else:
        clip.addCircle(x0, y0, r)
    c.clipPath(clip, sk.ClipOp.kIntersect, True)
    import cv2
    source = statue()
    s = (2600 if TALL else W) / source.shape[1] * (1.0 + 0.045 * phase(t, B(11), B(13.2)))
    left, top = HERO[0] - source.shape[1] * s / 2, HERO[1] - source.shape[0] * s * (419 / 941)
    plate = cv2.warpAffine(source, np.float32([[s, 0, left], [0, s, top]]), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    if TALL:
        # Boven en onder het beeld loopt het papier rustig door in een egale kleur.
        rows = np.arange(H, dtype=np.float32)
        inside = np.clip(np.minimum(rows - top, top + source.shape[0] * s - rows) / 170, 0, 1)
        inside = (inside * inside * (3 - 2 * inside))[:, None, None]
        paper = source[[0, -1]].mean((0, 1), dtype=np.float32)
        plate = np.ascontiguousarray(plate * inside + paper * (1 - inside), dtype=np.uint8)
    c.drawImage(sk.Image.fromarray(plate, colorType=sk.kRGBA_8888_ColorType, copy=False), 0, 0)
    c.drawRect(sk.Rect.MakeWH(W, H), fill(0xEFF2FF, 0.42 * phase(t, B(11.1), B(11.35))))
    c.restore()
    if swept < 360:
        c.drawLine(x0, y0, *polar(x0, y0, r, turn), stroke(BLUE, 3))
    ring(c, x0, y0, r, 0.7 * (1 - phase(opening, 0.85, 1)) if closing <= 0 else 0.8, 2.4)


TASKS = [("Overtypen", -146), ("Opzoeken", -34), ("Herinneren", 34), ("Samenvatten", 90), ("Kopiëren", 146)]


def scene_tasks(c, t):
    """Het terugkerende werk hangt in de baan en verdwijnt op de slottonen in de M."""
    for k, (label, degrees) in enumerate(TASKS):
        at = B(11.75) + k * BEAT / 2
        p = settle(t, at - 0.05, at + 0.3)
        if p <= 0:
            continue
        pull = phase(t, B(12.9) + 0.05 * k, B(13.12) + 0.04 * k) ** 2.2
        x, y = polar(HERO[0], HERO[1], (HERO[2] + 30) * mix(0.86, 1, p), degrees + 5 * phase(t, B(11.7), B(13)))
        if TALL:
            x = HERO[0] + (x - HERO[0]) * 0.58
        x, y = mix(x, W / 2, pull), mix(y, LOGO_Y, pull)
        s = mix(0.6, 1, p) * (1 - 0.85 * pull)
        if pull >= 1:
            continue
        w = width(label, 40, 600, -0.03) + 64
        c.save()
        c.translate(x, y)
        c.scale(s, s)
        box(c, -w / 2, -39, w, 78, WHITE, BLUE, 1, 2, 1)
        text(c, label, 0, 14, 40, BLUE, 1, 600, -0.03, 0.5)
        c.restore()


def scene_logo(c, t):
    start = B(13) + 0.3
    if t < start:
        return
    size, gap, word_size = 128, 36, 124
    ww = width("MagisData", word_size, 600, -0.055)
    total = size + gap + ww
    left = W / 2 - total / 2
    y = LOGO_Y
    slide = travel(t, B(13.36), B(13.62), 2.2)
    x = mix(W / 2, left + size / 2, slide)
    s = settle(t, start, start + 0.36)
    if slide > 0:
        c.save()
        c.clipRect(sk.Rect.MakeLTRB(x + size / 2 + 2, y - 130, W, y + 130))
        text(c, "MagisData", mix(left + size + gap - 260, left + size + gap, slide), y + 43, word_size, INK, 1, 600, -0.055)
        c.restore()
    core(c, x, y, size * s)
    p = arrive(t, B(13.6), B(13.6) + 0.34)
    a = phase(t, B(13.6), B(13.6) + 0.14)
    text(c, "Gratis demo van 15 minuten", W / 2, LOGO_Y + 172 + 18 * (1 - p), 44, MUTED, a, 500, -0.03, 0.5)
    q = arrive(t, B(13.75), B(13.75) + 0.34)
    text(c, "magisdata.nl", W / 2, LOGO_Y + 242 + 18 * (1 - q), 44, BLUE, phase(t, B(13.75), B(13.75) + 0.14), 600, -0.03, 0.5)


# ---------- film ----------
def backdrop(c, t):
    """Stille cirkelbanen achter de scènes, zoals op de site."""
    a = 0.15 * (1 - phase(t, B(8), B(8.3)))
    for r, speed, degrees in ((520, 7, 200), (700, -5, 330), (900, 4, 20)):
        ring(c, CX, CY, r, a, 1.4)
        x, y = polar(CX, CY, r, degrees + speed * t)
        if a > 0 and y > 240:
            c.drawCircle(x, y, 6, fill(BLUE, a * 3))


PIXELS = np.zeros((H, W, 4), np.uint8)
SURFACE = sk.Surface(PIXELS, colorType=sk.kRGBA_8888_ColorType)
CANVAS = SURFACE.getCanvas()


def scene(t, frame):
    global NOW
    NOW = frame / FPS
    c = CANVAS
    c.restoreToCount(1)
    PIXELS[:] = (0xF2, 0xF5, 0xFF, 0xFF)
    if t < B(11.3):
        backdrop(c, t)
    if t < B(4):
        scene_voice(c, t)
        ring(c, CX, CY, 236, 0.5 * phase(t, B(2.8), B(3.05)), 2)
        scene_lookup(c, t)
        squeeze = 1 + 0.16 * phase(t, B(3.8), B(3.96)) - 0.1 * phase(t, B(3.96), B(4))
        core(c, CX, CY, 150 * settle(t, B(2.62), B(2.62) + 0.4) * squeeze if t > B(2.62) else 0)
        scene_words(c, t)
    elif t < B(8):
        scene_card(c, t)
    elif t < B(9.72):
        scene_orbit(c, t)
    if B(9.5) - 0.06 < t < B(11.12):
        scene_radar(c, t)
    if t > WIPE[0]:
        scene_statue(c, t)
        scene_tasks(c, t)
        scene_logo(c, t)

    headline(c, "AI zoekt de rest op.", t, B(2.72), B(3.74))
    headline(c, "De offerte staat klaar.", t, B(5.5), B(6.22))
    headline(c, "Jij past aan.", t, B(6.36), B(7.08))
    headline(c, "Jij keurt goed.", t, B(7.2), B(7.98))
    headline(c, "Op de software die je al hebt.", t, B(8.2), B(9.4))
    headline(c, "Blijft het stil?", t, B(9.5), B(10.06))
    headline(c, "Je bericht staat klaar.", t, B(10.16), B(10.86))
    if TALL:
        headline(c, "Haal terugkerend werk", t, B(11.22), B(12.92), y=900, size=100)
        headline(c, "uit je bedrijf.", t, B(11.22) + 0.06, B(12.92), y=1014, size=100)
    else:
        headline(c, "Haal terugkerend werk uit je bedrijf.", t, B(11.22), B(12.92), y=512, size=104)

    note = phase(t, B(4.3), B(4.5)) * (1 - phase(t, B(10.8), B(10.95)))
    text(c, "Voorbeeld met fictieve gegevens", W / 2 if TALL else 56, H - (120 if TALL else 46), 28 if TALL else 24, MUTED, note, 500, -0.01, 0.5 if TALL else 0.0)
    import cv2
    return cv2.cvtColor(PIXELS, cv2.COLOR_RGBA2RGB)


def expose(i):
    """Eén filmbeeld met bewegingsonscherpte. In rust is één belichting genoeg."""
    import cv2
    times = st.shutter_times(i, FPS, samples(i / FPS), 0.42)
    if len(times) == 1:
        return scene(times[0], i)
    total = np.zeros((H, W, 3), np.float32)
    for t in times:
        cv2.accumulate(scene(t, i), total)
    return cv2.convertScaleAbs(total, alpha=1 / len(times))


def samples(t):
    """Meer belichtingen in de snelle overgangen."""
    fast = ((B(2.28), B(2.95)), (B(3.72), B(4.3)), (B(5.1), B(5.65)), (B(7.95), B(8.4)), (B(9.34), B(9.75)), (WIPE[0], B(11.35)), (B(12.95), B(13.65)))
    # Beelden waarin niets beweegt behalve stilstaande tekst.
    still = ((B(13.95), SECONDS),)
    if any(a <= t <= b for a, b in still):
        return 1
    return 8 if any(a <= t <= b for a, b in fast) else 3


def save(times, name, columns=None, wide=None):
    import cv2
    cells = []
    for k, t in enumerate(times):
        image = expose(round(t * FPS))
        if columns:
            cell = cv2.resize(image, (wide, round(wide * H / W)), interpolation=cv2.INTER_AREA)
            cv2.putText(cell, f"{t:.2f}", (8, cell.shape[0] - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (200, 40, 40), 1, cv2.LINE_AA)
            cells.append(cell)
        else:
            cv2.imencode(".png", image[:, :, ::-1])[1].tofile(HERE / "work" / f"{name}-{k}.png")
    if columns:
        while len(cells) % columns:
            cells.append(np.full_like(cells[0], 255))
        sheet = np.vstack([np.hstack(cells[i:i + columns]) for i in range(0, len(cells), columns)])
        cv2.imencode(".png", sheet[:, :, ::-1])[1].tofile(HERE / "work" / f"{name}.png")


if __name__ == "__main__":
    mode, *rest = sys.argv[1:]
    (HERE / "work").mkdir(exist_ok=True)
    if mode == "still":
        save([float(x) for x in rest], "still")
    elif mode == "sheet":
        a, b, step = map(float, rest[:3])
        save(list(np.arange(a, b, step)), rest[3] if len(rest) > 3 else "sheet", *((9, 230) if TALL else (5, 380)))
    elif mode == "render":
        name, first, last = rest[0], int(rest[1]), int(rest[2])
        st.render(lambda t, i: expose(i), HERE / "work" / f"{name}.mp4", SECONDS, width=W, height=H, fps=FPS, samples=1, start=first, stop=last, threads=2, crf=14)
