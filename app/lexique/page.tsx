import type { Metadata } from "next";
import { GlossaryList } from "@/components/GlossaryList";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { CtaBanner, PageHeader } from "@/components/sections";
import { glossary } from "@/lib/glossary";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lexique du développement d’applications métier",
  description:
    "API, CRM, ERP, MVP, SaaS, SSO, sprint, recette… Les termes du développement d’applications web sur mesure, expliqués aux dirigeants de PME et d’ETI.",
  alternates: { canonical: "/lexique" },
};

export default function LexiquePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Lexique", path: "/lexique" }]),
          {
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            "@id": `${site.url}/lexique#lexique`,
            name: "Lexique du développement d’applications métier",
            url: `${site.url}/lexique`,
            inLanguage: "fr-FR",
            publisher: { "@id": `${site.url}/#organization` },
            hasDefinedTerm: glossary.map((t) => ({
              "@type": "DefinedTerm",
              "@id": `${site.url}/lexique/${t.slug}#terme`,
              name: t.term,
              ...(t.full && { alternateName: t.full }),
              description: t.definition,
              url: `${site.url}/lexique/${t.slug}`,
              inDefinedTermSet: `${site.url}/lexique#lexique`,
            })),
          },
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Lexique" }]}
        title="Le lexique, sans jargon."
        intro={`${glossary.length} termes du développement d’applications métier expliqués simplement, pour décider en connaissance de cause.`}
      />
      <section className="container-x pb-32">
        <GlossaryList terms={glossary} />
      </section>
      <CtaBanner title="Un terme vous échappe encore ?" />
    </>
  );
}
