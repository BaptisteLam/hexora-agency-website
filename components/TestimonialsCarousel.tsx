"use client";

import { useEffect, useState } from "react";
import type { Testimonial } from "@/lib/testimonials";

const INTERVAL = 7000;

/** Carrousel d'avis : défilement automatique, en pause au survol, au focus et si l'utilisateur réduit les animations. */
export function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const go = (i: number) => setIndex((i + items.length) % items.length);
  const current = items[index];

  return (
    <div
      className="flex flex-col gap-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <figure key={index} className="flex animate-fade-up flex-col gap-8" aria-live="polite">
        <blockquote className="max-w-[1000px] text-[clamp(28px,3.6vw,48px)] leading-[1.12] font-medium tracking-[-0.035em]">
          <span aria-hidden="true" className="text-cobalt-light">
            “
          </span>
          {current.quote}
          <span aria-hidden="true" className="text-cobalt-light">
            ”
          </span>
        </blockquote>
        <figcaption className="flex items-center gap-4">
          <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-cobalt text-lg font-medium text-white">
            {current.name.replace(/[^A-Za-zÀ-ÿ]/g, "").charAt(0) || "·"}
          </span>
          <span className="flex flex-col">
            <span className="text-base font-medium">{current.name}</span>
            <span className="text-sm text-muted-dark">
              {current.role}, {current.company}
            </span>
          </span>
        </figcaption>
      </figure>

      {items.length > 1 && (
        <div className="flex items-center gap-6">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Avis précédent"
              className="flex size-11 items-center justify-center rounded-full border border-line-dark transition-colors hover:border-paper"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Avis suivant"
              className="flex size-11 items-center justify-center rounded-full border border-line-dark transition-colors hover:border-paper"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <div className="flex flex-1 gap-2" role="group" aria-label="Choisir un avis">
            {items.map((t, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Avis ${i + 1} sur ${items.length}`}
                aria-current={i === index ? "true" : undefined}
                className="group flex h-11 flex-1 items-center"
              >
                <span className={`h-0.5 w-full transition-colors ${i === index ? "bg-cobalt-light" : "bg-line-dark group-hover:bg-muted-dark"}`} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
