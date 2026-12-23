import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { ArticleGrid, CategoryNav } from "@/components/journal/JournalIndex";
import { CtaBanner, PageHeader } from "@/components/sections";
import { getArticles, getCategories, categorySlug } from "@/lib/content";
import { categoryIntro } from "@/lib/journal";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategories().find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.name} : articles et guides`,
    description: categoryIntro[cat.slug] ?? `Tous les articles du journal Hexora sur le thème ${cat.name}.`,
    alternates: { canonical: `/journal/categorie/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const categories = getCategories();
  const cat = categories.find((c) => c.slug === category);
  if (!cat) notFound();
  const articles = getArticles().filter((a) => categorySlug(a.category) === cat.slug);
  const path = `/journal/categorie/${cat.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Journal", path: "/journal" },
          { name: cat.name, path },
        ])}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { href: "/journal", label: "Journal" }, { label: cat.name }]}
        title={cat.name}
        intro={categoryIntro[cat.slug]}
      >
        <p className="label text-muted">{articles.length} articles</p>
      </PageHeader>
      <section className="container-x flex flex-col gap-16 pb-32">
        <CategoryNav categories={categories} current={cat.slug} />
        <div className="border-t border-ink pt-12">
          <ArticleGrid articles={articles} />
        </div>
      </section>
      <CtaBanner tone="dark" />
    </>
  );
}
