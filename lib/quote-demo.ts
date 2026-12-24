// Regels achter de offerte-demo. Alles draait in de browser van de bezoeker: geen AI-model, geen server.

export type PriceItem = { id: string; name: string; unit: string; price: number; keywords: string[]; always?: boolean; /** Werkwoorden die bij meer diensten passen; tellen alleen als er geen andere dienst naast staat. */ verbs?: string[] };
export type QuoteLine = { item: PriceItem; quantity: number; assumed: boolean; total: number; start: number };
export type Mark = { start: number; end: number; kind: "item" | "customer" | "deadline" };
export type Quote = {
  customer: string | null;
  deadline: string | null;
  lines: QuoteLine[];
  subtotal: number;
  questions: string[];
  marks: Mark[];
};

const numberWords: Record<string, number> = {
  een: 1, één: 1, twee: 2, drie: 3, vier: 4, vijf: 5, zes: 6, zeven: 7, acht: 8, negen: 9, tien: 10,
  elf: 11, twaalf: 12, dertien: 13, veertien: 14, vijftien: 15, twintig: 20, dertig: 30, veertig: 40, vijftig: 50
};
// "een groepenkast" en "de keuken" noemen geen aantal; alleen "één" doet dat wel.
const articles = new Set(["een"]);
const units = new Set(["m2", "m²", "m", "meter", "vierkante", "uur", "uren", "stuks", "stuk", "x", "dagen", "dag"]);
const months = "januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december";
const deadlinePattern = new RegExp(
  `(?:v[oó]{2}r|uiterlijk|vanaf|rond|begin|eind|half)\\s+(?:(?:begin|eind|half)\\s+)?(?:\\d{1,2}\\s+)?(?:${months})(?![\\p{L}])(?:\\s+20\\d\\d)?` +
    "|(?:begin|eind|in de loop van)?\\s*(?:volgende|komende|deze)\\s+(?:week|maand)|zo snel mogelijk|z\\.?s\\.?m\\.?|met spoed",
  "iu"
);
const titles = "familie|fam\\.?|mevrouw|mevr\\.?|mw\\.?|meneer|dhr\\.?|de heer|dr\\.?|drs\\.?|ir\\.?|ing\\.?|bakkerij|garage|praktijk|restaurant|hotel|stichting|firma|bureau|advocatenkantoor"
  .split("|").map((title) => `[${title[0]}${title[0].toUpperCase()}]${title.slice(1)}`).join("|");
// Een punt hoort alleen bij initialen ("J.P. de Boer", "Bakker B.V."), en een naam loopt niet door op de volgende regel.
const nameWord = "(?:(?:[A-ZÀ-Ý]\\.)+|[A-ZÀ-Ý][\\p{L}'&-]*)";
const nameTail = `(?:(?:van|de|der|den|het|ten|ter|'t|&|en)[ \\t]+)*${nameWord}(?:[ \\t]+(?:(?:van|de|der|den|&)[ \\t]+)*${nameWord})*`;
const notAName = new RegExp(`^(?:${months}|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|kerst|pasen|pinksteren)\\b`, "i");
const customerPattern = new RegExp(`\\b(?:[Bb]ij|[Vv]oor|[Vv]an|[Nn]amens|[Mm]et|[Kk]lant:?)\\s+((?:(?:${titles})[ \\t]+)?${nameTail})`, "gu");
const signaturePattern = new RegExp(`(?:[Gg]roet(?:en|jes)?|[Gg]r\\.|[Mm]vg|MVG)[,.!\\s]+(${nameTail})`, "u");

type Token = { text: string; start: number; end: number };

function tokenize(text: string): Token[] {
  return [...text.matchAll(/\d+(?:[.,]\d+)?|[\p{L}²'-]+\d?/gu)].map((match) => ({
    text: match[0].toLowerCase(),
    start: match.index,
    end: match.index + match[0].length
  }));
}

function toNumber(token: string): number | null {
  if (/^\d/.test(token)) {
    // 1.200 is een duizendtal, 2,5 en 2.5 zijn decimalen.
    const value = Number(/^\d{1,3}\.\d{3}$/.test(token) ? token.replace(".", "") : token.replace(",", "."));
    return Number.isFinite(value) ? value : null;
  }
  return articles.has(token) ? null : (numberWords[token] ?? null);
}

// Zoekwoorden uit een zelf ingevulde regel: "Stopcontact plaatsen" -> "stopcontact".
const stopWords = new Set(["plaatsen", "vervangen", "maken", "leveren", "inclusief", "incl", "excl", "per", "van", "voor", "met", "het", "een", "aanleggen", "nieuw", "nieuwe", "extra"]);
export function keywordsFor(name: string): string[] {
  const words = tokenize(name).map((token) => token.text).filter((word) => word.length > 1 && /\p{L}/u.test(word) && !stopWords.has(word));
  // Liefst een langer woord, maar "Dak vervangen" en "WC plaatsen" moeten ook werken.
  return [words.find((word) => word.length > 3) ?? words[0]].filter((word) => word !== undefined);
}

// Brengt enkelvoud en meervoud op dezelfde vorm: laadpaal/laadpalen, muur/muren, doos/dozen.
function stem(word: string) {
  const base = word.toLowerCase().replace(/'s$/, "").replace(/(aa|ee|oo|uu)/g, (pair) => pair[0]);
  const singular = base.length > 4 ? base.replace(/(?:en|s)$/, "").replace(/e$/, "") : base;
  return singular.replace(/([bdfgklmnprst])\1$/, "$1").replace(/v$/, "f").replace(/[sz]$/, "");
}

// Het hoofdwoord staat in een samenstelling achteraan: "buitenkozijnen" hoort bij "kozijn", "postcode" niet bij "post".
function matches(word: string, keyword: string) {
  const end = stem(keyword);
  return end.length < 3 ? stem(word) === end : stem(word).endsWith(end);
}

export function buildQuote(text: string, priceList: PriceItem[]): Quote {
  const tokens = tokenize(text);
  const claimed = new Set<number>();
  const lines: QuoteLine[] = [];
  const marks: Mark[] = [];

  const deadlineMatch = text.match(deadlinePattern);
  const deadline = deadlineMatch?.[0].trim() ?? null;
  if (deadlineMatch && deadline) {
    const start = text.indexOf(deadline, deadlineMatch.index);
    marks.push({ start, end: start + deadline.length, kind: "deadline" });
  }

  // "voor Maart" is een datum en geen klant.
  const customerMatch =
    [...text.matchAll(customerPattern)].find((match) => {
      const start = match.index + match[0].length - match[1].length;
      return !notAName.test(match[1]) && !marks.some((mark) => start < mark.end && start + match[1].length > mark.start);
    }) ?? text.match(signaturePattern);
  const customer = customerMatch?.[1].trim() ?? null;
  if (customerMatch && customer) {
    const start = text.indexOf(customer, customerMatch.index);
    marks.push({ start, end: start + customer.length, kind: "customer" });
  }
  const taken = (token: Token) => marks.some((mark) => mark.kind !== "item" && token.start < mark.end && token.end > mark.start);

  // Bij elk woord hoort hoogstens één dienst: die met het langste passende zoekwoord.
  const itemAt = tokens.map((token) => {
    if (taken(token)) return null;
    const hits = priceList.flatMap((item) => item.keywords.filter((keyword) => matches(token.text, keyword)).map((keyword) => ({ item, length: keyword.length })));
    return hits.sort((a, b) => b.length - a.length)[0]?.item ?? null;
  });
  const breaks = (from: number, to: number) => /[,.;:\n]/.test(text.slice(tokens[from].end, tokens[to].start));
  // "40 m2 plafond sauzen" gaat over het plafond, ook al hoort sauzen bij de muur.
  tokens.forEach((token, index) => {
    const item = priceList.find((entry) => entry.verbs?.some((verb) => matches(token.text, verb)));
    if (!item || itemAt[index] || taken(token)) return;
    const near = [-1, 1].some((step) => {
      for (let i = index + step; tokens[i] && Math.abs(i - index) <= 4; i += step) {
        if (tokens[i].text === "en" || breaks(Math.min(i, i - step), Math.max(i, i - step))) return false;
        if (itemAt[i]) return true;
      }
      return false;
    });
    if (!near) itemAt[index] = item;
  });

  // Een getal hoort bij het eerste diensten-woord erna, binnen hetzelfde zinsdeel.
  const quantityBefore = (index: number) => {
    for (let i = index - 1; i >= Math.max(0, index - 4); i -= 1) {
      if (breaks(i, i + 1) || claimed.has(i) || taken(tokens[i]) || itemAt[i]) return null;
      const value = toNumber(tokens[i].text);
      if (value !== null) return { value, index: i };
    }
    return null;
  };
  // Of erna, als er een eenheid achter staat: "schilderwerk, 40 m2" of "workshop van 2 dagen".
  const quantityAfter = (index: number) => {
    for (let i = index + 1; i <= Math.min(tokens.length - 2, index + 3); i += 1) {
      if (claimed.has(i) || taken(tokens[i]) || itemAt[i]) return null;
      const value = toNumber(tokens[i].text);
      if (value === null) continue;
      // "workshop en 40 m2 muur": die 40 is van de muur.
      const next = i + 2 < tokens.length && !breaks(i + 1, i + 2) ? itemAt[i + 2] : null;
      return units.has(tokens[i + 1].text) && !next ? { value, index: i } : null;
    }
    return null;
  };

  const mentions = new Map<string, number[]>();
  const declined = new Set<string>(); // "0 deuren" is geen regel

  // In de volgorde van de tekst, zodat een aantal nooit bij de buurman terechtkomt.
  tokens.forEach((token, index) => {
    const item = itemAt[index];
    if (!item) return;
    const existing = lines.find((line) => line.item.id === item.id);
    const found = quantityBefore(index) ?? (existing ? null : quantityAfter(index));
    if ((existing || declined.has(item.id)) && !found) return;
    claimed.add(index);
    if (found) claimed.add(found.index);
    if (found?.value === 0) {
      if (!existing) declined.add(item.id);
      return;
    }
    if (found) mentions.set(item.id, [...(mentions.get(item.id) ?? []), found.value]);
    marks.push({
      start: found ? Math.min(tokens[found.index].start, token.start) : token.start,
      end: found ? Math.max(tokens[found.index].end, token.end) : token.end,
      kind: "item"
    });
    if (existing) {
      existing.assumed = false;
    } else {
      lines.push({ item, quantity: found?.value ?? 1, assumed: !found && !item.always, total: 0, start: marks.at(-1)!.start });
    }
  });
  const repeated: string[] = [];
  lines.forEach((line) => {
    const amounts = mentions.get(line.item.id);
    if (!amounts) return;
    const sum = amounts.reduce((total, amount) => total + amount, 0);
    // "8 kozijnen: 3 kozijnen boven en 5 kozijnen beneden" zijn er acht; zonder die acht zijn het er samen ook acht.
    const whole = amounts.length > 2 ? [amounts[0], amounts.at(-1)!].find((amount) => amount * 2 === sum) : undefined;
    line.quantity = whole ?? sum;
    if (amounts.length > 1 && whole === undefined) repeated.push(`“${line.item.name}” staat er ${amounts.length} keer in. Klopt ${sum.toLocaleString("nl-NL")} als totaal?`);
  });
  lines.forEach((line) => { line.total = Math.round(line.quantity * line.item.price * 100) / 100; });

  lines.sort((a, b) => a.start - b.start);

  if (lines.length) {
    priceList.filter((item) => item.always && !declined.has(item.id) && !lines.some((line) => line.item.id === item.id))
      .forEach((item) => lines.push({ item, quantity: 1, assumed: false, total: item.price, start: text.length }));
  }

  const questions: string[] = [...repeated];
  // Een los getal met een onbekend woord erachter: daar bestaat geen tarief voor. Niet gokken, maar melden.
  tokens.forEach((token, i) => {
    const next = tokens[i + 1];
    if (claimed.has(i) || !next || claimed.has(i + 1) || taken(token) || taken(next)) return;
    const value = toNumber(token.text);
    if (value === null || value > 9999 || toNumber(next.text) !== null) return;
    if (/[,.;:\n]/.test(text.slice(token.end, next.start))) return;
    const isUnit = units.has(next.text);
    const last = isUnit && tokens[i + 2] && !claimed.has(i + 2) && !/[,.;:\n]/.test(text.slice(next.end, tokens[i + 2].start)) ? tokens[i + 2] : next;
    if (!isUnit && next.text.length < 4) return;
    if (new RegExp(`^(?:${months}|weken|maanden|jaar|procent)$`).test(next.text)) return;
    questions.push(`Geen tarief gevonden voor “${text.slice(token.start, last.end)}”.`);
  });
  lines.filter((line) => line.assumed).forEach((line) => questions.push(`Aantal niet genoemd bij “${line.item.name}”. Nu 1 ingevuld.`));
  if (!customer) questions.push("Voor welke klant is deze offerte?");
  if (!deadline) questions.push("Wanneer moet het werk klaar zijn?");
  if (!/\b\d{4}\s?[A-Z]{2}\b/.test(text) && !/\b(?:straat|laan|weg|plein|kade|gracht)\b|(?:straat|laan|weg|plein|kade|gracht)\s+\d/i.test(text)) {
    questions.push("Wat is het adres van de klant?");
  }

  return {
    customer,
    deadline,
    lines,
    subtotal: Math.round(lines.reduce((sum, line) => sum + line.total, 0) * 100) / 100,
    questions,
    marks: marks.sort((a, b) => a.start - b.start)
  };
}

export type Preset = { id: string; label: string; company: string; request: string; items: PriceItem[] };

const item = (id: string, name: string, unit: string, price: number, keywords: string[], always?: boolean): PriceItem => ({ id, name, unit, price, keywords, always });

// Voorbeeldtarieven zijn verzonnen en dienen alleen om de demo te laten zien.
export const presets: Preset[] = [
  {
    id: "installatie",
    label: "Installateur",
    company: "Jouw installatiebedrijf",
    request: "Groepenkast vervangen bij mevrouw De Vries, en zes stopcontacten erbij. Ze wil ook 2 laadpalen. Graag voor eind januari.",
    items: [
      item("groepenkast", "Groepenkast vervangen", "stuk", 780, ["groepenkast", "meterkast"]),
      item("stopcontact", "Stopcontact plaatsen", "stuk", 70, ["stopcontact", "wandcontactdoos"]),
      item("lichtpunt", "Lichtpunt aanleggen", "stuk", 95, ["lichtpunt", "lamp", "spot"]),
      item("schakelaar", "Schakelaar vervangen", "stuk", 45, ["schakelaar"]),
      item("voorrijden", "Voorrijkosten", "keer", 45, ["voorrijkosten", "voorrijden"], true)
    ]
  },
  {
    id: "schilder",
    label: "Schilder",
    company: "Jouw schildersbedrijf",
    request: "Bij familie Jansen 8 kozijnen schilderen en 45 m2 muur sauzen. De voordeur ook graag. Liefst volgende maand.",
    items: [
      item("kozijn", "Kozijn schilderen", "stuk", 145, ["kozijn"]),
      { ...item("muur", "Muur sauzen", "m²", 14, ["muur", "muren", "wand"]), verbs: ["sauzen"] },
      item("plafond", "Plafond sauzen", "m²", 16, ["plafond"]),
      item("deur", "Deur lakken", "stuk", 165, ["deur"]),
      item("opstart", "Afdekken en opruimen", "keer", 120, ["afdekken"], true)
    ]
  },
  {
    id: "bureau",
    label: "Bureau",
    company: "Jouw bureau",
    request: "Gesproken met Studio Noordzij: ze willen 3 campagnes, 12 posts per maand en een landingspagina. Start begin maart.",
    items: [
      item("campagne", "Campagne opzetten", "stuk", 950, ["campagne"]),
      item("post", "Socialpost maken", "stuk", 65, ["post", "bericht"]),
      item("landing", "Landingspagina", "stuk", 1250, ["landingspagina"]),
      item("rapport", "Maandrapport", "stuk", 225, ["rapport"]),
      item("overleg", "Kick-off en afstemming", "keer", 180, ["kick-off", "kickoff"], true)
    ]
  },
  {
    id: "advies",
    label: "Adviseur",
    company: "Jouw adviesbureau",
    request: "Voor Hotel Waterland een analyse van de inkoop, vier interviews en een workshop van 2 dagen. Uiterlijk 15 april.",
    items: [
      item("analyse", "Analyse", "stuk", 1450, ["analyse", "onderzoek"]),
      item("interview", "Interview met verslag", "stuk", 210, ["interview"]),
      item("workshop", "Workshop", "dag", 1100, ["workshop", "training"]),
      item("rapport", "Adviesrapport", "stuk", 1650, ["rapport", "adviesrapport"]),
      item("project", "Projectcoördinatie", "keer", 350, ["coördinatie"], true)
    ]
  }
];
