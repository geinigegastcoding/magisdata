// SEO-controle op de static export. Gebruik: npm run build && npm run audit:seo
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = join(import.meta.dirname, "..", "out");
const origin = "https://magisdata.nl";
const problems = [];
const report = (path, message) => problems.push(`${path}: ${message}`);

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]
  );
const decode = (text = "") =>
  text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const attr = (tag, name) => decode(tag?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]);

const pages = files(out)
  .filter((file) => file.endsWith(`${sep}index.html`))
  .map((file) => {
    const dir = relative(out, file).split(sep).slice(0, -1).join("/");
    const html = readFileSync(file, "utf8");
    const tags = html.match(/<(meta|link)\s[^>]*>/g) ?? [];
    const metas = (key) => tags.filter((t) => attr(t, "property") === key || attr(t, "name") === key).map((t) => attr(t, "content"));
    return {
      path: dir ? `/${dir}/` : "/",
      html,
      metas,
      title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1]),
      canonical: attr(tags.find((t) => attr(t, "rel") === "canonical"), "href"),
      noindex: metas("robots").some((value) => value?.includes("noindex"))
    };
  })
  // Next's eigen 404-pagina's zijn geen route.
  .filter((page) => !["/404/", "/_not-found/"].includes(page.path));

const sitemap = [...readFileSync(join(out, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const indexable = pages.filter((page) => !page.noindex);
const byUrl = new Map(pages.map((page) => [origin + page.path, page]));

for (const url of sitemap) {
  if (!url.endsWith("/")) report("sitemap", `geen trailing slash: ${url}`);
  const page = byUrl.get(url.endsWith("/") ? url : `${url}/`);
  if (!page) report("sitemap", `pagina bestaat niet: ${url}`);
  else if (page.noindex) report("sitemap", `noindex-pagina: ${url}`);
}
if (new Set(sitemap).size !== sitemap.length) report("sitemap", "dubbele URL's");

const seen = { title: new Map(), description: new Map() };
for (const page of pages) {
  const url = origin + page.path;
  const description = page.metas("description")[0] ?? "";

  for (const [, raw] of page.html.matchAll(/<a\s[^>]*href="([^"]*)"/g)) {
    const href = decode(raw).replace(origin, "");
    if (href.includes("/cdn-cgi/")) report(page.path, `cdn-cgi-link: ${href}`);
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const target = href.split(/[?#]/)[0] || "/";
    const isFile = /\.[a-z0-9]+$/i.test(target);
    if (!isFile && !target.endsWith("/")) report(page.path, `interne link zonder trailing slash: ${href}`);
    if (!existsSync(join(out, target, isFile ? "" : "index.html"))) report(page.path, `dode link: ${href}`);
  }
  if (page.noindex) continue;

  if (!sitemap.includes(url)) report(page.path, "indexeerbaar maar niet in sitemap");
  if (page.canonical !== url) report(page.path, `canonical is ${page.canonical}`);
  if (page.metas("og:url")[0] !== url) report(page.path, `og:url is ${page.metas("og:url")[0]}`);
  for (const key of ["og:title", "og:description", "og:image", "og:type", "og:locale", "og:site_name", "twitter:card", "twitter:title", "twitter:image"])
    if (!page.metas(key)[0]) report(page.path, `${key} ontbreekt`);
  if (page.metas("og:locale")[0] !== "nl_NL") report(page.path, "og:locale is niet nl_NL");
  if (!page.title || page.title.length > 70) report(page.path, `title is ${page.title?.length} tekens`);
  if (description.length < 120 || description.length > 160) report(page.path, `description is ${description.length} tekens`);
  for (const [kind, value] of [["title", page.title], ["description", description]]) {
    if (seen[kind].has(value)) report(page.path, `${kind} gelijk aan ${seen[kind].get(value)}`);
    seen[kind].set(value, page.path);
  }
  const h1s = page.html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) report(page.path, `${h1s} h1-koppen`);
  const main = page.html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  const links = new Set([...main.matchAll(/<a\s[^>]*href="(\/[^"#?]*)/g)].map((m) => m[1]).filter((href) => href !== page.path));
  if (links.size < 3) report(page.path, `${links.size} interne links in de inhoud`);
}

console.log(`${pages.length} pagina's, ${indexable.length} indexeerbaar, ${sitemap.length} in sitemap`);
console.log(problems.length ? problems.join("\n") : "Geen problemen gevonden.");
process.exit(problems.length ? 1 : 0);
