import type { FaqItem } from "./service-faq";
import type { screens } from "./screens";
import { clientSolutions } from "./solutions/clients";
import { clientSolutions2 } from "./solutions/lot2-clients";
import { operationSolutions2 } from "./solutions/lot2-operations";
import { supportSolutions2 } from "./solutions/lot2-support";
import { operationSolutions } from "./solutions/operations";
import { productionSolutions } from "./solutions/production";
import { supportSolutions } from "./solutions/support";

export type SolutionFamily = "Opérations & logistique" | "Production & qualité" | "Clients & partenaires" | "Pilotage & fonctions support";

/**
 * Page « cas d'usage » (SEO programmatique) : une application métier précise, construite sur mesure.
 * Chaque page doit rester réellement spécifique : symptômes, fonctionnalités, données, premier lot et
 * déclinaisons par secteur propres au cas d'usage. Ne jamais y mettre de prix, de chiffre inventé ni de client.
 */
export type Solution = {
  slug: string;
  /** Nom de l'outil, ex. « Application de gestion des interventions » */
  name: string;
  /** Libellé court pour les listes et le fil d'Ariane */
  short: string;
  family: SolutionFamily;
  /** Service principal (slug de lib/services.ts) */
  service: string;
  screen: keyof typeof screens;
  headline: string;
  intro: string;
  /** Situations qui montrent que l'outil manque */
  signs: string[];
  features: { title: string; text: string }[];
  /** Données que l'application structure */
  data: string[];
  /** Périmètre d'un premier lot mis en production */
  firstRelease: string[];
  /** Slugs de lib/integrations.ts */
  integrations: string[];
  /** Ce qui change selon le secteur (slugs de lib/sectors.ts) */
  sectors: { sector: string; text: string }[];
  /** Slugs d'articles du journal */
  guides: string[];
  /** Autres cas d'usage proches (slugs) */
  related: string[];
  faq: FaqItem[];
};

export const solutionFamilies: SolutionFamily[] = [
  "Opérations & logistique",
  "Production & qualité",
  "Clients & partenaires",
  "Pilotage & fonctions support",
];

export const solutions: Solution[] = [
  ...operationSolutions,
  ...productionSolutions,
  ...clientSolutions,
  ...supportSolutions,
  ...operationSolutions2,
  ...clientSolutions2,
  ...supportSolutions2,
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}

/** Cas d'usage déclinés pour un secteur (slug de lib/sectors.ts) */
export function getSolutionsBySector(sector: string) {
  return solutions.filter((s) => s.sectors.some((x) => x.sector === sector));
}

/** Cas d'usage rattachés à un service (slug de lib/services.ts) */
export function getSolutionsByService(service: string) {
  return solutions.filter((s) => s.service === service);
}

/** Cas d'usage qui citent un article du journal parmi leurs guides */
export function getSolutionsByGuide(article: string) {
  return solutions.filter((s) => s.guides.includes(article));
}
