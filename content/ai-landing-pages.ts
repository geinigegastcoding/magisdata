import type { Faq, OfferPackage } from "@/content/offer";

// Zichtbare tekst bewust kort: het beeld doet het werk, de details staan in de FAQ.
export type AiLandingPage = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  lede: string;
  serviceName: string;
  packageId: OfferPackage["id"];
  visual: "offerte" | "software" | "work";
  answer: { question: string; text: string };
  tiles: { kicker: string; title: string; items: { icon: TileIcon; title: string; text: string }[] };
  example?: string; // altijd verzonnen; de pagina zet er zelf "Fictief voorbeeld" boven
  comparison: { title: string; head: [string, string]; rows: { name: string; text: string; highlight?: boolean }[] };
  steps: { title: string; items: { title: string; text: string }[] };
  faqTitle: string;
  faqs: Faq[];
  ctaTitle: string;
  tryLink: { label: string; href: string };
};

export type TileIcon = "mail" | "users" | "receipt" | "table" | "file" | "send" | "folder" | "gauge";

export const aiLandingPages: AiLandingPage[] = [
  {
    slug: "ai-koppelen-aan-bedrijfssoftware",
    navLabel: "AI koppelen aan software",
    eyebrow: "Koppelingen via API en MCP",
    title: "AI koppelen aan je bedrijfssoftware.",
    lede: "Je e-mail, CRM en boekhouding blijven staan. AI werkt erin mee.",
    serviceName: "AI koppelen aan bedrijfssoftware",
    packageId: "pilot",
    visual: "software",
    answer: {
      question: "Hoe koppel je AI aan bestaande software?",
      text:
        "Dat kan via de API van je pakket of via MCP (Model Context Protocol), een open standaard waarmee AI gecontroleerd met andere software praat. AI krijgt alleen toegang tot wat een workflow nodig heeft."
    },
    tiles: {
      kicker: "Voorbeelden",
      title: "Dit kun je koppelen.",
      items: [
        { icon: "mail", title: "E-mail en agenda", text: "Microsoft 365, Google Workspace" },
        { icon: "users", title: "CRM", text: "HubSpot, Pipedrive, Teamleader" },
        { icon: "receipt", title: "Facturatie", text: "Moneybird, Exact Online, e-Boekhouden.nl" },
        { icon: "table", title: "Projecten en tarieven", text: "Excel, Google Sheets, Notion, Asana" }
      ]
    },
    comparison: {
      title: "Chatbot of gekoppeld systeem?",
      head: ["Aanpak", "In de praktijk"],
      rows: [
        { name: "Losse chatbot", text: "Je kopieert zelf alles heen en weer." },
        { name: "Vaste automatisering", text: "Goed bij stappen die altijd gelijk zijn." },
        { name: "Gekoppeld AI-systeem", text: "Begrijpt vrije tekst en haalt zelf de context op.", highlight: true }
      ]
    },
    steps: {
      title: "In drie stappen gekoppeld.",
      items: [
        { title: "In kaart", text: "Welke software en welk handwerk?" },
        { title: "Koppelen", text: "Met vaste rechten per systeem." },
        { title: "Testen", text: "Op je eigen aanvragen." }
      ]
    },
    faqTitle: "Vragen over koppelen.",
    faqs: [
      {
        question: "Wat is het verschil tussen een API en MCP?",
        answer:
          "Een API is de technische ingang van één softwarepakket. MCP (Model Context Protocol) is een open standaard die beschrijft hoe een AI-model zulke ingangen als gereedschap gebruikt. Vaak werken ze samen: MCP is de laag voor het AI-model, met daaronder de API van je pakket."
      },
      {
        question: "Wat als mijn software geen API heeft?",
        answer:
          "Dan kijken we naar een export, een gedeelde map of een e-mailstroom als bron. Soms is dat voldoende. Is er geen betrouwbare route, dan hoor je dat vóór de start en kiezen we een ander proces voor de pilot."
      },
      {
        question: "Kan AI per ongeluk gegevens wijzigen in mijn CRM of boekhouding?",
        answer:
          "Dat beperken we via de rechten. Waar het kan, start een koppeling met alleen lezen en het klaarzetten van concepten. Acties zoals wijzigen of versturen zetten we pas aan als dat is afgesproken, en dan pas na jouw goedkeuring."
      },
      {
        question: "Wat kost het om AI aan mijn software te koppelen?",
        answer:
          "Een AI-Systeem Implementatie begint vanaf €1.495 excl. btw. Daarin zitten een koppeling aan 2–3 bestaande kernsystemen en een eerste workflow, met oplevering binnen 5–10 werkdagen. Meer systemen en workflows vallen onder de volledige uitrol vanaf €2.495 excl. btw."
      }
    ],
    ctaTitle: "Is jouw software te koppelen?",
    tryLink: { label: "Bekijk alle koppelingen", href: "/koppelingen/" }
  },
  {
    slug: "ai-offerte-assistent",
    navLabel: "AI Offerte-assistent",
    eyebrow: "AI Offerte- & Intake-Assistent",
    title: "Van klantaanvraag naar conceptofferte, zonder overtypen.",
    lede: "Spreek een memo in of stuur de aanvraag door. Jij controleert en verstuurt.",
    serviceName: "AI Offerte- & Intake-Assistent",
    packageId: "pilot",
    visual: "offerte",
    answer: {
      question: "Wat is een AI offerte-assistent?",
      text:
        "Een AI offerte-assistent zet een klantaanvraag, e-mail of spraakmemo om in een conceptofferte. Hij gebruikt je eigen tarieven en sjabloon en markeert wat nog ontbreekt. Jij hoeft niets over te typen: je leest het concept na en verstuurt het."
    },
    tiles: {
      kicker: "Wat hij overneemt",
      title: "Minder typen, sneller reageren.",
      items: [
        { icon: "mail", title: "Intake", text: "Aanvraag samengevat, met open vragen." },
        { icon: "file", title: "Offerte", text: "Concept in je huisstijl en met je tarieven." },
        { icon: "send", title: "Opvolging", text: "Een bericht klaar voor elke open offerte." },
        { icon: "folder", title: "Dossier", text: "Korte briefing voor je belt." }
      ]
    },
    comparison: {
      title: "Voor wie elke week offertes maakt.",
      head: ["Bedrijf", "Voorbeeld"],
      rows: [
        { name: "Bouw en installatie", text: "Memo na de opname wordt een concept met materiaal en uren.", highlight: true },
        { name: "Bureaus", text: "Gespreksnotities worden een voorstel met scope en planning." },
        { name: "Advies", text: "Een klantvraag wordt een aanpak in fasen." },
        { name: "Makelaars", text: "Een aanvraag wordt een opdrachtvoorstel." }
      ]
    },
    steps: {
      title: "Klaar in 5–10 werkdagen.",
      items: [
        { title: "Voorbeelden", text: "Jij levert offertes en tarieven aan." },
        { title: "Koppelen", text: "Wij richten de assistent in." },
        { title: "Testen", text: "Samen, op echte aanvragen." }
      ]
    },
    faqTitle: "Vragen over de assistent.",
    faqs: [
      {
        question: "Kan de AI een verkeerde prijs in een offerte zetten?",
        answer:
          "AI kan fouten maken, daarom is controle een vast onderdeel. De assistent gebruikt tarieven uit jouw prijslijst en markeert regels waarvoor geen tarief bestaat. Er gaat geen offerte naar een klant voordat jij die hebt goedgekeurd."
      },
      {
        question: "Werkt een spraakmemo ook vanaf de bouwplaats?",
        answer:
          "Ja, dat is een van de situaties waarvoor de assistent bedoeld is. Je spreekt op je telefoon in wat je hebt gezien en afgesproken. De opname wordt uitgeschreven en verwerkt tot een concept, met een lijst van punten die nog ontbreken."
      },
      {
        question: "Moet ik overstappen op andere offertesoftware?",
        answer:
          "Nee, het uitgangspunt is dat je blijft werken met wat je hebt. We controleren vooraf of je pakket te koppelen is. Kan dat niet rechtstreeks, dan levert de assistent het concept in je eigen Word-, Excel- of Google-sjabloon."
      },
      {
        question: "Wat kost de AI Offerte- & Intake-Assistent?",
        answer:
          "De assistent is te bouwen als eerste workflow binnen de AI-Systeem Implementatie, vanaf €1.495 excl. btw. Dat is inclusief de koppeling aan 2–3 bestaande kernsystemen."
      }
    ],
    ctaTitle: "Zien hoe jouw offerte eruitziet?",
    tryLink: { label: "Probeer de offerte-demo", href: "/gratis-tools/offerte-demo/" }
  },
  {
    slug: "ai-automatisering-mkb",
    navLabel: "AI-automatisering MKB",
    eyebrow: "Voor zzp, eenmanszaak en MKB",
    title: "AI-automatisering voor het MKB.",
    lede: "Minder uren kwijt aan offertes, opvolging en administratie. Met de software die je al hebt.",
    serviceName: "AI-automatisering voor het MKB",
    packageId: "pilot",
    visual: "work",
    answer: {
      question: "Wat is AI-automatisering?",
      text:
        "AI-automatisering betekent dat een AI-systeem terugkerend kantoorwerk voorbereidt: aanvragen lezen, offertes opstellen, dossiers samenvatten en opvolging klaarzetten. Begin met één proces dat vaak voorkomt en makkelijk te controleren is."
    },
    tiles: {
      kicker: "Waar je begint",
      title: "Vier processen die zich goed lenen.",
      items: [
        { icon: "file", title: "Offertes", text: "Van e-mail of memo naar concept." },
        { icon: "send", title: "Opvolging", text: "Zien wat blijft liggen, bericht klaar." },
        { icon: "folder", title: "Klantdossiers", text: "De stand van zaken op één plek." },
        { icon: "gauge", title: "Administratie", text: "Overzichten ingevuld, afwijkingen gemarkeerd." }
      ]
    },
    example:
      "Een zelfstandige coach krijgt elke week een paar aanvragen per mail. AI zet bij elke aanvraag een antwoord en een offerte met de eigen tarieven klaar. De coach leest ze na, past aan waar nodig en verstuurt.",
    comparison: {
      title: "Wat laat je aan AI over?",
      head: ["Soort werk", "Advies"],
      rows: [
        { name: "Vaak en te controleren", text: "Hier begin je.", highlight: true },
        { name: "Altijd hetzelfde", text: "Een gewone koppeling is vaak goedkoper." },
        { name: "Zeldzaam maatwerk", text: "Laat het bij je specialist." },
        { name: "Besluiten over mensen", text: "Dat blijft mensenwerk." }
      ]
    },
    steps: {
      title: "Klein beginnen, dan uitbreiden.",
      items: [
        { title: "Demo", text: "15 minuten, gratis." },
        { title: "Pilot", text: "Eerste workflow in 5–10 werkdagen." },
        { title: "Uitbreiden", text: "5–10 workflows en AI-spelregels." }
      ]
    },
    faqTitle: "Vragen over AI in je bedrijf.",
    faqs: [
      {
        question: "Wat kost AI-automatisering voor een zzp'er of MKB-bedrijf?",
        answer:
          "Wil je het zelf doen, dan is de digitale AI-Werkplek Praktijkcursus van €495 excl. btw de instap. Laat je het liever inrichten, dan begint een pilot vanaf €1.495 excl. btw. Een volledige uitrol voor een heel team begint vanaf €2.495 excl. btw. Beheer is optioneel vanaf €195 per maand."
      },
      {
        question: "Hoeveel tijd bespaart AI-automatisering?",
        answer:
          "Dat hangt af van je aantallen en de tijd die je nu per aanvraag kwijt bent. We noemen daarom geen standaardpercentage. Met de calculator op de homepage reken je met je eigen cijfers, en tijdens een pilot meet je wat het echt oplevert."
      },
      {
        question: "Is mijn bedrijf niet te klein voor AI?",
        answer:
          "Nee. Ook als je alleen werkt kan een eerste workflow zinvol zijn, zolang aanvragen, mail en offertes regelmatig terugkomen. Maak je maar een enkele offerte per maand, dan is de cursus of een standaardtool meestal een betere eerste stap."
      },
      {
        question: "Wat moet ik regelen voor de EU AI Act?",
        answer:
          "Artikel 4 vraagt organisaties die AI gebruiken om maatregelen te nemen die de AI-geletterdheid van medewerkers ondersteunen. Een AI-spelregelsdocument en uitleg aan iedereen die meewerkt zijn daarvoor een praktische basis. Voor toepassingen met een hoger risico gelden meer regels. Vraag in dat geval juridisch advies."
      }
    ],
    ctaTitle: "Welk werk kost jou de meeste tijd?",
    tryLink: { label: "Bekijk de gratis tools", href: "/gratis-tools/" }
  }
];

export function getAiLandingPage(slug: string) {
  return aiLandingPages.find((page) => page.slug === slug);
}
