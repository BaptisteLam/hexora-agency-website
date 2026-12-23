import type { Solution } from "../solutions";

/** [À relire] Cas d'usage : portails et outils tournés vers les clients et les partenaires */
export const clientSolutions: Solution[] = [
  {
    slug: "portail-client",
    name: "Portail client sur mesure",
    short: "Portail client",
    family: "Clients & partenaires",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Un espace client qui répond aux questions avant qu’elles soient posées.",
    intro:
      "Commandes, factures, documents, demandes et suivi de dossier : un portail client connecté à vos outils internes, pour que vos clients trouvent seuls l’information et que vos équipes se concentrent sur les vrais sujets.",
    signs: [
      "Une grande partie des appels et e-mails concernent l’état d’une commande ou un duplicata de facture.",
      "Les documents sont envoyés en pièce jointe, et personne ne sait quelle version le client a reçue.",
      "Chaque client a son interlocuteur, et l’information s’arrête quand il est absent.",
      "Les demandes clients arrivent par tous les canaux et ne sont pas suivies.",
    ],
    features: [
      { title: "Suivi en temps réel", text: "État des commandes, dossiers ou projets, alimenté directement par vos outils internes." },
      { title: "Documents et factures", text: "Factures, contrats, certificats et rapports téléchargeables à tout moment." },
      { title: "Demandes suivies", text: "Formulaires adaptés à chaque type de demande, avec statut visible par le client." },
      { title: "Comptes multi-utilisateurs", text: "Plusieurs utilisateurs par client, avec des droits différents selon leur rôle." },
      { title: "Notifications utiles", text: "Message au client quand son dossier avance ou qu’un document l’attend." },
      { title: "Accès sécurisé", text: "Authentification forte, connexion unique possible avec l’annuaire du client." },
    ],
    data: ["Comptes clients et utilisateurs", "Commandes ou dossiers", "Factures et documents", "Demandes", "Notifications", "Droits d’accès"],
    firstRelease: [
      "Connexion sécurisée et suivi des commandes ou dossiers",
      "Téléchargement des factures et documents",
      "Formulaire de demande avec suivi du statut",
    ],
    integrations: ["sage", "salesforce", "hubspot", "pennylane"],
    sectors: [
      { sector: "services-b2b", text: "Suivi des missions, livrables et documents partagés avec les clients d’un cabinet." },
      { sector: "industrie", text: "Suivi des commandes, certificats de conformité et documentation technique." },
      { sector: "immobilier", text: "Espace propriétaire ou investisseur : relevés, documents et suivi des demandes." },
    ],
    guides: ["portail-client-b2b", "espace-client-self-service", "gestion-des-droits-roles", "authentification-mfa-passkeys"],
    related: ["portail-commandes-b2b", "gestion-sav-reclamations", "portail-locataires"],
    faq: [
      {
        q: "Le portail est-il connecté à notre ERP ou à notre CRM ?",
        a: "Oui, c’est ce qui le rend utile : les informations affichées viennent de vos outils internes, sans double saisie.",
      },
      {
        q: "Peut-on démarrer avec quelques clients seulement ?",
        a: "Oui. Ouvrir le portail à un groupe de clients pilotes permet d’ajuster les fonctionnalités avant de l’ouvrir à tous.",
      },
      {
        q: "Le portail peut-il porter nos couleurs ?",
        a: "Oui. Il reprend votre identité visuelle et peut être servi sur un sous-domaine de votre site.",
      },
    ],
  },
  {
    slug: "portail-commandes-b2b",
    name: "Portail de commande B2B",
    short: "Commande B2B",
    family: "Clients & partenaires",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Vos clients professionnels commandent seuls, à leurs conditions.",
    intro:
      "Catalogue, tarifs négociés, stocks disponibles, commandes récurrentes et suivi des livraisons : un portail de commande B2B relié à votre ERP, qui supprime la ressaisie des commandes reçues par e-mail ou par téléphone.",
    signs: [
      "Les commandes arrivent par e-mail, fax ou téléphone, et sont ressaisies dans l’ERP.",
      "Les erreurs de saisie de références ou de quantités génèrent des retours.",
      "Les clients demandent sans cesse la disponibilité et le délai d’un article.",
      "Chaque client a ses propres conditions tarifaires, difficiles à appliquer sans erreur.",
    ],
    features: [
      { title: "Catalogue par client", text: "Assortiment, conditionnements et références client propres à chaque compte." },
      { title: "Tarifs négociés", text: "Conditions tarifaires et remises de l’ERP appliquées automatiquement." },
      { title: "Disponibilité et délais", text: "Stock disponible et délai estimé affichés au moment de commander." },
      { title: "Commande rapide", text: "Saisie par référence, import de fichier, listes de commande récurrentes." },
      { title: "Validation interne", text: "Circuit d’approbation chez le client avant l’envoi de la commande." },
      { title: "Suivi et historique", text: "État des commandes, livraisons, factures et réassort depuis l’historique." },
    ],
    data: ["Clients et sites de livraison", "Catalogue et références", "Conditions tarifaires", "Stocks", "Commandes", "Livraisons et factures"],
    firstRelease: [
      "Catalogue et tarifs client issus de l’ERP",
      "Commande rapide par référence",
      "Transmission automatique des commandes à l’ERP",
    ],
    integrations: ["sap-business-one", "sage", "odoo", "cegid"],
    sectors: [
      { sector: "distribution-negoce", text: "Négoce multi-dépôts, avec tarifs par client et retrait ou livraison au choix." },
      { sector: "industrie", text: "Commandes de pièces de rechange et de consommables par les clients équipés." },
      { sector: "agroalimentaire", text: "Commandes des clients de la restauration et de la distribution, avec jours de livraison." },
    ],
    guides: ["negoce-portail-commandes-b2b", "portail-client-b2b", "synchroniser-crm-et-erp", "edi-echanges-commerciaux"],
    related: ["portail-client", "application-gestion-des-stocks", "configurateur-devis"],
    faq: [
      {
        q: "Quelle différence avec une boutique en ligne classique ?",
        a: "Un portail B2B gère des conditions propres à chaque client (tarifs, assortiment, validation, paiement à terme) et se branche sur l’ERP, là où une boutique grand public vise des prix publics.",
      },
      {
        q: "Les commandes arrivent-elles directement dans l’ERP ?",
        a: "Oui, après contrôle. Les commandes validées sont créées dans l’ERP, et les statuts de préparation et de livraison remontent dans le portail.",
      },
      {
        q: "Peut-on garder l’EDI pour nos grands comptes ?",
        a: "Oui. L’EDI reste en place pour les clients qui l’utilisent ; le portail couvre les autres.",
      },
    ],
  },
  {
    slug: "extranet-fournisseurs",
    name: "Extranet fournisseurs",
    short: "Extranet fournisseurs",
    family: "Clients & partenaires",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Un espace partagé avec vos fournisseurs, sans relances par e-mail.",
    intro:
      "Consultations, confirmations de commande, délais, documents de conformité et qualité : un extranet qui structure les échanges avec vos fournisseurs et sous-traitants.",
    signs: [
      "Les confirmations de commande et les délais sont suivis en relançant par e-mail.",
      "Les certificats et attestations des fournisseurs expirent sans que personne ne le voie.",
      "Les consultations sont envoyées en pièces jointes et comparées à la main.",
      "Les retards fournisseurs sont découverts à la réception.",
    ],
    features: [
      { title: "Commandes à confirmer", text: "Le fournisseur confirme quantités et délais en ligne, les écarts sont signalés." },
      { title: "Consultations", text: "Demandes de prix publiées, réponses déposées et comparées dans un même tableau." },
      { title: "Documents de conformité", text: "Attestations, certificats et assurances déposés, avec alerte avant expiration." },
      { title: "Prévisions partagées", text: "Besoins prévisionnels communiqués aux fournisseurs pour anticiper." },
      { title: "Qualité fournisseur", text: "Non-conformités, réclamations et plans d’actions partagés." },
      { title: "Évaluation", text: "Respect des délais et de la qualité suivi par fournisseur." },
    ],
    data: ["Fournisseurs et contacts", "Commandes et confirmations", "Consultations", "Documents de conformité", "Non-conformités", "Évaluations"],
    firstRelease: [
      "Confirmation des commandes et des délais en ligne",
      "Dépôt des documents avec alertes d’expiration",
      "Tableau des retards fournisseurs",
    ],
    integrations: ["sap-business-one", "sage", "microsoft-365"],
    sectors: [
      { sector: "industrie", text: "Sous-traitants et fournisseurs de composants, avec suivi des délais et de la qualité." },
      { sector: "btp", text: "Documents obligatoires des sous-traitants et suivi de leur validité." },
      { sector: "distribution-negoce", text: "Fournisseurs nombreux, confirmations de commande et dates de livraison." },
    ],
    guides: ["extranet-fournisseurs", "digitaliser-les-achats", "gestion-des-droits-roles"],
    related: ["gestion-des-achats", "qualite-non-conformites", "gestion-documentaire"],
    faq: [
      {
        q: "Les fournisseurs adhèrent-ils à ce type d’outil ?",
        a: "D’autant plus que l’outil leur fait gagner du temps : pas de compte compliqué, des actions simples et des notifications claires. Nous l’ouvrons d’abord aux fournisseurs principaux.",
      },
      {
        q: "Peut-on suivre les documents de vigilance des sous-traitants ?",
        a: "Oui. Chaque document a sa date de validité, avec relance automatique du fournisseur avant l’échéance.",
      },
      {
        q: "L’extranet est-il connecté à notre ERP ?",
        a: "Oui. Les commandes partent de l’ERP et les confirmations y reviennent.",
      },
    ],
  },
  {
    slug: "configurateur-devis",
    name: "Configurateur et outil de devis",
    short: "Configurateur de devis",
    family: "Clients & partenaires",
    service: "crm",
    screen: "crm",
    headline: "Des devis justes en quelques minutes, même pour des offres complexes.",
    intro:
      "Règles de compatibilité, options, calculs de prix et génération du document : un configurateur qui encode votre savoir-faire commercial et technique, pour vos commerciaux ou directement pour vos clients.",
    signs: [
      "Seuls quelques experts savent chiffrer une offre complexe sans erreur.",
      "Le chiffrage repose sur un tableur fragile que personne n’ose modifier.",
      "Des devis partent avec des combinaisons techniquement impossibles.",
      "Le délai de réponse aux demandes de prix fait perdre des affaires.",
    ],
    features: [
      { title: "Configuration guidée", text: "Choix successifs avec règles de compatibilité : seules les combinaisons possibles sont proposées." },
      { title: "Calcul du prix", text: "Grilles, options, remises et marges appliquées selon vos règles et le profil du client." },
      { title: "Document de devis", text: "Devis à votre charte, avec descriptif technique et visuels générés automatiquement." },
      { title: "Validation des remises", text: "Remise au-delà d’un seuil soumise à validation avant envoi." },
      { title: "Lien avec le CRM", text: "Devis rattaché à l’opportunité, suivi des relances et transformation en commande." },
      { title: "Version client", text: "Configurateur ouvert à vos clients ou distributeurs, avec leurs conditions." },
    ],
    data: ["Produits et options", "Règles de compatibilité", "Grilles de prix", "Clients et conditions", "Devis et versions", "Commandes"],
    firstRelease: [
      "Configuration guidée d’une gamme de produits",
      "Calcul du prix et document de devis",
      "Envoi du devis rattaché au CRM",
    ],
    integrations: ["hubspot", "salesforce", "pipedrive", "sage"],
    sectors: [
      { sector: "industrie", text: "Produits configurables (dimensions, options, finitions) avec nomenclature générée pour la fabrication." },
      { sector: "btp", text: "Chiffrage à partir de métrés et d’ouvrages types, avec bibliothèque de prix." },
      { sector: "services-b2b", text: "Offres de prestations composées de modules, avec règles de tarification par volume." },
    ],
    guides: ["configurateur-devis-en-ligne", "btp-devis-metres-application", "crm-sur-mesure-quand-le-choisir"],
    related: ["portail-commandes-b2b", "gestion-sav-reclamations", "tableau-de-bord-pilotage"],
    faq: [
      {
        q: "Le configurateur peut-il générer la nomenclature de fabrication ?",
        a: "Oui. La configuration validée peut produire la nomenclature et les données techniques transmises à l’ERP ou au bureau d’études.",
      },
      {
        q: "Qui maintient les règles et les prix ?",
        a: "Vos équipes, depuis une interface d’administration. Les règles courantes se modifient sans développement.",
      },
      {
        q: "Peut-on ouvrir le configurateur sur notre site ?",
        a: "Oui, en version publique simplifiée qui génère une demande de devis qualifiée, ou en version complète pour des clients identifiés.",
      },
    ],
  },
  {
    slug: "gestion-sav-reclamations",
    name: "Application de gestion du SAV et des réclamations",
    short: "SAV & réclamations",
    family: "Clients & partenaires",
    service: "crm",
    screen: "crm",
    headline: "Chaque demande client suivie de l’ouverture à la résolution.",
    intro:
      "Tickets, garanties, retours produits, interventions et réponses aux réclamations : une application de service après-vente qui donne à chacun l’historique complet du client et des délais de traitement maîtrisés.",
    signs: [
      "Les demandes SAV arrivent dans plusieurs boîtes e-mail et certaines restent sans réponse.",
      "Personne ne sait si un produit est encore sous garantie sans fouiller les factures.",
      "Les retours produits ne sont pas reliés à leur cause.",
      "Les délais de traitement ne sont pas mesurés.",
    ],
    features: [
      { title: "Tickets centralisés", text: "E-mail, formulaire, téléphone et portail réunis dans une même file de traitement." },
      { title: "Historique client et produit", text: "Achats, numéros de série, interventions et échanges précédents sur une seule fiche." },
      { title: "Garanties", text: "Statut de garantie calculé automatiquement à partir de la date de vente." },
      { title: "Retours produits", text: "Autorisation de retour, réception, diagnostic, réparation ou remplacement." },
      { title: "Délais et priorités", text: "Engagements de délai par type de demande, alertes avant dépassement." },
      { title: "Analyse des causes", text: "Motifs de réclamation classés pour alimenter la qualité et le développement produit." },
    ],
    data: ["Clients", "Produits et numéros de série", "Tickets et échanges", "Garanties", "Retours", "Motifs de réclamation"],
    firstRelease: [
      "File de tickets unique alimentée par e-mail et formulaire",
      "Fiche client avec historique d’achats et de demandes",
      "Suivi des délais de traitement",
    ],
    integrations: ["hubspot", "salesforce", "sage", "shopify"],
    sectors: [
      { sector: "industrie", text: "SAV d’équipements installés, avec pièces de rechange et interventions chez le client." },
      { sector: "distribution-negoce", text: "Retours et litiges de livraison traités avec le fournisseur concerné." },
      { sector: "immobilier", text: "Réclamations des acquéreurs ou des locataires, jusqu’à l’intervention de l’entreprise." },
    ],
    guides: ["application-sav-reclamations", "chatbot-service-client-ia", "espace-client-self-service"],
    related: ["portail-client", "application-gestion-interventions", "qualite-non-conformites"],
    faq: [
      {
        q: "Peut-on intégrer un assistant d’IA pour pré-traiter les demandes ?",
        a: "Oui. Il peut classer les demandes, extraire les informations utiles et proposer une réponse, validée par un conseiller avant envoi.",
      },
      {
        q: "Le SAV peut-il être relié à notre CRM existant ?",
        a: "Oui. Les tickets s’affichent sur la fiche client du CRM, et les données clients restent maintenues à un seul endroit.",
      },
      {
        q: "Nos clients peuvent-ils suivre leur demande ?",
        a: "Oui, par e-mail à chaque étape ou depuis un espace client qui affiche le statut de leurs demandes.",
      },
    ],
  },
  {
    slug: "portail-locataires",
    name: "Portail locataires et propriétaires",
    short: "Portail locataires",
    family: "Clients & partenaires",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Un espace qui simplifie la relation avec vos locataires et propriétaires.",
    intro:
      "Demandes d’intervention, documents, avis d’échéance, informations sur la résidence et suivi des dossiers : un portail relié à votre outil de gestion, qui désengorge le téléphone de vos gestionnaires.",
    signs: [
      "Les gestionnaires passent une grande partie de leur temps à répondre à des questions récurrentes.",
      "Les demandes d’intervention des locataires sont perdues entre téléphone et e-mail.",
      "Les propriétaires réclament régulièrement leurs relevés et documents.",
      "Les informations de résidence sont affichées sur papier dans les halls.",
    ],
    features: [
      { title: "Demandes d’intervention", text: "Déclaration avec photos, transmission au prestataire et suivi visible par le locataire." },
      { title: "Documents en ligne", text: "Bail, avis d’échéance, quittances, relevés et attestations disponibles à tout moment." },
      { title: "Informations résidence", text: "Actualités, travaux prévus et contacts utiles par immeuble." },
      { title: "Espace propriétaire", text: "Relevés de gestion, documents et suivi des travaux du bien." },
      { title: "Messagerie suivie", text: "Échanges rattachés au dossier, visibles par toute l’équipe de gestion." },
      { title: "Connexion à l’outil de gestion", text: "Données des baux et des comptes lues depuis votre outil métier existant." },
    ],
    data: ["Biens et résidences", "Locataires et propriétaires", "Baux et échéances", "Demandes et interventions", "Documents", "Messages"],
    firstRelease: [
      "Demandes d’intervention avec suivi",
      "Documents des locataires en ligne",
      "Actualités par résidence",
    ],
    integrations: ["microsoft-365", "pennylane", "sage"],
    sectors: [
      { sector: "immobilier", text: "Administration de biens, bailleurs et gestion de résidences, avec plusieurs profils d’utilisateurs." },
      { sector: "sante-medico-social", text: "Résidences avec services : informations et demandes des résidents et de leurs familles." },
    ],
    guides: ["immobilier-portail-locataires", "espace-client-self-service", "rgpd-application-metier"],
    related: ["portail-client", "application-gestion-interventions", "gestion-sav-reclamations"],
    faq: [
      {
        q: "Le portail se connecte-t-il à notre outil de gestion locative ?",
        a: "Oui, si celui-ci propose une API ou des exports réguliers. Les données des baux et des comptes y restent ; le portail les affiche.",
      },
      {
        q: "Les prestataires peuvent-ils mettre à jour les interventions ?",
        a: "Oui, depuis un accès dédié : prise en charge, date de passage, photos et clôture de l’intervention.",
      },
      {
        q: "Comment sont protégées les données des locataires ?",
        a: "Accès individuels sécurisés, droits limités à chaque profil, hébergement en Europe et durées de conservation définies avec vous.",
      },
    ],
  },
];
