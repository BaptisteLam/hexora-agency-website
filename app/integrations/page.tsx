import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, breadcrumbLd, itemListLd } from "@/components/JsonLd";
import { IntegrationHub } from "@/components/IntegrationHub";
import { CtaBanner, PageHeader } from "@/components/sections";
import { Label } from "@/components/ui";
import { integrations, type Integration } from "@/lib/integrations";

export const metadata: Metadata = {
  title: "Intégrations",
  description:
    "Connectez ERP, CRM, comptabilité et e-commerce : intégrations sur mesure avec HubSpot, Salesforce, Sage, Odoo, SAP Business One, Pennylane, Shopify…",
  alternates: { canonical: "/integrations" },
};

const categories: Integration["category"][] = ["CRM", "ERP", "Comptabilité", "E-commerce", "Paiement", "Signature", "Collaboratif"];

export default function IntegrationsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Intégrations", path: "/integrations" }]),
          itemListLd("Intégrations réalisées par Hexora", integrations.map((i) => ({ name: `Intégration ${i.name}`, path: `/integrations/${i.slug}` }))),
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Intégrations" }]}
        title="Vos outils se parlent enfin."
        intro="Nous connectons vos outils existants entre eux et à vos applications sur mesure : fini les ressaisies et les exports manuels."
      />
      <IntegrationHub nodes={integrations.filter((i) => i.hub !== false).map(({ slug, name, category, flows }) => ({ slug, name, category, flows }))} />
      <section className="container-x flex flex-col gap-16 py-28">
        {categories.map((cat) => {
          const items = integrations.filter((i) => i.category === cat);
          if (items.length === 0) return null;
          return (
            <div key={cat} className="flex flex-wrap gap-x-16 gap-y-6 border-t border-ink pt-8">
              <Label className="w-48 shrink-0 text-cobalt">{cat}</Label>
              <ul className="grid min-w-0 flex-[1_1_480px] gap-x-6 sm:grid-cols-2">
                {items.map((i) => (
                  <li key={i.slug} className="border-b border-line">
                    <Link href={`/integrations/${i.slug}`} className="group flex flex-col gap-2 py-6">
                      <span className="text-2xl font-medium tracking-[-0.02em] group-hover:text-cobalt">{i.name}</span>
                      <span className="text-sm leading-[1.55] text-muted">{i.about}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        <p className="text-sm text-muted">
          Votre outil n’est pas listé ? Nous intégrons tout outil disposant d’une API, de webhooks ou d’échanges de
          fichiers.{" "}
          <Link href="/contact?type=integrations-api" className="text-cobalt underline underline-offset-2">
            Parlons-en
          </Link>
          . Les noms cités sont des marques de leurs propriétaires respectifs.
        </p>
      </section>
      <CtaBanner />
    </>
  );
}
