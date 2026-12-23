import type { StaticImageData } from "next/image";
import api from "@/assets/images/api.webp";
import crm from "@/assets/images/crm.webp";
import erp from "@/assets/images/erp.webp";
import hero from "@/assets/images/hero.webp";
import intranet from "@/assets/images/intranet.webp";
import mobile from "@/assets/images/mobile.webp";
import saas from "@/assets/images/saas.webp";

/**
 * Captures d'interfaces de démonstration, créées pour Hexora (source : design/screens.html).
 * Données fictives. Libres de droits : à remplacer par de vraies captures de projets clients quand c'est possible.
 */
export type Screen = { src: StaticImageData; alt: string; caption: string };

export const screens = {
  hero: {
    src: hero,
    alt: "Tableau de pilotage d’une application métier : commandes, taux de service, activité, et application mobile d’intervention",
    caption: "Tableau de pilotage multi-sites et application d’intervention",
  },
  crm: {
    src: crm,
    alt: "CRM sur mesure : pipeline commercial en colonnes, de la qualification à l’affaire gagnée",
    caption: "CRM : pipeline commercial et relances",
  },
  erp: {
    src: erp,
    alt: "Back-office ERP : stocks multi-entrepôts, seuils de réapprovisionnement et mouvements récents",
    caption: "ERP : stocks multi-entrepôts",
  },
  intranet: {
    src: intranet,
    alt: "Intranet d’entreprise : actualités, applications, validations en attente et documents récents",
    caption: "Intranet : actualités, demandes et documents",
  },
  saas: {
    src: saas,
    alt: "Produit SaaS : gestion des utilisateurs, des rôles et de l’authentification unique",
    caption: "SaaS : organisations, rôles et SSO",
  },
  api: {
    src: api,
    alt: "Supervision des intégrations : flux entre CRM, boutique en ligne, ERP, comptabilité et entrepôt",
    caption: "Intégrations : supervision des flux en temps réel",
  },
  mobile: {
    src: mobile,
    alt: "Application terrain sur téléphone : liste des interventions et rapport d’intervention",
    caption: "Application terrain : interventions et rapports",
  },
} satisfies Record<string, Screen>;

/** Capture associée à chaque service (slug de lib/services.ts) */
export const screenByService: Record<string, Screen> = {
  "applications-web": screens.mobile,
  saas: screens.saas,
  "intranet-extranet": screens.intranet,
  crm: screens.crm,
  erp: screens.erp,
  "integrations-api": screens.api,
};

/** Galerie présentée sur l'accueil et la page Réalisations */
export const gallery: Screen[] = [screens.crm, screens.erp, screens.intranet, screens.saas, screens.api, screens.mobile];
