import Link from "next/link";
import { TextLink } from "@/components/ui";
import type { Article } from "@/lib/content";

/** Liste compacte d'articles du journal (maillage interne des pages services, secteurs et articles) */
export function GuideLinks({
  title,
  articles,
  more,
  bordered = true,
  showCategory = true,
}: {
  title: string;
  articles: Article[];
  /** Lien « voir plus » (rubrique, journal…) */
  more?: { href: string; label: string };
  bordered?: boolean;
  /** Rubrique au-dessus de chaque titre (inutile quand toute la liste est dans la même rubrique) */
  showCategory?: boolean;
}) {
  if (articles.length === 0) return null;
  return (
    <section className={bordered ? "border-t border-line" : undefined}>
      <div className="container-x flex flex-col gap-10 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(24px,3vw,36px)] leading-[1.1] font-medium tracking-[-0.035em]">{title}</h2>
          {more && <TextLink href={more.href}>{more.label}</TextLink>}
        </div>
        <ul className="grid gap-x-10 gap-y-8 border-t border-ink pt-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/journal/${a.slug}`} className="group flex flex-col gap-2">
                {showCategory && <span className="label text-muted group-hover:text-cobalt">{a.category}</span>}
                <span className="text-lg leading-snug font-medium tracking-[-0.02em] group-hover:text-cobalt">{a.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
