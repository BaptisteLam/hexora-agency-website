import type { FaqItem } from "./service-faq";
import { glossaryDetails1 } from "./glossary-details/part1";
import { glossaryDetails2 } from "./glossary-details/part2";

/** Développement d'un terme du lexique, affiché sur sa page /lexique/[slug] */
export type GlossaryDetail = {
  /** Paragraphes d'explication, au-delà de la définition courte */
  details: string[];
  /** Exemples concrets en entreprise */
  examples: string[];
  /** Termes voisins (slugs de lib/glossary.ts) */
  related: string[];
  /** Cas d'usage liés (slugs de lib/solutions.ts) */
  solutions?: string[];
  /** Articles du journal (slugs) */
  guides: string[];
  faq: FaqItem[];
};

export const glossaryDetails: Record<string, GlossaryDetail> = { ...glossaryDetails1, ...glossaryDetails2 };
