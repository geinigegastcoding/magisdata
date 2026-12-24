import assert from "node:assert/strict";
import test from "node:test";
import { buildQuote, keywordsFor, presets } from "../lib/quote-demo.ts";
import { buildRadar, daysBetween, parseAmount, parseDate, parseRows, stageFor } from "../lib/follow-up.ts";
import { alwaysForbidden, buildRules, defaultRules, rulesToText } from "../lib/ai-rules.ts";

const list = (id) => presets.find((preset) => preset.id === id);
const summary = (quote) => Object.fromEntries(quote.lines.map((line) => [line.item.id, line.quantity]));

test("offerte-demo leest klant, aantallen en datum uit het voorbeeld van de installateur", () => {
  const { request, items } = list("installatie");
  const quote = buildQuote(request, items);
  assert.equal(quote.customer, "mevrouw De Vries");
  assert.equal(quote.deadline, "voor eind januari");
  assert.deepEqual(summary(quote), { groepenkast: 1, stopcontact: 6, voorrijden: 1 });
  assert.equal(quote.subtotal, 780 + 6 * 70 + 45);
  assert.ok(quote.questions.some((question) => question.includes("2 laadpalen")), "onbekend werk wordt gemeld, niet geraden");
  assert.ok(quote.questions.some((question) => question.includes("adres")));
});

test("offerte-demo werkt voor alle voorbeelden", () => {
  assert.deepEqual(summary(buildQuote(list("schilder").request, list("schilder").items)), { kozijn: 8, muur: 45, deur: 1, opstart: 1 });
  const bureau = buildQuote(list("bureau").request, list("bureau").items);
  assert.deepEqual(summary(bureau), { campagne: 3, post: 12, landing: 1, overleg: 1 });
  assert.equal(bureau.deadline, "begin maart");
  const advies = buildQuote(list("advies").request, list("advies").items);
  assert.deepEqual(summary(advies), { analyse: 1, interview: 4, workshop: 2, project: 1 });
  assert.equal(advies.customer, "Hotel Waterland");
  assert.equal(advies.deadline, "Uiterlijk 15 april");
});

test("offerte-demo verzint niets bij lege of vreemde invoer", () => {
  const items = list("installatie").items;
  for (const text of ["", "   ", "???", "Hallo daar"]) {
    const quote = buildQuote(text, items);
    assert.equal(quote.lines.length, 0, text);
    assert.equal(quote.subtotal, 0);
    assert.equal(quote.customer, null);
  }
  assert.deepEqual(summary(buildQuote("1.200 stopcontacten", items)), { stopcontact: 1200, voorrijden: 1 });
  assert.equal(buildQuote("2 stopcontacten in de Dorpsstraat 5", items).questions.some((question) => question.includes("adres")), false);
  assert.deepEqual(keywordsFor("Zonnepaneel plaatsen"), ["zonnepaneel"]);
});

test("offerte-demo herkent enkelvoud en meervoud van eigen regels", () => {
  const own = (name) => [{ id: "eigen", name, unit: "stuk", price: 10, keywords: keywordsFor(name) }];
  [["Laadpaal plaatsen", "2 laadpalen"], ["Nieuwe muur", "2 muren"], ["Wandcontactdoos", "2 wandcontactdozen"], ["Kraan vervangen", "2 keukenkranen"], ["Schuif", "2 schuiven"]]
    .forEach(([name, text]) => assert.deepEqual(summary(buildQuote(text, own(name))), { eigen: 2 }, name));
  assert.equal(buildQuote("Mijn postcode is 2251 AB", list("bureau").items).lines.length, 0);
});

test("markeringen in de aanvraag kloppen met de tekst en overlappen niet", () => {
  presets.forEach(({ request, items }) => {
    const { marks } = buildQuote(request, items);
    marks.forEach((mark, index) => {
      assert.ok(mark.start >= 0 && mark.end <= request.length && mark.start < mark.end);
      if (index) assert.ok(mark.start >= marks[index - 1].end, request.slice(mark.start, mark.end));
    });
  });
});

test("opvolg-radar zet bellen bovenaan en het hoogste bedrag eerst", () => {
  const quotes = [
    { id: "a", customer: "A", amount: 100, sentOn: "2026-12-23" },
    { id: "b", customer: "B", amount: 500, sentOn: "2026-12-10" },
    { id: "c", customer: "C", amount: 900, sentOn: "2026-12-10" },
    { id: "d", customer: "D", amount: 9000, sentOn: "2026-10-01" }
  ];
  const radar = buildRadar(quotes, "2026-12-24", { formal: false, sender: "" });
  assert.deepEqual(radar.map((item) => item.id), ["c", "b", "d", "a"]);
  assert.match(radar[0].message, /€ 900/);
  assert.match(buildRadar(quotes, "2026-12-24", { formal: true, sender: "Test" })[0].message, /Geachte.*u net te bellen.*komt het u uit.*Test$/s);
  assert.deepEqual([0, 3, 4, 9, 10, 20, 21, 44, 45].map(stageFor), ["wait", "wait", "message", "message", "call", "call", "last", "last", "close"]);
  assert.equal(daysBetween("2026-12-31", "2027-01-02"), 2);
  assert.equal(daysBetween("2027-01-02", "2026-12-31"), 0);
});

test("opvolg-radar leest geplakte rijen uit Excel en CSV", () => {
  assert.deepEqual(["€ 1.250,00", "1250", "1.250", "1,250.50", "€ 89,-", "abc"].map(parseAmount), [1250, 1250, 1250, 1250.5, 89, null]);
  assert.deepEqual(["3-12-2026", "03/12/26", "2026-12-03", "31-02-2026", "12"].map(parseDate), ["2026-12-03", "2026-12-03", "2026-12-03", null, null]);
  const { quotes, skipped } = parseRows("Nummer\tKlant\tBedrag\tDatum\n2026014\tBakker BV\t€ 1.250,00\t3-12-2026\n17-11-2026;Smit;980\nonzin regel 3");
  assert.deepEqual(quotes, [
    { customer: "Bakker BV", amount: 1250, sentOn: "2026-12-03" },
    { customer: "Smit", amount: 980, sentOn: "2026-11-17" }
  ]);
  assert.deepEqual(skipped, ["onzin regel 3"]);
});

test("AI-spelregels: gevoelige gegevens staan altijd bij nooit", () => {
  const rules = buildRules({ ...defaultRules, company: "Test BV", owner: "Sam" });
  alwaysForbidden.forEach((item) => assert.ok(rules.forbidden.includes(item)));
  assert.equal(rules.title, "AI-spelregels van Test BV");
  assert.match(rulesToText({ ...defaultRules, tools: [] }), /pas een AI-tool als \[naam\]/);
  assert.match(rulesToText(defaultRules), /alleen Claude en ChatGPT/);
});
