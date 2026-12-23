import type { Metadata } from "next";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Coulisses } from "@/components/Coulisses";
import { Gallery } from "@/components/Gallery";
import { CaseStudyCard, CtaBanner, PageHeader } from "@/components/sections";
import { getCaseStudies, isDraftStudy } from "@/lib/content";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Applications métier, SaaS, intranets, CRM et ERP conçus et développés par Hexora.",
  alternates: { canonical: "/realisations" },
};

export default function RealisationsPage() {
  const studies = getCaseStudies();
  const hasStudies = studies.length > 0 && !studies.every(isDraftStudy);

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Réalisations" }]}
        title={hasStudies ? "Des produits en production." : "Ce que nous construisons, en images."}
        intro={
          hasStudies
            ? "Une sélection de projets menés avec nos clients, du cadrage à la mise en service."
            : "Des exemples d’interfaces conçues par Hexora pour des besoins métier courants : suivi commercial, stocks, intranet, SaaS, flux de données et interventions terrain."
        }
      />
      <section className="container-x pb-32">
        {hasStudies ? (
          <div className="flex flex-wrap gap-x-6 gap-y-16">
            {studies.map((s) => (
              <CaseStudyCard key={s.slug} study={s} />
            ))}
          </div>
        ) : (
          <Gallery />
        )}
      </section>
      <BeforeAfter />
      <Coulisses />
      <CtaBanner />
    </>
  );
}
