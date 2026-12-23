import type { GlossaryDetail } from "../glossary-details";

/** [À relire] Développements du lexique, partie 1 */
export const glossaryDetails1: Record<string, GlossaryDetail> = {
  api: {
    details: [
      "Une API expose des fonctions précises d’une application (lire une commande, créer un client, mettre à jour un stock) que d’autres programmes peuvent appeler. Les API web actuelles reposent le plus souvent sur le protocole HTTP et échangent des données au format JSON, selon un style dit REST.",
      "Pour une entreprise, l’enjeu n’est pas technique mais organisationnel : une API documentée permet de connecter ses outils entre eux, d’ouvrir des données à des partenaires ou de remplacer un outil sans tout reconstruire. Une API mal conçue, à l’inverse, crée des dépendances fragiles et des failles de sécurité.",
    ],
    examples: [
      "La boutique en ligne appelle l’API de l’ERP pour vérifier le stock disponible avant de valider une commande.",
      "Le CRM interroge l’API de la comptabilité pour afficher les factures impayées d’un client.",
      "Un client grand compte envoie ses commandes directement via votre API, sans passer par l’e-mail.",
    ],
    related: ["webhook", "integration", "edi"],
    guides: ["connecter-ses-outils-api-webhooks", "api-documentation-openapi", "webhooks-fiabilite-synchronisation"],
    faq: [
      {
        q: "Quelle différence entre une API et un webhook ?",
        a: "Avec une API, une application va chercher l’information quand elle en a besoin. Avec un webhook, c’est l’application source qui prévient automatiquement les autres dès qu’un événement se produit.",
      },
      {
        q: "Comment sécuriser une API ?",
        a: "Par une authentification forte (jetons OAuth ou clés limitées), des droits restreints au strict nécessaire, le chiffrement des échanges, une limitation du nombre d’appels et la journalisation des accès.",
      },
    ],
  },
  "application-metier": {
    details: [
      "Une application métier se distingue d’un outil bureautique ou d’une suite généraliste par sa spécialisation : elle encode les règles, le vocabulaire et les étapes d’un processus propre à l’entreprise. Elle peut être achetée sur étagère, paramétrée, ou développée sur mesure.",
      "Les applications métier sur mesure naissent souvent du constat qu’un tableur partagé, une base Access ou un outil générique est devenu critique mais fragile. Elles se construisent autour des utilisateurs réels, se connectent aux outils existants (ERP, CRM, comptabilité) et évoluent avec l’entreprise.",
    ],
    examples: [
      "Une application de planification des interventions pour une entreprise de maintenance.",
      "Un outil de suivi des non-conformités pour un service qualité industriel.",
      "Un portail de saisie des commandes pour les commerciaux itinérants.",
    ],
    related: ["sur-mesure", "erp", "ux"],
    solutions: ["application-gestion-interventions", "suivi-de-production", "migration-access-application-web"],
    guides: ["remplacer-excel-par-une-application", "sur-mesure-ou-logiciel-du-marche", "roi-application-metier"],
    faq: [
      {
        q: "Quand faut-il une application métier sur mesure ?",
        a: "Quand le processus est spécifique ou stratégique, que les outils du marché obligent à des contournements permanents, ou qu’un tableur critique devient impossible à fiabiliser.",
      },
      {
        q: "Une application métier doit-elle remplacer l’ERP ?",
        a: "Rarement. Elle complète souvent l’ERP sur un processus qu’il couvre mal, en échangeant des données avec lui.",
      },
    ],
  },
  "back-office": {
    details: [
      "Le back-office regroupe les fonctions de gestion que les clients ne voient pas : traitement des commandes, gestion des stocks, facturation, administration des comptes, paramétrage des offres. Il s’oppose au front-office, qui désigne les interfaces visibles des clients.",
      "Dans beaucoup d’entreprises, le back-office est éclaté entre plusieurs outils et tableurs. Un back-office sur mesure les réunit, applique les règles de gestion de l’entreprise et alimente les interfaces clients (site, portail, application mobile) avec des données à jour.",
    ],
    examples: [
      "L’interface où l’équipe administration des ventes valide et suit les commandes reçues en ligne.",
      "L’outil d’administration d’un produit SaaS : comptes clients, abonnements, support.",
      "Le module de gestion du catalogue qui alimente le site et le portail B2B.",
    ],
    related: ["erp", "extranet", "integration"],
    solutions: ["application-gestion-des-stocks", "portail-commandes-b2b"],
    guides: ["back-office-sur-mesure", "erp-pme-approche-modulaire"],
    faq: [
      {
        q: "Quelle différence entre back-office et ERP ?",
        a: "Un ERP est un type de back-office intégré, couvrant de nombreuses fonctions de gestion. Un back-office peut être plus ciblé, construit autour d’une activité précise.",
      },
      {
        q: "Un back-office peut-il être utilisé sur mobile ?",
        a: "Oui. Une application web responsive permet de valider, consulter ou traiter des demandes depuis un téléphone, avec des écrans adaptés aux tâches courantes.",
      },
    ],
  },
  "cahier-des-charges": {
    details: [
      "Le cahier des charges formalise ce que l’on attend d’un projet : contexte, utilisateurs, besoins fonctionnels, contraintes techniques, délais et critères de réussite. Il sert de base à la consultation des prestataires et à la comparaison de leurs propositions.",
      "Pour une application métier développée de façon itérative, un cahier des charges trop détaillé fige des choix qui gagneraient à être validés avec les utilisateurs. Mieux vaut décrire précisément le problème, les processus actuels et les priorités, puis laisser la phase de cadrage préciser les solutions.",
    ],
    examples: [
      "Une description des processus actuels, avec les irritants relevés par les équipes.",
      "La liste des outils existants à connecter et des données à reprendre.",
      "Les contraintes de sécurité, d’hébergement et de conformité de l’entreprise.",
    ],
    related: ["cadrage", "user-story", "maquette-interactive"],
    guides: ["cahier-des-charges-application-web", "consultation-prestataires-web", "phase-de-cadrage-projet-web"],
    faq: [
      {
        q: "Faut-il un cahier des charges pour consulter une agence ?",
        a: "Un document de quelques pages suffit pour démarrer : objectifs, utilisateurs, processus concernés, outils existants et contraintes. Le détail se construit ensuite pendant le cadrage.",
      },
      {
        q: "Quelle différence entre cahier des charges fonctionnel et technique ?",
        a: "Le fonctionnel décrit ce que l’outil doit permettre de faire. Le technique précise comment : architecture, hébergement, sécurité, intégrations.",
      },
    ],
  },
  cadrage: {
    details: [
      "La phase de cadrage transforme une intention en projet réalisable. Elle réunit les futurs utilisateurs, les décideurs et l’équipe de réalisation pour comprendre l’existant, prioriser les besoins, identifier les risques et définir le premier périmètre à livrer.",
      "Ses livrables typiques sont une cartographie des processus, une liste priorisée de fonctionnalités, des maquettes des écrans clés, une architecture cible et un planning par étapes. C’est le moment où les erreurs coûtent le moins cher à corriger.",
    ],
    examples: [
      "Des ateliers d’observation sur le terrain avec les utilisateurs de l’outil actuel.",
      "Une carte des flux de données entre ERP, CRM et tableurs.",
      "Un découpage du projet en lots, avec un premier lot utile mis en production rapidement.",
    ],
    related: ["cahier-des-charges", "maquette-interactive", "mvp"],
    guides: ["phase-de-cadrage-projet-web", "ateliers-utilisateurs-observation-terrain", "prioriser-feuille-de-route-digitale"],
    faq: [
      {
        q: "Combien de temps dure un cadrage ?",
        a: "Cela dépend de la taille du projet et du nombre d’acteurs à rencontrer. L’essentiel est qu’il produise des décisions et un premier lot clair, pas un document exhaustif.",
      },
      {
        q: "Peut-on démarrer le développement sans cadrage ?",
        a: "C’est risqué : sans priorités partagées ni compréhension de l’existant, les écarts se découvrent pendant le développement, là où ils coûtent le plus cher.",
      },
    ],
  },
  "ci-cd": {
    details: [
      "L’intégration continue (CI) vérifie automatiquement chaque modification du code : compilation, tests automatisés, analyse de qualité et de sécurité. Le déploiement continu (CD) met ensuite en ligne les versions validées, d’abord sur un environnement de recette, puis en production.",
      "Pour le client, la CI/CD se traduit par des livraisons plus fréquentes, moins d’erreurs en production et la capacité de corriger rapidement un problème. Elle suppose une base de tests solide et des environnements reproductibles.",
    ],
    examples: [
      "Chaque correction déclenche les tests ; si l’un échoue, la mise en ligne est bloquée.",
      "Une nouvelle fonctionnalité est déployée automatiquement en recette pour validation.",
      "Un retour à la version précédente est possible en quelques minutes en cas d’incident.",
    ],
    related: ["tests-automatises", "recette", "dette-technique"],
    guides: ["livrer-a-chaque-sprint", "mise-en-production-progressive", "indicateurs-dora-performance-livraison"],
    faq: [
      {
        q: "La CI/CD est-elle utile pour une petite application ?",
        a: "Oui. Sa mise en place est légère au démarrage d’un projet et évite beaucoup d’erreurs de mise en ligne manuelle, quelle que soit la taille de l’application.",
      },
      {
        q: "Déploiement continu veut-il dire mises en ligne sans contrôle ?",
        a: "Non. Les étapes de validation (tests, recette, approbation) restent en place ; elles sont simplement automatisées et tracées.",
      },
    ],
  },
  crm: {
    details: [
      "Un CRM réunit toutes les informations utiles à la relation avec un client ou un prospect : coordonnées, historique des échanges, opportunités en cours, devis, commandes, réclamations. Il donne à chaque collaborateur la même vision du client.",
      "Les CRM du marché couvrent bien les cycles de vente standards. Un CRM sur mesure se justifie quand le cycle commercial est spécifique (prescription, appels d’offres, configuration technique) ou qu’il doit être étroitement relié à l’ERP et aux outils métier.",
    ],
    examples: [
      "Le suivi des opportunités par étape, avec relances automatiques des devis non signés.",
      "La fiche client qui affiche commandes, factures et réclamations issues d’autres outils.",
      "La préparation des visites des commerciaux terrain depuis leur téléphone.",
    ],
    related: ["erp", "integration", "portail-client"],
    solutions: ["configurateur-devis", "gestion-sav-reclamations"],
    guides: ["crm-sur-mesure-quand-le-choisir", "adoption-crm-commerciaux", "synchroniser-crm-et-erp"],
    faq: [
      {
        q: "Pourquoi tant de projets CRM échouent-ils ?",
        a: "Le plus souvent parce que la saisie est vécue comme une contrainte sans contrepartie. Un CRM adopté fait gagner du temps aux commerciaux et évite la double saisie avec l’ERP.",
      },
      {
        q: "Faut-il un CRM sur mesure ou du marché ?",
        a: "Du marché pour un cycle de vente classique ; sur mesure quand votre processus commercial est différenciant ou que l’intégration aux autres outils est déterminante.",
      },
    ],
  },
  "design-system": {
    details: [
      "Un design system rassemble les composants d’interface réutilisables (boutons, champs, tableaux, fenêtres), leurs règles d’usage, les couleurs, la typographie et les principes d’accessibilité. Il existe à la fois sous forme de maquettes et de code.",
      "Dans une entreprise qui développe plusieurs applications internes, il garantit une expérience cohérente : les utilisateurs retrouvent les mêmes repères d’un outil à l’autre, et chaque nouvel écran se construit plus vite et avec moins d’erreurs.",
    ],
    examples: [
      "Un composant de tableau de données réutilisé dans tous les écrans de liste.",
      "Des règles communes pour les messages d’erreur et de confirmation.",
      "Une palette de couleurs vérifiée pour le contraste et l’accessibilité.",
    ],
    related: ["ux", "maquette-interactive", "dette-technique"],
    guides: ["design-system-applications-internes", "ux-applications-metier", "accessibilite-numerique-eaa-rgaa"],
    faq: [
      {
        q: "Un design system est-il utile pour une seule application ?",
        a: "Dans une forme légère, oui : il évite les incohérences au fil des évolutions. Il prend toute sa valeur quand plusieurs applications partagent les mêmes composants.",
      },
      {
        q: "Peut-on partir d’un design system existant ?",
        a: "Oui. Partir d’une bibliothèque éprouvée et l’adapter à son identité est souvent plus efficace que de tout créer.",
      },
    ],
  },
  "dette-technique": {
    details: [
      "La dette technique est une métaphore financière : chaque raccourci pris pour livrer plus vite (code dupliqué, absence de tests, dépendances non mises à jour) fait gagner du temps aujourd’hui mais en coûte demain, comme les intérêts d’un emprunt.",
      "Elle n’est pas forcément une faute : une dette consciente peut être un choix raisonnable pour tester un marché. Le problème naît quand elle n’est ni mesurée ni remboursée, au point que chaque évolution devient lente, coûteuse et risquée.",
    ],
    examples: [
      "Une bibliothèque abandonnée par ses auteurs qui empêche les mises à jour de sécurité.",
      "Une règle de calcul copiée à plusieurs endroits du code, modifiée à un seul.",
      "Une application sans tests que plus personne n’ose faire évoluer.",
    ],
    related: ["tests-automatises", "ci-cd", "tma"],
    guides: ["dette-technique-expliquee-aux-dirigeants", "moderniser-application-historique", "maintenance-tma-application-web"],
    faq: [
      {
        q: "Comment savoir si une application a beaucoup de dette technique ?",
        a: "Signes typiques : délais d’évolution qui s’allongent, régressions fréquentes, dépendances obsolètes, dépendance à une seule personne. Un audit de code permet de la mesurer.",
      },
      {
        q: "Faut-il tout réécrire pour s’en débarrasser ?",
        a: "Rarement. Une modernisation progressive, module par module, réduit la dette sans interrompre l’activité.",
      },
    ],
  },
  erp: {
    details: [
      "Un ERP, ou progiciel de gestion intégré, relie les grandes fonctions de l’entreprise autour d’une base de données commune : achats, stocks, production, ventes, comptabilité. Une information saisie une fois est disponible partout.",
      "Les ERP du marché imposent leur modèle de fonctionnement, ce qui convient aux processus standards. Pour les PME et ETI aux processus spécifiques, une approche modulaire combine souvent un ERP pour le cœur comptable et des modules sur mesure pour les opérations différenciantes.",
    ],
    examples: [
      "La transformation d’une commande client en ordre de fabrication puis en facture.",
      "La consolidation des stocks de plusieurs dépôts.",
      "Le calcul des besoins en matières à partir des commandes et des nomenclatures.",
    ],
    related: ["back-office", "crm", "integration"],
    solutions: ["application-gestion-des-stocks", "gestion-des-achats", "tracabilite-des-lots"],
    guides: ["erp-pme-approche-modulaire", "synchroniser-crm-et-erp", "donnees-de-reference-mdm-pme"],
    faq: [
      {
        q: "ERP sur mesure ou ERP du marché ?",
        a: "Un ERP du marché pour les fonctions standards (comptabilité, paie) ; du sur-mesure là où vos processus font votre différence ou que l’ERP impose trop de contournements.",
      },
      {
        q: "Peut-on remplacer un ERP progressivement ?",
        a: "Oui, en reprenant un module à la fois et en synchronisant les données entre l’ancien et le nouveau système pendant la transition.",
      },
    ],
  },
  extranet: {
    details: [
      "Un extranet prolonge le système d’information de l’entreprise vers l’extérieur : clients, fournisseurs, distributeurs, franchisés ou sous-traitants y accèdent avec un compte personnel et ne voient que les informations qui les concernent.",
      "Il remplace des échanges dispersés (e-mails, appels, pièces jointes) par un espace structuré et traçable. Sa réussite dépend de sa simplicité pour les utilisateurs externes et de sa connexion aux outils internes, qui garantit des informations à jour.",
    ],
    examples: [
      "Un portail où les clients suivent leurs commandes et téléchargent leurs factures.",
      "Un espace fournisseurs pour confirmer les délais de livraison.",
      "Une plateforme commune aux magasins d’un réseau de franchise.",
    ],
    related: ["intranet", "portail-client", "sso"],
    solutions: ["portail-client", "extranet-fournisseurs", "portail-commandes-b2b"],
    guides: ["portail-client-b2b", "extranet-fournisseurs", "reseau-franchise-outil-multi-sites"],
    faq: [
      {
        q: "Quelle différence entre intranet et extranet ?",
        a: "L’intranet est réservé aux collaborateurs. L’extranet est ouvert à des personnes extérieures à l’entreprise, avec des droits limités.",
      },
      {
        q: "Comment sécuriser un extranet ?",
        a: "Comptes individuels, authentification forte, droits limités par organisation et par rôle, chiffrement et journalisation des accès.",
      },
    ],
  },
  "hebergement-souverain": {
    details: [
      "Héberger en Europe signifie que les serveurs, et donc les données, sont physiquement situés dans l’Union européenne. Certains hébergeurs vont plus loin en garantissant que ni eux ni leurs sous-traitants ne sont soumis à des lois extra-européennes permettant l’accès aux données.",
      "Ce choix simplifie la conformité au RGPD, notamment pour les transferts de données hors de l’Union, et répond aux exigences croissantes des clients publics, de la santé ou des grands comptes. En France, la qualification SecNumCloud de l’ANSSI constitue le niveau d’exigence le plus élevé.",
    ],
    examples: [
      "Une application de santé hébergée chez un hébergeur certifié pour les données de santé.",
      "Un portail client hébergé en France pour répondre aux exigences d’un grand compte.",
      "Des sauvegardes répliquées dans deux centres de données européens.",
    ],
    related: ["rgpd", "reversibilite", "saas"],
    guides: ["hebergement-application-cloud-souverain", "sauvegardes-plan-de-reprise", "rgpd-application-metier"],
    faq: [
      {
        q: "Un hébergement en Europe suffit-il pour être conforme au RGPD ?",
        a: "Non. Il facilite la conformité, mais le RGPD porte aussi sur la finalité des traitements, la minimisation des données, la sécurité et les droits des personnes.",
      },
      {
        q: "Qu’est-ce que SecNumCloud ?",
        a: "C’est une qualification délivrée par l’ANSSI aux offres cloud qui respectent un référentiel exigeant de sécurité et de protection contre les lois extra-européennes.",
      },
    ],
  },
  integration: {
    details: [
      "Une intégration relie deux outils pour qu’une information saisie dans l’un soit automatiquement disponible dans l’autre. Elle peut passer par une API, des webhooks, des échanges de fichiers planifiés ou une plateforme d’intégration.",
      "La difficulté n’est pas de faire passer une donnée, mais de gérer tous les cas réels : doublons, erreurs temporaires, champs manquants, conflits de mise à jour. Une intégration fiable désigne l’outil qui fait foi pour chaque donnée, journalise les échanges et alerte en cas d’anomalie.",
    ],
    examples: [
      "Une affaire gagnée dans le CRM crée automatiquement la commande dans l’ERP.",
      "Les commandes de la boutique en ligne arrivent dans l’outil de préparation.",
      "Les factures validées sont transmises à l’outil de comptabilité sans ressaisie.",
    ],
    related: ["api", "webhook", "edi"],
    solutions: ["extraction-documents-ia"],
    guides: ["connecter-ses-outils-api-webhooks", "automatiser-les-ressaisies", "webhooks-fiabilite-synchronisation"],
    faq: [
      {
        q: "Que faire si l’outil n’a pas d’API ?",
        a: "D’autres voies existent : exports et imports de fichiers planifiés, accès à la base de données en lecture, ou, en dernier recours, automatisation de l’interface. Chacune a ses limites à évaluer.",
      },
      {
        q: "Qui maintient une intégration ?",
        a: "Le prestataire qui l’a construite ou votre équipe, selon le contrat. Elle doit être supervisée et testée à chaque évolution des outils connectés.",
      },
    ],
  },
  intranet: {
    details: [
      "Un intranet est le point d’entrée numérique des collaborateurs : actualités de l’entreprise, annuaire, documents de référence, démarches internes et accès aux applications du quotidien. Il est accessible uniquement aux personnes de l’organisation.",
      "Les intranets qui réussissent sont ceux qui servent au travail quotidien, pas seulement à la communication. Les démarches utiles (demandes, validations, réservations), une recherche efficace et un accès mobile pour les équipes terrain font la différence.",
    ],
    examples: [
      "Les demandes de congés et de matériel traitées depuis l’intranet.",
      "L’accès aux procédures qualité dans leur dernière version.",
      "Un fil d’actualités par site, consultable sur téléphone par les équipes terrain.",
    ],
    related: ["extranet", "sso", "workflow"],
    solutions: ["workflow-validation-demandes", "gestion-documentaire"],
    guides: ["intranet-collaborateurs-2026", "intranet-erreurs-adoption", "authentification-unique-sso"],
    faq: [
      {
        q: "SharePoint suffit-il comme intranet ?",
        a: "Pour publier des documents et des actualités, souvent oui. Un intranet sur mesure se justifie quand il doit porter des démarches métier ou s’adresser à des équipes sans poste de travail.",
      },
      {
        q: "Comment faire adopter un intranet ?",
        a: "En y mettant d’abord ce qui fait gagner du temps au quotidien, en le rendant accessible sur mobile et en évitant d’en faire un simple panneau d’affichage.",
      },
    ],
  },
  "maquette-interactive": {
    details: [
      "Une maquette interactive, ou prototype, simule le fonctionnement d’une application : on peut cliquer, naviguer entre les écrans et parcourir les principaux scénarios, sans qu’aucune donnée réelle ne soit traitée.",
      "Elle permet de valider les choix de conception avec les futurs utilisateurs avant d’écrire du code. Corriger un parcours sur une maquette prend quelques heures ; le corriger dans une application développée peut prendre des semaines.",
    ],
    examples: [
      "Le parcours de saisie d’une intervention testé par des techniciens sur téléphone.",
      "Trois variantes d’un tableau de bord comparées avec la direction.",
      "Un portail client présenté à quelques clients pilotes avant le développement.",
    ],
    related: ["ux", "cadrage", "design-system"],
    guides: ["prototype-interactif-avant-developpement", "ux-applications-metier", "ateliers-utilisateurs-observation-terrain"],
    faq: [
      {
        q: "Quelle différence entre maquette et prototype ?",
        a: "Les termes se recouvrent. On parle souvent de maquette pour des écrans statiques et de prototype ou maquette interactive quand on peut naviguer et simuler des actions.",
      },
      {
        q: "La maquette est-elle réutilisée pour le développement ?",
        a: "Ses écrans et ses composants servent de référence aux développeurs, mais le code de l’application est écrit séparément.",
      },
    ],
  },
  "mode-hors-ligne": {
    details: [
      "Une application en mode hors ligne conserve sur l’appareil les données nécessaires au travail (missions du jour, fiches, formulaires) et enregistre localement les saisies. Dès que le réseau revient, elle synchronise les modifications avec le serveur.",
      "La difficulté porte sur la synchronisation : que faire si la même fiche a été modifiée au bureau et sur le terrain ? Les règles de résolution des conflits se définissent avec les métiers, dès la conception.",
    ],
    examples: [
      "Un technicien remplit son rapport dans un sous-sol sans réseau.",
      "Un préparateur scanne des articles dans une zone d’entrepôt mal couverte.",
      "Un conducteur de travaux prend des photos de réserves sur un chantier en zone blanche.",
    ],
    related: ["pwa", "application-metier", "ux"],
    solutions: ["application-gestion-interventions", "suivi-de-chantier", "suivi-des-livraisons"],
    guides: ["application-hors-ligne-terrain", "application-mobile-ou-pwa"],
    faq: [
      {
        q: "Une application web peut-elle fonctionner hors ligne ?",
        a: "Oui. Les applications web progressives (PWA) peuvent stocker données et formulaires sur l’appareil et se synchroniser au retour du réseau.",
      },
      {
        q: "Les données stockées sur le téléphone sont-elles sécurisées ?",
        a: "Elles peuvent être chiffrées et limitées au strict nécessaire, avec une purge automatique après synchronisation.",
      },
    ],
  },
  mvp: {
    details: [
      "Le MVP, ou produit minimum viable, est la plus petite version d’un produit qui apporte une valeur réelle à de vrais utilisateurs. Son but est d’apprendre vite : valider que le problème existe, que la solution le résout et que des clients sont prêts à l’adopter.",
      "Minimum ne veut pas dire bâclé. Le périmètre fonctionnel est réduit, mais les fondations (sécurité, données, architecture) doivent permettre de construire la suite sans tout réécrire.",
    ],
    examples: [
      "Un SaaS lancé avec un seul parcours client complet, sans les options avancées.",
      "Un outil interne d’abord déployé sur un site pilote avant d’être généralisé.",
      "Un portail client ouvert à quelques clients volontaires.",
    ],
    related: ["saas", "cadrage", "user-story"],
    guides: ["mvp-pme-eti", "lancer-saas-b2b-multi-tenant", "prioriser-feuille-de-route-digitale"],
    faq: [
      {
        q: "Quelle différence entre MVP et prototype ?",
        a: "Le prototype simule l’application pour valider la conception. Le MVP est une vraie application, en production, utilisée par de vrais utilisateurs.",
      },
      {
        q: "Comment choisir les fonctionnalités d’un MVP ?",
        a: "En partant du parcours qui prouve la valeur de l’offre et en écartant tout ce qui ne sert pas à vérifier cette hypothèse.",
      },
    ],
  },
  "multi-tenant": {
    details: [
      "Dans une architecture multi-tenant, une seule installation de l’application sert de nombreux clients appelés locataires (tenants). Chaque client a ses utilisateurs, ses paramètres et ses données, invisibles des autres.",
      "L’isolation peut se faire par base de données séparée, par schéma ou par filtrage systématique des données. Le choix dépend du nombre de clients, des exigences de sécurité et des besoins de personnalisation ; il est difficile à changer une fois le produit lancé.",
    ],
    examples: [
      "Une plateforme SaaS où chaque entreprise cliente a son espace et ses utilisateurs.",
      "Un réseau de franchise où chaque franchisé ne voit que ses données.",
      "Un outil interne ouvert à plusieurs filiales avec des données cloisonnées.",
    ],
    related: ["saas", "sso", "hebergement-souverain"],
    guides: ["lancer-saas-b2b-multi-tenant", "transformer-outil-interne-en-saas", "gestion-des-droits-roles"],
    faq: [
      {
        q: "Le multi-tenant est-il moins sûr qu’une installation par client ?",
        a: "Pas s’il est bien conçu : l’isolation est vérifiée à chaque requête et testée. Certains clients exigent toutefois une base dédiée, ce qu’une architecture peut prévoir.",
      },
      {
        q: "Peut-on personnaliser l’application pour un client ?",
        a: "Oui, par paramétrage : champs, règles, couleurs. Les développements spécifiques par client sont à limiter pour garder un produit maintenable.",
      },
    ],
  },
  "propriete-du-code": {
    details: [
      "En droit français, l’auteur d’un programme en détient les droits par défaut, y compris lorsqu’il est développé pour un client. Le transfert de ces droits doit donc être prévu explicitement dans le contrat, en précisant son étendue, sa durée et son territoire.",
      "Au-delà du contrat, la propriété du code n’a de valeur que si le client y a réellement accès : dépôt de code à son nom, documentation, accès aux environnements et aux comptes techniques.",
    ],
    examples: [
      "Le dépôt de code hébergé sur un compte appartenant au client.",
      "Une clause de cession des droits patrimoniaux dans le contrat de développement.",
      "La documentation technique remise à chaque livraison.",
    ],
    related: ["reversibilite", "tma", "sur-mesure"],
    guides: ["propriete-code-source-reversibilite", "internaliser-ou-externaliser-developpement", "documentation-application-utile"],
    faq: [
      {
        q: "Le client est-il automatiquement propriétaire du code qu’il a payé ?",
        a: "Non. Sans clause de cession explicite, les droits restent en principe au développeur. Il faut l’écrire dans le contrat.",
      },
      {
        q: "Les bibliothèques open source utilisées appartiennent-elles au client ?",
        a: "Non. Elles restent soumises à leurs licences, qui autorisent généralement leur usage. Le client est propriétaire du code spécifique développé pour lui.",
      },
    ],
  },
  recette: {
    details: [
      "La recette consiste à vérifier qu’une application fait ce qui était attendu, dans des conditions proches de la réalité. Elle est menée par le client ou les utilisateurs clés, sur un environnement dédié, à partir de scénarios et de critères d’acceptation.",
      "Dans un projet itératif, la recette se fait au fil de l’eau : chaque fonctionnalité est vérifiée dès qu’elle est terminée. La recette finale s’en trouve allégée, et les anomalies sont corrigées quand elles sont encore fraîches.",
    ],
    examples: [
      "Un utilisateur clé déroule le scénario de création d’une commande avec des données réalistes.",
      "Une anomalie est signalée avec une capture et les étapes pour la reproduire.",
      "La recette de la migration compare les totaux de l’ancien et du nouveau système.",
    ],
    related: ["tests-automatises", "user-story", "ci-cd"],
    guides: ["recette-application-web", "user-stories-criteres-acceptation", "migration-de-donnees-checklist"],
    faq: [
      {
        q: "Qui doit faire la recette ?",
        a: "Des utilisateurs qui connaissent le métier, accompagnés par le prestataire. Les tests techniques sont faits avant par l’équipe de développement.",
      },
      {
        q: "Qu’est-ce qu’un procès-verbal de recette ?",
        a: "C’est le document par lequel le client constate que l’application est conforme, éventuellement avec des réserves. Il marque souvent le début de la garantie.",
      },
    ],
  },
  reversibilite: {
    details: [
      "La réversibilité garantit qu’un client peut quitter son prestataire ou son hébergeur sans perdre son application ni ses données. Elle concerne le code, les données dans un format exploitable, la documentation et les accès techniques.",
      "Elle se prépare dès le départ : clause contractuelle, technologies standards, documentation tenue à jour, procédure d’export testée. Une réversibilité jamais testée reste une promesse.",
    ],
    examples: [
      "L’export complet des données dans des formats ouverts, à la demande du client.",
      "Une période de transition prévue au contrat avec transfert de connaissances.",
      "Une infrastructure décrite sous forme de code, réinstallable chez un autre hébergeur.",
    ],
    related: ["propriete-du-code", "hebergement-souverain", "tma"],
    guides: ["propriete-code-source-reversibilite", "hebergement-application-cloud-souverain"],
    faq: [
      {
        q: "La réversibilité concerne-t-elle aussi les SaaS ?",
        a: "Oui, sous une forme différente : on récupère ses données, pas le code. Il faut vérifier les formats d’export et les délais prévus au contrat.",
      },
      {
        q: "Comment vérifier qu’une réversibilité fonctionne ?",
        a: "En la testant : export des données, réinstallation sur un environnement neutre à partir de la documentation.",
      },
    ],
  },
  rgpd: {
    details: [
      "Le RGPD s’applique depuis le 25 mai 2018 à toute organisation qui traite des données personnelles de personnes situées dans l’Union européenne. Il impose de définir la finalité de chaque traitement, de limiter les données collectées, de les protéger et de respecter les droits des personnes.",
      "Pour une application métier, il se traduit concrètement par la protection des données dès la conception : droits d’accès limités, durées de conservation, journalisation, chiffrement, registre des traitements et capacité à répondre aux demandes d’accès ou de suppression.",
    ],
    examples: [
      "La purge automatique des candidatures non retenues après la durée prévue.",
      "L’export des données d’un client qui exerce son droit d’accès.",
      "Des droits qui limitent l’accès aux données RH aux seules personnes habilitées.",
    ],
    related: ["hebergement-souverain", "mfa", "sso"],
    guides: ["rgpd-application-metier", "ia-et-rgpd", "journalisation-tracabilite"],
    faq: [
      {
        q: "Une application interne est-elle concernée par le RGPD ?",
        a: "Oui, dès qu’elle traite des données de personnes physiques, y compris les salariés.",
      },
      {
        q: "Qui est responsable en cas de manquement : le client ou le prestataire ?",
        a: "Le client est généralement responsable du traitement ; le prestataire qui héberge ou maintient l’application est sous-traitant, avec ses propres obligations prévues au contrat.",
      },
    ],
  },
};
