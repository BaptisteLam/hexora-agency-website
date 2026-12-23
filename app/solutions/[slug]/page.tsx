import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { GuideLinks } from "@/components/journal/GuideLinks";
import { ScreenImage } from "@/components/ScreenImage";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { CtaBanner, PageHeader } from "@/components/sections";
import { ButtonLink, Label, SectionHeading, Tag } from "@/components/ui";
import { getArticlesBySlugs, metaDescription } from "@/lib/content";
import { getIntegration } from "@/lib/integrations";
import { screens } from "@/lib/screens";
import { getSector } from "@/lib/sectors";
import { getService } from "@/lib/services";
import { getSolution, solutions } from "@/lib/solutions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: `${solution.name} sur mesure`,
    description: metaDescription(solution.intro),
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const path = `/solutions/${solution.slug}`;
  const service = getService(solution.service);
  const tools = solution.integrations.map(getIntegration).filter((i) => i !== undefined);
  const bySector = solution.sectors
    .map((x) => ({ sector: getSector(x.sector), text: x.text }))
    .filter((x): x is { sector: NonNullable<typeof x.sector>; text: string } => x.sector !== undefined);
  const related = solution.related.map(getSolution).filter((s) => s !== undefined);

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: `${solution.name} sur mesure`, description: solution.intro, path }),
          breadcrumbLd([
            { name: "Solutions", path: "/solutions" },
            { name: solution.short, path },
          ]),
          faqLd(solution.faq),
        ]}
      />
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/solutions", label: "Solutions" },
          { label: solution.short },
        ]}
        title={solution.headline}
        intro={solution.intro}
        visual={<ScreenImage screen={screens[solution.screen]} priority sizes="(min-width: 1024px) 480px, 100vw" />}
      >
        <div className="flex flex-col gap-6">
          <p className="label text-cobalt">{solution.name} sur mesure</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`/contact?type=${solution.service}`} size="lg" arrow>
              Parler de votre projet
            </ButtonLink>
            <ButtonLink href="/estimation" variant="outline" size="lg">
              Évaluer mon projet
            </ButtonLink>
          </div>
        </div>
      </PageHeader>

      {/* Symptômes */}
      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-wrap gap-x-16 gap-y-10 py-28">
          <div className="flex flex-[1_1_320px] flex-col gap-6">
            <Label className="text-cobalt">01 — Le point de départ</Label>
            <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-medium tracking-[-0.04em]">
              Vous en êtes probablement là.
            </h2>
          </div>
          <ul className="flex min-w-0 flex-[1_1_480px] flex-col border-t border-ink">
            {solution.signs.map((s, i) => (
              <li key={s} className="flex gap-6 border-b border-line py-5">
                <span className="font-mono text-xs text-muted pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-[1.5]">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="container-x flex flex-col gap-16 py-28">
        <SectionHeading label="02 — Ce que fait l’application" title="Ce que l’outil doit savoir faire." />
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {solution.features.map((f, i) => (
            <div key={f.title} className="flex flex-col gap-3 border-t border-ink pt-6">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[24px] font-medium tracking-[-0.03em]">{f.title}</h3>
              <p className="text-base leading-[1.55] text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Données et premier lot */}
      <section className="bg-ink text-paper">
        <div className="container-x grid gap-x-16 gap-y-16 py-24 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <Label className="text-cobalt-light">03 — Les données au cœur de l’outil</Label>
            <p className="max-w-[520px] text-lg leading-[1.55] text-paper/80">
              Une application métier vaut ce que vaut son modèle de données. Voici ce que nous structurons, puis relions à vos outils existants.
            </p>
            <div className="flex flex-wrap gap-2 text-ink">
              {solution.data.map((d) => (
                <Tag key={d}>{d}</Tag>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <Label className="text-cobalt-light">04 — Un premier lot utile</Label>
            <p className="max-w-[520px] text-lg leading-[1.55] text-paper/80">
              Nous mettons en production un premier périmètre réduit, utilisé par de vrais utilisateurs, avant d’élargir.
            </p>
            <ol className="flex flex-col border-t border-line-dark">
              {solution.firstRelease.map((r, i) => (
                <li key={r} className="flex gap-6 border-b border-line-dark py-4">
                  <span className="font-mono text-xs text-cobalt-light pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg">{r}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Par secteur */}
      {bySector.length > 0 && (
        <section className="container-x flex flex-col gap-16 py-28">
          <SectionHeading label="05 — Selon votre secteur" title="Ce qui change d’un métier à l’autre." />
          <ul className="border-t border-ink">
            {bySector.map(({ sector, text }) => (
              <li key={sector.slug} className="flex flex-wrap items-baseline gap-x-16 gap-y-3 border-b border-line py-8">
                <Link href={`/secteurs/${sector.slug}`} className="flex-[1_1_240px] text-2xl font-medium tracking-[-0.02em] hover:text-cobalt">
                  {sector.name}
                </Link>
                <p className="min-w-0 flex-[2_1_360px] text-base leading-[1.55] text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Intégrations et service */}
      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-wrap gap-x-16 gap-y-10 py-24">
          <div className="flex flex-[1_1_320px] flex-col gap-6">
            <Label className="text-cobalt">06 — Votre écosystème</Label>
            <h2 className="text-[clamp(28px,3.5vw,40px)] leading-[1.05] font-medium tracking-[-0.04em]">
              Connectée aux outils que vous utilisez déjà.
            </h2>
            {service && (
              <p className="text-base leading-[1.55] text-muted">
                Ce projet relève de notre offre{" "}
                <Link href={`/services/${service.slug}`} className="text-cobalt hover:text-cobalt-ink">
                  {service.title}
                </Link>
                .
              </p>
            )}
          </div>
          {tools.length > 0 && (
            <ul className="flex min-w-0 flex-[1_1_420px] flex-col border-t border-ink">
              {tools.map((t) => (
                <li key={t.slug} className="border-b border-line">
                  <Link href={`/integrations/${t.slug}`} className="flex items-center justify-between gap-4 py-4 hover:text-cobalt">
                    <span className="text-lg">Intégration {t.name}</span>
                    <span className="label text-muted">{t.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Faq items={solution.faq} title="Questions fréquentes sur ce projet" />

      <GuideLinks
        title="Nos guides pour aller plus loin"
        articles={getArticlesBySlugs(solution.guides)}
        more={{ href: "/journal", label: "Tout le journal →" }}
      />

      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="container-x flex flex-col gap-8 py-20">
            <Label className="text-muted">Solutions proches</Label>
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="text-2xl font-medium tracking-[-0.03em] hover:text-cobalt">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBanner title="Un outil comme celui-ci ? Parlons-en." />
    </>
  );
}
