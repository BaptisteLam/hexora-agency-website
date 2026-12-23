---
title: "Gestion de flotte automobile : ce qu’une application doit suivre"
seoTitle: "Application de gestion de flotte automobile"
date: 2026-10-13
updated: 2026-10-13
category: "Outils métier"
service: "applications-web"
order: 103
excerpt: "Véhicules, affectations, entretiens, sinistres, carburant et contraventions : ce qu’une application de gestion de flotte doit suivre pour une PME ou une ETI."
tags: ["gestion de flotte", "parc automobile", "véhicules de société", "désignation du conducteur", "entretien des véhicules"]
image:
  src: "/journal/application-gestion-de-flotte.webp"
  alt: "Rangée de fourgonnettes utilitaires blanches garées sur un parking bordé d’arbres"
  credit: "Markus Winkler"
  creditUrl: "https://unsplash.com/photos/3vlGNkDep4E"
keyPoints:
  - "Une application de gestion de flotte centralise pour chaque véhicule son affectation, ses échéances d’entretien, ses sinistres, ses coûts et l’historique de ses conducteurs."
  - "L’historique des affectations est indispensable : le représentant légal d’une personne morale doit désigner le conducteur ayant commis une infraction, dans un délai de 45 jours."
  - "Sans désignation dans ce délai, l’ANTAI adresse un avis de contravention pour non-désignation, qui s’ajoute à l’avis initial."
  - "Les échéances (entretien, contrôle, assurance, fin de contrat de location) doivent déclencher des alertes, pas dépendre de la mémoire d’une personne."
  - "Le coût réel d’un véhicule se calcule en agrégeant loyers ou amortissement, carburant, entretien, sinistres et péages, ce qui suppose d’importer les relevés des fournisseurs."
faq:
  - q: "À partir de combien de véhicules faut-il une application de gestion de flotte ?"
    a: "Il n’y a pas de seuil officiel. Le besoin apparaît quand plusieurs personnes gèrent le parc, quand les véhicules changent souvent de conducteur ou quand les échéances commencent à être oubliées. Pour quelques véhicules, un tableau partagé bien tenu suffit ; au-delà d’une vingtaine, avec des affectations mouvantes, une application devient rentable en temps gagné."
  - q: "Comment retrouver qui conduisait un véhicule à une date donnée ?"
    a: "En enregistrant chaque affectation avec une date et une heure de début et de fin, y compris pour les véhicules de pool réservés à la demi-journée. L’application répond alors en un clic, ce qui permet de désigner le conducteur dans les délais."
  - q: "L’application peut-elle importer les relevés de cartes carburant ?"
    a: "Oui. Les émetteurs de cartes carburant et les loueurs fournissent généralement des relevés exportables ou une API. L’application les importe, rattache chaque ligne au bon véhicule et signale les anomalies, comme un plein dans un véhicule affecté à quelqu’un en congé."
  - q: "Faut-il de la géolocalisation ?"
    a: "Ce n’est pas indispensable pour gérer une flotte. Si elle est envisagée, elle doit répondre à une finalité précise, faire l’objet d’une information des salariés et respecter le RGPD et les recommandations de la CNIL sur la géolocalisation des véhicules de salariés."
sources:
  - title: "Gestionnaire de parc automobile"
    publisher: "ANTAI"
    url: "https://www.antai.gouv.fr/professionnel/gestionnaire-parc-automobile"
  - title: "Désignation ou contestation"
    publisher: "ANTAI"
    url: "https://www.antai.gouv.fr/particulier/designation-ou-contestation"
---

Une application de gestion de flotte automobile rassemble au même endroit tout ce qui concerne les véhicules de l’entreprise : qui conduit quoi et depuis quand, quelles échéances approchent, combien coûte chaque véhicule, quels sinistres et quelles contraventions sont en cours. Elle remplace les tableurs, les classeurs de factures et les rappels dans les agendas personnels. Son rôle le plus sous-estimé est l’historique des affectations : sans lui, il est impossible de désigner le bon conducteur quand une contravention arrive.

## Ce que doit savoir l’application, véhicule par véhicule

Une fiche véhicule utile va bien au-delà de la plaque d’immatriculation.

| Rubrique | Contenu | Pourquoi |
| --- | --- | --- |
| Identité | Immatriculation, modèle, énergie, date de mise en circulation | Référentiel commun à tous les services |
| Contrat | Achat ou location, loueur, durée, kilométrage prévu | Anticiper la restitution et les dépassements |
| Affectation | Conducteur attitré ou véhicule de pool, avec dates de début et de fin | Responsabilité, désignation, avantages |
| Échéances | Entretien, contrôle technique, assurance, pneumatiques | Ne rien laisser expirer |
| Coûts | Loyers, carburant, péages, entretien, réparations | Connaître le coût réel par véhicule |
| Événements | Sinistres, pannes, contraventions | Suivre les dossiers jusqu’à leur clôture |
| Documents | Carte grise, attestation d’assurance, contrat | Tout retrouver sans fouiller |

Le kilométrage relevé régulièrement relie ces rubriques entre elles : il déclenche les entretiens, mesure l’écart au contrat de location et alimente le calcul des coûts au kilomètre.

## Les affectations : le cœur du sujet

Une flotte vit. Un véhicule change de conducteur à l’arrivée d’un salarié, un utilitaire de pool passe de main en main chaque jour, un véhicule de remplacement est affecté pendant une réparation. Chacun de ces mouvements doit être enregistré avec une date et une heure.

L’enjeu est d’abord légal. L’ANTAI rappelle que lorsqu’une infraction est commise avec un véhicule immatriculé au nom d’une personne morale, son représentant légal doit désigner le conducteur au moment de l’infraction ([ANTAI](https://www.antai.gouv.fr/particulier/designation-ou-contestation)). S’il ne le fait pas dans un délai de 45 jours, il reçoit un avis de contravention pour non-désignation, qui s’ajoute à l’avis de contravention initial ([ANTAI](https://www.antai.gouv.fr/professionnel/gestionnaire-parc-automobile)).

Pour désigner, il faut l’identité et les coordonnées de la personne qui conduisait ainsi que les références de son permis de conduire. L’ANTAI propose aux gestionnaires de flotte une désignation individuelle pour les petits parcs et un espace professionnel qui permet de désigner plusieurs conducteurs, de modifier une désignation et d’accéder à l’historique des démarches ([ANTAI](https://www.antai.gouv.fr/professionnel/gestionnaire-parc-automobile)). Une application bien conçue prépare ces informations en un clic : on saisit la plaque, la date et l’heure de l’avis, elle retrouve le conducteur et ses références.

![Fourgonnette blanche aux portes arrière ouvertes, chargée de cartons, garée dans une rue](/journal/application-gestion-de-flotte-2.webp "Un utilitaire de pool change de conducteur chaque jour : chaque affectation doit être datée. Photo : Matthew LeJune / Unsplash")

## Les échéances : passer de la mémoire aux alertes

Les oublis coûtent cher : un véhicule immobilisé faute de contrôle, une assurance non renouvelée, un dépassement de kilométrage découvert à la restitution. L’application transforme chaque échéance en alerte, adressée à la bonne personne, avec un délai de prévenance adapté.

- **Entretien** : selon le kilométrage ou la date, d’après le plan du constructeur.
- **Contrôle technique** : selon l’âge et la catégorie du véhicule.
- **Contrats** : fin de location, renouvellement d’assurance, garanties.
- **Conducteurs** : validité du permis, habilitations particulières pour certains engins.

Le conducteur peut déclarer lui-même son kilométrage ou un voyant allumé depuis son téléphone, sans passer par un e-mail qui se perd. Notre article sur [les applications de gestion des interventions](/journal/application-gestion-interventions-terrain) montre comment le terrain alimente ce type d’outil.

## Les coûts : enfin un coût réel par véhicule

Le coût d’un véhicule est éparpillé entre plusieurs fournisseurs : loueur, émetteur de cartes carburant, sociétés d’autoroute, garages, assureur. L’application importe leurs relevés, rattache chaque ligne au bon véhicule et au bon conducteur, et calcule un coût mensuel et un coût au kilomètre.

Ces imports sont aussi un outil de contrôle : un plein pendant les congés du conducteur, une consommation anormale, un péage un dimanche sur un véhicule de service. Ces règles d’alerte se paramètrent simplement. L’automatisation de ces imports relève des [intégrations par API](/journal/connecter-ses-outils-api-webhooks) ou, à défaut, d’imports de fichiers planifiés, pour [supprimer les ressaisies](/journal/automatiser-les-ressaisies).

## Sinistres et contraventions : des dossiers suivis jusqu’au bout

Un sinistre est un petit projet : constat, déclaration à l’assureur, expertise, réparation, éventuel véhicule de remplacement, franchise. Une contravention aussi : réception, identification du conducteur, désignation, suivi. L’application suit ces dossiers avec des statuts, des pièces jointes et des relances, comme un [circuit de validation](/journal/workflow-validation-demandes).

## Données personnelles : ce qu’il faut cadrer

Une application de flotte manipule des données sur les salariés : numéros de permis, affectations, parfois localisation. Elle entre donc dans le champ du RGPD. Il faut définir la finalité de chaque donnée, limiter les accès aux personnes qui en ont besoin et fixer des durées de conservation. Si la géolocalisation est envisagée, elle doit répondre à une finalité précise et faire l’objet d’une information des salariés. Notre guide sur [le RGPD dans une application métier](/journal/rgpd-application-metier) détaille ces règles.

## Par où commencer

1. Constituer le référentiel des véhicules et des contrats en cours.
2. Reprendre les affectations actuelles, puis enregistrer chaque changement.
3. Paramétrer les échéances et les alertes.
4. Brancher les relevés des fournisseurs les plus volumineux, en commençant par le carburant.
5. Ouvrir l’application aux conducteurs pour les déclarations simples.

Votre parc est géré dans des tableurs et vous voulez fiabiliser les affectations ? Notre offre de [développement d’applications web](/services/applications-web) couvre ce type d’outil, et notre [diagnostic de projet](/estimation) vous donne un premier avis sur votre situation.
