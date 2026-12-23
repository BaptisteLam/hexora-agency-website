/**
 * Estimateur de budget.
 *
 * ⚠️ [À VALIDER PAR HEXORA] Montants en k€ HT, fourchette [bas, haut], calibrés pour qu'un projet
 * reste sous le plafond MAX_BUDGET : au-delà, il est découpé en lots (première version ≤ plafond).
 * Le calcul est fait côté client pour l'affichage ET recalculé côté serveur pour le lead.
 */

/** Plafond d'un projet (k€ HT). Au-delà, on propose un découpage en lots. */
export const MAX_BUDGET = 50;

type Range = [number, number];

export const projectKinds = [
  { id: "app", label: "Application web métier", base: [12, 22] as Range },
  { id: "saas", label: "Produit SaaS (MVP)", base: [18, 30] as Range },
  { id: "intranet", label: "Intranet / extranet", base: [12, 24] as Range },
  { id: "crm", label: "CRM sur mesure", base: [15, 26] as Range },
  { id: "erp", label: "ERP / back-office", base: [22, 35] as Range },
  { id: "api", label: "Intégrations & API", base: [5, 12] as Range },
] as const;

export const userScales = [
  { id: "xs", label: "Moins de 20", factor: 1 },
  { id: "s", label: "20 à 100", factor: 1.05 },
  { id: "m", label: "100 à 500", factor: 1.12 },
  { id: "l", label: "Plus de 500", factor: 1.2 },
] as const;

export const modules = [
  { id: "roles", label: "Rôles, permissions & SSO", add: [2, 4] as Range },
  { id: "dashboards", label: "Tableaux de bord & reporting", add: [2, 5] as Range },
  { id: "workflows", label: "Workflows & circuits de validation", add: [3, 5] as Range },
  { id: "documents", label: "Gestion documentaire", add: [2, 4] as Range },
  { id: "billing", label: "Paiement & facturation", add: [3, 6] as Range },
  { id: "mobile", label: "Usage mobile / terrain (PWA)", add: [3, 6] as Range },
  { id: "notifications", label: "Notifications e-mail & SMS", add: [1, 2] as Range },
  { id: "i18n", label: "Multilingue", add: [1, 3] as Range },
] as const;

export const integrationCounts = [
  { id: "0", label: "Aucune", add: [0, 0] as Range },
  { id: "1-2", label: "1 à 2 outils", add: [3, 6] as Range },
  { id: "3-5", label: "3 à 5 outils", add: [6, 12] as Range },
  { id: "6+", label: "6 ou plus", add: [10, 18] as Range },
] as const;

export const migrations = [
  { id: "none", label: "Aucune reprise", add: [0, 0] as Range },
  { id: "simple", label: "Reprise simple (fichiers, tableurs)", add: [1, 3] as Range },
  { id: "complex", label: "Reprise complexe (ancien outil)", add: [3, 7] as Range },
] as const;

export const designLevels = [
  { id: "standard", label: "Interface sobre et efficace", factor: 1 },
  { id: "custom", label: "Design sur mesure poussé", factor: 1.1 },
] as const;

/** [À VALIDER] Capacité moyenne de production par semaine (k€), pour estimer une durée */
const WEEKLY_CAPACITY = 4;

export type EstimatorSelections = {
  kind: string;
  users: string;
  modules: string[];
  integrations: string;
  migration: string;
  design: string;
};

export const defaultSelections: EstimatorSelections = {
  kind: "",
  users: "s",
  modules: [],
  integrations: "0",
  migration: "none",
  design: "standard",
};

export type Estimate = {
  low: number;
  high: number;
  weeksLow: number;
  weeksHigh: number;
  /** Vrai si le périmètre dépasse le plafond : la fourchette porte sur une première version */
  phased: boolean;
  summary: string[];
};

const roundTo5 = (n: number) => Math.max(5, Math.round(n / 5) * 5);

/** Renvoie l'estimation, ou null si la sélection est incomplète ou invalide. */
export function computeEstimate(sel: EstimatorSelections): Estimate | null {
  const kind = projectKinds.find((k) => k.id === sel.kind);
  const users = userScales.find((u) => u.id === sel.users);
  const integ = integrationCounts.find((i) => i.id === sel.integrations);
  const migr = migrations.find((m) => m.id === sel.migration);
  const design = designLevels.find((d) => d.id === sel.design);
  if (!kind || !users || !integ || !migr || !design || !Array.isArray(sel.modules)) return null;

  const mods = modules.filter((m) => sel.modules.includes(m.id));
  let [low, high] = kind.base;
  for (const m of mods) {
    low += m.add[0];
    high += m.add[1];
  }
  low += integ.add[0] + migr.add[0];
  high += integ.add[1] + migr.add[1];
  const factor = users.factor * design.factor;
  low = roundTo5(low * factor);
  high = roundTo5(high * factor);

  // Plafond : au-delà, on livre une première version dans le budget, le reste en lots suivants.
  const phased = high > MAX_BUDGET;
  if (phased) {
    high = MAX_BUDGET;
    low = Math.min(low, MAX_BUDGET - 10);
  }

  return {
    low,
    high,
    weeksLow: Math.max(2, Math.ceil(low / WEEKLY_CAPACITY)),
    weeksHigh: Math.max(4, Math.ceil(high / WEEKLY_CAPACITY)),
    phased,
    summary: [
      `Projet : ${kind.label}`,
      `Utilisateurs : ${users.label}`,
      `Fonctionnalités : ${mods.length ? mods.map((m) => m.label).join(", ") : "socle uniquement"}`,
      `Intégrations : ${integ.label}`,
      `Reprise de données : ${migr.label}`,
      `Design : ${design.label}`,
      `Fourchette indicative : ${low} – ${high} k€ HT`,
      ...(phased ? ["Périmètre au-delà du plafond : première version dans ce budget, le reste en lots suivants"] : []),
    ],
  };
}

export function formatK(n: number) {
  return `${n.toLocaleString("fr-FR")} k€`;
}

export type Assessment = {
  level: "Essentiel" | "Intermédiaire" | "Avancé";
  levelText: string;
  weeksLow: number;
  weeksHigh: number;
  phased: boolean;
  approach: string;
};

/**
 * Diagnostic affiché au visiteur : complexité, durée et approche, sans aucun montant.
 * (Le chiffrage interne reste disponible pour l'équipe, dans le lead.)
 */
export function assessProject(sel: EstimatorSelections): Assessment | null {
  const e = computeEstimate(sel);
  if (!e) return null;
  const level = e.high <= 20 ? "Essentiel" : e.high <= 40 ? "Intermédiaire" : "Avancé";
  const levelText = {
    Essentiel: "Un périmètre resserré : une première version utilisable rapidement.",
    Intermédiaire: "Plusieurs modules et intégrations : un projet structuré en sprints.",
    Avancé: "Un périmètre riche : nous le découpons en lots pour livrer vite et sans risque.",
  }[level];
  const approach = e.phased
    ? "Première version centrée sur l’essentiel, puis des lots successifs au rythme de vos priorités."
    : "Cadrage court, maquettes validées, puis développement en sprints avec une démo à chaque étape.";
  return { level, levelText, weeksLow: e.weeksLow, weeksHigh: e.weeksHigh, phased: e.phased, approach };
}
