---
title: "Construire, acheter ou assembler une application : la grille de décision"
seoTitle: "Construire, acheter ou assembler : la grille de décision"
date: 2026-10-12
updated: 2026-10-12
category: "Stratégie"
service: "applications-web"
order: 3
excerpt: "Développer sur mesure, acheter une solution du marché ou assembler des briques existantes : une grille en sept critères pour décider, processus par processus."
tags: ["build or buy", "construire ou acheter", "architecture composable", "application sur mesure", "solution du marché"]
image:
  src: "/journal/construire-acheter-ou-assembler-application.webp"
  alt: "Main posant un cube de bois au sommet d’un assemblage de blocs sur une table"
  credit: "Imagine Buddy"
  creditUrl: "https://unsplash.com/photos/bTMTggEt5s4"
keyPoints:
  - "La décision se prend processus par processus, pas pour tout le système d’information : la plupart des entreprises achètent l’essentiel de leurs outils et ne développent que ce qui les distingue."
  - "Acheter convient aux fonctions standard, celles où l’entreprise peut adapter sa façon de faire à l’outil sans perdre d’avantage concurrentiel (paie, comptabilité, messagerie)."
  - "Construire se justifie quand le processus est une source de différenciation, quand aucune solution ne couvre les règles métier sans contorsions, ou quand le coût des licences et des contournements dépasse celui d’un outil dédié."
  - "Assembler consiste à combiner des solutions du marché et des développements spécifiques reliés par des API ; c’est souvent la meilleure option, à condition de traiter l’intégration et les données de référence comme un projet à part entière."
  - "Une grille de décision honnête compare les coûts sur plusieurs années, le niveau de dépendance à l’éditeur et la capacité à faire évoluer l’outil au rythme de l’activité."
faq:
  - q: "Qu’est-ce que l’approche « build vs buy » ?"
    a: "C’est l’arbitrage entre développer un outil spécifique (build) et acheter une solution existante (buy) pour couvrir un besoin. Une troisième voie s’est imposée : assembler (compose), c’est-à-dire combiner des solutions du marché et des briques sur mesure qui communiquent par API. L’enjeu est de choisir la bonne option pour chaque processus, pas une doctrine unique."
  - q: "Peut-on commencer par une solution du marché et passer au sur-mesure plus tard ?"
    a: "Oui, et c’est souvent raisonnable : la solution du marché permet de démarrer vite et de comprendre ses vrais besoins. Pour que la transition reste possible, vérifiez dès le départ que vous pouvez exporter toutes vos données dans un format exploitable et que l’outil expose une API. Sans cela, la sortie coûtera beaucoup plus cher."
  - q: "Paramétrer fortement une solution du marché, est-ce du sur-mesure ?"
    a: "C’est un sur-mesure partiel, avec ses inconvénients : chaque montée de version de l’éditeur peut casser les adaptations, et les compétences nécessaires sont spécifiques à cet outil. Au-delà d’un certain niveau de personnalisation, il devient plus cohérent de garder l’outil standard pour ce qu’il fait bien et de développer le reste à côté, relié par API."
  - q: "Combien de temps faut-il pour prendre la décision ?"
    a: "Pour un processus donné, quelques ateliers suffisent généralement : décrire le processus cible, lister les exigences indispensables, confronter deux ou trois solutions du marché à des scénarios réels et estimer l’option sur mesure. Le plus long est souvent d’obtenir des démonstrations sur vos propres cas plutôt que sur les cas préparés par l’éditeur."
  - q: "Le no-code est-il une forme d’achat ou de construction ?"
    a: "Les deux à la fois : vous construisez une application, mais sur une plateforme que vous louez. Vous en tirez de la vitesse, mais vous héritez des limites et de la tarification de la plateforme, et le code ne vous appartient pas. C’est une bonne option pour des besoins simples et internes, moins pour un processus cœur de métier."
sources:
  - title: "Utility vs Strategic Dichotomy"
    publisher: "Martin Fowler"
    url: "https://martinfowler.com/bliki/UtilityVsStrategicDichotomy.html"
  - title: "Evolution Stages (glossaire Wardley Mapping)"
    publisher: "Wardley Maps"
    url: "https://www.wardleymaps.com/glossary/evolution-stages"
  - title: "Guide du sous-traitant (RGPD)"
    publisher: "CNIL"
    url: "https://www.cnil.fr/sites/default/files/atoms/files/rgpd-guide_sous-traitant-cnil.pdf"
  - title: "The 2019 Feature Adoption Report"
    publisher: "Pendo"
    url: "https://www.pendo.io/resources/the-2019-feature-adoption-report/"
---

Construire, acheter ou assembler une application ne se décide pas une fois pour toutes : la bonne réponse change d’un processus à l’autre. Achetez les fonctions standard, celles où vous pouvez adapter vos pratiques à l’outil sans rien perdre. Construisez ce qui vous distingue de vos concurrents ou ce qu’aucune solution ne couvre sans contorsions. Et dans la plupart des PME et ETI, assemblez : des solutions du marché pour le socle, des développements sur mesure pour la différence, et des intégrations solides pour relier le tout.

Voici la grille que nous utilisons pour trancher, avec ses critères, ses pièges et un exemple.

## Que recouvrent exactement les trois options ?

- **Acheter (buy)** : souscrire une solution du marché, le plus souvent en SaaS (abonnement, hébergement par l’éditeur), et la paramétrer. Vous bénéficiez des évolutions de l’éditeur, mais vous suivez sa feuille de route.
- **Construire (build)** : faire développer une application spécifique, dont vous possédez le code. Elle épouse vos règles métier, mais vous en assumez la maintenance et les évolutions.
- **Assembler (compose)** : combiner plusieurs briques, achetées ou développées, qui échangent des données par API. Une architecture composable est une organisation du système d’information en briques autonomes et remplaçables, chacune responsable d’une capacité métier.

Ces options ne s’excluent pas. Une même entreprise peut acheter sa comptabilité, louer un CRM du marché et faire développer son outil de chiffrage, le tout relié par des flux automatisés.

## Quelle question poser en premier ?

La question décisive n’est pas technique : **ce processus vous distingue-t-il de vos concurrents ?**

Martin Fowler formule cette distinction dans un texte devenu classique, [Utility vs Strategic Dichotomy](https://martinfowler.com/bliki/UtilityVsStrategicDichotomy.html). Une fonction « utilitaire » (la paie en est l’exemple type) doit simplement fonctionner de façon fiable ; une fonction « stratégique » est celle où votre manière de faire crée un avantage. Pour les fonctions utilitaires, sa position est nette : acheter la solution et adapter vos processus à l’outil. Il ajoute que les projets réellement stratégiques sont peu nombreux, et que la règle des 80/20 ressemble plutôt, ici, à du 95/5.

La cartographie de Wardley apporte une lecture complémentaire. Elle classe chaque composant selon son stade d’évolution, du plus nouveau au plus banalisé, d’après le [glossaire Wardley Maps](https://www.wardleymaps.com/glossary/evolution-stages), qui recommande d’investir dans les deux premiers stades et d’envisager l’externalisation pour les deux derniers. La colonne de droite traduit cette logique en options concrètes :

| Stade | Caractéristiques | Option généralement adaptée |
| --- | --- | --- |
| Genèse | Nouveau, incertain, en changement permanent | Construire, en expérimentant |
| Sur mesure | Mieux défini, mais rare et propre à chaque organisation | Construire ou assembler |
| Produit | Stable, bien défini, proposé par plusieurs fournisseurs | Acheter et paramétrer |
| Commodité | Omniprésent, standardisé, quasi utilitaire | Louer ou externaliser |

Un même besoin glisse avec le temps vers la droite du tableau : ce qui exigeait un développement il y a dix ans (signature électronique, visioconférence) s’achète aujourd’hui sur étagère.

## La grille de décision en sept critères

Pour chaque processus étudié, notez chaque critère et regardez de quel côté penche la balance.

| Critère | Penche vers l’achat | Penche vers la construction |
| --- | --- | --- |
| Différenciation | Processus standard de votre secteur | Processus qui fait votre avantage concurrentiel |
| Couverture fonctionnelle | Une solution couvre l’essentiel sans adaptation lourde | Les solutions imposent des contournements (tableurs, ressaisies) |
| Stabilité du besoin | Règles stables, dictées par la réglementation | Règles qui évoluent souvent avec votre offre |
| Intégration | L’outil dialogue nativement avec votre existant | Les flux sont spécifiques et critiques |
| Coût sur plusieurs années | Abonnement raisonnable au regard du nombre d’utilisateurs | Licences par utilisateur élevées, coûts de personnalisation récurrents |
| Délai | Besoin immédiat, standard | Un délai de quelques mois est acceptable |
| Maîtrise et dépendance | Dépendance à l’éditeur acceptable | Besoin de maîtriser le code, la feuille de route et les données |

Quand la majorité des critères penche vers l’achat, achetez sans état d’âme. Quand elle penche vers la construction, développez, mais en limitant le sur-mesure à ce qui le justifie. Quand le résultat est partagé, c’est presque toujours un signal pour **assembler**.

![Deux développeurs travaillant sur des écrans affichant du code dans un bureau lumineux](/journal/construire-acheter-ou-assembler-application-2.webp "Construire n’a de sens que pour ce qui vous distingue. Photo : Compagnons / Unsplash")

## Quels coûts cachés chaque option comporte-t-elle ?

### En achetant

Le prix affiché n’est qu’une partie de l’addition :

- **la personnalisation** : chaque adaptation hors du standard doit être maintenue, et peut casser à la montée de version suivante ;
- **les contournements** : ce que l’outil ne fait pas finit dans des tableurs et des ressaisies, un coût diffus mais réel ;
- **la tarification par utilisateur**, qui croît avec l’entreprise, et les modules complémentaires payants ;
- **la sortie** : récupérer ses données et son historique dans un format exploitable n’est pas toujours prévu.

Autre point souvent oublié : vous payez pour des fonctions que vous n’utiliserez pas. Le [Feature Adoption Report de Pendo](https://www.pendo.io/resources/the-2019-feature-adoption-report/) estime que 80 % des fonctionnalités d’une application moyenne sont rarement ou jamais utilisées.

Enfin, une solution SaaS qui héberge des données personnelles fait de l’éditeur votre sous-traitant au sens du RGPD. Le [guide du sous-traitant de la CNIL](https://www.cnil.fr/sites/default/files/atoms/files/rgpd-guide_sous-traitant-cnil.pdf) rappelle les obligations qui doivent figurer au contrat, dont l’autorisation écrite préalable du client avant tout recours à un autre sous-traitant. Vérifiez ces clauses avant de signer, comme la localisation de l’hébergement.

### En construisant

- **la maintenance** : correctifs, mises à jour de sécurité, adaptation aux systèmes connectés, sur toute la durée de vie ;
- **la dépendance au prestataire**, si le code, la documentation et les accès ne vous sont pas remis ;
- **le temps de vos équipes**, indispensable en cadrage et en recette.

Ces coûts se maîtrisent, mais ils doivent être budgétés dès le départ. Notre article sur [ce qui fait le coût d’une application sur mesure](/journal/cout-application-web-sur-mesure) détaille le coût total de possession.

### En assemblant

L’assemblage concentre la difficulté sur les jointures. Chaque flux entre deux briques doit être conçu, surveillé et repris en cas d’erreur. Il faut aussi décider quelle brique fait foi pour chaque donnée (le client, l’article, le tarif), sans quoi les incohérences se multiplient : c’est le rôle des [données de référence](/journal/donnees-de-reference-mdm-pme). Une architecture assemblée sans pilotage des intégrations devient vite un enchevêtrement fragile.

## Un exemple : une entreprise de négoce

Prenons une entreprise hypothétique de négoce de matériel technique, 120 salariés, qui veut moderniser son système d’information. Processus par processus, la grille donne :

1. **Comptabilité et paie** : fonctions utilitaires, encadrées par la réglementation. Achat d’une solution du marché, sans personnalisation.
2. **CRM** : le cycle de vente est classique. Achat d’un CRM du marché, par exemple [HubSpot](/integrations/hubspot), avec un paramétrage léger.
3. **Chiffrage des offres techniques** : c’est son savoir-faire, avec des règles de compatibilité entre produits et des remises négociées par client. Aucune solution ne les couvre sans tableurs annexes. Développement d’un outil de chiffrage sur mesure.
4. **Portail client** : les clients veulent suivre leurs commandes et retrouver leurs documents. Développement d’un portail léger, alimenté par l’ERP.
5. **Jointures** : une couche d’intégration synchronise clients et devis entre le CRM, l’outil de chiffrage et l’ERP, avec un journal des échanges et une reprise automatique des erreurs.

Résultat : l’essentiel du système est acheté, le sur-mesure se concentre sur deux applications à forte valeur, et l’effort d’intégration est explicitement budgété. C’est ce type d’architecture que nous construisons dans nos projets d’[applications web](/services/applications-web) et d’[intégrations et API](/services/integrations-api).

## Les pièges à éviter

- **Décider par doctrine** (« chez nous, on achète toujours ») plutôt que processus par processus.
- **Comparer un abonnement mensuel à un développement ponctuel** sans ramener les deux sur la même durée, au moins trois à cinq ans.
- **Juger une solution sur une démonstration préparée par l’éditeur** plutôt que sur vos cas réels, y compris les exceptions.
- **Sous-estimer l’intégration** dans l’option assemblée : c’est elle qui fait tenir l’ensemble.
- **Construire ce qui existe déjà** : authentification, paiement ou envoi d’e-mails s’achètent sous forme de services éprouvés.

Pour le cas particulier de l’ERP, notre comparatif [Odoo ou ERP sur mesure](/comparatifs/odoo-ou-erp-sur-mesure) applique cette grille à un exemple concret.

## Par où commencer ?

Listez vos cinq à dix processus principaux, appliquez la question de la différenciation, puis la grille aux cas qui restent ouverts. Vous obtiendrez une carte claire : ce qui s’achète, ce qui se construit, et les flux à organiser entre les deux.

Si vous voulez confronter votre situation à cette grille, notre [diagnostic de projet](/estimation) vous pose les questions essentielles en deux minutes, et nous revenons vers vous avec une recommandation argumentée, y compris quand la bonne réponse est de ne rien développer.
