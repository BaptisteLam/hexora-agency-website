import type { Metadata } from "next";
import { CtaBanner, PageHeader } from "@/components/sections";
import { Label, RuleBlock, SectionHeading, Tag } from "@/components/ui";
import { MethodDetails } from "@/components/MethodDetails";
import { SprintBoard } from "@/components/SprintBoard";
import { stepDeliverables } from "@/lib/method-details";
import { processSteps } from "@/lib/process";

export const metadata: Metadata = {
  title: "Notre méthode, du cadrage à la mise en production",
  description: "Cadrage, design, développement, déploiement : la méthode Hexora pour livrer des projets web sans surprise.",
  alternates: { canonical: "/methode" },
};

// [À ajuster] stack réellement utilisée par l'équipe
const stack = ["TypeScript", "React / Next.js", "Node.js", "PostgreSQL", "API REST & GraphQL", "Docker", "CI/CD", "Cloud européen"];

export default function MethodePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Méthode" }]}
        title="Quatre étapes, zéro surprise."
        intro="Une méthode éprouvée pour avancer vite sans perdre le contrôle : vous voyez le produit grandir à chaque sprint."
      />

      <section className="container-x pb-28">
        <ol className="border-t border-ink">
          {processSteps.map((step) => (
            <li key={step.number} className="flex flex-wrap gap-x-16 gap-y-6 border-b border-line py-12">
              <div className="flex flex-[1_1_280px] flex-col gap-4">
                <span className="font-mono text-xs text-cobalt">{step.number}</span>
                <h2 className="text-4xl font-medium tracking-[-0.035em]">{step.title}</h2>
              </div>
              <div className="flex min-w-0 flex-[2_1_420px] flex-col gap-6">
                <p className="text-lg leading-[1.55] text-muted">{step.summary}</p>
                <ul className="flex flex-col gap-3">
                  {step.details.map((d) => (
                    <li key={d} className="flex items-center gap-4 text-base">
                      <span aria-hidden="true" className="h-px w-4 shrink-0 bg-ink" />
                      {d}
                    </li>
                  ))}
                </ul>
                {stepDeliverables[step.number] && (
                  <div className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-surface p-5">
                    <span className="label text-cobalt">Ce que vous recevez</span>
                    <ul className="flex flex-wrap gap-2">
                      {stepDeliverables[step.number].map((d) => (
                        <li key={d} className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <SprintBoard />

      <MethodDetails />

      <section className="bg-ink text-paper">
        <div className="container-x flex flex-col gap-16 py-28">
          <SectionHeading dark label="Stack & sécurité" title="Des technologies éprouvées, choisies pour durer." />
          <div className="grid gap-8 md:grid-cols-3">
            <RuleBlock dark marker="A" title="Sécurité dès la conception">
              Authentification robuste, gestion fine des droits, chiffrement des données et dépendances surveillées.
            </RuleBlock>
            <RuleBlock dark marker="B" title="Conformité RGPD">
              Minimisation des données, hébergement en Europe et registre des traitements documenté.
            </RuleBlock>
            <RuleBlock dark marker="C" title="Réversibilité">
              Code, documentation et accès vous appartiennent : vous pouvez reprendre la main à tout moment.
            </RuleBlock>
          </div>
          <div className="flex flex-col gap-4">
            <Label className="text-muted-dark">Technologies</Label>
            <div className="flex flex-wrap gap-2 text-ink">
              {stack.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
