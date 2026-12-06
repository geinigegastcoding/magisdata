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
    slug: "ai-functions-in-databricks",
    title: "AI Functions in Databricks: een (semi) deepdive",
    summary: "AI rechtstreeks in je SQL: ai_query, ai_classify, ai_extract, ai_forecast en ai_predict_value uitgelegd met één klein zorginkoop-tabelletje, plus wat het kost en wat je nodig hebt.",
    category: "data-en-ai",
    datePublished: "2026-12-06",
    author: "Daniël Magis",
    featured: true,
    content: `Welkom terug, geliefde lezer.

Deze keer een veelgevraagd artikel: AI Functions in Databricks. Een (semi) deepdive, met extra veel aandacht voor machine learning op je eigen data. Veel leesplezier, en zoals altijd gelden dezelfde disclaimers. (:

Laat ik beginnen met de cijfers: er bestaan ruim twintig AI Functions. Dat zijn er best veel, dus ik pak er een paar uit die ik echt ga belichten, en de rest doe ik aan het eind in sneltreinvaart. Korte waarschuwing vooraf: de meeste functies zijn in principe bedoeld voor het Engels. Hoe goed ze in het Nederlands werken? Don't ask me.

## De testtabel

In dit blog verwijs ik steeds naar één tabelletje. Let op: zoals altijd is dit alles behalve een echte of actuele database. Hij is puur voor de sier en de uitleg.

| id (INT) | naam (STRING) | contract_sinds (DATE) | aantal_declaraties (INT) | omzet_ytd (DECIMAL) | contractafspraak (STRING) |
| --- | --- | --- | --- | --- | --- |
| 1 | Fysio Centrum Utrecht | 2021-01-01 | 9840 | 339480.00 | Vast tarief van € 34,50 per behandeling, geen omzetplafond. |
| 2 | GGZ Rijnmond | 2019-01-01 | 3910 | 3640000.00 | Omzetplafond van € 4.200.000; boven het plafond wordt niet vergoed. |
| 3 | Ziekenhuis Oost-Brabant | 2015-01-01 | 21300 | 15020000.00 | Plafond 2026 is € 18,5 miljoen. |
| 4 | FysioNoord | 2023-07-01 | 7120 | 243504.00 | Tarief € 33,90 per behandeling, geen plafond. |
| 5 | Mentaal Midden | 2020-01-01 | 2450 | 2410000.00 | Omzetplafond € 2,8 mln voor 2026. |

Het interessante zit in die laatste kolom. Daar staan het plafond en het tarief wel in, maar als tekst, en iedereen schrijft het net anders op.

## Deel 1: AI die je tekst leest

### ai_query

Dit is eigenlijk gewoon een prompt naar een AI sturen, maar dan vanuit SQL. Bijvoorbeeld:

\`\`\`sql
ai_query('databricks-gpt-oss-120b', 'Wat zijn de omzetplafonds? Geef ze in euro''s, en als er geen staat, neem dan 0.')
\`\`\`

(De precieze syntax laat ik even voor wat hij is, het gaat om het idee.)

Daar komt dan iets simpels uit, zoals Utrecht: 0 en Rijnmond: 4.200.000, maar dan netjes als kolom in je resultaat. In plaats van een vooraf bepaalde handeling kijkt de AI dus naar jouw vraag, beantwoordt die voor elke rij, en geeft het resultaat terug.

### ai_classify

Hierbij checkt de AI in welke van jouw opgegeven categorieën iets uit je tabel valt. Bijvoorbeeld:

\`\`\`sql
ai_classify(contractafspraak, '["omzetplafond", "vast tarief"]')
\`\`\`

In ons geval rolt daar uit: Utrecht vast tarief, Rijnmond omzetplafond, Oost-Brabant omzetplafond, FysioNoord vast tarief, Mentaal Midden omzetplafond.

Leuk detail: bij Utrecht staat het woord "omzetplafond" gewoon in de tekst ("geen omzetplafond"). Toch kiest de AI goed, omdat hij de zin leest in plaats van alleen naar het woord te zoeken. Met een simpele \`LIKE '%plafond%'\` was je hier de mist in gegaan.

### ai_extract

Waar classify een label kiest uit jouw lijstje, haalt extract juist waarden uit je tekst. Vraag je om het omzetplafond en het tarief (met de juiste syntax natuurlijk), dan krijg je bij Utrecht iets als: tarief "€ 34,50", omzetplafond null. Dat gebeurt weer per rij, voor de hele tabel of het deel dat je hem geeft.

Let op: wat eruit komt is nog steeds tekst ("€ 18,5 miljoen"). Wil je er echt mee rekenen, dan kun je beter met ai_query om een kaal getal vragen.

## Deel 2: machine learning op je eigen data

### ai_forecast

Hier begint het echt te lijken op de ML waar ik het in mijn vorige blog over had. De AI kijkt naar de data die je hem geeft en maakt op basis daarvan een schatting van iets wat hij nog helemaal niet weet. Je kunt bijvoorbeeld de verwachte omzet per maand per aanbieder tot eind 2026 laten voorspellen.

Dit wil ik echt specifiek benoemen: hij traint zichzelf niet op jouw data. Hij pakt een standaard voorspelmodel van Databricks, geeft daar jouw data aan, en dat model komt met een voorspelling, inclusief een onder- en bovengrens.

Wel belangrijk: forecast heeft een tijdreeks nodig. Dus niet één rij per aanbieder zoals in onze testtabel, maar één rij per maand. Bijvoorbeeld zo:

| naam | maand | omzet |
| --- | --- | --- |
| GGZ Rijnmond | 2026-08-01 | 358000 |
| GGZ Rijnmond | 2026-09-01 | 366000 |
| GGZ Rijnmond | 2026-10-01 | 371000 |

Hoe meer maanden je hem geeft, hoe beter hij trends en seizoenen kan zien. Zet er ook \`version => '2'\` bij, anders draait hij nog op de oude versie.

Mijn tip: sla het resultaat van zo'n run altijd op in een tabel, zodat je hem niet steeds opnieuw hoeft te draaien. Op grote tabellen kost het namelijk ook gewoon rekentijd, al is het in verhouding goedkoper dan predict.

### ai_predict_value

Deze traint wél echt een eigen model op jouw data. Hij kijkt naar de rijen waar het antwoord al bekend is, leert daarvan, en voorspelt daarmee de rest.

Belangrijk om te weten: hij vult alleen lege plekken in. Je kiest een kolom, en alleen de rijen waar die kolom leeg (NULL) is, krijgen een voorspelling. De andere rijen gebruikt hij om van te leren.

Om op ons voorbeeld terug te komen: wil je de jaaromzet van een nieuwe aanbieder inschatten op basis van het aantal declaraties? Dan voeg je die aanbieder toe met een lege omzet, en predict vult hem in op basis van de andere aanbieders.

### Forecast of predict?

Dat is volgens mij best een belangrijk verschil:

- **Forecast** werkt op basis van de geschiedenis van hetzelfde ding. Hoe ging de omzet van deze aanbieder de afgelopen maanden, en hoe gaat het dus verder?
- **Predict** kijkt juist naar andere dingen. Aanbieders met ongeveer hetzelfde aantal declaraties, hoeveel omzet hebben die? Op basis daarvan schat hij de nieuwe in.

Een nieuwe aanbieder heeft nog geen geschiedenis, dus daar is predict de logische keuze. Zodra hij een paar maanden draait, kun je met forecast bijsturen.

### En wat kost het?

Ik heb het niet kunnen testen, en Databricks brengt er ook geen cijfers over naar buiten. Maar vanuit redenering zou predict best eens de duurste van de twee kunnen zijn: hij traint elke keer dat je hem draait een nieuw model, en slaat dat niet op. Mijn tip is dus om hem niet voor elk wissewasje te gebruiken, maar voor echt concrete, belangrijke beslissingen. In mijn voorbeeldwereld bijvoorbeeld: neem je een nieuwe aanbieder aan, op basis van zijn geschatte omzet? Forecast kun je daarentegen prima gebruiken om op basis van je eerdere data een ruwe schatting voor het jaar erna te maken.

Goed nieuws: voor forecast en predict betaal je geen aparte AI-kosten. Ze draaien op dezelfde soort compute als je normale SQL-query's, dus je betaalt alsof je gewoon SQL uitvoert. Bij ai_query, ai_classify en ai_extract ligt dat anders. Die sturen je tekst naar een taalmodel, en daar betaal je per rij een klein beetje extra voor. Ook die resultaten wil je dus één keer draaien en opslaan.

## De rest, in sneltreinvaart

**ai_decide** stelt een ja/nee-vraag over een stuk tekst en geeft een kans terug. Vraag je bij elke contractafspraak "wordt er boven het plafond nog vergoed?", dan krijg je bij GGZ Rijnmond 0,03: vrijwel zeker niet. Handig, omdat je meteen ziet hoe zeker hij is, dus de twijfelgevallen filter je er zo uit. Sinds 24 november 2026 officieel uit; kies wel even versie 2.0.

**ai_mask** vervangt persoonsgegevens, zoals namen en e-mailadressen, door [MASKED]. Waardevol als je data wilt delen of laten analyseren zonder dat er persoonsgegevens in zitten. Maar hij is afgestemd op Engels, dus Nederlandse namen of een BSN eerst testen. Zie het als extra filter, niet als garantie.

**ai_predict_class, ai_detect_anomalies en ai_top_drivers** zijn de broertjes van predict_value, en draaien ook op je eigen compute. Predict_class voorspelt een categorie in plaats van een getal. Detect_anomalies markeert uitschieters, zoals een aanbieder die ineens veel meer declareert dan normaal. Top_drivers zet op een rij welke kolommen een uitkomst het meest bepalen. Alle drie nog Beta.

**ai_summarize, ai_translate, ai_similarity, ai_analyze_sentiment, ai_fix_grammar en ai_gen** zijn de tekstfuncties: samenvatten, vertalen, kijken hoe erg twee teksten op elkaar lijken, stemming bepalen, spelling verbeteren en vrije tekst schrijven. Handig, maar voor een data-analist minder interessant dan de rest. Ze zijn op Engels afgestemd, en ai_translate heeft Nederlands niet eens als doeltaal.

**vector_search, ai_search, ai_prep_search, ai_enrich en ai_transcribe** zijn voor zoeken op betekenis in grote stapels tekst. Denk aan "welke contracten gaan over een terugbetalingsregeling", zonder dat dat woord er letterlijk in staat. Ai_transcribe zet spraak om in tekst. Vooral nuttig voor wie zoeksystemen of chatbots bouwt, en grotendeels nog Preview of Beta.

## En Genie?

Genie kan deze functies ook gebruiken, maar dan moet je wel redelijk specifiek zijn. Volgens Databricks doet hij het pas echt als je hem dat leert, met voorbeeldquery's en instructies in je Genie-ruimte. En Genie moet in Unity Catalog natuurlijk de juiste toegang hebben.

Makkelijker is het om het resultaat op te slaan. Laat ai_query bijvoorbeeld één keer de plafonds uit de tekst halen en zet ze als kolom in je tabel. Dan is het voor Genie gewoon data, en kun je hem simpelweg vragen: "Welke aanbieders zitten boven 83% van hun plafond?"

## Wat heb je nodig?

Dit gedoe werkt niet zomaar overal. Hieraan moet je voldoen:

- Een **Pro- of Serverless SQL warehouse**, dus geen Classic. Of een cluster op Databricks Runtime 19 of hoger voor de predict-functies.
- De tabel staat in **Unity Catalog**, en jij mag hem lezen.
- **ai_predict_\\*, ai_detect_anomalies en ai_top_drivers zijn Beta.** Een beheerder moet "Predictive AI Functions" aanzetten op de Previews-pagina.
- **ai_forecast versie 2 is officieel uit**, maar bij sommige werkruimtes moet een beheerder "AI Forecast V2" eerst aanzetten.

## Conclusie

Bij nader inzien is dit best wel cool. Genie Research vind ik persoonlijk nog net iets cooler, maar dit komt een heel eind. Ik ben vooral benieuwd hoe bruikbaar het voor jou wordt als je de kosten ook meeneemt.`
  },
  {
    slug: "ai-in-databricks",
    title: "AI in Databricks: wat het is en wat ik ervan vind",
    summary: "Genie One, Genie Research, Genie Code en de rest: alle AI in Databricks kort belicht, met mijn eerlijke mening en voorbeelden uit de zorg.",
    category: "data-en-ai",
    datePublished: "2026-12-04",
    author: "Daniël Magis",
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
