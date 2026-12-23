export type FaqItem = { q: string; a: string };

/** Questions communes à toutes les pages service */
const common: FaqItem[] = [
  {
    q: "À qui appartient le code source ?",
    a: "À vous. Le code, la documentation et les accès vous sont remis : vous restez libre de faire évoluer le produit avec nous, en interne ou avec un autre prestataire.",
  },
  {
    q: "Assurez-vous la maintenance après la mise en production ?",
    a: "Oui. Nous proposons un contrat de maintenance qui couvre les mises à jour de sécurité, la supervision, les corrections et les évolutions fonctionnelles.",
  },
];

/** [À relire] FAQ par service (slug de lib/services.ts) */
export const serviceFaq: Record<string, FaqItem[]> = {
  "applications-web": [
    {
      q: "Pouvez-vous reprendre une application existante ?",
      a: "Oui. Nous commençons par un audit du code et de l’architecture, puis proposons soit une reprise progressive, soit une refonte par modules pour ne jamais interrompre l’activité.",
    },
    ...common,
  ],
  saas: [
    {
      q: "Combien de temps pour lancer un MVP SaaS ?",
      a: "Un MVP se concentre sur le parcours qui prouve la valeur de votre offre. Sa durée dépend du périmètre retenu au cadrage ; l’objectif est toujours de mettre un produit entre les mains de vrais clients le plus tôt possible.",
    },
    {
      q: "Gérez-vous les abonnements et la facturation ?",
      a: "Oui : offres, périodes d’essai, paiement récurrent, factures et gestion des changements de formule, via un prestataire de paiement reconnu.",
    },
    ...common,
  ],
  "intranet-extranet": [
    {
      q: "L’intranet peut-il utiliser nos comptes Microsoft ou Google ?",
      a: "Oui. Nous mettons en place l’authentification unique (SSO) avec votre annuaire existant pour que vos collaborateurs se connectent avec leurs identifiants habituels.",
    },
    {
      q: "Peut-on ouvrir l’intranet à nos clients ou partenaires ?",
      a: "Oui, sous forme d’extranet : chaque profil n’accède qu’aux espaces et documents qui le concernent, avec un journal des accès.",
    },
    ...common,
  ],
  crm: [
    {
      q: "Pourquoi un CRM sur mesure plutôt qu’un CRM du marché ?",
      a: "Quand votre cycle de vente est spécifique ou que vos équipes contournent l’outil actuel, un CRM sur mesure épouse votre process au lieu de l’imposer. Si un outil du marché vous convient, nous vous le dirons.",
    },
    {
      q: "Pouvez-vous reprendre les données de notre CRM actuel ?",
      a: "Oui. Nous extrayons, nettoyons et importons vos contacts, comptes, opportunités et historiques, avec un contrôle de qualité avant la bascule.",
    },
    ...common,
  ],
  erp: [
    {
      q: "Faut-il remplacer tout notre système d’un coup ?",
      a: "Non. Nous déployons module par module, en commençant par celui qui apporte le plus de valeur, et connectons les nouveaux modules à vos outils existants pendant la transition.",
    },
    {
      q: "Un ERP sur mesure est-il plus adapté qu’un progiciel ?",
      a: "Un progiciel convient quand vos process sont standards. Le sur mesure se justifie quand vos opérations sont spécifiques ou que les adaptations d’un progiciel deviennent plus coûteuses que le développement. Nous vous aidons à trancher au cadrage.",
    },
    ...common,
  ],
  "integrations-api": [
    {
      q: "Quels outils pouvez-vous connecter ?",
      a: "Tout outil qui expose une API, des webhooks, une base de données accessible ou des exports automatisables : ERP, CRM, comptabilité, e-commerce, outils RH, messagerie…",
    },
    {
      q: "Que se passe-t-il si une synchronisation échoue ?",
      a: "Les échanges sont journalisés et rejoués automatiquement en cas d’erreur passagère ; les erreurs persistantes déclenchent une alerte pour être traitées rapidement.",
    },
    ...common,
  ],
};
