"use client";

import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/track";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

const signals = [
  "Une même information est saisie dans plusieurs outils",
  "Un processus clé repose sur un tableur que seule une personne maîtrise",
  "Vos équipes terrain remontent encore l’information sur papier ou par photo",
  "Il faut plusieurs jours pour sortir un indicateur fiable",
  "Vos clients ou partenaires vous appellent pour connaître l’état d’un dossier",
  "Votre outil actuel impose des contournements au quotidien",
  "Votre façon de travailler est un avantage que les solutions standard ignorent",
  "Vous prévoyez une croissance que vos outils actuels ne suivront pas",
];

const verdicts = [
  {
    min: 0,
    title: "Vos outils tiennent la route",
    text: "Peu de signaux d’alerte : un bon paramétrage de vos outils actuels suffit sans doute. Notre comparatif vous aide à trancher.",
    href: "/comparatifs",
    cta: "Voir les comparatifs",
  },
  {
    min: 3,
    title: "Des gains rapides sont à portée de main",
    text: "Quelques irritants coûtent cher. Une intégration entre vos outils ou une application ciblée peut les supprimer sans tout refaire.",
    href: "/estimation",
    cta: "Évaluer mon projet en 2 minutes",
  },
  {
    min: 5,
    title: "Un outil sur mesure se justifie",
    text: "Vos processus ont dépassé vos outils. C’est typiquement là qu’une application métier sur mesure crée le plus de valeur.",
    href: "/contact",
    cta: "En parler avec un expert",
  },
];

/** Auto-diagnostic : « Avez-vous besoin d'un outil sur mesure ? » */
export function NeedQuiz() {
  const [checked, setChecked] = useState<boolean[]>(() => signals.map(() => false));
  const score = checked.filter(Boolean).length;
  const verdict = [...verdicts].reverse().find((v) => score >= v.min) ?? verdicts[0];

  return (
    <section aria-labelledby="quiz-titre" className="border-t border-line bg-surface">
      <div className="container-x grid gap-x-16 gap-y-12 py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
          <Label className="text-cobalt">Auto-diagnostic</Label>
          <h2 id="quiz-titre" className="text-[clamp(32px,4.2vw,56px)] leading-[1.03] font-medium tracking-[-0.045em]">
            Avez-vous besoin d’un outil sur mesure&nbsp;?
          </h2>
          <p className="max-w-[460px] text-base leading-[1.6] text-muted">
            Cochez les situations que vous reconnaissez. Le sur-mesure n’est pas toujours la bonne réponse : ce test vous dit
            aussi quand il ne l’est pas.
          </p>

          <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-paper p-6" aria-live="polite">
            <div className="flex items-baseline justify-between">
              <span className="label text-muted">Signaux cochés</span>
              <span className="font-mono text-sm text-cobalt">
                {score} / {signals.length}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div className="hx-bar h-full rounded-full bg-cobalt" style={{ width: `${(score / signals.length) * 100}%` }} />
            </div>
            <span className="text-2xl font-medium tracking-[-0.03em]">{verdict.title}</span>
            <span className="text-base leading-[1.55] text-muted">{verdict.text}</span>
            <Link
              href={verdict.href}
              onClick={() => track("Clic CTA", { module: "auto-diagnostic", score: String(score) })}
              className="inline-flex h-12 w-fit items-center gap-2 rounded-[var(--radius-field)] bg-ink px-6 font-medium text-paper transition-colors hover:bg-cobalt"
            >
              {verdict.cta} →
            </Link>
          </div>
        </Reveal>

        <ul className="flex flex-col gap-3">
          {signals.map((s, i) => (
            <Reveal as="li" key={s} delay={i * 50}>
              <label
                className={`flex cursor-pointer items-start gap-4 rounded-[var(--radius-card)] border p-5 transition-colors ${
                  checked[i] ? "border-cobalt bg-cobalt-soft" : "border-line bg-paper hover:border-ink"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked[i]}
                  onChange={() => setChecked((c) => c.map((v, k) => (k === i ? !v : v)))}
                  className="mt-1 size-5 shrink-0 accent-[#3a3aff]"
                />
                <span className="text-base leading-[1.5] md:text-lg">{s}</span>
              </label>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
