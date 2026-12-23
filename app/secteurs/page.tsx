import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbLd, itemListLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { CtaBanner, PageHeader } from "@/components/sections";
import { sectorDetails } from "@/lib/sector-details";
import { sectors } from "@/lib/sectors";

export const metadata: Metadata = {
  title: "Applications métier sur mesure par secteur d’activité",
  description: "Applications métier, CRM, ERP et intranets sur mesure pour l’industrie, le BTP, la logistique, la distribution et les services.",
  alternates: { canonical: "/secteurs" },
};

export default function SecteursPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Secteurs", path: "/secteurs" }]),
          itemListLd("Secteurs accompagnés par Hexora", sectors.map((s) => ({ name: s.name, path: `/secteurs/${s.slug}` }))),
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Secteurs" }]}
        title="Des applications qui parlent votre métier."
        intro="Chaque secteur a ses contraintes, ses outils et son vocabulaire. Voici comment nous les traduisons en applications web."
      />
      <section className="container-x pb-32">
        <ul className="grid gap-4 md:grid-cols-2">
          {sectors.map((s, i) => {
            const detail = sectorDetails[s.slug];
            return (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 90}>
                <Link
                  href={`/secteurs/${s.slug}`}
                  className="group relative flex h-[340px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-ink text-paper md:h-[400px]"
                >
                  {detail && (
                    <Photo
                      name={detail.photo}
                      sizes="(min-width: 768px) 620px, 100vw"
                      className="absolute inset-0 h-full w-full object-cover opacity-60 transition-[scale,opacity] duration-700 group-hover:scale-[1.05] group-hover:opacity-45"
                    />
                  )}
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <span className="relative flex flex-col gap-3 p-6 md:p-8">
                    <span className="font-mono text-xs text-cobalt-light">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[30px] font-medium tracking-[-0.03em]">{s.name}</span>
                    <span className="max-w-[460px] text-base leading-[1.55] text-paper/80">{s.headline}</span>
                    <span className="flex flex-wrap gap-2 pt-1">
                      {s.solutions.slice(0, 3).map((sol) => (
                        <span key={sol.title} className="rounded-full border border-white/20 px-3 py-1 text-xs text-paper/85 backdrop-blur-sm">
                          {sol.title}
                        </span>
                      ))}
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-muted">Photos d’illustration.</p>
      </section>
      <CtaBanner />
    </>
  );
}
