"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { aiFeatures, aiGuardrails } from "@/lib/ai-features";
import { Reveal } from "./Reveal";
import { Label } from "./ui";

/**
 * L'IA utile dans les outils métier : onglets + démonstration scénarisée (données fictives).
 * Rendu serveur complet du premier scénario ; l'animation ne fait que rejouer l'affichage.
 */
export function AiFeatures() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(aiFeatures[0].demo.prompt.length);
  const [lines, setLines] = useState(aiFeatures[0].demo.answer.length);
  const [thinking, setThinking] = useState(false);
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const play = useCallback((i: number) => {
    clear();
    const f = aiFeatures[i];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(f.demo.prompt.length);
      setLines(f.demo.answer.length);
      setThinking(false);
      return;
    }
    setTyped(0);
    setLines(0);
    setThinking(false);
    let n = 0;
    const type = () => {
      n = Math.min(f.demo.prompt.length, n + 2);
      setTyped(n);
      if (n < f.demo.prompt.length) timers.current.push(window.setTimeout(type, 18));
      else {
        setThinking(true);
        timers.current.push(
          window.setTimeout(() => {
            setThinking(false);
            f.demo.answer.forEach((_, k) => timers.current.push(window.setTimeout(() => setLines(k + 1), k * 320)));
          }, 800),
        );
      }
    };
    type();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !played.current) {
        played.current = true;
        play(0);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, [play]);

  const f = aiFeatures[active];

  return (
    <section aria-labelledby="ia-titre" className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="hx-dotgrid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_65%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-cobalt opacity-25 blur-[120px]"
      />
      <div className="container-x relative flex flex-col gap-14 py-28 md:py-32">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex max-w-[780px] flex-col gap-6">
            <Label className="text-cobalt-light">IA appliquée aux métiers</Label>
            <h2 id="ia-titre" className="text-[clamp(32px,4.6vw,60px)] leading-[1.03] font-medium tracking-[-0.045em]">
              L’intelligence artificielle, là où elle fait vraiment gagner du temps.
            </h2>
          </div>
          <p className="max-w-[420px] text-base leading-[1.6] text-muted-dark">
            Pas de gadget : des fonctionnalités d’IA intégrées à vos outils, branchées sur vos données, sous le contrôle de
            vos équipes. Voici cinq usages que nous concevons pour des PME et des ETI.
          </p>
        </Reveal>

        <div ref={root} className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div role="tablist" aria-label="Usages de l’IA" className="flex flex-col">
            {aiFeatures.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="ia-demo"
                  onClick={() => {
                    setActive(i);
                    play(i);
                  }}
                  className={`flex flex-col gap-2 border-t py-5 text-left transition-colors ${on ? "border-cobalt-light" : "border-line-dark hover:border-muted-dark"}`}
                >
                  <span className="flex items-center gap-4">
                    <span className={`font-mono text-xs ${on ? "text-cobalt-light" : "text-muted-dark"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-xl font-medium tracking-[-0.02em] md:text-2xl ${on ? "text-paper" : "text-muted-dark"}`}>{x.title}</span>
                  </span>
                  {on && <span className="pl-9 text-base leading-[1.55] text-muted-dark">{x.pitch}</span>}
                </button>
              );
            })}
          </div>

          <div id="ia-demo" role="tabpanel" className="flex flex-col gap-4">
            <div className="hx-glow rounded-[var(--radius-card)]">
              <div className="flex min-h-[360px] flex-col gap-5 rounded-[var(--radius-card)] bg-[#111114] p-5 md:p-8">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-[#2a2a2e]" />
                  <span className="size-2.5 rounded-full bg-[#2a2a2e]" />
                  <span className="size-2.5 rounded-full bg-[#2a2a2e]" />
                  <span className="label ml-3 text-muted-dark">Votre application · assistant</span>
                </div>
                <div className="flex flex-col gap-2 self-end rounded-[var(--radius-card)] rounded-br-sm bg-cobalt px-4 py-3 text-white md:max-w-[85%]">
                  <span className="label text-white/70">{f.demo.promptLabel}</span>
                  <span className={`text-base leading-[1.5] ${typed < f.demo.prompt.length ? "hx-caret" : ""}`}>{f.demo.prompt.slice(0, typed)}</span>
                </div>
                <div className="flex flex-col gap-3 rounded-[var(--radius-card)] rounded-bl-sm border border-line-dark bg-[#18181c] px-4 py-4 md:max-w-[92%]">
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-cobalt-light">✦</span>
                    <span className="label text-muted-dark">Réponse</span>
                  </span>
                  {thinking && (
                    <span className="hx-dots text-cobalt-light" aria-label="Analyse en cours">
                      <span />
                      <span />
                      <span />
                    </span>
                  )}
                  <ul className="flex flex-col gap-2" aria-live="polite">
                    {f.demo.answer.map((a, k) => (
                      <li
                        key={k}
                        className={`flex flex-wrap gap-x-3 gap-y-0.5 text-[15px] leading-[1.5] transition-[opacity,transform] duration-300 ${
                          k < lines ? "opacity-100" : "pointer-events-none translate-y-1 opacity-0"
                        }`}
                      >
                        {a.k && <span className="font-mono text-xs leading-6 text-cobalt-light">{a.k}</span>}
                        <span className="text-paper/90">{a.v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2">
              {f.benefits.map((b) => (
                <li key={b} className="rounded-full border border-line-dark px-3 py-1.5 text-sm text-muted-dark">
                  ✓ {b}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-dark">Scénario illustratif, données fictives.</p>
          </div>
        </div>

        <div className="grid gap-8 border-t border-line-dark pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {aiGuardrails.map((g, i) => (
            <Reveal key={g.t} delay={i * 80} className="flex flex-col gap-2">
              <span className="text-lg font-medium tracking-[-0.02em]">{g.t}</span>
              <span className="text-[15px] leading-[1.55] text-muted-dark">{g.d}</span>
            </Reveal>
          ))}
        </div>
        <div>
          <Link href="/contact" className="inline-flex border-b border-current pb-0.5 font-medium text-cobalt-light hover:text-paper">
            Identifier les usages utiles chez vous
          </Link>
        </div>
      </div>
    </section>
  );
}
