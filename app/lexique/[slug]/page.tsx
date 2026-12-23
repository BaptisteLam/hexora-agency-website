import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { GuideLinks } from "@/components/journal/GuideLinks";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/JsonLd";
import { CtaBanner, PageHeader } from "@/components/sections";
import { Label, TextLink } from "@/components/ui";
import { getArticlesBySlugs, metaDescription } from "@/lib/content";
import { glossary, getTerm } from "@/lib/glossary";
import { glossaryDetails } from "@/lib/glossary-details";
import { site } from "@/lib/site";
import { getSolution } from "@/lib/solutions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return glossary.map((t) => ({ slug: t.slug }));
}

export const dynamicParams = false;

/** Titre de page : « ERP : définition (Enterprise Resource Planning) », raccourci s'il est trop long */
function pageTitle(term: string, full?: string) {
  const long = `${term} : définition${full ? ` (${full})` : ""}`;
  return long.length <= 55 ? long : `${term} : définition`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) return {};
  return {
    title: pageTitle(term.term, term.full),
    description: metaDescription(`${term.definition} ${term.context}`),
    alternates: { canonical: `/lexique/${term.slug}` },
  };
}

export default async function TermPage({ params }: Props) {
  const { slug } = await params;
  const term = getTerm(slug);
  const detail = term && glossaryDetails[term.slug];
  if (!term || !detail) notFound();

  const path = `/lexique/${term.slug}`;
  const related = detail.related.map(getTerm).filter((t) => t !== undefined);
  const solutions = (detail.solutions ?? []).map(getSolution).filter((s) => s !== undefined);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            "@id": `${site.url}${path}#terme`,
            name: term.term,
            ...(term.full && { alternateName: term.full }),
            description: term.definition,
            url: `${site.url}${path}`,
            inDefinedTermSet: `${site.url}/lexique#lexique`,
          },
          breadcrumbLd([
            { name: "Lexique", path: "/lexique" },
            { name: term.term, path },
          ]),
          faqLd(detail.faq),
        ]}
      />
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/lexique", label: "Lexique" },
          { label: term.term },
        ]}
        title={term.term}
        intro={term.definition}
      >
        {term.full && <p className="font-mono text-sm text-muted">{term.full}</p>}
      </PageHeader>

      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-wrap gap-x-16 gap-y-10 py-24">
          <div className="flex flex-[1_1_280px] flex-col gap-6">
            <Label className="text-cobalt">En entreprise</Label>
            <h2 className="text-[clamp(28px,3.5vw,40px)] leading-[1.05] font-medium tracking-[-0.04em]">
              Ce qu’il faut retenir.
            </h2>
          </div>
          <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-6 text-lg leading-[1.65]">
            {detail.details.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <p className="text-muted">{term.context}</p>
            {term.link && (
              <TextLink href={term.link.href} className="w-fit">
                {term.link.label} →
              </TextLink>
            )}
          </div>
        </div>
      </section>

      <section className="container-x flex flex-wrap gap-x-16 gap-y-10 py-24">
        <div className="flex flex-[1_1_280px] flex-col gap-6">
          <Label className="text-cobalt">Exemples</Label>
          <h2 className="text-[clamp(28px,3.5vw,40px)] leading-[1.05] font-medium tracking-[-0.04em]">Concrètement.</h2>
        </div>
        <ul className="flex min-w-0 flex-[2_1_480px] flex-col border-t border-ink">
          {detail.examples.map((e, i) => (
            <li key={e} className="flex gap-6 border-b border-line py-5">
              <span className="font-mono text-xs text-muted pt-1.5">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lg leading-[1.5]">{e}</span>
            </li>
          ))}
        </ul>
      </section>

      {solutions.length > 0 && (
        <section className="bg-ink text-paper">
          <div className="container-x flex flex-col gap-10 py-20">
            <Label className="text-cobalt-light">Ce que nous construisons</Label>
            <ul className="grid gap-x-6 border-t border-line-dark md:grid-cols-3">
              {solutions.map((s) => (
                <li key={s.slug} className="border-b border-line-dark">
                  <Link href={`/solutions/${s.slug}`} className="flex flex-col gap-2 py-6 hover:text-cobalt-light">
                    <span className="text-xl font-medium tracking-[-0.02em]">{s.name}</span>
                    <span className="text-[15px] leading-[1.5] text-muted-dark">{s.headline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq items={detail.faq} title={`Questions sur ${term.term.length > 24 ? "ce terme" : `le terme « ${term.term} »`}`} />

      <GuideLinks title="Pour approfondir" articles={getArticlesBySlugs(detail.guides)} more={{ href: "/journal", label: "Tout le journal →" }} />

      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="container-x flex flex-col gap-8 py-20">
            <Label className="text-muted">Termes voisins</Label>
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {related.map((t) => (
                <li key={t.slug}>
                  <Link href={`/lexique/${t.slug}`} className="text-2xl font-medium tracking-[-0.03em] hover:text-cobalt">
                    {t.term}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/lexique" className="text-2xl font-medium tracking-[-0.03em] text-muted hover:text-cobalt">
                  Tout le lexique
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

      <CtaBanner title="Un projet ? Parlons-en sans jargon." />
    </>
  );
}
