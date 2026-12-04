import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { formatNewsDate, getCategory, readMinutes, usedCategories, type NewsArticle, type NewsTone } from "@/content/nieuws";

export const toneClass: Record<NewsTone, string> = {
  blue: "bg-blue-soft text-blue",
  green: "bg-green-soft text-green",
  yellow: "bg-yellow-soft text-yellow",
  pink: "bg-pink-soft text-pink",
  purple: "bg-purple-soft text-purple"
};

export function CategoryLabel({ slug }: { slug: string }) {
  const category = getCategory(slug);
  if (!category) return null;
  return (
    <Link
      className={`inline-block px-2 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] hover:underline ${toneClass[category.tone]}`}
      href={`/nieuws/categorie/${category.slug}/`}
    >
      {/* aparte span: de globale `a { color: inherit }` overschrijft anders de labelkleur */}
      <span className={toneClass[category.tone]}>{category.label}</span>
    </Link>
  );
}

export function ArticleMeta({ article, showDate = true }: { article: NewsArticle; showDate?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-soft">
      <CategoryLabel slug={article.category} />
      {showDate && <time dateTime={article.datePublished}>{formatNewsDate(article.datePublished)}</time>}
      <span className="inline-flex items-center gap-1">
        <Clock aria-hidden="true" size={13} /> {readMinutes(article)} min lezen
      </span>
    </div>
  );
}

export function ArticleImage({ article, sizes, priority = false }: { article: NewsArticle; sizes: string; priority?: boolean }) {
  const category = getCategory(article.category);
  if (!article.image) {
    return <div aria-hidden="true" className={`aspect-[16/9] w-full ${category ? toneClass[category.tone] : "bg-mist"}`} />;
  }
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-mist">
      <Image alt={article.imageAlt ?? ""} className="object-cover" fill priority={priority} sizes={sizes} src={article.image} />
    </div>
  );
}

export function ArticleCard({ article }: { article: NewsArticle }) {
  return (
    <article className="border-b border-line pb-6 last:border-b-0 last:pb-0">
      <Link className="group block" href={`/nieuws/${article.slug}/`}>
        <ArticleImage article={article} sizes="(min-width: 1024px) 25vw, 100vw" />
      </Link>
      <div className="mt-4">
        <ArticleMeta article={article} showDate={false} />
      </div>
      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.03em]">
        <Link className="hover:text-blue" href={`/nieuws/${article.slug}/`}>{article.title}</Link>
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{article.summary}</p>
    </article>
  );
}

export function NewsMasthead({ active }: { active?: string }) {
  const categories = usedCategories();
  return (
    <>
      <div className="container border-b border-navy pt-8 pb-5">
        <p className="eyebrow">AI helder uitgelegd</p>
        <p className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-navy sm:text-5xl">
          <Link href="/nieuws/">MagisData Nieuws</Link>
        </p>
      </div>
      {categories.length > 0 && (
        <nav aria-label="Categorieën" className="container overflow-x-auto border-b border-line">
          <ul className="flex min-w-max gap-6 py-3 text-sm font-semibold text-muted">
            <li>
              <Link className={!active ? "border-b-2 border-blue pb-1 text-navy" : "pb-1 hover:text-blue"} href="/nieuws/">Alles</Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  className={active === category.slug ? "border-b-2 border-blue pb-1 text-navy" : "pb-1 hover:text-blue"}
                  href={`/nieuws/categorie/${category.slug}/`}
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
