/** Événements de conversion suivis dans l'outil d'analytics. */
export type TrackEvent =
  | "Lead contact"
  | "Lead estimateur"
  | "Lead ressource"
  | "Estimation calculée"
  | "Clic rendez-vous"
  | "Clic CTA";

type Plausible = (event: string, options?: { props?: Record<string, string> }) => void;

export function track(event: TrackEvent, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const plausible = (window as unknown as { plausible?: Plausible }).plausible;
  plausible?.(event, props ? { props } : undefined);
}
