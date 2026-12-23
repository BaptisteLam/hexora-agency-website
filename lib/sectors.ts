import type { FaqItem } from "./service-faq";

export type Sector = {
  slug: string;
  name: string;
  /** Complément du titre : « Applications web sur mesure pour {forThe} » */
  forThe: string;
  headline: string;
  intro: string;
  challenges: { title: string; text: string }[];
  /** Ce que nous construisons, relié à un service (slug de lib/services.ts) */
  solutions: { service: string; title: string; text: string }[];
  /** Familles d'outils souvent rencontrées dans le secteur */
  tools: string[];
  /** Slugs de lib/integrations.ts pertinents */
  integrations: string[];
  /** Slugs d'articles du journal consacrés au secteur (maillage interne) */
  guides: string[];
  faq: FaqItem[];
};

/**
 * [À relire] Pages secteurs (SEO programmatique).
 * Chaque page doit rester réellement spécifique : enrichissez-les avec vos retours de terrain.
 */
export const sectors: Sector[] = [
  {
    slug: "industrie",
    name: "Industrie",
    forThe: "l’industrie",
    headline: "Des applications taillées pour l’atelier et le bureau d’études.",
    intro:
      "Ordres de fabrication sur papier, suivi de production dans des tableurs, données éclatées entre ERP, bureau d’études et qualité : nous construisons les outils qui relient l’atelier au reste de l’entreprise.",
    challenges: [
      { title: "Suivi de production", text: "Remonter l’avancement réel des ordres de fabrication sans ressaisie, au plus près des machines." },
      { title: "Traçabilité & qualité", text: "Tracer lots, non-conformités et actions correctives pour répondre aux audits clients et aux normes." },
      { title: "Planification", text: "Ordonnancer la charge atelier en tenant compte des capacités, des délais et des aléas." },
      { title: "Données dispersées", text: "Réconcilier ERP, GMAO, bureau d’études et tableurs pour piloter avec des chiffres fiables." },
    ],
    solutions: [
      { service: "applications-web", title: "Application de suivi atelier", text: "Saisie sur tablette au poste, pointage des opérations, déclaration des rebuts." },
      { service: "erp", title: "Module de planification", text: "Charge par îlot, glisser-déposer des OF, alertes de retard." },
      { service: "intranet-extranet", title: "Portail qualité", text: "Non-conformités, 8D, documents qualité et circuits de validation." },
      { service: "integrations-api", title: "Connexion à l’ERP", text: "Synchronisation des OF, nomenclatures et stocks avec votre ERP existant." },
    ],
    tools: ["ERP de production", "GMAO", "Outils de CAO / PDM", "Tableurs de suivi"],
    integrations: ["sap-business-one", "sage", "odoo", "microsoft-365"],
    guides: ["industrie-suivi-de-production", "industrie-maintenance-gmao", "application-qualite-non-conformites", "planification-des-ressources", "application-gestion-des-stocks"],
    faq: [
      {
        q: "Pouvez-vous développer une application utilisable sur tablette en atelier ?",
        a: "Oui. Nous concevons des interfaces adaptées au terrain : grandes zones tactiles, fonctionnement dégradé en cas de réseau instable, saisie minimale.",
      },
      {
        q: "Faut-il remplacer notre ERP de production ?",
        a: "Rarement. Le plus souvent, nous complétons l’ERP avec des outils métier connectés, là où il est trop rigide ou trop éloigné de l’atelier.",
      },
    ],
  },
  {
    slug: "btp",
    name: "BTP",
    forThe: "le BTP",
    headline: "Des outils de chantier qui suivent vos équipes sur le terrain.",
    intro:
      "Rapports de chantier, suivi des heures, achats, sous-traitance, situations de travaux : nous digitalisons les flux entre le terrain et le bureau pour que l’information remonte le jour même.",
    challenges: [
      { title: "Remontées terrain", text: "Collecter rapports, photos, heures et consommations directement depuis le chantier." },
      { title: "Suivi financier par chantier", text: "Comparer en continu le budget, les engagements et le réalisé de chaque affaire." },
      { title: "Coordination", text: "Partager plans, documents et planning avec conducteurs de travaux, sous-traitants et clients." },
      { title: "Multiplicité des outils", text: "Relier devis, comptabilité, paie et planification sans double saisie." },
    ],
    solutions: [
      { service: "applications-web", title: "Application chantier", text: "Rapports journaliers, photos géolocalisées, pointage des équipes, utilisable hors connexion." },
      { service: "erp", title: "Suivi d’affaires", text: "Budget, engagements, avancement et marge par chantier en temps réel." },
      { service: "intranet-extranet", title: "Extranet partenaires", text: "Partage de documents et suivi des interventions avec sous-traitants et maîtres d’ouvrage." },
      { service: "integrations-api", title: "Connexion à la comptabilité", text: "Remontée automatique des heures et des achats vers la paie et la comptabilité." },
    ],
    tools: ["Outils de devis et métré", "Comptabilité et paie", "Outils de planification", "Partage de plans"],
    integrations: ["sage", "cegid", "pennylane", "microsoft-365"],
    guides: ["btp-application-suivi-de-chantier", "btp-devis-metres-application", "application-gestion-interventions-terrain", "application-hors-ligne-terrain", "application-gestion-de-flotte"],
    faq: [
      {
        q: "L’application fonctionne-t-elle sans réseau sur le chantier ?",
        a: "Oui, nous concevons les applications terrain pour fonctionner hors connexion et synchroniser les données dès que le réseau revient.",
      },
      {
        q: "Peut-on suivre la rentabilité de chaque chantier ?",
        a: "Oui : en reliant devis, heures, achats et facturation, chaque affaire dispose de son tableau de bord budget / engagé / réalisé.",
      },
    ],
  },
  {
    slug: "logistique-transport",
    name: "Logistique & transport",
    forThe: "la logistique et le transport",
    headline: "Des flux physiques pilotés par des données fiables.",
    intro:
      "Commandes clients, entrepôts, tournées, transporteurs : quand chaque maillon a son outil, la visibilité se perd. Nous construisons les applications qui synchronisent vos flux et informent vos clients.",
    challenges: [
      { title: "Visibilité de bout en bout", text: "Savoir à tout instant où en est une commande, du stock à la livraison." },
      { title: "Échanges avec les partenaires", text: "Automatiser les échanges de commandes et de statuts avec clients, transporteurs et entrepôts." },
      { title: "Exploitation quotidienne", text: "Outiller l’affectation des tournées, la gestion des quais et des incidents." },
      { title: "Information client", text: "Offrir un suivi en ligne plutôt que répondre au téléphone." },
    ],
    solutions: [
      { service: "integrations-api", title: "Hub d’échanges", text: "API et webhooks pour recevoir les commandes et diffuser les statuts à vos partenaires." },
      { service: "applications-web", title: "Outil d’exploitation", text: "Planning des tournées, gestion des incidents, preuves de livraison." },
      { service: "intranet-extranet", title: "Portail client", text: "Suivi des expéditions, documents de transport et historique en libre-service." },
      { service: "erp", title: "Facturation des prestations", text: "Calcul automatique des prestations logistiques selon vos grilles tarifaires." },
    ],
    tools: ["WMS", "TMS", "ERP", "Portails transporteurs"],
    integrations: ["sap-business-one", "odoo", "shopify", "salesforce"],
    guides: ["logistique-application-transport-entrepot", "transport-suivi-livraisons-temps-reel", "application-gestion-de-flotte", "application-gestion-des-stocks", "edi-echanges-commerciaux"],
    faq: [
      {
        q: "Pouvez-vous vous connecter à notre WMS ou TMS existant ?",
        a: "Oui, dès lors qu’il expose une API, des échanges de fichiers ou une base accessible. Nous construisons les connecteurs et supervisons les échanges.",
      },
      {
        q: "Peut-on offrir un suivi de commande en ligne à nos clients ?",
        a: "Oui, via un portail client ou des notifications automatiques à chaque changement de statut.",
      },
    ],
  },
  {
    slug: "distribution-negoce",
    name: "Distribution & négoce",
    forThe: "la distribution et le négoce",
    headline: "Vendre plus, avec moins de ressaisie.",
    intro:
      "Catalogues volumineux, tarifs par client, commandes multicanales, réseau commercial itinérant : nous construisons les outils qui accélèrent la prise de commande et fiabilisent vos données produits.",
    challenges: [
      { title: "Prise de commande", text: "Permettre aux clients et aux commerciaux de commander vite, avec les bons tarifs et la disponibilité réelle." },
      { title: "Données produits", text: "Centraliser fiches, tarifs et conditions pour alimenter tous les canaux de vente." },
      { title: "Pilotage commercial", text: "Suivre l’activité des commerciaux, les opportunités et la rentabilité par client." },
      { title: "Multicanal", text: "Synchroniser e-commerce, ERP et CRM pour éviter ruptures et doublons." },
    ],
    solutions: [
      { service: "intranet-extranet", title: "Portail de commande B2B", text: "Catalogue, tarifs négociés, réassort et historique de commandes pour vos clients pros." },
      { service: "crm", title: "CRM terrain", text: "Visites, opportunités, objectifs et prise de commande depuis le terrain." },
      { service: "integrations-api", title: "Synchronisation multicanale", text: "Produits, stocks et commandes alignés entre ERP, CRM et boutique en ligne." },
      { service: "applications-web", title: "Outil de gestion tarifaire", text: "Conditions, remises et marges calculées et contrôlées en un seul endroit." },
    ],
    tools: ["ERP de gestion commerciale", "CRM", "Boutique en ligne", "Outils de données produits"],
    integrations: ["sage", "hubspot", "shopify", "pipedrive"],
    guides: ["negoce-portail-commandes-b2b", "reseau-franchise-outil-multi-sites", "portail-client-b2b", "configurateur-devis-en-ligne", "edi-echanges-commerciaux"],
    faq: [
      {
        q: "Un portail B2B peut-il reprendre nos tarifs par client ?",
        a: "Oui. Le portail lit vos conditions depuis l’ERP pour afficher à chaque client ses prix, remises et disponibilités.",
      },
      {
        q: "Nos commerciaux peuvent-ils prendre des commandes en visite ?",
        a: "Oui, avec une application mobile connectée à votre catalogue et transmise directement à l’ERP.",
      },
    ],
  },
  {
    slug: "sante-medico-social",
    name: "Santé & médico-social",
    forThe: "la santé et le médico-social",
    headline: "Des outils sobres pour des métiers exigeants.",
    intro:
      "Établissements, réseaux de soins, structures médico-sociales : vos équipes ont besoin d’outils simples, sécurisés et respectueux des données sensibles. Nous les concevons avec elles.",
    challenges: [
      { title: "Données sensibles", text: "Protéger des données personnelles et de santé avec une gestion stricte des accès." },
      { title: "Coordination des équipes", text: "Partager l’information entre sites, équipes de jour et de nuit, intervenants extérieurs." },
      { title: "Charge administrative", text: "Réduire le temps passé sur les plannings, les remontées d’activité et les reportings." },
      { title: "Adoption", text: "Proposer des interfaces utilisables par des équipes peu disponibles pour se former." },
    ],
    solutions: [
      { service: "intranet-extranet", title: "Intranet multi-établissements", text: "Procédures, actualités, documents et annuaire partagés entre sites." },
      { service: "applications-web", title: "Outils de coordination", text: "Plannings, transmissions et suivi d’activité pensés pour le terrain." },
      { service: "erp", title: "Gestion administrative", text: "Remontées d’activité, facturation et tableaux de bord de pilotage." },
      { service: "integrations-api", title: "Interopérabilité", text: "Échanges avec vos outils métiers existants, dans le respect de leurs règles d’accès." },
    ],
    tools: ["Outils métiers de l’établissement", "Outils RH et planning", "Messagerie et bureautique"],
    integrations: ["microsoft-365", "sage", "cegid"],
    guides: ["sante-medico-social-outils-numeriques", "rgpd-application-metier", "hebergement-application-cloud-souverain", "accessibilite-numerique-eaa-rgaa"],
    faq: [
      {
        q: "Où sont hébergées les données ?",
        a: "Nous retenons avec vous un hébergement adapté à la sensibilité des données traitées, en France ou dans l’Union européenne, y compris un hébergeur certifié pour les données de santé lorsque c’est requis.",
      },
      {
        q: "Comment gérez-vous les droits d’accès ?",
        a: "Par profil et par établissement, avec authentification forte et journalisation des consultations.",
      },
    ],
  },
  {
    slug: "services-b2b",
    name: "Services B2B",
    forThe: "les entreprises de services",
    headline: "Industrialiser vos prestations sans perdre le sur-mesure.",
    intro:
      "Cabinets, sociétés de conseil, prestataires de services : votre valeur est dans votre savoir-faire. Nous outillons la relation client, la production et la facturation pour que vos équipes s’y consacrent.",
    challenges: [
      { title: "Suivi des missions", text: "Piloter temps passé, avancement et rentabilité de chaque mission." },
      { title: "Relation client", text: "Partager documents, livrables et échanges avec vos clients dans un espace dédié." },
      { title: "Facturation", text: "Facturer au temps, au forfait ou à l’abonnement sans tableurs intermédiaires." },
      { title: "Productisation", text: "Transformer un savoir-faire récurrent en outil ou en offre SaaS." },
    ],
    solutions: [
      { service: "applications-web", title: "Outil de gestion des missions", text: "Temps, plannings, avancement et marge par mission et par client." },
      { service: "intranet-extranet", title: "Espace client", text: "Livrables, documents, validations et messagerie sécurisée." },
      { service: "saas", title: "Productisation", text: "Votre méthode transformée en plateforme vendue à vos clients." },
      { service: "crm", title: "CRM de prestations", text: "Prospection, propositions commerciales et renouvellements." },
    ],
    tools: ["CRM", "Outils de gestion des temps", "Comptabilité", "Suites collaboratives"],
    integrations: ["hubspot", "pennylane", "microsoft-365", "salesforce"],
    guides: ["services-b2b-cabinet-outil-interne", "suivi-des-temps-application", "espace-client-self-service", "workflow-validation-demandes", "gestion-documentaire-sur-mesure"],
    faq: [
      {
        q: "Pouvez-vous transformer notre méthode en service en ligne commercialisable ?",
        a: "Oui, c’est un cas fréquent : nous cadrons l’offre, construisons un MVP SaaS et l’industrialisons au rythme de vos premiers clients.",
      },
      {
        q: "L’outil peut-il générer nos factures ?",
        a: "Oui, à partir des temps ou des forfaits saisis, avec transmission à votre outil comptable.",
      },
    ],
  },
  {
    slug: "immobilier",
    name: "Immobilier",
    forThe: "l’immobilier",
    headline: "Des outils pour gérer les biens, les clients et les dossiers.",
    intro:
      "Gestion locative, promotion, administration de biens, property management : nous construisons les plateformes qui centralisent biens, contrats, interventions et échanges avec locataires et propriétaires.",
    challenges: [
      { title: "Suivi des dossiers", text: "Centraliser pièces, échéances et étapes de chaque dossier ou de chaque lot." },
      { title: "Relation locataires & propriétaires", text: "Offrir un espace en ligne pour les demandes, documents et paiements." },
      { title: "Interventions", text: "Suivre les demandes d’intervention jusqu’à leur clôture avec les prestataires." },
      { title: "Reporting", text: "Produire des tableaux de bord fiables pour les propriétaires et investisseurs." },
    ],
    solutions: [
      { service: "intranet-extranet", title: "Portail locataires & propriétaires", text: "Documents, demandes, suivi des interventions et historique." },
      { service: "crm", title: "CRM immobilier", text: "Prospects, mandats, visites et relances automatisées." },
      { service: "applications-web", title: "Gestion des interventions", text: "Tickets, affectation des prestataires, devis et clôture." },
      { service: "erp", title: "Back-office de gestion", text: "Lots, baux, échéances et reporting consolidé." },
    ],
    tools: ["Outils de gestion immobilière", "CRM", "Signature électronique", "Comptabilité"],
    integrations: ["salesforce", "hubspot", "pennylane", "microsoft-365"],
    guides: ["immobilier-portail-locataires", "espace-client-self-service", "gestion-documentaire-sur-mesure", "application-gestion-interventions-terrain"],
    faq: [
      {
        q: "Pouvez-vous intégrer notre outil de gestion existant ?",
        a: "Oui : le portail ou le CRM se branche sur votre outil de gestion pour afficher des données à jour, sans double saisie.",
      },
      {
        q: "Les locataires peuvent-ils déposer leurs demandes en ligne ?",
        a: "Oui, avec photos et suivi de l’avancement, et une notification à chaque étape.",
      },
    ],
  },
  {
    slug: "agroalimentaire",
    name: "Agroalimentaire",
    forThe: "l’agroalimentaire",
    headline: "Traçabilité, qualité et production dans un même flux.",
    intro:
      "Lots, DLC, contrôles qualité, commandes de la grande distribution : nous construisons les outils qui fiabilisent la traçabilité et fluidifient la production comme la relation commerciale.",
    challenges: [
      { title: "Traçabilité des lots", text: "Remonter de la matière première au produit fini, et inversement, en quelques secondes." },
      { title: "Contrôles qualité", text: "Dématérialiser les relevés, plans de contrôle et non-conformités." },
      { title: "Commandes clients", text: "Absorber les volumes et contraintes des commandes de la distribution." },
      { title: "Pilotage", text: "Suivre rendements, pertes et coûts de production en temps réel." },
    ],
    solutions: [
      { service: "applications-web", title: "Saisie qualité en atelier", text: "Relevés, contrôles et non-conformités sur tablette, avec alertes." },
      { service: "erp", title: "Traçabilité des lots", text: "Généalogie amont / aval des lots et rappels produits." },
      { service: "integrations-api", title: "Échanges avec la distribution", text: "Réception des commandes et envoi des documents logistiques automatisés." },
      { service: "intranet-extranet", title: "Portail fournisseurs", text: "Certificats, fiches techniques et audits centralisés." },
    ],
    tools: ["ERP agroalimentaire", "Outils qualité", "Échanges de données informatisés", "Balances et automates"],
    integrations: ["sap-business-one", "sage", "cegid", "odoo"],
    guides: ["agroalimentaire-tracabilite", "application-qualite-non-conformites", "industrie-suivi-de-production", "edi-echanges-commerciaux"],
    faq: [
      {
        q: "Pouvez-vous connecter les équipements de l’atelier ?",
        a: "Oui, lorsque les équipements exposent leurs données (fichiers, protocoles industriels, API), nous les intégrons pour éviter les saisies manuelles.",
      },
      {
        q: "La traçabilité peut-elle couvrir un rappel produit ?",
        a: "Oui, la généalogie des lots permet d’identifier en quelques secondes les clients et produits concernés.",
      },
    ],
  },
];

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
