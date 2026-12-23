import type { Comparison } from "./comparisons";

/**
 * [À relire] Comparatifs, lot 2 (SEO « alternatives »). Même ton équilibré que le lot 1 :
 * nous disons quand la solution du marché est le meilleur choix. Les noms cités sont des marques de leurs propriétaires.
 */
export const moreComparisons: Comparison[] = [
  {
    slug: "access-ou-application-web",
    market: "Access",
    title: "Base Access ou application web : quand migrer ?",
    intro:
      "Microsoft Access a permis à beaucoup d’entreprises de construire leurs propres outils. Quand la base devient critique, partagée ou utilisée à distance, une application web prend le relais.",
    criteria: [
      { label: "Accès", market: "Poste Windows ou partage réseau", custom: "Navigateur, mobile, à distance" },
      { label: "Utilisateurs simultanés", market: "Risque de blocages et de corruption au-delà de quelques utilisateurs", custom: "Conçue pour de nombreux utilisateurs" },
      { label: "Sécurité", market: "Droits limités, fichier copiable", custom: "Droits par profil, journalisation, chiffrement" },
      { label: "Maintenance", market: "Souvent dépendante de son créateur", custom: "Code documenté, maintenu par une équipe" },
      { label: "Intégrations", market: "Imports et exports manuels", custom: "API et synchronisations automatiques" },
    ],
    whenMarket: [
      "La base sert à une ou deux personnes sur le même réseau",
      "Les données ne sont pas critiques pour l’activité",
      "Personne n’en a besoin hors du bureau",
    ],
    whenCustom: [
      "La base est devenue indispensable et son créateur part ou est parti",
      "Plusieurs services ou sites doivent l’utiliser en même temps",
      "Des équipes terrain ou des partenaires doivent y accéder",
    ],
    hybrid:
      "La migration peut se faire par étapes : les données passent dans une base serveur, Access sert un temps d’interface, puis les écrans sont remplacés un à un par l’application web.",
    service: "applications-web",
    integration: "microsoft-365",
    faq: [
      {
        q: "Peut-on conserver toutes les données d’Access ?",
        a: "Oui. Les tables sont reprises intégralement après nettoyage, et des contrôles comparent l’ancienne et la nouvelle base avant la bascule.",
      },
      {
        q: "Les états imprimés d’Access seront-ils conservés ?",
        a: "Les états utilisés au quotidien sont recréés dans l’application, à l’identique ou simplifiés selon les besoins.",
      },
    ],
  },
  {
    slug: "google-sheets-ou-application-metier",
    market: "Google Sheets",
    title: "Google Sheets ou application métier : quand passer le cap ?",
    intro:
      "Google Sheets est parfait pour partager rapidement un suivi. Quand le fichier devient le cœur d’un processus, ses limites coûtent plus cher qu’une application dédiée.",
    criteria: [
      { label: "Démarrage", market: "Immédiat, partage en un clic", custom: "Premier lot livré après un court cadrage" },
      { label: "Contrôle des saisies", market: "Validation de données limitée", custom: "Règles métier appliquées à chaque saisie" },
      { label: "Droits", market: "Par fichier ou par onglet", custom: "Par profil, par ligne, par champ" },
      { label: "Volumes", market: "Ralentissements quand le fichier grossit", custom: "Base de données dimensionnée pour vos volumes" },
      { label: "Historique", market: "Historique des versions du fichier", custom: "Traçabilité de chaque modification métier" },
    ],
    whenMarket: [
      "Le suivi est temporaire ou encore en train d’évoluer",
      "Peu de personnes modifient le fichier",
      "Une erreur n’a pas de conséquence importante",
    ],
    whenCustom: [
      "Plusieurs équipes modifient le même fichier et s’écrasent mutuellement",
      "Le fichier alimente la facturation, la paie ou les clients",
      "Des formules complexes que personne n’ose toucher portent des règles métier",
    ],
    hybrid:
      "L’application peut continuer à publier des exports vers Google Sheets pour l’analyse, tout en devenant la source de vérité des données.",
    service: "applications-web",
    integration: "google-workspace",
    faq: [
      {
        q: "Les utilisateurs pourront-ils se connecter avec leur compte Google ?",
        a: "Oui. L’application peut utiliser la connexion Google de votre organisation.",
      },
      {
        q: "Peut-on démarrer à partir de notre fichier actuel ?",
        a: "Oui. Le fichier sert de base pour comprendre les règles et ses données sont importées après contrôle.",
      },
    ],
  },
  {
    slug: "airtable-ou-application-sur-mesure",
    market: "Airtable",
    title: "Airtable ou application sur mesure : que choisir ?",
    intro:
      "Airtable permet de construire vite une base de données collaborative. Une application sur mesure prend le relais quand les règles, les volumes ou les accès dépassent ce cadre.",
    criteria: [
      { label: "Démarrage", market: "Très rapide, sans développement", custom: "Cadrage puis livraisons régulières" },
      { label: "Règles métier", market: "Automatisations et formules, vite complexes à maintenir", custom: "Règles codées, testées et documentées" },
      { label: "Utilisateurs externes", market: "Possibles, avec des limites selon l’offre", custom: "Portails dédiés avec droits fins" },
      { label: "Coût dans le temps", market: "Abonnement par utilisateur", custom: "Investissement initial puis maintenance, sans licence par utilisateur" },
      { label: "Dépendance", market: "Données et logique chez l’éditeur", custom: "Code et données vous appartiennent" },
    ],
    whenMarket: [
      "Vous testez un processus ou un nouveau service",
      "L’équipe est réduite et les règles restent simples",
      "Le besoin peut évoluer chaque semaine",
    ],
    whenCustom: [
      "La base est devenue critique et ses automatisations s’empilent",
      "Le nombre d’utilisateurs fait grimper l’abonnement",
      "Vous devez ouvrir l’outil à des clients ou partenaires avec des droits précis",
    ],
    hybrid:
      "Airtable reste un excellent prototype : il sert de spécification vivante pour l’application sur mesure, qui reprend ses données au moment de la bascule.",
    service: "applications-web",
    faq: [
      {
        q: "Peut-on migrer une base Airtable ?",
        a: "Oui. Les données s’exportent ou se lisent par API ; les automatisations et vues sont reconstruites dans l’application.",
      },
      {
        q: "Faut-il abandonner Airtable complètement ?",
        a: "Pas forcément. Certaines équipes gardent Airtable pour des usages légers pendant que le processus critique passe dans l’application.",
      },
    ],
  },
  {
    slug: "power-apps-ou-developpement-sur-mesure",
    market: "Power Apps",
    title: "Power Apps ou développement sur mesure : que choisir ?",
    intro:
      "Power Apps permet aux entreprises équipées de Microsoft 365 de créer des applications en low-code. Le développement sur mesure prend le relais quand l’application devient un produit à part entière.",
    criteria: [
      { label: "Démarrage", market: "Rapide dans l’écosystème Microsoft", custom: "Cadrage puis premier lot en production" },
      { label: "Expérience utilisateur", market: "Contrainte par les composants de la plateforme", custom: "Conçue librement autour des usages" },
      { label: "Licences", market: "Selon les offres Microsoft, parfois par utilisateur ou par application", custom: "Pas de licence par utilisateur pour l’application" },
      { label: "Utilisateurs externes", market: "Possibles avec des offres dédiées", custom: "Portails et extranets sans contrainte de licence" },
      { label: "Maintenabilité", market: "Logique répartie entre écrans et flux", custom: "Code versionné, testé, documenté" },
    ],
    whenMarket: [
      "Vos utilisateurs sont tous internes et équipés de Microsoft 365",
      "L’application reste simple et proche de SharePoint ou Dataverse",
      "Une équipe interne maîtrise la plateforme",
    ],
    whenCustom: [
      "L’application devient critique et ses performances ou sa maintenance posent problème",
      "Des clients, fournisseurs ou équipes terrain doivent l’utiliser",
      "L’expérience utilisateur conditionne l’adoption",
    ],
    hybrid:
      "Les deux cohabitent bien : Power Apps pour les petits outils internes, une application sur mesure connectée à Microsoft 365 pour les processus critiques.",
    service: "applications-web",
    integration: "microsoft-365",
    faq: [
      {
        q: "Une application sur mesure peut-elle utiliser nos comptes Microsoft ?",
        a: "Oui. La connexion passe par Microsoft Entra ID, et l’application peut lire et écrire dans SharePoint, Teams ou Outlook.",
      },
      {
        q: "Peut-on reprendre une application Power Apps existante ?",
        a: "Oui. Ses écrans et flux servent de spécification, ses données sont reprises depuis SharePoint ou Dataverse.",
      },
    ],
  },
  {
    slug: "dynamics-365-ou-erp-sur-mesure",
    market: "Microsoft Dynamics 365",
    title: "Dynamics 365 ou ERP sur mesure : que choisir ?",
    intro:
      "Dynamics 365 Business Central offre un ERP complet bien intégré à Microsoft 365. Un ERP sur mesure se justifie quand vos opérations sortent du cadre standard.",
    criteria: [
      { label: "Couverture fonctionnelle", market: "Large : finance, achats, ventes, stocks, projets", custom: "Limitée à ce dont vous avez besoin" },
      { label: "Adéquation aux processus", market: "Paramétrage et extensions", custom: "Construite autour de vos processus" },
      { label: "Écosystème Microsoft", market: "Intégration native", custom: "Intégration par API et connexion unique" },
      { label: "Licences", market: "Abonnement par utilisateur", custom: "Pas de licence par utilisateur" },
      { label: "Évolutions", market: "Rythme des mises à jour de l’éditeur", custom: "À votre rythme" },
    ],
    whenMarket: [
      "Vous cherchez un ERP complet, notamment pour la finance et la comptabilité",
      "Vos processus sont proches des standards",
      "Vous êtes déjà très équipé en Microsoft 365",
    ],
    whenCustom: [
      "Le cœur de votre activité demande des extensions lourdes",
      "De nombreux utilisateurs terrain n’ont besoin que de quelques écrans",
      "Vous voulez maîtriser complètement la feuille de route de l’outil",
    ],
    hybrid:
      "Approche fréquente : Business Central pour la finance et les achats, des applications sur mesure connectées pour la production, le terrain ou les portails clients.",
    service: "erp",
    integration: "microsoft-dynamics-365",
    faq: [
      {
        q: "Peut-on connecter une application sur mesure à Business Central ?",
        a: "Oui, par les API de Business Central, avec une authentification Microsoft Entra ID.",
      },
      {
        q: "Des utilisateurs terrain doivent-ils avoir une licence Dynamics ?",
        a: "Selon les règles de licence de Microsoft, un usage indirect peut en nécessiter. Nous le vérifions avec vous avant de concevoir l’architecture.",
      },
    ],
  },
  {
    slug: "pipedrive-ou-crm-sur-mesure",
    market: "Pipedrive",
    title: "Pipedrive ou CRM sur mesure : que choisir ?",
    intro:
      "Pipedrive excelle dans le suivi d’un pipeline commercial simple. Un CRM sur mesure se justifie quand votre cycle de vente ou vos liens avec l’opérationnel sortent de ce cadre.",
    criteria: [
      { label: "Démarrage", market: "Très rapide", custom: "Cadrage puis livraisons par lots" },
      { label: "Cycle de vente", market: "Pipeline d’affaires par étapes", custom: "Votre cycle réel : prescription, appels d’offres, configuration" },
      { label: "Lien avec l’opérationnel", market: "Par intégrations", custom: "Natif avec vos outils métier" },
      { label: "Coût", market: "Abonnement par utilisateur", custom: "Investissement puis maintenance" },
      { label: "Données", market: "Hébergées chez l’éditeur", custom: "Hébergement choisi, code vous appartient" },
    ],
    whenMarket: [
      "Votre vente suit un pipeline classique de prospection à signature",
      "L’équipe commerciale est réduite",
      "Vous voulez démarrer tout de suite",
    ],
    whenCustom: [
      "Votre cycle de vente implique prescripteurs, chiffrage technique ou appels d’offres",
      "Les commerciaux ressaisissent des informations de l’ERP",
      "Le CRM doit piloter des processus après la vente",
    ],
    hybrid:
      "Pipedrive peut rester l’outil des commerciaux, connecté par API à vos outils de chiffrage, de production ou de facturation.",
    service: "crm",
    integration: "pipedrive",
    faq: [
      {
        q: "Peut-on migrer de Pipedrive vers un CRM sur mesure ?",
        a: "Oui. Affaires, contacts, organisations et activités sont repris par API, avec leur historique.",
      },
      {
        q: "Peut-on connecter Pipedrive à notre ERP ?",
        a: "Oui, par l’API et les webhooks de Pipedrive, pour créer les commandes et remonter les données de facturation.",
      },
    ],
  },
  {
    slug: "zoho-ou-crm-sur-mesure",
    market: "Zoho CRM",
    title: "Zoho CRM ou CRM sur mesure : que choisir ?",
    intro:
      "Zoho CRM propose un CRM complet et personnalisable à un coût accessible. Un CRM sur mesure se justifie quand la personnalisation devient un projet en soi.",
    criteria: [
      { label: "Couverture", market: "Large, avec de nombreuses applications Zoho autour", custom: "Centrée sur vos usages" },
      { label: "Personnalisation", market: "Modules, champs, scripts dans la plateforme", custom: "Totale, dans le périmètre choisi" },
      { label: "Ergonomie", market: "Générique, riche en options", custom: "Épurée, adaptée à chaque profil" },
      { label: "Coût", market: "Abonnement par utilisateur et par édition", custom: "Investissement puis maintenance" },
      { label: "Réversibilité", market: "Export des données", custom: "Code et données vous appartiennent" },
    ],
    whenMarket: [
      "Vous voulez un CRM complet rapidement et à coût maîtrisé",
      "Vos besoins sont couverts par le paramétrage",
      "Vous utilisez déjà d’autres applications Zoho",
    ],
    whenCustom: [
      "Les scripts et personnalisations deviennent difficiles à maintenir",
      "Vos utilisateurs n’utilisent qu’une fraction de l’outil",
      "Le CRM doit s’intégrer étroitement à vos processus métier",
    ],
    hybrid:
      "Zoho CRM peut rester la base commerciale, enrichie par une application sur mesure pour le chiffrage, le terrain ou le portail client.",
    service: "crm",
    integration: "zoho-crm",
    faq: [
      {
        q: "Peut-on reprendre les données de Zoho CRM ?",
        a: "Oui, par l’API ou par export, y compris les modules personnalisés et l’historique des activités.",
      },
      {
        q: "Zoho CRM peut-il dialoguer avec une application sur mesure ?",
        a: "Oui, par son API REST et ses notifications, dans les deux sens.",
      },
    ],
  },
];
