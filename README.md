# MagisData website

De openbare site van MagisData (`magisdata.nl`). Next.js, volledig statisch (`out/`), gehost op Cloudflare.

```bash
npm install
npm run dev        # lokaal bekijken
npm run build      # statische site naar out/
npm run typecheck
npm test           # logica + controle van out/ (draai eerst build)
```

## Waar staat wat

| Wat je wilt aanpassen | Bestand |
| --- | --- |
| Aanbod, prijzen, FAQ homepage | `content/offer.ts` |
| Drie landingspagina's | `content/ai-landing-pages.ts` |
| Koppelingen per programma, met bronnen | `content/integrations.ts` |
| Gratis tools (teksten) | `content/tools.ts` |
| Gratis tools (rekenregels) | `lib/quote-demo.ts`, `lib/follow-up.ts`, `lib/dossier.ts`, `lib/ai-rules.ts` |
| Live demo (`/demo/`, ook `?voorbeeld=bouw`) | `lib/system-demo.ts`, `components/tools/system-demo.tsx` |
| Promovideo (breed en staand) | `video/`, gegevens voor de site in `content/film.ts` |
| Titels, omschrijvingen, sitemap | `content/seo.ts` |
| Structured data | `schemas/seo.ts` |
| Nieuwsartikelen | `content/nieuws.ts`, uitleg in `docs/nieuws-artikel-toevoegen.md` |
| Uitleg voor AI-zoekmachines | `public/llms.txt` |
| Redirects en cache | `public/_redirects`, `public/_headers` |

## Goed om te weten

- Verandert een prijs? Pas ook `public/llms.txt` aan.
- `/assets/*` wordt een jaar gecachet. Geef een gewijzigde afbeelding een nieuwe bestandsnaam.
- De koppelingspagina's vermelden een controledatum. Loop de bronnen na voordat je `checkedOn` in `content/integrations.ts` verzet.
- Google Analytics laadt pas nadat een bezoeker akkoord geeft.
- `archief/` bevat oude teksten en documenten en hoort niet bij de build.
