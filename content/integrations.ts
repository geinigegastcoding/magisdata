import type { Faq } from "@/content/offer";

// Feiten per pakket komen uit de documentatie van de maker (zie `sources`), gecontroleerd op `checkedOn`.
// Makers wijzigen hun koppelingen: controleer de bron voordat je hier iets aanpast.
export const checkedOn = "2026-12-24";

export type Category = "mail" | "crm" | "finance" | "projects";
export const categories: Record<Category, string> = {
  mail: "E-mail en agenda",
  crm: "CRM en verkoop",
  finance: "Boekhouding en facturen",
  projects: "Projecten en kennis"
};

export type Integration = {
  id: string;
  name: string;
  category: Category;
  route: "mcp" | "api"; // mcp = de maker biedt zelf een MCP-server; api = koppelen via de API
  /** Alleen pakketten met genoeg eigen feiten krijgen een eigen pagina. */
  page?: {
    title: string;
    seoTitle: string;
    seoDescription: string;
    lede: string;
    answer: string;
    reads: string[];
    prepares: string[];
    limits: string[];
    flow: [string, string, string];
    faqs: Faq[];
    sources: { label: string; url: string }[];
  };
};

export const integrations: Integration[] = [
  {
    id: "microsoft-365",
    name: "Microsoft 365",
    category: "mail",
    route: "mcp",
    page: {
      title: "AI in Outlook en Microsoft 365.",
      seoTitle: "AI koppelen aan Outlook en Microsoft 365 | MagisData",
      seoDescription:
        "Zo koppel je AI aan Outlook en Microsoft 365: wat AI kan lezen, hoe een antwoord als concept klaarstaat en waar je op let. Met bronnen van Microsoft.",
      lede: "Het antwoord staat al klaar in je Concepten.",
      answer:
        "Je koppelt AI aan Outlook via Microsoft Graph, de officiële API van Microsoft 365. Daarmee kan AI mail en agenda lezen en een antwoord als concept opslaan. Microsoft biedt ook een eigen MCP-server, Work IQ, waarmee AI-assistenten bij Microsoft 365 kunnen.",
      reads: ["E-mails en gesprekken", "Agenda", "Bestanden in OneDrive en SharePoint"],
      prepares: ["Antwoord als concept", "Samenvatting voor je afspraak", "Voorstel voor een afspraak"],
      limits: ["Een beheerder geeft vooraf toegang", "De koppeling kan ook versturen: dat zetten we standaard uit"],
      flow: ["Aanvraag komt binnen in Outlook", "AI zoekt klant en tarieven op", "Concept staat klaar in Outlook"],
      faqs: [
        {
          question: "Verstuurt AI dan zelf e-mails vanuit Outlook?",
          answer:
            "Dat hoeft niet. Microsoft Graph kan een bericht als concept opslaan in de map Concepten. Jij leest het na en klikt zelf op verzenden. Zo richten wij het standaard in."
        },
        {
          question: "Hebben we Copilot nodig om AI aan Outlook te koppelen?",
          answer:
            "Voor een koppeling via Microsoft Graph niet. Copilot is een apart product van Microsoft. Gebruik je dat al, dan bekijken we in de demo of het genoeg doet voor jouw proces."
        }
      ],
      sources: [
        { label: "Microsoft Graph: concept aanmaken", url: "https://learn.microsoft.com/en-us/graph/api/user-post-messages" },
        { label: "Microsoft: Work IQ MCP", url: "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview" }
      ]
    }
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    category: "mail",
    route: "mcp",
    page: {
      title: "AI in Gmail en Google Agenda.",
      seoTitle: "AI koppelen aan Gmail en Google Workspace | MagisData",
      seoDescription:
        "Google heeft eigen MCP-servers voor Gmail, Agenda en Drive. Lees wat AI ermee kan lezen en klaarzetten, en hoe je de rechten veilig houdt.",
      lede: "AI leest mee, vindt een moment en zet je antwoord klaar.",
      answer:
        "Google biedt eigen MCP-servers voor onder meer Gmail, Agenda en Drive. Een AI-assistent kan daarmee e-mails zoeken, bestanden ophalen, concepten maken en een vrij moment voorstellen. De koppeling heeft dezelfde rechten als de gebruiker die inlogt.",
      reads: ["E-mails en gesprekken", "Agenda-afspraken", "Bestanden in Drive"],
      prepares: ["Antwoord als concept", "Voorstel voor een vrij moment", "Bestand in de juiste map"],
      limits: ["Er is een Google Cloud-project nodig", "De Gmail-koppeling kan ook versturen: dat zetten we standaard uit"],
      flow: ["Aanvraag komt binnen in Gmail", "AI kijkt in agenda en Drive", "Concept staat klaar in Gmail"],
      faqs: [
        {
          question: "Kan AI alles in ons Google-account zien?",
          answer:
            "De koppeling volgt de rechten van de gebruiker die toestemming geeft. We kunnen daarom met een apart account werken dat alleen bij de mailbox en mappen kan die nodig zijn voor de workflow."
        },
        {
          question: "Kan AI een afspraak in Google Agenda zetten?",
          answer:
            "Ja. De MCP-server van Google Agenda kan vrije momenten voorstellen en afspraken aanmaken. Wij laten AI eerst een voorstel doen, zodat jij bevestigt voordat een klant een uitnodiging krijgt."
        }
      ],
      sources: [
        { label: "Google: MCP-servers voor Workspace", url: "https://developers.google.com/workspace/guides/configure-mcp-servers" },
        { label: "Google: MCP-server voor Gmail", url: "https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server" }
      ]
    }
  },
  {
    id: "moneybird",
    name: "Moneybird",
    category: "finance",
    route: "mcp",
    page: {
      title: "AI in Moneybird.",
      seoTitle: "AI koppelen aan Moneybird: wat kan er wel en niet?",
      seoDescription:
        "Moneybird heeft een eigen AI-koppeling via MCP. Lees wat AI mag lezen en aanmaken, wat niet kan en hoe een aanvraag een conceptofferte wordt.",
      lede: "Van aanvraag naar conceptofferte in je eigen administratie.",
      answer:
        "Moneybird heeft een eigen AI-koppeling via MCP. Je kiest zelf tussen alleen lezen en lezen en schrijven. Met schrijfrechten kan AI bijvoorbeeld offertes, contacten en conceptfacturen aanmaken. Versturen en verwijderen kan niet via de koppeling.",
      reads: ["Contacten en producten", "Offertes en facturen", "Rapporten, zoals omzet per contact"],
      prepares: ["Offerte met je eigen producten", "Factuur als concept", "Overzicht van wie nog moet betalen"],
      limits: ["AI kan geen factuur versturen", "AI kan niets verwijderen", "Een automatische herhaalfactuur gaat wél vanzelf uit"],
      flow: ["Klant vraagt een prijs per mail", "AI pakt producten uit Moneybird", "Offerte staat klaar in Moneybird"],
      faqs: [
        {
          question: "Kan ik Moneybird zelf aan Claude of ChatGPT koppelen?",
          answer:
            "Ja, Moneybird beschrijft in het helpcenter hoe dat werkt en raadt aan te beginnen met alleen lezen. Dat is een goede eerste stap. Wij helpen vooral als er meer bij komt kijken: je mailbox, je huisstijl, vaste controles en een heel team dat ermee werkt."
        },
        {
          question: "Kan AI per ongeluk een factuur versturen vanuit Moneybird?",
          answer:
            "Een factuur versturen kan niet via de AI-koppeling, en een factuur die AI aanmaakt krijgt de status Concept. Er is één uitzondering om op te letten: herhaalfacturen die automatisch worden verstuurd, gaan ook uit als AI ze heeft aangemaakt. Die laten we daarom buiten de workflow."
        }
      ],
      sources: [
        { label: "Moneybird: AI-koppeling", url: "https://www.moneybird.be/helpcenter/nl/articles/619824-ai-koppeling" },
        { label: "Moneybird voor AI-agents", url: "https://www.moneybird.com/agents/" }
      ]
    }
  },
  {
    id: "exact-online",
    name: "Exact Online",
    category: "finance",
    route: "api",
    page: {
      title: "AI in Exact Online.",
      seoTitle: "AI koppelen aan Exact Online via de API | MagisData",
      seoDescription:
        "Zo werkt AI samen met Exact Online: relaties en offertes lezen, offerteregels klaarzetten en openstaande posten volgen via de officiële REST API.",
      lede: "Relaties, offertes en openstaande posten. AI zoekt het voor je op.",
      answer:
        "Exact Online koppel je aan AI via de officiële REST API. Die kan relaties, contactpersonen, offertes en offerteregels lezen en aanmaken. Een eigen MCP-server van Exact hebben we op 24 december 2026 niet gevonden, dus wij bouwen de laag ertussen en bepalen welke acties AI mag doen.",
      reads: ["Relaties en contactpersonen", "Offertes en offerteregels", "Openstaande posten"],
      prepares: ["Offerte met regels", "Nieuwe relatie op basis van een aanvraag", "Lijst met op te volgen offertes"],
      limits: ["De API kan ook wijzigen en verwijderen: dat sluiten we af", "Toegang loopt per administratie"],
      flow: ["Aanvraag of memo komt binnen", "AI zoekt relatie en artikelen op", "Offerte staat klaar in Exact Online"],
      faqs: [
        {
          question: "Heeft Exact Online een eigen MCP-server?",
          answer:
            "Bij onze controle op 24 december 2026 vonden we er geen. Er zijn wel aanbieders die er zelf een hebben gebouwd. Wij gebruiken bij voorkeur de officiële REST API, zodat er geen extra partij tussen je boekhouding en je AI-systeem zit."
        },
        {
          question: "Kan AI boekingen maken in Exact Online?",
          answer:
            "Technisch biedt de API veel mogelijkheden, maar wij beginnen er niet mee. Offertes en opvolging zijn makkelijker te controleren dan boekingen. Je boekhouder houdt de administratie in eigen hand."
        }
      ],
      sources: [
        { label: "Exact Online: overzicht van de REST API", url: "https://start.exactonline.nl/docs/HlpRestAPIResources.aspx" },
        { label: "Exact Online: offertes in de API", url: "https://start.exactonline.nl/docs/HlpRestAPIResourcesDetails.aspx?name=CRMQuotations" }
      ]
    }
  },
  {
    id: "e-boekhouden",
    name: "e-Boekhouden.nl",
    category: "finance",
    route: "api",
    page: {
      title: "AI bij e-Boekhouden.nl.",
      seoTitle: "AI koppelen aan e-Boekhouden.nl via de API | MagisData",
      seoDescription:
        "Wat kan AI met e-Boekhouden.nl? Relaties, producten en openstaande facturen lezen via de REST API. Offertes zitten er niet in: zo lossen we dat op.",
      lede: "Zie wie nog moet betalen, met een vriendelijk bericht erbij.",
      answer:
        "e-Boekhouden.nl heeft een REST API voor relaties, producten, facturen en openstaande posten. AI kan daarmee zien wie nog moet betalen en een herinnering voorbereiden. Offertes staan niet in deze API, dus die maken we in je eigen Word- of Google-sjabloon.",
      reads: ["Relaties", "Producten en prijzen", "Openstaande facturen"],
      prepares: ["Betaalherinnering als concept", "Nieuwe relatie", "Offerte in je eigen sjabloon"],
      limits: ["Geen offertes in de API", "Een bestaande factuur wijzigen kan niet via de API"],
      flow: ["Factuur staat te lang open", "AI haalt bedrag en relatie op", "Herinnering staat klaar in je mail"],
      faqs: [
        {
          question: "Kan AI offertes maken in e-Boekhouden.nl?",
          answer:
            "Niet rechtstreeks via de API: daarin vonden we op 24 december 2026 geen onderdeel voor offertes. We gebruiken de relaties en producten uit e-Boekhouden.nl en zetten de offerte klaar in je eigen sjabloon."
        },
        {
          question: "Welke toegang heeft het AI-systeem nodig?",
          answer:
            "De koppeling werkt met een eigen toegangscode die je in e-Boekhouden.nl aanmaakt en ook weer kunt intrekken. We leggen vooraf vast welke onderdelen het systeem gebruikt."
        }
      ],
      sources: [{ label: "e-Boekhouden.nl: documentatie van de REST API", url: "https://api.e-boekhouden.nl/scalar/" }]
    }
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "crm",
    route: "mcp",
    page: {
      title: "AI in HubSpot.",
      seoTitle: "AI koppelen aan HubSpot met MCP | MagisData",
      seoDescription:
        "HubSpot heeft een eigen MCP-server voor AI-assistenten. Lees wat AI kan bijwerken, wat alleen-lezen is en hoe je deals niet meer laat liggen.",
      lede: "Je CRM bijgewerkt na elk gesprek, zonder typewerk.",
      answer:
        "HubSpot heeft een eigen MCP-server die beschikbaar is voor alle accounts. AI kan contacten, bedrijven en deals lezen en bijwerken, en notities en taken aanmaken. Offertes en facturen kan AI via deze route alleen lezen.",
      reads: ["Contacten, bedrijven en deals", "Offertes en facturen", "Recente activiteit"],
      prepares: ["Notitie na een gesprek", "Vervolgtaak met datum", "Bericht voor een stille deal"],
      limits: ["Offertes zijn alleen te lezen", "Wat kan, hangt af van je abonnement en rechten"],
      flow: ["Deal staat twee weken stil", "AI leest de laatste gesprekken", "Bericht en taak staan klaar"],
      faqs: [
        {
          question: "Kan AI een offerte maken in HubSpot?",
          answer:
            "Via de MCP-server van HubSpot zijn offertes alleen te lezen. Een nieuwe offerte zetten we daarom klaar in je eigen sjabloon of in je boekhoudpakket, met een taak in HubSpot die ernaar verwijst."
        },
        {
          question: "Ziet AI dan alle klantgegevens?",
          answer:
            "De koppeling volgt de rechten van de gebruiker die inlogt. We gebruiken een account dat alleen ziet wat de workflow nodig heeft."
        }
      ],
      sources: [
        { label: "HubSpot: MCP-server beschikbaar", url: "https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available" },
        { label: "HubSpot: MCP voor AI-tools", url: "https://developers.hubspot.com/mcp" }
      ]
    }
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    category: "crm",
    route: "mcp",
    page: {
      title: "AI in Pipedrive.",
      seoTitle: "AI koppelen aan Pipedrive: deals opvolgen | MagisData",
      seoDescription:
        "Pipedrive heeft een eigen MCP-server voor onder meer Claude en ChatGPT. Lees hoe AI stille deals vindt, notities verwerkt en opvolging klaarzet.",
      lede: "Elke stille deal in beeld, met de volgende stap erbij.",
      answer:
        "Pipedrive heeft een eigen MCP-server en is een officiële connector in Claude en ChatGPT. AI kan deals, contacten en leads zoeken, bijwerken en activiteiten inplannen. Een AI-assistent ziet alleen wat de gebruiker in Pipedrive ook mag zien.",
      reads: ["Deals en pipeline", "Contacten en organisaties", "Leads en activiteiten"],
      prepares: ["Deal uit je gespreksnotities", "Vervolgactiviteit", "Overzicht van stille deals"],
      limits: ["AI volgt de rechten van de ingelogde gebruiker", "Wijzigingen laten we eerst bevestigen"],
      flow: ["Je plakt je gespreksnotities", "AI herkent contact, deal en afspraak", "Alles staat klaar in Pipedrive"],
      faqs: [
        {
          question: "Kunnen we dit niet zelf instellen?",
          answer:
            "De basiskoppeling wel: je logt in bij Pipedrive vanuit Claude of ChatGPT en geeft toestemming. MagisData is nuttig als AI ook je mailbox, offertesjabloon en boekhouding moet gebruiken, of als het hele team op dezelfde manier wil werken."
        },
        {
          question: "Kan AI een deal verplaatsen in de pipeline?",
          answer:
            "Ja, de MCP-server kan deals bijwerken. Wij laten AI eerst voorstellen welke deals verplaatst moeten worden, zodat je pipeline blijft kloppen."
        }
      ],
      sources: [{ label: "Pipedrive: MCP-server", url: "https://www.pipedrive.com/en/features/mcp-server" }]
    }
  },
  {
    id: "teamleader",
    name: "Teamleader",
    category: "crm",
    route: "api",
    page: {
      title: "AI in Teamleader.",
      seoTitle: "AI koppelen aan Teamleader Focus of Orbit | MagisData",
      seoDescription:
        "Teamleader Focus koppel je via de API, Teamleader Orbit heeft een eigen MCP-server. Lees wat het verschil betekent voor je offertes en deals.",
      lede: "Van gespreksnotitie naar deal met offerte.",
      answer:
        "Dat hangt af van je versie. Teamleader Focus heeft een API waarmee je deals en offertes kunt lezen, aanmaken en bijwerken. Teamleader Orbit, de versie voor bureaus, heeft sinds 2026 een eigen MCP-server waarmee Claude, ChatGPT of Gemini rechtstreeks kan werken.",
      reads: ["Deals en fases", "Offertes", "Bedrijven en contacten"],
      prepares: ["Deal met contactgegevens", "Offerte bij een deal", "Lijst met deals zonder reactie"],
      limits: ["Focus en Orbit werken verschillend", "De Focus-API kan offertes versturen: dat sluiten we af"],
      flow: ["Gespreksnotitie komt binnen", "AI zoekt bedrijf en tarieven op", "Deal en offerte staan klaar"],
      faqs: [
        {
          question: "Werkt AI met Teamleader Focus én Orbit?",
          answer:
            "Ja, langs een andere weg. Bij Focus bouwen we de koppeling op de API. Bij Orbit kan een AI-assistent gebruikmaken van de MCP-server van Teamleader zelf. In de demo kijken we welke versie je hebt."
        },
        {
          question: "Blijft onze offertelay-out in Teamleader hetzelfde?",
          answer:
            "Dat is het uitgangspunt. AI vult de inhoud van de offerte en jouw sjabloon in Teamleader bepaalt hoe hij eruitziet. We testen dat met je eigen voorbeelden voordat je ermee gaat werken."
        }
      ],
      sources: [
        { label: "Teamleader Focus: offertes in de API", url: "https://developer.focus.teamleader.eu/docs/api/quotations-create" },
        { label: "Teamleader Orbit: MCP", url: "https://www.teamleader.eu/blog/teamleader-orbit-mcp" }
      ]
    }
  },
  { id: "snelstart", name: "SnelStart", category: "finance", route: "api" },
  { id: "notion", name: "Notion", category: "projects", route: "mcp" },
  { id: "asana", name: "Asana", category: "projects", route: "mcp" },
  { id: "trello", name: "Trello", category: "projects", route: "mcp" },
  { id: "monday", name: "monday.com", category: "projects", route: "mcp" },
  { id: "clickup", name: "ClickUp", category: "projects", route: "mcp" },
  { id: "slack", name: "Slack", category: "projects", route: "mcp" }
];

export const integrationPages = integrations.filter((item): item is Integration & { page: NonNullable<Integration["page"]> } => Boolean(item.page));

export const integrationPath = (id: string) => `/koppelingen/${id}/`;

export type Possibility = { title: string; from: string; to: string };

/** Wat er mogelijk wordt met de gekozen combinatie. Eén pakket geeft een begin, twee pakketten geven een workflow. */
export function possibilities(selected: Integration[]): Possibility[] {
  const first = (category: Category) => selected.find((item) => item.category === category)?.name;
  const mail = first("mail");
  const crm = first("crm");
  const finance = first("finance");
  const projects = first("projects");
  // Bij deze pakketten maakt AI geen offerte in het pakket zelf; zie de limieten hierboven.
  const quoteTarget = selected.find((item) => ["moneybird", "exact-online", "teamleader"].includes(item.id))?.name;

  return [
    mail && (quoteTarget ?? finance) && { title: "Aanvraag wordt conceptofferte", from: mail, to: quoteTarget ?? "Je eigen sjabloon" },
    mail && crm && { title: "Stille deals krijgen een bericht", from: crm, to: mail },
    mail && finance && { title: "Betaalherinnering staat klaar", from: finance, to: mail },
    crm && finance && { title: "Klantdossier voor je belt", from: `${crm} + ${finance}`, to: "Korte samenvatting" },
    mail && projects && { title: "E-mail wordt taak met deadline", from: mail, to: projects },
    crm && projects && { title: "Gewonnen deal wordt project", from: crm, to: projects },
    mail && !crm && !finance && !projects && { title: "Antwoord staat klaar als concept", from: mail, to: mail },
    crm && !mail && { title: "Gespreksnotitie wordt vervolgtaak", from: "Je notitie", to: crm },
    finance && !mail && { title: "Overzicht van wat nog openstaat", from: finance, to: "Korte lijst" },
    projects && !mail && !crm && { title: "Weekoverzicht van je projecten", from: projects, to: "Korte samenvatting" }
  ].filter((item): item is Possibility => Boolean(item)).slice(0, 4);
}
