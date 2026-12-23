import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { NeedQuiz } from "@/components/NeedQuiz";
import { JsonLd, breadcrumbLd, faqLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { CtaBanner, PageHeader } from "@/components/sections";
import { ButtonLink, Label } from "@/components/ui";
import { comparisons, getComparison } from "@/lib/comparisons";
import { getIntegration } from "@/lib/integrations";
import { getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  return { title: c.title, description: c.intro, alternates: { canonical: `/comparatifs/${c.slug}` } };
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();

  const path = `/comparatifs/${c.slug}`;
  const service = getService(c.service);
  const integ = c.integration ? getIntegration(c.integration) : undefined;
  const others = comparisons.filter((o) => o.slug !== c.slug);
  const marketLabel = c.market.charAt(0).toUpperCase() + c.market.slice(1);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Comparatifs", path: "/comparatifs" },
            { name: c.title, path },
          ]),
          faqLd(c.faq),
        ]}
      />
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/comparatifs", label: "Comparatifs" },
          { label: `${marketLabel} vs sur mesure` },
        ]}
        title={c.title}
        intro={c.intro}
      />

      {/* Tableau comparatif */}
      <section className="container-x pb-24">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="sr-only">
              Comparaison entre {c.market} et un développement sur mesure
            </caption>
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="label w-1/4 py-4 pr-6 font-normal text-muted">Critère</th>
                <th scope="col" className="label w-[37.5%] py-4 pr-6 font-normal text-muted">{marketLabel}</th>
                <th scope="col" className="label w-[37.5%] py-4 font-normal text-cobalt">Sur mesure</th>
              </tr>
            </thead>
            <tbody>
              {c.criteria.map((row, i) => (
                <Reveal as="tr" key={row.label} delay={i * 50} className="border-b border-line align-top">
                  <th scope="row" className="py-5 pr-6 text-base font-medium">{row.label}</th>
                  <td className="py-5 pr-6 text-base leading-[1.55] text-muted">{row.market}</td>
                  <td className="py-5 text-base leading-[1.55]">{row.custom}</td>
                </Reveal>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quand choisir quoi */}
      <section className="border-t border-line bg-surface">
        <div className="container-x grid gap-12 py-24 md:grid-cols-2">
          {[
            { title: `Choisissez ${c.market} si…`, items: c.whenMarket, accent: false },
            { title: "Choisissez le sur mesure si…", items: c.whenCustom, accent: true },
          ].map((col) => (
            <Reveal key={col.title} className={`flex flex-col gap-6 border-t pt-6 ${col.accent ? "border-cobalt" : "border-ink"}`}>
              <h2 className="text-[28px] font-medium tracking-[-0.03em]">{col.title}</h2>
              <ul className="flex flex-col gap-4">
                {col.items.map((it) => (
                  <li key={it} className="flex gap-4 text-base leading-[1.55]">
                    <span aria-hidden="true" className={`mt-3 h-px w-4 shrink-0 ${col.accent ? "bg-cobalt" : "bg-ink"}`} />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approche mixte */}
      <section className="bg-ink text-paper">
        <div className="container-x flex flex-wrap items-end justify-between gap-x-16 gap-y-10 py-24">
          <div className="flex max-w-[760px] flex-[1_1_480px] flex-col gap-6">
            <Label className="text-cobalt-light">Le meilleur des deux</Label>
            <p className="text-[clamp(24px,3vw,36px)] leading-[1.2] font-medium tracking-[-0.03em]">{c.hybrid}</p>
          </div>
          <div className="flex flex-col gap-3">
            {service && (
              <ButtonLink href={`/services/${service.slug}`} variant="light" size="lg" arrow>
                {service.title}
              </ButtonLink>
            )}
            {integ && (
              <Link href={`/integrations/${integ.slug}`} className="text-center text-sm text-muted-dark underline underline-offset-4 hover:text-paper">
                Intégration {integ.name}
              </Link>
            )}
          </div>
        </div>
      </section>

      <NeedQuiz />

      <Faq items={c.faq} />

      <section className="border-t border-line">
        <div className="container-x flex flex-col gap-8 py-20">
          <Label className="text-muted">Autres comparatifs</Label>
          <ul className="flex flex-col">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-line">
                <Link href={`/comparatifs/${o.slug}`} className="flex py-4 text-xl font-medium tracking-[-0.02em] hover:text-cobalt">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted">Les noms cités sont des marques de leurs propriétaires respectifs.</p>
        </div>
      </section>

      <CtaBanner title="Pas sûr de la bonne option ? Parlons-en." />
    </>
  );
}
