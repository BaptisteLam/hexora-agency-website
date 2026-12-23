import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { ArticleGrid, CategoryNav, FeaturedArticle } from "@/components/journal/JournalIndex";
import { CtaBanner, PageHeader } from "@/components/sections";
import { getArticles, getCategories } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Journal : guides pour réussir vos projets web métier",
  description:
    "Guides, méthodes et retours d’expérience pour les dirigeants de PME et d’ETI : applications web métier, CRM, ERP, intranet, intégrations, IA, sécurité et conformité.",
  alternates: { canonical: "/journal", types: { "application/rss+xml": "/journal/rss.xml" } },
};

export default function JournalPage() {
  const articles = getArticles();
  const categories = getCategories();
  const [featured, ...rest] = articles;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Journal", path: "/journal" }]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Journal Hexora",
            url: `${site.url}/journal`,
            inLanguage: "fr-FR",
            publisher: { "@id": `${site.url}/#organization` },
            blogPost: articles.slice(0, 20).map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              url: `${site.url}/journal/${a.slug}`,
              datePublished: a.date,
            })),
          },
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Journal" }]}
        title="Journal"
        intro="Retours d’expérience, méthodes et choix techniques : ce que nous apprenons en construisant des applications web métier."
      >
        <p className="label text-muted">
          {articles.length} articles · {categories.length} rubriques
        </p>
      </PageHeader>

      <section className="container-x flex flex-col gap-16 pb-32">
        <CategoryNav categories={categories} />
        {featured ? (
          <>
            <div className="border-t border-ink pt-12">
              <FeaturedArticle article={featured} />
            </div>
            {rest.length > 0 && (
              <div className="border-t border-line pt-12">
                <ArticleGrid articles={rest} />
              </div>
            )}
          </>
        ) : (
          <p className="border-t border-ink pt-6 text-lg text-muted">Les premiers articles arrivent bientôt.</p>
        )}
      </section>
      <CtaBanner tone="dark" />
    </>
  );
}
