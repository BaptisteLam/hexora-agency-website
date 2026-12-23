/**
 * Lexique du développement d'applications métier : définitions courtes, citables par les moteurs de recherche
 * et les assistants d'IA (une phrase de définition, puis le contexte d'usage en entreprise).
 */
export type GlossaryTerm = {
  slug: string;
  term: string;
  /** Développé de l'acronyme, le cas échéant */
  full?: string;
  definition: string;
  context: string;
  /** Lien interne pertinent */
  link?: { href: string; label: string };
};

export const glossary: GlossaryTerm[] = [
  {
    slug: "api",
    term: "API",
    full: "Application Programming Interface",
    definition: "Une API est une interface qui permet à deux applications d’échanger des données de manière standardisée et sécurisée.",
    context: "En entreprise, les API relient l’ERP, le CRM, la comptabilité ou la boutique en ligne pour éviter les ressaisies. Une API bien conçue est documentée, versionnée et protégée par authentification.",
    link: { href: "/services/integrations-api", label: "Intégrations & API" },
  },
  {
    slug: "application-metier",
    term: "Application métier",
    definition: "Une application métier est un outil numérique conçu pour un processus précis d’une entreprise : planification, suivi d’interventions, contrôle qualité, gestion de demandes.",
    context: "Elle reprend le vocabulaire et les règles de gestion de l’entreprise. Sur mesure, elle remplace souvent des tableurs partagés ou des outils génériques contournés au quotidien.",
    link: { href: "/services/applications-web", label: "Applications web" },
  },
  {
    slug: "back-office",
    term: "Back-office",
    definition: "Le back-office désigne l’ensemble des outils internes qui servent à gérer l’activité, invisibles des clients : commandes, stocks, facturation, administration.",
    context: "Un back-office sur mesure centralise les opérations et alimente les interfaces visibles des clients (site, portail, application).",
    link: { href: "/services/erp", label: "ERP & back-office" },
  },
  {
    slug: "cahier-des-charges",
    term: "Cahier des charges",
    definition: "Le cahier des charges est le document qui décrit les besoins, les contraintes et les objectifs d’un projet avant sa réalisation.",
    context: "Pour une application métier, il n’a pas besoin d’être exhaustif : décrire les utilisateurs, les processus actuels, les irritants et les outils existants suffit à démarrer le cadrage.",
    link: { href: "/ressources/cahier-des-charges", label: "Modèle de cahier des charges" },
  },
  {
    slug: "cadrage",
    term: "Cadrage",
    definition: "Le cadrage est la phase qui précède le développement : elle fixe le périmètre, les priorités, le planning et les risques d’un projet.",
    context: "Il s’appuie sur des ateliers avec les utilisateurs et la cartographie de l’existant. Un bon cadrage évite la majorité des dérives de délai et de budget.",
    link: { href: "/methode", label: "Notre méthode" },
  },
  {
    slug: "ci-cd",
    term: "CI/CD",
    full: "Intégration et déploiement continus",
    definition: "La CI/CD est un ensemble de pratiques qui automatisent les tests et la mise en ligne de chaque modification du code.",
    context: "Chaque changement est vérifié automatiquement avant d’être déployé, ce qui permet de livrer souvent avec un risque d’erreur réduit.",
  },
  {
    slug: "crm",
    term: "CRM",
    full: "Customer Relationship Management",
    definition: "Un CRM est un outil de gestion de la relation client qui centralise contacts, échanges, opportunités commerciales, devis et historique.",
    context: "Un CRM sur mesure reprend exactement le cycle de vente de l’entreprise et se connecte à l’ERP pour éviter la double saisie, première cause d’abandon d’un CRM.",
    link: { href: "/services/crm", label: "CRM sur mesure" },
  },
  {
    slug: "design-system",
    term: "Design system",
    definition: "Un design system est une bibliothèque de composants d’interface, de règles visuelles et de bonnes pratiques partagée par toute une application.",
    context: "Il garantit la cohérence des écrans et accélère le développement des nouvelles fonctionnalités.",
  },
  {
    slug: "dette-technique",
    term: "Dette technique",
    definition: "La dette technique désigne l’ensemble des raccourcis pris dans le code qui rendent les évolutions futures plus lentes et plus risquées.",
    context: "Elle s’accumule quand on livre vite sans tests ni relecture. Elle se rembourse par une refonte progressive, idéalement intégrée à chaque sprint.",
  },
  {
    slug: "erp",
    term: "ERP",
    full: "Enterprise Resource Planning",
    definition: "Un ERP est un système de gestion intégré qui centralise les opérations d’une entreprise : achats, stocks, production, ventes et facturation.",
    context: "Un ERP sur mesure couvre uniquement les modules utiles, avec les règles de gestion propres à l’entreprise, et se construit module par module sans arrêter l’activité.",
    link: { href: "/services/erp", label: "ERP & back-office" },
  },
  {
    slug: "extranet",
    term: "Extranet",
    definition: "Un extranet est un espace en ligne sécurisé ouvert aux clients, fournisseurs ou partenaires d’une entreprise.",
    context: "Il permet par exemple de suivre ses commandes, télécharger des documents ou déposer une demande sans passer par le téléphone.",
    link: { href: "/services/intranet-extranet", label: "Intranet & extranet" },
  },
  {
    slug: "hebergement-souverain",
    term: "Hébergement en Europe",
    definition: "L’hébergement en Europe consiste à stocker les données et faire tourner les applications sur des serveurs situés dans l’Union européenne.",
    context: "Il facilite la conformité au RGPD et répond aux exigences de nombreuses directions des systèmes d’information.",
  },
  {
    slug: "integration",
    term: "Intégration",
    definition: "Une intégration est une connexion automatisée entre deux outils pour que les données circulent sans ressaisie.",
    context: "Une intégration fiable prévoit les erreurs, les doublons, les reprises et la supervision des échanges.",
    link: { href: "/integrations", label: "Intégrations" },
  },
  {
    slug: "intranet",
    term: "Intranet",
    definition: "Un intranet est un portail interne réservé aux collaborateurs d’une entreprise : actualités, annuaire, documents, démarches et accès aux applications.",
    context: "Connecté à Microsoft 365 ou Google Workspace, il offre une connexion unique et devient la porte d’entrée du quotidien.",
    link: { href: "/services/intranet-extranet", label: "Intranet & extranet" },
  },
  {
    slug: "maquette-interactive",
    term: "Maquette interactive",
    definition: "Une maquette interactive est une simulation cliquable des écrans d’une application, réalisée avant le développement.",
    context: "Elle permet aux futurs utilisateurs de tester les parcours et de corriger les erreurs de conception au moment où elles coûtent le moins cher.",
  },
  {
    slug: "mode-hors-ligne",
    term: "Mode hors ligne",
    definition: "Le mode hors ligne permet d’utiliser une application sans connexion internet, les données étant synchronisées au retour du réseau.",
    context: "Indispensable sur les chantiers, en entrepôt ou en zone rurale, il conditionne l’adoption des applications terrain.",
  },
  {
    slug: "mvp",
    term: "MVP",
    full: "Minimum Viable Product",
    definition: "Un MVP est la première version d’un produit, limitée aux fonctionnalités essentielles, mise entre les mains de vrais utilisateurs pour valider le besoin.",
    context: "Il réduit le risque d’investir dans des fonctionnalités inutiles. Ses fondations techniques doivent toutefois permettre la croissance.",
    link: { href: "/services/saas", label: "Produits SaaS" },
  },
  {
    slug: "multi-tenant",
    term: "Multi-tenant",
    definition: "Une architecture multi-tenant permet à une même application de servir plusieurs clients, chacun avec ses données strictement isolées.",
    context: "C’est le socle de la plupart des produits SaaS. L’isolation des données se conçoit dès la première ligne de code.",
  },
  {
    slug: "propriete-du-code",
    term: "Propriété du code source",
    definition: "La propriété du code source garantit au client le droit d’utiliser, de modifier et de faire évoluer l’application développée pour lui.",
    context: "Elle évite la dépendance à un prestataire : le client peut reprendre la main ou confier la maintenance à une autre équipe.",
  },
  {
    slug: "recette",
    term: "Recette",
    definition: "La recette est la phase de vérification d’une application par le client avant sa mise en production.",
    context: "Un environnement de recette accessible en continu permet de tester chaque fonctionnalité dès qu’elle est terminée, plutôt qu’en bloc à la fin.",
  },
  {
    slug: "reversibilite",
    term: "Réversibilité",
    definition: "La réversibilité est la capacité pour un client de récupérer son application, ses données et sa documentation pour changer de prestataire.",
    context: "Elle se prévoit contractuellement et techniquement : code standard, documentation à jour, accès transmis.",
  },
  {
    slug: "rgpd",
    term: "RGPD",
    full: "Règlement général sur la protection des données",
    definition: "Le RGPD est le règlement européen qui encadre la collecte et le traitement des données personnelles.",
    context: "Une application conforme minimise les données collectées, sécurise les accès, documente les traitements et permet l’exercice des droits des personnes.",
  },
  {
    slug: "saas",
    term: "SaaS",
    full: "Software as a Service",
    definition: "Un SaaS est une application accessible en ligne sur abonnement, hébergée par son éditeur et utilisée par plusieurs clients.",
    context: "C’est le modèle idéal pour transformer un savoir-faire métier en offre récurrente. Il repose sur une architecture multi-tenant et une facturation automatisée.",
    link: { href: "/services/saas", label: "Produits SaaS" },
  },
  {
    slug: "sprint",
    term: "Sprint",
    definition: "Un sprint est une période courte et fixe, souvent de deux semaines, au terme de laquelle une version utilisable du produit est présentée.",
    context: "Les sprints permettent au client de voir le produit avancer, de réorienter les priorités et de limiter l’effet tunnel.",
    link: { href: "/methode", label: "Notre méthode" },
  },
  {
    slug: "sso",
    term: "SSO",
    full: "Single Sign-On",
    definition: "Le SSO, ou authentification unique, permet de se connecter à plusieurs applications avec un seul compte, souvent celui de Microsoft ou Google.",
    context: "Il simplifie la vie des utilisateurs et renforce la sécurité : la désactivation d’un compte coupe tous les accès à la fois.",
  },
  {
    slug: "sur-mesure",
    term: "Développement sur mesure",
    definition: "Le développement sur mesure consiste à concevoir une application spécifiquement pour les besoins d’une entreprise, plutôt qu’adapter une solution du marché.",
    context: "Il se justifie lorsque les processus sont un avantage concurrentiel ou sortent des standards. Pour les besoins standard, une solution du marché bien connectée reste souvent préférable.",
    link: { href: "/comparatifs", label: "Comparatifs" },
  },
  {
    slug: "tests-automatises",
    term: "Tests automatisés",
    definition: "Les tests automatisés sont des programmes qui vérifient en continu que l’application fonctionne comme prévu.",
    context: "Ils détectent les régressions avant la mise en production et permettent de faire évoluer l’application sans crainte.",
  },
  {
    slug: "ux",
    term: "UX",
    full: "User Experience",
    definition: "L’UX, ou expérience utilisateur, désigne la qualité de l’interaction entre une personne et une application : facilité, rapidité, clarté.",
    context: "Dans un outil métier, une bonne UX se mesure en temps gagné et en erreurs évitées. Elle conditionne l’adoption.",
  },
  {
    slug: "webhook",
    term: "Webhook",
    definition: "Un webhook est un message envoyé automatiquement par une application à une autre lorsqu’un événement se produit.",
    context: "Il permet des synchronisations en temps réel : une commande créée en ligne déclenche immédiatement sa création dans l’ERP.",
  },
  {
    slug: "ia-generative",
    term: "IA générative",
    definition: "L’IA générative regroupe les modèles capables de produire du texte, des résumés ou des réponses à partir d’instructions en langage naturel.",
    context: "Intégrée à une application métier, elle peut lire des documents, trier des demandes ou interroger des données, sous le contrôle d’un humain et avec les droits d’accès existants.",
  },
  {
    slug: "gmao",
    term: "GMAO",
    full: "Gestion de maintenance assistée par ordinateur",
    definition: "Une GMAO est un outil qui organise la maintenance des équipements : inventaire du parc, maintenance préventive, demandes d’intervention, pièces détachées et historique.",
    context: "Elle fait passer la maintenance d’un mode réactif, où l’on répare ce qui casse, à un mode planifié, où l’on prévient les pannes.",
    link: { href: "/solutions/gmao-maintenance-sur-mesure", label: "GMAO sur mesure" },
  },
  {
    slug: "pwa",
    term: "PWA",
    full: "Progressive Web App",
    definition: "Une PWA est une application web qui s’installe sur un téléphone ou un ordinateur comme une application classique, sans passer par les stores.",
    context: "Elle fonctionne hors ligne, peut envoyer des notifications et se met à jour automatiquement. Pour la plupart des applications métier mobiles, elle évite de développer deux applications natives.",
  },
  {
    slug: "no-code",
    term: "No-code",
    definition: "Le no-code désigne les outils qui permettent de créer des applications ou des automatisations par configuration visuelle, sans écrire de code.",
    context: "Il convient bien aux besoins simples et aux prototypes. Ses limites apparaissent avec le volume de données, les règles complexes, la sécurité et la dépendance à l’éditeur.",
    link: { href: "/comparatifs/no-code-ou-developpement-sur-mesure", label: "No-code ou sur mesure" },
  },
  {
    slug: "low-code",
    term: "Low-code",
    definition: "Le low-code désigne les plateformes de développement qui combinent des briques visuelles préconstruites et du code pour les cas particuliers.",
    context: "Il accélère la création d’applications internes, au prix d’une dépendance à la plateforme et de licences souvent calculées par utilisateur.",
  },
  {
    slug: "workflow",
    term: "Workflow",
    definition: "Un workflow est l’enchaînement automatisé des étapes d’un processus : qui fait quoi, dans quel ordre et selon quelles conditions.",
    context: "Dans une application métier, il porte les circuits de validation, les relances et les actions déclenchées automatiquement à chaque étape.",
    link: { href: "/solutions/workflow-validation-demandes", label: "Workflows de validation" },
  },
  {
    slug: "portail-client",
    term: "Portail client",
    definition: "Un portail client est un espace en ligne sécurisé où les clients d’une entreprise consultent leurs informations et effectuent des démarches en autonomie.",
    context: "Suivi des commandes, factures, documents et demandes : il réduit les sollicitations répétitives et améliore la relation client.",
    link: { href: "/solutions/portail-client", label: "Portail client sur mesure" },
  },
  {
    slug: "edi",
    term: "EDI",
    full: "Échange de données informatisé",
    definition: "L’EDI est l’échange automatisé de documents commerciaux (commandes, avis d’expédition, factures) entre les systèmes de deux entreprises, dans un format normalisé.",
    context: "Très répandu avec la grande distribution et l’industrie, il supprime la ressaisie des documents échangés avec les partenaires.",
  },
  {
    slug: "rag",
    term: "RAG",
    full: "Retrieval-Augmented Generation",
    definition: "Le RAG est une technique qui permet à une IA générative de répondre à partir des documents d’une entreprise, en recherchant d’abord les passages pertinents.",
    context: "La réponse s’appuie sur des sources citées plutôt que sur la seule mémoire du modèle, ce qui limite les erreurs et permet de respecter les droits d’accès.",
  },
  {
    slug: "mcp",
    term: "MCP",
    full: "Model Context Protocol",
    definition: "Le MCP est un protocole ouvert qui standardise la façon dont un assistant d’IA se connecte à des outils et à des sources de données.",
    context: "Il permet d’exposer les fonctions d’une application métier à un assistant d’IA de façon contrôlée, avec des droits définis.",
  },
  {
    slug: "facturation-electronique",
    term: "Facturation électronique",
    definition: "La facturation électronique est l’émission, la transmission et la réception de factures dans un format structuré, via une plateforme agréée.",
    context: "En France, toutes les entreprises assujetties à la TVA doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026 ; l’obligation d’émission s’étend progressivement jusqu’en 2027.",
  },
  {
    slug: "mfa",
    term: "MFA",
    full: "Multi-Factor Authentication",
    definition: "La MFA, ou authentification multifacteur, exige au moins deux preuves d’identité pour se connecter : un mot de passe et un code, une clé ou une biométrie.",
    context: "Elle bloque la grande majorité des connexions frauduleuses liées à des mots de passe volés et devient une exigence courante des clients et des assureurs.",
  },
  {
    slug: "tma",
    term: "TMA",
    full: "Tierce maintenance applicative",
    definition: "La TMA est la maintenance d’une application confiée à un prestataire : corrections, mises à jour de sécurité, supervision et évolutions.",
    context: "Elle se formalise dans un contrat qui précise les délais de prise en charge, le périmètre couvert et la façon de traiter les évolutions.",
  },
  {
    slug: "user-story",
    term: "User story",
    definition: "Une user story décrit un besoin du point de vue de l’utilisateur, sous la forme « en tant que…, je veux…, afin de… ».",
    context: "Accompagnée de critères d’acceptation, elle sert de base au développement et à la recette de chaque fonctionnalité.",
  },
  {
    slug: "migration-de-donnees",
    term: "Migration de données",
    definition: "La migration de données est le transfert des données d’un ancien outil vers un nouveau, avec leur nettoyage et leur mise au bon format.",
    context: "Souvent sous-estimée, elle se prépare tôt, se teste sur des copies et se vérifie par des contrôles de cohérence avant la bascule.",
  },
];

export function getTerm(slug: string) {
  return glossary.find((t) => t.slug === slug);
}
