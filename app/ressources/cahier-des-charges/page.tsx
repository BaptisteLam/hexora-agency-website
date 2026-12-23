import type { Metadata } from "next";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { ResourceGate } from "@/components/ResourceGate";
import { CtaBanner, PageHeader } from "@/components/sections";
import { Label } from "@/components/ui";
import { site } from "@/lib/site";
import { specTemplate } from "@/lib/spec-template";

export const metadata: Metadata = {
  title: "Modèle de cahier des charges gratuit",
  description:
    "Modèle de cahier des charges pour un projet d’application web, de CRM, d’ERP ou d’intranet : les 24 questions à se poser avant de lancer un projet web.",
  alternates: { canonical: "/ressources/cahier-des-charges" },
};

const total = specTemplate.reduce((n, s) => n + s.questions.length, 0);

export default function CahierDesChargesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Modèle de cahier des charges", path: "/ressources/cahier-des-charges" }]),
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "Rédiger le cahier des charges d’un projet web sur mesure",
            url: `${site.url}/ressources/cahier-des-charges`,
            step: specTemplate.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              name: s.title,
              text: `${s.intro} ${s.questions.join(" ")}`,
            })),
          },
        ]}
      />
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Cahier des charges" }]}
        title="Le modèle de cahier des charges, en 24 questions."
        intro="Pas besoin d’un document de 50 pages pour lancer un projet. Répondez à ces questions, simplement : c’est tout ce qu’il nous faut pour vous proposer un périmètre et un budget."
      />

      <section className="container-x flex flex-wrap items-start gap-x-16 gap-y-12 pb-28">
        <ol className="min-w-0 flex-[3_1_560px] border-t border-ink">
          {specTemplate.map((s, i) => (
            <Reveal as="li" key={s.title} className="flex flex-wrap gap-x-10 gap-y-4 border-b border-line py-10">
              <div className="flex flex-[1_1_200px] flex-col gap-3">
                <span className="font-mono text-xs text-cobalt">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="text-[26px] font-medium tracking-[-0.03em]">{s.title}</h2>
                <p className="text-sm leading-[1.55] text-muted">{s.intro}</p>
              </div>
              <ul className="flex min-w-0 flex-[2_1_320px] flex-col gap-3">
                {s.questions.map((q) => (
                  <li key={q} className="flex gap-4 text-base leading-[1.55]">
                    <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-ink" />
                    {q}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <aside className="flex w-full flex-[2_1_320px] flex-col gap-6 rounded-[var(--radius-card)] bg-ink p-8 text-paper lg:sticky lg:top-24 print:hidden">
          <Label className="text-cobalt-light">Version à remplir</Label>
          <p className="text-sm leading-[1.55] text-muted-dark">
            Recevez le modèle au format texte ({total} questions avec espaces de réponse), à compléter puis à nous
            renvoyer pour un retour gratuit.
          </p>
          <ResourceGate resource="cahier-des-charges" label="Où l’envoyer ?" />
        </aside>
      </section>

      <CtaBanner title="Votre cahier des charges est prêt ? Parlons-en." />
    </>
  );
}
