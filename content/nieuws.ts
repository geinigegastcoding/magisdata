// Alle nieuwsartikelen van MagisData Nieuws staan in deze ene lijst.
// Een artikel toevoegen = één blok toevoegen aan `newsArticles` hieronder.
// De voorpagina (/nieuws), de artikelpagina en de categoriepagina's vullen zich daarna vanzelf.
// Zie docs/nieuws-artikel-toevoegen.md voor een voorbeeld om te kopiëren.

export type NewsTone = "blue" | "green" | "yellow" | "pink" | "purple";

export type NewsCategory = {
  slug: string;
  label: string;
  tone: NewsTone;
};

export const newsCategories = [
  { slug: "nieuws", label: "Nieuws", tone: "purple" },
  { slug: "uitleg", label: "Uitleg", tone: "green" },
  { slug: "werkwijze", label: "Werkwijze", tone: "blue" },
  { slug: "abonnementen", label: "Abonnementen", tone: "yellow" },
  { slug: "data-en-ai", label: "Data & AI", tone: "pink" }
] as const satisfies readonly NewsCategory[];

export type NewsCategorySlug = (typeof newsCategories)[number]["slug"];

export type NewsArticle = {
  slug: string; // wordt het adres: /nieuws/<slug>/
  title: string; // maximaal ~70 tekens
  summary: string; // 1-2 zinnen, staat op de voorpagina en in Google
  category: NewsCategorySlug;
  datePublished: string; // "2026-12-04"
  author: string;
  image?: string; // bijv. "/assets/nieuws/mijn-foto.webp" (bestand in public/assets/nieuws/)
  imageAlt?: string;
  featured?: boolean; // true = hoofdartikel in het midden van de voorpagina
  content: string; // de tekst in Markdown (## kopje, **vet**, - opsomming)
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "ai-in-databricks",
    title: "AI in Databricks: wat het is en wat ik ervan vind",
    summary: "Genie One, Genie Research, Genie Code en de rest: alle AI in Databricks kort belicht, met mijn eerlijke mening en voorbeelden uit de zorg.",
    category: "data-en-ai",
    datePublished: "2026-12-04",
    author: "Daniël Magis",
    featured: true,
    content: `Welkom lieve lezer, of whatever. Of eigenlijk gewoon: hoi papa.

Vandaag wil ik het hebben over Databricks, en dan specifiek over AI in Databricks. Ik ben geen expert op dit vlak, maar toch heb ik besloten dat dit mijn eerste artikel moest worden. Het ligt dicht bij de lezer, en ik weet er zelf nog niks van. Perfecte combinatie dus.

Databricks is een dataplatform en biedt veel meer dan alleen AI. Maar AI is wel het enige waar ik het vandaag over ga hebben. Waarom, vraag je je misschien af? Nou, omdat het mijn blog is en ik lekker doe wat ik zelf wil.

Verder zou ik me bij het lezen niets aantrekken van mijn voorbeelden of van mijn inzicht in hoe het nou écht werkt in de zorg. Ik snap dat ik het niet snap. Maar ik wil wel semi-relevante voorbeelden gebruiken, dus als mijn voorbeeld niet klopt: "Fok you bitch!" In mijn blogwereld kloppen ze lekker wel.

Dat uit de weg: laten we beginnen.

## Wat ik vandaag nou echt ga bespreken

Ga ik vandaag de diepte in? Daar kan ik kort over zijn: nee. Dit is echt een eerste stukje blog, waarin ik alle AI in Databricks vanuit mijn perspectief en met mijn mening even kort belicht. Op verzoek kan ik daarna altijd nog verder graven.

## AI in Databricks

AI komt in Databricks in veel verschillende vormen voor, en ook onder veel verschillende namen. De belangrijkste zijn:

- **Genie One** (GO)
- **Genie Research** (GR)
- **Genie Code** (GC)
- **AI Functions** (AF)
- **Agent Bricks** (AB)
- **Unity Catalog** (UC)

Ik loop ze stap voor stap langs, met een korte vergelijking met dingen die ik wél ken.

## Genie One: stel een vraag, krijg een antwoord

Dat is de samenvatting die ik er passend bij vind. Je vraagt bijvoorbeeld:

> "Hoeveel declaraties fysiotherapie kwamen er in oktober binnen, per regio?"

Genie schrijft dan zelf een SQL-query, voert die uit en geeft je een kort antwoord, zoals: "In oktober kwamen er 220 declaraties fysiotherapie binnen." Hij laat ook zien welke SQL hij heeft gebruikt en wat hij precies gedaan heeft.

Nu het allerbelangrijkste: mijn mening. Ik geef hem je maar gewoon. Wel leuk, maar levensverrijkend? Nou, nee.

Is dit een toepassing van AI? Ja. Is dit dé toepassing van AI? Nee. Begrijp me niet verkeerd: het bespaart zeker tijd en handig zal het ook zijn. Maar brengt het een grote verandering teweeg? Nee. In principe zou Copilot dit ook kunnen. Zelfs Ornith 1b zou hier geen moeite mee hebben, zeg maar.

## Genie Research: hier begint het echt

Genie Research verhoudt zich tot Genie One een beetje zoals Claude Code tot de oude ChatGPT. Genie One is er voor één vraag. Genie Research is er voor een inzicht. En ik denk dat hier de echte toegevoegde waarde begint.

Een voorbeeld:

> "Waarom stegen de GGZ-kosten dit kwartaal?"

Genie Research schrijft dan eerst een plan, draait meerdere query's en komt vervolgens aanzetten met een mooi rapport, inclusief bronvermelding.

Als je het hebt over de waarde van AI, dan is dit denk ik waar je het over hebt. Het is heel moeilijk te beschrijven, maar het beste wat ik kan zeggen is: er komt een keertje verstand bij kijken. Een simpele vraag kun je door een mentaal beperkte otter laten uitvoeren, en die komt er ook wel uit. Het is namelijk binair. Genie Research brengt echt inzicht: het zoekt niet alleen simpele dingen op, maar moet ook zelf nadenken.

Neem weer die GGZ-kosten. GR zou aan de hand van de data zelf kunnen redeneren, bijvoorbeeld zo:

> "Hé, ik zie dat het aantal depressiediagnoses helemaal niet is gestegen, dus het komt niet door meer patiënten. Laat ik checken of de kosten per patiënt omhoog zijn gegaan. Ja: gemiddeld +22%. Waar zit dat in? Ik splits het uit naar kostenpost en zie dat niet de reguliere uren stijgen, maar de externe inhuur (zzp'ers) en crisisopnames. Als ik dat naast de wachttijddata leg, zie ik de echte oorzaak: in regio X zijn de wachttijden voor basis-GGZ opgelopen tot boven de 14 weken, waardoor mensen pas hulp krijgen als het escaleert naar dure specialistische zorg."

(Ja, dit voorbeeld is door AI geschreven. Shoot me. Zo probeer ik iets feitelijker te blijven.)

Zoals je ziet onderneemt GR stappen. Hij denkt zelf na. Hij beantwoordt je vraag niet binair, maar gaat echt op zoek naar wat het nou écht kan zijn. Dat is volgens mij ook de waarde hiervan, en daarom krijgt hij van mij een dikke **10/10 op de Daniël-schaal**.

Waarom? Het is wat AI zou moeten doen. Zijn dit nou de inzichten waar het uiteindelijk hardcore om draait? Eigenlijk denk ik van niet. Maar het brengt wel substantieel meer waarde dan GO. Je hoeft er niet meer constant bij te zitten, het gaat gewoon zelf aan de slag. Oftewel: echt een agent, en niet een chatbot.

## De rest, in sneltreinvaart

Over de andere ga ik iets korter zijn. Ze interesseren mij geen reet, ik heb al te veel geschreven en ik heb niet het idee dat ze voor jouw casus heel relevant zijn.

### Genie Code

Genie Research, maar dan voor dashboards. Dus:

> "Maak een kostenmonitor per zorgsoort, in minuten in plaats van dagen."

Dat gaat hij dan voor je fixen. Best straightforward volgens mij, en ook niet echt iets knaps: de opdracht is weer binair. Ik denk wel dat ik GC best eens zou kunnen onderschatten, maar ach ja. Het is in ieder geval beter dan Genie One. Ik zie alleen niet goed in waarom dit niet gewoon een onderdeel van Genie Research is.

### AI Functions

AF is in zekere zin wel weer cool, omdat het aan machine learning doet op jóúw data. Eigenlijk maak je een custom SQL-query met een model erin. Denk aan iets als \`ai_predict_values\`: die kun je samen met andere data queryen, en daar komt dan wat uit. Het model wordt dus losgelaten op de data die je al hebt.

### En dan nog twee voor de volledigheid

De laatste twee zijn minder flitsend, maar wel het fundament waar al het bovenstaande op draait. Je merkt ze pas als ze er niet zijn.

**Agent Bricks (met Mosaic AI en MLflow)**
Hiermee bouw, test en onderhoud je je eigen AI-modellen en agents, ook als ze eenmaal in productie draaien. Voorbeeld: een fraudemodel trainen, verschillende versies met elkaar vergelijken en in de gaten houden of het blijft presteren.

**Unity Catalog**
Eén plek die bepaalt wie welke data en welke AI mag gebruiken, en die bijhoudt waar data vandaan komt. Voorbeeld: alleen het fraudeteam ziet medische details, en Genie ziet alleen wat de gebruiker zelf ook mag zien.

## Conclusie

Nou, dit was dus mijn niet korte, niet bondige, maar wel inhoudsloze spreekbeurt over Databricks. Kort samengevat:

- **Genie Research** ga je denk ik het meest gebruiken.
- **Genie One** biedt geen meerwaarde ten opzichte van Copilot.
- **De rest** is, als ik een schatting moet maken, niet echt de orde van de dag.`
  }
];

export function getCategory(slug: string) {
  return newsCategories.find((category) => category.slug === slug);
}

export function readMinutes(article: NewsArticle) {
  const words = article.content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function sortedNewsArticles() {
  return [...newsArticles].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function usedCategories() {
  return newsCategories.filter((category) => newsArticles.some((article) => article.category === category.slug));
}

export function formatNewsDate(date: string) {
  return new Date(date).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });
}
