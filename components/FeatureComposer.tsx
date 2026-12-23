"use client";

import Link from "next/link";
import { useState } from "react";
import type { ServiceFeature } from "@/lib/service-details";
import { track } from "@/lib/track";
import { Label } from "./ui";

const levels = [
  { max: 4, label: "Premier lot ciblé", text: "Un périmètre resserré, idéal pour livrer vite et mesurer l’adoption." },
  { max: 9, label: "Projet structurant", text: "Plusieurs modules à livrer par étapes, en commençant par le plus utile." },
  { max: Infinity, label: "Programme par lots", text: "Un périmètre large : nous le découpons en versions successives, chacune utilisable." },
];

/** « Composez votre outil » : sélection de fonctionnalités, jauge de complexité qualitative, lien vers le contact. */
export function FeatureComposer({ features, service, serviceName }: { features: ServiceFeature[]; service: string; serviceName: string }) {
  const [picked, setPicked] = useState<string[]>(() => features.slice(0, 3).map((f) => f.name));
  const weight = features.filter((f) => picked.includes(f.name)).reduce((s, f) => s + f.size, 0);
  const total = features.reduce((s, f) => s + f.size, 0);
  const level = levels.find((l) => weight <= l.max) ?? levels[0];

  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  return (
    <section aria-labelledby="composer-titre" className="border-y border-line bg-surface">
      <div className="container-x grid gap-x-16 gap-y-12 py-28 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <Label className="text-cobalt">Composez votre {serviceName}</Label>
            <h2 id="composer-titre" className="text-[clamp(32px,4.2vw,56px)] leading-[1.03] font-medium tracking-[-0.045em]">
              Choisissez les briques, nous assemblons le reste.
            </h2>
            <p className="max-w-[560px] text-base leading-[1.6] text-muted">
              Les fonctionnalités que nous livrons le plus souvent pour ce type de projet. Cochez celles qui vous concernent :
              vous verrez comment nous découperions le projet.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((f) => {
              const on = picked.includes(f.name);
              return (
                <li key={f.name}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(f.name)}
                    className={`flex h-full w-full flex-col gap-2 rounded-[var(--radius-card)] border p-5 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 ${
                      on ? "border-cobalt bg-cobalt-soft" : "border-line bg-paper hover:border-ink"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-lg font-medium tracking-[-0.02em]">{f.name}</span>
                      <span
                        aria-hidden="true"
                        className={`flex size-6 shrink-0 items-center justify-center rounded-full border text-xs transition-colors ${
                          on ? "border-cobalt bg-cobalt text-white" : "border-line text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                    </span>
                    <span className="text-[15px] leading-[1.5] text-muted">{f.text}</span>
                    <span className="mt-auto flex gap-1 pt-1" aria-label={`Complexité ${f.size} sur 3`}>
                      {[1, 2, 3].map((n) => (
                        <span key={n} className={`h-1 w-5 rounded-full ${n <= f.size ? "bg-cobalt" : "bg-line"}`} />
                      ))}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start" aria-live="polite">
          <div className="hx-glow rounded-[var(--radius-card)]">
            <div className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-ink p-6 text-paper md:p-8">
              <span className="label text-cobalt-light">Votre périmètre</span>
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-medium tracking-[-0.05em] tabular-nums">{picked.length}</span>
                <span className="text-muted-dark">fonctionnalité{picked.length > 1 ? "s" : ""} retenue{picked.length > 1 ? "s" : ""}</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm text-muted-dark">
                  <span>Complexité</span>
                  <span>{level.label}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-line-dark">
                  <div className="hx-bar h-full rounded-full bg-gradient-to-r from-cobalt to-cobalt-light" style={{ width: `${Math.max(4, (weight / total) * 100)}%` }} />
                </div>
              </div>
              <p className="text-base leading-[1.6] text-muted-dark">{level.text}</p>
              {picked.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {picked.map((p) => (
                    <li key={p} className="rounded-full border border-line-dark px-3 py-1 text-sm">
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex flex-col gap-3 border-t border-line-dark pt-6">
                <Link
                  href={`/contact?type=${service}`}
                  onClick={() => track("Clic CTA", { module: "composer", service, nb: String(picked.length) })}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-field)] bg-cobalt px-6 font-medium text-white transition-colors hover:bg-cobalt-ink"
                >
                  Recevoir une proposition →
                </Link>
                <Link href="/estimation" className="text-center text-sm text-muted-dark underline underline-offset-4 hover:text-paper">
                  Ou faire le diagnostic complet en 2 minutes
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
