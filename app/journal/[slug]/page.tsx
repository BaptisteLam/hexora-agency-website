import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { JsonLd, articleLd, breadcrumbLd, faqLd } from "@/components/JsonLd";
import { ArticleCard, ArticleMeta } from "@/components/journal/ArticleCard";
import { GuideLinks } from "@/components/journal/GuideLinks";
import { AskAi } from "@/components/journal/AskAi";
import { Toc } from "@/components/journal/Toc";
import { CtaBanner } from "@/components/sections";
import { ButtonLink, Label, TextLink } from "@/components/ui";
import {
  categorySlug,
  formatDate,
  getArticle,
  getArticles,
  getCategoryNeighbours,
  getHeadings,
  getRelatedArticles,
  metaDescription,
} from "@/lib/content";
import { getService } from "@/lib/services";
import { getSolutionsByGuide } from "@/lib/solutions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.seoTitle ?? article.title,
    description: metaDescription(article.excerpt),
    keywords: article.tags,
    alternates: {
      canonical: `/journal/${article.slug}`,
      types: { "text/markdown": `/journal/${article.slug}/index.md` },
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      modifiedTime: article.updated,
      section: article.category,
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/journal/${article.slug}`;
  const headings = getHeadings(article.html);
  const related = getRelatedArticles(article);
  const neighbours = getCategoryNeighbours(article, related.map((a) => a.slug));
  const service = article.service ? getService(article.service) : undefined;
  const solutionLinks = getSolutionsByGuide(article.slug);
  const wordCount = article.html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

  return (
    <>
      <JsonLd
        data={[
          articleLd({
            title: article.title,
            description: article.excerpt,
            path,
            date: article.date,
            updated: article.updated,
            image: article.image?.src,
            section: article.category,
            keywords: article.tags,
            wordCount,
            citations: article.sources,
          }),
          breadcrumbLd([
            { name: "Journal", path: "/journal" },
            { name: article.category, path: `/journal/categorie/${categorySlug(article.category)}` },
            { name: article.title, path },
          ]),
          ...(article.faq.length ? [faqLd(article.faq)] : []),
        ]}
      />

      {/* En-tête */}
      <header className="container-x flex flex-col gap-10 pt-24 pb-12">
        <nav aria-label="Fil d'Ariane" className="label text-muted">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="hover:text-ink">Accueil</Link></li>
            <li className="flex gap-2"><span aria-hidden="true">/</span><Link href="/journal" className="hover:text-ink">Journal</Link></li>
            <li className="flex gap-2">
              <span aria-hidden="true">/</span>
              <Link href={`/journal/categorie/${categorySlug(article.category)}`} className="hover:text-ink">{article.category}</Link>
            </li>
          </ol>
        </nav>
        <h1 className="max-w-[1000px] animate-rise text-[clamp(36px,5.5vw,72px)] leading-[1.02] font-medium tracking-[-0.045em]">
          {article.title}
        </h1>
        <p className="max-w-[720px] animate-rise text-xl leading-normal text-muted [animation-delay:100ms]">{article.excerpt}</p>
        <div className="flex animate-rise flex-wrap items-center gap-x-8 gap-y-3 [animation-delay:160ms]">
          <span className="flex items-center gap-3 text-sm">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-ink text-xs font-medium text-paper">H</span>
            <span>
              Par <Link href="/agence" className="font-medium hover:text-cobalt">la rédaction Hexora</Link>
            </span>
          </span>
          <ArticleMeta article={article} />
          {article.updated !== article.date && (
            <span className="label text-muted">
              Mis à jour le <time dateTime={article.updated}>{formatDate(article.updated)}</time>
            </span>
          )}
        </div>
      </header>

      {article.image && (
        <figure className="container-x pb-16">
          <div className="relative aspect-[16/8] animate-rise overflow-hidden rounded-[var(--radius-card)] border border-line bg-line [animation-delay:200ms]">
            <Image src={article.image.src} alt={article.image.alt} fill priority sizes="(min-width: 1280px) 1232px, 100vw" className="object-cover" />
          </div>
          {article.image.credit && (
            <figcaption className="mt-3 text-xs text-muted">
              Photo :{" "}
              {article.image.creditUrl ? (
                <a href={article.image.creditUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ink">
                  {article.image.credit}
                </a>
              ) : (
                article.image.credit
              )}{" "}
              / Unsplash
            </figcaption>
          )}
        </figure>
      )}

      <div className="container-x grid gap-x-16 gap-y-12 pb-24 lg:grid-cols-[240px_minmax(0,720px)] lg:justify-center">
        <aside className="hidden lg:block">
          <div className="sticky top-28 flex flex-col gap-10">
            <Toc headings={headings} />
            <AskAi path={path} title={article.title} />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-12">
          {article.keyPoints.length > 0 && (
            <section aria-labelledby="essentiel" className="rounded-[var(--radius-card)] border border-cobalt/20 bg-cobalt-soft p-8">
              <h2 id="essentiel" className="label mb-5 text-cobalt-ink">L’essentiel en 30 secondes</h2>
              <ul className="flex flex-col gap-3">
                {article.keyPoints.map((k) => (
                  <li key={k} className="flex gap-3 text-[17px] leading-[1.55]">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-cobalt" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <article className="prose-hexora" dangerouslySetInnerHTML={{ __html: article.html }} />

          {solutionLinks.length > 0 && (
            <section aria-labelledby="solutions-liees" className="flex flex-col gap-5 border-t border-ink pt-8">
              <h2 id="solutions-liees" className="label text-muted">
                Nous construisons ce type d’outil
              </h2>
              <ul className="flex flex-col">
                {solutionLinks.map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link href={`/solutions/${s.slug}`} className="flex items-center justify-between gap-4 py-4 text-lg font-medium tracking-[-0.02em] hover:text-cobalt">
                      {s.name} sur mesure
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {service && (
            <section className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-ink p-8 text-paper md:p-10">
              <Label className="text-cobalt-light">{service.title}</Label>
              <p className="text-[clamp(24px,3vw,32px)] leading-[1.15] font-medium tracking-[-0.03em]">{service.headline}</p>
              <p className="max-w-[560px] text-base leading-[1.6] text-muted-dark">{service.summary}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={`/contact?type=${service.slug}`} arrow>Parler de votre projet</ButtonLink>
                <ButtonLink href={`/services/${service.slug}`} variant="light">Découvrir l’offre</ButtonLink>
              </div>
            </section>
          )}

          {article.sources.length > 0 && (
            <section aria-labelledby="sources" className="border-t border-ink pt-8">
              <h2 id="sources" className="label mb-5 text-muted">Sources et références</h2>
              <ol className="flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-[1.5] text-muted marker:text-muted">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener" className="text-ink underline underline-offset-2 hover:text-cobalt">
                      {s.title}
                    </a>
                    {s.publisher && <span> · {s.publisher}</span>}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <div className="lg:hidden">
            <AskAi path={path} title={article.title} />
          </div>

          {article.tags.length > 0 && (
            <ul aria-label="Thèmes" className="flex flex-wrap gap-2">
              {article.tags.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {article.faq.length > 0 && (
        <div className="border-t border-line bg-surface">
          <Faq items={article.faq} title="Vos questions, nos réponses" />
        </div>
      )}

      {related.length > 0 && (
        <section className="container-x flex flex-col gap-10 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[clamp(28px,3.5vw,44px)] leading-[1.05] font-medium tracking-[-0.04em]">À lire ensuite</h2>
            <TextLink href="/journal">Tous les articles →</TextLink>
          </div>
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <GuideLinks
        title={`Dans la rubrique ${article.category}`}
        articles={neighbours}
        showCategory={false}
        more={{ href: `/journal/categorie/${categorySlug(article.category)}`, label: "Toute la rubrique →" }}
      />

      <CtaBanner />
    </>
  );
}
