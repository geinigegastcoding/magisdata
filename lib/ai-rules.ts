// Stelt een AI-spelregelsdocument samen uit de keuzes van de bezoeker.

export type DataRule = "yes" | "anonymous" | "no";
export type RulesInput = {
  company: string;
  owner: string;
  tools: string[];
  data: Record<DataKey, DataRule>;
  review: "always" | "external";
  disclose: boolean;
};

export const dataTypes = {
  texts: { label: "Eigen teksten en ideeën", fallback: "yes" },
  prices: { label: "Tarieven en offertes", fallback: "anonymous" },
  customers: { label: "Namen en contactgegevens van klanten", fallback: "anonymous" },
  contracts: { label: "Contracten", fallback: "no" },
  finance: { label: "Omzet en financiële cijfers", fallback: "no" },
  staff: { label: "Gegevens van medewerkers", fallback: "no" }
} as const satisfies Record<string, { label: string; fallback: DataRule }>;
export type DataKey = keyof typeof dataTypes;

export const alwaysForbidden = [
  "Wachtwoorden en inlogcodes",
  "BSN en kopieën van identiteitsbewijzen",
  "Medische en andere bijzondere persoonsgegevens"
];

export const defaultRules: RulesInput = {
  company: "",
  owner: "",
  tools: ["Claude", "ChatGPT"],
  data: Object.fromEntries(Object.entries(dataTypes).map(([key, value]) => [key, value.fallback])) as Record<DataKey, DataRule>,
  review: "external",
  disclose: true
};

export function buildRules(input: RulesInput) {
  const labels = (rule: DataRule) => (Object.keys(dataTypes) as DataKey[]).filter((key) => input.data[key] === rule).map((key) => dataTypes[key].label);
  const company = input.company.trim() || "ons bedrijf";
  const owner = input.owner.trim() || "[naam]";

  return {
    title: `AI-spelregels van ${company}`,
    owner,
    tools: input.tools,
    allowed: labels("yes"),
    anonymous: labels("anonymous"),
    forbidden: [...labels("no"), ...alwaysForbidden],
    agreements: [
      input.tools.length
        ? `We gebruiken alleen ${joinNames(input.tools)}, met een account van het bedrijf.`
        : `We gebruiken pas een AI-tool als ${owner} die heeft goedgekeurd.`,
      input.review === "always"
        ? "Een mens controleert alles wat AI maakt voordat we het gebruiken."
        : "Een mens controleert alles wat naar buiten gaat: feiten, bedragen, namen en toon.",
      "AI neemt geen besluiten over mensen, zoals bij sollicitaties of beoordelingen.",
      ...(input.disclose ? ["We zijn er open over als een klant met een chatbot praat of een beeld door AI is gemaakt."] : []),
      `Twijfel je, of ging er iets mis? Meld het bij ${owner}.`,
      "We bespreken deze regels elk half jaar en leggen ze uit aan iedereen die met ons meewerkt."
    ]
  };
}

export function rulesToText(input: RulesInput) {
  const rules = buildRules(input);
  const list = (items: string[]) => (items.length ? items.map((item) => `- ${item}`).join("\n") : "- (niets gekozen)");
  return [
    rules.title,
    "",
    "Mag in AI", list(rules.allowed), "",
    "Alleen zonder namen", list(rules.anonymous), "",
    "Nooit in AI", list(rules.forbidden), "",
    "Afspraken", rules.agreements.map((item, index) => `${index + 1}. ${item}`).join("\n")
  ].join("\n");
}

export function joinNames(names: string[]) {
  return names.length < 2 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} en ${names.at(-1)}`;
}
