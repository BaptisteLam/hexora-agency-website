import type { Solution } from "../solutions";

/** [À relire] Cas d'usage, lot 2 : réseaux, adhérents, rendez-vous, appels d'offres, projets clients */
export const clientSolutions2: Solution[] = [
  {
    slug: "outil-reseau-franchise",
    name: "Outil de pilotage d’un réseau de franchise",
    short: "Réseau multi-sites",
    family: "Clients & partenaires",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Un seul outil pour animer, outiller et piloter votre réseau.",
    intro:
      "Franchisés, agences ou points de vente : une plateforme qui diffuse les standards du réseau, centralise les remontées de chaque site et donne à la tête de réseau une vision consolidée, sans exposer à chacun les données des autres.",
    signs: [
      "Les procédures et supports de communication circulent par e-mail et ne sont jamais à jour.",
      "Les chiffres des sites arrivent dans des formats différents, en retard.",
      "Les animateurs de réseau passent leurs visites à rattraper l’information.",
      "Chaque nouveau site met longtemps à appliquer les standards du réseau.",
    ],
    features: [
      { title: "Espace par site", text: "Chaque franchisé ou agence voit ses données, ses documents et ses actions." },
      { title: "Bibliothèque du réseau", text: "Manuels, procédures, supports marketing et actualités dans leur dernière version." },
      { title: "Remontées d’activité", text: "Chiffres et indicateurs saisis ou récupérés automatiquement, consolidés pour la tête de réseau." },
      { title: "Visites d’animation", text: "Grilles de visite, plans d’actions et suivi entre deux passages." },
      { title: "Commandes au réseau", text: "Commandes de produits ou de supports auprès de la centrale." },
      { title: "Ouverture de nouveaux sites", text: "Parcours d’ouverture avec étapes, documents et formations." },
    ],
    data: ["Sites et franchisés", "Utilisateurs et rôles", "Documents du réseau", "Indicateurs d’activité", "Visites et plans d’actions", "Commandes"],
    firstRelease: [
      "Espace documentaire du réseau avec droits par site",
      "Remontée mensuelle des indicateurs",
      "Tableau de bord consolidé pour la tête de réseau",
    ],
    integrations: ["microsoft-365", "google-workspace", "sage"],
    sectors: [
      { sector: "distribution-negoce", text: "Réseaux d’agences ou de points de vente sous enseigne commune." },
      { sector: "services-b2b", text: "Réseaux de cabinets ou d’agences de services qui partagent méthodes et outils." },
      { sector: "immobilier", text: "Réseaux d’agences immobilières et partage des mandats et des standards." },
    ],
    guides: ["reseau-franchise-outil-multi-sites", "gestion-des-droits-roles", "intranet-collaborateurs-2026"],
    related: ["portail-client", "audits-inspections-terrain", "tableau-de-bord-pilotage"],
    faq: [
      {
        q: "Chaque franchisé voit-il uniquement ses données ?",
        a: "Oui. Les droits sont définis par site et par rôle ; seule la tête de réseau voit la consolidation.",
      },
      {
        q: "Peut-on récupérer les chiffres depuis les caisses ou l’ERP des sites ?",
        a: "Oui, quand ces outils proposent une API ou des exports ; sinon une saisie simple et contrôlée prend le relais.",
      },
      {
        q: "L’outil peut-il servir à la formation des nouveaux franchisés ?",
        a: "Oui, avec des parcours d’intégration, des contenus et un suivi de progression.",
      },
    ],
  },
  {
    slug: "gestion-des-adherents",
    name: "Plateforme de gestion des adhérents",
    short: "Adhérents",
    family: "Clients & partenaires",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Adhésions, cotisations et services aux membres, au même endroit.",
    intro:
      "Fédérations professionnelles, syndicats, groupements, associations : une plateforme qui gère le cycle de l’adhésion, l’espace membre et les services réservés, connectée à votre comptabilité.",
    signs: [
      "Les renouvellements d’adhésion sont relancés à la main, un par un.",
      "Le fichier des membres existe en plusieurs versions.",
      "Les membres demandent régulièrement leurs attestations ou leurs factures.",
      "Les contenus réservés aux adhérents circulent par e-mail.",
    ],
    features: [
      { title: "Adhésion en ligne", text: "Formulaire, pièces, validation et paiement de la cotisation." },
      { title: "Renouvellements", text: "Relances automatiques avant échéance, suivi des retards." },
      { title: "Espace membre", text: "Profil, attestations, factures, documents et contenus réservés." },
      { title: "Annuaire des membres", text: "Annuaire consultable selon les règles de visibilité choisies par chaque membre." },
      { title: "Événements", text: "Inscriptions aux réunions, formations et assemblées, avec tarifs membres." },
      { title: "Comptabilité", text: "Cotisations et paiements transmis à la comptabilité." },
    ],
    data: ["Membres et organisations", "Adhésions et cotisations", "Paiements", "Documents réservés", "Événements", "Préférences de visibilité"],
    firstRelease: [
      "Espace membre avec attestation et facture",
      "Renouvellement en ligne avec paiement",
      "Relances automatiques avant échéance",
    ],
    integrations: ["stripe", "pennylane", "google-workspace", "microsoft-365"],
    sectors: [
      { sector: "services-b2b", text: "Organisations professionnelles et réseaux d’entreprises qui servent leurs membres." },
      { sector: "sante-medico-social", text: "Fédérations et associations du secteur, avec contenus réservés et événements." },
    ],
    guides: ["espace-client-self-service", "rgpd-application-metier", "saas-abonnements-facturation"],
    related: ["portail-client", "gestion-de-la-formation", "outil-reseau-franchise"],
    faq: [
      {
        q: "Peut-on payer la cotisation en ligne ?",
        a: "Oui, par carte ou prélèvement via un prestataire de paiement, avec facture générée automatiquement.",
      },
      {
        q: "Peut-on gérer des adhésions d’organisations avec plusieurs contacts ?",
        a: "Oui. Une organisation adhère, et plusieurs de ses collaborateurs accèdent à l’espace membre.",
      },
      {
        q: "Les données des membres sont-elles protégées ?",
        a: "Oui : droits d’accès, choix de visibilité par membre, hébergement en Europe et durées de conservation définies.",
      },
    ],
  },
  {
    slug: "prise-de-rendez-vous",
    name: "Application de prise de rendez-vous",
    short: "Prise de rendez-vous",
    family: "Clients & partenaires",
    service: "applications-web",
    screen: "hero",
    headline: "Des rendez-vous pris en ligne selon vos vraies règles d’organisation.",
    intro:
      "Plusieurs agences, plusieurs métiers, des durées et des compétences différentes : une application de prise de rendez-vous qui propose les bons créneaux, prépare le rendez-vous et s’intègre à vos agendas et à votre CRM.",
    signs: [
      "Les rendez-vous se prennent par téléphone, aux heures d’ouverture seulement.",
      "Les outils de réservation standards ne gèrent pas vos règles d’affectation.",
      "Les clients arrivent sans les documents nécessaires.",
      "Les absences au rendez-vous ne sont pas mesurées.",
    ],
    features: [
      { title: "Créneaux selon vos règles", text: "Durée par motif, compétences requises, temps de trajet, capacité par agence." },
      { title: "Multi-agences", text: "Le client choisit le lieu ou le plus proche lui est proposé." },
      { title: "Préparation du rendez-vous", text: "Questions préalables et documents à fournir au moment de la réservation." },
      { title: "Rappels", text: "Confirmation et rappels par e-mail ou SMS, modification et annulation en ligne." },
      { title: "Agendas des équipes", text: "Synchronisation avec Outlook ou Google Agenda." },
      { title: "Suivi et statistiques", text: "Rendez-vous par motif, délais d’attente, taux d’absence." },
    ],
    data: ["Agences et lieux", "Collaborateurs et compétences", "Motifs et durées", "Créneaux", "Rendez-vous", "Clients"],
    firstRelease: [
      "Prise de rendez-vous en ligne pour les motifs principaux",
      "Synchronisation avec les agendas des équipes",
      "Rappels automatiques",
    ],
    integrations: ["microsoft-365", "google-workspace", "hubspot", "salesforce"],
    sectors: [
      { sector: "services-b2b", text: "Rendez-vous avec les clients d’un cabinet, selon l’expertise et l’agence." },
      { sector: "immobilier", text: "Visites de biens et états des lieux planifiés en ligne." },
      { sector: "sante-medico-social", text: "Rendez-vous d’accueil ou d’évaluation, préparés en amont." },
    ],
    guides: ["espace-client-self-service", "planification-des-ressources", "ux-applications-metier"],
    related: ["planification-des-ressources", "portail-client", "gestion-des-reservations"],
    faq: [
      {
        q: "Pourquoi ne pas utiliser un outil de prise de rendez-vous du marché ?",
        a: "Pour des règles simples, c’est la bonne solution. Le sur-mesure se justifie quand l’affectation dépend de compétences, de zones ou de données de vos autres outils.",
      },
      {
        q: "Les rendez-vous apparaissent-ils dans notre CRM ?",
        a: "Oui. Le rendez-vous est rattaché à la fiche du client ou créé comme nouveau contact.",
      },
      {
        q: "Peut-on limiter le nombre de rendez-vous par jour ?",
        a: "Oui, par collaborateur, par agence ou par motif.",
      },
    ],
  },
  {
    slug: "reponse-appels-offres",
    name: "Outil de gestion des appels d’offres",
    short: "Appels d’offres",
    family: "Clients & partenaires",
    service: "applications-web",
    screen: "crm",
    headline: "Répondre à plus d’appels d’offres, mieux, sans repartir de zéro.",
    intro:
      "Veille, décision de répondre, répartition des contributions, bibliothèque de réponses et de références, suivi des résultats : un outil qui structure vos réponses aux appels d’offres publics et privés.",
    signs: [
      "Chaque réponse commence par la recherche d’anciens mémoires dans les dossiers partagés.",
      "Les échéances sont suivies dans un tableur et certaines sont manquées.",
      "Les attestations administratives expirent au mauvais moment.",
      "Personne ne sait pourquoi les offres sont gagnées ou perdues.",
    ],
    features: [
      { title: "Qualification", text: "Fiche par consultation, critères de décision et validation de la réponse." },
      { title: "Planning de réponse", text: "Tâches, contributeurs et échéances jusqu’au dépôt." },
      { title: "Bibliothèque de contenus", text: "Paragraphes types, méthodologies et références classés et réutilisables." },
      { title: "Pièces administratives", text: "Attestations et certificats à jour, avec alertes d’expiration." },
      { title: "Assistance par IA", text: "Proposition de premières réponses à partir de vos contenus validés, relues par vos équipes." },
      { title: "Analyse des résultats", text: "Taux de réussite, motifs de rejet et prix des concurrents quand ils sont connus." },
    ],
    data: ["Consultations", "Lots et critères", "Contributions et tâches", "Contenus réutilisables", "Références clients", "Résultats"],
    firstRelease: [
      "Suivi des consultations et des échéances",
      "Bibliothèque de contenus et de références",
      "Alertes sur les pièces administratives",
    ],
    integrations: ["microsoft-365", "google-workspace", "salesforce"],
    sectors: [
      { sector: "btp", text: "Réponses aux marchés de travaux, avec mémoires techniques et références de chantiers." },
      { sector: "services-b2b", text: "Appels d’offres de prestations intellectuelles, avec CV et méthodologies." },
      { sector: "sante-medico-social", text: "Réponses aux appels à projets et aux consultations des financeurs publics." },
    ],
    guides: ["rag-ia-documents-internes", "gestion-documentaire-sur-mesure", "ia-generative-applications-metier-cas-usage"],
    related: ["base-de-connaissances-ia", "gestion-documentaire", "gestion-de-projets-clients"],
    faq: [
      {
        q: "L’IA peut-elle rédiger nos réponses ?",
        a: "Elle peut proposer un premier jet à partir de vos contenus validés, en citant ses sources. La relecture et l’adaptation restent humaines.",
      },
      {
        q: "L’outil dépose-t-il les offres sur les plateformes d’achat public ?",
        a: "Non, le dépôt reste fait sur la plateforme de l’acheteur. L’outil prépare et archive le dossier déposé.",
      },
      {
        q: "Peut-on reprendre nos anciens mémoires techniques ?",
        a: "Oui. Ils sont importés et découpés en contenus réutilisables, classés par thème.",
      },
    ],
  },
  {
    slug: "gestion-de-projets-clients",
    name: "Application de gestion de projets clients",
    short: "Projets clients",
    family: "Pilotage & fonctions support",
    service: "applications-web",
    screen: "hero",
    headline: "Chaque projet client suivi du devis à la facture, marge comprise.",
    intro:
      "Affaires, phases, budgets, temps, achats, jalons et facturation : une application qui suit chaque projet client selon votre façon de travailler et montre la rentabilité réelle pendant le projet, pas après.",
    signs: [
      "L’avancement des projets est suivi dans des tableurs propres à chaque chef de projet.",
      "La marge d’un projet n’est connue qu’à sa clôture.",
      "La facturation par jalons dépend de la mémoire de chacun.",
      "Les outils de gestion de projet généralistes ne gèrent ni budget ni facturation.",
    ],
    features: [
      { title: "Fiche affaire", text: "Client, contrat, phases, équipe et documents du projet." },
      { title: "Budget et engagé", text: "Budget par phase comparé aux temps, achats et sous-traitance engagés." },
      { title: "Jalons et livrables", text: "Échéances, validation client et déclenchement de la facturation." },
      { title: "Reste à faire", text: "Estimation du reste à faire par le chef de projet pour prévoir la marge finale." },
      { title: "Facturation", text: "Factures de jalons ou au temps passé préparées pour la comptabilité." },
      { title: "Portefeuille", text: "Vue de tous les projets : santé, retards, marge prévisionnelle." },
    ],
    data: ["Affaires et clients", "Phases et budgets", "Temps et achats", "Jalons", "Factures", "Prévisions"],
    firstRelease: [
      "Fiche affaire avec budget par phase",
      "Rapprochement des temps et des achats",
      "Vue portefeuille de la direction",
    ],
    integrations: ["pennylane", "sage", "hubspot", "microsoft-365"],
    sectors: [
      { sector: "services-b2b", text: "Missions de conseil ou d’ingénierie au forfait ou en régie." },
      { sector: "industrie", text: "Affaires à la commande, de l’étude à la livraison." },
      { sector: "btp", text: "Suivi économique des chantiers, du devis à la situation de travaux." },
    ],
    guides: ["services-b2b-cabinet-outil-interne", "suivi-des-temps-application", "tableau-de-bord-pilotage-kpi"],
    related: ["application-suivi-des-temps", "tableau-de-bord-pilotage", "reponse-appels-offres"],
    faq: [
      {
        q: "Quelle différence avec un outil de gestion de projet comme ceux du marché ?",
        a: "Les outils généralistes suivent les tâches. Une application de gestion d’affaires suit aussi le budget, la marge et la facturation, selon vos règles.",
      },
      {
        q: "Peut-on gérer des projets au forfait et en régie ?",
        a: "Oui, avec des règles de facturation et de calcul de marge propres à chaque mode.",
      },
      {
        q: "Les temps peuvent-ils venir d’un autre outil ?",
        a: "Oui. Ils sont importés depuis votre outil de suivi des temps ou saisis dans l’application.",
      },
    ],
  },
];
