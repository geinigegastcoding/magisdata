import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname } from "node:path";
import test from "node:test";

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

function listFiles(url) {
  return readdirSync(url, { withFileTypes: true }).flatMap((entry) => {
    const childUrl = new URL(entry.name + (entry.isDirectory() ? "/" : ""), url);
    return entry.isDirectory() ? listFiles(childUrl) : [childUrl];
  });
}

test("legacy webdesign and SEO URLs redirect in one hop, with and without slash", () => {
  const rules = read("public/_redirects").split(/\r?\n/).filter((line) => line && !line.startsWith("#")).map((line) => line.split(" "));
  // Cloudflare negeert regels zonder doel en andere statuscodes dan deze.
  rules.forEach((rule) => {
    assert.equal(rule.length, 3, rule.join(" "));
    assert.equal(rule[2], "301", rule.join(" "));
    assert.match(rule[1], /^\/([a-z0-9-]+\/)*(#[a-z]+)?$/, `${rule[1]} heeft een trailing slash`);
  });

  const sources = new Set(rules.map(([source]) => source));
  [
    "webontwikkeling", "website-onderhoud", "seo-diensten", "geo-optimalisatie", "aeo-optimalisatie", "lokale-seo",
    "seo-bureau-leiden", "online-marketing-bureau", "conversie-optimalisatie", "strategisch-advies", "ai-vindbaarheid",
    "roi-calculator", "cases", "inzichten", "nieuws", "kennis", "status"
  ].forEach((slug) => {
    assert.ok(sources.has(`/${slug}`) && sources.has(`/${slug}/`), slug);
    assert.ok(!existsSync(new URL(`../app/${slug}/page.tsx`, import.meta.url)), `${slug} is geen route meer`);
  });
  rules.forEach(([source, target]) => assert.ok(!sources.has(target.split("#")[0]), `${source} geeft een redirectketen`));
});

test("analytics is gated by consent and has no automatic layout loader", async () => {
  const layout = read("app/layout.tsx");
  // De tag van Google staat nergens vast in de pagina; analytics-consent.ts laadt hem na toestemming.
  assert.doesNotMatch(layout, /googletagmanager|GoogleAnalytics|gtag/);
  assert.match(layout, /ConsentManager/);

  const analytics = await import("../lib/analytics-consent.ts");
  assert.equal(analytics.normalizeConsent("analytics_granted"), "analytics_granted");
  assert.equal(analytics.normalizeConsent("broken"), "unset");
  assert.equal(analytics.mayTrack("denied"), false);
  assert.equal(analytics.mayTrack("analytics_granted"), true);
});

test("privacy page describes what really happens", () => {
  const privacy = read("content/legal.ts");
  assert.match(privacy, /Formspree/);
  assert.match(privacy, /12 maanden/);
  assert.match(privacy, /toestemming/);
});

test("security headers are shipped", () => {
  const headers = read("public/_headers");
  assert.match(headers, /Strict-Transport-Security/);
  assert.match(headers, /Content-Security-Policy/);
});

test("source image assets stay out of public while required compatibility images remain", () => {
  const nonWebpImages = listFiles(new URL("../public/assets/", import.meta.url))
    // SVG is al een eindformaat (tool-logo's), geen bronbestand.
    .filter((fileUrl) => [".avif", ".gif", ".jpg", ".jpeg", ".png"].includes(extname(fileUrl.pathname).toLowerCase()))
    .map((fileUrl) => decodeURIComponent(fileUrl.pathname).replace(/^.*\/public\//, "public/"));

  assert.deepEqual(nonWebpImages.sort(), [
    "public/assets/logo-magisdata.png",
    "public/assets/og-magisdata.png" // og:image, 1200x630
  ]);

  ["1443730e4f0c44769884d4ba3fc7351f"].forEach((key) => {
    assert.equal(read(`public/${key}.txt`).trim(), key);
  });
});

test("email contact UI avoids Cloudflare email-protection crawl links", () => {
  assert.doesNotMatch(read("components/site-footer.tsx"), /mailto:/);
  assert.doesNotMatch(read("app/contact/page.tsx"), /mailto:/);
});
