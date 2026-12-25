// Controleert de gegenereerde static export. Draai eerst `npm run build`.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const out = new URL("../out/", import.meta.url);
const skip = existsSync(out) ? false : "geen out/ gevonden, draai eerst npm run build";
const site = "https://magisdata.nl";
const read = (path) => readFileSync(new URL(path, out), "utf8");

function pagePaths(dir = "") {
  return readdirSync(new URL(dir || ".", out), { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return entry.name === "_next" ? [] : pagePaths(`${dir}${entry.name}/`);
    return entry.name === "index.html" ? [`/${dir}`] : [];
  });
}

const attr = (html, pattern) => html.match(pattern)?.[1];
const pages = skip
  ? []
  : pagePaths()
      .filter((path) => !["/404/", "/_not-found/"].includes(path))
      .map((path) => {
        const html = read(`.${path}index.html`);
        return {
          path,
          html,
          noindex: /<meta name="robots" content="noindex/.test(html),
          title: attr(html, /<title>([^<]*)<\/title>/),
          description: attr(html, /<meta name="description" content="([^"]*)"/),
          canonical: attr(html, /<link rel="canonical" href="([^"]*)"/),
          ogUrl: attr(html, /<meta property="og:url" content="([^"]*)"/),
          ogImage: attr(html, /<meta property="og:image" content="([^"]*)"/),
          graphs: [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]))
        };
      });
const indexable = pages.filter((page) => !page.noindex);
const nodes = (page) => page.graphs.flatMap((graph) => graph["@graph"]);

test("sitemap bevat precies de indexeerbare pagina's, met trailing slash", { skip }, () => {
  const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
  urls.forEach((url) => assert.match(url, /^https:\/\/magisdata\.nl\/.*(?<=\/)$/));
  assert.equal(new Set(urls).size, urls.length, "geen dubbele URL's");
  assert.deepEqual(urls.sort(), indexable.map((page) => site + page.path).sort());
});

test("elke indexeerbare pagina heeft een eigen canonical, og:url, titel en omschrijving", { skip }, () => {
  indexable.forEach((page) => {
    assert.equal(page.canonical, site + page.path, page.path);
    assert.equal(page.ogUrl, site + page.path, page.path);
    assert.ok(page.title.length >= 15 && page.title.length <= 65, `${page.path} titel: ${page.title.length}`);
    assert.ok(page.description.length >= 70 && page.description.length <= 200, `${page.path} omschrijving: ${page.description.length}`);
    assert.equal([...page.html.matchAll(/<h1[ >]/g)].length, 1, `${page.path} heeft één h1`);
  });
  for (const key of ["title", "description"]) {
    assert.equal(new Set(indexable.map((page) => page[key])).size, indexable.length, `unieke ${key}`);
  }
});

test("deelafbeelding is het nieuwe merkbeeld en bestaat", { skip }, () => {
  indexable.forEach((page) => {
    assert.doesNotMatch(page.ogImage, /og-image|logo\.png/, page.path);
    assert.ok(existsSync(new URL(`.${new URL(page.ogImage).pathname}`, out)), page.ogImage);
  });
});

test("interne links en ankers kloppen en gaan niet via een redirect", { skip }, () => {
  const paths = new Set(pages.map((page) => page.path));
  const byPath = new Map(pages.map((page) => [page.path, page]));
  const broken = pages.flatMap((page) =>
    [...page.html.matchAll(/<a [^>]*?href="([^"]*)"/g)]
      .map((match) => match[1].replace(site, ""))
      .filter((href) => href.startsWith("/") || href.startsWith("#"))
      .filter((href) => {
        const [path, hash] = href.split("#");
        const target = path || page.path;
        // Een bestand, zoals de film.
        if (target.startsWith("/assets/")) return !existsSync(new URL(`.${target}`, out));
        if (!paths.has(target)) return true;
        return Boolean(hash) && !byPath.get(target).html.includes(`id="${hash}"`);
      })
      .map((href) => `${page.path} -> ${href}`)
  );
  assert.deepEqual([...new Set(broken)], []);
});

test("JSON-LD is compleet en FAQ's staan zichtbaar op de pagina", { skip }, () => {
  const text = (html) => html.replaceAll("&amp;", "&").replaceAll("&#x27;", "'");
  indexable.forEach((page) => {
    const all = nodes(page);
    const types = new Set(all.map((node) => node["@type"]));
    ["Organization", "ProfessionalService", "WebSite"].forEach((type) => assert.ok(types.has(type), `${page.path} ${type}`));
    const ids = all.map((node) => node["@id"]).filter(Boolean);
    assert.equal(new Set(ids).size, ids.length, `${page.path} unieke @id's`);
    all.filter((node) => node["@type"] === "FAQPage").flatMap((node) => node.mainEntity).forEach((faq) => {
      assert.ok(text(page.html).includes(faq.name), `${page.path}: ${faq.name}`);
      assert.ok(text(page.html).includes(faq.acceptedAnswer.text), `${page.path}: antwoord op ${faq.name}`);
    });
    // Zelfde pagina's: alle interne URL's in het schema eindigen op een slash.
    JSON.stringify(page.graphs).match(/https:\/\/magisdata\.nl[^"#]*/g).forEach((url) => {
      assert.match(url, /\/$|\.png$|\.webp$|\.mp4$/, `${page.path}: ${url}`);
    });
  });
  ["/", "/diensten/", "/ai-koppelen-aan-bedrijfssoftware/", "/ai-offerte-assistent/", "/ai-automatisering-mkb/"].forEach((path) => {
    const types = nodes(pages.find((page) => page.path === path)).map((node) => node["@type"]);
    ["Service", "FAQPage"].forEach((type) => assert.ok(types.includes(type), `${path} ${type}`));
  });
});

test("gratis tools en koppelingen zijn compleet en vindbaar", { skip }, () => {
  const tools = indexable.filter((page) => /^\/gratis-tools\/./.test(page.path));
  const integrations = indexable.filter((page) => /^\/koppelingen\/./.test(page.path));
  assert.equal(tools.length, 4);
  assert.equal(integrations.length, 8);
  tools.forEach((page) => assert.ok(nodes(page).some((node) => node["@type"] === "WebApplication"), page.path));
  integrations.forEach((page) => assert.match(page.html, /Bronnen:[\s\S]*onafhankelijk en geen partner/, page.path));
  const llms = read("llms.txt");
  [...tools, ...integrations].forEach((page) => assert.ok(llms.includes(site + page.path), `llms.txt mist ${page.path}`));
});

test("de live demo is vindbaar, gelinkt en eerlijk over wat hij is", { skip }, () => {
  const demo = indexable.find((page) => page.path === "/demo/");
  assert.equal(demo.canonical, `${site}/demo/`);
  assert.equal(demo.ogUrl, `${site}/demo/`);
  const types = nodes(demo).map((node) => node["@type"]);
  ["WebPage", "BreadcrumbList", "WebApplication", "FAQPage"].forEach((type) => assert.ok(types.includes(type), type));
  assert.ok(read("sitemap.xml").includes(`<loc>${site}/demo/</loc>`));
  assert.ok(read("llms.txt").includes(`${site}/demo/`));
  assert.match(demo.html, /zonder echte AI of koppeling/);
  assert.match(demo.html, /Wil je dit op jouw eigen software en tarieflijst\?[\s\S]*href="\/contact\/"[^>]*>[^<]*Plan een gratis 15-min scan/);
  [["/", "Bekijk"], ["/ai-offerte-assistent/", "Probeer"]].forEach(([path, verb]) => {
    assert.match(pages.find((page) => page.path === path).html, new RegExp(`href="/demo/"[^>]*>[^<]*${verb} de live demo`), path);
  });
});

test("de film en zijn poster bestaan en staan met de juiste gegevens in de JSON-LD", { skip }, () => {
  const page = pages.find((item) => item.path === "/ai-offerte-assistent/");
  const video = nodes(page).find((node) => node["@type"] === "VideoObject");
  for (const key of ["name", "description", "uploadDate", "duration"]) assert.ok(video[key], key);
  for (const url of [video.contentUrl, video.thumbnailUrl]) assert.ok(existsSync(new URL(`.${new URL(url).pathname}`, out)), url);
  assert.match(page.html, /CC BY 4\.0/, "naamsvermelding van de muziek");
});

test("robots.txt en llms.txt staan goed", { skip }, () => {
  const robots = read("robots.txt");
  ["Googlebot", "Bingbot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot"].forEach((bot) => assert.ok(robots.includes(`User-Agent: ${bot}`), bot));
  assert.match(robots, /^Sitemap: https:\/\/magisdata\.nl\/sitemap\.xml$/m);
  assert.doesNotMatch(robots, /Disallow: \S/);

  const paths = new Set(indexable.map((page) => site + page.path));
  [...read("llms.txt").matchAll(/\]\((https:[^)]*)\)/g)].forEach((match) => assert.ok(paths.has(match[1]), match[1]));
});

test("korte navigatie, geen Kennis meer en geen ongemeten tijdsclaim", { skip }, () => {
  pages.forEach((page) => {
    assert.doesNotMatch(page.html, /href="\/nieuws|60[- ]sec/, page.path);
    const nav = page.html.match(/<nav aria-label="Primaire navigatie"[\s\S]*?<\/details>/)[0];
    const links = new Set([...nav.matchAll(/href="([^"]+)"/g)].map((match) => match[1]));
    assert.deepEqual([...links].sort(), ["/", "/contact/", "/demo/", "/diensten/", "/koppelingen/", "/over-ons/"], page.path);
  });
});

test("zzp'ers horen erbij: geen ondergrens in medewerkers, wel in FAQ, schema en llms.txt", { skip }, () => {
  const texts = [...pages.map((page) => [page.path, page.html]), ["llms.txt", read("llms.txt")]];
  texts.forEach(([name, text]) => assert.doesNotMatch(text, /3 tot 40|vanaf ongeveer 3 medewerkers/i, name));
  indexable.forEach((page) => {
    const business = nodes(page).find((node) => node["@type"] === "ProfessionalService");
    assert.match(business.description, /zzp'ers/, page.path);
  });
  assert.match(read("llms.txt"), /zzp'ers, eenmanszaken en kleine ondernemers/);
});

test("favicon.ico en favicon.svg bestaan", { skip }, () => {
  assert.deepEqual([...readFileSync(new URL("favicon.ico", out)).subarray(0, 6)], [0, 0, 1, 0, 3, 0]);
  assert.ok(existsSync(new URL("favicon.svg", out)));
  indexable.forEach((page) => assert.match(page.html, /<link rel="icon" href="\/favicon\.svg"/, page.path));
});

test("geen oude bureauteksten of verzonnen klanten op de site", { skip }, () => {
  pages.forEach((page) => {
    assert.doesNotMatch(page.html, /websiteplan|website laten maken|SEO[- ]bureau|lokale SEO|webdesign|Akal|AggregateRating/i, page.path);
  });
});
