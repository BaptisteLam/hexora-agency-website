"use client";

import { useEffect, useRef, type ReactNode, type Ref } from "react";

type Props = {
  children: ReactNode;
  /** Élément HTML rendu (div par défaut) */
  as?: "div" | "section" | "li" | "tr" | "article" | "span";
  /** Décalage en ms, pour échelonner une liste */
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Fait apparaître son contenu quand il entre dans l'écran (fondu + translation).
 * Sans JavaScript, le contenu est visible d'emblée (voir `.js [data-reveal]` dans globals.css).
 */
export function Reveal({ children, as = "div", delay = 0, className, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Typage commun : toutes les balises acceptées sont des HTMLElement.
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      id={id}
      className={className}
      data-reveal=""
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
