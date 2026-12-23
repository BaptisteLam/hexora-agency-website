import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { FeatureComposer } from "@/components/FeatureComposer";
import { GuideLinks } from "@/components/journal/GuideLinks";
import { ServiceIcon } from "@/components/Icons";
import { ScreenImage } from "@/components/ScreenImage";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { CaseStudyCard, CtaBanner, PageHeader } from "@/components/sections";
import { ServiceEditorial, ServiceSignals, ServiceVersus } from "@/components/ServiceDeepDive";
import { Testimonials } from "@/components/Testimonials";
import { ButtonLink, Label, SectionHeading, Tag } from "@/components/ui";
import { getArticlesByService, getCaseStudies, metaDescription } from "@/lib/content";
import { screenByService } from "@/lib/screens";
import { serviceDetails } from "@/lib/service-details";
import { serviceFaq } from "@/lib/service-faq";
import { getSolutionsByService } from "@/lib/solutions";
import { SolutionLinks } from "@/components/SolutionLinks";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: metaDescription(service.description),
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const studies = getCaseStudies().filter((c) => c.service === service.slug);
  const others = services.filter((s) => s.slug !== service.slug);
  const faq = serviceFaq[service.slug] ?? [];
  const detail = serviceDetails[service.slug];
  const path = `/services/${service.slug}`;
  const guides = getArticlesByService(service.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: service.title, description: service.description, path }),
          breadcrumbLd([
            { name: "Services", path: "/services" },
            { name: service.title, path },
          ]),
          ...(faq.length ? [faqLd(faq)] : []),
        ]}
      />
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/services", label: "Services" },
          { label: service.title },
        ]}
        title={service.headline}
        intro={service.intro}
        visual={<ScreenImage screen={screenByService[service.slug]} priority sizes="(min-width: 1024px) 480px, 100vw" />}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
          <ButtonLink href={`/contact?type=${service.slug}`} size="lg" arrow>
            Parler de votre projet
          </ButtonLink>
          <ButtonLink href="/estimation" variant="outline" size="lg">
            Évaluer mon projet
          </ButtonLink>
          <div className="flex flex-wrap gap-2">
            {service.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </PageHeader>

      {/* Ce que nous livrons */}
      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-col gap-16 py-28">
          <div className="flex items-center gap-4">
            <ServiceIcon name={service.icon} />
            <Label className="text-cobalt">{service.number} — Ce que nous livrons</Label>
          </div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {service.deliverables.map((d, i) => (
              <div key={d.title} className="flex flex-col gap-3 border-t border-ink pt-6">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-[28px] font-medium tracking-[-0.03em]">{d.title}</h2>
                <p className="max-w-[520px] text-base leading-[1.55] text-muted">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {detail && <ServiceEditorial detail={detail} title={service.title} />}

      {detail && <FeatureComposer features={detail.features} service={service.slug} serviceName={service.shortTitle} />}

      {/* Cas d'usage */}
      <section className="container-x flex flex-wrap gap-x-16 gap-y-10 py-28">
        <div className="flex-[1_1_320px]">
          <SectionHeading label="Cas d’usage" title="Typiquement, on nous appelle pour…" />
        </div>
        <ul className="flex min-w-0 flex-[1_1_420px] flex-col self-end">
          {service.useCases.map((u) => (
            <li key={u} className="flex items-center gap-4 border-b border-line py-5 text-xl tracking-[-0.02em] first:border-t first:border-t-ink">
              <span aria-hidden="true" className="h-px w-4 bg-ink" />
              {u}
            </li>
          ))}
        </ul>
      </section>

      {studies.length > 0 && (
        <section className="container-x flex flex-col gap-12 pb-28">
          <Label className="text-muted">Réalisations associées</Label>
          <div className="flex flex-wrap gap-6">
            {studies.map((s) => (
              <CaseStudyCard key={s.slug} study={s} />
            ))}
          </div>
        </section>
      )}

      {detail && <ServiceSignals detail={detail} />}

      {detail && <ServiceVersus detail={detail} />}

      <Testimonials service={service.slug} />

      <Faq items={faq} />

      <SolutionLinks
        title="Ce que nous construisons le plus souvent"
        items={getSolutionsByService(service.slug).map((s) => ({ slug: s.slug, name: s.name, text: s.headline }))}
      />

      <GuideLinks title="Nos guides sur le sujet" articles={guides} more={{ href: "/journal", label: "Tout le journal →" }} />

      {/* Autres services */}
      <section className="border-t border-line">
        <div className="container-x flex flex-col gap-8 py-20">
          <Label className="text-muted">Autres expertises</Label>
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-2xl font-medium tracking-[-0.03em] hover:text-cobalt">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
