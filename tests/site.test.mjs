import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { formatEuro, homepageFaqs, managementFromEuro, packages } from "../content/offer.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("prijzen zijn gelijk in aanbod, llms.txt en FAQ", () => {
  assert.deepEqual(packages.map((item) => item.priceEuro), [495, 1495, 2495]);
  const llms = read("public/llms.txt");
  const faq = homepageFaqs.map((item) => item.answer).join(" ");
  [...packages.map((item) => item.priceEuro), managementFromEuro].map(formatEuro).forEach((price) => {
    assert.ok(llms.includes(price), `llms.txt: ${price}`);
    assert.ok(faq.includes(price), `FAQ: ${price}`);
  });
});

test("llms.txt is één statisch bestand", () => {
  assert.equal(existsSync(new URL("../app/llms.txt/route.ts", import.meta.url)), false);
});

test("contactformulier is de demo-aanvraag via Formspree", () => {
  const form = read("components/contact-form.tsx");
  assert.match(form, /formspree\.io\/f\/mgolbyvp/);
  assert.match(form, /Vraag gratis demo aan/);
  assert.doesNotMatch(form, /website\s?plan|SEO|herbouw/i);
  packages.forEach((item) => assert.match(form, new RegExp(`\\b${item.id}:`), `keuze voor ${item.id}`));
});
