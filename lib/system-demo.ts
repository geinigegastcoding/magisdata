// Regels achter /demo/. Vaste rekenregels en voorbeeldtarieven: geen AI-model, geen server, geen echte koppeling.
import type { PriceItem, Quote } from "./quote-demo";

/** Een regel uit de tarieflijst, opgebouwd uit uren, uurtarief en materiaal. */
export type Work = PriceItem & { hours: number; rate: number; material: number; noun: string };
export type Scenario = {
  id: "bureau" | "bouw";
  label: string;
  kind: "mail" | "memo";
  source: string;
  request: string;
  /** Uren per dag die er echt aan dit werk besteed worden. */
  pace: number;
  items: Work[];
};

const round = (value: number) => Math.round(value * 100) / 100;
const work = (id: string, name: string, noun: string, hours: number, rate: number, material: number, keywords: string[], extra: Partial<Work> = {}): Work => ({
  id, name, noun, unit: "stuk", hours, rate, material, price: round(hours * rate + material), keywords, ...extra
});

// Klanten, tarieven en uren zijn verzonnen en dienen alleen om de demo te laten zien.
export const scenarios: Scenario[] = [
  {
    id: "bureau",
    label: "Bureau",
    kind: "mail",
    source: "E-mail van een klant",
    pace: 5,
    request:
      "Hoi! Ik ben Sanne van Studio Noordzij. We openen een tweede showroom. Kunnen jullie een positioneringssessie met ons doen, het campagneconcept uitwerken en een landingspagina maken? We hebben ook 8 advertenties en een paar nieuwsbrieven nodig. Het moet voor eind februari live staan.\n\nGroet,\nSanne",
    items: [
      work("sessie", "Positioneringssessie", "de positioneringssessie", 6, 110, 0, ["positioneringssessie", "sessie", "workshop"]),
      work("campagne", "Campagneconcept", "het campagneconcept", 16, 110, 0, ["campagneconcept", "campagne"]),
      work("landing", "Landingspagina", "de landingspagina", 14, 95, 0, ["landingspagina", "webpagina"]),
      work("advertentie", "Advertentie", "de advertenties", 1.5, 85, 0, ["advertentie", "banner"]),
      work("nieuwsbrief", "Nieuwsbrief", "de nieuwsbrieven", 4, 85, 0, ["nieuwsbrief", "mailing"]),
      work("project", "Projectleiding", "de projectleiding", 4, 90, 0, ["projectleiding"], { unit: "keer", always: true })
    ]
  },
  {
    id: "bouw",
    label: "Installateur",
    kind: "memo",
    source: "Spraakmemo",
    pace: 8,
    request:
      "Net bij familie De Boer geweest, Lindelaan 14. De groepenkast moet vervangen worden en ze willen een hybride warmtepomp. Ook 3 stopcontacten in de bijkeuken en 12 meter kabel naar de buitenunit. Graag voor eind maart.",
    items: [
      work("warmtepomp", "Hybride warmtepomp plaatsen", "de warmtepomp", 14, 65, 4350, ["warmtepomp"]),
      work("groepenkast", "Groepenkast vervangen", "de groepenkast", 5, 65, 455, ["groepenkast", "meterkast"]),
      work("stopcontact", "Stopcontact plaatsen", "de stopcontacten", 0.5, 65, 37.5, ["stopcontact", "wandcontactdoos"]),
      work("kabel", "Kabel leggen", "de bekabeling", 0.2, 65, 9, ["kabel", "bekabeling"], { unit: "meter" }),
      work("laadpaal", "Laadpaal plaatsen", "de laadpaal", 6, 65, 1060, ["laadpaal"]),
      work("voorrijden", "Voorrijkosten", "de voorrijkosten", 0.5, 65, 12.5, ["voorrijkosten", "voorrijden"], { unit: "keer", always: true })
    ]
  }
];
export const getScenario = (id: string | null) => scenarios.find((scenario) => scenario.id === id);

export type Estimate = { hours: number; labour: number; material: number; days: number };

export function estimate(quote: Quote, scenario: Scenario): Estimate {
  const sum = (value: (item: Work) => number) =>
    round(quote.lines.reduce((total, line) => total + line.quantity * value(scenario.items.find((item) => item.id === line.item.id)!), 0));
  const hours = sum((item) => item.hours);
  return { hours, labour: sum((item) => item.hours * item.rate), material: sum((item) => item.material), days: Math.max(1, Math.ceil(hours / scenario.pace)) };
}

/** Alleen vragen die er echt toe doen: "een landingspagina" is er gewoon een, "advertenties" zonder aantal niet. */
export function openQuestions(text: string, quote: Quote, scenario: Scenario) {
  const singular = quote.lines
    .filter((line) => line.assumed && !/^[\p{L}-]*(?:en|s)(?![\p{L}-])/iu.test(text.slice(line.start)))
    .map((line) => `“${line.item.name}”`);
  return quote.questions.filter(
    (question) =>
      !(question.startsWith("Aantal niet genoemd") && singular.some((name) => question.includes(name))) &&
      !(scenario.id === "bureau" && question.includes("adres"))
  );
}

export type Contact = { name: string | null; title: string | null };

/** Wie spreek je aan: de voornaam onder de mail, of "mevrouw De Vries" uit de memo. */
export function contactOf(text: string, customer: string | null): Contact {
  const name = text.match(/(?:[Gg]roet(?:en|jes)?|[Mm]vg|MVG)[,.!\s]+([A-ZÀ-Ý][\p{L}'-]+)/u)?.[1] ?? null;
  const titled = customer?.match(/^(mevrouw|mevr\.?|mw\.?|meneer|dhr\.?|de heer|familie|fam\.?)\s+(.+)$/i);
  if (!titled) return { name, title: null };
  const kind = titled[1].toLowerCase();
  return { name, title: `${kind.startsWith("m") && kind !== "meneer" ? "mevrouw" : kind.startsWith("f") ? "familie" : "meneer"} ${titled[2]}` };
}

export const isFormal = (contact: Contact) => !contact.name && Boolean(contact.title);

function greeting(contact: Contact, formal: boolean) {
  if (!formal && contact.name) return `Hoi ${contact.name},`;
  if (contact.title) return `Beste ${contact.title},`;
  return formal ? (contact.name ? `Beste ${contact.name},` : "Goedendag,") : "Hoi,";
}

const euro = (amount: number) =>
  `€ ${new Intl.NumberFormat("nl-NL", { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(amount)}`;

/** De twee grootste onderdelen bij naam, de rest samengevat. */
export function scopeOf(quote: Quote, scenario: Scenario) {
  const nouns = quote.lines
    .filter((line) => !line.item.always)
    .sort((a, b) => b.total - a.total)
    .map((line) => scenario.items.find((item) => item.id === line.item.id)!.noun);
  if (nouns.length === 0) return "het werk";
  if (nouns.length === 1) return nouns[0];
  return nouns.length === 2 ? `${nouns[0]} en ${nouns[1]}` : `${nouns[0]}, ${nouns[1]} en het overige werk`;
}

export type Mail = { subject: string; body: string };

export function quoteMail(quote: Quote, scenario: Scenario, contact: Contact, formal: boolean): Mail {
  const [your, you] = formal ? ["Uw", "u"] : ["Je", "je"];
  return {
    subject: `${your} offerte voor ${scopeOf(quote, scenario)}`,
    body: [
      greeting(contact, formal),
      `In de bijlage vind${formal ? "t" : ""} ${you} onze offerte voor ${scopeOf(quote, scenario)}. Het totaal is ${euro(quote.subtotal)} excl. btw.`,
      `${formal ? "Hebt u" : "Heb je"} vragen of wil${formal ? "t" : ""} ${you} iets aanpassen? Laat het gerust weten.`,
      `${formal ? "Met vriendelijke groet" : "Groet"},\n[je naam]`
    ].join("\n\n")
  };
}

export function followUpMail(quote: Quote, scenario: Scenario, contact: Contact, formal: boolean): Mail {
  const [you, your] = formal ? ["u", "uw"] : ["je", "je"];
  return {
    subject: `Nog vragen over ${your} offerte?`,
    body: [
      greeting(contact, formal),
      `Vijf dagen geleden stuurde ik ${you} onze offerte voor ${scopeOf(quote, scenario)}. Is alles duidelijk, of wil${formal ? "t" : ""} ${you} nog iets aanpassen?`,
      ...(quote.deadline ? [`${formal ? "U noemde" : "Je noemde"} als planning: ${quote.deadline.toLowerCase()}. Ik kijk graag samen of dat past.`] : []),
      "Even bellen kan natuurlijk ook.",
      `${formal ? "Met vriendelijke groet" : "Groet"},\n[je naam]`
    ].join("\n\n")
  };
}

export type ToolKind = "mail" | "crm" | "books";
export type Software = { name: string; route: "MCP" | "API" };

/** Route per pakket zoals beschreven, met bronnen, op /koppelingen/. */
export const software: Record<ToolKind, Software[]> = {
  mail: [{ name: "Outlook", route: "MCP" }, { name: "Gmail", route: "MCP" }],
  crm: [{ name: "HubSpot", route: "MCP" }, { name: "Pipedrive", route: "MCP" }, { name: "Teamleader Focus", route: "API" }],
  books: [{ name: "Moneybird", route: "MCP" }, { name: "Exact Online", route: "API" }]
};
