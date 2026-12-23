import type { Integration } from "./integrations";

/**
 * [À relire] Intégrations ajoutées au lot 2 (SEO programmatique). Absentes de la carte animée de /integrations
 * pour la garder lisible. Les noms d’outils sont des marques de leurs propriétaires respectifs.
 */
export const moreIntegrations: Integration[] = [
  {
    slug: "microsoft-dynamics-365",
    name: "Microsoft Dynamics 365",
    category: "ERP",
    hub: false,
    about: "Suite de gestion de Microsoft, avec notamment Business Central pour la gestion des PME et des modules de relation client.",
    method: "API REST et OData de Dynamics 365, authentification OAuth via Microsoft Entra ID, événements pour les échanges en temps réel.",
    flows: [
      { title: "Commandes et factures", text: "Créer dans Business Central les commandes issues de vos portails et applications métier." },
      { title: "Articles, prix et stocks", text: "Publier catalogue, tarifs et disponibilités vers vos outils clients et terrain." },
      { title: "Applications terrain", text: "Relier une application d’intervention ou de chantier aux projets et ressources de Dynamics." },
      { title: "Données de pilotage", text: "Extraire ventes, achats et marges pour un tableau de bord consolidé." },
    ],
    pairsWith: ["microsoft-365", "salesforce", "shopify"],
    faq: [
      {
        q: "Faut-il développer une extension Business Central ou une application à côté ?",
        a: "Une extension convient pour enrichir le travail des utilisateurs de Business Central. Une application connectée est préférable pour des utilisateurs externes, terrain ou sans licence.",
      },
      {
        q: "L’authentification passe-t-elle par nos comptes Microsoft ?",
        a: "Oui. L’intégration utilise Microsoft Entra ID, et vos utilisateurs peuvent se connecter aux applications sur mesure avec leur compte habituel.",
      },
    ],
  },
  {
    slug: "sellsy",
    name: "Sellsy",
    category: "CRM",
    hub: false,
    about: "Solution française de gestion commerciale qui réunit CRM, devis, facturation et suivi des encaissements.",
    method: "API REST de Sellsy (v2) avec authentification OAuth 2, et webhooks pour être prévenu des changements.",
    flows: [
      { title: "Devis signés → production", text: "Déclencher la préparation ou le planning dès qu’un devis Sellsy est accepté." },
      { title: "Clients et contacts", text: "Synchroniser les sociétés et contacts avec votre portail client ou votre application métier." },
      { title: "Factures et encours", text: "Afficher factures et retards de paiement dans vos outils internes." },
      { title: "Catalogue", text: "Partager produits et tarifs entre Sellsy et vos outils de configuration." },
    ],
    pairsWith: ["pennylane", "microsoft-365", "yousign"],
    faq: [
      {
        q: "Peut-on générer des devis Sellsy depuis une autre application ?",
        a: "Oui. Un configurateur ou une application métier peut créer le devis dans Sellsy par API, qui reste l’outil de référence pour la facturation.",
      },
      {
        q: "Les webhooks Sellsy suffisent-ils pour synchroniser en temps réel ?",
        a: "Ils signalent les changements ; nous les complétons par une resynchronisation régulière pour ne rien perdre en cas d’incident.",
      },
    ],
  },
  {
    slug: "axonaut",
    name: "Axonaut",
    category: "ERP",
    hub: false,
    about: "Outil de gestion français pour TPE et PME : CRM, devis, factures, trésorerie et suivi des dépenses.",
    method: "API REST d’Axonaut avec clé d’API, pour lire et écrire sociétés, devis, factures et produits.",
    flows: [
      { title: "Clients et opportunités", text: "Créer sociétés et contacts depuis vos formulaires et outils métier." },
      { title: "Facturation automatique", text: "Générer les factures à partir des interventions ou temps validés dans votre application." },
      { title: "Produits et tarifs", text: "Aligner le catalogue entre Axonaut et votre boutique ou portail." },
      { title: "Tableaux de bord", text: "Croiser données de facturation et données opérationnelles." },
    ],
    pairsWith: ["shopify", "google-workspace", "qonto"],
    faq: [
      {
        q: "Axonaut peut-il rester l’outil de facturation avec une application métier sur mesure ?",
        a: "Oui. L’application gère l’opérationnel et transmet à Axonaut ce qui doit être facturé.",
      },
      {
        q: "L’API couvre-t-elle tous les objets ?",
        a: "Les principaux (sociétés, contacts, devis, factures, produits) sont accessibles ; nous vérifions la couverture exacte de vos besoins avant de nous engager.",
      },
    ],
  },
  {
    slug: "zoho-crm",
    name: "Zoho CRM",
    category: "CRM",
    hub: false,
    about: "CRM de la suite Zoho, utilisé par de nombreuses PME pour la prospection, le suivi des ventes et le service client.",
    method: "API REST de Zoho CRM avec authentification OAuth 2, notifications pour les changements d’enregistrements.",
    flows: [
      { title: "Leads et contacts", text: "Alimenter Zoho CRM depuis vos sites, portails et applications avec leur origine." },
      { title: "Affaires → commandes", text: "Créer la commande dans l’ERP ou l’outil métier quand l’affaire est gagnée." },
      { title: "Vue client enrichie", text: "Remonter commandes, livraisons et factures dans les fiches Zoho." },
      { title: "Service client", text: "Relier les demandes SAV de votre application aux comptes Zoho." },
    ],
    pairsWith: ["sage", "google-workspace", "shopify"],
    faq: [
      {
        q: "Les modules personnalisés Zoho sont-ils accessibles ?",
        a: "Oui, les modules et champs personnalisés sont exposés par l’API et intégrés au mapping.",
      },
      {
        q: "Zoho propose déjà des automatisations : pourquoi une intégration sur mesure ?",
        a: "Les automatisations natives couvrent les cas simples. Une intégration sur mesure se justifie pour des règles métier précises, des volumes importants ou des outils non connectés nativement.",
      },
    ],
  },
  {
    slug: "google-workspace",
    name: "Google Workspace",
    category: "Collaboratif",
    hub: false,
    about: "Suite collaborative de Google : Gmail, Agenda, Drive, Docs, Sheets et annuaire des utilisateurs.",
    method: "API Google (Directory, Drive, Calendar, Gmail, Sheets) avec OAuth 2 ou compte de service, connexion unique via Google.",
    flows: [
      { title: "Connexion unique", text: "Vos collaborateurs se connectent aux applications sur mesure avec leur compte Google." },
      { title: "Utilisateurs et groupes", text: "Créer et retirer les accès selon l’annuaire Google Workspace." },
      { title: "Agendas", text: "Publier interventions, réservations ou plannings dans Google Agenda." },
      { title: "Documents", text: "Classer automatiquement les documents produits par vos applications dans Drive." },
    ],
    pairsWith: ["hubspot", "pipedrive", "zoho-crm"],
    faq: [
      {
        q: "Peut-on remplacer un Google Sheets critique par une application ?",
        a: "Oui, en reprenant ses données et ses règles. L’application peut continuer à exporter vers Sheets les vues dont les équipes ont besoin.",
      },
      {
        q: "Les accès sont-ils coupés quand un collaborateur part ?",
        a: "Oui, si la connexion passe par Google : la suspension du compte Google coupe l’accès aux applications connectées.",
      },
    ],
  },
  {
    slug: "woocommerce",
    name: "WooCommerce",
    category: "E-commerce",
    hub: false,
    about: "Extension e-commerce de WordPress, très répandue pour les boutiques en ligne de PME.",
    method: "API REST de WooCommerce avec clés d’API, et webhooks sur les commandes, produits et clients.",
    flows: [
      { title: "Commandes → ERP", text: "Transmettre chaque commande à l’ERP ou à l’outil de préparation dès sa validation." },
      { title: "Stocks", text: "Mettre à jour les disponibilités de la boutique à partir de vos stocks réels." },
      { title: "Catalogue", text: "Publier produits, prix et fiches techniques depuis votre référentiel." },
      { title: "Suivi d’expédition", text: "Renvoyer statuts et numéros de suivi vers la commande du client." },
    ],
    pairsWith: ["sage", "odoo", "stripe"],
    faq: [
      {
        q: "WooCommerce peut-il tenir de gros volumes de commandes ?",
        a: "Oui, avec un hébergement adapté. Déporter la logique de gestion (stocks, préparation) dans des outils connectés allège aussi la boutique.",
      },
      {
        q: "Les webhooks WooCommerce sont-ils fiables ?",
        a: "Ils sont utiles mais peuvent manquer un événement ; nous ajoutons un rattrapage périodique par API.",
      },
    ],
  },
  {
    slug: "prestashop",
    name: "PrestaShop",
    category: "E-commerce",
    hub: false,
    about: "Solution e-commerce open source d’origine française, utilisée par de nombreux commerçants en Europe.",
    method: "Webservice PrestaShop (API XML ou JSON) avec clé d’accès, ou module développé sur mesure selon le besoin.",
    flows: [
      { title: "Commandes", text: "Importer les commandes dans l’ERP ou la gestion commerciale, sans ressaisie." },
      { title: "Stocks multi-entrepôts", text: "Synchroniser les quantités disponibles avec vos entrepôts." },
      { title: "Tarifs B2B", text: "Appliquer des prix par groupe de clients issus de votre ERP." },
      { title: "Clients", text: "Aligner les comptes clients avec votre CRM." },
    ],
    pairsWith: ["sage", "cegid", "stripe"],
    faq: [
      {
        q: "Webservice ou module PrestaShop : que choisir ?",
        a: "Le webservice suffit pour la plupart des synchronisations. Un module se justifie quand il faut modifier le comportement de la boutique elle-même.",
      },
      {
        q: "Peut-on gérer une boutique B2B avec PrestaShop ?",
        a: "Pour des besoins B2B simples, oui. Avec des conditions par client nombreuses, un portail de commande dédié relié à l’ERP est souvent plus adapté.",
      },
    ],
  },
  {
    slug: "stripe",
    name: "Stripe",
    category: "Paiement",
    hub: false,
    about: "Plateforme de paiement en ligne : cartes, prélèvements, abonnements et facturation récurrente.",
    method: "API REST de Stripe et webhooks signés, avec gestion des paiements, des abonnements et des remboursements.",
    flows: [
      { title: "Paiement en ligne", text: "Encaisser commandes, acomptes ou abonnements depuis vos applications et portails." },
      { title: "Abonnements SaaS", text: "Gérer offres, essais, changements de formule et relances de paiement." },
      { title: "Rapprochement comptable", text: "Transmettre paiements, frais et remboursements à la comptabilité." },
      { title: "Statuts en temps réel", text: "Mettre à jour la commande ou le compte client dès qu’un paiement aboutit ou échoue." },
    ],
    pairsWith: ["pennylane", "woocommerce", "hubspot"],
    faq: [
      {
        q: "Les données de carte transitent-elles par notre application ?",
        a: "Non. La saisie se fait dans les composants de Stripe, ce qui limite fortement le périmètre de conformité PCI DSS de votre application.",
      },
      {
        q: "Stripe gère-t-il l’authentification forte des paiements ?",
        a: "Oui. Les composants Stripe prennent en charge l’authentification 3-D Secure exigée en Europe.",
      },
    ],
  },
  {
    slug: "yousign",
    name: "Yousign",
    category: "Signature",
    hub: false,
    about: "Service européen de signature électronique, utilisé pour signer contrats, devis et documents RH.",
    method: "API REST de Yousign et webhooks pour suivre l’avancement des signatures.",
    flows: [
      { title: "Signature depuis l’application", text: "Envoyer un devis, un contrat ou un procès-verbal en signature sans quitter l’outil métier." },
      { title: "Suivi des signatures", text: "Mettre à jour le dossier dès qu’un signataire a signé ou refusé." },
      { title: "Archivage", text: "Classer automatiquement le document signé et sa preuve dans le bon dossier." },
      { title: "Circuits à plusieurs signataires", text: "Enchaîner signatures internes et externes dans l’ordre voulu." },
    ],
    pairsWith: ["sellsy", "hubspot", "microsoft-365"],
    faq: [
      {
        q: "Quel niveau de signature électronique choisir ?",
        a: "La signature simple suffit pour beaucoup de documents commerciaux ; la signature avancée ou qualifiée s’impose pour certains actes. Le choix dépend du document et du risque.",
      },
      {
        q: "Peut-on personnaliser l’expérience de signature ?",
        a: "Oui, la signature peut être intégrée dans votre application ou se faire par e-mail, selon le parcours voulu.",
      },
    ],
  },
  {
    slug: "qonto",
    name: "Qonto",
    category: "Paiement",
    hub: false,
    about: "Banque en ligne pour les entreprises, avec une API d’accès aux comptes et aux transactions.",
    method: "API Qonto avec authentification OAuth 2 ou clé d’API selon l’usage, pour lire comptes, transactions et justificatifs.",
    flows: [
      { title: "Rapprochement des encaissements", text: "Associer automatiquement les virements reçus aux factures de vos outils." },
      { title: "Justificatifs", text: "Rattacher les pièces produites par vos applications aux transactions." },
      { title: "Trésorerie", text: "Alimenter un tableau de bord de trésorerie avec les soldes et mouvements." },
      { title: "Alertes", text: "Prévenir les bonnes personnes à la réception d’un paiement attendu." },
    ],
    pairsWith: ["pennylane", "axonaut", "stripe"],
    faq: [
      {
        q: "L’intégration peut-elle effectuer des virements ?",
        a: "Techniquement, certaines opérations sont possibles, mais nous privilégions la lecture et le rapprochement, avec validation humaine de tout paiement sortant.",
      },
      {
        q: "Les données bancaires sont-elles protégées ?",
        a: "Accès limités au strict nécessaire, secrets chiffrés, journalisation des appels et aucune conservation de données sans besoin.",
      },
    ],
  },
  {
    slug: "slack",
    name: "Slack",
    category: "Collaboratif",
    hub: false,
    about: "Messagerie d’équipe organisée en canaux, très utilisée pour la coordination interne.",
    method: "API Web de Slack, webhooks entrants et applications Slack avec authentification OAuth.",
    flows: [
      { title: "Alertes métier", text: "Publier dans le bon canal les événements utiles : grosse commande, retard, incident." },
      { title: "Validations", text: "Approuver une demande ou une dépense directement depuis un message Slack." },
      { title: "Commandes rapides", text: "Interroger une application métier depuis Slack : stock, statut, planning." },
      { title: "Résumés", text: "Envoyer chaque matin un point sur les indicateurs clés." },
    ],
    pairsWith: ["hubspot", "google-workspace", "stripe"],
    faq: [
      {
        q: "Peut-on valider une demande depuis Slack sans ouvrir l’application ?",
        a: "Oui, avec des boutons d’action dans le message ; la décision est enregistrée dans l’application avec son auteur.",
      },
      {
        q: "Comment éviter de noyer les équipes sous les notifications ?",
        a: "En ne publiant que les événements qui demandent une action, dans des canaux dédiés, et en regroupant le reste dans des résumés.",
      },
    ],
  },
];
