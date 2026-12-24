import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleCard, NewsMasthead } from "@/components/nieuws/news-parts";
import { getCategory, sortedNewsArticles, usedCategories } from "@/content/nieuws";
import { buildMetadata } from "@/content/seo";

export const dynamicParams = false;

// Alleen categorieën met minstens één artikel krijgen een pagina.
// Next.js wil bij een statische export minstens één route; zolang er nog geen artikelen
// zijn, maken we één verborgen 404-route aan (er linkt niets naartoe).
export function generateStaticParams() {
  const params = usedCategories().map((category) => ({ categorie: category.slug }));
  return params.length > 0 ? params : [{ categorie: "nog-leeg" }];
}

type PageProps = { params: Promise<{ categorie: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categorie } = await params;
  const category = getCategory(categorie);
  if (!category) return {};
  return buildMetadata({
    path: `/nieuws/categorie/${category.slug}/`,
    title: `${category.label}: AI-artikelen | MagisData Nieuws`,
    description: `Alle artikelen van MagisData Nieuws in de categorie ${category.label}: uitleg over AI in gewone taal, met voorbeelden uit de praktijk.`
  });
}

export default async function NewsCategoryPage({ params }: PageProps) {
  const { categorie } = await params;
  const category = getCategory(categorie);
  const articles = sortedNewsArticles().filter((article) => article.category === categorie);
  if (!category || articles.length === 0) notFound();

  return (
    <main className="bg-white pb-20">
      <NewsMasthead active={category.slug} />
      <section className="container pt-8">
        <h1 className="border-b-2 border-navy pb-2 text-3xl font-semibold tracking-[-0.03em]">{category.label}</h1>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard article={article} heading="h2" key={article.slug} />
          ))}
        </div>
        <p className="mt-12 text-sm text-muted">
          <Link className="font-semibold text-blue hover:underline" href="/nieuws/">Alle artikelen</Link>
          {" · "}
          <Link className="font-semibold text-blue hover:underline" href="/diensten/">AI-systemen</Link>
          {" · "}
          <Link className="font-semibold text-blue hover:underline" href="/contact/">Contact</Link>
        </p>
      </section>
    </main>
  );
}
