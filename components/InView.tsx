"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Met en pause les animations CSS de son contenu quand il est hors écran
 * (voir `[data-anim]` dans globals.css) : moins de travail pour le processeur et la batterie.
 */
export function InView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => el.setAttribute("data-anim", entry.isIntersecting ? "on" : "off"),
      { rootMargin: "100px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-anim="off" className={className}>
      {children}
    </div>
  );
}
