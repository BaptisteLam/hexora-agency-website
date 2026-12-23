"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";
import { buttonClasses } from "./ui";

const HIDDEN_ON = ["/contact", "/estimation"];

/** Barre d'action fixe en bas d'écran sur mobile. */
export function MobileCta() {
  const pathname = usePathname();
  // N'apparaît qu'une fois le premier écran dépassé : évite de doubler les boutons du haut de page.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <>
      {/* Réserve la place de la barre pour ne pas masquer le bas de page */}
      <div aria-hidden="true" className="h-[76px] bg-ink md:hidden print:hidden" />
      <div
        aria-hidden={!visible}
        inert={!visible}
        className={`fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-paper p-3 transition-transform duration-300 ease-[var(--ease-hexora)] md:hidden print:hidden ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <Link
          href="/estimation"
          onClick={() => track("Clic CTA", { cta: "mobile-estimation", page: pathname })}
          className={`${buttonClasses("outline", "sm")} flex-1`}
        >
          Évaluer mon projet
        </Link>
        <Link
          href="/contact"
          onClick={() => track("Clic CTA", { cta: "mobile-contact", page: pathname })}
          className={`${buttonClasses("primary", "sm")} flex-1`}
        >
          Parlons-en
        </Link>
      </div>
    </>
  );
}
