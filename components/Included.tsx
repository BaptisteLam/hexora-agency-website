import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

const included = [
  { t: "Cadrage et ateliers", d: "Avec vos équipes métier et les futurs utilisateurs, avant toute ligne de code." },
  { t: "Design des écrans", d: "Maquettes interactives validées, design system réutilisable." },
  { t: "Tests automatisés", d: "Chaque fonctionnalité importante est couverte et vérifiée à chaque modification." },
  { t: "Hébergement en Europe", d: "Mise en place, sauvegardes, certificats et supervision." },
  { t: "Sécurité", d: "Authentification robuste, droits par profil, dépendances surveillées." },
  { t: "Formation", d: "Prise en main par les utilisateurs et guides adaptés à chaque profil." },
  { t: "Documentation", d: "Technique et fonctionnelle, tenue à jour tout au long du projet." },
  { t: "Maintenance et évolutions", d: "Corrections, mises à jour de sécurité et nouvelles fonctionnalités." },
];

/** Ce qui est inclus dans tous les projets, quel que soit le service. */
export function Included() {
  return (
    <section className="border-t border-line bg-surface">
      <div className="container-x flex flex-col gap-14 py-28">
        <SectionHeading label="Dans chaque projet" title="Inclus, quel que soit le service." />
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {included.map((x, i) => (
            <Reveal as="li" key={x.t} delay={(i % 4) * 70} className="flex flex-col gap-3 bg-paper p-6">
              <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-cobalt text-sm text-white">
                ✓
              </span>
              <span className="text-lg font-medium tracking-[-0.02em]">{x.t}</span>
              <span className="text-[15px] leading-[1.55] text-muted">{x.d}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
