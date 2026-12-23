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
    id: "pilot",
    label: "Pilot / start",
    name: "AI-Systeem Implementatie",
    priceEuro: 1495,
    from: true,
    delivery: "Oplevering binnen 5–10 werkdagen",
    summary: "Eén werkende workflow op de software die je al gebruikt. De logische eerste stap.",
    features: [
      "Koppeling aan 2–3 bestaande kernsystemen",
      "Eerste kern-workflow, bijvoorbeeld de Offerte- & Intake-Assistent",
      "Ingericht op je eigen huisstijl en tarieven",
      "Menselijke goedkeuring voordat iets naar een klant gaat"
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
    delivery: "Planning in overleg, op basis van de scope",
    summary: "Eén AI-systeem voor het hele team, met de kennis en schrijfstijl van je bedrijf.",
    features: [
      "Volledige koppeling van de systemen waar je team mee werkt",
      "Bedrijfskennisbank en vaste tone-of-voice",
      "5–10 workflows voor het team",
      "AI-spelregelsdocument, met AI-geletterdheid (artikel 4 EU AI Act) als basis"
    ],
    extra: `Optioneel beheer vanaf €${managementFromEuro} per maand`,
    cta: "Bespreek een uitrol"
  },
  {
    id: "cursus",
    label: "Digitaal / team-instap",
    name: "AI-Werkplek Praktijkcursus",
    priceEuro: 495,
    from: false,
    delivery: "Digitaal, inschrijven op aanvraag",
    summary: "Voor ondernemers die zelf en met hun team gestructureerd met AI willen leren werken.",
    features: [
      "Leer AI inzetten op je eigen processen",
      "Een vaste werkwijze in plaats van losse prompts",
      "Voor de ondernemer en het team",
      "Handige voorbereiding op een eigen AI-systeem"
    ],
    cta: "Vraag inschrijving aan"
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
      "MagisData bouwt één samenwerkend AI-systeem op de software die je bedrijf al gebruikt: e-mail, agenda, CRM, facturatie, projecttools en tarieflijsten. Dat systeem bereidt terugkerend werk voor, zoals conceptoffertes, opvolging van openstaande offertes en samenvattingen van klantdossiers. Jij of je team keurt goed wat er naar buiten gaat."
  },
  {
    question: "Moeten we nieuwe software leren?",
    answer:
      "Nee. Het AI-systeem werkt via koppelingen met de programma's die je al hebt. Een conceptofferte of samenvatting verschijnt op de plek waar je er nu ook mee werkt. Bij de oplevering laten we zien wat het systeem doet en waar jij controleert."
  },
  {
    question: "Wat kost een AI-systeem voor een MKB-bedrijf?",
    answer:
      "Bij MagisData start een AI-Systeem Implementatie vanaf €1.495 excl. btw: een koppeling aan 2–3 kernsystemen plus een eerste workflow. Een volledige uitrol voor het hele team begint vanaf €2.495 excl. btw, met optioneel beheer vanaf €195 per maand. De AI-Werkplek Praktijkcursus kost €495 excl. btw. Abonnementen van je eigen software en van het gekozen AI-platform vallen daarbuiten."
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
    question: "Wat gebeurt er met onze bedrijfs- en klantgegevens?",
    answer:
      "We geven het systeem alleen toegang tot de gegevens die een workflow nodig heeft. Voor de start leggen we vast welke systemen worden gekoppeld, met welke rechten, welk AI-platform de gegevens verwerkt en welke verwerkersafspraken daarbij horen. Twijfel je over een gegevenssoort, dan blijft die buiten de workflow."
  },
  {
    question: "Voor welke bedrijven is dit bedoeld?",
    answer:
      "Voor Nederlandse MKB-bedrijven en bureaus van ongeveer 3 tot 40 medewerkers: zakelijke dienstverleners, bureaus, makelaars, adviesbureaus en bouw-, installatie- en technische bedrijven. Het past vooral als je elke week aanvragen, offertes of dossiers verwerkt."
  },
  {
    question: "Wat vraagt de EU AI Act van ons bedrijf?",
    answer:
      "Artikel 4 van de EU AI Act gaat over AI-geletterdheid: organisaties die AI gebruiken, nemen maatregelen die de AI-kennis van hun medewerkers ondersteunen. In de volledige uitrol zit daarom een AI-spelregelsdocument: wat mag wel en niet in AI, wie controleert en welke systemen zijn goedgekeurd. Dit is een praktische basis en geen juridisch advies."
  }
];
