import { moreComparisons } from "./comparisons-more";
import type { FaqItem } from "./service-faq";

export type Comparison = {
  slug: string;
  /** Solution du marché comparée au sur-mesure */
  market: string;
  title: string;
  intro: string;
  /** Lignes du tableau : critère, solution du marché, sur mesure */
  criteria: { label: string; market: string; custom: string }[];
  whenMarket: string[];
  whenCustom: string[];
  /** Approche mixte */
  hybrid: string;
  service: string;
  integration?: string;
  faq: FaqItem[];
};

/**
 * [À relire] Comparatifs (SEO « alternatives »). Ton volontairement équilibré :
 * nous disons quand la solution du marché est le meilleur choix.
 */
export const comparisons: Comparison[] = [
  {
    slug: "odoo-ou-erp-sur-mesure",
    market: "Odoo",
    title: "Odoo ou ERP sur mesure : que choisir ?",
    intro:
      "Odoo couvre un large spectre de besoins avec ses modules. Un ERP sur mesure part de vos processus. Voici comment trancher selon votre situation.",
    criteria: [
      { label: "Démarrage", market: "Rapide sur les modules standards", custom: "Cadrage puis première version livrée par lots" },
      { label: "Adéquation aux processus", market: "Vous adaptez vos processus aux modules", custom: "L’outil suit vos processus" },
      { label: "Personnalisation", market: "Paramétrage, puis modules spécifiques à maintenir", custom: "Totale, dans le périmètre choisi" },
      { label: "Montées de version", market: "À anticiper pour les développements spécifiques", custom: "Maîtrisées, à votre rythme" },
      { label: "Propriété", market: "Solution de l’éditeur", custom: "Le code vous appartient" },
    ],
    whenMarket: [
      "Vos processus sont proches des standards (vente, achat, comptabilité)",
      "Vous avez besoin de nombreux modules rapidement",
      "Les adaptations nécessaires restent légères",
    ],
    whenCustom: [
      "Vos opérations sont spécifiques et constituent un avantage concurrentiel",
      "Les développements spécifiques dans Odoo deviennent plus lourds que l’ERP lui-même",
      "Vous voulez un outil simple, limité à ce que vos équipes utilisent vraiment",
    ],
    hybrid:
      "Souvent, la bonne réponse est mixte : Odoo pour la comptabilité et les achats, une application sur mesure connectée pour le cœur métier (production, planification, terrain).",
    service: "erp",
    integration: "odoo",
    faq: [
      {
        q: "Peut-on garder Odoo et développer à côté ?",
        a: "Oui. Une application sur mesure peut lire et écrire dans Odoo via son API externe : chacun fait ce qu’il fait le mieux.",
      },
      {
        q: "Peut-on migrer d’Odoo vers un ERP sur mesure ?",
        a: "Oui, module par module, avec reprise des données et période de double fonctionnement si nécessaire.",
      },
    ],
  },
  {
    slug: "salesforce-ou-crm-sur-mesure",
    market: "Salesforce",
    title: "Salesforce ou CRM sur mesure : que choisir ?",
    intro:
      "Salesforce est une plateforme CRM très complète et très configurable. Un CRM sur mesure se limite à votre cycle de vente. Les critères pour décider.",
    criteria: [
      { label: "Richesse fonctionnelle", market: "Très large, écosystème d’applications", custom: "Ciblée sur votre cycle de vente" },
      { label: "Prise en main", market: "Demande souvent un accompagnement et de la formation", custom: "Interface réduite à l’essentiel de vos équipes" },
      { label: "Personnalisation", market: "Configuration poussée, compétences spécifiques", custom: "Totale, dans le périmètre choisi" },
      { label: "Intégrations", market: "API riches et connecteurs", custom: "Connecteurs sur mesure vers vos outils" },
      { label: "Propriété", market: "Plateforme de l’éditeur", custom: "Le code vous appartient" },
    ],
    whenMarket: [
      "Vous avez de grandes équipes commerciales et un besoin de reporting avancé",
      "Vous disposez de compétences Salesforce en interne ou chez un intégrateur",
      "Vous comptez utiliser l’écosystème d’applications de la plateforme",
    ],
    whenCustom: [
      "Vos équipes contournent l’outil actuel, jugé trop complexe",
      "Votre cycle de vente est spécifique (devis techniques, réseau de distributeurs…)",
      "Une part importante d’utilisateurs n’a besoin que de quelques écrans",
    ],
    hybrid:
      "Approche mixte possible : conserver Salesforce pour l’équipe commerciale et construire autour une application sur mesure pour les utilisateurs occasionnels ou le terrain, connectée par API.",
    service: "crm",
    integration: "salesforce",
    faq: [
      {
        q: "Un CRM sur mesure peut-il reprendre nos données Salesforce ?",
        a: "Oui : comptes, contacts, opportunités et historiques sont extraits par API, nettoyés puis importés.",
      },
      {
        q: "Peut-on compléter Salesforce plutôt que le remplacer ?",
        a: "Oui, c’est souvent le meilleur compromis : une application sur mesure connectée pour les usages que Salesforce couvre mal.",
      },
    ],
  },
  {
    slug: "hubspot-ou-crm-sur-mesure",
    market: "HubSpot",
    title: "HubSpot ou CRM sur mesure : que choisir ?",
    intro:
      "HubSpot séduit par sa simplicité et ses outils marketing. Un CRM sur mesure s’impose quand votre processus sort du cadre. Comment choisir.",
    criteria: [
      { label: "Démarrage", market: "Très rapide", custom: "Cadrage puis première version livrée par lots" },
      { label: "Marketing intégré", market: "Oui : e-mails, formulaires, automatisations", custom: "Selon le besoin, ou connecté à HubSpot" },
      { label: "Processus spécifiques", market: "Limités par les objets et automatisations proposés", custom: "Modélisés exactement" },
      { label: "Propriété", market: "Plateforme de l’éditeur", custom: "Le code vous appartient" },
    ],
    whenMarket: [
      "Votre priorité est le marketing entrant et l’automatisation des e-mails",
      "Votre cycle de vente est classique",
      "Vous voulez démarrer en quelques jours",
    ],
    whenCustom: [
      "Votre processus mêle vente, production et service après-vente",
      "Vous avez besoin d’objets et de règles métier très spécifiques",
      "Vous voulez une interface limitée à ce que vos équipes utilisent vraiment",
    ],
    hybrid:
      "Fréquent : HubSpot pour le marketing et la prospection, un outil sur mesure pour la suite du cycle (devis techniques, production, suivi), synchronisés en continu.",
    service: "crm",
    integration: "hubspot",
    faq: [
      {
        q: "Peut-on garder HubSpot pour le marketing ?",
        a: "Oui, en synchronisant contacts et transactions avec votre outil sur mesure via l’API HubSpot.",
      },
      {
        q: "Combien de temps pour un CRM sur mesure ?",
        a: "Une première version couvrant le cœur du cycle de vente est livrée en quelques sprints ; le reste suit par lots.",
      },
    ],
  },
  {
    slug: "excel-ou-application-metier",
    market: "Excel",
    title: "Excel ou application métier : quand passer le cap ?",
    intro:
      "Le tableur reste l’outil idéal pour démarrer un processus. Une application métier devient indispensable quand il faut fiabiliser, partager et automatiser.",
    criteria: [
      { label: "Démarrage", market: "Immédiat", custom: "Première version en quelques sprints" },
      { label: "Travail à plusieurs", market: "Versions multiples, conflits", custom: "Une seule source de vérité" },
      { label: "Droits d’accès", market: "Limités, par fichier", custom: "Par profil, par donnée" },
      { label: "Fiabilité", market: "Formules fragiles, erreurs de saisie", custom: "Contrôles de saisie, historique" },
      { label: "Automatisation", market: "Macros difficiles à maintenir", custom: "Workflows, notifications, intégrations" },
      { label: "Dépendance", market: "Souvent à une seule personne", custom: "Code documenté et maintenu" },
    ],
    whenMarket: [
      "Le processus est encore en train de se définir",
      "Une ou deux personnes l’utilisent",
      "Les erreurs ont peu de conséquences",
    ],
    whenCustom: [
      "Plusieurs versions du fichier circulent",
      "Une erreur de saisie coûte cher",
      "Les données sont ressaisies depuis ou vers d’autres outils",
    ],
    hybrid:
      "L’application peut conserver des exports Excel pour l’analyse : vos équipes gardent leurs habitudes, sans dépendre du fichier comme système principal.",
    service: "applications-web",
    faq: [
      {
        q: "Peut-on reprendre nos fichiers Excel existants ?",
        a: "Oui. Ils servent même de base au cahier des charges, et leurs données sont importées et contrôlées.",
      },
      {
        q: "Pourra-t-on encore exporter vers Excel ?",
        a: "Oui, les exports restent disponibles pour l’analyse ponctuelle.",
      },
    ],
  },
  {
    slug: "sharepoint-ou-intranet-sur-mesure",
    market: "SharePoint",
    title: "SharePoint ou intranet sur mesure : que choisir ?",
    intro:
      "SharePoint, inclus dans de nombreux abonnements Microsoft 365, sert souvent de base d’intranet. Un intranet sur mesure vise l’adoption et les usages métier.",
    criteria: [
      { label: "Démarrage", market: "Rapide si Microsoft 365 est déjà en place", custom: "Cadrage puis première version livrée par lots" },
      { label: "Gestion documentaire", market: "Très complète", custom: "Ciblée, ou appuyée sur SharePoint" },
      { label: "Expérience utilisateur", market: "Contrainte par les modèles proposés", custom: "Conçue pour vos équipes et le terrain" },
      { label: "Workflows métier", market: "Possibles via les outils Microsoft", custom: "Modélisés exactement" },
      { label: "Ouverture aux externes", market: "Possible, à configurer finement", custom: "Extranet dédié par profil" },
    ],
    whenMarket: [
      "Le besoin principal est le partage de documents",
      "Vos équipes travaillent déjà dans Microsoft 365",
      "Les usages restent proches de la bureautique",
    ],
    whenCustom: [
      "L’intranet actuel est peu utilisé",
      "Vous voulez réunir des applications métier, des demandes et des workflows",
      "Une partie des utilisateurs travaille sur le terrain ou hors de l’entreprise",
    ],
    hybrid:
      "Très courant : un intranet sur mesure comme point d’entrée, avec connexion Microsoft (SSO) et documents stockés dans SharePoint via l’API Microsoft Graph.",
    service: "intranet-extranet",
    integration: "microsoft-365",
    faq: [
      {
        q: "Peut-on garder nos documents dans SharePoint ?",
        a: "Oui, l’intranet sur mesure peut afficher et classer les documents SharePoint sans les déplacer.",
      },
      {
        q: "Les collaborateurs auront-ils un nouveau mot de passe ?",
        a: "Non, la connexion se fait avec leur compte Microsoft (authentification unique).",
      },
    ],
  },
  {
    slug: "no-code-ou-developpement-sur-mesure",
    market: "le no-code",
    title: "No-code ou développement sur mesure : que choisir ?",
    intro:
      "Les outils no-code permettent de créer vite des applications simples. Le développement sur mesure prend le relais quand l’outil devient critique.",
    criteria: [
      { label: "Démarrage", market: "Très rapide pour un prototype", custom: "Première version en quelques sprints" },
      { label: "Logique métier complexe", market: "Vite limitée ou difficile à maintenir", custom: "Sans limite technique" },
      { label: "Performances et volumes", market: "Contraintes de la plateforme", custom: "Dimensionnées pour vos volumes" },
      { label: "Sécurité et conformité", market: "Dépend de la plateforme", custom: "Maîtrisées, hébergement au choix" },
      { label: "Dépendance", market: "Forte à la plateforme et à ses évolutions", custom: "Le code vous appartient" },
    ],
    whenMarket: [
      "Vous voulez tester une idée en quelques jours",
      "L’outil est interne, peu critique et simple",
      "Les volumes de données restent faibles",
    ],
    whenCustom: [
      "L’outil no-code devient critique pour l’activité",
      "Vous atteignez les limites de la plateforme (logique, volumes, performances)",
      "Vous devez maîtriser la sécurité et l’hébergement des données",
    ],
    hybrid:
      "Un prototype no-code est un excellent cahier des charges : nous pouvons le reprendre comme base pour développer la version durable.",
    service: "applications-web",
    faq: [
      {
        q: "Pouvez-vous reprendre une application no-code existante ?",
        a: "Oui : nous analysons l’existant, reprenons les données et reconstruisons l’application sur une base durable.",
      },
      {
        q: "Le sur mesure est-il forcément plus long ?",
        a: "Le démarrage est plus long qu’un prototype no-code, mais la première version utilisable arrive en quelques sprints, puis évolue sans limite technique.",
      },
    ],
  },
  ...moreComparisons,
];

export function getComparison(slug: string) {
  return comparisons.find((c) => c.slug === slug);
}
