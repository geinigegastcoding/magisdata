import type { Faq, OfferPackage } from "@/content/offer";

export type AiLandingPage = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  lede: string;
  serviceName: string;
  packageId: OfferPackage["id"];
  answer: { question: string; paragraphs: string[] };
  flow: { title: string; items: { title: string; text: string }[]; footer: string };
  rows: {
    kicker: string;
    title: string;
    intro: string;
    resultLabel: string;
    items: { label: string; title: string; text: string; outcome: string }[];
    note: string;
  };
  comparison: {
    kicker: string;
    title: string;
    intro: string;
    head: [string, string];
    rows: { name: string; text: string; highlight?: boolean }[];
  };
  steps: { title: string; intro: string; items: { title: string; text: string }[] };
  faqTitle: string;
  faqs: Faq[];
  ctaTitle: string;
};

export const aiLandingPages: AiLandingPage[] = [
  {
    slug: "ai-koppelen-aan-bedrijfssoftware",
    navLabel: "AI koppelen aan software",
    eyebrow: "Koppelingen via API en MCP",
    title: "AI koppelen aan de bedrijfssoftware die je al hebt.",
    lede:
      "Je e-mail, agenda, CRM, facturatie en projecttools blijven staan. MagisData legt er één AI-systeem overheen dat de juiste gegevens ophaalt en het terugkerende werk voorbereidt.",
    serviceName: "AI koppelen aan bedrijfssoftware",
    packageId: "pilot",
    answer: {
      question: "Hoe koppel je AI aan bestaande bedrijfssoftware?",
      paragraphs: [
        "Je koppelt AI aan bedrijfssoftware via de API van het pakket of via MCP (Model Context Protocol), een open standaard waarmee een AI-model op een gecontroleerde manier met andere software praat. Het model krijgt alleen toegang tot de gegevens en acties die een workflow nodig heeft.",
        "In de praktijk begin je met 2–3 systemen en één workflow. Een aanvraag komt binnen per e-mail, de AI zoekt de klant op in het CRM, pakt de tarieven erbij en zet een concept klaar. Een medewerker controleert en verstuurt."
      ]
    },
    flow: {
      title: "Eén vraag, drie systemen",
      items: [
        { title: "E-mail", text: "Nieuwe aanvraag van een klant" },
        { title: "CRM en tarieven", text: "Historie en juiste prijzen" },
        { title: "Concept klaar", text: "Jij controleert en verstuurt" }
      ],
      footer: "Toegang per workflow vastgelegd"
    },
    rows: {
      kicker: "Wat je kunt koppelen",
      title: "Je systemen gaan samenwerken.",
      intro:
        "De meeste zakelijke pakketten hebben een API. Of een koppeling kan, en met welke rechten, controleren we voordat je een akkoord geeft.",
      resultLabel: "Voorbeelden",
      items: [
        {
          label: "Communicatie",
          title: "E-mail en agenda",
          text: "Aanvragen herkennen, gesprekken samenvatten, conceptantwoorden klaarzetten en afspraken voorbereiden met de juiste context.",
          outcome: "Microsoft 365, Google Workspace"
        },
        {
          label: "Klanten",
          title: "CRM en klantdossiers",
          text: "Klantgegevens ophalen, contactmomenten samenvatten en openstaande deals signaleren die opvolging nodig hebben.",
          outcome: "HubSpot, Pipedrive, Teamleader"
        },
        {
          label: "Financieel",
          title: "Facturatie en boekhouding",
          text: "Offertes en facturen terugvinden, een concept klaarzetten en zien wat nog openstaat. Definitief boeken blijft bij jou.",
          outcome: "Moneybird, Exact Online, e-Boekhouden.nl"
        },
        {
          label: "Uitvoering",
          title: "Projecttools en tarieflijsten",
          text: "Uren, taken, prijslijsten en sjablonen gebruiken als bron, zodat een concept klopt met hoe je werkelijk werkt.",
          outcome: "Excel, Google Sheets, Notion, Asana"
        }
      ],
      note: "Genoemde pakketten zijn voorbeelden. De mogelijkheden hangen af van je abonnement en de API van de leverancier."
    },
    comparison: {
      kicker: "Drie manieren",
      title: "Losse chatbot, vaste automatisering of een gekoppeld AI-systeem?",
      intro:
        "Alle drie hebben een plek. Het verschil zit in wie de context aanlevert en hoeveel variatie het werk heeft.",
      head: ["Aanpak", "Wanneer het past"],
      rows: [
        { name: "Losse chatbot", text: "Handig voor losse vragen. Je kopieert zelf alle context erin en het antwoord er weer uit." },
        { name: "Vaste automatisering", text: "Sterk bij stappen die altijd gelijk zijn. Loopt vast zodra een aanvraag net anders is geformuleerd." },
        { name: "Gekoppeld AI-systeem", text: "Begrijpt vrije tekst, haalt zelf context uit je systemen en zet een concept klaar voor controle.", highlight: true }
      ]
    },
    steps: {
      title: "Zo komt een koppeling tot stand.",
      intro: "Eerst klein en controleerbaar, daarna pas breder.",
      items: [
        { title: "Systemen in kaart", text: "We bekijken welke software je gebruikt, welke gegevens nodig zijn en waar het handwerk zit." },
        { title: "Rechten en koppeling", text: "We leggen per systeem vast wat AI mag lezen en klaarzetten, en bouwen de API- of MCP-koppeling." },
        { title: "Testen met echt werk", text: "Je team test de workflow op echte aanvragen. Wat niet klopt, passen we aan voordat het in gebruik gaat." }
      ]
    },
    faqTitle: "Vragen over AI-koppelingen.",
    faqs: [
      {
        question: "Wat is het verschil tussen een API en MCP?",
        answer:
          "Een API is de technische ingang van één softwarepakket. MCP (Model Context Protocol) is een open standaard die beschrijft hoe een AI-model zulke ingangen als gereedschap gebruikt. Vaak werken ze samen: MCP is de laag voor het AI-model, met daaronder de API van je pakket."
      },
      {
        question: "Wat als onze software geen API heeft?",
        answer:
          "Dan kijken we naar een export, een gedeelde map of een e-mailstroom als bron. Soms is dat voldoende. Is er geen betrouwbare route, dan hoor je dat vóór de start en kiezen we een ander proces voor de pilot."
      },
      {
        question: "Kan AI per ongeluk gegevens wijzigen in ons CRM of onze boekhouding?",
        answer:
          "Dat beperken we via de rechten. Waar het kan, start een koppeling met alleen lezen en het klaarzetten van concepten. Acties zoals wijzigen of versturen zetten we pas aan als dat is afgesproken, met een goedkeuring door een medewerker."
      },
      {
        question: "Wat kost het om AI aan onze software te koppelen?",
        answer:
          "Een AI-Systeem Implementatie begint vanaf €1.495 excl. btw. Daarin zitten een koppeling aan 2–3 bestaande kernsystemen en een eerste workflow, met oplevering binnen 5–10 werkdagen. Meer systemen en workflows vallen onder de volledige uitrol vanaf €2.495 excl. btw."
      }
    ],
    ctaTitle: "Benieuwd of jouw software te koppelen is?"
  },
  {
    slug: "ai-offerte-assistent",
    navLabel: "AI Offerte-assistent",
    eyebrow: "AI Offerte- & Intake-Assistent",
    title: "Van klantaanvraag naar conceptofferte in 60 seconden.",
    lede:
      "Spreek na een bezoek een memo in of stuur de aanvraag door. De assistent zet een conceptofferte klaar in je eigen huisstijl, met je eigen tarieven. Jij controleert en verstuurt.",
    serviceName: "AI Offerte- & Intake-Assistent",
    packageId: "pilot",
    answer: {
      question: "Wat is een AI offerte-assistent?",
      paragraphs: [
        "Een AI offerte-assistent zet een klantaanvraag, e-mail of spraakmemo om in een conceptofferte. Hij haalt de klantvraag, werkzaamheden en aantallen uit de tekst, zoekt de tarieven op in je prijslijst en vult je offertesjabloon in.",
        "MagisData richt de assistent in op je eigen software, tarieven en schrijfstijl. Na die inrichting staat een concept in ongeveer 60 seconden klaar. De tijd voor je eigen controle komt daarbij, want de prijs en de belofte aan de klant blijven jouw beslissing."
      ]
    },
    flow: {
      title: "Van memo naar concept",
      items: [
        { title: "Aanvraag of spraakmemo", text: "In gewone taal, vanaf kantoor of onderweg" },
        { title: "AI vult je sjabloon", text: "Werkzaamheden, aantallen en tarieven" },
        { title: "Jij keurt goed", text: "Aanpassen, versturen, opvolgen" }
      ],
      footer: "Ontbrekende gegevens worden gemarkeerd"
    },
    rows: {
      kicker: "Wat de assistent overneemt",
      title: "Minder typen tussen aanvraag en akkoord.",
      intro:
        "De tijd gaat meestal niet zitten in de prijs bepalen, maar in uitzoeken, overtypen en opvolgen. Precies die stappen bereidt de assistent voor.",
      resultLabel: "Wat je krijgt",
      items: [
        {
          label: "Intake",
          title: "De aanvraag compleet maken",
          text: "De assistent vat de vraag samen en laat zien welke informatie nog mist, zoals maten, aantallen, locatie of gewenste datum.",
          outcome: "Een samenvatting met een lijst open vragen voor de klant"
        },
        {
          label: "Offerte",
          title: "Conceptofferte in je huisstijl",
          text: "Werkzaamheden, tarieven en voorwaarden komen uit jouw eigen prijslijst en sjablonen. Staat een tarief er niet in, dan wordt die regel gemarkeerd.",
          outcome: "Een concept in je eigen sjabloon of offertesoftware"
        },
        {
          label: "Opvolging",
          title: "Openstaande offertes in beeld",
          text: "Je ziet welke offertes op reactie wachten, met per klant een voorstel voor een persoonlijk opvolgbericht.",
          outcome: "Een opvolglijst met conceptberichten"
        },
        {
          label: "Dossier",
          title: "Klantdossier samengevat",
          text: "Eerdere offertes, mails en afspraken staan kort op een rij voordat je belt of langsgaat.",
          outcome: "Een korte briefing per klant"
        }
      ],
      note: "De exacte invulling hangt af van je software, prijslijst en manier van calculeren."
    },
    comparison: {
      kicker: "Voor wie",
      title: "Voor bedrijven die elke week offertes maken.",
      intro:
        "Hoe vaker een offerte uit terugkerende onderdelen bestaat, hoe meer de assistent kan voorbereiden. Bij puur maatwerk ligt de winst vooral in intake en opvolging.",
      head: ["Type bedrijf", "Waar de assistent mee helpt"],
      rows: [
        { name: "Bouw, installatie en techniek", text: "Een spraakmemo na de opname wordt een concept met werkzaamheden, materialen en uren uit je prijslijst.", highlight: true },
        { name: "Bureaus en dienstverleners", text: "Notities uit een kennismaking worden een voorstel met scope, planning en vaste tarieven." },
        { name: "Advies en consultancy", text: "Een klantvraag wordt een opzet met aanpak, fasering en aannames die je zelf aanscherpt." },
        { name: "Makelaars", text: "Een aanvraag wordt een opdrachtvoorstel met de juiste diensten, courtage en voorwaarden als concept." }
      ]
    },
    steps: {
      title: "In 5–10 werkdagen naar een werkende assistent.",
      intro: "De planning start zodra de toegang en voorbeelden er zijn.",
      items: [
        { title: "Voorbeelden verzamelen", text: "Je levert een paar eerdere offertes, je tarieven en je sjabloon aan. Daaruit halen we de vaste opbouw." },
        { title: "Koppelen en inrichten", text: "We koppelen je e-mail, prijslijst en offertesoftware of CRM, en leggen vast wat de assistent wel en niet mag." },
        { title: "Testen op echte aanvragen", text: "We leggen concepten naast je eigen offertes en stellen bij tot je er met vertrouwen mee werkt." }
      ]
    },
    faqTitle: "Vragen over de offerte-assistent.",
    faqs: [
      {
        question: "Kan de AI een verkeerde prijs in een offerte zetten?",
        answer:
          "AI kan fouten maken, daarom is controle een vast onderdeel. De assistent gebruikt tarieven uit jouw prijslijst en markeert regels waarvoor geen tarief bestaat. Er gaat geen offerte naar een klant voordat iemand van je bedrijf die heeft goedgekeurd."
      },
      {
        question: "Werkt een spraakmemo ook vanaf de bouwplaats?",
        answer:
          "Ja, dat is een van de situaties waarvoor de assistent bedoeld is. Je spreekt op je telefoon in wat je hebt gezien en afgesproken. De opname wordt uitgeschreven en verwerkt tot een concept, met een lijst van punten die nog ontbreken."
      },
      {
        question: "Moeten we overstappen op andere offertesoftware?",
        answer:
          "Nee, het uitgangspunt is dat je blijft werken met wat je hebt. We controleren vooraf of je pakket te koppelen is. Kan dat niet rechtstreeks, dan levert de assistent het concept in je eigen Word-, Excel- of Google-sjabloon."
      },
      {
        question: "Wat kost de AI Offerte- & Intake-Assistent?",
        answer:
          "De assistent is te bouwen als eerste workflow binnen de AI-Systeem Implementatie, vanaf €1.495 excl. btw. Dat is inclusief de koppeling aan 2–3 bestaande kernsystemen."
      }
    ],
    ctaTitle: "Zien hoe jouw offerte er als concept uitziet?"
  },
  {
    slug: "ai-automatisering-mkb",
    navLabel: "AI-automatisering MKB",
    eyebrow: "Voor bedrijven van 3 tot 40 medewerkers",
    title: "AI-automatisering voor het MKB, zonder nieuw softwarepakket.",
    lede:
      "Offertes, aanvragen, opvolging en administratie kosten elke week uren. MagisData bouwt één AI-systeem dat dit werk voorbereidt in de programma's die je team al kent.",
    serviceName: "AI-automatisering voor het MKB",
    packageId: "uitrol",
    answer: {
      question: "Wat is AI-automatisering voor het MKB?",
      paragraphs: [
        "AI-automatisering betekent dat een AI-systeem terugkerend kantoorwerk voorbereidt of uitvoert: aanvragen lezen, offertes opstellen, klantdossiers samenvatten en opvolging klaarzetten. Anders dan bij klassieke automatisering kan de invoer gewone tekst of spraak zijn.",
        "Voor een MKB-bedrijf werkt het het best om te beginnen met één proces dat vaak voorkomt en makkelijk te controleren is. Werkt dat in de praktijk, dan komen de volgende workflows op dezelfde koppelingen en kennisbank."
      ]
    },
    flow: {
      title: "Klein beginnen, dan uitbreiden",
      items: [
        { title: "Eén proces", text: "Vaak, herkenbaar en te controleren" },
        { title: "Eén gekoppeld systeem", text: "Op je bestaande software" },
        { title: "Meer workflows", text: "Zelfde kennis, zelfde spelregels" }
      ],
      footer: "Je team houdt de regie"
    },
    rows: {
      kicker: "Waar te beginnen",
      title: "Vier processen die zich goed lenen voor AI.",
      intro:
        "Kies werk dat elke week terugkomt, een vaste uitkomst heeft en door een medewerker snel te beoordelen is.",
      resultLabel: "Wat AI voorbereidt",
      items: [
        {
          label: "Verkoop",
          title: "Aanvragen en offertes",
          text: "Van e-mail of spraakmemo naar een samenvatting, open vragen en een conceptofferte in je huisstijl.",
          outcome: "Een conceptofferte die je alleen nog controleert"
        },
        {
          label: "Opvolging",
          title: "Openstaande deals en offertes",
          text: "Signaleren wat blijft liggen en een persoonlijk opvolgbericht klaarzetten op basis van eerder contact.",
          outcome: "Een dagelijkse of wekelijkse opvolglijst"
        },
        {
          label: "Klantcontact",
          title: "Dossiers en gespreksvoorbereiding",
          text: "Mails, notities en afspraken samenvatten, zodat iedereen in het team dezelfde stand van zaken ziet.",
          outcome: "Een korte klantbriefing met bronnen"
        },
        {
          label: "Kantoor",
          title: "Administratie en rapportage",
          text: "Gegevens uit documenten halen, overzichten vullen en afwijkingen markeren die aandacht vragen.",
          outcome: "Een ingevuld overzicht met punten om na te kijken"
        }
      ],
      note: "Voorbeelden van geschikte processen. Tijdens de demo bepalen we wat bij jouw bedrijf logisch is."
    },
    comparison: {
      kicker: "Wat is slim om te automatiseren?",
      title: "Niet elk proces is geschikt voor AI.",
      intro: "Met deze indeling zie je snel waar je kunt beginnen en waar een mens het werk moet blijven doen.",
      head: ["Soort werk", "Advies"],
      rows: [
        { name: "Vaak en goed te controleren", text: "Hier begin je. Denk aan conceptoffertes, samenvattingen en opvolgberichten.", highlight: true },
        { name: "Altijd exact hetzelfde", text: "Een gewone koppeling of regel is vaak goedkoper en betrouwbaarder dan AI." },
        { name: "Zeldzaam maatwerk", text: "De inrichting kost meer dan het oplevert. Gebruik AI hooguit als hulp bij het uitdenken." },
        { name: "Besluiten over mensen", text: "Laat dit bij een mens, zeker bij personeel, krediet of andere gevoelige beslissingen." }
      ]
    },
    steps: {
      title: "Van eerste demo naar een systeem voor het hele team.",
      intro: "Na elke stap besluit je of de volgende zinvol is.",
      items: [
        { title: "Demo en scan van 15 minuten", text: "We bespreken je software en het werk dat elke week terugkomt, en laten zien hoe een workflow eruitziet." },
        { title: "Pilot in 5–10 werkdagen", text: "We koppelen 2–3 kernsystemen en bouwen de eerste workflow. Je test die met echt werk." },
        { title: "Uitrol naar het team", text: "Meer systemen, 5–10 workflows, een kennisbank en AI-spelregels, zodat iedereen op dezelfde manier werkt." }
      ]
    },
    faqTitle: "Vragen over AI in het MKB.",
    faqs: [
      {
        question: "Wat kost AI-automatisering voor een MKB-bedrijf?",
        answer:
          "Bij MagisData begint een pilot vanaf €1.495 excl. btw en een volledige uitrol voor het team vanaf €2.495 excl. btw. Beheer is optioneel vanaf €195 per maand. Wil je eerst zelf leren werken met AI, dan kost de AI-Werkplek Praktijkcursus €495 excl. btw."
      },
      {
        question: "Hoeveel tijd bespaart AI-automatisering?",
        answer:
          "Dat hangt af van je aantallen en de tijd die je nu per aanvraag kwijt bent. We noemen daarom geen standaardpercentage. Met de calculator op de homepage reken je met je eigen cijfers, en tijdens een pilot meet je wat het echt oplevert."
      },
      {
        question: "Is ons bedrijf niet te klein voor AI?",
        answer:
          "Vanaf ongeveer 3 medewerkers kan een eerste workflow al zinvol zijn, zolang het werk vaak genoeg terugkomt. Maak je maar een enkele offerte per maand, dan is de cursus of een standaardtool meestal een betere eerste stap."
      },
      {
        question: "Wat moeten we regelen voor de EU AI Act?",
        answer:
          "Artikel 4 vraagt organisaties die AI gebruiken om maatregelen te nemen die de AI-geletterdheid van medewerkers ondersteunen. Een AI-spelregelsdocument en uitleg aan het team zijn daarvoor een praktische basis. Voor toepassingen met een hoger risico gelden meer regels. Vraag in dat geval juridisch advies."
      }
    ],
    ctaTitle: "Welk werk kost jouw team elke week de meeste tijd?"
  }
];

export function getAiLandingPage(slug: string) {
  return aiLandingPages.find((page) => page.slug === slug);
}
