/**
 * Fonctionnalités d'IA que nous intégrons dans des applications métier.
 * Les démonstrations sont des scénarios illustratifs (données fictives).
 */
export type AiFeature = {
  id: string;
  title: string;
  pitch: string;
  benefits: string[];
  demo: { prompt: string; promptLabel: string; answer: { k?: string; v: string }[] };
};

export const aiFeatures: AiFeature[] = [
  {
    id: "recherche",
    title: "Interroger ses données en français",
    pitch:
      "Vos équipes posent leur question comme à un collègue, l’application répond à partir de vos propres données, avec les droits de chacun.",
    benefits: ["Plus besoin de connaître les filtres ou les exports", "Réponses sourcées et vérifiables", "Respect des droits d’accès existants"],
    demo: {
      promptLabel: "Question",
      prompt: "Quelles commandes du client Durand sont en retard cette semaine ?",
      answer: [
        { v: "3 commandes en retard pour Durand SA :" },
        { k: "CMD-2291", v: "livraison prévue lundi, en attente de stock" },
        { k: "CMD-2304", v: "bloquée en validation crédit" },
        { k: "CMD-2310", v: "transporteur non affecté" },
      ],
    },
  },
  {
    id: "documents",
    title: "Lire les documents à votre place",
    pitch:
      "Factures fournisseurs, bons de livraison, bons de commande : les informations utiles sont extraites et pré-remplies, un collaborateur valide.",
    benefits: ["Moins de saisie manuelle", "Contrôles de cohérence automatiques", "Validation humaine avant enregistrement"],
    demo: {
      promptLabel: "Document reçu",
      prompt: "facture_fournisseur_0412.pdf (2 pages)",
      answer: [
        { k: "Fournisseur", v: "Acier Nord Distribution" },
        { k: "N° facture", v: "FA-2026-0412" },
        { k: "Montant HT", v: "18 420,00 €" },
        { k: "Commande liée", v: "BC-7781 · écart de quantité détecté sur 1 ligne" },
      ],
    },
  },
  {
    id: "tri",
    title: "Trier et router les demandes",
    pitch:
      "Les e-mails et formulaires entrants sont classés, priorisés et envoyés à la bonne personne, avec un résumé et une proposition de réponse.",
    benefits: ["Délais de réponse raccourcis", "Aucune demande oubliée", "Règles de routage que vous gardez en main"],
    demo: {
      promptLabel: "E-mail entrant",
      prompt: "« Bonjour, la machine 4 est à l’arrêt depuis ce matin, pouvez-vous envoyer un technicien ? »",
      answer: [
        { k: "Catégorie", v: "Intervention SAV" },
        { k: "Priorité", v: "Haute · arrêt de production" },
        { k: "Affecté à", v: "Équipe maintenance Nord" },
        { k: "Réponse proposée", v: "Accusé de réception + créneau d’intervention" },
      ],
    },
  },
  {
    id: "redaction",
    title: "Rédiger et résumer",
    pitch:
      "Comptes rendus de visite, synthèses de dossiers, réponses types : l’application prépare un premier jet à partir des données, vos équipes l’ajustent.",
    benefits: ["Un premier jet en quelques secondes", "Ton et format de votre entreprise", "Toujours relu par un humain"],
    demo: {
      promptLabel: "Demande",
      prompt: "Résume l’historique du chantier Les Tilleuls pour la réunion de demain.",
      answer: [
        { v: "Gros œuvre terminé avec 4 jours d’avance." },
        { v: "2 réserves ouvertes sur le lot électricité, relancées le 8." },
        { v: "Point d’attention : livraison des menuiseries décalée d’une semaine." },
      ],
    },
  },
  {
    id: "prevision",
    title: "Anticiper plutôt que constater",
    pitch:
      "À partir de votre historique, l’application signale les ruptures probables, les clients qui décrochent ou les retards qui se profilent.",
    benefits: ["Alertes avant qu’il ne soit trop tard", "Indicateurs expliqués, pas une boîte noire", "Seuils ajustables par vos équipes"],
    demo: {
      promptLabel: "Alerte du jour",
      prompt: "Analyse des stocks et des commandes en cours",
      answer: [
        { k: "Article", v: "Joint torique 42 mm" },
        { k: "Risque", v: "rupture probable sous 9 jours" },
        { k: "Pourquoi", v: "commandes en hausse sur 3 semaines, délai fournisseur de 12 jours" },
        { k: "Suggestion", v: "commande de réapprovisionnement préparée, à valider" },
      ],
    },
  },
];

export const aiGuardrails = [
  { t: "Vos données restent les vôtres", d: "Hébergement en Europe, aucun usage de vos données pour entraîner des modèles tiers." },
  { t: "Un humain garde la main", d: "Les actions sensibles sont proposées, jamais exécutées sans validation." },
  { t: "Traçabilité", d: "Chaque suggestion est journalisée : on sait d’où vient l’information et qui l’a validée." },
  { t: "Le bon outil au bon endroit", d: "Nous n’ajoutons de l’IA que là où elle fait gagner du temps, mesuré avec vos équipes." },
];
