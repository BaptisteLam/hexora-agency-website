---
title: "Phase de cadrage d’un projet web : objectifs, ateliers et livrables"
seoTitle: "Phase de cadrage projet web : le guide complet"
date: 2026-10-12
updated: 2026-10-12
category: "Méthode"
service: "applications-web"
order: 10
excerpt: "Le cadrage transforme une intention en projet finançable : objectifs, ateliers à mener, livrables attendus et pièges à éviter avant de lancer le développement."
tags: ["phase de cadrage", "cadrage projet", "atelier de cadrage", "note de cadrage", "gestion de projet web"]
image:
  src: "/journal/phase-de-cadrage-projet-web.webp"
  alt: "Trois collaboratrices travaillent autour d’une table en bois avec ordinateurs portables et documents"
  credit: "CoWomen"
  creditUrl: "https://unsplash.com/photos/7Zy2KV76Mts"
keyPoints:
  - "La phase de cadrage est une étape courte, menée avant le développement, qui transforme une intention en projet défini : objectifs mesurables, périmètre priorisé, solution esquissée, risques identifiés et estimation argumentée."
  - "Elle repose sur des ateliers avec les décideurs et surtout avec les futurs utilisateurs, et sur l’observation du travail réel, pas uniquement sur un cahier des charges."
  - "Ses livrables types sont une note de cadrage, une cartographie des processus et des parcours, un backlog priorisé, des maquettes des écrans clés, une architecture cible et un plan de livraison."
  - "Le cadrage sert autant à dire non qu’à dire oui : il doit pouvoir conclure qu’une solution du marché suffit ou qu’il faut réduire l’ambition."
  - "Un cadrage réussi se reconnaît à une chose : à la fin, sponsor, utilisateurs et équipe de réalisation décrivent le projet de la même façon."
faq:
  - q: "Combien de temps dure une phase de cadrage ?"
    a: "Elle se compte généralement en semaines, pas en mois. La durée dépend du nombre de métiers concernés, des intégrations avec l’existant et de la disponibilité des interlocuteurs. Un cadrage qui s’éternise est souvent le signe d’un périmètre trop large ou d’arbitrages qui ne sont pas pris."
  - q: "La phase de cadrage est-elle payante ?"
    a: "Chez la plupart des prestataires sérieux, oui, car elle mobilise des profils seniors et produit des livrables réutilisables. Elle est souvent contractualisée séparément du développement, ce qui vous laisse libre de poursuivre avec un autre prestataire si les livrables vous appartiennent."
  - q: "Quelle différence entre un cadrage et un cahier des charges ?"
    a: "Le cahier des charges exprime votre besoin tel que vous le voyez. Le cadrage le confronte au terrain, aux contraintes techniques et au budget, et en tire une solution priorisée et estimée. Un bon cahier des charges est une excellente entrée de cadrage ; il ne le remplace pas."
  - q: "Qui doit participer aux ateliers de cadrage ?"
    a: "Un sponsor qui arbitre, un chef de projet côté client disponible, des utilisateurs représentatifs de chaque métier, un référent informatique pour l’existant et, côté prestataire, un chef de produit, un designer et un architecte ou développeur senior. Les utilisateurs de terrain sont les plus souvent oubliés, et les plus utiles."
  - q: "Que se passe-t-il si le cadrage conclut que le projet n’est pas pertinent ?"
    a: "C’est un bon résultat : vous avez évité un investissement inutile pour le prix de quelques semaines de travail. Le cadrage peut recommander une solution du marché, une simple amélioration de l’existant, ou un premier périmètre beaucoup plus réduit pour valider l’intérêt avant d’aller plus loin."
sources:
  - title: "L’approche beta.gouv.fr : investigation, construction, accélération"
    publisher: "beta.gouv.fr (DINUM)"
    url: "https://beta.gouv.fr/approche/"
  - title: "The Double Diamond"
    publisher: "Design Council"
    url: "https://www.designcouncil.org.uk/our-resources/the-double-diamond/"
  - title: "Stakeholder Interviews 101"
    publisher: "Nielsen Norman Group"
    url: "https://www.nngroup.com/articles/stakeholder-interviews/"
  - title: "Impact Mapping"
    publisher: "Gojko Adzic / Neuri Consulting"
    url: "https://www.impactmapping.org/"
  - title: "User Story Mapping"
    publisher: "Jeff Patton & Associates"
    url: "https://jpattonassociates.com/story-mapping/"
  - title: "EventStorming"
    publisher: "Alberto Brandolini"
    url: "https://www.eventstorming.com/"
  - title: "The Scrum Guide (2020)"
    publisher: "Ken Schwaber et Jeff Sutherland"
    url: "https://scrumguides.org/scrum-guide.html"
---

La phase de cadrage est l’étape courte, menée avant tout développement, qui transforme une intention (« il nous faut un outil pour gérer les interventions ») en un projet défini et finançable. Elle fixe des **objectifs mesurables**, un **périmètre priorisé**, une **solution esquissée** (parcours, écrans clés, architecture), les **risques** et une **estimation argumentée**. Elle repose sur des ateliers avec les décideurs et les futurs utilisateurs, et se conclut par une décision claire : lancer, ajuster ou renoncer.

C’est la phase la moins spectaculaire d’un projet web et pourtant la plus rentable. Une erreur de compréhension corrigée sur un tableau blanc ne coûte rien ; la même erreur découverte après trois mois de développement coûte des semaines. Voici comment se déroule un cadrage sérieux, ce qu’il doit produire et comment juger sa qualité.

## À quoi sert vraiment la phase de cadrage ?

Le cadrage répond à cinq questions, dans cet ordre :

1. **Pourquoi ?** Quel problème résout-on, pour qui, et comment saura-t-on que c’est réussi ?
2. **Pour qui ?** Quels utilisateurs, avec quelles tâches, quelles contraintes, quel environnement de travail ?
3. **Quoi ?** Quelles fonctionnalités, priorisées selon leur contribution aux objectifs ?
4. **Comment ?** Quelle solution : sur mesure, outil du marché, combinaison des deux ; quelle architecture, quelles intégrations ?
5. **Combien et quand ?** Quel effort, quel calendrier, quelles étapes de livraison, quels risques ?

L’administration française a formalisé une démarche proche dans son programme d’incubation [beta.gouv.fr](https://beta.gouv.fr/approche/) : avant de construire un service numérique, une phase d’investigation d’un à deux mois vérifie que le problème peut être résolu par le numérique, en allant rencontrer les utilisateurs pour préciser le problème et esquisser des pistes. Le principe vaut pour une PME ou une ETI : on ne finance pas une solution avant d’avoir confirmé le problème.

Le Design Council britannique décrit la même logique avec son [double diamant](https://www.designcouncil.org.uk/our-resources/the-double-diamond/), introduit en 2003 : on **découvre** le problème réel avant de le **définir**, puis on **développe** des pistes avant de **livrer**. Le cadrage couvre le premier diamant et amorce le second.

## Qui participe, et avec quel rôle ?

Un cadrage échoue rarement par manque de méthode. Il échoue parce que les bonnes personnes n’étaient pas dans la pièce, ou qu’aucune n’avait le pouvoir d’arbitrer.

| Rôle | Côté | Contribution attendue |
| --- | --- | --- |
| Sponsor (DG, directeur métier) | Client | Fixe les objectifs, arbitre les priorités, engage le budget |
| Chef de projet ou product owner | Client | Disponible, coordonne les métiers, valide les livrables |
| Utilisateurs représentatifs | Client | Décrivent et montrent leur travail réel, testent les maquettes |
| Référent informatique | Client | Connaît l’existant, les données, les contraintes de sécurité |
| Chef de produit ou consultant | Prestataire | Anime les ateliers, structure le besoin, rédige la synthèse |
| Designer UX | Prestataire | Observe, cartographie les parcours, produit les maquettes |
| Architecte ou développeur senior | Prestataire | Évalue la faisabilité, les intégrations, l’estimation |

La présence d’un profil technique dès le cadrage n’est pas un luxe. C’est lui qui repère qu’une intégration supposée simple avec l’ERP n’a pas d’API, ou qu’une fonctionnalité anodine en apparence représente la moitié de l’effort.

## Les ateliers d’une phase de cadrage

Le contenu varie selon le projet, mais un cadrage d’application métier comprend presque toujours les séquences suivantes.

### Entretiens avec les parties prenantes

Des entretiens individuels avec la direction et les responsables métier. Le Nielsen Norman Group recommande de les structurer autour de quatre thèmes : la définition du succès, les priorités et difficultés, l’historique (contraintes, tentatives passées) et la façon dont chacun souhaite être impliqué. Sa question de clôture est précieuse : « [Qui d’autre devrais-je rencontrer ?](https://www.nngroup.com/articles/stakeholder-interviews/) ». Ces entretiens révèlent souvent que deux directeurs n’attendent pas la même chose du projet.

### Observation du terrain

Passer une demi-journée à côté d’un assistant ADV, d’un chef d’atelier ou d’un technicien vaut mieux que dix réunions. On y découvre les fichiers Excel parallèles, les post-it sur l’écran, les ressaisies, les contournements. C’est la base d’une bonne [conception UX pour les applications métier](/journal/ux-applications-metier).

### Cartographie des processus et des irritants

Un atelier collectif pour dessiner le processus actuel de bout en bout, avec ses étapes, ses acteurs, ses outils et ses points de friction. Des formats comme l’[Event Storming](https://www.eventstorming.com/), où l’on colle au mur les événements métier dans l’ordre chronologique, font émerger en quelques heures des règles que personne n’avait écrites.

### Carte d’impact

Une [carte d’impact](https://www.impactmapping.org/), popularisée par Gojko Adzic, relie chaque fonctionnalité envisagée à un changement de comportement d’un acteur, lui-même relié à un objectif de l’entreprise. Toute fonctionnalité qui ne se rattache à aucun objectif devient suspecte.

### Story mapping et priorisation

La cartographie des user stories, formalisée par [Jeff Patton](https://jpattonassociates.com/story-mapping/), organise les fonctionnalités le long du parcours utilisateur, puis les découpe en tranches horizontales : la première tranche forme une version utilisable de bout en bout. C’est l’outil le plus efficace pour définir un premier lot réaliste, ou un [MVP](/journal/mvp-pme-eti). Le détail de chaque fonctionnalité sera ensuite écrit sous forme de [user stories avec critères d’acceptation](/journal/user-stories-criteres-acceptation).

### Maquettage et tests rapides

Les écrans clés sont dessinés, d’abord en esquisses puis en maquettes cliquables, et testés avec quelques utilisateurs. Une maquette montrée en atelier provoque des réactions qu’aucun document ne suscite.

![Main dessinant au feutre des esquisses d’écrans d’application sur une feuille](/journal/phase-de-cadrage-projet-web-2.webp "Une esquisse testée avec un utilisateur vaut mieux qu’une page de spécifications. Photo : Kelly Sikkema / Unsplash")

## Quels livrables attendre à la fin du cadrage ?

Un cadrage doit produire des documents utilisables, et non un rapport que personne ne relira. Exigez au minimum :

| Livrable | Contenu | À quoi il sert |
| --- | --- | --- |
| Note de cadrage | Contexte, objectifs mesurables, périmètre, hors périmètre, hypothèses, risques | Référence partagée pour toutes les décisions |
| Cartographie des processus et parcours | Processus cible, parcours par profil d’utilisateur | Aligner les métiers sur la façon de travailler demain |
| Backlog priorisé | Fonctionnalités découpées, ordonnées, regroupées en lots | Piloter le développement et arbitrer en cours de route |
| Maquettes des écrans clés | Écrans principaux testés avec des utilisateurs | Valider l’ergonomie avant le premier sprint |
| Architecture cible | Briques techniques, hébergement, intégrations, données | Anticiper les dépendances et les risques techniques |
| Plan de livraison et estimation | Lots, jalons, effort estimé, hypothèses de l’estimation | Décider et budgéter en connaissance de cause |

Le Scrum Guide définit le backlog produit comme une liste « émergente et ordonnée » de ce qui est nécessaire pour améliorer le produit, orientée vers un **objectif produit** qui décrit un état futur visé par l’équipe ([Scrum Guide 2020](https://scrumguides.org/scrum-guide.html)). Le cadrage produit la première version de ces deux éléments ; ils évolueront ensuite à chaque sprint.

Vérifiez aussi dans le contrat que ces livrables vous **appartiennent**. Vous devez pouvoir les confier à une autre équipe si vous le souhaitez.

## Les pièges les plus fréquents

- **Cadrer sans les utilisateurs.** Le projet est alors construit sur la vision du siège, et découvre le terrain au moment du déploiement.
- **Confondre exhaustivité et précision.** Un cadrage de deux cents pages n’est pas plus fiable ; il est seulement plus long à contredire.
- **Ne rien mettre hors périmètre.** Un périmètre sans frontière explicite s’étend toujours.
- **Repousser les arbitrages.** Si le sponsor n’est pas disponible pour trancher, les ateliers produisent des listes, pas des décisions.
- **Estimer avant d’avoir compris.** Une estimation donnée au premier rendez-vous est une intuition ; celle qui sort du cadrage repose sur un découpage.
- **Sous-estimer l’existant.** Reprise de données, intégrations, règles cachées dans un vieil outil : c’est là que se logent les dérives.

## Comment juger la qualité d’un cadrage ?

À la fin, posez-vous quelques questions simples :

1. Le sponsor, un utilisateur et le chef de projet du prestataire décrivent-ils le projet de la même façon ?
2. Chaque fonctionnalité du premier lot se rattache-t-elle à un objectif mesurable ?
3. Ce qui est hors périmètre est-il écrit noir sur blanc ?
4. Les principaux risques ont-ils une parade ou une action de levée ?
5. L’estimation explique-t-elle ses hypothèses, et ce qui la ferait varier ?
6. Pourriez-vous lancer le développement avec une autre équipe à partir de ces livrables ?

Si les réponses sont oui, le cadrage a fait son travail. Il permet aussi de choisir le bon mode de contractualisation, [forfait ou régie](/journal/forfait-ou-regie-projet-web), et de comprendre ce qui pèsera sur le [coût de l’application](/journal/cout-application-web-sur-mesure).

Le cadrage est la première étape de notre [méthode](/methode), avant tout engagement sur le développement. Pour le préparer, vous pouvez partir de notre [modèle de cahier des charges](/ressources/cahier-des-charges), ou décrire votre projet dans notre [diagnostic en ligne](/estimation) : il prend deux minutes et nous aide à proposer un cadrage à la bonne taille.
