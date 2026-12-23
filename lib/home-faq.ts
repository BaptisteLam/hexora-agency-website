import type { FaqItem } from "./service-faq";

/** FAQ de l'accueil : réponses courtes et factuelles, faciles à citer pour les moteurs et les IA. */
export const homeFaq: FaqItem[] = [
  {
    q: "Que fait Hexora ?",
    a: "Hexora est une agence de développement web qui conçoit et développe des applications web sur mesure pour les ETI et PME : applications web métier, produits SaaS, intranets et extranets, CRM, ERP et intégrations entre outils.",
  },
  {
    q: "Comment se déroule un projet avec Hexora ?",
    a: "Un cadrage court pour fixer le périmètre et les priorités, des maquettes validées avec vos utilisateurs, puis un développement en sprints avec une démonstration à chaque étape. Les projets ambitieux sont découpés en lots : une première version utile vite, puis des évolutions.",
  },
  {
    q: "Combien de temps dure un projet ?",
    a: "La durée dépend du périmètre retenu au cadrage. Nous livrons une version utilisable à chaque sprint, avec une démonstration régulière : vous voyez le produit avancer dès les premières semaines.",
  },
  {
    q: "À qui appartient le code source ?",
    a: "Au client. Le code, la documentation et les accès vous sont remis : vous restez libre de faire évoluer le produit avec nous, en interne ou avec un autre prestataire.",
  },
];
