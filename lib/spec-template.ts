/** Modèle de cahier des charges (aimant à leads). Sert la page /ressources/cahier-des-charges et le fichier téléchargeable. */
export const specTemplate: { title: string; intro: string; questions: string[] }[] = [
  {
    title: "Contexte et objectifs",
    intro: "Pourquoi ce projet, et à quoi reconnaîtra-t-on qu’il est réussi ?",
    questions: [
      "Quelle est l’activité de l’entreprise et du service concerné ?",
      "Quel problème le projet doit-il résoudre aujourd’hui ?",
      "Quels objectifs mesurables visez-vous (temps gagné, erreurs évitées, chiffre d’affaires) ?",
      "Quelle échéance est importante pour vous, et pourquoi ?",
    ],
  },
  {
    title: "Utilisateurs",
    intro: "Qui utilisera l’outil, où et comment ?",
    questions: [
      "Quels profils d’utilisateurs (rôles, nombre, niveau d’aisance numérique) ?",
      "Sur quels supports : ordinateur, tablette, téléphone, terrain sans réseau ?",
      "Qui doit voir quoi, et qui peut modifier quoi ?",
      "Y a-t-il des utilisateurs externes (clients, partenaires, fournisseurs) ?",
    ],
  },
  {
    title: "Existant",
    intro: "Ce qui est en place aujourd’hui est votre meilleur cahier des charges.",
    questions: [
      "Quels outils, tableurs ou applications sont utilisés pour ce processus ?",
      "Qu’est-ce qui fonctionne bien et doit être conservé ?",
      "Quelles données faudra-t-il reprendre, et en quel volume ?",
      "Joignez des exemples : captures, fichiers, documents papier.",
    ],
  },
  {
    title: "Fonctionnalités",
    intro: "Listez les besoins, puis classez-les. Tout ne doit pas être dans la première version.",
    questions: [
      "Quelles sont les 3 à 5 tâches indispensables dès la première version ?",
      "Quelles fonctionnalités peuvent attendre une deuxième étape ?",
      "Quels tableaux de bord ou indicateurs souhaitez-vous suivre ?",
      "Quels circuits de validation ou notifications sont nécessaires ?",
    ],
  },
  {
    title: "Intégrations",
    intro: "Avec quels outils l’application doit-elle échanger des données ?",
    questions: [
      "Quels outils (ERP, CRM, comptabilité, e-commerce, messagerie) sont concernés ?",
      "Quelles données circulent, dans quel sens et à quelle fréquence ?",
      "Ces outils disposent-ils d’une API, d’exports ou d’un accès base de données ?",
      "Vos collaborateurs doivent-ils se connecter avec leur compte Microsoft ou Google ?",
    ],
  },
  {
    title: "Contraintes",
    intro: "Ce qui encadre le projet.",
    questions: [
      "Contraintes de sécurité, de conformité (RGPD) ou d’hébergement ?",
      "Contraintes techniques imposées par votre DSI ?",
      "Échéances clés et possibilité de découper le projet en lots ?",
      "Qui, chez vous, sera disponible pour valider les démos et arbitrer ?",
    ],
  },
];

export function specTemplateMarkdown() {
  const lines = [
    "# Modèle de cahier des charges — projet web sur mesure",
    "",
    "Proposé par Hexora. Répondez simplement, sans jargon : quelques lignes par question suffisent.",
    "",
  ];
  specTemplate.forEach((s, i) => {
    lines.push(`## ${i + 1}. ${s.title}`, "", `_${s.intro}_`, "");
    for (const q of s.questions) lines.push(`- **${q}**`, "  ", "  > Votre réponse :", "");
  });
  return lines.join("\n");
}
