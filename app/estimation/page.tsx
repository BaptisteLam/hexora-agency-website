import type { Metadata } from "next";
import { Estimator } from "@/components/Estimator";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/sections";

export const metadata: Metadata = {
  title: "Diagnostic de projet en 2 minutes",
  description:
    "Application web, SaaS, CRM ou ERP sur mesure : évaluez la complexité, la durée et la meilleure approche pour votre projet en 2 minutes.",
  alternates: { canonical: "/estimation" },
};

export default function EstimationPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Diagnostic", path: "/estimation" }])} />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Diagnostic" }]}
        title="Par où commencer votre projet ?"
        intro="Six questions, deux minutes : évaluez la complexité de votre projet, sa durée indicative et l’approche la plus sûre pour le mener."
      />
      <section className="container-x pb-32">
        <Estimator />
      </section>
    </>
  );
}
