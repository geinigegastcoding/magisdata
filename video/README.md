# MagisData-film

28,5 seconden, 60 beelden per seconde, zelfde geluid.

- [`magisdata-film.mp4`](magisdata-film.mp4): breed, 1920 × 1080, voor laptop, presentatie en YouTube.
- [`magisdata-film-staand.mp4`](magisdata-film-staand.mp4): staand, 1080 × 1920, voor telefoon, WhatsApp, TikTok en Instagram.

De website gebruikt een lichtere versie: `public/assets/film/` (gegevens in `content/film.ts`).

Alles in beeld is een nagebouwd voorbeeld met fictieve gegevens, geen opname van een klantsysteem.

## Opnieuw maken

Nodig: Python 3.12+, FFmpeg en de scripts van de skill `cinetic-studio` (map in `CINETIC`, standaard `~/.claude/skills/cinetic-studio/scripts`).

```bash
python -m venv video/.venv
video/.venv/Scripts/python -m pip install numpy skia-python opencv-python-headless uharfbuzz fonttools
video/.venv/Scripts/python video/film.py sheet 0 28 0.5 overzicht   # controlebeeld in video/work/
video/.venv/Scripts/python video/film.py render beeld 0 1710        # beeld in video/work/beeld.mp4
video/.venv/Scripts/python video/score.py af video/work/beeld.mp4 video/magisdata-film.mp4
```

Zet `FORMAAT=staand` voor de `film.py`-opdrachten voor de staande versie. Een volle render duurt op een vrije computer met twee kernen zo'n vijf minuten.

Zet eerst het geluid klaar, dat staat niet in git: `video/audio/horizons.mp3` en `video/audio/kenney/Audio/*.ogg` (links hieronder).

## Rechten

| Wat | Bron | Licentie |
| --- | --- | --- |
| Muziek: "Horizons", Beat Mekanik | [Free Music Archive](https://freemusicarchive.org/music/beat-mekanik/single/horizons-1/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.nl). Ingekort, uit drie delen gemonteerd en gemixt |
| Klikken en tikken: Interface Sounds, Kenney | [OpenGameArt](https://opengameart.org/content/interface-sounds) | CC0 |
| Lage tonen en lucht | Zelf gemaakt in `score.py` | Eigen werk |
| Lettertype Inter | `fonts/OFL.txt` | SIL OFL 1.1 |
| Iconen | [Lucide](https://lucide.dev) | ISC |
| Standbeeld | De hero van de website | MagisData |

**Zet dit bij elke plek waar je de film plaatst:**

> Muziek: "Horizons" van Beat Mekanik (freemusicarchive.org), ingekort, CC BY 4.0
