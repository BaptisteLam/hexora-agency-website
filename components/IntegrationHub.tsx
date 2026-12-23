"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Integration } from "@/lib/integrations";
import { Label } from "./ui";

type Node = Pick<Integration, "slug" | "name" | "category" | "flows">;

/**
 * Carte des connexions : votre application au centre, vos outils autour.
 * Les flux circulent sur les liaisons ; un outil choisi (ou mis en avant automatiquement) affiche ses échanges types.
 */
export function IntegrationHub({ nodes }: { nodes: Node[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(() => setActive((a) => (a + 1) % nodes.length), 2600);
    });
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [auto, nodes.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const n = nodes.length;
  const pos = nodes.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 40, y: 50 + Math.sin(a) * 40 };
  });
  const current = nodes[active];

  return (
    <section aria-labelledby="hub-titre" className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="hx-dotgrid-dark absolute inset-0 opacity-70" />
      <div className="container-x relative grid items-center gap-x-16 gap-y-12 py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[560px]">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#2a2a2e" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="24" fill="none" stroke="#2a2a2e" strokeWidth="0.2" strokeDasharray="1 1.5" />
            {pos.map((p, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                stroke={i === active ? "#8a8aff" : "#2a2a2e"}
                strokeWidth={i === active ? 0.6 : 0.3}
                className={i === active ? "ill-flow" : undefined}
                style={{ transition: "stroke 300ms", strokeDasharray: i === active ? "2 2" : undefined }}
              />
            ))}
          </svg>
          <div className="absolute top-1/2 left-1/2 flex size-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-cobalt text-center shadow-[0_0_80px_rgba(58,58,255,0.55)]">
            <span className="text-[clamp(11px,1.6vw,15px)] leading-tight font-medium">Votre application</span>
            <span className="label mt-1 hidden text-white/70 sm:block">sur mesure</span>
          </div>
          {nodes.map((node, i) => (
            <button
              key={node.slug}
              type="button"
              onClick={() => pick(i)}
              onMouseEnter={() => pick(i)}
              aria-pressed={i === active}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-300 sm:px-3.5 sm:py-2 sm:text-sm ${
                i === active ? "scale-110 border-cobalt-light bg-paper text-ink" : "border-line-dark bg-[#141417] text-muted-dark hover:text-paper"
              }`}
              style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
            >
              {node.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <Label className="text-cobalt-light">Carte des connexions</Label>
            <h2 id="hub-titre" className="text-[clamp(32px,4.2vw,56px)] leading-[1.03] font-medium tracking-[-0.045em]">
              Une application au centre, vos outils autour.
            </h2>
            <p className="max-w-[460px] text-base leading-[1.6] text-muted-dark">
              Survolez ou choisissez un outil pour voir les échanges que nous mettons en place le plus souvent.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line-dark bg-[#111114] p-6" aria-live="polite">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-2xl font-medium tracking-[-0.02em]">{current.name}</span>
              <span className="label text-cobalt-light">{current.category}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {current.flows.slice(0, 3).map((f) => (
                <li key={f.title} className="flex gap-3 text-[15px] leading-[1.5]">
                  <span aria-hidden="true" className="text-cobalt-light">⇄</span>
                  <span>
                    <span className="font-medium">{f.title}</span> <span className="text-muted-dark">— {f.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href={`/integrations/${current.slug}`} className="w-fit border-b border-current pb-0.5 text-sm font-medium text-cobalt-light hover:text-paper">
              Intégration {current.name} en détail
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
