---
title: "Écoconception des services numériques : le référentiel RGESN appliqué"
seoTitle: "RGESN : appliquer l’écoconception à une application"
date: 2026-10-13
updated: 2026-10-13
category: "Sécurité & conformité"
service: "applications-web"
order: 90
excerpt: "Le RGESN en pratique : 78 critères, 9 thématiques, score d’avancement et déclaration d’écoconception, appliqués à une application métier de PME ou d’ETI."
tags: ["écoconception", "RGESN", "numérique responsable", "sobriété numérique", "loi REEN"]
image:
  src: "/journal/ecoconception-numerique-rgesn.webp"
  alt: "Éoliennes dans un champ de blé au coucher du soleil"
  credit: "Karsten Würth"
  creditUrl: "https://unsplash.com/photos/0w-uTa0Xz7w"
keyPoints:
  - "Le référentiel général de l’écoconception des services numériques (RGESN) a été publié en mai 2024 par l’Arcep et l’Arcom, avec l’ADEME, en application de la loi REEN de 2021."
  - "Il compte 78 critères répartis en 9 thématiques qui suivent le cycle de vie d’un service : stratégie, spécifications, architecture, UX/UI, contenus, frontend, backend, hébergement, algorithmie."
  - "Le RGESN n’est pas contraignant, mais toute communication sur son application (déclaration, score) doit respecter les règles sur les allégations environnementales."
  - "Les terminaux représentent 65 % à 90 % de l’empreinte environnementale du numérique : une application qui fonctionne bien sur du matériel ancien est l’un des leviers les plus efficaces."
  - "Pour une application métier, l’écoconception rejoint la performance, l’accessibilité et la maîtrise de la dette : elle se décide surtout au cadrage, en refusant les fonctionnalités inutiles."
faq:
  - q: "Le RGESN est-il obligatoire pour les entreprises ?"
    a: "Non. Le référentiel se présente lui-même comme un document non contraignant, destiné à accompagner des démarches volontaires. En revanche, une entreprise qui communique publiquement sur son application du RGESN, par une déclaration ou un score, doit respecter le cadre des allégations environnementales : informations fiables, transparentes et vérifiables."
  - q: "Qu’est-ce que la déclaration d’écoconception ?"
    a: "C’est un document public, daté et mis à jour, qui liste les critères du RGESN validés et non validés, le score d’avancement, le plan d’amélioration et les parcours évalués. Sa publication est un prérequis pour se prévaloir de l’application du référentiel. Un modèle est fourni par les autorités."
  - q: "Comment se calcule le score d’avancement RGESN ?"
    a: "Chaque critère applicable validé rapporte des points pondérés selon sa priorité : 1,5 pour un critère prioritaire, 1,25 pour un critère recommandé, 1 pour un critère modéré. Le score est le rapport entre les points obtenus et le total des points applicables, multiplié par 100. Ce n’est pas une mesure d’impact environnemental, mais un indicateur de maturité."
  - q: "Une application écoconçue est-elle moins agréable à utiliser ?"
    a: "Généralement l’inverse. Moins de requêtes, des pages plus légères, pas de vidéos qui démarrent seules et des parcours plus courts produisent une application plus rapide et plus lisible, notamment sur mobile et en zone mal couverte. Les compromis portent surtout sur les effets visuels gratuits."
  - q: "L’écoconception coûte-t-elle plus cher à développer ?"
    a: "Intégrée dès le cadrage, elle coûte peu, car elle consiste souvent à ne pas développer ce qui ne sert pas. Appliquée après coup sur une application existante, elle demande un audit et des reprises ciblées. Le gain se mesure aussi en hébergement plus sobre et en durée de vie plus longue de l’application."
sources:
  - title: "Référentiel général de l’écoconception des services numériques, version 2024 (PDF)"
    publisher: "Arcep, Arcom, ADEME"
    url: "https://ecoresponsable.numerique.gouv.fr/docs/2024/rgesn-mai2024/referentiel_general_ecoconception_des_services_numeriques_version_2024.pdf"
  - title: "Publication du référentiel général de l’écoconception des services numériques"
    publisher: "Arcep"
    url: "https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/environnement-rgesn-170524.html"
  - title: "Référentiel général d’écoconception de services numériques"
    publisher: "Mission interministérielle numérique écoresponsable (MiNumEco)"
    url: "https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/"
---

L’écoconception d’un service numérique consiste à réduire son empreinte environnementale dès sa conception, sur tout son cycle de vie. En France, la référence est le **RGESN**, publié en mai 2024 par l’Arcep et l’Arcom avec l’ADEME : 78 critères répartis en 9 thématiques, de la stratégie à l’hébergement. Il n’est pas obligatoire, mais il fournit une grille commune, un score d’avancement et un modèle de déclaration publique. Pour une application métier, son apport principal est simple : concevoir un outil utile, léger et durable, qui fonctionne bien sur du matériel ancien.

Ce guide traduit le référentiel en décisions concrètes pour une PME ou une ETI qui fait développer une application web.

## Qu’est-ce que le RGESN, et d’où vient-il ?

Le référentiel général de l’écoconception des services numériques découle de l’article 25 de la loi du 15 novembre 2021 visant à réduire l’empreinte environnementale du numérique en France, dite **loi REEN**. Elle confie à l’Arcep et à l’Arcom, en lien avec l’ADEME, la définition de critères de conception durable des services numériques. La DINUM, la CNIL et l’Inria ont également contribué au texte, publié le [17 mai 2024](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/environnement-rgesn-170524.html).

Son périmètre est large : sites web, API, applications installées ou en mode SaaS, plateformes vidéo, outils reposant sur l’intelligence artificielle. Selon la nature du service, certains critères sont simplement non applicables.

Le référentiel poursuit quatre objectifs, détaillés dans le [document officiel](https://ecoresponsable.numerique.gouv.fr/docs/2024/rgesn-mai2024/referentiel_general_ecoconception_des_services_numeriques_version_2024.pdf) :

1. allonger la durée de vie des terminaux, en rendant les services utilisables sur des équipements anciens ;
2. limiter les stratégies de captation de l’attention (défilement infini, lecture automatique, notifications intempestives) ;
3. diminuer les ressources mobilisées sur tout le cycle de vie, y compris le trafic de données et la sollicitation des serveurs ;
4. accroître la transparence sur l’empreinte environnementale du service.

## Pourquoi une PME ou une ETI devrait-elle s’y intéresser ?

Le RGESN rappelle, en citant l’étude ADEME-Arcep, que le numérique représente **2,5 % de l’empreinte carbone de la France**, et que les terminaux, en particulier leur fabrication, en constituent la majeure partie : **65 % à 90 %** de l’empreinte environnementale du numérique selon le référentiel. Autrement dit, le levier principal n’est pas le serveur, mais l’ordinateur ou le smartphone que l’on renouvelle trop tôt parce qu’une application devient trop lourde.

Pour une entreprise, l’intérêt dépasse l’environnement :

- **Durée de vie du parc** : une application qui reste fluide sur des postes et des téléphones de quelques années évite des renouvellements forcés.
- **Usage terrain** : un outil léger fonctionne mieux en zone mal couverte, sur un chantier ou dans un entrepôt.
- **Coûts d’exploitation** : moins de données transférées et stockées, c’est un hébergement plus sobre.
- **Appels d’offres** : un donneur d’ordre ou un acheteur public peut intégrer des critères de sobriété numérique à sa consultation ; une démarche documentée devient alors un argument.
- **Qualité** : l’écoconception rejoint la [performance](/journal/performance-application-web) et l’[accessibilité](/journal/accessibilite-numerique-eaa-rgaa). Les mêmes choix servent les trois.

## Les 9 thématiques appliquées à une application métier

Les critères suivent les étapes du cycle de vie d’un service. Voici, pour chaque thématique, des exemples de critères du RGESN et leur traduction concrète dans un projet d’application métier.

| Thématique | Exemple de critère du RGESN | Traduction dans une application métier |
| --- | --- | --- |
| Stratégie | 1.1 Le service a-t-il été évalué favorablement en termes d’utilité ? | Chaque fonctionnalité répond à un besoin observé, pas à une envie |
| Spécifications | 2.2 Le service est-il utilisable sur d’anciens modèles de terminaux ? | Tester sur les postes et téléphones réellement utilisés par les équipes |
| Architecture | 3.2 L’architecture adapte-t-elle les ressources à l’usage ? | Serveurs dimensionnés selon la charge réelle, extinction des environnements de test la nuit |
| UX / UI | 4.2 Le service affiche-t-il des contenus sans défilement infini ? | Listes paginées et filtres efficaces plutôt que chargement continu |
| Contenus | 5.3 Chaque vidéo a-t-elle une définition adaptée ? | Tutoriels vidéo courts, en définition raisonnable, sans lecture automatique |
| Frontend | 6.1 Le service s’astreint-il à un poids maximum et une limite de requêtes par écran ? | Budget de poids par écran suivi à chaque livraison |
| Backend | 7.1 Le service a-t-il recours à un cache serveur pour les données les plus utilisées ? | Tableaux de bord et calculs lourds mis en cache au lieu d’être recalculés à chaque affichage |
| Hébergement | 8.3 L’hébergement minimise-t-il son PUE ? | Hébergeur transparent sur son efficacité énergétique |
| Algorithmie | 9.1 La nécessité d’une phase d’entraînement a-t-elle été interrogée ? | Utiliser un modèle d’IA existant plutôt qu’en entraîner un, si cela suffit |

Le critère 6.1 donne un ordre de grandeur parlant : pour une page web de 2 Mo, viser 1 Mo ; pour un site, moins de 30 requêtes par page plutôt que 100. Ces exemples ne sont pas des seuils réglementaires, mais ils fixent une ambition mesurable.

![Mains réparant un smartphone ouvert, carte électronique visible](/journal/ecoconception-numerique-rgesn-2.webp "Le principal levier : ne pas rendre obsolètes les équipements des utilisateurs. Photo : Clint Bustrillos / Unsplash")

## Par quels critères commencer ?

Le référentiel classe ses critères en trois niveaux de priorité : **30 « Prioritaire »**, **28 « Recommandé »** et **20 « Modéré »**. Les critères prioritaires sont ceux qui ont une portée systémique ou qui agissent sur les terminaux. Pour une application métier, cinq d’entre eux font l’essentiel du chemin :

- **Utilité (1.1) et cibles (1.2)** : définir précisément les utilisateurs, leurs besoins réels et renoncer aux fonctionnalités qui n’y répondent pas. C’est la logique du [MVP](/journal/mvp-pme-eti).
- **Objectifs de réduction (1.5) et revues régulières (1.4)** : fixer quelques indicateurs (poids des écrans, nombre de requêtes, volume stocké) et les suivre.
- **Terminaux anciens (2.2) et anciennes versions de navigateur (2.4)** : définir une liste de matériels cibles et tester dessus.
- **Maintenance et décommissionnement (2.7)** : prévoir dès le départ comment l’application sera maintenue, puis retirée, avec ses données.
- **Hébergement responsable (8.1 à 8.3)** : choisir un hébergeur qui documente sa démarche, sa gestion du matériel et son efficacité énergétique, sujet développé dans notre article sur l’[hébergement des applications métier](/journal/hebergement-application-cloud-souverain).

Les critères d’algorithmie, presque tous classés prioritaires, deviennent centraux dès qu’une fonctionnalité d’IA est envisagée. Bien souvent, la solution la plus sobre est aussi la moins coûteuse à l’usage, ce que nous détaillons dans notre article sur la [maîtrise des coûts de l’IA](/journal/maitriser-couts-ia).

## Score d’avancement et déclaration d’écoconception

Le RGESN propose deux outils pour piloter et communiquer.

**Le score d’avancement** mesure la maturité de la démarche. Chaque critère applicable validé rapporte des points pondérés : 1,5 pour un critère prioritaire, 1,25 pour un critère recommandé, 1 pour un critère modéré. Le score est le rapport entre les points obtenus et le total des points applicables, multiplié par 100. Le référentiel précise deux règles importantes : un critère partiellement validé n’est pas validé, et les critères marqués « applicables à tous les services » ne peuvent pas être déclarés non applicables.

**La déclaration d’écoconception** est un document public, daté et régulièrement mis à jour, idéalement à chaque évolution significative. Elle liste les critères validés et non validés, le score actuel et visé, le plan d’action et les parcours évalués. Sa publication est un prérequis pour se prévaloir du référentiel. Elle peut figurer à côté de la déclaration d’accessibilité. Un modèle et un tableur d’autoévaluation sont proposés sur le [site de la mission interministérielle numérique écoresponsable](https://ecoresponsable.numerique.gouv.fr/publications/referentiel-general-ecoconception/).

Attention à la communication : le référentiel rappelle que toute allégation fondée sur son application doit respecter le cadre des allégations environnementales, c’est-à-dire être fiable, transparente et vérifiable. Le score n’est pas une mesure d’impact : présenter une application comme « verte » sur la seule base de ce score serait trompeur.

## Les bonnes pratiques qui changent vraiment la donne

Au-delà de la grille, certaines décisions pèsent beaucoup plus que d’autres dans une application de gestion.

1. **Supprimer plutôt qu’optimiser.** Une fonctionnalité non développée ne consomme rien. Les ateliers de cadrage sont le meilleur moment pour l’écoconception.
2. **Des parcours courts.** Moins d’écrans pour accomplir une tâche, c’est moins de requêtes et moins de temps passé, un objectif partagé avec l’[UX des applications métier](/journal/ux-applications-metier).
3. **Paginer, filtrer, ne pas tout charger.** Les listes de plusieurs milliers de lignes chargées d’un coup pèsent lourd pour un usage rare.
4. **Séparer données chaudes et froides** (critère 8.8) et fixer des durées de conservation (critère 7.2) : archiver ce qui n’est plus consulté sur un stockage moins sollicité, et supprimer ce qui n’a plus à être conservé.
5. **Limiter les services tiers** : chaque outil de mesure d’audience, police de caractères ou script externe ajoute du poids et des requêtes.
6. **Fonctionner en connexion dégradée** (critère 2.3) : une [application web progressive](/journal/application-mobile-ou-pwa) peut continuer à fonctionner hors ligne et synchroniser plus tard.
7. **Mesurer à chaque livraison** : poids et nombre de requêtes des écrans principaux, intégrés aux contrôles automatiques, pour éviter la dérive.

## Comment lancer la démarche sur votre projet

Pour une nouvelle application, intégrez une dizaine de critères prioritaires au cahier des charges, définissez les terminaux cibles et un budget de poids par écran, puis vérifiez-les à chaque démonstration de sprint. Pour une application existante, commencez par une autoévaluation avec le tableur officiel sur deux ou trois parcours critiques : elle révèle en général quelques gains rapides (images, scripts tiers, listes non paginées) et des chantiers plus structurels à planifier.

Vous souhaitez concevoir une application sobre dès le départ ou évaluer celle que vous utilisez déjà ? Décrivez votre projet dans notre [diagnostic en ligne](/estimation), nous intégrerons ces critères à notre analyse.
