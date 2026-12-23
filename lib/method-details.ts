/** Contenu complémentaire de la page Méthode : livrables, rituels, répartition des rôles, définition de « terminé ». */

export const stepDeliverables: Record<string, string[]> = {
  "01": ["Compte rendu des ateliers", "Cartographie des processus et des outils", "Périmètre priorisé (lots)", "Planning et budget du premier lot"],
  "02": ["Parcours utilisateurs", "Maquettes interactives validées", "Design system", "Spécifications fonctionnelles vivantes"],
  "03": ["Version utilisable à chaque sprint", "Environnement de recette", "Tests automatisés", "Code relu et versionné"],
  "04": ["Mise en production progressive", "Formation et guides utilisateurs", "Documentation technique", "Supervision et plan de maintenance"],
};

export const rituals = [
  { name: "Lancement", cadence: "Une fois", text: "Objectifs, interlocuteurs, règles du jeu et calendrier partagés avec toutes les parties prenantes." },
  { name: "Point d’avancement", cadence: "Chaque semaine", text: "Trente minutes pour lever les blocages, arbitrer et préparer la suite." },
  { name: "Démonstration", cadence: "Chaque sprint", text: "Le produit tourne devant vous, sur de vraies données de test. Vous validez ou réorientez." },
  { name: "Comité de pilotage", cadence: "Chaque mois", text: "Budget, planning, risques et décisions structurantes avec la direction." },
  { name: "Rétrospective", cadence: "Chaque sprint", text: "Ce qui a bien marché, ce qui doit changer : l’équipe s’améliore en continu." },
];

export const raci = [
  { task: "Expression des besoins et priorités", you: "Décide", us: "Questionne et propose" },
  { task: "Accès aux utilisateurs pour les ateliers", you: "Organise", us: "Anime" },
  { task: "Conception des parcours et des écrans", you: "Valide", us: "Conçoit" },
  { task: "Développement et tests", you: "Suit en démo", us: "Réalise" },
  { task: "Recette fonctionnelle", you: "Teste et valide", us: "Accompagne et corrige" },
  { task: "Mise en production", you: "Donne le feu vert", us: "Déploie et supervise" },
  { task: "Formation des équipes", you: "Mobilise", us: "Forme et documente" },
];

export const definitionOfDone = [
  "La fonctionnalité répond au besoin validé en atelier",
  "Le code a été relu par un second développeur",
  "Des tests automatisés couvrent les cas importants",
  "L’interface fonctionne sur ordinateur et sur mobile",
  "L’accessibilité de base est vérifiée (contrastes, clavier, libellés)",
  "La documentation est à jour",
  "La fonctionnalité est disponible en recette pour vos tests",
];

export const sprintCards = [
  { id: "a", title: "Saisie du rapport d’intervention", tag: "Terrain" },
  { id: "b", title: "Signature du client sur mobile", tag: "Terrain" },
  { id: "c", title: "Export des heures vers la paie", tag: "Intégration" },
  { id: "d", title: "Tableau de bord des chantiers", tag: "Pilotage" },
  { id: "e", title: "Notifications de retard", tag: "Pilotage" },
  { id: "f", title: "Droits par profil", tag: "Socle" },
];
