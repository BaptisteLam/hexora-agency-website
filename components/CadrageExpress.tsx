"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cadrageCases } from "@/lib/cadrage";
import { getService } from "@/lib/services";
import { track } from "@/lib/track";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

type Phase = "thinking" | "typing" | "done";

/**
 * « Cadrage express » : le visiteur choisit son irritant, une réponse type s'écrit sous ses yeux.
 * Le premier cas est rendu côté serveur, complet : lisible sans JavaScript et par les moteurs.
 */
export function CadrageExpress() {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>("done");
  const [typed, setTyped] = useState(cadrageCases[0].diagnosis.length);
  const timers = useRef<number[]>([]);

  const current = cadrageCases[active];
  const service = getService(current.service);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  function choose(i: number) {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setActive(i);
    track("Clic CTA", { module: "cadrage-express", irritant: cadrageCases[i].id });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(cadrageCases[i].diagnosis.length);
      setPhase("done");
      return;
    }
    setTyped(0);
    setPhase("thinking");
    const text = cadrageCases[i].diagnosis;
    timers.current.push(
      window.setTimeout(() => {
        setPhase("typing");
        let n = 0;
        const step = () => {
          n = Math.min(text.length, n + 3);
          setTyped(n);
          if (n < text.length) timers.current.push(window.setTimeout(step, 16));
          else setPhase("done");
        };
        step();
      }, 650),
    );
  }

  const shown = phase === "done";

  return (
    <section aria-labelledby="cadrage-titre" className="relative overflow-hidden border-y border-line bg-surface">
      <div aria-hidden="true" className="hx-dotgrid absolute inset-0 [mask-image:linear-gradient(180deg,#000,transparent_70%)]" />
      <div className="container-x relative flex flex-col gap-12 py-24 md:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex max-w-[760px] flex-col gap-6">
            <Label className="text-cobalt">Cadrage express</Label>
            <h2 id="cadrage-titre" className="text-[clamp(32px,4.6vw,60px)] leading-[1.03] font-medium tracking-[-0.045em]">
              Dites-nous ce qui coince. <span className="text-muted">Voici ce que nous construirions.</span>
            </h2>
          </div>
          <p className="max-w-[400px] text-base leading-[1.6] text-muted">
            Choisissez l’irritant qui vous ressemble le plus : vous obtenez la première esquisse de solution que nous
            proposerions, rédigée par notre équipe à partir de situations rencontrées en PME et en ETI.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
          <div role="tablist" aria-label="Irritants" className="flex flex-col gap-2">
            {cadrageCases.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="cadrage-reponse"
                  onClick={() => choose(i)}
                  className={`group flex items-center gap-4 rounded-[var(--radius-card)] border px-5 py-4 text-left text-base leading-[1.4] transition-[border-color,background-color,color] duration-200 md:text-lg ${
                    on ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink"
                  }`}
                >
                  <span className={`font-mono text-xs ${on ? "text-cobalt-light" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">« {c.pain} »</span>
                  <span aria-hidden="true" className={`transition-transform ${on ? "translate-x-0" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}>
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="cadrage-reponse"
            role="tabpanel"
            aria-live="polite"
            className="hx-glow rounded-[var(--radius-card)]"
          >
            <div className="flex h-full flex-col gap-6 rounded-[var(--radius-card)] bg-ink p-6 text-paper md:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-cobalt text-sm">
                    ✦
                  </span>
                  <span className="label text-muted-dark">Esquisse de solution</span>
                </span>
                {service && <span className="label text-cobalt-light">{service.shortTitle}</span>}
              </div>

              <p className="min-h-[5.5em] text-xl leading-[1.45] tracking-[-0.01em] md:text-2xl">
                {phase === "thinking" ? (
                  <span className="hx-dots text-cobalt-light" aria-label="Analyse en cours">
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <span className={phase === "typing" ? "hx-caret" : undefined}>{current.diagnosis.slice(0, typed)}</span>
                )}
              </p>

              <div className={`flex flex-col gap-6 transition-[opacity,transform] duration-500 ${shown ? "opacity-100" : "translate-y-2 opacity-0"}`}>
                <div className="flex flex-col gap-2 border-t border-line-dark pt-5">
                  <span className="label text-cobalt-light">Ce que nous construirions</span>
                  <p className="text-base leading-[1.6] text-muted-dark">{current.build}</p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <span className="label text-cobalt-light">Modules</span>
                    <ul className="flex flex-wrap gap-2">
                      {current.modules.map((m) => (
                        <li key={m} className="rounded-full border border-line-dark px-3 py-1.5 text-sm">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-3">
                    <span className="label text-cobalt-light">Connexions</span>
                    <ul className="flex flex-wrap gap-2">
                      {current.connections.map((m) => (
                        <li key={m} className="rounded-full bg-[#1a1a1e] px-3 py-1.5 text-sm text-muted-dark">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col gap-2 border-t border-line-dark pt-5">
                  <span className="label text-cobalt-light">Première version livrée</span>
                  <p className="text-base leading-[1.6] text-muted-dark">{current.firstRelease}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                  <Link
                    href={`/contact?type=${current.service}`}
                    className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-field)] bg-cobalt px-6 font-medium text-white transition-colors hover:bg-cobalt-ink"
                  >
                    Affiner avec un expert →
                  </Link>
                  {service && (
                    <Link href={`/services/${service.slug}`} className="text-sm text-muted-dark underline underline-offset-4 hover:text-paper">
                      Voir le service {service.shortTitle}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
