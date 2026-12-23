import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { Label, SectionHeading } from "./ui";

/** Pourquoi Hexora : récit et collage photo (photos d'illustration). */
export function AgencyStory() {
  return (
    <section className="container-x grid items-center gap-x-16 gap-y-12 pb-28 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Label className="text-cobalt">Pourquoi Hexora</Label>
        <h2 className="text-[clamp(32px,4.2vw,56px)] leading-[1.03] font-medium tracking-[-0.045em]">
          Parce que les PME et les ETI méritent des outils aussi bons que ceux des grands groupes.
        </h2>
        <p className="text-lg leading-[1.65] text-[#3f3f3b]">
          Les grandes entreprises ont des équipes entières pour concevoir leurs outils internes. Les PME et les ETI, elles,
          doivent souvent choisir entre des solutions génériques mal adaptées et des développements fragiles, livrés sans
          méthode ni documentation.
        </p>
        <p className="text-lg leading-[1.65] text-[#3f3f3b]">
          Hexora est née pour combler cet écart : apporter la rigueur des grandes équipes produit (design, tests, sécurité,
          supervision) à des projets à taille humaine, avec un interlocuteur unique qui connaît votre dossier de bout en bout.
        </p>
      </div>
      <div className="grid h-[520px] grid-cols-2 grid-rows-2 gap-3 md:h-[600px]">
        <Reveal className="relative row-span-2 overflow-hidden rounded-[var(--radius-card)] bg-ink">
          <Photo name="equipe" sizes="(min-width: 1024px) 300px, 50vw" className="hx-parallax h-full w-full object-cover" />
        </Reveal>
        <Reveal delay={100} className="relative overflow-hidden rounded-[var(--radius-card)] bg-ink">
          <Photo name="maquettes" sizes="(min-width: 1024px) 300px, 50vw" className="hx-parallax h-full w-full object-cover" />
        </Reveal>
        <Reveal delay={200} className="relative overflow-hidden rounded-[var(--radius-card)] bg-ink">
          <Photo name="bureau" sizes="(min-width: 1024px) 300px, 50vw" className="hx-parallax h-full w-full object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

const commitments = [
  { t: "Le code vous appartient", d: "Code source, données, documentation et accès vous sont remis. Vous pouvez changer de prestataire à tout moment." },
  { t: "Une démo à chaque sprint", d: "Vous voyez le produit avancer toutes les deux semaines, sur un environnement que vous pouvez tester." },
  { t: "Un interlocuteur unique", d: "La même personne suit votre projet du cadrage à la maintenance. Pas de relais, pas de perte d’information." },
  { t: "Des estimations argumentées", d: "Chaque proposition détaille le périmètre, les hypothèses et les risques. Pas de chiffre sorti d’un chapeau." },
  { t: "Hébergement en Europe", d: "Vos applications et vos données sont hébergées dans l’Union européenne, en conformité avec le RGPD." },
  { t: "Des technologies standard", d: "TypeScript, React, Node.js, PostgreSQL : des outils maîtrisés par des milliers d’équipes, pas une technologie maison." },
];

const refusals = [
  "Vendre des fonctionnalités dont vous n’avez pas besoin",
  "Vous enfermer dans une technologie propriétaire",
  "Promettre un délai que nous savons intenable",
  "Livrer sans tests ni documentation",
  "Recommander du sur-mesure quand une solution du marché suffit",
  "Découvrir un problème et attendre la fin du projet pour en parler",
];

/** Engagements et refus : la charte de travail de l'agence. */
export function AgencyCommitments() {
  return (
    <>
      <section className="container-x flex flex-col gap-14 py-28">
        <SectionHeading label="Nos engagements" title="Ce que vous pouvez exiger de nous." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {commitments.map((c, i) => (
            <Reveal key={c.t} delay={(i % 3) * 90} className="group flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-6 transition-colors hover:border-cobalt md:p-8">
              <span className="flex size-10 items-center justify-center rounded-full bg-cobalt-soft font-mono text-sm text-cobalt transition-colors group-hover:bg-cobalt group-hover:text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[22px] font-medium tracking-[-0.02em]">{c.t}</span>
              <span className="text-base leading-[1.6] text-muted">{c.d}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="container-x grid items-start gap-x-16 gap-y-12 py-28 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHeading dark label="Ce que nous refusons" title="Six choses que vous ne nous verrez jamais faire." />
          <ul className="flex flex-col">
            {refusals.map((r, i) => (
              <Reveal as="li" key={r} delay={i * 70} className="flex items-center gap-5 border-t border-line-dark py-5 last:border-b">
                <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-dark text-cobalt-light">
                  ✕
                </span>
                <span className="text-lg leading-[1.45] md:text-xl">{r}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

const disciplines = [
  { t: "Produit", d: "Cadrage, priorisation, indicateurs de succès.", tags: ["Ateliers", "Feuille de route", "MVP"] },
  { t: "Design", d: "Parcours, maquettes interactives, design system.", tags: ["UX", "UI", "Accessibilité"] },
  { t: "Développement", d: "Interfaces rapides, API robustes, tests automatisés.", tags: ["TypeScript", "React", "Node.js"] },
  { t: "Données", d: "Modélisation, reprise de l’existant, tableaux de bord.", tags: ["PostgreSQL", "Migration", "Reporting"] },
  { t: "Infrastructure", d: "Hébergement, déploiement continu, supervision.", tags: ["Cloud européen", "CI/CD", "Sauvegardes"] },
  { t: "IA appliquée", d: "Lecture de documents, recherche, assistants métier.", tags: ["Extraction", "Recherche", "Garde-fous"] },
];

/** Les expertises réunies dans l'équipe. */
export function AgencyDisciplines() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="container-x flex flex-col gap-14 py-28">
        <SectionHeading label="Expertises" title="Toutes les compétences d’un projet, sous un même toit." />
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((d, i) => (
            <Reveal key={d.t} delay={(i % 3) * 80} className="flex flex-col gap-4 bg-paper p-6 md:p-8">
              <span className="text-2xl font-medium tracking-[-0.03em]">{d.t}</span>
              <span className="text-base leading-[1.55] text-muted">{d.d}</span>
              <span className="flex flex-wrap gap-2">
                {d.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                    {t}
                  </span>
                ))}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
