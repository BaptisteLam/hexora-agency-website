"use client";

import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { ArrowRight } from "./Icons";
import { buttonClasses } from "./ui";

/** Lien vers l'outil de prise de rendez-vous. Masqué tant que NEXT_PUBLIC_BOOKING_URL est vide. */
export function BookingLink({
  label = "Réserver un appel de 30 min",
  variant = "outline",
  from,
}: {
  label?: string;
  variant?: "primary" | "dark" | "outline" | "light";
  from: string;
}) {
  if (!site.bookingUrl) return null;
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noreferrer"
      onClick={() => track("Clic rendez-vous", { from })}
      className={buttonClasses(variant, "lg")}
    >
      {label}
      <ArrowRight />
    </a>
  );
}
