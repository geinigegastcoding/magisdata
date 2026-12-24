import assert from "node:assert/strict";
import test from "node:test";
import { buildQuote, keywordsFor, presets } from "../lib/quote-demo.ts";
import { buildRadar, daysBetween, parseAmount, parseDate, parseRows, stageFor } from "../lib/follow-up.ts";
import { contactOf, estimate, followUpMail, getScenario, isFormal, openQuestions, quoteMail, scenarios } from "../lib/system-demo.ts";
import { buildDossier, customers, dossierToText, sourceIds } from "../lib/dossier.ts";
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

test("offerte-demo geeft een aantal aan de juiste dienst, ook in een andere volgorde", () => {
  const read = (id, text) => summary(buildQuote(text, list(id).items));
  assert.deepEqual(read("installatie", "6 stopcontacten en een groepenkast"), { stopcontact: 6, groepenkast: 1, voorrijden: 1 });
  assert.deepEqual(read("schilder", "40 m2 plafond en muur sauzen"), { plafond: 40, muur: 1, opstart: 1 });
  assert.deepEqual(read("advies", "een workshop en 3 interviews"), { workshop: 1, interview: 3, project: 1 });
  assert.deepEqual(read("installatie", "2 stopcontacten boven en 3 stopcontacten beneden"), { stopcontact: 5, voorrijden: 1 });
  assert.deepEqual(read("schilder", "0 deuren en 40 m2 muur"), { muur: 40, opstart: 1 });
  assert.deepEqual(read("schilder", "0 m2 muur sauzen en 2 deuren"), { deur: 2, opstart: 1 });
  assert.deepEqual(read("installatie", "2 stopcontacten, 0 voorrijkosten"), { stopcontact: 2 });
  // Een uitsplitsing telt niet dubbel, een losse optelling wordt nagevraagd.
  assert.deepEqual(read("schilder", "8 kozijnen: 3 kozijnen boven en 5 kozijnen beneden"), { kozijn: 8, opstart: 1 });
  assert.ok(buildQuote("2 stopcontacten boven en 3 stopcontacten beneden", list("installatie").items).questions.some((question) => question.includes("Klopt 5 als totaal")));
  // "Sauzen" hoort bij wat ernaast staat.
  assert.deepEqual(read("schilder", "40 m2 plafond sauzen"), { plafond: 40, opstart: 1 });
  assert.deepEqual(read("schilder", "Slaapkamer sauzen en 2 deuren lakken"), { muur: 1, deur: 2, opstart: 1 });
  assert.deepEqual(read("schilder", "Deur en 40 m2 muur"), { deur: 1, muur: 40, opstart: 1 });
});

test("offerte-demo leest namen netjes en houdt datum en klant uit elkaar", () => {
  const read = (text) => buildQuote(text, list("installatie").items);
  const march = read("2 stopcontacten voor Maart");
  assert.equal(march.customer, null);
  assert.equal(march.deadline, "voor Maart");
  assert.ok(march.questions.some((question) => question.includes("Voor welke klant")));
  [["2 stopcontacten bij Jansen. Bel even", "Jansen"], ["2 stopcontacten bij De Vries\nGraag snel", "De Vries"], ["2 stopcontacten voor Meijer", "Meijer"], ["2 stopcontacten bij Dhr. Jansen", "Dhr. Jansen"], ["Lamp bij Fam. De Vries", "Fam. De Vries"], ["Lamp bij Dr. Smit in mei", "Dr. Smit"], ["Lamp voor J.P. de Boer", "J.P. de Boer"], ["Lamp bij Bakker B.V. in maart", "Bakker B.V."], ["1 lamp. Groet, Piet Smit", "Piet Smit"]]
    .forEach(([text, name]) => assert.equal(read(text).customer, name, text));
});

test("eigen regels met een korte naam doen mee", () => {
  assert.deepEqual(keywordsFor("Dak vervangen"), ["dak"]);
  assert.deepEqual(keywordsFor("WC plaatsen"), ["wc"]);
  assert.deepEqual(keywordsFor(""), []);
  const own = [{ id: "dak", name: "Dak vervangen", unit: "stuk", price: 5000, keywords: keywordsFor("Dak vervangen") }];
  assert.equal(buildQuote("Dak vervangen bij Jansen", own).subtotal, 5000);
});

test("markeringen in de aanvraag kloppen met de tekst en overlappen niet", () => {
  const tricky = ["6 stopcontacten en een groepenkast", "2 stopcontacten voor Maart", "2 lampen en 3 lampen bij Jansen. Bel"].map((request) => ({ request, items: list("installatie").items }));
  [...presets, ...tricky].forEach(({ request, items }) => {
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
  // Komma's binnen aanhalingstekens, en een bedrag dat door de komma's in stukken valt.
  for (const row of ['Bakker BV,"1.250,00",3-12-2026', "Bakker BV, 1.250,00, 3-12-2026", "Bakker BV,1.250,00,3-12-2026", '"Bakker, Smit en Co";1250;3-12-2026']) {
    const [quote] = parseRows(row).quotes;
    assert.equal(quote?.amount, 1250, row);
    assert.match(quote.customer, /^Bakker/);
  }
  assert.equal(parseRows("Bakker BV,1.250,50,3-12-2026").quotes[0].amount, 1250.5);
  assert.deepEqual(parseRows('Jansen 19" rack;1250;3-12-2026').quotes, [{ customer: 'Jansen 19" rack', amount: 1250, sentOn: "2026-12-03" }]);
  assert.equal(parseRows('"De ""Kom"" BV";1250;3-12-2026').quotes[0].customer, 'De "Kom" BV');
  assert.deepEqual(parseRows("2026114;Jansen;0,00;3-12-2026").quotes, []);
  assert.deepEqual(parseRows("Jansen;0,00;3-12-2026"), { quotes: [], skipped: ["Jansen;0,00;3-12-2026"] });
});

test("AI-spelregels: gevoelige gegevens staan altijd bij nooit", () => {
  const rules = buildRules({ ...defaultRules, company: "Test BV", owner: "Sam" });
  alwaysForbidden.forEach((item) => assert.ok(rules.forbidden.includes(item)));
  assert.equal(rules.title, "AI-spelregels van Test BV");
  assert.match(rulesToText({ ...defaultRules, tools: [] }), /pas een AI-tool als \[naam\]/);
  assert.match(rulesToText(defaultRules), /alleen Claude en ChatGPT/);
});

test("klantdossier toont alleen wat uit aangesloten bronnen komt", () => {
  const known = new Set(sourceIds);
  for (const customer of customers) {
    assert.equal(new Set(customer.facts.map((fact) => fact.id)).size, customer.facts.length);
    for (const fact of customer.facts) {
      assert.ok(fact.needs.every((id) => known.has(id)), `${customer.id} ${fact.id}`);
      if (fact.needs.length === 1) assert.ok(fact.original, `${customer.id} ${fact.id} mist het origineel`);
    }
    // Elke combinatie van bronnen.
    for (let mask = 0; mask < 2 ** sourceIds.length; mask += 1) {
      const active = sourceIds.filter((_, index) => mask & (1 << index));
      const dossier = buildDossier(customer, active);
      assert.equal(dossier.facts.length, active.length);
      [...dossier.facts, ...dossier.links].forEach((fact) => assert.ok(fact.needs.every((id) => active.includes(id))));
      assert.equal(dossier.missing.length, sourceIds.length - active.length);
      assert.ok(!/undefined|null/.test(dossierToText(customer, dossier)));
    }
    const full = buildDossier(customer, sourceIds);
    assert.ok(full.lead.needs.length > 1, `${customer.id}: het belangrijkste punt komt uit meerdere bronnen`);
  }
  assert.deepEqual(buildDossier(customers[0], []), { lead: null, links: [], facts: [], missing: sourceIds });
});

test("live demo rekent beide voorbeelden goed uit en spreekt de klant goed aan", () => {
  const run = (id, text) => {
    const scenario = getScenario(id);
    const request = text ?? scenario.request;
    const quote = buildQuote(request, scenario.items);
    const contact = contactOf(request, quote.customer);
    return { quote, totals: estimate(quote, scenario), contact, formal: isFormal(contact), mail: followUpMail(quote, scenario, contact, isFormal(contact)), first: quoteMail(quote, scenario, contact, isFormal(contact)) };
  };
  const agency = run("bureau");
  assert.deepEqual(summary(agency.quote), { sessie: 1, campagne: 1, landing: 1, advertentie: 8, nieuwsbrief: 1, project: 1 });
  assert.equal(agency.quote.customer, "Studio Noordzij");
  assert.equal(agency.quote.subtotal, 660 + 1760 + 1330 + 1020 + 340 + 360);
  assert.deepEqual(openQuestions(getScenario("bureau").request, agency.quote, getScenario("bureau")), ["Aantal niet genoemd bij “Nieuwsbrief”. Nu 1 ingevuld."]);
  assert.equal(agency.totals.labour, agency.quote.subtotal);
  assert.match(agency.mail.body, /^Hoi Sanne,/);
  assert.match(agency.mail.body, /Vijf dagen geleden stuurde ik je/);

  const site = run("bouw");
  assert.deepEqual(summary(site.quote), { groepenkast: 1, warmtepomp: 1, stopcontact: 3, kabel: 12, voorrijden: 1 });
  assert.equal(site.totals.labour + site.totals.material, site.quote.subtotal);
  assert.deepEqual(openQuestions(getScenario("bouw").request, site.quote, getScenario("bouw")), []);
  assert.equal(site.formal, true);
  assert.match(site.mail.body, /^Beste familie De Boer,/);
  assert.match(site.mail.body, /wilt u nog iets aanpassen/);
  assert.match(site.first.body, /vindt u onze offerte/);
  assert.ok(!site.quote.questions.some((question) => question.includes("adres")));

  // Eigen tekst: zonder naam geen verzonnen aanhef.
  assert.match(run("bouw", "2 stopcontacten bij Dhr. Visser").mail.body, /^Beste meneer Visser,/);
  assert.match(run("bouw", "2 stopcontacten bij mevr. Visser").mail.body, /^Beste mevrouw Visser,/);
  assert.match(run("bureau", "een landingspagina").mail.body, /^Hoi,/);
  for (const text of ["een landingspagina", "0 advertenties", "hallo", "3 sessies voor maandag"]) {
    for (const { id } of scenarios) assert.ok(!/undefined|null|NaN/.test(JSON.stringify(Object.values(run(id, text).mail))), text);
  }
});
