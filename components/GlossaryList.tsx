"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { GlossaryTerm } from "@/lib/glossary";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/** Lexique filtrable. Sans JavaScript, toutes les définitions restent affichées. */
export function GlossaryList({ terms }: { terms: GlossaryTerm[] }) {
  const [q, setQ] = useState("");
  const sorted = useMemo(() => [...terms].sort((a, b) => a.term.localeCompare(b.term, "fr")), [terms]);
  const shown = useMemo(() => {
    const n = normalize(q.trim());
    if (!n) return sorted;
    return sorted.filter((t) => normalize(`${t.term} ${t.full ?? ""} ${t.definition}`).includes(n));
  }, [q, sorted]);
  const letters = Array.from(new Set(sorted.map((t) => normalize(t.term[0]).toUpperCase())));

  return (
    <div className="flex flex-col gap-10">
      <div className="z-10 -mx-6 md:sticky md:top-[72px] flex flex-col gap-4 border-b border-line bg-paper/95 px-6 py-4 backdrop-blur md:flex-row md:items-center md:justify-between">
        <label className="relative flex-1 md:max-w-[420px]">
          <span className="sr-only">Rechercher un terme</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher : API, ERP, sprint…"
            className="h-12 w-full rounded-[var(--radius-field)] border border-line bg-surface px-4 text-base outline-none focus:border-cobalt"
          />
        </label>
        <nav aria-label="Index alphabétique" className="flex flex-wrap gap-1">
          {letters.map((l) => (
            <a key={l} href={`#lettre-${l}`} className="flex size-8 items-center justify-center rounded-[var(--radius-field)] font-mono text-sm text-muted hover:bg-ink hover:text-paper">
              {l}
            </a>
          ))}
        </nav>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {shown.length} terme{shown.length > 1 ? "s" : ""}
      </p>

      <dl className="grid gap-4 md:grid-cols-2">
        {shown.map((t, i) => {
          const letter = normalize(t.term[0]).toUpperCase();
          const first = i === 0 || normalize(shown[i - 1].term[0]).toUpperCase() !== letter;
          return (
            <div
              key={t.slug}
              id={t.slug}
              className="relative flex scroll-mt-40 flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-surface p-6 target:border-cobalt md:p-8"
            >
              {first && <span id={`lettre-${letter}`} className="absolute -top-36" aria-hidden="true" />}
              <dt className="flex flex-col gap-1">
                <Link href={`/lexique/${t.slug}`} className="text-2xl font-medium tracking-[-0.03em] hover:text-cobalt">
                  {t.term}
                </Link>
                {t.full && <span className="font-mono text-xs text-muted">{t.full}</span>}
              </dt>
              <dd className="flex flex-col gap-3">
                <p className="text-base leading-[1.6] text-ink">{t.definition}</p>
                <p className="text-[15px] leading-[1.6] text-muted">{t.context}</p>
                <Link href={`/lexique/${t.slug}`} className="w-fit text-sm font-medium text-muted hover:text-cobalt">
                  Définition complète et exemples →
                </Link>
                {t.link && (
                  <Link href={t.link.href} className="w-fit border-b border-current pb-0.5 text-sm font-medium text-cobalt hover:text-cobalt-ink">
                    {t.link.label}
                  </Link>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
