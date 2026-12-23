---
title: "Santé et médico-social : applications métier et hébergement HDS"
seoTitle: "Santé, médico-social : applications et HDS"
date: 2026-10-13
updated: 2026-10-13
category: "Secteurs"
service: "intranet-extranet"
order: 93
excerpt: "Établissements de santé et ESSMS : quand une application doit être hébergée HDS, ce que change le référentiel 2024, et quels outils construire autour du DUI."
tags: ["hébergement HDS", "médico-social", "ESSMS", "données de santé", "dossier usager informatisé"]
image:
  src: "/journal/sante-medico-social-outils-numeriques.webp"
  alt: "Couloir d’un établissement de soins avec des sièges d’attente et des portes de consultation numérotées"
  credit: "Tasha Kostyuk"
  creditUrl: "https://unsplash.com/photos/Pk-KuizxQv8"
keyPoints:
  - "Toute application qui héberge des données de santé à caractère personnel, collectées lors d’activités de soins ou de suivi social et médico-social, pour le compte d’un établissement ou d’un professionnel, doit l’être chez un hébergeur certifié HDS (article L. 1111-8 du Code de la santé publique)."
  - "Le référentiel HDS révisé, publié au Journal officiel le 16 mai 2024, impose un hébergement physique exclusivement dans l’Espace économique européen et la publication d’une cartographie des transferts de données hors EEE."
  - "Le référentiel de la CNIL pour le secteur social et médico-social recommande de ne pas conserver en base active les données d’accompagnement au-delà de deux ans après le dernier contact, et impose une analyse d’impact préalable."
  - "Le dossier usager informatisé se choisit parmi les solutions référencées Ségur ; le sur-mesure prend sa valeur autour de lui : coordination, planning, portail des familles, qualité, transport, astreintes."
  - "Une application de santé bien conçue combine habilitations par fonction, journalisation des accès, données minimisées et interopérabilité avec les outils nationaux plutôt que des ressaisies."
faq:
  - q: "Une application RH ou de planning d’un EHPAD doit-elle être hébergée HDS ?"
    a: "Pas forcément. L’obligation porte sur les données de santé à caractère personnel collectées lors d’activités de prévention, de diagnostic, de soins ou de suivi social et médico-social. Un planning du personnel sans information de santé sur les résidents n’est pas concerné. Dès qu’une donnée de santé d’un usager y apparaît (régime alimentaire médical, traitement, pathologie), il faut raisonner HDS."
  - q: "Héberger chez un fournisseur cloud certifié HDS suffit-il ?"
    a: "Non. La certification couvre les activités que ce fournisseur assure (infrastructure, plateforme, sauvegarde selon les cas). Si un prestataire administre et exploite l’application qui contient les données de santé, cette activité relève aussi du périmètre HDS. Il faut vérifier, activité par activité, qui est certifié pour quoi."
  - q: "Peut-on développer un dossier usager informatisé sur mesure ?"
    a: "C’est possible techniquement, mais rarement pertinent : le financement du programme ESMS numérique repose sur des solutions référencées Ségur, qui garantissent sécurité et interopérabilité avec les services nationaux. Le sur-mesure est plus utile pour relier le DUI au reste de l’établissement et couvrir ce qu’il ne fait pas."
  - q: "Faut-il une analyse d’impact (AIPD) pour une application médico-sociale ?"
    a: "Oui pour les traitements d’accompagnement social et médico-social : le référentiel de la CNIL indique qu’ils figurent parmi les opérations pour lesquelles une AIPD est requise, et doivent donc systématiquement en faire l’objet avant la mise en œuvre."
  - q: "Les familles peuvent-elles accéder à une application de l’établissement ?"
    a: "Oui, à condition de définir précisément ce qu’elles voient. Un portail des familles peut afficher les animations, les menus, les rendez-vous ou les documents administratifs ; les informations de santé ne doivent être partagées qu’avec les personnes autorisées et dans le respect du secret professionnel et des choix de l’usager."
sources:
  - title: "HDS : certification Hébergeur de Données de Santé"
    publisher: "Agence du Numérique en Santé (ANS)"
    url: "https://esante.gouv.fr/produits-et-services/hds-certification-hebergeur-de-donnees-de-sante"
  - title: "Quel est le champ d’application de la législation relative à l’hébergement de données de santé ?"
    publisher: "Agence du Numérique en Santé (ANS)"
    url: "https://esante.gouv.fr/faq/quel-est-le-champ-dapplication-de-la-legislation-relative-lhebergement-de-donnees-de-sante-caractere-personnel"
  - title: "Nouveau référentiel de certification des hébergeurs de données de santé (HDS)"
    publisher: "CMS Francis Lefebvre Avocats"
    url: "https://cms.law/en/fra/news-information/nouveau-referentiel-de-certification-des-hebergeurs-de-donnees-de-sante-hds"
  - title: "Référentiel relatif aux traitements de données personnelles pour l’accueil, l’hébergement et l’accompagnement social et médico-social"
    publisher: "CNIL"
    url: "https://www.cnil.fr/sites/cnil/files/atoms/files/referentiel_secteur_social.pdf"
  - title: "Programme ESMS numérique"
    publisher: "CNSA"
    url: "https://www.cnsa.fr/informations-thematiques/systeme-dinformation-et-numerique/programme-esms-numerique"
---

Une application utilisée par un établissement de santé ou médico-social doit être hébergée chez un hébergeur certifié HDS dès qu’elle stocke des données de santé à caractère personnel collectées lors d’activités de soins ou de suivi social et médico-social, pour le compte de l’établissement ou des professionnels. Depuis le référentiel révisé de 2024, cet hébergement doit se faire physiquement dans l’Espace économique européen. Au-delà de l’hébergement, la CNIL attend des habilitations documentées, une traçabilité des accès, des durées de conservation définies et une analyse d’impact. Le bon projet ne remplace pas le dossier usager : il construit autour de lui les outils qui manquent.

Cet article s’adresse aux directions d’établissements sanitaires, d’EHPAD, de structures du handicap et de services à domicile, ainsi qu’aux associations gestionnaires qui envisagent une application métier.

## Quand une application relève-t-elle de l’hébergement HDS ?

L’article L. 1111-8 du Code de la santé publique encadre l’hébergement des données de santé. D’après la FAQ de l’[Agence du Numérique en Santé](https://esante.gouv.fr/faq/quel-est-le-champ-dapplication-de-la-legislation-relative-lhebergement-de-donnees-de-sante-caractere-personnel), l’obligation vise toute personne, publique ou privée, qui héberge des données de santé à caractère personnel recueillies lors d’activités de prévention, de diagnostic, de soins ou de suivi social et médico-social, pour le compte de la personne concernée ou des professionnels et organismes qui les ont produites. Ces conditions sont cumulatives.

En pratique, trois questions suffisent pour qualifier un projet :

1. **L’application contient-elle des données de santé** d’une personne identifiable (pathologie, traitement, autonomie, régime médical, compte rendu) ?
2. **Ces données sont-elles issues** d’une activité de soins, de prévention ou d’accompagnement social et médico-social ?
3. **Un tiers les héberge-t-il** pour le compte de l’établissement ou du professionnel (cloud, prestataire, éditeur) ?

Trois « oui » : l’hébergeur doit être certifié. Un planning de personnel, un outil de gestion des achats ou un intranet sans données d’usagers n’entrent pas dans ce périmètre. Un module d’animation qui mentionne les régimes alimentaires médicaux des résidents, lui, y entre.

### Les six activités du périmètre HDS

La certification ne porte pas sur « le cloud » en général mais sur des activités précises, listées à l’article R. 1111-9 du même code et rappelées par [CMS Francis Lefebvre](https://cms.law/en/fra/news-information/nouveau-referentiel-de-certification-des-hebergeurs-de-donnees-de-sante-hds) :

| Activité | Exemple de prestataire concerné |
| --- | --- |
| 1. Mise à disposition des sites physiques | Exploitant du centre de données |
| 2. Mise à disposition de l’infrastructure matérielle | Fournisseur de serveurs dédiés |
| 3. Mise à disposition de l’infrastructure virtuelle | Fournisseur de machines virtuelles |
| 4. Mise à disposition de la plateforme d’hébergement d’applications | Fournisseur de plateforme managée, bases de données managées |
| 5. Administration et exploitation du système d’information | Prestataire qui exploite l’application et ses données |
| 6. Sauvegarde des données de santé | Prestataire de sauvegarde externalisée |

Ce tableau évite un malentendu fréquent : choisir un fournisseur cloud certifié HDS ne suffit pas si un autre prestataire administre l’application qui contient les données. Chaque maillon doit être couvert, par sa propre certification ou par celle d’un partenaire qui assure l’activité.

## Ce que change le référentiel HDS de 2024

Le référentiel de certification a été révisé par un arrêté du 26 avril 2024, publié au Journal officiel le 16 mai 2024. Les hébergeurs déjà certifiés avaient 24 mois pour s’y conformer, soit jusqu’au 16 mai 2026 ; les nouveaux candidats sont évalués selon ce référentiel depuis le 16 novembre 2024, selon [CMS Francis Lefebvre](https://cms.law/en/fra/news-information/nouveau-referentiel-de-certification-des-hebergeurs-de-donnees-de-sante-hds).

Les principaux changements concernent la souveraineté :

- **Hébergement physique dans l’EEE.** Les données de santé doivent être hébergées exclusivement dans l’Espace économique européen.
- **Transparence sur les accès extra-européens.** Si un accès depuis un pays tiers est possible, ou si l’hébergeur est soumis à une législation extra-européenne, il doit en informer son client dans le contrat, avec les risques et les mesures prises.
- **Cartographie publique des transferts.** L’hébergeur publie la cartographie des transferts de données vers des pays hors EEE.

Pour un établissement, la conséquence est simple : avant de signer, demandez le certificat en vigueur, son périmètre d’activités, et lisez la cartographie des transferts. La liste des hébergeurs certifiés est publiée par l’[ANS](https://esante.gouv.fr/produits-et-services/hds-certification-hebergeur-de-donnees-de-sante). Notre article sur [l’hébergement des applications métier](/journal/hebergement-application-cloud-souverain) compare HDS, SecNumCloud et cloud public.

![Une soignante pousse une couveuse dans un couloir d’hôpital](/journal/sante-medico-social-outils-numeriques-2.webp "Une application de santé doit suivre le soin, pas l’inverse. Photo : Hush Naidoo Jade Photography / Unsplash")

## Les exigences de la CNIL pour le secteur social et médico-social

La CNIL a adopté en 2021 un référentiel dédié aux traitements de données pour l’accueil, l’hébergement et l’accompagnement des personnes âgées, des personnes en situation de handicap et des personnes en difficulté. Il n’est pas obligatoire au sens strict, mais s’en écarter suppose de justifier ses choix. Plusieurs de ses exigences se traduisent directement en fonctions d’application, d’après le [référentiel publié par la CNIL](https://www.cnil.fr/sites/cnil/files/atoms/files/referentiel_secteur_social.pdf) :

- **Accès limité aux personnes habilitées**, dans la stricte limite de leurs attributions. Les habilitations doivent être documentées et revues chaque année.
- **Traçabilité des accès.** Le référentiel prévoit un système de journalisation, l’information des utilisateurs sur son existence et la protection des journaux.
- **Durées de conservation.** Il recommande de ne pas conserver les données d’accompagnement en base active au-delà de deux ans après le dernier contact de la personne, sauf texte contraire, avec un archivage intermédiaire justifié.
- **Analyse d’impact obligatoire.** Les traitements d’accompagnement social et médico-social doivent systématiquement faire l’objet d’une AIPD préalable.
- **Hébergeur certifié.** Le référentiel rappelle l’obligation HDS quand un prestataire héberge des données de santé pour le compte de l’organisme.

Côté conception, ces exigences deviennent des choix concrets : des profils par fonction (soignant, éducateur, cadre, administratif, famille), un journal consultable de qui a lu quoi, des purges automatiques, un registre des traitements tenu à jour. Nos articles sur la [gestion des droits d’accès](/journal/gestion-des-droits-roles) et la [journalisation](/journal/journalisation-tracabilite) détaillent la mise en œuvre.

## Le dossier usager, et tout ce qui l’entoure

Le programme ESMS numérique, piloté par la [CNSA](https://www.cnsa.fr/informations-thematiques/systeme-dinformation-et-numerique/programme-esms-numerique), vise à généraliser un dossier usager informatisé (DUI) interopérable ; son objectif à fin 2025 était d’avoir embarqué environ 34 000 établissements et services. Le financement est conditionné au choix d’une solution référencée Ségur, qui garantit le respect de règles de sécurité et d’interopérabilité, notamment avec le dossier médical partagé et la messagerie sécurisée de santé.

Notre conseil est donc clair : **ne développez pas votre propre DUI**. Choisissez une solution référencée, et réservez le sur-mesure à ce que le DUI ne couvre pas, ou couvre mal pour votre organisation.

| Besoin | Approche recommandée |
| --- | --- |
| Dossier de l’usager, projet personnalisé, transmissions de soins | Solution DUI référencée Ségur |
| Coordination entre plusieurs établissements d’une même association | Application sur mesure reliée aux DUI |
| Planning des intervenants à domicile, tournées, temps de trajet | Application sur mesure ou outil spécialisé |
| Portail des familles (animations, menus, documents, rendez-vous) | Extranet sur mesure, données de santé exclues ou très encadrées |
| Qualité : événements indésirables, plaintes, plans d’action | Application qualité sur mesure ou outil du marché selon la complexité |
| Transport des usagers, astreintes, remplacements | Application sur mesure |
| Tableaux de bord de direction multi-établissements | Entrepôt de données et tableau de bord intégré |

## Comment concevoir une application qui sert les équipes de terrain

Les équipes soignantes et éducatives n’ont pas de temps à perdre devant un écran. Une application qui ajoute de la saisie sans retirer de papier sera contournée. Quelques principes, tirés de nos projets d’[intranet et d’extranet](/services/intranet-extranet) :

1. **Observer avant de concevoir.** Passer une journée avec une équipe de nuit, un cadre de santé, une auxiliaire de vie à domicile révèle plus de besoins qu’un cahier des charges.
2. **Saisir une seule fois.** Ce qui est déjà dans le DUI ou l’outil RH doit être lu, pas ressaisi. L’interopérabilité passe par des API ou des échanges standardisés.
3. **Penser mobile et mode dégradé.** Au domicile, en chambre, en sous-sol, le réseau manque. L’application doit permettre de saisir hors connexion et de synchroniser ensuite : voir notre comparatif [application mobile ou PWA](/journal/application-mobile-ou-pwa).
4. **Afficher le minimum utile.** Une aide-soignante n’a pas besoin de l’historique médical complet pour préparer un repas adapté.
5. **Tracer sans surveiller.** La journalisation des accès protège les usagers et les professionnels ; elle se présente comme telle aux équipes.
6. **Prévoir la réversibilité.** Les données de l’établissement doivent pouvoir être récupérées dans un format exploitable en fin de contrat.

## Par où commencer ?

Commencez par une cartographie courte : quelles données de santé circulent, dans quels outils, qui y accède, où elles sont hébergées. Cette cartographie sert à la fois votre AIPD, le choix de l’hébergeur et la priorisation des projets. Le plus souvent, le premier chantier n’est pas un nouvel outil mais la suppression d’un tableur partagé qui contient des données de santé sans habilitations ni traçabilité.

Notre page [santé et médico-social](/secteurs/sante-medico-social) présente les outils que nous construisons pour ce secteur. Pour un premier avis sur votre projet, et sur le niveau d’hébergement qu’il impose, utilisez notre [diagnostic de projet](/estimation) : deux minutes suffisent pour décrire votre besoin.
