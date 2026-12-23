"use client";

import { useEffect, useRef } from "react";
import { Label } from "./ui";

const text =
  "Nous croyons qu’un bon outil métier se fait oublier. Il épouse la façon dont vos équipes travaillent déjà, supprime les ressaisies, montre la bonne information au bon moment et grandit avec votre entreprise. Pas de solution générique à laquelle il faudrait se plier : une application pensée pour vous, que vous possédez, et que vos équipes ont réellement envie d’ouvrir chaque matin.";

/** Mots mis en avant (couleur cobalt une fois éclairés) */
const accents = new Set(["oublier.", "ressaisies,", "possédez,", "envie"]);

/**
 * Manifeste qui s'éclaire mot à mot pendant le défilement.
 * Sans JavaScript ou avec animations réduites, le texte est affiché en entier.
 */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
      const lit = Math.round(progress * words.length);
      words.forEach((w, i) => {
        const on = i < lit;
        w.style.opacity = on ? "1" : "0.18";
        if (w.dataset.accent) w.style.color = on ? "var(--color-cobalt)" : "";
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section aria-labelledby="manifeste-titre" className="container-x flex flex-col gap-10 pt-28 md:pt-36">
      <Label className="text-cobalt">
        <span id="manifeste-titre">Notre conviction</span>
      </Label>
      <p
        ref={ref}
        className="max-w-[1100px] text-[clamp(28px,4.2vw,56px)] leading-[1.12] font-medium tracking-[-0.04em]"
      >
        {text.split(" ").map((w, i) => (
          <span key={i} data-w="" data-accent={accents.has(w) ? "" : undefined} className="hx-word">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
