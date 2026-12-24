import Link from "next/link";
import type { Metadata } from "next";
import { ArticleCard, ArticleImage, ArticleMeta, CategoryLabel, NewsMasthead } from "@/components/nieuws/news-parts";
import { formatNewsDate, newsArticles, sortedNewsArticles } from "@/content/nieuws";
import { buildMetadata } from "@/content/seo";

const hasArticles = newsArticles.length > 0;

export const metadata: Metadata = buildMetadata({
  path: "/nieuws/",
  title: "MagisData Nieuws: AI helder uitgelegd",
  description: "Nieuws en uitleg over AI in gewone taal: nieuwe modellen, slimmer werken, abonnementen en AI in data-werk.",
  // Pas indexeren zodra er echte artikelen staan.
  indexable: hasArticles
});

export default function NewsFrontPage() {
  const sorted = sortedNewsArticles();
  const lead = sorted.find((article) => article.featured) ?? sorted[0];
  const rest = sorted.filter((article) => article !== lead);
  const side = rest.slice(0, 2);
  const more = rest.slice(2);
  const latest = sorted.slice(0, 6);

  return (
    <main className="bg-white pb-20">
      <h1 className="sr-only">MagisData Nieuws</h1>
      <NewsMasthead />

      {!lead ? (
        <section className="container py-20 text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Hier komen binnenkort de eerste artikelen</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            MagisData Nieuws legt AI uit in gewone taal. Tot de eerste artikelen er staan, kun je de{" "}
            <Link className="font-semibold text-blue hover:underline" href="/diensten/">AI-systemen</Link> bekijken of{" "}
            <Link className="font-semibold text-blue hover:underline" href="/contact/">contact opnemen</Link>.
          </p>
        </section>
      ) : (
        <>
          <section
            aria-label="Voorpagina"
            className={`container grid gap-10 pt-8 ${side.length > 0 ? "lg:grid-cols-[1fr_2fr_1fr]" : "lg:grid-cols-[2fr_1fr]"}`}
          >
            {/* Het hoofdartikel staat voorop, met vaste kolommen: zo verspringt er niets terwijl de pagina binnenkomt. */}
            <article className={side.length > 0 ? "lg:col-start-2 lg:row-start-1" : undefined}>
              <Link aria-hidden="true" href={`/nieuws/${lead.slug}/`} tabIndex={-1}>
                <ArticleImage article={lead} priority sizes="(min-width: 1024px) 50vw, 100vw" />
              </Link>
              <div className="mt-5">
                <ArticleMeta article={lead} />
              </div>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-[2.6rem]">
                <Link className="hover:text-blue" href={`/nieuws/${lead.slug}/`}>{lead.title}</Link>
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{lead.summary}</p>
            </article>

            {side.length > 0 && (
              <div className="grid content-start gap-6 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-line lg:pr-8">
                {side.map((article) => (
                  <ArticleCard article={article} heading="h2" key={article.slug} />
                ))}
              </div>
            )}

            <aside aria-label="Laatste nieuws" className={`${side.length > 0 ? "lg:col-start-3" : "lg:col-start-2"} lg:row-start-1 lg:border-l lg:border-line lg:pl-8`}>
              <h2 className="border-b-2 border-navy pb-2 text-lg font-bold tracking-[-0.02em]">Laatste nieuws</h2>
              <ol className="divide-y divide-line">
                {latest.map((article) => (
                  <li className="py-4" key={article.slug}>
                    <time className="text-xs font-bold text-blue" dateTime={article.datePublished}>{formatNewsDate(article.datePublished)}</time>
                    <p className="mt-1 font-semibold leading-snug">
                      <Link className="hover:text-blue" href={`/nieuws/${article.slug}/`}>{article.title}</Link>
                    </p>
                    <div className="mt-2"><CategoryLabel slug={article.category} /></div>
                  </li>
                ))}
              </ol>
            </aside>
          </section>

          {more.length > 0 && (
            <section aria-labelledby="meer-titel" className="container mt-16">
              <h2 className="border-b-2 border-navy pb-2 text-2xl font-semibold tracking-[-0.03em]" id="meer-titel">Meer artikelen</h2>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                {more.map((article) => (
                  <ArticleCard article={article} key={article.slug} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
