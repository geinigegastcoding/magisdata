# Een nieuwsartikel toevoegen

Alle artikelen van MagisData Nieuws staan in één bestand: `content/nieuws.ts`.
Voeg een blok toe aan de lijst `newsArticles`. Meer is niet nodig: de voorpagina (`/nieuws/`),
de artikelpagina, de categoriepagina's, "Laatste nieuws", leestijd en de sitemap regelen zichzelf.

## Voorbeeld om te kopiëren

```ts
export const newsArticles: NewsArticle[] = [
  {
    slug: "claude-code-projecten-uitgelegd",
    title: "Claude Code-projecten: zo laat je AI een klus afmaken",
    summary: "Je geeft AI een map, een doel en regels in plaats van losse vragen. Wat verandert er?",
    category: "werkwijze",
    datePublished: "2026-12-10",
    author: "Daniël Magis",
    image: "/assets/nieuws/claude-code.webp",
    imageAlt: "Schermafbeelding van een Claude Code-project",
    featured: true,
    content: `Eerste alinea van het artikel.

## Een tussenkop

Nog een alinea met **vetgedrukte tekst** en een [link](/inzichten/).

- punt een
- punt twee`
  },
];
```

## Velden

| Veld | Verplicht | Uitleg |
|---|---|---|
| `slug` | ja | Het adres: `/nieuws/<slug>/`. Kleine letters en streepjes, uniek. |
| `title` | ja | Kop van het artikel, liefst maximaal 70 tekens. |
| `summary` | ja | Eén of twee zinnen; staat op de voorpagina en in Google. |
| `category` | ja | `nieuws`, `uitleg`, `werkwijze`, `abonnementen` of `data-en-ai`. |
| `datePublished` | ja | `JJJJ-MM-DD`. Het nieuwste artikel staat bovenaan. |
| `author` | ja | Naam van de schrijver. |
| `image` / `imageAlt` | nee | Zet de afbeelding in `public/assets/nieuws/`. Zonder afbeelding komt er een vlak in de kleur van de categorie. |
| `featured` | nee | `true` = groot hoofdartikel in het midden. Zonder `featured` wordt het nieuwste artikel het hoofdartikel. |
| `content` | ja | De tekst in Markdown. De leestijd wordt hieruit berekend. |

## Goed om te weten

- Zolang de lijst leeg is, toont `/nieuws/` een nette "binnenkort"-melding en staat de pagina op noindex.
  Er bestaan dan geen artikel- of categoriepagina's (alleen een verborgen 404-route `nog-leeg`,
  omdat Next.js bij een statische export minstens één route wil).
- Een categorie verschijnt pas in de menubalk en krijgt pas een pagina als er minstens één artikel in staat.
- Een nieuwe categorie toevoegen: zet hem in `newsCategories` bovenin `content/nieuws.ts`.
- Controleer daarna met `npm run build`.
