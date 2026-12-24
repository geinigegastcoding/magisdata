import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArticleCard, ArticleImage, ArticleMeta, NewsMasthead } from "@/components/nieuws/news-parts";
import { newsArticles, sortedNewsArticles } from "@/content/nieuws";
import { JsonLd } from "@/components/json-ld";
import { buildMetadata } from "@/content/seo";
import { breadcrumbSchema, graphSchema, newsArticleSchema } from "@/schemas/seo";

export const dynamicParams = false;

// Next.js wil bij een statische export minstens één route; zolang er nog geen artikelen
// zijn, maken we één verborgen 404-route aan (er linkt niets naartoe).
export function generateStaticParams() {
  const params = newsArticles.map((article) => ({ slug: article.slug }));
  return params.length > 0 ? params : [{ slug: "nog-leeg" }];
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) return {};
  return buildMetadata({
    path: `/nieuws/${article.slug}/`,
    title: article.title,
    description: article.summary,
    image: article.image ? { url: article.image, alt: article.imageAlt ?? article.title } : undefined,
    article: { publishedTime: article.datePublished, author: article.author }
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const path = `/nieuws/${article.slug}/`;
  const schema = graphSchema([
    newsArticleSchema({ ...article, path }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "MagisData Nieuws", path: "/nieuws/" },
      { name: article.title, path }
    ])
  ]);

  const related = sortedNewsArticles()
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  return (
    <main className="bg-white pb-20">
      <JsonLd data={schema} />
      <NewsMasthead active={article.category} />
      <article className="container max-w-3xl pt-10">
        <ArticleMeta article={article} />
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl">{article.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{article.summary}</p>
        <p className="mt-4 text-sm text-soft">Door {article.author}</p>
        {article.image && (
          <div className="mt-8">
            <ArticleImage article={article} priority sizes="(min-width: 768px) 768px, 100vw" />
          </div>
        )}
        <div className="mt-10">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ node, ...props }) => <h2 className="mt-12 mb-5 text-3xl font-semibold tracking-[-0.03em]" {...props} />,
              h3: ({ node, ...props }) => <h3 className="mt-8 mb-4 text-2xl font-semibold tracking-[-0.02em]" {...props} />,
              p: ({ node, ...props }) => <p className="mb-6 text-lg leading-8 text-muted" {...props} />,
              a: ({ node, ...props }) => <a className="font-semibold text-blue underline underline-offset-2 hover:text-orange-dark" {...props} />,
              strong: ({ node, ...props }) => <strong className="font-semibold text-navy" {...props} />,
              ul: ({ node, ...props }) => <ul className="mb-6 list-disc pl-6 text-lg text-muted" {...props} />,
              ol: ({ node, ...props }) => <ol className="mb-6 list-decimal pl-6 text-lg text-muted" {...props} />,
              li: ({ node, ...props }) => <li className="mb-2" {...props} />,
              blockquote: ({ node, ...props }) => <blockquote className="mb-6 border-l-4 border-blue bg-mist px-6 py-4 font-semibold text-navy [&>p]:mb-0" {...props} />,
              pre: ({ node, ...props }) => <pre className="focus-ring mb-6 overflow-x-auto border border-line bg-mist p-4 text-sm leading-6 text-navy [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-sm" tabIndex={0} {...props} />,
              code: ({ node, ...props }) => <code className="bg-mist px-1.5 py-0.5 font-mono text-[0.9em] text-navy" {...props} />,
              table: ({ node, ...props }) => <div className="focus-ring mb-6 overflow-x-auto" tabIndex={0}><table className="w-full border-collapse" {...props} /></div>,
              th: ({ node, ...props }) => <th className="border border-line bg-mist p-3 text-left font-semibold text-navy" {...props} />,
              td: ({ node, ...props }) => <td className="border border-line p-3 text-muted" {...props} />
            }}
          >
            {article.content}
          </ReactMarkdown>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          <Link className="font-semibold text-blue hover:underline" href="/nieuws/">Terug naar MagisData Nieuws</Link>
          {" · "}
          <Link className="font-semibold text-blue hover:underline" href="/diensten/">AI-systemen</Link>
          {" · "}
          <Link className="font-semibold text-blue hover:underline" href="/contact/">Contact</Link>
        </p>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="verder-lezen" className="container mt-16">
          <h2 className="border-b-2 border-navy pb-2 text-2xl font-semibold tracking-[-0.03em]" id="verder-lezen">Verder lezen</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard article={item} key={item.slug} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
