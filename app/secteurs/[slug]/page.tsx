import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { GuideLinks } from "@/components/journal/GuideLinks";
import { ScreenImage } from "@/components/ScreenImage";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { CtaBanner, PageHeader } from "@/components/sections";
import { SectorDay } from "@/components/SectorDay";
import { SectorKpis, SectorStory } from "@/components/SectorDeepDive";
import { ButtonLink, Label, SectionHeading, Tag } from "@/components/ui";
import { getArticlesBySlugs, metaDescription } from "@/lib/content";
import { getIntegration } from "@/lib/integrations";
import { screenByService } from "@/lib/screens";
import { sectorDetails } from "@/lib/sector-details";
import { getSector, sectors } from "@/lib/sectors";
import { getService } from "@/lib/services";
import { getSolutionsBySector } from "@/lib/solutions";
import { SolutionLinks } from "@/components/SolutionLinks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) return {};
  return {
    title: `Applications sur mesure pour ${sector.forThe}`,
    description: metaDescription(sector.intro),
    alternates: { canonical: `/secteurs/${sector.slug}` },
  };
}

export default async function SectorPage({ params }: Props) {
  const { slug } = await params;
  const sector = getSector(slug);
  if (!sector) notFound();

  const path = `/secteurs/${sector.slug}`;
  const tools = sector.integrations.map(getIntegration).filter((i) => i !== undefined);
  const others = sectors.filter((s) => s.slug !== sector.slug);
  const detail = sectorDetails[sector.slug];

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: `Applications web sur mesure pour ${sector.forThe}`, description: sector.intro, path }),
          breadcrumbLd([
            { name: "Secteurs", path: "/secteurs" },
            { name: sector.name, path },
          ]),
          faqLd(sector.faq),
        ]}
      />
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/secteurs", label: "Secteurs" },
          { label: sector.name },
        ]}
        title={sector.headline}
        intro={sector.intro}
        visual={<ScreenImage screen={screenByService[sector.solutions[0]?.service ?? ""] ?? screenByService.erp} priority sizes="(min-width: 1024px) 480px, 100vw" />}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" size="lg" arrow>
            Parler de votre projet
          </ButtonLink>
          <ButtonLink href="/estimation" variant="outline" size="lg">
            Évaluer mon projet
          </ButtonLink>
        </div>
      </PageHeader>

      {/* Enjeux */}
      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-col gap-16 py-28">
          <SectionHeading label={`01 — Enjeux ${sector.name}`} title="Ce qui freine vos équipes aujourd’hui." />
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {sector.challenges.map((c, i) => (
              <div key={c.title} className="flex flex-col gap-3 border-t border-ink pt-6">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[26px] font-medium tracking-[-0.03em]">{c.title}</h3>
                <p className="max-w-[520px] text-base leading-[1.55] text-muted">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {detail && <SectorDay day={detail.day} name={sector.name} />}

      {detail && <SectorStory detail={detail} forThe={sector.forThe} />}

      {/* Solutions */}
      <section className="container-x flex flex-col gap-16 py-28">
        <SectionHeading label="02 — Ce que nous construisons" title={`Nos réponses pour ${sector.forThe}.`} />
        <ul className="border-t border-ink">
          {sector.solutions.map((sol) => {
            const service = getService(sol.service);
            return (
              <li key={sol.title} className="flex flex-wrap items-baseline gap-x-16 gap-y-3 border-b border-line py-8">
                <h3 className="flex-[1_1_280px] text-2xl font-medium tracking-[-0.02em]">{sol.title}</h3>
                <p className="min-w-0 flex-[2_1_360px] text-base leading-[1.55] text-muted">{sol.text}</p>
                {service && (
                  <Link href={`/services/${service.slug}`} className="label text-cobalt hover:text-cobalt-ink">
                    {service.shortTitle}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Outils */}
      <section className="bg-ink text-paper">
        <div className="container-x flex flex-wrap gap-x-16 gap-y-10 py-24">
          <div className="flex flex-[1_1_320px] flex-col gap-6">
            <Label className="text-cobalt-light">03 — Votre écosystème</Label>
            <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-medium tracking-[-0.04em]">
              Connecté aux outils que vous utilisez déjà.
            </h2>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-8">
            <div className="flex flex-wrap gap-2 text-ink">
              {sector.tools.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            {tools.length > 0 && (
              <ul className="flex flex-col border-t border-line-dark">
                {tools.map((t) => (
                  <li key={t.slug} className="border-b border-line-dark">
                    <Link href={`/integrations/${t.slug}`} className="flex items-center justify-between gap-4 py-4 hover:text-cobalt-light">
                      <span className="text-lg">Intégration {t.name}</span>
                      <span className="label text-muted-dark">{t.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {detail && <SectorKpis detail={detail} />}

      <SolutionLinks
        title={`Applications métier pour ${sector.forThe}`}
        items={getSolutionsBySector(sector.slug).slice(0, 12).map((s) => ({
          slug: s.slug,
          name: s.name,
          text: s.sectors.find((x) => x.sector === sector.slug)?.text ?? s.headline,
        }))}
      />

      <Faq items={sector.faq} title={`Vos questions — ${sector.name}`} />

      <GuideLinks
        title={`Nos guides pour ${sector.forThe}`}
        articles={getArticlesBySlugs(sector.guides)}
        more={{ href: "/journal/categorie/secteurs", label: "Tous les guides sectoriels →" }}
      />

      <section className="border-t border-line">
        <div className="container-x flex flex-col gap-8 py-20">
          <Label className="text-muted">Autres secteurs</Label>
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/secteurs/${s.slug}`} className="text-2xl font-medium tracking-[-0.03em] hover:text-cobalt">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner title={`Un projet dans ${sector.forThe} ?`} />
    </>
  );
}
