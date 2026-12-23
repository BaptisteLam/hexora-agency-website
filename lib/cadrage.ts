/**
 * Simulateur « Cadrage express » : pour chaque irritant courant, la réponse type que nous rédigerions
 * après un premier échange. Contenu écrit par l'équipe (pas de génération automatique).
 */
export type CadrageCase = {
  id: string;
  /** Formulation de l'irritant, à la première personne */
  pain: string;
  /** Slug du service recommandé (lib/services.ts) */
  service: string;
  diagnosis: string;
  build: string;
  modules: string[];
  connections: string[];
  firstRelease: string;
};

export const cadrageCases: CadrageCase[] = [
  {
    id: "ressaisies",
    pain: "On ressaisit les mêmes données dans trois outils",
    service: "integrations-api",
    diagnosis:
      "Le problème n’est pas vos outils, c’est qu’ils ne se parlent pas. Chaque ressaisie coûte du temps et crée des écarts entre les systèmes.",
    build: "Une couche d’intégration qui synchronise clients, commandes et factures entre vos outils, avec reprise automatique en cas d’erreur.",
    modules: ["Référentiel commun", "Synchronisation planifiée ou temps réel", "Journal des échanges", "Alertes en cas d’échec"],
    connections: ["ERP", "CRM", "Comptabilité", "E-commerce"],
    firstRelease: "Le flux qui fait perdre le plus de temps, automatisé de bout en bout, puis les autres un par un.",
  },
  {
    id: "tableurs",
    pain: "Toute l’activité tient dans des tableurs partagés",
    service: "applications-web",
    diagnosis:
      "Le tableur a fait ses preuves, mais il atteint ses limites : versions concurrentes, formules cassées, aucun droit d’accès, aucun historique.",
    build: "Une application web qui reprend votre logique métier, avec une seule source de vérité, des droits par profil et un historique complet.",
    modules: ["Saisie guidée et contrôlée", "Tableaux de bord", "Droits par profil", "Historique des modifications"],
    connections: ["Import de vos fichiers existants", "Export Excel", "Authentification Microsoft ou Google"],
    firstRelease: "Le processus central reproduit à l’identique, puis enrichi de ce que le tableur ne savait pas faire.",
  },
  {
    id: "terrain",
    pain: "Nos équipes terrain remplissent encore des rapports papier",
    service: "applications-web",
    diagnosis:
      "Le papier crée un décalage : l’information arrive tard, incomplète, et doit être ressaisie au bureau. Les photos et signatures se perdent.",
    build: "Une application mobile utilisable sans réseau : rapports, photos, signature du client, synchronisés dès que la connexion revient.",
    modules: ["Rapports d’intervention", "Photos et signature", "Mode hors ligne", "Planning des techniciens"],
    connections: ["ERP ou outil de facturation", "Agenda partagé", "Envoi automatique du rapport au client"],
    firstRelease: "Le rapport d’intervention numérique, testé sur le terrain avec une équipe pilote.",
  },
  {
    id: "clients",
    pain: "Nos commerciaux n’ont pas de vision complète du client",
    service: "crm",
    diagnosis:
      "Les informations sont éclatées entre boîtes mail, fichiers et ERP. Personne ne sait qui a parlé au client en dernier, ni ce qui lui a été proposé.",
    build: "Un CRM construit autour de votre cycle de vente : fiche client unifiée, pipeline, relances et données remontées depuis l’ERP.",
    modules: ["Fiche client 360°", "Pipeline et prévisions", "Relances et tâches", "Reporting commercial"],
    connections: ["ERP (commandes, factures)", "Messagerie", "Signature électronique"],
    firstRelease: "La fiche client unifiée et le pipeline, adoptés par une équipe commerciale pilote.",
  },
  {
    id: "portail",
    pain: "Nos clients nous appellent pour suivre leurs dossiers",
    service: "intranet-extranet",
    diagnosis:
      "Chaque appel « où en est ma commande ? » mobilise une personne pour une information que le client pourrait consulter seul.",
    build: "Un extranet client sécurisé : suivi des dossiers en temps réel, documents téléchargeables, demandes en ligne.",
    modules: ["Espace client sécurisé", "Suivi des commandes ou dossiers", "Documents et factures", "Formulaire de demandes"],
    connections: ["ERP", "GED ou stockage documentaire", "Notifications par e-mail"],
    firstRelease: "Le suivi des dossiers en libre-service, ouvert à un premier groupe de clients.",
  },
  {
    id: "pilotage",
    pain: "La direction attend des jours pour avoir ses chiffres",
    service: "erp",
    diagnosis:
      "Les indicateurs sont reconstruits à la main à partir d’exports. Quand le tableau arrive, il est déjà daté, et chacun a sa propre version.",
    build: "Un back-office qui centralise les données d’activité et calcule vos indicateurs en continu, avec un tableau de bord par niveau de décision.",
    modules: ["Référentiel unique", "Indicateurs calculés en continu", "Tableaux de bord par profil", "Exports et alertes"],
    connections: ["ERP", "Comptabilité", "Outils de production ou de vente"],
    firstRelease: "Le tableau de bord de direction alimenté automatiquement, sur les indicateurs prioritaires.",
  },
];
