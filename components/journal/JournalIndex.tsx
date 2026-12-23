import Link from "next/link";
import { ArticleCard, ArticleCover, ArticleMeta } from "./ArticleCard";
import type { Article } from "@/lib/content";

/** Navigation par rubrique (liens indexables, pas de filtre en JavaScript) */
export function CategoryNav({ categories, current }: { categories: { name: string; slug: string; count: number }[]; current?: string }) {
  const chip = (active: boolean) =>
    `inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
      active ? "border-ink bg-ink text-paper" : "border-line bg-surface hover:border-ink"
    }`;
  return (
    <nav aria-label="Rubriques du journal" className="-mx-6 overflow-x-auto px-6">
      <ul className="flex w-max gap-2 pb-1 md:w-auto md:flex-wrap">
        <li>
          <Link href="/journal" className={chip(!current)} aria-current={!current ? "page" : undefined}>
            Tout
          </Link>
        </li>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/journal/categorie/${c.slug}`} className={chip(current === c.slug)} aria-current={current === c.slug ? "page" : undefined}>
              {c.name}
              <span className={`font-mono text-xs ${current === c.slug ? "text-muted-dark" : "text-muted"}`}>{c.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Article à la une : grande carte horizontale */
export function FeaturedArticle({ article }: { article: Article }) {
  return (
    <Link href={`/journal/${article.slug}`} className="group grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <ArticleCover
        article={article}
        priority
        sizes="(min-width: 1024px) 700px, 100vw"
        className="aspect-[16/10] rounded-[var(--radius-card)] border border-line"
      />
      <div className="flex flex-col gap-5">
        <span className="label text-cobalt">À la une · {article.category}</span>
        <h2 className="text-[clamp(30px,3.6vw,48px)] leading-[1.04] font-medium tracking-[-0.04em] group-hover:text-cobalt">{article.title}</h2>
        <p className="text-lg leading-[1.55] text-muted">{article.excerpt}</p>
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <li key={a.slug}>
          <ArticleCard article={a} headingLevel={2} />
        </li>
      ))}
    </ul>
  );
}
