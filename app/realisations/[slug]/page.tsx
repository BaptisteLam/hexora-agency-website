import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScreenImage } from "@/components/ScreenImage";
import { CtaBanner, PageHeader } from "@/components/sections";
import { TextLink } from "@/components/ui";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { screenByService } from "@/lib/screens";
import { getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCaseStudies().map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return { title: study.title, description: study.summary, alternates: { canonical: `/realisations/${study.slug}` } };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const service = getService(study.service);
  const facts = [
    { label: "Client", value: study.client },
    { label: "Secteur", value: study.sector },
    { label: "Expertise", value: service?.title ?? study.service },
    { label: "Année", value: study.year },
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/realisations", label: "Réalisations" },
          { label: study.title },
        ]}
        title={study.title}
        intro={study.summary}
      />

      <section className="container-x pb-20">
        <div
          className={`overflow-hidden rounded-[var(--radius-card)] border ${
            study.tone === "dark" ? "border-line-dark bg-ink" : "border-line bg-paper"
          }`}
        >
          {/* [À remplacer] par des captures réelles du projet quand elles sont disponibles */}
          <ScreenImage screen={screenByService[study.service] ?? screenByService.erp} priority sizes="(min-width: 1280px) 1232px, 100vw" />
        </div>
      </section>

      <section className="container-x flex flex-wrap gap-x-16 gap-y-12 pb-32">
        <dl className="flex flex-[1_1_240px] flex-col self-start border-t border-ink lg:sticky lg:top-28">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 border-b border-line py-4">
              <dt className="label text-muted">{f.label}</dt>
              <dd className="text-base">{f.value}</dd>
            </div>
          ))}
          {service && (
            <div className="pt-6">
              <TextLink href={`/services/${service.slug}`}>Voir l’expertise {service.shortTitle}</TextLink>
            </div>
          )}
        </dl>
        <article
          className="prose-hexora min-w-0 flex-[2_1_560px] [&>h2:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: study.html }}
        />
      </section>

      <CtaBanner title="Un projet similaire ?" />
    </>
  );
}
