import Image from "next/image";
import Link from "next/link";
import { formatDate, type Article } from "@/lib/content";

/** Visuel de couverture d'un article (photo, ou motif aux couleurs de la marque à défaut) */
export function ArticleCover({ article, sizes, priority, className = "" }: { article: Article; sizes: string; priority?: boolean; className?: string }) {
  if (!article.image) {
    return (
      <div aria-hidden="true" className={`relative overflow-hidden bg-ink ${className}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#3a3aff_0,transparent_55%)] opacity-80" />
        <span className="label absolute bottom-5 left-5 text-paper">{article.category}</span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      <Image
        src={article.image.src}
        alt={article.image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-700 ease-[var(--ease-hexora)] group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function ArticleMeta({ article, className = "" }: { article: Article; className?: string }) {
  return (
    <span className={`label flex flex-wrap gap-x-4 gap-y-1 text-muted ${className}`}>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span>{article.readingMinutes} min de lecture</span>
    </span>
  );
}

/** Carte d'article (grilles du journal, articles liés) */
export function ArticleCard({ article, headingLevel = 3 }: { article: Article; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h3";
  return (
    <Link href={`/journal/${article.slug}`} className="group flex h-full flex-col gap-5">
      <ArticleCover
        article={article}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        className="aspect-[16/10] rounded-[var(--radius-card)] border border-line"
      />
      <div className="flex flex-col gap-3">
        <span className="label text-cobalt">{article.category}</span>
        <H className="text-[22px] leading-tight font-medium tracking-[-0.02em] group-hover:text-cobalt">{article.title}</H>
        <p className="line-clamp-3 text-base leading-[1.55] text-muted">{article.excerpt}</p>
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}
