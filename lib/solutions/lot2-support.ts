import type { Solution } from "../solutions";

/** [À relire] Cas d'usage, lot 2 : RH, notes de frais, formation, assistant IA documentaire */
export const supportSolutions2: Solution[] = [
  {
    slug: "gestion-des-candidatures",
    name: "Application de gestion des candidatures",
    short: "Recrutement",
    family: "Pilotage & fonctions support",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Des recrutements suivis de l’annonce à l’arrivée, sans CV perdu.",
    intro:
      "Offres, candidatures, entretiens, avis des managers et réponses aux candidats : une application de suivi des recrutements adaptée à vos métiers et à vos sites, conforme au RGPD.",
    signs: [
      "Les CV arrivent dans plusieurs boîtes e-mail et certains restent sans réponse.",
      "Les avis des managers sont donnés oralement et ne sont pas tracés.",
      "Les candidatures sont conservées sans durée définie.",
      "Personne ne sait combien de temps prend un recrutement ni où il bloque.",
    ],
    features: [
      { title: "Réception centralisée", text: "Candidatures du site carrière, des jobboards et des e-mails réunies au même endroit." },
      { title: "Étapes par poste", text: "Présélection, entretiens, tests et décision, adaptés à chaque métier." },
      { title: "Avis structurés", text: "Grilles d’évaluation partagées entre RH et managers." },
      { title: "Communication avec les candidats", text: "Accusés de réception, invitations et réponses à partir de modèles." },
      { title: "Conservation conforme", text: "Durées de conservation appliquées et consentement suivi." },
      { title: "Passage à l’intégration", text: "Le candidat retenu déclenche le parcours d’arrivée." },
    ],
    data: ["Postes et offres", "Candidats et candidatures", "Étapes et entretiens", "Évaluations", "Messages", "Consentements"],
    firstRelease: [
      "Réception centralisée des candidatures",
      "Étapes de recrutement et avis des managers",
      "Réponses aux candidats par modèles",
    ],
    integrations: ["microsoft-365", "google-workspace", "slack"],
    sectors: [
      { sector: "sante-medico-social", text: "Recrutements fréquents et multi-établissements, avec diplômes à vérifier." },
      { sector: "btp", text: "Recrutement de compagnons et d’intérimaires, avec habilitations à contrôler." },
      { sector: "logistique-transport", text: "Volumes de recrutement saisonniers sur plusieurs sites." },
    ],
    guides: ["rgpd-application-metier", "entretiens-rh-digitaliser", "workflow-validation-demandes"],
    related: ["onboarding-collaborateurs", "entretiens-annuels-rh", "gestion-de-la-formation"],
    faq: [
      {
        q: "Combien de temps peut-on garder une candidature ?",
        a: "La CNIL recommande de ne pas conserver une candidature non retenue plus de deux ans après le dernier contact sans l’accord du candidat. L’application applique la durée que vous fixez.",
      },
      {
        q: "Peut-on publier les offres sur notre site ?",
        a: "Oui, les offres ouvertes alimentent une page carrière et un formulaire de candidature.",
      },
      {
        q: "Les managers ont-ils accès à toutes les candidatures ?",
        a: "Non, uniquement à celles des postes qui les concernent.",
      },
    ],
  },
  {
    slug: "onboarding-collaborateurs",
    name: "Application d’intégration des collaborateurs",
    short: "Arrivées et départs",
    family: "Pilotage & fonctions support",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Chaque arrivée préparée, chaque départ sécurisé.",
    intro:
      "Matériel, accès, badges, formations obligatoires, documents à signer : une application qui orchestre les arrivées, mobilités et départs entre RH, managers, services généraux et informatique.",
    signs: [
      "Un nouveau collaborateur arrive sans ordinateur ni accès.",
      "Les accès d’un salarié parti restent ouverts plusieurs semaines.",
      "Chaque service tient sa propre liste de tâches pour une arrivée.",
      "Les formations obligatoires des nouveaux ne sont pas suivies.",
    ],
    features: [
      { title: "Parcours par profil", text: "Tâches adaptées au poste, au site et au type de contrat." },
      { title: "Tâches réparties", text: "Chaque service reçoit ses actions avec une échéance avant l’arrivée." },
      { title: "Accès et matériel", text: "Création des comptes et commande du matériel déclenchées automatiquement." },
      { title: "Espace du nouvel arrivant", text: "Documents, contacts, planning de la première semaine et formations." },
      { title: "Départs sécurisés", text: "Restitution du matériel et fermeture de tous les accès à la date de départ." },
      { title: "Suivi", text: "Avancement de chaque parcours et retards signalés." },
    ],
    data: ["Collaborateurs", "Postes et sites", "Parcours et tâches", "Comptes et accès", "Matériel attribué", "Formations obligatoires"],
    firstRelease: [
      "Parcours d’arrivée avec tâches par service",
      "Fermeture coordonnée des accès au départ",
      "Tableau de suivi des arrivées à venir",
    ],
    integrations: ["microsoft-365", "google-workspace", "slack"],
    sectors: [
      { sector: "services-b2b", text: "Arrivées fréquentes de consultants, avec matériel et accès aux outils clients." },
      { sector: "industrie", text: "Accueil sécurité et habilitations au poste avant la prise de fonction." },
      { sector: "sante-medico-social", text: "Accès aux dossiers et formations obligatoires selon le poste." },
    ],
    guides: ["authentification-unique-sso", "workflow-validation-demandes", "conduite-du-changement-nouvel-outil"],
    related: ["gestion-des-candidatures", "workflow-validation-demandes", "gestion-du-parc-materiel"],
    faq: [
      {
        q: "La création des comptes peut-elle être automatique ?",
        a: "Oui, avec Microsoft 365 ou Google Workspace : le compte est créé selon le poste et désactivé à la date de départ.",
      },
      {
        q: "Peut-on gérer les mobilités internes ?",
        a: "Oui. Un changement de poste ou de site déclenche les ajustements d’accès et de matériel correspondants.",
      },
      {
        q: "Les nouveaux arrivants ont-ils accès à l’application avant leur arrivée ?",
        a: "Si vous le souhaitez, un accès limité leur permet de préparer leurs documents et de découvrir l’entreprise.",
      },
    ],
  },
  {
    slug: "gestion-de-la-formation",
    name: "Application de gestion de la formation",
    short: "Formation",
    family: "Pilotage & fonctions support",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Les formations planifiées, suivies et prouvées, jusqu’au recyclage.",
    intro:
      "Plan de développement des compétences, inscriptions, convocations, émargement, évaluations et recyclages obligatoires : une application qui donne aux RH et aux managers une vision fiable des formations de chaque collaborateur.",
    signs: [
      "Les besoins de formation remontés en entretien ne sont pas consolidés.",
      "Les recyclages obligatoires sont découverts quand ils sont dépassés.",
      "Les feuilles d’émargement papier se perdent.",
      "Il faut plusieurs jours pour retrouver l’historique de formation d’un salarié.",
    ],
    features: [
      { title: "Catalogue et sessions", text: "Formations internes et externes, sessions, lieux et formateurs." },
      { title: "Inscriptions validées", text: "Demande du salarié ou du manager, validation et convocation." },
      { title: "Émargement numérique", text: "Signature sur tablette ou mobile, attestation générée." },
      { title: "Obligations et recyclages", text: "Formations réglementaires par poste, alertes avant échéance." },
      { title: "Évaluations", text: "Évaluation à chaud et à froid par les participants." },
      { title: "Plan et budget", text: "Plan de développement des compétences suivi par service." },
    ],
    data: ["Collaborateurs et postes", "Formations et sessions", "Inscriptions", "Émargements et attestations", "Obligations par poste", "Évaluations"],
    firstRelease: [
      "Suivi des formations obligatoires et alertes de recyclage",
      "Inscriptions et convocations",
      "Émargement numérique",
    ],
    integrations: ["microsoft-365", "google-workspace", "cegid"],
    sectors: [
      { sector: "btp", text: "Formations sécurité et habilitations exigées sur chantier, suivies par compagnon." },
      { sector: "industrie", text: "Formations au poste et habilitations reliées à la polyvalence." },
      { sector: "sante-medico-social", text: "Formations obligatoires des équipes soignantes et éducatives." },
    ],
    guides: ["entretiens-rh-digitaliser", "conduite-du-changement-nouvel-outil", "signature-electronique-application-metier"],
    related: ["entretiens-annuels-rh", "onboarding-collaborateurs", "planification-des-ressources"],
    faq: [
      {
        q: "L’émargement numérique est-il valable ?",
        a: "Il est accepté par de nombreux financeurs dès lors qu’il identifie le participant, la date et la session de façon fiable. Vérifiez les exigences de votre financeur.",
      },
      {
        q: "Peut-on relier les formations aux compétences ?",
        a: "Oui. Une formation suivie peut mettre à jour le niveau de compétence ou l’habilitation correspondante.",
      },
      {
        q: "Les managers voient-ils les formations de leur équipe ?",
        a: "Oui, avec les échéances à venir et les demandes à valider.",
      },
    ],
  },
  {
    slug: "gestion-des-notes-de-frais",
    name: "Application de gestion des notes de frais",
    short: "Notes de frais",
    family: "Pilotage & fonctions support",
    service: "intranet-extranet",
    screen: "intranet",
    headline: "Des notes de frais saisies en photo, contrôlées et remboursées sans relance.",
    intro:
      "Photo du justificatif, lecture automatique, règles de votre politique de frais, validation et export comptable : une application de notes de frais intégrée à vos circuits et à vos outils.",
    signs: [
      "Les justificatifs papier se perdent avant d’arriver à la comptabilité.",
      "Chaque note de frais demande des allers-retours pour une pièce manquante.",
      "La politique de frais est appliquée différemment selon les managers.",
      "La saisie comptable des frais prend des heures chaque mois.",
    ],
    features: [
      { title: "Justificatif en photo", text: "Montant, date, TVA et fournisseur lus automatiquement, corrigés si besoin." },
      { title: "Politique de frais", text: "Plafonds, catégories et règles appliqués à la saisie." },
      { title: "Indemnités kilométriques", text: "Calcul selon le barème en vigueur et le véhicule déclaré." },
      { title: "Validation", text: "Circuit de validation par le manager, puis contrôle comptable." },
      { title: "Export comptable", text: "Écritures et justificatifs transmis à la comptabilité." },
      { title: "Refacturation", text: "Frais rattachés à un client ou un projet pour être refacturés." },
    ],
    data: ["Collaborateurs", "Dépenses et justificatifs", "Catégories et plafonds", "Validations", "Projets et clients", "Écritures comptables"],
    firstRelease: [
      "Saisie des frais en photo sur mobile",
      "Validation par le manager",
      "Export vers la comptabilité",
    ],
    integrations: ["pennylane", "sage", "cegid", "qonto"],
    sectors: [
      { sector: "services-b2b", text: "Frais des consultants refacturés aux clients, rattachés aux missions." },
      { sector: "btp", text: "Frais de déplacement et de grand déplacement des équipes de chantier." },
      { sector: "distribution-negoce", text: "Frais des commerciaux itinérants, avec indemnités kilométriques." },
    ],
    guides: ["workflow-validation-demandes", "ia-extraction-documents", "facturation-electronique-2026-pme-eti"],
    related: ["workflow-validation-demandes", "extraction-documents-ia", "gestion-de-projets-clients"],
    faq: [
      {
        q: "Les justificatifs numérisés suffisent-ils ?",
        a: "Les justificatifs numérisés peuvent remplacer les originaux papier sous réserve d’un procédé de numérisation conforme aux exigences fiscales. Nous le mettons en place avec votre expert-comptable.",
      },
      {
        q: "Peut-on gérer plusieurs politiques de frais ?",
        a: "Oui, par entité, par statut ou par type de déplacement.",
      },
      {
        q: "Pourquoi du sur-mesure plutôt qu’un outil du marché ?",
        a: "Un outil du marché suffit souvent. Le sur-mesure se justifie quand les frais doivent s’intégrer à vos projets, à votre facturation ou à des règles très spécifiques.",
      },
    ],
  },
  {
    slug: "base-de-connaissances-ia",
    name: "Assistant IA sur vos documents internes",
    short: "Assistant documentaire IA",
    family: "Pilotage & fonctions support",
    service: "integrations-api",
    screen: "api",
    headline: "Des réponses fiables tirées de vos documents, avec leurs sources.",
    intro:
      "Procédures, notices, contrats, base de réponses : un assistant d’IA qui répond aux questions de vos équipes à partir de vos propres documents, cite ses sources et respecte les droits d’accès de chacun.",
    signs: [
      "Les mêmes questions reviennent sans cesse aux experts de l’entreprise.",
      "L’information existe, mais personne ne sait dans quel document.",
      "Les nouveaux arrivants mettent des mois à trouver leurs repères.",
      "Des équipes utilisent des assistants d’IA grand public avec des documents internes.",
    ],
    features: [
      { title: "Recherche dans vos sources", text: "SharePoint, Drive, base documentaire ou application métier indexés selon vos règles." },
      { title: "Réponses sourcées", text: "Chaque réponse cite les passages et documents utilisés." },
      { title: "Droits respectés", text: "Un utilisateur n’obtient de réponses qu’à partir des documents auxquels il a accès." },
      { title: "Mise à jour continue", text: "Les nouveaux documents et versions sont pris en compte automatiquement." },
      { title: "Retours des utilisateurs", text: "Réponses notées pour repérer les documents manquants ou obsolètes." },
      { title: "Fournisseur maîtrisé", text: "Modèle choisi selon la confidentialité, avec hébergement en Europe possible." },
    ],
    data: ["Sources documentaires", "Documents et versions", "Index de recherche", "Droits d’accès", "Questions et réponses", "Retours des utilisateurs"],
    firstRelease: [
      "Un périmètre documentaire prioritaire indexé",
      "Assistant accessible à un groupe pilote",
      "Mesure de la qualité des réponses",
    ],
    integrations: ["microsoft-365", "google-workspace", "slack"],
    sectors: [
      { sector: "industrie", text: "Notices, gammes et retours d’expérience mis à disposition des techniciens." },
      { sector: "services-b2b", text: "Méthodologies, modèles et réponses types d’un cabinet." },
      { sector: "sante-medico-social", text: "Protocoles et procédures accessibles rapidement aux équipes." },
    ],
    guides: ["rag-ia-documents-internes", "securite-ia-generative-risques", "preparer-donnees-pour-ia", "ia-et-rgpd"],
    related: ["gestion-documentaire", "extraction-documents-ia", "reponse-appels-offres"],
    faq: [
      {
        q: "Nos documents servent-ils à entraîner le modèle ?",
        a: "Non. Les documents sont recherchés au moment de la question et transmis au modèle pour cette seule réponse, avec des fournisseurs qui excluent l’entraînement sur vos données.",
      },
      {
        q: "Que se passe-t-il si l’information n’existe pas ?",
        a: "L’assistant est conçu pour le dire plutôt que d’inventer, et la question est signalée pour compléter la documentation.",
      },
      {
        q: "Peut-on l’utiliser dans Teams ou Slack ?",
        a: "Oui, l’assistant peut être disponible dans l’outil de messagerie de vos équipes.",
      },
    ],
  },
];
