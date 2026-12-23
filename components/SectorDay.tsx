"use client";

import { useState } from "react";
import type { SectorDetail } from "@/lib/sector-details";
import { Label } from "./ui";

/** Journée type, avant / après : interrupteur qui bascule toute la chronologie. Les deux versions sont dans le HTML. */
export function SectorDay({ day, name }: { day: SectorDetail["day"]; name: string }) {
  const [after, setAfter] = useState(true);

  return (
    <section aria-labelledby="journee-titre" className="container-x flex flex-col gap-12 py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <div className="flex max-w-[760px] flex-col gap-6">
          <Label className="text-cobalt">Une journée type · {name}</Label>
          <h2 id="journee-titre" className="text-[clamp(32px,4.4vw,58px)] leading-[1.03] font-medium tracking-[-0.045em]">
            Le même métier, <span className={after ? "text-cobalt" : "text-muted"}>{after ? "avec les bons outils." : "sans les bons outils."}</span>
          </h2>
        </div>
        <div role="group" aria-label="Comparer" className="flex rounded-full border border-line bg-surface p-1">
          {[
            { v: false, l: "Aujourd’hui" },
            { v: true, l: "Avec un outil sur mesure" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              aria-pressed={after === o.v}
              onClick={() => setAfter(o.v)}
              className={`h-11 rounded-full px-5 text-sm font-medium transition-colors ${after === o.v ? (o.v ? "bg-cobalt text-white" : "bg-ink text-paper") : "text-muted hover:text-ink"}`}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>

      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {day.map((d, i) => (
          <li
            key={d.time}
            className={`relative flex min-h-[220px] flex-col gap-4 overflow-hidden rounded-[var(--radius-card)] border p-6 transition-colors duration-500 ${
              after ? "border-cobalt/30 bg-cobalt-soft" : "border-line bg-surface"
            }`}
          >
            <span className="flex items-center justify-between">
              <span className="font-mono text-sm">{d.time}</span>
              <span
                aria-hidden="true"
                className={`flex size-7 items-center justify-center rounded-full text-xs transition-colors duration-500 ${after ? "bg-cobalt text-white" : "bg-line text-muted"}`}
              >
                {after ? "✓" : "!"}
              </span>
            </span>
            <span className="relative grid flex-1">
              <span
                className={`col-start-1 row-start-1 text-lg leading-[1.45] transition-[opacity,transform] duration-500 ${after ? "pointer-events-none -translate-y-2 opacity-0" : "opacity-100"}`}
                aria-hidden={after}
              >
                {d.before}
              </span>
              <span
                className={`col-start-1 row-start-1 text-lg leading-[1.45] transition-[opacity,transform] duration-500 ${after ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
                aria-hidden={!after}
              >
                {d.after}
              </span>
            </span>
            <span aria-hidden="true" className="absolute right-4 bottom-2 font-mono text-[64px] leading-none text-ink/[0.04]">
              {String(i + 1).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
