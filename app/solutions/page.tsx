import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbLd, itemListLd } from "@/components/JsonLd";
import { CtaBanner, PageHeader } from "@/components/sections";
import { Label } from "@/components/ui";
import { solutionFamilies, solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Applications métier sur mesure par cas d’usage",
  description:
    "Interventions, stocks, production, qualité, portails clients, contrats, achats : les applications métier que nous concevons et développons sur mesure pour les PME et ETI.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Solutions", path: "/solutions" }]),
          itemListLd(
            "Applications métier développées sur mesure par Hexora",
            solutions.map((s) => ({ name: s.name, path: `/solutions/${s.slug}` })),
          ),
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Solutions" }]}
        title="Une application pour chaque processus qui vous freine."
        intro="Voici les outils métier que nous construisons le plus souvent. Chacun est conçu autour de vos règles, relié à vos outils existants et mis en production par étapes."
      />
      <div className="container-x flex flex-col gap-24 pb-32">
        {solutionFamilies.map((family, fi) => {
          const items = solutions.filter((s) => s.family === family);
          return (
            <section key={family} className="flex flex-col gap-10">
              <div className="flex items-baseline gap-4">
                <Label className="text-cobalt">{String(fi + 1).padStart(2, "0")}</Label>
                <h2 className="text-[clamp(28px,3.5vw,40px)] leading-[1.05] font-medium tracking-[-0.04em]">{family}</h2>
              </div>
              <ul className="grid gap-x-6 border-t border-ink md:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link href={`/solutions/${s.slug}`} className="group flex h-full flex-col gap-3 py-8">
                      <span className="text-[22px] leading-snug font-medium tracking-[-0.02em] group-hover:text-cobalt">{s.name}</span>
                      <span className="text-base leading-[1.55] text-muted">{s.headline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <CtaBanner title="Votre processus n’est pas dans la liste ? Parlons-en." />
    </>
  );
}
