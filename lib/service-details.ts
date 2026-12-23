import type { PhotoKey } from "./photos";

/**
 * Contenu éditorial complémentaire des pages services : signaux d'alerte, fonctionnalités à composer,
 * démarche, questions à se poser et différences avec une solution générique.
 * Aucun chiffre ni client : uniquement de la méthode et des repères.
 */
export type ServiceFeature = { name: string; text: string; size: 1 | 2 | 3 };

export type ServiceDetail = {
  photo: PhotoKey;
  /** Accroche de la section éditoriale */
  lead: string;
  /** Paragraphes de fond (SEO / GEO) */
  body: string[];
  signals: string[];
  features: ServiceFeature[];
  approach: { title: string; text: string }[];
  questions: { q: string; hint: string }[];
  versus: { label: string; generic: string; custom: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "applications-web": {
    photo: "terrain",
    lead: "Une application métier réussie ne se juge pas à sa liste de fonctionnalités, mais au nombre de personnes qui l’ouvrent chaque matin sans qu’on le leur demande.",
    body: [
      "Une application web métier est un outil accessible depuis un navigateur ou un téléphone, conçu pour un processus précis de votre entreprise : planifier des interventions, suivre des demandes internes, gérer des contrôles qualité, piloter une activité multi-sites. Contrairement à une solution du marché, elle reprend votre vocabulaire, vos règles de gestion et vos exceptions.",
      "Nous la concevons à partir du terrain. Les premiers jours sont consacrés à observer comment vos équipes travaillent réellement, à repérer les ressaisies, les fichiers parallèles et les contournements. C’est là que se trouvent les gains les plus rapides.",
      "Techniquement, nous privilégions des technologies standard et largement maîtrisées (TypeScript, React, Node.js, PostgreSQL) : votre application reste maintenable par n’importe quelle équipe compétente, y compris la vôtre.",
    ],
    signals: [
      "Un processus clé repose sur un tableur que seule une personne sait faire évoluer",
      "Les mêmes informations sont saisies dans plusieurs outils",
      "Vos équipes terrain remontent l’information par papier, photo ou message",
      "Votre outil actuel n’est plus maintenu ou ne fonctionne pas sur mobile",
      "Les demandes internes se perdent entre e-mails et appels",
    ],
    features: [
      { name: "Formulaires guidés", text: "Saisie contrôlée, champs conditionnels, valeurs par défaut.", size: 1 },
      { name: "Tableaux de bord", text: "Indicateurs calculés en continu, filtres par site ou par équipe.", size: 2 },
      { name: "Workflows de validation", text: "Circuits d’approbation, relances et délégations.", size: 2 },
      { name: "Mode hors ligne", text: "Saisie sans réseau, synchronisation au retour de la connexion.", size: 3 },
      { name: "Photos et signature", text: "Pièces jointes, annotations et signature du client sur place.", size: 1 },
      { name: "Planning", text: "Affectation des ressources par glisser-déposer.", size: 2 },
      { name: "Exports et imports", text: "Excel, CSV, PDF, imports de vos fichiers existants.", size: 1 },
      { name: "Notifications", text: "E-mail, SMS ou notifications mobiles selon les événements.", size: 1 },
      { name: "Droits par profil", text: "Chacun voit et modifie ce qui le concerne.", size: 1 },
      { name: "Connexion à l’ERP", text: "Lecture et écriture des données de référence.", size: 3 },
    ],
    approach: [
      { title: "Observer le terrain", text: "Entretiens et observation des utilisateurs, cartographie des irritants et des fichiers parallèles." },
      { title: "Prototyper l’essentiel", text: "Maquettes cliquables testées avec un groupe d’utilisateurs avant le développement." },
      { title: "Livrer un premier lot utile", text: "Le processus le plus coûteux d’abord, mis entre les mains d’une équipe pilote." },
      { title: "Étendre et mesurer", text: "Nouveaux modules au rythme des retours, indicateurs d’adoption suivis ensemble." },
    ],
    questions: [
      { q: "Quel processus fait perdre le plus de temps aujourd’hui ?", hint: "C’est généralement le meilleur premier lot." },
      { q: "Qui utilisera l’application, et où ?", hint: "Bureau, atelier, chantier, véhicule : l’ergonomie en dépend." },
      { q: "Quelles données existent déjà, et où ?", hint: "Fichiers, ERP, CRM : la reprise se prépare tôt." },
      { q: "Comment saurez-vous que le projet est réussi ?", hint: "Temps gagné, erreurs évitées, délais raccourcis : à définir avant de commencer." },
    ],
    versus: [
      { label: "Adéquation", generic: "Vos équipes s’adaptent à l’outil", custom: "L’outil suit vos processus et votre vocabulaire" },
      { label: "Évolutions", generic: "Dépendent de la feuille de route de l’éditeur", custom: "Décidées par vous, à votre rythme" },
      { label: "Coût dans le temps", generic: "Licences par utilisateur, chaque année", custom: "Investissement initial, puis maintenance maîtrisée" },
      { label: "Propriété", generic: "Vous louez un service", custom: "Le code et les données vous appartiennent" },
    ],
  },
  saas: {
    photo: "code",
    lead: "Un SaaS se construit en deux temps : prouver que le besoin existe avec un MVP sobre, puis industrialiser ce qui marche.",
    body: [
      "Un produit SaaS (« software as a service ») est une application vendue sur abonnement à plusieurs clients, chacun disposant de son espace isolé. C’est le modèle idéal pour transformer un savoir-faire métier en offre récurrente.",
      "Les fondations font la différence : gestion des organisations et des rôles, isolation stricte des données entre clients, authentification unique, facturation récurrente, observabilité. Les poser correctement dès le MVP évite une refonte coûteuse au moment de la croissance.",
      "Nous accompagnons aussi bien des éditeurs qui démarrent que des entreprises établies qui souhaitent commercialiser un outil développé en interne.",
    ],
    signals: [
      "Vous avez un savoir-faire que vos clients vous demandent sous forme d’outil",
      "Un outil interne intéresse vos partenaires ou vos confrères",
      "Votre MVP actuel ne tient plus la charge ou accumule les correctifs",
      "Vous devez gérer plusieurs clients avec des droits et des données séparés",
      "La facturation et les abonnements sont encore gérés à la main",
    ],
    features: [
      { name: "Organisations multi-clients", text: "Espaces isolés, invitations, rôles par organisation.", size: 3 },
      { name: "Authentification unique", text: "Connexion Microsoft, Google ou SAML pour vos clients entreprises.", size: 2 },
      { name: "Abonnements et paiement", text: "Offres, essais, paiement récurrent, factures automatiques.", size: 2 },
      { name: "Tableau de bord client", text: "Usage, indicateurs et paramètres accessibles à chaque client.", size: 1 },
      { name: "Back-office éditeur", text: "Support, suivi des comptes, activation de fonctionnalités.", size: 2 },
      { name: "API publique", text: "Documentée et versionnée, pour les intégrations de vos clients.", size: 3 },
      { name: "Onboarding guidé", text: "Premiers pas, données d’exemple, aide contextuelle.", size: 1 },
      { name: "Journal d’audit", text: "Traçabilité des actions sensibles, exportable.", size: 1 },
      { name: "Observabilité", text: "Supervision, alertes et suivi des performances.", size: 2 },
    ],
    approach: [
      { title: "Cadrer l’offre", text: "Cible, proposition de valeur, périmètre du MVP et indicateurs de succès." },
      { title: "Poser le socle", text: "Comptes, organisations, rôles, isolation des données, facturation." },
      { title: "Lancer le MVP", text: "Mise en ligne auprès des premiers clients, mesure de l’usage réel." },
      { title: "Industrialiser", text: "Performances, sécurité, automatisation du support et de l’onboarding." },
    ],
    questions: [
      { q: "Qui paie, et pour quel résultat ?", hint: "Le MVP doit démontrer ce résultat, rien de plus." },
      { q: "Combien de clients d’ici un an ?", hint: "Le dimensionnement et l’architecture en dépendent." },
      { q: "Vos clients exigent-ils l’authentification unique ?", hint: "Fréquent dès qu’on vend à des grands comptes." },
      { q: "Qui fera le support ?", hint: "Un bon back-office éditeur fait gagner des heures chaque semaine." },
    ],
    versus: [
      { label: "Point de départ", generic: "Un modèle générique à adapter", custom: "Un socle pensé pour votre modèle économique" },
      { label: "Données clients", generic: "Isolation à vérifier", custom: "Isolation conçue dès la première ligne" },
      { label: "Croissance", generic: "Refonte souvent nécessaire", custom: "Architecture qui suit le nombre de clients" },
      { label: "Propriété", generic: "Dépendance à une plateforme", custom: "Code source et propriété intellectuelle à vous" },
    ],
  },
  "intranet-extranet": {
    photo: "reunion",
    lead: "Un intranet utile n’est pas un journal interne : c’est la porte d’entrée vers les outils, les documents et les démarches dont chacun a besoin.",
    body: [
      "Un intranet réunit en un seul endroit ce dont vos collaborateurs ont besoin au quotidien : actualités, annuaire, documents de référence, demandes internes et accès aux applications. Un extranet ouvre une partie de ces services à vos clients, fournisseurs ou partenaires, avec des accès sécurisés.",
      "Le succès d’un intranet se joue sur deux points : une recherche qui trouve vraiment, et des démarches dématérialisées qui font gagner du temps (congés, achats, demandes informatiques, validations). Sans usage quotidien, il devient une vitrine que personne ne consulte.",
      "Nous connectons l’intranet à votre annuaire Microsoft 365 ou Google Workspace pour une connexion unique, et aux applications existantes pour éviter les doubles saisies.",
    ],
    signals: [
      "Les documents de référence existent en plusieurs versions",
      "Les nouveaux arrivants mettent des semaines à trouver l’information",
      "Les demandes internes passent par e-mail et se perdent",
      "Vos clients appellent pour connaître l’avancement de leurs dossiers",
      "Le partage de documents avec les partenaires passe par des pièces jointes",
    ],
    features: [
      { name: "Connexion unique", text: "Microsoft 365 ou Google Workspace, sans nouveau mot de passe.", size: 2 },
      { name: "Recherche unifiée", text: "Documents, personnes, pages et applications en une seule recherche.", size: 2 },
      { name: "Annuaire", text: "Organigramme, compétences, coordonnées à jour.", size: 1 },
      { name: "Demandes et validations", text: "Formulaires, circuits d’approbation, suivi des statuts.", size: 2 },
      { name: "Gestion documentaire", text: "Versions, droits, documents de référence épinglés.", size: 2 },
      { name: "Actualités ciblées", text: "Par site, service ou métier.", size: 1 },
      { name: "Espace client", text: "Suivi des dossiers, documents, demandes en ligne.", size: 3 },
      { name: "Portail fournisseurs", text: "Certificats, commandes, échanges documentaires.", size: 3 },
    ],
    approach: [
      { title: "Lister les usages", text: "Ce que chacun cherche, demande ou valide chaque semaine." },
      { title: "Organiser l’information", text: "Arborescence, droits, contenus de référence, recherche." },
      { title: "Dématérialiser les démarches", text: "Les demandes les plus fréquentes en premier." },
      { title: "Animer et mesurer", text: "Contributeurs formés, statistiques d’usage, ajustements." },
    ],
    questions: [
      { q: "Quelles sont les trois démarches les plus fréquentes ?", hint: "Elles feront venir les utilisateurs." },
      { q: "Qui publie et qui valide les contenus ?", hint: "Sans contributeurs identifiés, l’information vieillit." },
      { q: "Quels outils l’intranet doit-il relier ?", hint: "Messagerie, GED, RH, ERP : la connexion unique simplifie tout." },
      { q: "Quels partenaires externes doivent accéder à quoi ?", hint: "Le périmètre de l’extranet se décide document par document." },
    ],
    versus: [
      { label: "Structure", generic: "Modèles standard", custom: "Organisée selon vos métiers et vos sites" },
      { label: "Démarches", generic: "Formulaires simples", custom: "Workflows connectés à vos outils" },
      { label: "Accès externes", generic: "Licences invitées limitées", custom: "Extranet sur mesure, droits fins" },
      { label: "Propriété", generic: "Contenus chez l’éditeur", custom: "Données et code chez vous" },
    ],
  },
  crm: {
    photo: "dashboard",
    lead: "Un CRM est adopté quand il fait gagner du temps aux commerciaux, pas seulement quand il informe la direction.",
    body: [
      "Un CRM (gestion de la relation client) centralise tout ce qui concerne vos clients et prospects : contacts, échanges, opportunités, devis, contrats, réclamations. Un CRM sur mesure reprend exactement votre cycle de vente, vos étapes et vos indicateurs, sans modules superflus.",
      "La première cause d’échec d’un CRM est la double saisie : si le commercial doit ressaisir dans le CRM ce qui existe déjà dans l’ERP ou sa messagerie, il ne le fera pas. Nous connectons donc le CRM à vos outils existants dès le premier lot.",
      "Le sur-mesure se justifie particulièrement pour les cycles de vente complexes (B2B, appels d’offres, accords-cadres, réseaux de distribution) que les CRM génériques obligent à contourner.",
    ],
    signals: [
      "L’historique client est dispersé entre boîtes mail, fichiers et ERP",
      "Les relances reposent sur la mémoire de chaque commercial",
      "Les prévisions de ventes sont reconstruites à la main chaque mois",
      "Votre CRM actuel est contourné par des tableurs",
      "Le départ d’un commercial fait perdre l’historique de ses comptes",
    ],
    features: [
      { name: "Fiche client 360°", text: "Contacts, échanges, devis, commandes et factures réunis.", size: 2 },
      { name: "Pipeline", text: "Étapes de vente à votre image, glisser-déposer.", size: 1 },
      { name: "Relances et tâches", text: "Rappels automatiques, tâches assignées, agenda.", size: 1 },
      { name: "Devis", text: "Génération de devis à partir du catalogue et des conditions client.", size: 2 },
      { name: "Prévisions", text: "Chiffre d’affaires prévisionnel par équipe et par période.", size: 2 },
      { name: "Synchronisation ERP", text: "Commandes, factures et encours remontés automatiquement.", size: 3 },
      { name: "Connexion messagerie", text: "E-mails et rendez-vous rattachés à la bonne fiche.", size: 2 },
      { name: "Application mobile", text: "Comptes rendus de visite saisis sur place.", size: 2 },
      { name: "Reporting", text: "Tableaux de bord par commercial, équipe, région.", size: 1 },
    ],
    approach: [
      { title: "Modéliser le cycle de vente", text: "Étapes, critères de passage, rôles et indicateurs avec la direction commerciale." },
      { title: "Brancher les données", text: "Reprise de l’historique et connexion à l’ERP et à la messagerie." },
      { title: "Équiper une équipe pilote", text: "Premier lot utilisé en conditions réelles, ajusté chaque semaine." },
      { title: "Déployer et piloter", text: "Formation, généralisation, tableaux de bord de direction." },
    ],
    questions: [
      { q: "Quelles étapes une affaire traverse-t-elle chez vous ?", hint: "Le pipeline doit refléter la réalité, pas un modèle." },
      { q: "Où se trouve l’historique client aujourd’hui ?", hint: "La reprise conditionne l’adoption." },
      { q: "Que doit voir la direction, que doit voir le commercial ?", hint: "Deux besoins différents, deux écrans différents." },
      { q: "Vos commerciaux travaillent-ils surtout en déplacement ?", hint: "Le mobile devient alors prioritaire." },
    ],
    versus: [
      { label: "Cycle de vente", generic: "Étapes standard à contourner", custom: "Vos étapes, vos critères, vos rôles" },
      { label: "Données ERP", generic: "Connecteurs payants ou partiels", custom: "Synchronisation conçue pour votre ERP" },
      { label: "Coût", generic: "Licence par utilisateur qui grimpe avec l’équipe", custom: "Pas de licence par utilisateur" },
      { label: "Propriété", generic: "Données chez l’éditeur", custom: "Base de données et code à vous" },
    ],
  },
  erp: {
    photo: "allee",
    lead: "Un ERP sur mesure ne remplace pas tout d’un coup : il se construit module par module, sans arrêter l’activité.",
    body: [
      "Un ERP (système de gestion intégré) centralise les opérations de l’entreprise : achats, stocks, production, ventes, facturation. Un back-office sur mesure couvre exactement les modules dont vous avez besoin, avec vos règles de gestion, et se connecte à votre comptabilité.",
      "Le sur-mesure est pertinent quand vos processus sortent des standards : production à la commande, gestion de lots complexes, tarification spécifique, multi-sites hétérogènes. Pour les processus standard (comptabilité, paie), nous recommandons de conserver une solution du marché et de la connecter.",
      "Nous avançons par modules indépendants, chacun mis en production avant le suivant. Votre activité continue pendant toute la transition.",
    ],
    signals: [
      "Plusieurs outils et tableurs se partagent la gestion des opérations",
      "Les stocks réels diffèrent régulièrement des stocks théoriques",
      "La clôture mensuelle mobilise l’équipe pendant des jours",
      "Votre ERP actuel impose des développements spécifiques à chaque mise à jour",
      "Personne n’a de vision consolidée de l’activité multi-sites",
    ],
    features: [
      { name: "Achats", text: "Demandes, commandes fournisseurs, réceptions, rapprochements.", size: 2 },
      { name: "Stocks multi-entrepôts", text: "Mouvements, inventaires, seuils de réapprovisionnement.", size: 2 },
      { name: "Production", text: "Ordres de fabrication, nomenclatures, suivi d’atelier.", size: 3 },
      { name: "Ventes et facturation", text: "Commandes, livraisons, factures, avoirs.", size: 2 },
      { name: "Tarification", text: "Grilles, remises, conditions par client.", size: 1 },
      { name: "Traçabilité", text: "Lots, numéros de série, historique complet.", size: 2 },
      { name: "Connexion comptable", text: "Écritures transmises à votre outil comptable.", size: 2 },
      { name: "Pilotage", text: "Marges, rotations, encours en temps réel.", size: 1 },
    ],
    approach: [
      { title: "Cartographier les flux", text: "Achats, stocks, production, ventes : qui fait quoi, avec quelles données." },
      { title: "Choisir le premier module", text: "Celui qui débloque le plus de valeur avec le moins de dépendances." },
      { title: "Migrer sans coupure", text: "Reprise des données, fonctionnement en parallèle, bascule maîtrisée." },
      { title: "Étendre module par module", text: "Chaque module en production avant d’ouvrir le suivant." },
    ],
    questions: [
      { q: "Quels processus sont standard, lesquels vous distinguent ?", hint: "Le sur-mesure se concentre sur les seconds." },
      { q: "Quelles données faudra-t-il reprendre ?", hint: "Articles, clients, stocks, historiques : à nettoyer en amont." },
      { q: "Quel module apporte le plus de valeur le plus vite ?", hint: "C’est votre premier lot." },
      { q: "Quel outil comptable conserver ?", hint: "La connexion se conçoit dès le départ." },
    ],
    versus: [
      { label: "Périmètre", generic: "Modules nombreux, souvent inutilisés", custom: "Uniquement les modules utiles" },
      { label: "Règles métier", generic: "Développements spécifiques fragiles", custom: "Règles natives, testées automatiquement" },
      { label: "Montées de version", generic: "Projets coûteux et risqués", custom: "Évolutions continues, à votre rythme" },
      { label: "Propriété", generic: "Licence de l’éditeur", custom: "Le code vous appartient" },
    ],
  },
  "integrations-api": {
    photo: "serveurs",
    lead: "La meilleure intégration est celle qu’on oublie : les données circulent, et quand quelque chose échoue, quelqu’un est prévenu avant que les clients ne le voient.",
    body: [
      "Une intégration relie deux outils ou plus pour que l’information circule sans ressaisie : une commande passée en ligne arrive dans l’ERP, une facture part en comptabilité, un client créé dans le CRM existe partout. Une API (interface de programmation) est la porte d’entrée standardisée qui permet ces échanges.",
      "Une intégration fiable ne se résume pas à « brancher deux outils ». Elle prévoit les cas d’erreur, les doublons, les reprises, les volumes de pointe et la supervision. C’est ce travail invisible qui évite les écarts de données découverts trois mois plus tard.",
      "Nous intervenons sur vos outils existants (ERP, CRM, comptabilité, e-commerce, outils RH) et concevons des API documentées pour vos partenaires ou vos propres applications.",
    ],
    signals: [
      "Des exports et imports manuels sont faits chaque jour ou chaque semaine",
      "Les mêmes clients ou articles existent avec des informations différentes selon l’outil",
      "Une synchronisation échoue sans que personne ne soit prévenu",
      "Vos partenaires vous demandent un accès automatisé à vos données",
      "Un nouvel outil est prévu et doit s’intégrer à l’existant",
    ],
    features: [
      { name: "Connecteurs", text: "ERP, CRM, comptabilité, e-commerce, outils RH.", size: 2 },
      { name: "Synchronisation temps réel", text: "Webhooks et événements, sans délai.", size: 2 },
      { name: "Traitements planifiés", text: "Échanges par lots aux heures creuses.", size: 1 },
      { name: "Reprise sur erreur", text: "Nouvelles tentatives automatiques, file d’attente.", size: 2 },
      { name: "Supervision", text: "Tableau de bord des flux, alertes en cas d’échec.", size: 2 },
      { name: "API documentée", text: "REST ou GraphQL, versionnée, sécurisée.", size: 3 },
      { name: "Référentiel commun", text: "Clients, articles et tiers dédoublonnés.", size: 3 },
      { name: "Migration de données", text: "Extraction, nettoyage, reprise contrôlée.", size: 2 },
    ],
    approach: [
      { title: "Cartographier les flux", text: "Quelles données, dans quel sens, à quelle fréquence, avec quel outil maître." },
      { title: "Fiabiliser les données", text: "Identifiants communs, règles de dédoublonnage, nettoyage." },
      { title: "Construire et superviser", text: "Connecteurs testés, journal des échanges, alertes." },
      { title: "Documenter et transmettre", text: "Documentation à jour, procédures de reprise, formation." },
    ],
    questions: [
      { q: "Quel outil fait foi pour chaque donnée ?", hint: "Client, article, prix : un seul maître par donnée." },
      { q: "Quel délai est acceptable entre deux outils ?", hint: "Temps réel ou quotidien : le coût n’est pas le même." },
      { q: "Que doit-il se passer si un échange échoue ?", hint: "Alerte, nouvelle tentative, blocage : à décider avant." },
      { q: "Vos outils disposent-ils d’une API ?", hint: "Sinon, d’autres méthodes existent : fichiers, base de données." },
    ],
    versus: [
      { label: "Méthode", generic: "Connecteurs génériques sans supervision", custom: "Flux conçus pour vos données, supervisés" },
      { label: "Erreurs", generic: "Découvertes par les utilisateurs", custom: "Détectées, alertées, rejouées" },
      { label: "Évolutivité", generic: "Dépend du connecteur", custom: "Nouveaux flux ajoutés sur le même socle" },
      { label: "Propriété", generic: "Abonnement à une plateforme", custom: "Code et documentation à vous" },
    ],
  },
};
