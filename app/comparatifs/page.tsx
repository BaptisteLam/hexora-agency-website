import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { CtaBanner, PageHeader } from "@/components/sections";
import { comparisons } from "@/lib/comparisons";

export const metadata: Metadata = {
  title: "Comparatifs",
  description:
    "Odoo, Dynamics 365, Salesforce, HubSpot, Pipedrive, SharePoint, Power Apps, Access, Excel, Airtable ou no-code face au sur mesure : des comparatifs honnêtes pour choisir.",
  alternates: { canonical: "/comparatifs" },
};

export default function ComparatifsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Comparatifs", path: "/comparatifs" }])} />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Comparatifs" }]}
        title="Sur mesure ou solution du marché ?"
        intro="Le sur mesure n’est pas toujours la bonne réponse. Ces comparatifs vous aident à trancher, y compris quand la réponse est « gardez votre outil »."
      />
      <section className="container-x pb-32">
        <ul className="grid border-t border-ink md:grid-cols-2">
          {comparisons.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 2) * 80} className="border-b border-line">
              <Link href={`/comparatifs/${c.slug}`} className="group flex h-full flex-col gap-4 py-8 pr-8">
                <span className="label text-cobalt">{c.market} vs sur mesure</span>
                <span className="text-[26px] leading-tight font-medium tracking-[-0.03em] group-hover:text-cobalt">{c.title}</span>
                <span className="max-w-[520px] text-base leading-[1.55] text-muted">{c.intro}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      <CtaBanner />
    </>
  );
}
