// Eén bron voor aanbod, prijzen en veelgestelde vragen.
// Homepage, /diensten/, de landingspagina's en de structured data lezen allemaal hieruit.
// Wijzig je hier een prijs, pas dan ook public/llms.txt aan (tests/site.test.mjs controleert dat).

export type Faq = { question: string; answer: string };

export type OfferPackage = {
  id: "pilot" | "uitrol" | "cursus";
  label: string;
  name: string;
  priceEuro: number;
  from: boolean; // true = "vanaf"
  delivery: string;
  summary: string;
  features: string[];
  extra?: string;
  cta: string;
  featured?: boolean;
};

export const managementFromEuro = 195;

export const packages: OfferPackage[] = [
  {
    id: "cursus",
    label: "Zelf doen / instap",
    name: "AI-Werkplek Praktijkcursus",
    priceEuro: 495,
    from: false,
    delivery: "Digitaal, inschrijven op aanvraag",
    summary: "Zelf leren werken met AI, op je eigen werk.",
    features: [
      "Direct toepassen op je eigen processen",
      "Vaste werkwijze in plaats van losse prompts",
      "Ook als je alleen werkt"
    ],
    cta: "Vraag inschrijving aan"
  },
  {
    id: "pilot",
    label: "Pilot / start",
    name: "AI-Systeem Implementatie",
    priceEuro: 1495,
    from: true,
    delivery: "Klaar in 5–10 werkdagen",
    summary: "Eén werkende workflow op je eigen software.",
    features: [
      "2–3 systemen gekoppeld",
      "Eerste workflow, zoals offertes en intake",
      "In je eigen huisstijl, met je eigen tarieven"
    ],
    cta: "Bespreek een pilot",
    featured: true
  },
  {
    id: "uitrol",
    label: "Team & multi-systeem",
    name: "Volledige AI-Uitrol",
    priceEuro: 2495,
    from: true,
    delivery: "Planning in overleg",
    summary: "Eén AI-systeem voor het hele team.",
    features: [
      "Alle systemen van je team gekoppeld",
      "5–10 workflows",
      "Kennisbank en eigen tone-of-voice",
      "AI-spelregels (basis voor artikel 4 AI Act)"
    ],
    extra: `Optioneel beheer vanaf €${managementFromEuro} per maand`,
    cta: "Bespreek een uitrol"
  }
];

export function getPackage(id: OfferPackage["id"]) {
  return packages.find((item) => item.id === id)!;
}

export function formatEuro(amount: number) {
  return `€${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function priceLabel(item: OfferPackage) {
  return `${item.from ? "vanaf " : ""}${formatEuro(item.priceEuro)}`;
}

export const homepageFaqs: Faq[] = [
  {
    question: "Wat bouwt MagisData precies?",
    answer:
      "MagisData bouwt één samenwerkend AI-systeem op de software die je bedrijf al gebruikt: e-mail, agenda, CRM, facturatie, projecttools en tarieflijsten. Dat systeem bereidt terugkerend werk voor, zoals conceptoffertes, opvolging van openstaande offertes en samenvattingen van klantdossiers. Jij keurt goed wat er naar buiten gaat."
  },
  {
    question: "Moet ik nieuwe software leren?",
    answer:
      "Nee. Het AI-systeem werkt via koppelingen met de programma's die je al hebt. Een conceptofferte of samenvatting verschijnt op de plek waar je er nu ook mee werkt. Bij de oplevering laten we zien wat het systeem doet en waar jij controleert."
  },
  {
    question: "Wat kost een AI-systeem voor een zzp'er of MKB-bedrijf?",
    answer:
      "Bij MagisData start een AI-Systeem Implementatie vanaf €1.495 excl. btw: een koppeling aan 2–3 kernsystemen plus een eerste workflow. Wil je het liever zelf doen, dan is de digitale AI-Werkplek Praktijkcursus van €495 excl. btw de instap. Een volledige uitrol voor een heel team begint vanaf €2.495 excl. btw, met optioneel beheer vanaf €195 per maand. Abonnementen van je eigen software en van het gekozen AI-platform vallen daarbuiten."
  },
  {
    question: "Hoe snel draait de eerste workflow?",
    answer:
      "Een pilot leveren we binnen 5–10 werkdagen op, gerekend vanaf het moment dat de toegang tot je systemen geregeld is en je voorbeelden en tarieven zijn aangeleverd. Daarna kun je op basis van echt gebruik besluiten of je uitbreidt."
  },
  {
    question: "Verstuurt de AI zelf offertes of e-mails naar klanten?",
    answer:
      "Nee, de basis is dat AI voorbereidt en een mens goedkeurt. Een offerte, antwoord of herinnering staat klaar als concept. Wil je later een stap laten automatiseren, dan leggen we vooraf vast welke stap dat is en welke controle erop zit."
  },
  {
    question: "Wat gebeurt er met mijn bedrijfs- en klantgegevens?",
    answer:
      "We geven het systeem alleen toegang tot de gegevens die een workflow nodig heeft. Voor de start leggen we vast welke systemen worden gekoppeld, met welke rechten, welk AI-platform de gegevens verwerkt en welke verwerkersafspraken daarbij horen. Twijfel je over een gegevenssoort, dan blijft die buiten de workflow."
  },
  {
    question: "Voor welke bedrijven is dit bedoeld?",
    answer:
      "Juist ook voor zzp'ers, eenmanszaken en kleine ondernemers, of je nu alleen werkt of met vijf mensen. Denk aan coaches, copywriters, fotografen, virtueel assistenten, adviseurs, makelaars, bureaus en installateurs. Grotere MKB-bedrijven zijn ook welkom. Het past zolang aanvragen, mail en offertes regelmatig terugkomen."
  },
  {
    question: "Wat vraagt de EU AI Act van mijn bedrijf?",
    answer:
      "Artikel 4 van de EU AI Act gaat over AI-geletterdheid: organisaties die AI gebruiken, nemen maatregelen die de AI-kennis van hun medewerkers ondersteunen. In de volledige uitrol zit daarom een AI-spelregelsdocument: wat mag wel en niet in AI, wie controleert en welke systemen zijn goedgekeurd. Dit is een praktische basis en geen juridisch advies."
  }
];
