import type { Solution } from "../solutions";

/** [À relire] Cas d'usage : production, maintenance, qualité et traçabilité */
export const productionSolutions: Solution[] = [
  {
    slug: "suivi-de-production",
    name: "Application de suivi de production",
    short: "Suivi de production",
    family: "Production & qualité",
    service: "applications-web",
    screen: "hero",
    headline: "L’avancement réel de l’atelier, saisi au poste et visible partout.",
    intro:
      "Ordres de fabrication, pointage des opérations, quantités bonnes et rebuts, arrêts machines : une application de suivi de production simple à utiliser au poste, qui donne aux méthodes et à la direction des chiffres fiables.",
    signs: [
      "Les fiches suiveuses papier sont ressaisies le lendemain, avec des erreurs.",
      "Le retard d’un ordre de fabrication est découvert quand le client relance.",
      "Les causes d’arrêt et de rebut ne sont pas qualifiées, donc jamais traitées.",
      "Le temps réellement passé par opération ne remonte pas vers le chiffrage.",
    ],
    features: [
      { title: "Saisie au poste", text: "Écran tactile ou tablette : démarrage, fin d’opération, quantités et rebuts en quelques gestes." },
      { title: "Ordres de fabrication", text: "OF importés de l’ERP avec gamme, nomenclature et documents utiles au poste." },
      { title: "Arrêts et causes", text: "Déclaration des arrêts avec une liste de causes adaptée à chaque machine." },
      { title: "Indicateurs d’atelier", text: "Avancement des OF, taux de rebut et disponibilité par îlot, affichés en atelier." },
      { title: "Temps réels", text: "Temps passés par opération comparés aux temps de gamme, pour fiabiliser les devis." },
      { title: "Remontée vers l’ERP", text: "Déclarations de production et consommations renvoyées automatiquement à l’ERP." },
    ],
    data: ["Ordres de fabrication", "Gammes et opérations", "Postes et machines", "Déclarations de production", "Arrêts et rebuts", "Opérateurs"],
    firstRelease: [
      "Pointage des opérations au poste",
      "Déclaration des quantités et des rebuts",
      "Écran d’avancement des OF en cours",
    ],
    integrations: ["sap-business-one", "sage", "odoo"],
    sectors: [
      { sector: "industrie", text: "Fabrication à la commande ou en série, avec gammes et nomenclatures issues de l’ERP." },
      { sector: "agroalimentaire", text: "Production par lot, avec pesées, températures et enregistrements exigés par le plan de maîtrise sanitaire." },
    ],
    guides: ["industrie-suivi-de-production", "tableau-de-bord-pilotage-kpi", "automatiser-les-ressaisies"],
    related: ["gmao-maintenance-sur-mesure", "qualite-non-conformites", "tracabilite-des-lots"],
    faq: [
      {
        q: "Peut-on récupérer les données directement des machines ?",
        a: "Oui, lorsque les machines exposent leurs données (automates, capteurs, protocoles industriels). Sinon, la saisie au poste est conçue pour rester très rapide.",
      },
      {
        q: "L’application remplace-t-elle notre ERP ?",
        a: "Non. Elle complète l’ERP au plus près de l’atelier : l’ERP reste la référence pour les OF et les stocks, l’application en remonte le réalisé.",
      },
      {
        q: "Les opérateurs doivent-ils avoir un compte individuel ?",
        a: "Oui, mais l’identification peut se faire par badge ou par code court, pour ne pas ralentir la saisie.",
      },
    ],
  },
  {
    slug: "gmao-maintenance-sur-mesure",
    name: "GMAO sur mesure",
    short: "Maintenance (GMAO)",
    family: "Production & qualité",
    service: "applications-web",
    screen: "mobile",
    headline: "Une maintenance préventive tenue, et des pannes mieux comprises.",
    intro:
      "Parc d’équipements, plans de maintenance préventive, demandes d’intervention, pièces détachées et historique : une gestion de maintenance assistée par ordinateur construite autour de vos équipements et de vos équipes.",
    signs: [
      "Les maintenances préventives sont faites quand quelqu’un y pense.",
      "L’historique d’une machine se résume à la mémoire du technicien le plus ancien.",
      "Les demandes d’intervention arrivent oralement et ne sont pas priorisées.",
      "Une pièce critique manque au moment de la panne.",
    ],
    features: [
      { title: "Arborescence des équipements", text: "Sites, lignes, équipements et sous-ensembles, avec leurs documents et leur historique." },
      { title: "Préventif planifié", text: "Gammes de maintenance par calendrier ou par compteur, générées automatiquement." },
      { title: "Demandes d’intervention", text: "Déclaration depuis l’atelier avec photo, priorisation et suivi jusqu’à la clôture." },
      { title: "Bons de travail mobiles", text: "Consignes, check-lists et consignations de sécurité sur le mobile du technicien." },
      { title: "Pièces détachées", text: "Stock de pièces, seuils et pièces critiques par équipement." },
      { title: "Indicateurs de maintenance", text: "Temps moyens entre pannes et de réparation, part du préventif, coûts par équipement." },
    ],
    data: ["Équipements et compteurs", "Plans de maintenance", "Demandes et bons de travail", "Techniciens", "Pièces détachées", "Historique des pannes"],
    firstRelease: [
      "Inventaire des équipements et des documents",
      "Demandes d’intervention depuis l’atelier",
      "Planification du préventif de base",
    ],
    integrations: ["sap-business-one", "sage", "microsoft-365"],
    sectors: [
      { sector: "industrie", text: "Maintenance des lignes de production, avec consignations et arrêts planifiés." },
      { sector: "immobilier", text: "Maintenance technique des bâtiments : chauffage, ascenseurs, contrôles réglementaires." },
      { sector: "sante-medico-social", text: "Équipements et bâtiments des établissements, avec contrôles périodiques obligatoires." },
      { sector: "agroalimentaire", text: "Maintenance compatible avec les exigences d’hygiène et les nettoyages des lignes." },
    ],
    guides: ["industrie-maintenance-gmao", "sur-mesure-ou-logiciel-du-marche", "application-hors-ligne-terrain"],
    related: ["suivi-de-production", "application-gestion-interventions", "application-gestion-des-stocks"],
    faq: [
      {
        q: "Une GMAO sur mesure est-elle pertinente face aux solutions du marché ?",
        a: "Elle l’est quand vos équipements, vos règles de sécurité ou vos liens avec la production sortent du cadre standard. Sinon, nous vous orientons vers une solution existante.",
      },
      {
        q: "Peut-on déclencher le préventif à partir des compteurs machines ?",
        a: "Oui. Les compteurs peuvent être saisis ou remontés automatiquement, et déclencher les gammes au bon seuil.",
      },
      {
        q: "Peut-on reprendre notre historique de maintenance ?",
        a: "Oui. L’inventaire des équipements et l’historique sont repris depuis vos fichiers ou votre ancien outil.",
      },
    ],
  },
  {
    slug: "qualite-non-conformites",
    name: "Application qualité et non-conformités",
    short: "Qualité",
    family: "Production & qualité",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Chaque non-conformité tracée, analysée et réellement soldée.",
    intro:
      "Déclaration des non-conformités, analyse des causes, actions correctives, réclamations clients et audits : une application qualité qui fait vivre votre système de management au lieu de l’archiver.",
    signs: [
      "Les fiches de non-conformité restent ouvertes faute de relance.",
      "Les mêmes défauts reviennent parce que les causes ne sont pas analysées.",
      "La préparation d’un audit demande de rassembler des preuves dans plusieurs dossiers.",
      "Les réclamations clients et les non-conformités internes ne sont pas reliées.",
    ],
    features: [
      { title: "Déclaration simple", text: "Depuis l’atelier ou le bureau, avec photos, produit, lot et gravité." },
      { title: "Analyse des causes", text: "Méthodes adaptées à votre pratique : 5 pourquoi, Ishikawa, 8D." },
      { title: "Plans d’actions", text: "Actions correctives et préventives attribuées, datées, relancées et vérifiées." },
      { title: "Réclamations clients", text: "Réponse structurée au client et lien avec les non-conformités internes." },
      { title: "Audits", text: "Programme d’audits, grilles, constats et suivi des écarts." },
      { title: "Indicateurs qualité", text: "Non-conformités par type, coût de la non-qualité, délais de traitement." },
    ],
    data: ["Non-conformités", "Causes et analyses", "Actions correctives", "Réclamations clients", "Audits et constats", "Documents qualité"],
    firstRelease: [
      "Déclaration des non-conformités avec photos",
      "Plans d’actions avec relances automatiques",
      "Tableau de bord qualité",
    ],
    integrations: ["microsoft-365", "sap-business-one", "sage"],
    sectors: [
      { sector: "industrie", text: "Démarche ISO 9001 ou référentiels clients, avec rapports 8D pour les donneurs d’ordres." },
      { sector: "agroalimentaire", text: "Non-conformités produit et hygiène, rattachées aux lots et au plan de maîtrise sanitaire." },
      { sector: "sante-medico-social", text: "Déclaration et analyse des événements indésirables, dans une démarche d’amélioration continue." },
    ],
    guides: ["application-qualite-non-conformites", "workflow-validation-demandes", "journalisation-tracabilite"],
    related: ["tracabilite-des-lots", "suivi-de-production", "gestion-documentaire"],
    faq: [
      {
        q: "L’application aide-t-elle pour une certification ISO 9001 ?",
        a: "Elle facilite la tenue et la preuve des exigences (actions correctives, audits, maîtrise documentaire). La certification reste délivrée par un organisme certificateur.",
      },
      {
        q: "Peut-on produire des rapports 8D pour nos clients ?",
        a: "Oui. Le rapport est généré à partir des données saisies, dans le format attendu par vos donneurs d’ordres.",
      },
      {
        q: "Qui peut déclarer une non-conformité ?",
        a: "Tous les collaborateurs habilités, y compris en atelier depuis une tablette partagée. Les droits de traitement restent réservés aux responsables concernés.",
      },
    ],
  },
  {
    slug: "tracabilite-des-lots",
    name: "Application de traçabilité des lots",
    short: "Traçabilité",
    family: "Production & qualité",
    service: "erp",
    screen: "erp",
    headline: "Retrouver en quelques minutes d’où vient un lot et où il est parti.",
    intro:
      "Matières reçues, transformations, lots produits et expéditions : une application de traçabilité amont et aval qui vous permet de répondre vite à un client, à un audit ou à une alerte.",
    signs: [
      "Retrouver les clients livrés avec un lot donné demande de croiser plusieurs fichiers.",
      "Les numéros de lot fournisseurs ne sont pas reliés aux lots produits.",
      "Un exercice de rappel prendrait des jours.",
      "Les enregistrements de contrôle sont sur papier et difficiles à retrouver.",
    ],
    features: [
      { title: "Réception des lots", text: "Lot fournisseur, date limite et contrôles à réception saisis par scan." },
      { title: "Transformations", text: "Lots consommés et lots produits reliés à chaque étape de fabrication." },
      { title: "Expéditions", text: "Lots expédiés rattachés aux commandes et aux clients livrés." },
      { title: "Recherche amont et aval", text: "D’un lot fini vers ses matières, ou d’une matière vers tous les clients concernés." },
      { title: "Enregistrements de contrôle", text: "Températures, pesées et vérifications associées au lot, horodatées." },
      { title: "Exercice de rappel", text: "Liste des clients et quantités concernés exportable immédiatement." },
    ],
    data: ["Lots fournisseurs", "Lots produits", "Étapes de transformation", "Contrôles", "Expéditions", "Clients livrés"],
    firstRelease: [
      "Scan des lots à réception et à l’expédition",
      "Lien entre lots consommés et lots produits",
      "Recherche amont et aval d’un lot",
    ],
    integrations: ["sage", "sap-business-one", "odoo"],
    sectors: [
      { sector: "agroalimentaire", text: "Traçabilité exigée par la réglementation alimentaire et les référentiels clients." },
      { sector: "industrie", text: "Traçabilité des numéros de série et des composants, attendue par les donneurs d’ordres." },
      { sector: "distribution-negoce", text: "Lots et dates suivis du fournisseur jusqu’au client, avec retrait rapide en cas d’alerte." },
    ],
    guides: ["agroalimentaire-tracabilite", "journalisation-tracabilite", "qualite-des-donnees"],
    related: ["qualite-non-conformites", "application-gestion-des-stocks", "suivi-de-production"],
    faq: [
      {
        q: "Faut-il étiqueter différemment nos produits ?",
        a: "Pas forcément. Nous partons de vos étiquettes existantes ; un code-barres ou un QR code portant le numéro de lot facilite toutefois beaucoup la saisie.",
      },
      {
        q: "Peut-on tester un exercice de rappel avec l’application ?",
        a: "Oui. La recherche aval fournit la liste des clients, des quantités et des documents concernés, ce qui permet de chronométrer un exercice réel.",
      },
      {
        q: "L’application fonctionne-t-elle avec notre ERP ?",
        a: "Oui. Les articles, les commandes et les stocks restent dans l’ERP ; l’application ajoute la granularité lot et les enregistrements de terrain.",
      },
    ],
  },
];
