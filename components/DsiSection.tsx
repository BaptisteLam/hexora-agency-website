import { Reveal } from "./Reveal";
import { Label, Tag } from "./ui";
import { Watermark } from "./Watermark";

/** Engagements techniques : ce qu'un CTO / DSI vérifie avant de signer. */
const commitments = [
  { t: "Code source livré", d: "Dépôt Git à votre nom, documentation technique et accès remis à chaque livraison." },
  { t: "Hébergement en Europe", d: "Cloud européen de votre choix ou vos propres serveurs. Données sous contrôle." },
  { t: "Sécurité dès la conception", d: "SSO, droits par rôle, chiffrement, journalisation et dépendances surveillées." },
  { t: "Qualité vérifiée", d: "Tests automatisés, revue de code et intégration continue à chaque modification." },
  { t: "Conformité RGPD", d: "Minimisation des données, registre des traitements et contrat de sous-traitance." },
  { t: "Zéro verrou", d: "Technologies standard et documentées : votre équipe ou un autre prestataire peut reprendre." },
];

const stack = ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "API REST & GraphQL", "Docker", "CI/CD"];

export function DsiSection() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-surface">
      <Watermark className="-top-20 -right-28 w-[min(560px,90vw)] text-cobalt opacity-[0.06]" />
      <div className="container-x relative flex flex-col gap-14 py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex max-w-[760px] flex-col gap-6">
            <Label className="text-cobalt">Pour votre DSI</Label>
            <h2 className="text-[clamp(32px,4.5vw,56px)] leading-[1.04] font-medium tracking-[-0.04em]">
              Une application que vous possédez, que vous comprenez et que vous pouvez faire évoluer.
            </h2>
          </div>
        </Reveal>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((c, i) => (
            <Reveal as="li" key={c.t} delay={(i % 3) * 80} className="flex flex-col gap-2 border-t border-ink pt-5">
              <span className="text-lg font-medium tracking-[-0.01em]">{c.t}</span>
              <span className="text-[15px] leading-[1.55] text-muted">{c.d}</span>
            </Reveal>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Label className="text-muted">Stack</Label>
          <div className="flex flex-wrap gap-2">
            {stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
