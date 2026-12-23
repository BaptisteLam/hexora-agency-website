---
title: "Power BI ou tableau de bord intégré à l’application : comment choisir"
seoTitle: "Power BI ou tableau de bord intégré : comment choisir"
date: 2026-10-13
updated: 2026-10-13
category: "Intégrations & données"
service: "integrations-api"
order: 73
excerpt: "Power BI, Power BI Embedded ou tableau de bord développé dans l’application : qui consulte, quelles données, quels droits. La grille pour décider sans regret."
tags: ["Power BI", "tableau de bord", "Power BI Embedded", "business intelligence", "reporting", "portail client"]
image:
  src: "/journal/power-bi-ou-tableau-de-bord-integre.webp"
  alt: "Deux collègues échangent devant un tableau blanc où sont affichés des graphiques et un schéma"
  credit: "ThisisEngineering"
  creditUrl: "https://unsplash.com/photos/uOhBxB23Wao"
keyPoints:
  - "Power BI est adapté à l’analyse interne : des analystes explorent des données issues de plusieurs sources et diffusent des rapports à des collaborateurs équipés de licences."
  - "Un tableau de bord intégré à l’application est préférable quand l’indicateur sert à agir dans l’outil, qu’il doit être en temps réel ou qu’il s’adresse à des clients et partenaires externes."
  - "Power BI Embedded est une voie intermédiaire : les rapports Power BI s’affichent dans votre application, mais la production exige une capacité dédiée et une gestion rigoureuse des droits."
  - "Dans Power BI, la sécurité au niveau des lignes (RLS) ne s’applique qu’aux utilisateurs ayant le rôle Lecteur ; les administrateurs, membres et contributeurs d’un espace de travail voient toutes les données."
  - "Dans les deux cas, la fiabilité d’un tableau de bord dépend d’abord de la qualité et de la centralisation des données, pas de l’outil de visualisation."
faq:
  - q: "Peut-on afficher un rapport Power BI dans un portail client ?"
    a: "Oui, avec la solution d’intégration « pour vos clients » de Power BI Embedded : l’application s’authentifie auprès de Power BI et les clients n’ont pas besoin de licence. Il faut en revanche une capacité dédiée en production et une configuration soignée de la sécurité au niveau des lignes pour que chaque client ne voie que ses données."
  - q: "Power BI peut-il afficher des données en temps réel ?"
    a: "En mode import, les données sont actualisées selon un planning : huit fois par jour au maximum en capacité partagée et jusqu’à quarante-huit fois en capacité Premium ou Fabric, selon la documentation Microsoft. Les modes DirectQuery ou push permettent d’aller plus loin, avec des contraintes de performance. Pour un indicateur qui doit refléter la dernière saisie, un tableau de bord intégré reste plus simple."
  - q: "Faut-il un entrepôt de données pour utiliser Power BI ?"
    a: "Non pour démarrer : Power BI se connecte directement à de nombreuses sources. Mais dès que plusieurs outils alimentent les mêmes indicateurs, un entrepôt de données ou une base d’analyse centralisée évite que chaque rapport recalcule différemment le chiffre d’affaires ou la marge."
  - q: "Développer ses propres graphiques, n’est-ce pas réinventer la roue ?"
    a: "Pas si le périmètre est maîtrisé. Des bibliothèques de graphiques éprouvées existent ; l’effort porte sur le calcul des indicateurs, les droits et l’ergonomie. Pour une dizaine d’indicateurs opérationnels liés à l’usage de l’application, c’est souvent plus simple à maintenir qu’une seconde plateforme. Pour l’exploration libre de données, Power BI reste supérieur."
  - q: "Quelles alternatives à Power BI pour un tableau de bord intégré ?"
    a: "Il existe des outils d’analyse conçus pour l’intégration, dont certains sont open source, comme Metabase, qui propose d’intégrer des tableaux de bord ou des composants dans une application. Le choix dépend de la stack existante, du besoin de personnalisation et du mode d’authentification des utilisateurs."
sources:
  - title: "Vue d’ensemble de l’analytique incorporée Power BI"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/fr-fr/power-bi/developer/embedded/embedded-analytics-power-bi"
  - title: "Fonctionnalités du service Power BI par type de licence"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/fr-fr/power-bi/fundamentals/service-features-license-type"
  - title: "Sécurité au niveau des lignes (RLS) avec Power BI"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/fr-fr/fabric/security/service-admin-row-level-security"
  - title: "Actualisation des données dans Power BI"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/fr-fr/power-bi/connect-data/refresh-data"
  - title: "Embedding introduction"
    publisher: "Metabase"
    url: "https://www.metabase.com/docs/latest/embedding/introduction"
---

Choisissez Power BI quand des analystes doivent explorer des données issues de plusieurs outils et diffuser des rapports à des collaborateurs internes. Choisissez un tableau de bord intégré à l’application quand l’indicateur sert à agir dans l’outil, qu’il doit refléter la dernière saisie ou qu’il s’adresse à des clients et partenaires. Entre les deux, Power BI Embedded affiche des rapports Power BI dans votre application, au prix d’une capacité dédiée et d’une gestion rigoureuse des droits. Le bon critère n’est pas l’outil, mais qui consulte, pour quoi faire et avec quelles données.

Ce guide pose la question dans le bon ordre, compare les trois options et signale les pièges que l’on découvre souvent trop tard.

## Deux besoins différents derrière le mot « tableau de bord »

Le même mot recouvre deux usages qui n’ont presque rien en commun.

- **Le tableau de bord d’analyse** sert à comprendre : évolution du chiffre d’affaires par région, marge par famille de produits, comparaison d’une année sur l’autre. On le consulte en réunion ou en fin de mois. On croise plusieurs sources, on filtre, on creuse. C’est le terrain de la business intelligence (BI), dont Power BI est l’outil naturel pour les entreprises déjà équipées de Microsoft 365.
- **Le tableau de bord opérationnel** sert à agir : commandes à préparer aujourd’hui, interventions en retard, devis à relancer, stock sous le seuil. On le consulte dix fois par jour, et chaque chiffre doit mener à un écran où l’on traite le problème. Il fait partie de l’application elle-même.

Confondre les deux mène à des déceptions classiques : un rapport Power BI que les équipes terrain n’ouvrent jamais parce qu’il est déconnecté de leur outil, ou à l’inverse une application métier qui tente de reproduire un outil d’analyse complet et y perd des mois. Nous détaillons la manière de choisir les indicateurs dans notre article sur le [tableau de bord de pilotage](/journal/tableau-de-bord-pilotage-kpi).

## Les trois options possibles

| Critère | Power BI (service) | Power BI Embedded | Tableau de bord développé dans l’application |
| --- | --- | --- | --- |
| Public visé | Collaborateurs internes | Internes ou clients, dans votre application | Tous les utilisateurs de l’application |
| Licences | Licence par utilisateur ou capacité | Capacité dédiée en production | Aucune licence tierce |
| Fraîcheur des données | Actualisations planifiées ou requêtes directes | Idem Power BI | Temps réel sur les données de l’application |
| Exploration libre | Excellente | Bonne, selon les droits accordés | Limitée à ce qui a été prévu |
| Lien avec l’action | Faible (outil séparé) | Moyen | Fort : un clic mène à l’écran de traitement |
| Identité visuelle | Celle de Power BI | Personnalisable en partie | Entièrement la vôtre |
| Compétences requises | Analyste Power BI | Analyste et développeur | Développeur |

Aucune option n’est supérieure dans l’absolu. Beaucoup d’entreprises combinent d’ailleurs les deux premières colonnes : Power BI pour la direction et le contrôle de gestion, des indicateurs opérationnels dans les applications métier.

## Quand Power BI est-il le bon choix ?

Power BI s’impose dans quatre situations :

1. **Les données viennent de plusieurs outils** (ERP, CRM, comptabilité, fichiers) et l’objectif est de les croiser.
2. **Les utilisateurs sont des analystes ou des managers** qui veulent filtrer, comparer, construire leurs propres vues.
3. **Les destinataires sont internes** et l’entreprise dispose déjà des licences, par exemple via son environnement [Microsoft 365](/integrations/microsoft-365).
4. **Les questions changent souvent** : un analyste peut créer un nouveau rapport en quelques heures, sans attendre une version de l’application.

Deux limites sont à connaître. La première concerne les licences : d’après [Microsoft](https://learn.microsoft.com/fr-fr/power-bi/fundamentals/service-features-license-type), un utilisateur gratuit ne peut consulter du contenu partagé que s’il est hébergé dans une capacité Premium ou Fabric de taille suffisante ; sinon, émetteur et lecteurs ont besoin d’une licence payante. La seconde concerne la fraîcheur : en mode import, un modèle hébergé en capacité partagée est limité à huit actualisations planifiées par jour, et à quarante-huit en capacité Premium, PPU ou Fabric, selon la [documentation sur l’actualisation](https://learn.microsoft.com/fr-fr/power-bi/connect-data/refresh-data).

![Écran affichant des courbes d’évolution colorées sur fond sombre](/journal/power-bi-ou-tableau-de-bord-integre-2.webp "Analyser ou agir : deux usages différents du tableau de bord. Photo : Nicholas Cappello / Unsplash")

## Quand intégrer le tableau de bord dans l’application ?

Un tableau de bord développé dans l’application est préférable quand :

- **l’indicateur déclenche une action** : le nombre de commandes bloquées doit mener à la liste des commandes bloquées, filtrée, avec le bouton pour les débloquer ;
- **la donnée doit être à jour à la seconde** : un responsable d’atelier veut voir la production de l’heure, pas celle de la nuit précédente ;
- **les utilisateurs sont externes** : clients, franchisés, fournisseurs qui se connectent à un portail et ne doivent voir que leurs propres données ;
- **les droits sont fins** : un commercial voit son portefeuille, son directeur régional celui de son équipe, et ces règles existent déjà dans l’application ;
- **l’indicateur fait partie du produit** : dans un [SaaS B2B](/services/saas), le tableau de bord client est souvent ce qui justifie l’abonnement.

L’avantage décisif est la cohérence des droits. L’application sait déjà qui est connecté et ce qu’il a le droit de voir ; le tableau de bord réutilise ces règles au lieu de les reproduire dans un second outil. C’est particulièrement vrai pour un [portail client B2B](/journal/portail-client-b2b), où une erreur de droits expose les données d’un client à un autre.

## Power BI Embedded : le meilleur des deux mondes ?

Power BI Embedded permet d’afficher des rapports Power BI à l’intérieur de votre propre application. [Microsoft distingue](https://learn.microsoft.com/fr-fr/power-bi/developer/embedded/embedded-analytics-power-bi) deux solutions :

- **« Intégration pour votre organisation »** : les utilisateurs se connectent avec leur compte Microsoft et chacun a besoin d’une licence Power BI. Elle vise les applications internes.
- **« Intégration pour vos clients »** : l’application s’authentifie elle-même auprès de Power BI, et les utilisateurs finaux n’ont ni compte ni licence Power BI. Elle vise les applications ouvertes à des tiers.

La documentation est claire sur un point : les jetons d’essai gratuits servent au développement, et la mise en production exige l’achat d’une capacité. Il faut donc comparer le coût récurrent de cette capacité à celui d’un développement, sur plusieurs années.

### Le piège des droits

La sécurité au niveau des lignes (RLS) filtre les données selon l’utilisateur. Deux précisions de la [documentation Microsoft](https://learn.microsoft.com/fr-fr/fabric/security/service-admin-row-level-security) méritent l’attention d’un dirigeant :

- la RLS ne s’applique qu’aux utilisateurs ayant le rôle **Lecteur** ; les rôles Administrateur, Membre et Contributeur d’un espace de travail voient toutes les lignes ;
- en intégration pour vos clients, l’identité de l’utilisateur final doit être transmise explicitement par l’application au moment de générer le jeton d’affichage. Une erreur dans ce code, et un client voit les chiffres d’un autre.

Rien d’insurmontable, mais cela suppose des tests de sécurité spécifiques, à intégrer à la [recette](/journal/recette-application-web), avec de vrais comptes de test pour chaque profil.

## Les questions à se poser avant de choisir

1. **Qui consulte ?** Collaborateurs internes, clients, partenaires ? Combien ?
2. **Pour quoi faire ?** Comprendre une tendance ou traiter une situation ?
3. **Avec quelle fraîcheur ?** Le jour précédent suffit-il, ou faut-il la dernière saisie ?
4. **D’où viennent les données ?** Une seule application ou plusieurs outils à croiser ?
5. **Qui maintiendra les rapports ?** Un analyste interne formé à Power BI, ou l’équipe de développement ?
6. **Quelles règles de droits ?** Existent-elles déjà dans l’application ?

Si la plupart des réponses penchent vers « interne, comprendre, plusieurs sources, analyste », Power BI s’impose. Si elles penchent vers « externe ou terrain, agir, temps réel, droits fins », développez les indicateurs dans l’application. Un mélange des deux est fréquent et sain.

## Ce qui compte plus que l’outil : les données

Un tableau de bord n’est jamais plus fiable que les données qui l’alimentent. Deux chantiers reviennent dans presque tous les projets :

- **La centralisation** : quand plusieurs outils produisent les mêmes indicateurs, un [entrepôt de données](/journal/entrepot-de-donnees-pme) donne une définition unique du chiffre d’affaires, de la marge ou du client actif. Power BI et l’application peuvent alors lire la même source.
- **La qualité** : doublons, champs vides, codes incohérents faussent les indicateurs sans que personne ne s’en aperçoive. Notre article sur la [qualité des données](/journal/qualite-des-donnees) détaille comment la diagnostiquer et la corriger à la source.

Ces chantiers relèvent de l’[intégration de données](/services/integrations-api) : connecter les outils, consolider, contrôler. Une fois en place, le choix de l’outil de visualisation devient une décision réversible.

Vous hésitez entre un rapport Power BI, une intégration dans votre portail ou des indicateurs développés dans votre application ? Décrivez vos utilisateurs et vos sources de données dans notre [diagnostic de projet](/estimation) : nous vous aidons à trancher avant d’engager des licences ou du développement.
