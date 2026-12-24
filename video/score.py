"""Muziek en geluidseffecten van de film. Alle tijden komen uit film.py, zodat beeld en geluid gelijk lopen.

  video/.venv/Scripts/python video/score.py proef                 alleen geluid (video/work/mix.wav)
  video/.venv/Scripts/python video/score.py af beeld.mp4 uit.mp4   geluid onder het beeld
"""
import json
import sys
import wave
from pathlib import Path

import numpy as np

from film import B, BEAT, BUTTON_AT, EDIT_AT, FPS, HERE, MEMO, NODE_ORDER, PRESS, ROW_AT, SECONDS, TOTAL_AT, st

RATE = 48000
KIT = HERE / "audio/kenney/Audio"
MUSIC = str(HERE / "audio/horizons.mp3")


def f(t):
    return max(0, round(t * FPS))


def write(name, samples):
    path = HERE / "work" / name
    data = np.clip(samples, -1, 1)
    if data.ndim == 1:
        data = np.stack([data, data], 1)
    with wave.open(str(path), "wb") as out:
        out.setnchannels(2), out.setsampwidth(2), out.setframerate(RATE)
        out.writeframes((data * 32767).astype("<i2").tobytes())
    return str(path)


def air(name, seconds, peak, low, high, seed):
    """Eigen luchtgeluid: gefilterde ruis die aanzwelt en wegvalt."""
    n = round(seconds * RATE)
    rng = np.random.default_rng(seed)
    spectrum = np.fft.rfftfreq(n, 1 / RATE)
    shape = np.exp(-((np.log(np.maximum(spectrum, 1)) - np.log((low * high) ** 0.5)) / (np.log(high / low) / 2)) ** 2)
    noise = np.stack([np.fft.irfft(np.fft.rfft(rng.standard_normal(n)) * shape, n) for _ in range(2)], 1)
    t = np.linspace(0, seconds, n)
    env = np.where(t < peak, (t / peak) ** 2.6, np.maximum(0, 1 - (t - peak) / (seconds - peak)) ** 2.2)
    noise *= env[:, None]
    return write(name, 0.9 * noise / np.abs(noise).max())


def thump(name, start, end, seconds):
    """Eigen lage tik onder de grote overgangen."""
    n = round(seconds * RATE)
    t = np.arange(n) / RATE
    pitch = end + (start - end) * np.exp(-t * 26)
    tone = np.sin(2 * np.pi * np.cumsum(pitch) / RATE) * np.exp(-t * 11) * np.minimum(1, t / 0.0015)
    return write(name, 0.9 * tone / np.abs(tone).max())


def build():
    long_air, short_air = air("air-long.wav", 1.1, 0.62, 260, 2600, 3), air("air-short.wav", 0.6, 0.3, 500, 4200, 5)
    pull_air = air("air-pull.wav", 0.8, 0.74, 300, 3400, 8)
    low = thump("low.wav", 118, 47, 0.5)
    cues = []

    def add(name, t, db, action, pan=0.0, speed=1.0, hit=0.0, length=0.6):
        own = name.endswith(".wav")
        path = name if own else str(KIT / f"{name}.ogg")
        db += 1.5 if own else 4.5
        cues.append(st.Cue(path, f(t), hit, 0, length, db, action, pan=pan, speed=speed, tail=0.03))

    for word, start, *_ in MEMO:
        if start > 0:
            add("tick_002", start, -30, f"woord {word}", length=0.02)
    for k, name in enumerate(("groepenkast", "De Vries", "stopcontacten")):
        add("select_002", B(2) + k * BEAT / 2, -21, f"markering {name}", pan=(-0.3, 0.3, 0)[k], speed=1 + 0.06 * k, hit=2, length=0.04)
        add("glass_006", B(2.95) + k * BEAT, -21, f"antwoord {name}", pan=(-0.4, 0.4, 0)[k], speed=1 + 0.12 * k, length=0.13)
    add(long_air, B(2.53), -23, "golf krult om", hit=620, length=1.1)
    add("drop_002", B(2.66), -19, "M verschijnt", length=0.18)
    add(pull_air, B(3.97), -20, "alles de M in", hit=740, length=0.8)
    add(low, B(4), -9, "offerte klapt open", hit=4, length=0.5)
    for k, at in enumerate(ROW_AT):
        add("click_001", at, -20, f"regel {k + 1}", pan=0.1, speed=0.92 + 0.08 * k, hit=1, length=0.09)
    add("confirmation_001", TOTAL_AT + 0.5, -23, "totaal staat", hit=1, length=0.29)
    add(short_air, B(5.36), -27, "beeld gaat terug", hit=300)
    add("click_003", BUTTON_AT, -26, "knop verschijnt", length=0.007)
    add("click_002", B(6.5), -17, "klik op de uren", pan=-0.2, length=0.012)
    add("select_001", EDIT_AT, -19, "uren aangepast", pan=-0.2, hit=2, length=0.04)
    add("click_004", PRESS, -12, "goedkeuren", pan=0.12, length=0.022)
    add("click_002", PRESS + 0.1, -21, "muis los", pan=0.12, length=0.012)
    add("confirmation_002", PRESS + 0.13, -20, "verstuurd", length=0.53)
    add(low, B(8), -10, "offerte wordt een punt", hit=4, length=0.5)
    add(short_air, B(8) + 0.2, -23, "baan klapt uit", hit=300)
    pans = {5: -0.45, 1: 0.45, 4: -0.5, 2: 0.4, 3: -0.05}
    for k, node in enumerate(NODE_ORDER):
        add("glass_002", B(8.25) + k * BEAT * 0.75, -21, f"koppeling {k + 1}", pan=pans[node], speed=(1, 1.12, 1.26, 1.33, 1.5)[k], length=0.12)
    add(short_air, B(9.55), -25, "baan wordt radar", hit=300)
    add("drop_004", B(10), -17, "klant gevonden", pan=-0.3, hit=1, length=0.28)
    add("drop_004", B(10) + BEAT, -26, "tweede ring", pan=-0.3, speed=1.12, hit=1, length=0.25)
    for k in range(4):
        add("tick_002", B(10) + 0.2 + 0.15 * k, -31, f"briefregel {k + 1}", pan=0.3, length=0.02)
    add("click_001", B(10.44), -23, "bericht klaar", pan=0.3, hit=1, length=0.09)
    add(long_air, B(11.08), -17, "standbeeld opent", hit=620, length=1.1)
    add(low, B(11), -12, "slotakkoord", hit=4, length=0.5)
    for k, pan in enumerate((-0.45, 0.45, 0.45, 0, -0.45)):
        add("drop_001", B(11.75) + k * BEAT / 2, -26, f"taak {k + 1}", pan=pan, speed=1 + 0.05 * k, length=0.13)
    add(pull_air, B(13) + 0.3, -20, "alles de M in", hit=740, length=0.8)
    add("drop_002", B(13) + 0.34, -17, "logo landt", length=0.18)
    add("click_001", B(13.6), -27, "gratis demo", hit=1, length=0.09)

    # Horizons, 123 bpm: rustig begin, beat op maat 4, stilte rond het goedkeuren, eigen slot vanaf maat 11.
    bed = st.music_cut(MUSIC, [(0, 7.290), (f(B(7)), 91.195), (f(B(11)), 198.507)], SECONDS, FPS)
    ducks = [(f(B(4)), 0.05, 0.12, 2), (f(B(11)), 0.05, 0.12, 2)]
    return bed, cues, ducks


if __name__ == "__main__":
    bed, cues, ducks = build()
    if sys.argv[1] == "proef":
        write("mix.wav", st.mix_audio(SECONDS, FPS, bed, cues, ducks))
        only = np.zeros((round(SECONDS * RATE), 2), "f4")
        for cue in cues:
            y, hit = cue.sound(fps=FPS)
            st._place(only, y, cue.frame / FPS - hit)
        write("effects.wav", only)
        print(len(cues), "effecten")
    else:
        picture, output = sys.argv[2:4]
        log = HERE / "work/cues.json"
        log.unlink(missing_ok=True)
        st.finish(picture, output, SECONDS, FPS, bed=bed, cues=cues, ducks=ducks, fade=0.5, lufs=-14.5, log=str(log))
        print(output)
