---
title: "Back-office sur mesure : centraliser commandes, clients et opérations"
seoTitle: "Back-office sur mesure : le guide PME et ETI"
date: 2026-10-13
updated: 2026-10-13
category: "Outils métier"
service: "erp"
order: 56
excerpt: "Commandes éparpillées, ressaisies, tableurs partagés : ce qu’un back-office sur mesure doit centraliser, comment le connecter à vos outils et quand il se justifie."
tags: ["back-office sur mesure", "gestion des commandes", "centralisation", "ERP", "outil de gestion"]
image:
  src: "/journal/back-office-sur-mesure.webp"
  alt: "Rayonnages d’entrepôt chargés de palettes et de cartons filmés, vus en contre-plongée"
  credit: "CHUTTERSNAP"
  creditUrl: "https://unsplash.com/photos/BNBA1h-NgdY"
keyPoints:
  - "Un back-office est l’application interne où les équipes traitent ce que les clients ne voient pas : commandes, clients, stocks, facturation, litiges, suivi des opérations."
  - "Un back-office sur mesure se justifie quand le cœur de l’activité repose sur des règles propres à l’entreprise que les solutions du marché obligent à contourner avec des tableurs et des ressaisies."
  - "Il ne remplace pas tout : il centralise les opérations et se connecte à la boutique en ligne, à la comptabilité, au CRM et aux transporteurs, chacun restant maître de ses données."
  - "Les écrans clés sont des listes filtrables et actionnables : retrouver, comparer, consulter et agir sur des dossiers sont les quatre tâches qu’un tableau de données doit servir."
  - "La meilleure trajectoire est progressive : un premier module sur le flux le plus douloureux, mis en service en quelques mois, puis les suivants, sans arrêt de l’activité."
faq:
  - q: "Quelle différence entre un back-office et un ERP ?"
    a: "Un ERP est une solution intégrée qui couvre l’ensemble des fonctions de gestion (achats, ventes, stocks, comptabilité, production). Un back-office désigne plus largement l’outil interne qui traite les opérations derrière une activité commerciale. Un back-office sur mesure peut jouer le rôle d’un ERP centré sur votre métier, ou compléter un ERP existant sur les processus qu’il couvre mal."
  - q: "Un back-office sur mesure peut-il se connecter à Shopify ou à une autre boutique en ligne ?"
    a: "Oui. Les plateformes e-commerce récentes proposent des API et des webhooks qui permettent de récupérer les commandes en temps réel, de mettre à jour les stocks et les statuts d’expédition. Le back-office devient alors le lieu où les commandes de tous les canaux sont traitées de la même façon."
  - q: "Combien de temps faut-il pour mettre en service un back-office sur mesure ?"
    a: "Tout dépend du périmètre, mais l’approche par modules permet de mettre en service un premier flux complet (par exemple la prise et le suivi des commandes) en quelques mois, puis d’étendre. Un projet qui prévoit de tout livrer d’un bloc après une longue période de développement est un signal d’alerte."
  - q: "Que deviennent nos données si nous changeons de prestataire ?"
    a: "Avec un développement sur mesure bien contractualisé, l’entreprise possède le code source, la base de données et la documentation. Elle peut confier la maintenance à une autre équipe. C’est un point à vérifier dans le contrat avant de signer, au même titre que l’hébergement et les accès."
  - q: "Faut-il reprendre l’historique des commandes dans le nouveau back-office ?"
    a: "Pas forcément en totalité. On reprend généralement les clients, les articles, les commandes en cours et un historique utile au service client et aux statistiques. Les archives plus anciennes peuvent rester consultables dans l’ancien outil ou dans un export, en respectant les durées de conservation applicables."
sources:
  - title: "Facturation électronique entre entreprises : calendrier et nouvelles mentions"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31808"
  - title: "Les durées de conservation des données"
    publisher: "CNIL"
    url: "https://cnil.fr/fr/les-durees-de-conservation-des-donnees"
  - title: "Data Tables: Four Major User Tasks"
    publisher: "Nielsen Norman Group"
    url: "https://www.nngroup.com/articles/data-tables/"
  - title: "Strangler Fig Application"
    publisher: "martinfowler.com"
    url: "https://martinfowler.com/bliki/StranglerFigApplication.html"
  - title: "Bounded Context"
    publisher: "martinfowler.com"
    url: "https://martinfowler.com/bliki/BoundedContext.html"
---

Un back-office sur mesure est l’application interne, conçue pour votre entreprise, où vos équipes traitent tout ce que le client ne voit pas : commandes, fiches clients, stocks, préparation, facturation, retours et litiges. Il se justifie quand le cœur de votre activité repose sur des règles propres (tarifs négociés, circuits de validation, offres composées, multi-canal) que les solutions du marché obligent à contourner avec des tableurs et des ressaisies. Bien conçu, il **centralise les opérations dans un seul outil** et se connecte à ceux qui restent en place : boutique en ligne, comptabilité, CRM, transporteurs.

Ce guide aide les dirigeants de PME et d’ETI à reconnaître le besoin, à définir le périmètre et à éviter les erreurs classiques.

## À quoi reconnaît-on qu’il manque un back-office ?

Le besoin apparaît rarement d’un coup. Il s’installe à mesure que l’entreprise grandit et que les outils se juxtaposent. Les symptômes sont toujours à peu près les mêmes :

- les commandes arrivent par plusieurs canaux (boutique en ligne, e-mail, téléphone, commerciaux, plateformes) et sont ressaisies dans un outil central, ou pas du tout ;
- un tableur partagé sert de référence pour le suivi des commandes, avec des colonnes ajoutées au fil des années et des versions concurrentes ;
- pour répondre à un client qui demande « où en est ma commande ? », il faut consulter trois écrans et un collègue ;
- les règles de gestion (remises, priorités, validations) sont dans la tête de quelques personnes ;
- les chiffres du mois demandent plusieurs jours de consolidation manuelle.

Chacun de ces symptômes coûte du temps et des erreurs. Ensemble, ils plafonnent la croissance : on ne peut pas doubler le volume de commandes sans doubler l’équipe qui les traite. Notre article sur le passage [d’Excel à une application](/journal/remplacer-excel-par-une-application) détaille ce point de bascule.

## Ce qu’un back-office doit centraliser

Le périmètre dépend de chaque activité, mais on retrouve presque toujours les mêmes grands domaines. L’erreur serait de vouloir tout couvrir dès le départ ; l’utile est de savoir où l’on va.

| Domaine | Ce que le back-office gère | Exemples de règles propres à l’entreprise |
| --- | --- | --- |
| Commandes | Réception multi-canal, statuts, modifications, annulations, priorités | Validation au-delà d’un seuil, commandes fractionnées, livraisons programmées |
| Clients | Fiche unique, contacts, conditions commerciales, historique, encours | Tarifs négociés par client ou par groupe, plafond d’encours |
| Catalogue et prix | Articles, déclinaisons, prix, disponibilités | Prix par canal, offres composées, tarifs dégressifs |
| Stocks et préparation | Disponibilités, réservations, préparation, expédition | Réservation à la commande, multi-entrepôts, préparation par vague |
| Facturation | Factures, avoirs, relances, export comptable | Facturation à l’expédition ou au mois, refacturation de frais |
| Service client | Réclamations, retours, litiges, échanges | Circuit de retour, gestes commerciaux plafonnés |
| Pilotage | Indicateurs opérationnels, alertes | Retards, ruptures, marges par canal |

Un point d’attention réglementaire : depuis la réforme de la facturation électronique, les factures doivent porter de nouvelles mentions, dont le SIREN du client, l’adresse de livraison si elle diffère et la nature de l’opération, comme le rappelle [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F31808). Un back-office qui centralise clients et commandes est le bon endroit pour fiabiliser ces données à la source. Nous détaillons le sujet dans notre guide sur la [facturation électronique](/journal/facturation-electronique-2026-pme-eti).

## Ce qu’il ne doit pas faire

Un back-office sur mesure n’a pas vocation à tout réinventer. La comptabilité générale, la paie ou l’envoi d’e-mails marketing sont très bien servis par des solutions du marché. Le bon découpage consiste à développer sur mesure ce qui fait votre différence et à connecter le reste.

La notion de « contexte délimité » (bounded context), issue de la conception pilotée par le domaine et présentée par [Martin Fowler](https://martinfowler.com/bliki/BoundedContext.html), aide à tracer ces frontières : chaque domaine a son propre modèle et son propre vocabulaire, et les échanges entre domaines sont explicites. Une « commande » pour le commerce n’est pas exactement une « commande » pour l’entrepôt ; les confondre dans un modèle unique produit un outil rigide et confus.

En pratique, un back-office type se connecte à :

- la **boutique en ligne**, par exemple [Shopify](/integrations/shopify), pour récupérer les commandes et renvoyer stocks et statuts ;
- la **comptabilité**, par exemple Pennylane, pour les écritures de ventes et les règlements ;
- le **CRM**, pour partager la fiche client et l’historique avec les commerciaux ;
- les **transporteurs**, pour les étiquettes et le suivi des colis ;
- la **plateforme agréée de facturation électronique**.

![Plateau de bureau en open space où plusieurs collaborateurs travaillent sur des écrans](/journal/back-office-sur-mesure-2.webp "Le back-office est l’outil de travail quotidien des équipes opérationnelles. Photo : Israel Andrade / Unsplash")

## Les écrans qui font gagner du temps

Un back-office est utilisé toute la journée par les mêmes personnes. Chaque clic économisé se multiplie par des milliers de répétitions. Le [Nielsen Norman Group](https://www.nngroup.com/articles/data-tables/) identifie quatre tâches qu’un tableau de données doit servir : retrouver les enregistrements qui correspondent à des critères, comparer des données, consulter ou modifier une ligne, et agir sur des enregistrements. Elles décrivent parfaitement le quotidien d’un back-office.

Les éléments qui font la différence :

1. **Des vues enregistrées par rôle** : « mes commandes à valider », « commandes en retard de plus de deux jours », « retours à traiter ».
2. **Des actions groupées** : valider, imprimer, relancer ou réaffecter vingt dossiers en une fois.
3. **Une fiche à 360 degrés** : commande, client, historique, échanges et documents sur un seul écran.
4. **Un historique de chaque action** : qui a modifié quoi, quand. Indispensable pour le service client comme pour les audits, et lié à une bonne gestion des droits d’accès.
5. **Des alertes plutôt que des recherches** : l’outil signale les anomalies (rupture, retard, encours dépassé) au lieu d’attendre qu’on les découvre.
6. **Des raccourcis clavier** pour les utilisateurs intensifs.

Les données personnelles des clients doivent par ailleurs respecter des durées de conservation définies. La [CNIL](https://cnil.fr/fr/les-durees-de-conservation-des-donnees) distingue la base active, l’archivage intermédiaire réservé à des personnes habilitées et la suppression : un back-office bien conçu prévoit ces étapes dès l’origine plutôt que d’accumuler des données indéfiniment.

## Sur mesure, ERP du marché ou combinaison des deux ?

La question mérite une réponse honnête, car le sur mesure n’est pas toujours le bon choix.

| Situation | Recommandation |
| --- | --- |
| Processus standards, peu de spécificités, volume modéré | Un ERP ou un outil de gestion du marché, paramétré |
| ERP en place satisfaisant sur la comptabilité et les stocks, mais processus commerciaux mal couverts | Un back-office sur mesure pour les opérations, connecté à l’ERP |
| Activité atypique (offres composées, location, abonnements, multi-canal complexe) | Un back-office sur mesure au cœur, solutions du marché autour |
| Outil interne vieillissant qui porte toute l’activité | Une refonte progressive, module par module |

Notre comparatif [Odoo ou ERP sur mesure](/comparatifs/odoo-ou-erp-sur-mesure) approfondit cet arbitrage, et notre article sur l'[ERP modulaire pour PME](/journal/erp-pme-approche-modulaire) détaille l’approche par briques.

## Comment mener le projet sans arrêter l’activité ?

Le risque principal d’un projet de back-office n’est pas technique : c’est le « grand soir », la bascule de toute l’activité vers un nouvel outil un lundi matin. La trajectoire recommandée est progressive.

1. **Cartographier les flux** : d’où viennent les commandes, qui les touche, quelles données circulent, où sont les ressaisies.
2. **Choisir le premier module** : le flux le plus douloureux ou le plus fréquent, souvent la prise et le suivi des commandes.
3. **Construire le référentiel** clients et articles, car tous les modules suivants en dépendront.
4. **Mettre en service avec un groupe pilote**, en parallèle de l’existant pendant quelques semaines.
5. **Étendre module par module** : facturation, retours, préparation, pilotage.
6. **Retirer l’ancien outil** quand plus rien n’en dépend.

C’est l’application du principe de la « [figue étrangleuse](https://martinfowler.com/bliki/StranglerFigApplication.html) » décrit par Martin Fowler : le nouveau système grandit autour de l’ancien et le remplace progressivement, plutôt que de tout réécrire d’un coup. Chaque étape apporte un gain visible, et le risque reste limité à un périmètre maîtrisé.

Exemple hypothétique : un grossiste en fournitures qui reçoit ses commandes par sa boutique en ligne, par e-mail et par ses commerciaux commence par un module unique de saisie et de suivi des commandes, alimenté automatiquement par la boutique. Les commandes par e-mail sont saisies dans ce même écran. En quelques mois, le tableur de suivi disparaît. La facturation et les retours suivent dans les phases suivantes. Ce type de trajectoire est fréquent dans la [distribution et le négoce](/secteurs/distribution-negoce).

## En résumé

Un back-office sur mesure n’est pas un luxe réservé aux grandes entreprises. C’est l’outil qui permet à une PME ou une ETI de traiter plus de volume sans multiplier les ressaisies, en appliquant ses propres règles plutôt que celles d’un outil générique. La clé est de commencer petit, sur le flux qui compte, et de connecter plutôt que de tout remplacer.

Vous voulez savoir si votre activité justifie un back-office sur mesure, et par quel module commencer ? Découvrez notre offre [ERP et back-office](/services/erp), ou décrivez votre situation dans notre [diagnostic de projet en ligne](/estimation) : il prend deux minutes et nous revenons vers vous avec une première analyse.
