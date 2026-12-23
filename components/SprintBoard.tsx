"use client";

import { useEffect, useRef, useState } from "react";
import { sprintCards } from "@/lib/method-details";
import { Label } from "./ui";

const columns = ["À faire", "En cours", "En recette", "Livré"] as const;

/** Position initiale de chaque carte (index de colonne) et déroulé d'un sprint simulé, jour par jour. */
const start = [0, 0, 1, 1, 2, 3];
const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Lundi", "Mardi", "Mercredi", "Jeudi", "Démo"];

function stateAt(day: number) {
  // Chaque jour, la carte la plus avancée non livrée progresse d'une colonne (déroulé déterministe).
  const pos = [...start];
  for (let d = 0; d < day; d++) {
    const order = pos.map((p, i) => ({ p, i })).filter((x) => x.p < 3).sort((a, b) => b.p - a.p);
    const moves = d % 3 === 2 ? 2 : 1;
    for (let k = 0; k < moves && k < order.length; k++) pos[order[k].i] += 1;
  }
  return pos;
}

/** Tableau de sprint animé : les tâches avancent jour après jour jusqu'à la démo. */
export function SprintBoard() {
  const [day, setDay] = useState(days.length - 1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (!e.isIntersecting) return;
      setDay(0);
      timer = window.setInterval(() => setDay((d) => (d >= days.length - 1 ? 0 : d + 1)), 1400);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const pos = stateAt(day);
  const done = pos.filter((p) => p === 3).length;

  return (
    <section aria-labelledby="sprint-titre" className="border-y border-line bg-surface">
      <div ref={ref} className="container-x flex flex-col gap-10 py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex max-w-[720px] flex-col gap-6">
            <Label className="text-cobalt">Un sprint en accéléré</Label>
            <h2 id="sprint-titre" className="text-[clamp(32px,4.4vw,58px)] leading-[1.03] font-medium tracking-[-0.045em]">
              Deux semaines, une version qui tourne.
            </h2>
          </div>
          <p className="max-w-[400px] text-base leading-[1.6] text-muted">
            Chaque sprint suit le même rythme : les tâches avancent au quotidien, sont testées en recette, puis vous sont
            présentées en démonstration. Vous voyez exactement où en est le projet.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="label w-24 text-ink">{days[day]}</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-line">
            <div className="hx-bar h-full rounded-full bg-cobalt" style={{ width: `${((day + 1) / days.length) * 100}%` }} />
          </div>
          <span className="font-mono text-sm text-muted">
            {done}/{sprintCards.length} livrées
          </span>
        </div>

        <div className="-mx-6 overflow-x-auto px-6 pb-2">
          <div className="grid min-w-[760px] grid-cols-4 gap-3" aria-label="Tableau de sprint (illustration)">
            {columns.map((c, ci) => (
              <div key={c} className="flex min-h-[340px] flex-col gap-3 rounded-[var(--radius-card)] bg-paper p-3">
                <span className="flex items-center justify-between px-1 pt-1">
                  <span className="label text-muted">{c}</span>
                  <span className="font-mono text-xs text-muted">{pos.filter((p) => p === ci).length}</span>
                </span>
                {sprintCards.map((card, i) =>
                  pos[i] === ci ? (
                    <div
                      key={card.id}
                      className={`flex animate-[fade-up_500ms_var(--ease-hexora)_both] flex-col gap-3 rounded-[var(--radius-field)] border bg-surface p-3 ${
                        ci === 3 ? "border-success/30" : ci === 2 ? "border-cobalt/40" : "border-line"
                      }`}
                    >
                      <span className="text-sm leading-[1.4] font-medium">{card.title}</span>
                      <span className="flex items-center justify-between">
                        <span className="rounded-full bg-cobalt-soft px-2 py-0.5 text-xs text-cobalt">{card.tag}</span>
                        {ci === 3 && <span className="text-xs text-success">✓ Livré</span>}
                      </span>
                    </div>
                  ) : null,
                )}
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted">Illustration d’un sprint type.</p>
      </div>
    </section>
  );
}
