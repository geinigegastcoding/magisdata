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
  const rules = read("public/_redirects").split("\n").filter((line) => line && !line.startsWith("#")).map((line) => line.split(" "));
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
    "roi-calculator", "cases", "inzichten"
  ].forEach((slug) => {
    assert.ok(sources.has(`/${slug}`) && sources.has(`/${slug}/`), slug);
    assert.ok(!existsSync(new URL(`../app/${slug}/page.tsx`, import.meta.url)), `${slug} is geen route meer`);
  });
  rules.forEach(([source, target]) => assert.ok(!sources.has(target.split("#")[0]), `${source} geeft een redirectketen`));
});

test("analytics is gated by consent and has no automatic layout loader", async () => {
  const layout = read("app/layout.tsx");
  assert.doesNotMatch(layout, /analyticsLoader/);
  assert.match(layout, /ConsentManager/);

  const analytics = await import("../lib/analytics-consent.ts");
  assert.equal(analytics.normalizeConsent("analytics_granted"), "analytics_granted");
  assert.equal(analytics.normalizeConsent("broken"), "unset");
  assert.equal(analytics.mayTrack("denied"), false);
  assert.equal(analytics.mayTrack("analytics_granted"), true);
});

test("status and privacy expose factual user-facing information", () => {
  assert.ok(existsSync(new URL("../app/status/page.tsx", import.meta.url)));
  assert.match(read("content/status.ts"), /Beschikbaar voor gesprek/);

  const privacy = read("content/landing-pages.ts");
  assert.match(privacy, /Formspree/);
  assert.match(privacy, /12 maanden/);
  assert.match(privacy, /toestemming/);
});

test("homepage no longer presents invented customer proof", () => {
  const homepage = read("components/homepage-sections.tsx");
  assert.doesNotMatch(homepage, /man-review|Tevreden klant|Vijf sterren/);
  assert.doesNotMatch(read("content/homepage.ts"), /trustLogos|Meetbaar resultaat/);
});

test("optimized assets and security headers are shipped", () => {
  ["case1-1122.webp", "case2-1086.webp", "case3-935.webp", "case4-748.webp", "founder-672.webp"].forEach(
    (asset) => assert.ok(existsSync(new URL(`../public/assets/${asset}`, import.meta.url)), asset)
  );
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
    "public/assets/logo-icon.png",
    "public/assets/logo-magisdata.png",
    "public/assets/logo.png",
    "public/assets/magisdata-hero.png", // bron voor magisdata-hero.webp en de hero-preview
    "public/assets/og-image.png",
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

test("top-level landing pages are concrete static routes for export-safe 404s", () => {
  assert.equal(existsSync(new URL("../app/[slug]/page.tsx", import.meta.url)), false);

  const landingPages = read("content/landing-pages.ts");
  // Bewust uitgezette pagina's (filter onderaan landing-pages.ts) hebben geen route; die geven 410.
  const retired = [...(landingPages.match(/\.filter\(p => !\[([^\]]*)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const slugs = [...landingPages.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]).filter((slug) => !retired.includes(slug));
  assert.ok(retired.includes("website-voor-loodgieters"), "filterlijst gevonden");

  slugs.forEach((slug) => {
    assert.ok(existsSync(new URL(`../app/${slug}/page.tsx`, import.meta.url)), `${slug} has static route`);
  });
});
