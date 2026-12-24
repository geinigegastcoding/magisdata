// Regels achter de opvolg-radar. Vast en zichtbaar, zodat iedereen kan narekenen waarom iets bovenaan staat.

export type OpenQuote = { id: string; customer: string; amount: number; sentOn: string }; // sentOn = jjjj-mm-dd
export type Stage = "wait" | "message" | "call" | "last" | "close";
export type RadarItem = OpenQuote & { days: number; stage: Stage; message: string };

export const stages: Record<Stage, { label: string; from: number; advice: string }> = {
  wait: { label: "Laat nog even liggen", from: 0, advice: "Net verstuurd" },
  message: { label: "Stuur een berichtje", from: 4, advice: "Dag 4 t/m 9" },
  call: { label: "Bel vandaag", from: 10, advice: "Dag 10 t/m 20" },
  last: { label: "Laatste check", from: 21, advice: "Dag 21 t/m 44" },
  close: { label: "Sluit af of archiveer", from: 45, advice: "Vanaf dag 45" }
};
const urgency: Stage[] = ["call", "last", "message", "close", "wait"];

export function daysBetween(from: string, to: string) {
  return Math.max(0, Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000));
}

export function stageFor(days: number): Stage {
  return (Object.keys(stages) as Stage[]).filter((key) => days >= stages[key].from).at(-1)!;
}

export function draftMessage(quote: OpenQuote, days: number, options: { formal: boolean; sender: string }) {
  const { formal, sender } = options;
  const you = formal ? "u" : "je";
  const ago = days < 14 ? `${days} dagen geleden` : `${Math.round(days / 7)} weken geleden`;
  const amount = `€ ${formatAmount(quote.amount)}`;
  const body: Record<Stage, string> = {
    wait: `Onze offerte van ${amount} is ${days === 0 ? "vandaag" : `${days} ${days === 1 ? "dag" : "dagen"} geleden`} verstuurd. ${formal ? "Hebt u" : "Heb je"} hem goed ontvangen?`,
    message: `${capitalize(ago)} stuurde ik de offerte van ${amount} voor ${quote.customer}. Is alles duidelijk, of ${formal ? "hebt u" : "heb je"} nog een vraag?`,
    call: `Ik probeerde ${you} net te bellen over de offerte van ${amount}, die ${ago} is verstuurd. Wanneer komt het ${formal ? "u" : "jou"} uit om er tien minuten over te praten?`,
    last: `De offerte van ${amount} staat nu ${Math.round(days / 7)} weken open. Speelt het project nog? Een kort ja of nee is genoeg, dan houd ik er rekening mee in de planning.`,
    close: `Ik heb niets meer gehoord over de offerte van ${amount}, dus ik sluit hem in ons systeem. ${formal ? "Pakt u" : "Pak je"} het later weer op, dan maak ik graag een nieuwe.`
  };
  return `${formal ? "Geachte heer/mevrouw" : "Hoi"},\n\n${body[stageFor(days)]}\n\n${formal ? "Met vriendelijke groet" : "Groet"},\n${sender.trim() || "[je naam]"}`;
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function formatAmount(amount: number) {
  return new Intl.NumberFormat("nl-NL", { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(amount);
}

export function buildRadar(quotes: OpenQuote[], today: string, options: { formal: boolean; sender: string }): RadarItem[] {
  return quotes
    .map((quote) => {
      const days = daysBetween(quote.sentOn, today);
      return { ...quote, days, stage: stageFor(days), message: draftMessage(quote, days, options) };
    })
    .sort((a, b) => urgency.indexOf(a.stage) - urgency.indexOf(b.stage) || b.amount - a.amount);
}

export function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[€\s]|EUR/gi, "").replace(/,-+$/, "");
  if (!/^\d[\d.,]*$/.test(cleaned)) return null;
  // Het laatste teken met één of twee cijfers erachter is de komma; de rest zijn duizendtallen.
  const match = cleaned.match(/^(.*?)(?:[.,](\d{1,2}))?$/)!;
  return Number(`${match[1].replace(/[.,]/g, "")}.${match[2] ?? "0"}`);
}

export function parseDate(raw: string): string | null {
  const text = raw.trim();
  const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const dutch = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2}|\d{4})$/);
  const parts = iso ? [iso[1], iso[2], iso[3]] : dutch ? [dutch[3].length === 2 ? `20${dutch[3]}` : dutch[3], dutch[2], dutch[1]] : null;
  if (!parts) return null;
  const value = `${parts[0]}-${parts[1].padStart(2, "0")}-${parts[2].padStart(2, "0")}`;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) ? value : null;
}

/** Knipt een rij in cellen. Een scheidingsteken tussen aanhalingstekens hoort bij de cel: "1.250,00". */
function splitRow(line: string): string[] {
  const separator = line.includes("\t") ? "\t" : line.includes(";") ? ";" : ",";
  // Zonder aanhalingstekens is een komma met een spatie erachter het scheidingsteken; "1.250,00" blijft dan heel.
  if (separator === "," && !line.includes('"') && /,\s/.test(line)) return line.split(/,\s+/);
  const cells = [""];
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const letter = line[i];
    const last = cells.length - 1;
    if (letter === '"' && quoted && line[i + 1] === '"') {
      cells[last] += letter;
      i += 1;
    } else if (letter === '"' && quoted) quoted = false;
    // Alleen aan het begin van een cel opent dit teken een citaat; in 19" rack is het gewoon tekst.
    else if (letter === '"' && !cells[last].trim()) quoted = true;
    else if (letter === separator && !quoted) cells.push("");
    else cells[last] += letter;
  }
  if (quoted) return line.replaceAll('"', "").split(separator);
  if (separator !== ",") return cells;
  // 1.250,50 zonder aanhalingstekens valt in twee cellen uiteen: weer aan elkaar.
  return cells.reduce<string[]>((joined, cell) => {
    const before = joined.at(-1) ?? "";
    if (/^\d{2}$/.test(cell) && /^\s*€?\s*(?:\d{3,}|\d{1,3}(?:\.\d{3})+)$/.test(before)) joined[joined.length - 1] = `${before},${cell}`;
    else joined.push(cell);
    return joined;
  }, []);
}

/** Leest rijen die uit Excel, Google Sheets of een CSV zijn geplakt. De volgorde van de kolommen maakt niet uit. */
export function parseRows(text: string): { quotes: Omit<OpenQuote, "id">[]; skipped: string[] } {
  const quotes: Omit<OpenQuote, "id">[] = [];
  const skipped: string[] = [];
  text.split(/\r?\n/).filter((line) => line.trim()).forEach((line, index) => {
    const cells = splitRow(line).map((cell) => cell.trim()).filter(Boolean);
    const dateIndex = cells.findIndex((cell) => parseDate(cell));
    // Zoek het bedrag bij voorkeur in een cel met euroteken of decimalen; een offertenummer lijkt anders ook een bedrag.
    const amounts = cells.map((cell, i) => (i === dateIndex ? null : parseAmount(cell)));
    const marked = cells.findIndex((cell, i) => amounts[i] !== null && /€|EUR|[.,]\d{2}$/i.test(cell));
    const amountIndex = marked !== -1 ? marked : amounts.findLastIndex((amount) => amount !== null);
    const customer = cells.find((cell, i) => i !== dateIndex && i !== amountIndex && /\p{L}{2}/u.test(cell));
    // Een bedrag van € 0 is geen offerte.
    if (dateIndex === -1 || !amounts[amountIndex] || !customer) {
      if (index > 0 || /\d/.test(line)) skipped.push(line.trim()); // de kopregel tellen we niet als fout
      return;
    }
    quotes.push({ customer, amount: amounts[amountIndex]!, sentOn: parseDate(cells[dateIndex])! });
  });
  return { quotes, skipped };
}
