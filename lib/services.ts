export type ServiceIconName = "app" | "layers" | "users" | "pipeline" | "grid" | "code";

export type Service = {
  slug: string;
  number: string;
  title: string;
  /** Titre court pour la navigation et le pied de page */
  shortTitle: string;
  icon: ServiceIconName;
  summary: string;
  description: string;
  tags: string[];
  headline: string;
  intro: string;
  deliverables: { title: string; text: string }[];
  useCases: string[];
};

export const services: Service[] = [
  {
    slug: "applications-web",
    number: "01",
    title: "Applications web",
    shortTitle: "Applications web",
    icon: "app",
    summary: "Des applications métier rapides, accessibles et pensées pour vos équipes.",
    description:
      "Outils métier, portails, tableaux de bord : des applications rapides, accessibles et maintenables, conçues autour des tâches réelles de vos équipes.",
    tags: ["Conception UX", "Front & back", "Tests automatisés", "Hébergement"],
    headline: "Des outils métier que vos équipes ont envie d’utiliser.",
    intro:
      "Tableurs partagés, outils vieillissants, process papier : nous remplaçons les outils qui freinent vos équipes par des applications web conçues autour de leur quotidien.",
    deliverables: [
      { title: "Conception UX/UI", text: "Ateliers utilisateurs, parcours, maquettes interactives validées avant le développement." },
      { title: "Développement front & back", text: "Interfaces rapides et accessibles, API robustes, base de données dimensionnée pour vos volumes." },
      { title: "Qualité", text: "Tests automatisés, revues de code et environnements de recette à chaque itération." },
      { title: "Mise en production", text: "Hébergement, supervision, sauvegardes et documentation de l’ensemble." },
    ],
    useCases: [
      "Portail de gestion des demandes internes",
      "Outil de planification des interventions terrain",
      "Tableau de bord de pilotage multi-sites",
      "Refonte d’un outil métier historique",
    ],
  },
  {
    slug: "saas",
    number: "02",
    title: "Produits SaaS",
    shortTitle: "SaaS",
    icon: "layers",
    summary: "Du MVP à la plateforme multi-clients : architecture, facturation, montée en charge.",
    description:
      "Du MVP à la plateforme multi-clients : authentification, abonnements, gestion des rôles, tableaux de bord et architecture prête à monter en charge.",
    tags: ["MVP", "Multi-tenant", "Paiement récurrent", "Scalabilité"],
    headline: "Votre produit SaaS, du MVP à l’échelle.",
    intro:
      "Vous avez une expertise métier et une idée de produit. Nous construisons la plateforme : un MVP rapide pour valider le marché, puis une architecture qui accompagne votre croissance.",
    deliverables: [
      { title: "Cadrage produit", text: "Priorisation des fonctionnalités, définition du MVP et de la feuille de route." },
      { title: "Socle SaaS", text: "Comptes, organisations, rôles et permissions, isolation des données par client." },
      { title: "Abonnements & facturation", text: "Offres, essais gratuits, paiement récurrent et factures automatiques." },
      { title: "Montée en charge", text: "Architecture cloud, observabilité, performances et sécurité suivies dans le temps." },
    ],
    useCases: [
      "Lancement d’un MVP pour valider une offre",
      "Transformation d’un outil interne en produit commercialisable",
      "Reprise et industrialisation d’une plateforme existante",
      "Ouverture d’une API publique pour vos clients",
    ],
  },
  {
    slug: "intranet-extranet",
    number: "03",
    title: "Intranet & extranet",
    shortTitle: "Intranet",
    icon: "users",
    summary: "Un espace de travail unifié pour vos collaborateurs, clients et partenaires.",
    description:
      "Un point d’entrée unique pour vos équipes, vos clients et vos partenaires : documents, annonces, workflows et accès sécurisés par profil.",
    tags: ["SSO", "Gestion documentaire", "Workflows"],
    headline: "Un seul point d’entrée pour toute votre organisation.",
    intro:
      "Informations dispersées, accès mal gérés, outils qui ne se parlent pas : nous construisons l’espace qui réunit vos collaborateurs, vos clients et vos partenaires.",
    deliverables: [
      { title: "Portail unifié", text: "Actualités, annuaire, documents et applications métier réunis au même endroit." },
      { title: "Accès sécurisés", text: "Authentification unique (SSO), droits par profil, journal des accès." },
      { title: "Workflows", text: "Demandes, validations et circuits d’approbation dématérialisés." },
      { title: "Espaces partenaires", text: "Extranet client ou fournisseur avec partage de documents et suivi." },
    ],
    useCases: [
      "Intranet groupe multi-filiales",
      "Extranet client avec suivi de commandes",
      "Portail fournisseurs et dépôt de documents",
      "Dématérialisation des demandes RH",
    ],
  },
  {
    slug: "crm",
    number: "04",
    title: "CRM sur mesure",
    shortTitle: "CRM",
    icon: "pipeline",
    summary: "Un suivi client qui épouse votre process commercial, pas l’inverse.",
    description:
      "Pipeline, fiches clients, relances, reporting : un CRM calé sur votre cycle de vente et connecté à vos outils existants.",
    tags: ["Pipeline", "Automatisations", "Reporting"],
    headline: "Un CRM qui suit votre façon de vendre.",
    intro:
      "Les CRM du marché imposent leur logique. Nous construisons le vôtre autour de votre cycle de vente, de vos données et de vos équipes commerciales.",
    deliverables: [
      { title: "Pipeline commercial", text: "Étapes, opportunités et prévisions à l’image de votre cycle de vente." },
      { title: "Vue client 360°", text: "Contacts, historique, devis, contrats et échanges centralisés." },
      { title: "Automatisations", text: "Relances, affectations et notifications sans saisie manuelle." },
      { title: "Reporting", text: "Tableaux de bord commerciaux en temps réel, exports et indicateurs sur mesure." },
    ],
    useCases: [
      "Remplacement d’un CRM générique mal adopté",
      "Suivi d’un cycle de vente long et complexe",
      "Gestion d’un réseau de distributeurs",
      "Connexion CRM ↔ ERP ↔ facturation",
    ],
  },
  {
    slug: "erp",
    number: "05",
    title: "ERP & back-office",
    shortTitle: "ERP",
    icon: "grid",
    summary: "Stocks, achats, facturation, RH : vos opérations dans un seul système.",
    description:
      "Stocks, achats, facturation, planification, RH : centralisez vos opérations dans un système unique, évolutif et auditable.",
    tags: ["Facturation", "Stocks", "Planification"],
    headline: "Vos opérations dans un seul système.",
    intro:
      "Quand les tableurs et les outils juxtaposés ne suffisent plus, nous concevons le back-office qui centralise vos opérations, module par module.",
    deliverables: [
      { title: "Modules métier", text: "Achats, stocks, production, facturation, RH : uniquement ce dont vous avez besoin." },
      { title: "Données fiables", text: "Un référentiel unique, des règles de gestion explicites et un historique auditable." },
      { title: "Déploiement progressif", text: "Mise en service module par module, sans interrompre votre activité." },
      { title: "Migration", text: "Reprise de vos données existantes, contrôlée et documentée." },
    ],
    useCases: [
      "Gestion de stocks multi-entrepôts",
      "Planification de production",
      "Facturation et suivi des encaissements",
      "Remplacement d’un ERP devenu trop rigide",
    ],
  },
  {
    slug: "integrations-api",
    number: "06",
    title: "Intégrations & API",
    shortTitle: "API",
    icon: "code",
    summary: "Connecter vos outils existants et automatiser les échanges de données.",
    description:
      "Connecteurs, API sur mesure, synchronisation de données : vos outils se parlent enfin, sans ressaisie.",
    tags: ["REST / GraphQL", "Webhooks", "Migration de données"],
    headline: "Vos outils se parlent enfin.",
    intro:
      "Ressaisies, exports manuels, données incohérentes d’un outil à l’autre : nous connectons votre système d’information pour que l’information circule seule.",
    deliverables: [
      { title: "API sur mesure", text: "REST ou GraphQL, documentées, versionnées et sécurisées." },
      { title: "Connecteurs", text: "Intégration avec vos outils existants : ERP, CRM, comptabilité, e-commerce." },
      { title: "Synchronisation", text: "Échanges temps réel par webhooks ou traitements planifiés, avec reprise sur erreur." },
      { title: "Migration de données", text: "Extraction, nettoyage et reprise de données entre systèmes." },
    ],
    useCases: [
      "Synchronisation CRM ↔ outil de facturation",
      "Connexion d’un site e-commerce à l’ERP",
      "API partenaire pour l’échange de commandes",
      "Automatisation de flux de reporting",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
