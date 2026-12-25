import type { Faq } from "@/content/offer";

export type ToolPage = {
  slug: string;
  name: string;
  tile: string;
  title: string;
  lede: string;
  seoTitle: string;
  seoDescription: string;
  faqs: Faq[];
  next: { label: string; href: string };
};

export const toolPath = (slug: string) => `/gratis-tools/${slug}/`;

export const tools: ToolPage[] = [
  {
    slug: "offerte-demo",
    name: "Offerte-demo",
    tile: "Typ een aanvraag en zie de conceptofferte ontstaan.",
    title: "Van aanvraag naar conceptofferte.",
    lede: "Kies een voorbeeld of typ je eigen aanvraag.",
    seoTitle: "Offerte maken uit een aanvraag: gratis demo | MagisData",
    seoDescription:
      "Typ een klantaanvraag en zie direct een conceptofferte met aantallen, tarieven en open vragen. Gratis te proberen met je eigen prijslijst, zonder account.",
    faqs: [
      {
        question: "Zit er echte AI in deze demo?",
        answer:
          "Nee. De demo herkent woorden en aantallen met vaste regels, zodat je aanvraag je browser niet verlaat. In een echt systeem leest een AI-model de aanvraag. Dat begrijpt ook vrije zinnen, spraakmemo’s en bijlagen."
      },
      {
        question: "Kan ik de offerte echt gebruiken?",
        answer:
          "Je kunt de tekst kopiëren of als pdf bewaren. Vul dan eerst je eigen tarieven in, want de voorbeeldprijzen zijn verzonnen. Controleer aantallen, btw en voorwaarden voordat je iets verstuurt."
      },
      {
        question: "Waarom blijven er vragen openstaan?",
        answer:
          "Omdat raden bij een offerte geld kost. Staat er geen tarief, aantal of adres in de aanvraag, dan meldt de demo dat. Een goed ingericht AI-systeem doet hetzelfde."
      }
    ],
    next: { label: "Zo werkt de AI Offerte-assistent", href: "/ai-offerte-assistent/" }
  },
  {
    slug: "offertes-opvolgen",
    name: "Opvolg-radar",
    tile: "Zie welke offerte vandaag aandacht vraagt.",
    title: "Welke offerte volg je vandaag op?",
    lede: "De radar sorteert je open offertes en schrijft het bericht.",
    seoTitle: "Offertes opvolgen: gratis radar en voorbeeldberichten",
    seoDescription:
      "Plak je openstaande offertes erin en zie welke klant je vandaag belt of mailt. Met een kant-en-klaar bericht per offerte. Gratis en zonder account.",
    faqs: [
      {
        question: "Wanneer kun je een offerte het beste opvolgen?",
        answer:
          "Daar bestaat geen vaste regel voor. De radar gebruikt deze indeling: na 4 dagen een berichtje, na 10 dagen bellen, na 3 weken een laatste check en na 45 dagen afsluiten. Zie het als startpunt en kijk wat bij jouw klanten past."
      },
      {
        question: "Worden mijn klantgegevens opgeslagen?",
        answer:
          "Nee. De radar rekent in je eigen browser en stuurt niets naar MagisData of een AI-dienst. Sluit je de pagina, dan is je lijst weg."
      },
      {
        question: "Kan dit ook automatisch?",
        answer:
          "Ja. Een AI-systeem kan je open offertes rechtstreeks uit je CRM of boekhouding halen, eerdere mails meelezen en het bericht als concept in je mailbox zetten. Jij leest het na en verstuurt."
      }
    ],
    next: { label: "Bekijk welke software je kunt koppelen", href: "/koppelingen/" }
  },
  {
    slug: "klantdossier",
    name: "Klantdossier-demo",
    tile: "Zie wat je weet voordat je opneemt.",
    title: "Je klant belt. Wat weet je al?",
    lede: "Alles uit je programma’s op één pagina. Zet een bron uit en zie wat je mist.",
    seoTitle: "Klantdossier met AI: gratis demo voor het MKB | MagisData",
    seoDescription:
      "Zie hoe AI losse informatie uit e-mail, offertes, facturen, agenda en CRM samenvat tot één klantdossier. Interactieve demo met voorbeeldklanten, zonder account.",
    faqs: [
      {
        question: "Wat is een klantdossier met AI?",
        answer:
          "Een korte samenvatting van alles wat er over een klant bekend is, gemaakt uit de programma’s die je al gebruikt. AI leest mee in e-mail, offertes, facturen, agenda en CRM en zet het belangrijkste bovenaan. Jij leest het voordat je belt."
      },
      {
        question: "Zit er echte AI in deze demo?",
        answer:
          "Nee. De klanten zijn verzonnen en de samenvattingen staan klaar. Je ziet wel hoe het werkt: pas als bronnen samenkomen, vallen verbanden op die je per programma mist."
      },
      {
        question: "Mag AI zomaar in klantgegevens lezen?",
        answer:
          "Alleen met duidelijke afspraken. Je bepaalt per bron wat het systeem mag lezen, legt met de leverancier vast hoe die met de gegevens omgaat en geeft wie met je meewerkt alleen toegang tot wat die nu ook mag zien."
      }
    ],
    next: { label: "Zo werkt AI koppelen aan je software", href: "/ai-koppelen-aan-bedrijfssoftware/" }
  },
  {
    slug: "ai-spelregels",
    name: "AI-spelregels",
    tile: "Maak duidelijke AI-regels voor je bedrijf.",
    title: "AI-spelregels voor je bedrijf.",
    lede: "Kies wat mag. Het document schrijft zichzelf.",
    seoTitle: "AI-spelregels voor je bedrijf maken: gratis generator",
    seoDescription:
      "Maak een AI-beleid op één pagina: welke tools mogen, welke gegevens niet en wie controleert. Een praktische basis bij artikel 4 van de EU AI Act.",
    faqs: [
      {
        question: "Is een AI-beleid verplicht voor het MKB?",
        answer:
          "Artikel 4 van de EU AI Act gaat over AI-geletterdheid: organisaties die AI gebruiken, nemen maatregelen die de AI-kennis van hun medewerkers ondersteunen. Een document met spelregels schrijft de wet niet letterlijk voor, maar het is een praktische manier om dat vast te leggen en uit te leggen."
      },
      {
        question: "Is dit document genoeg om aan de wet te voldoen?",
        answer:
          "Dat kunnen we niet beloven. Het hangt af van hoe je AI gebruikt. Leg de regels ook uit aan iedereen die meewerkt en vraag juridisch advies als AI meebeslist over mensen of als je met gevoelige gegevens werkt."
      },
      {
        question: "Waarom moet het account van het bedrijf zijn?",
        answer:
          "Dan bepaal jij de instellingen, zoals wie toegang heeft en of gesprekken gebruikt mogen worden voor training. Bij privéaccounts heb je daar als bedrijf geen zicht op."
      }
    ],
    next: { label: "Leer het zelf: AI-Werkplek Praktijkcursus", href: "/diensten/#prijzen" }
  }
];

export const getTool = (slug: string) => tools.find((tool) => tool.slug === slug)!;
