import Link from "next/link";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";

/** Engagements chiffrés de l'offre (pas de statistiques inventées). */
const facts = [
  { value: 6, unit: "expertises", label: "du web métier à l’ERP, sous un même toit", href: "/services" },
  { value: 2, unit: "min", label: "pour un premier diagnostic de votre projet", href: "/estimation" },
  { value: 100, unit: "%", label: "du code source vous appartient", href: "/methode" },
  { value: 4, unit: "étapes", label: "du cadrage à la mise en production", href: "/methode" },
];

export function KeyFacts() {
  return (
    <section aria-label="Nos engagements" className="container-x">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
      {facts.map((f, i) => (
        <Reveal key={f.label} delay={i * 80} className="bg-paper">
          <Link href={f.href} className="group flex h-full flex-col gap-2 p-5 transition-colors hover:bg-surface md:gap-3 md:p-8">
            <span className="flex items-baseline gap-2">
              <span className="text-[40px] leading-none font-medium tracking-[-0.05em] group-hover:text-cobalt md:text-[56px]">
                <CountUp value={f.value} />
              </span>
              <span className="text-base text-muted md:text-xl">{f.unit}</span>
            </span>
            <span className="text-sm leading-[1.5] text-muted md:text-base">{f.label}</span>
          </Link>
        </Reveal>
      ))}
      </div>
    </section>
  );
}
