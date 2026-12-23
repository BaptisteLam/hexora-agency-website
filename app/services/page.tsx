import type { Metadata } from "next";
import Link from "next/link";
import { CadrageExpress } from "@/components/CadrageExpress";
import { JsonLd, breadcrumbLd, itemListLd } from "@/components/JsonLd";
import { Included } from "@/components/Included";
import { CtaBanner, PageHeader } from "@/components/sections";
import { Label, Tag, TextLink } from "@/components/ui";
import { integrations } from "@/lib/integrations";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services : applications web, SaaS, intranet, CRM et ERP",
  description:
    "Applications web, produits SaaS, intranets, CRM, ERP et intégrations : Hexora prend en charge toute la chaîne, du cadrage à la maintenance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Services", path: "/services" }]),
          itemListLd("Services Hexora", services.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))),
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Services" }]}
        title="Du premier écran à la mise en production."
        intro="Nous prenons en charge toute la chaîne : stratégie produit, design, développement, hébergement et maintenance."
      />

      <section className="container-x pb-32">
        <ul>
          {services.map((s, i) => (
            <li
              key={s.slug}
              className={`flex flex-wrap gap-x-16 gap-y-8 py-12 ${i === 0 ? "border-t border-ink" : "border-t border-line"} ${
                i === services.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <div className="flex flex-[1_1_240px] flex-col gap-4">
                <span className="font-mono text-xs text-cobalt">{s.number}</span>
                <h2 className="text-4xl font-medium tracking-[-0.035em]">{s.title}</h2>
              </div>
              <div className="flex min-w-0 flex-[2_1_420px] flex-col gap-6">
                <p className="text-lg leading-[1.55] text-muted">{s.description}</p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
              <TextLink href={`/services/${s.slug}`} className="self-start text-[15px]">
                En savoir plus<span className="sr-only"> sur {s.title}</span>
              </TextLink>
            </li>
          ))}
        </ul>
      </section>

      <CadrageExpress />

      <Included />

      <section className="container-x grid gap-16 py-28 md:grid-cols-2">
        {[
          { title: "Par secteur", all: "/secteurs", items: sectors.map((s) => ({ href: `/secteurs/${s.slug}`, label: s.name })) },
          {
            title: "Intégrations",
            all: "/integrations",
            items: integrations.map((i) => ({ href: `/integrations/${i.slug}`, label: i.name })),
          },
        ].map((block) => (
          <div key={block.title} className="flex flex-col gap-6 border-t border-ink pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <Label className="text-cobalt">{block.title}</Label>
              <TextLink href={block.all} className="text-sm">
                Tout voir
              </TextLink>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {block.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="text-lg tracking-[-0.01em] hover:text-cobalt">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <CtaBanner title="Décrivez-nous votre besoin." tone="dark" />
    </>
  );
}
