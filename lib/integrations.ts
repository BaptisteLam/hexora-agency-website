import { moreIntegrations } from "./integrations-more";
import type { FaqItem } from "./service-faq";

export type Integration = {
  slug: string;
  name: string;
  category: "CRM" | "ERP" | "Comptabilité" | "E-commerce" | "Collaboratif" | "Paiement" | "Signature";
  /** false = absente de la carte animée de /integrations */
  hub?: boolean;
  /** Ce qu'est l'outil, en une phrase */
  about: string;
  /** Mode d'intégration technique */
  method: string;
  /** Flux d'échange typiques */
  flows: { title: string; text: string }[];
  /** Autres intégrations souvent combinées */
  pairsWith: string[];
  faq: FaqItem[];
};

/**
 * [À relire] Pages intégrations (SEO programmatique).
 * Les noms d’outils sont des marques de leurs propriétaires respectifs ; Hexora n'en est pas partenaire
 * sauf mention contraire.
 */
export const integrations: Integration[] = [
  {
    slug: "hubspot",
    name: "HubSpot",
    category: "CRM",
    about: "Plateforme CRM et marketing utilisée pour la prospection, le suivi commercial et le service client.",
    method: "API REST publique et webhooks HubSpot, avec authentification OAuth ou clé d’application privée.",
    flows: [
      { title: "Contacts et sociétés", text: "Synchroniser contacts et comptes entre HubSpot et votre ERP ou application métier." },
      { title: "Transactions → commandes", text: "Créer automatiquement commande ou dossier dans l’ERP quand une transaction est gagnée." },
      { title: "Données de facturation", text: "Remonter factures et encours dans la fiche HubSpot pour vos commerciaux." },
      { title: "Formulaires et leads", text: "Envoyer les leads de vos applications et sites vers HubSpot avec leur provenance." },
    ],
    pairsWith: ["sage", "pennylane", "shopify"],
    faq: [
      {
        q: "Peut-on synchroniser HubSpot avec notre ERP dans les deux sens ?",
        a: "Oui. Nous définissons quel système fait foi pour chaque donnée, puis synchronisons dans les deux sens en évitant les doublons et les boucles.",
      },
      {
        q: "Les champs personnalisés HubSpot sont-ils pris en charge ?",
        a: "Oui, propriétés et objets personnalisés peuvent être lus et écrits via l’API.",
      },
    ],
  },
  {
    slug: "salesforce",
    name: "Salesforce",
    category: "CRM",
    about: "CRM très répandu dans les grandes entreprises et ETI, fortement personnalisable.",
    method: "API REST et Bulk de Salesforce, événements de plateforme pour les échanges en temps réel, authentification OAuth.",
    flows: [
      { title: "Comptes et opportunités", text: "Alimenter l’ERP ou vos outils métiers à partir des opportunités gagnées." },
      { title: "Catalogue et prix", text: "Pousser produits et tarifs depuis l’ERP pour des devis toujours à jour." },
      { title: "Vue client enrichie", text: "Afficher commandes, livraisons et factures issues d’autres systèmes dans Salesforce." },
      { title: "Applications métier connectées", text: "Construire des applications sur mesure qui lisent et écrivent dans Salesforce." },
    ],
    pairsWith: ["sap-business-one", "microsoft-365", "pennylane"],
    faq: [
      {
        q: "Faut-il développer dans Salesforce ou à côté ?",
        a: "Cela dépend du besoin : la configuration native suffit souvent ; une application externe connectée est préférable quand l’usage sort du cadre CRM ou concerne des utilisateurs sans licence.",
      },
      {
        q: "Comment gérer de gros volumes de données ?",
        a: "Avec l’API Bulk pour les traitements de masse et des synchronisations incrémentales pour le quotidien.",
      },
    ],
  },
  {
    slug: "pipedrive",
    name: "Pipedrive",
    category: "CRM",
    about: "CRM centré sur le pipeline commercial, apprécié des équipes de vente pour sa simplicité.",
    method: "API REST publique et webhooks Pipedrive, authentification OAuth ou jeton d’API.",
    flows: [
      { title: "Affaires gagnées → ERP", text: "Créer client, devis ou commande dans l’ERP dès qu’une affaire est gagnée." },
      { title: "Leads entrants", text: "Injecter les demandes de vos sites et outils dans le bon pipeline, avec leur source." },
      { title: "Informations de facturation", text: "Afficher encours et historique de facturation dans les fiches organisations." },
      { title: "Reporting consolidé", text: "Croiser données commerciales et financières dans un tableau de bord unique." },
    ],
    pairsWith: ["pennylane", "sage", "hubspot"],
    faq: [
      {
        q: "Peut-on connecter Pipedrive sans outil d’automatisation tiers ?",
        a: "Oui, une intégration directe par API est plus fiable et plus maîtrisée qu’un enchaînement d’automatisations no-code dès que les volumes augmentent.",
      },
      {
        q: "Les champs personnalisés sont-ils synchronisés ?",
        a: "Oui, les champs personnalisés sont accessibles via l’API et intégrés au mapping.",
      },
    ],
  },
  {
    slug: "odoo",
    name: "Odoo",
    category: "ERP",
    about: "ERP open source modulaire couvrant ventes, achats, stocks, comptabilité et production.",
    method: "API externe d’Odoo (XML-RPC / JSON-RPC) ou modules Odoo développés sur mesure selon le besoin.",
    flows: [
      { title: "Commandes e-commerce", text: "Importer les commandes de vos canaux de vente et mettre à jour les stocks." },
      { title: "Applications terrain", text: "Connecter une application métier sur mesure aux données Odoo." },
      { title: "Synchronisation CRM", text: "Aligner clients, devis et factures entre Odoo et votre CRM." },
      { title: "Reporting", text: "Extraire les données pour des tableaux de bord de pilotage dédiés." },
    ],
    pairsWith: ["shopify", "hubspot", "microsoft-365"],
    faq: [
      {
        q: "Faut-il développer un module Odoo ou une application à côté ?",
        a: "Un module convient pour étendre Odoo pour ses utilisateurs ; une application externe connectée est préférable pour des usages spécifiques, des utilisateurs externes ou une expérience très différente.",
      },
      {
        q: "L’intégration résiste-t-elle aux montées de version d’Odoo ?",
        a: "Nous isolons l’intégration derrière l’API externe et la testons à chaque montée de version pour limiter les impacts.",
      },
    ],
  },
  {
    slug: "sage",
    name: "Sage",
    category: "Comptabilité",
    about: "Éditeur de solutions de comptabilité, de gestion commerciale et de paie très présent chez les PME et ETI.",
    method:
      "Selon le produit et la version (Sage 100, Sage X3, solutions cloud) : API, connecteurs, accès à la base de données ou imports / exports automatisés.",
    flows: [
      { title: "Commandes et factures", text: "Transmettre les commandes de vos outils métier à la gestion commerciale Sage." },
      { title: "Écritures comptables", text: "Générer automatiquement les écritures à partir de vos applications." },
      { title: "Clients et articles", text: "Synchroniser référentiels clients et articles avec votre CRM ou e-commerce." },
      { title: "Encours et règlements", text: "Remonter encours et règlements vers vos commerciaux." },
    ],
    pairsWith: ["hubspot", "salesforce", "shopify"],
    faq: [
      {
        q: "Notre version de Sage est ancienne, est-ce un problème ?",
        a: "Pas nécessairement. Nous auditons votre installation pour choisir le mode d’échange adapté : API, connecteur ou échanges de fichiers fiabilisés.",
      },
      {
        q: "L’intégration est-elle compatible avec Sage hébergé chez un prestataire ?",
        a: "Oui, en accord avec votre hébergeur sur le mode d’accès retenu.",
      },
    ],
  },
  {
    slug: "cegid",
    name: "Cegid",
    category: "Comptabilité",
    about: "Éditeur de solutions de gestion : finance, comptabilité, paie, RH, retail et ERP.",
    method: "Selon la solution Cegid : API et web services fournis par l’éditeur, ou échanges de fichiers automatisés.",
    flows: [
      { title: "Données comptables", text: "Alimenter la comptabilité depuis vos applications métiers." },
      { title: "Paie et RH", text: "Transmettre éléments variables, temps et absences depuis vos outils terrain." },
      { title: "Référentiels", text: "Partager tiers, articles et analytique entre Cegid et vos autres outils." },
      { title: "Reporting", text: "Consolider données financières et opérationnelles dans un tableau de bord." },
    ],
    pairsWith: ["microsoft-365", "salesforce", "hubspot"],
    faq: [
      {
        q: "Pouvez-vous intégrer notre solution Cegid ?",
        a: "Oui, après identification de la solution et de la version utilisées, nous retenons le mode d’échange proposé par l’éditeur ou des échanges de fichiers fiabilisés.",
      },
      {
        q: "Les éléments de paie peuvent-ils venir d’une application terrain ?",
        a: "Oui : heures, primes et absences saisies sur le terrain peuvent être contrôlées puis transmises à la paie.",
      },
    ],
  },
  {
    slug: "sap-business-one",
    name: "SAP Business One",
    category: "ERP",
    about: "ERP de SAP destiné aux PME et filiales d’ETI : ventes, achats, stocks, production et finance.",
    method: "Service Layer (API REST / OData) de SAP Business One, ou DI API selon l’architecture en place.",
    flows: [
      { title: "Commandes clients", text: "Créer les commandes depuis un portail B2B, un CRM ou une boutique en ligne." },
      { title: "Stocks et disponibilités", text: "Exposer les stocks en temps réel à vos applications et à vos clients." },
      { title: "Production", text: "Remonter l’avancement des ordres de fabrication depuis l’atelier." },
      { title: "Données clients", text: "Synchroniser partenaires commerciaux et conditions avec le CRM." },
    ],
    pairsWith: ["salesforce", "shopify", "microsoft-365"],
    faq: [
      {
        q: "Faut-il passer par un intégrateur SAP ?",
        a: "Nous travaillons avec votre intégrateur si vous en avez un : il garde la main sur le paramétrage SAP, nous construisons les applications et les flux autour.",
      },
      {
        q: "Les échanges sont-ils en temps réel ?",
        a: "Ils peuvent l’être via le Service Layer, ou planifiés selon les volumes et la criticité des données.",
      },
    ],
  },
  {
    slug: "pennylane",
    name: "Pennylane",
    category: "Comptabilité",
    about: "Solution de comptabilité et de gestion financière collaboratif entre entreprise et expert-comptable.",
    method: "API publique Pennylane pour les factures, clients, fournisseurs et données comptables.",
    flows: [
      { title: "Facturation depuis vos outils", text: "Créer les factures clients dans Pennylane à partir de vos applications métier." },
      { title: "Clients et fournisseurs", text: "Synchroniser les tiers avec votre CRM ou votre ERP." },
      { title: "Suivi des encaissements", text: "Remonter l’état de paiement des factures dans vos outils commerciaux." },
      { title: "Pilotage financier", text: "Croiser données comptables et opérationnelles dans un tableau de bord." },
    ],
    pairsWith: ["hubspot", "pipedrive", "shopify"],
    faq: [
      {
        q: "Peut-on facturer depuis notre CRM vers Pennylane ?",
        a: "Oui, la facture est créée automatiquement dans Pennylane à partir des données du CRM, puis son statut de paiement remonte dans le CRM.",
      },
      {
        q: "Notre expert-comptable garde-t-il la main ?",
        a: "Oui, l’intégration alimente Pennylane sans changer le travail de l’expert-comptable dans l’outil.",
      },
    ],
  },
  {
    slug: "shopify",
    name: "Shopify",
    category: "E-commerce",
    about: "Plateforme e-commerce utilisée en B2C comme en B2B.",
    method: "API Admin de Shopify (GraphQL) et webhooks, via une application privée ou personnalisée.",
    flows: [
      { title: "Commandes → ERP", text: "Transmettre les commandes à l’ERP ou à l’entrepôt dès leur validation." },
      { title: "Stocks et prix", text: "Mettre à jour stocks et tarifs depuis l’ERP pour éviter les ventes en rupture." },
      { title: "Catalogue", text: "Publier les fiches produits depuis votre référentiel produit." },
      { title: "Clients B2B", text: "Synchroniser comptes, conditions et historiques avec le CRM." },
    ],
    pairsWith: ["odoo", "sage", "hubspot"],
    faq: [
      {
        q: "Peut-on synchroniser plusieurs boutiques Shopify avec un seul ERP ?",
        a: "Oui, chaque boutique est connectée au même référentiel, avec ses propres règles de prix et de stock si nécessaire.",
      },
      {
        q: "Les ruptures de stock sont-elles gérées en temps réel ?",
        a: "Les stocks peuvent être mis à jour à chaque mouvement côté ERP, ou à intervalles courts selon les volumes.",
      },
    ],
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    category: "Collaboratif",
    about: "Suite collaborative de Microsoft : Outlook, Teams, SharePoint, OneDrive et annuaire Entra ID.",
    method: "API Microsoft Graph et authentification unique via Microsoft Entra ID.",
    flows: [
      { title: "Authentification unique", text: "Connexion à vos applications avec les comptes Microsoft de vos collaborateurs." },
      { title: "Documents SharePoint", text: "Classer et retrouver automatiquement les documents produits par vos applications." },
      { title: "Notifications Teams", text: "Envoyer alertes et validations dans les canaux Teams de vos équipes." },
      { title: "Agenda et e-mails", text: "Créer des rendez-vous et envoyer des e-mails depuis vos outils métier." },
    ],
    pairsWith: ["salesforce", "sap-business-one", "cegid"],
    faq: [
      {
        q: "Nos collaborateurs peuvent-ils se connecter avec leur compte Microsoft ?",
        a: "Oui, via l’authentification unique Entra ID : pas de mot de passe supplémentaire, et les accès suivent les départs et arrivées.",
      },
      {
        q: "Peut-on intégrer une application dans Teams ?",
        a: "Oui, une application web peut être exposée sous forme d’onglet ou de bot dans Teams.",
      },
    ],
  },
  ...moreIntegrations,
];

export function getIntegration(slug: string) {
  return integrations.find((i) => i.slug === slug);
}
