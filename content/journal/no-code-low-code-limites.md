---
title: "No-code et low-code : jusqu’où aller avant le sur-mesure ?"
seoTitle: "No-code, low-code ou sur-mesure : où est la limite ?"
date: 2026-10-13
updated: 2026-10-13
category: "Stratégie"
service: "applications-web"
order: 102
excerpt: "Ce que les plateformes no-code et low-code font très bien, les signaux qui montrent qu’on atteint leurs limites, et comment passer au sur-mesure sans tout jeter."
tags: ["no-code", "low-code", "citizen developer", "application métier", "gouvernance"]
image:
  src: "/journal/no-code-low-code-limites.webp"
  alt: "Deux mains dessinant des maquettes d’écrans au feutre sur un tableau blanc"
  credit: "Kaleidico"
  creditUrl: "https://unsplash.com/photos/26MJGnCM0Wc"
keyPoints:
  - "Le no-code et le low-code sont excellents pour prototyper, automatiser un circuit simple ou outiller une équipe vite, sans attendre un projet."
  - "Leurs limites apparaissent avec la volumétrie, les règles métier complexes, les intégrations nombreuses, les droits fins et le coût des licences par utilisateur."
  - "Les plateformes imposent des quotas : Microsoft rappelle par exemple que le nombre de requêtes quotidiennes est limité sur Power Apps et Power Automate."
  - "L’OWASP recense dix risques de sécurité propres au développement citoyen, dont l’usurpation de compte, les fuites de données et le manque de journalisation."
  - "Une application no-code qui marche est le meilleur cahier des charges possible pour la version sur mesure."
faq:
  - q: "Quelle différence entre no-code et low-code ?"
    a: "Le no-code permet de construire une application sans écrire de code, par assemblage de blocs et de formulaires. Le low-code part du même principe mais autorise du code pour les cas que les blocs ne couvrent pas. Dans les deux cas, l’application vit sur la plateforme de l’éditeur et dépend de ses règles."
  - q: "Peut-on récupérer une application no-code pour la développer sur mesure ?"
    a: "On ne récupère pas le code, qui n’existe pas ou appartient à la plateforme. On récupère en revanche les données, les écrans comme modèles et surtout les règles métier éprouvées par l’usage. C’est souvent la meilleure base possible pour cadrer la version sur mesure."
  - q: "Le no-code est-il risqué pour la sécurité ?"
    a: "Pas par nature, mais il multiplie les applications créées hors du regard de l’informatique : connexions partagées, données exportées, accès ouverts trop largement. Un inventaire des applications et quelques règles de gouvernance réduisent fortement ces risques."
  - q: "Faut-il interdire le no-code dans l’entreprise ?"
    a: "Non. Il répond à des besoins réels et rapides. Mieux vaut l’encadrer : plateformes autorisées, données qui peuvent y être stockées, propriétaire désigné pour chaque application, et un seuil au-delà duquel on étudie le passage au sur-mesure."
sources:
  - title: "OWASP Citizen Development Top 10"
    publisher: "OWASP"
    url: "https://github.com/OWASP/www-project-citizen-development-top10-security-risks"
  - title: "Requests limits and allocations"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations"
---

Le no-code et le low-code permettent de construire une application sans développeur, ou presque, en assemblant des formulaires, des tables et des automatismes sur une plateforme en ligne. Ils sont parfaits pour tester une idée, outiller une équipe en quelques jours ou automatiser un circuit simple. Ils atteignent leurs limites quand l’application devient critique : volumes importants, règles métier complexes, intégrations multiples, droits fins, exigences de sécurité ou coût des licences qui grimpe avec le nombre d’utilisateurs. À ce stade, le passage au sur-mesure n’efface pas le travail fait : il s’appuie dessus.

## Ce que le no-code fait très bien

Il serait absurde de dénigrer ces outils. Ils ont démocratisé la création d’applications et rendent de vrais services :

- **prototyper** un besoin en quelques jours et le montrer aux utilisateurs ;
- **outiller une petite équipe** avec un formulaire, une base partagée et quelques vues ;
- **automatiser un enchaînement simple** : une demande arrive, un responsable valide, un e-mail part ;
- **remplacer un tableur** partagé qui débordait, avec des droits et un historique minimal.

Pour ces usages, le no-code est souvent plus rapide et moins cher qu’un développement. C’est d’ailleurs l’une des trois options de notre [grille construire, acheter ou assembler](/journal/construire-acheter-ou-assembler-application) : assembler des briques existantes.

## Les signaux qui montrent qu’on atteint la limite

Les problèmes arrivent rarement d’un coup. Ils s’accumulent, et l’équipe s’y habitue. Voici les signaux que nous rencontrons le plus souvent.

| Signal | Ce qui se passe | Pourquoi c’est structurel |
| --- | --- | --- |
| Lenteur | Les vues mettent des secondes à s’afficher | La plateforme n’est pas conçue pour ces volumes |
| Contournements | Des champs « techniques », des formules imbriquées, des tables tampons | Les règles métier dépassent ce que les blocs savent exprimer |
| Automatismes en chaîne | Un scénario déclenche un scénario qui en déclenche un autre | Plus personne ne sait ce qui se passe quand une donnée change |
| Quotas atteints | Des automatismes s’arrêtent en fin de mois | Les plateformes limitent les requêtes et les exécutions |
| Coût des licences | La facture suit le nombre d’utilisateurs | Ouvrir l’outil aux clients ou au terrain devient coûteux |
| Droits trop grossiers | On duplique des bases pour cloisonner | Les droits par ligne ou par champ sont limités |

Les quotas méritent qu’on s’y arrête. Microsoft explique par exemple que le nombre de requêtes quotidiennes est limité sur Power Apps, Power Automate et les applications associées, et que les actions réussies comme échouées, les nouvelles tentatives et la pagination comptent dans ces limites ([Microsoft Learn](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)). Une application qui grandit finit par les rencontrer.

![Notes adhésives colorées épinglées sur un tableau en liège](/journal/no-code-low-code-limites-2.webp "Une application no-code qui tourne est le meilleur recueil de besoins possible. Photo : Patrick Perkins / Unsplash")

## La question de la sécurité et de la gouvernance

Le no-code met la création d’applications entre les mains des métiers : c’est sa force et son risque. L’OWASP, référence mondiale de la sécurité applicative, consacre un classement aux dix principaux risques du développement « citoyen », c’est-à-dire réalisé par des non-développeurs avec du no-code, du low-code ou des assistants d’IA. On y trouve notamment la confiance aveugle, l’usurpation de compte, l’usage abusif des autorisations, les fuites de données sensibles, les mauvaises configurations et les défauts de journalisation et de surveillance ([OWASP](https://github.com/OWASP/www-project-citizen-development-top10-security-risks)).

Concrètement, les situations à surveiller sont connues :

- une connexion à l’ERP créée avec le compte personnel d’un collaborateur, qui continue de fonctionner après son départ ;
- des données clients exportées vers une plateforme dont personne n’a vérifié l’hébergement, alors que le [RGPD s’applique à toute application métier](/journal/rgpd-application-metier) ;
- une application partagée « à toute personne disposant du lien » ;
- aucune trace de qui a modifié quoi.

Sans interdire, l’entreprise gagne à tenir un inventaire des applications no-code, à désigner un propriétaire pour chacune et à définir quelles données peuvent y être stockées.

## Passer au sur-mesure sans repartir de zéro

Quand les signaux s’accumulent, le passage au sur-mesure est souvent vécu comme un aveu d’échec. C’est l’inverse. L’application no-code a validé le besoin, les écrans, les étapes et les exceptions. Elle constitue le meilleur [cahier des charges](/journal/cahier-des-charges-application-web) possible, parce qu’il a été testé par l’usage.

La démarche que nous suivons :

1. **Cartographier l’existant** : tables, automatismes, intégrations, utilisateurs, et les contournements mis en place.
2. **Distinguer le besoin du contournement** : une table tampon n’est pas un besoin, c’est la trace d’une limite.
3. **Reprendre les données** dans une base que vous maîtrisez, avec les contraintes d’intégrité qui manquaient.
4. **Remplacer les automatismes en chaîne** par des traitements serveur lisibles, testés et journalisés.
5. **Conserver le no-code là où il reste pertinent** : un formulaire de collecte ou une automatisation périphérique peuvent très bien continuer à vivre à côté, connectés par API.

Le résultat est une application dont le code vous appartient, sans dépendance à une plateforme ni à sa grille tarifaire, conformément à ce que nous défendons sur [la propriété du code source](/journal/propriete-code-source-reversibilite).

## Comment décider

Posez-vous trois questions. L’application est-elle devenue critique pour l’activité ? Ses contournements coûtent-ils plus de temps qu’ils n’en font gagner ? Faut-il l’ouvrir à des utilisateurs nombreux, des clients ou des partenaires ? Si vous répondez oui à au moins deux d’entre elles, il est temps d’étudier le sur-mesure. Notre article sur [le coût d’une application web sur mesure](/journal/cout-application-web-sur-mesure) détaille ce qui fait varier l’effort.

Vous avez une application no-code qui arrive à ses limites ? Montrez-nous ce qu’elle fait dans notre [diagnostic de projet](/estimation), ou découvrez notre offre de [développement d’applications web](/services/applications-web).
