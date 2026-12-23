---
title: "Industrie : application de maintenance (GMAO) sur mesure ou du marché ?"
seoTitle: "GMAO sur mesure ou du marché : comment choisir"
date: 2026-10-13
updated: 2026-10-13
category: "Secteurs"
service: "applications-web"
order: 99
excerpt: "Ordres de travail, préventif, pièces, vérifications réglementaires, mobilité : ce qu’une GMAO doit couvrir, et quand choisir une solution du marché ou du sur mesure."
tags: ["GMAO", "maintenance industrielle", "maintenance préventive", "vérifications périodiques", "application de maintenance"]
image:
  src: "/journal/industrie-maintenance-gmao.webp"
  alt: "Un opérateur travaille sur une machine dans un atelier industriel"
  credit: "Sam Moghadam"
  creditUrl: "https://unsplash.com/photos/bN_aaTKfwM0"
keyPoints:
  - "Une GMAO (gestion de maintenance assistée par ordinateur) est une application qui gère le parc d’équipements, les demandes et ordres de travail, les plans de maintenance préventive, les pièces détachées et l’historique des interventions."
  - "Pour une maintenance aux processus classiques, une GMAO du marché est généralement le bon choix ; le sur-mesure se justifie quand la maintenance est imbriquée avec la production, la qualité ou un service vendu aux clients."
  - "Une GMAO échoue rarement par manque de fonctions : elle échoue quand la saisie est trop lourde pour les techniciens, que l’arborescence des équipements est mal construite ou que les données reprises sont de mauvaise qualité."
  - "Les vérifications périodiques réglementaires (appareils de levage, engins, certaines machines) doivent être planifiées et leurs résultats consignés dans un registre de sécurité : la GMAO est l’endroit naturel pour les tenir."
  - "Une GMAO prend toute sa valeur lorsqu’elle est reliée au suivi de production, à l’ERP pour les achats de pièces et, le cas échéant, aux données des machines pour la maintenance conditionnelle."
faq:
  - q: "Quelle différence entre GMAO et ERP ?"
    a: "L’ERP gère les flux de l’entreprise : achats, stocks, ventes, comptabilité. La GMAO gère la vie technique des équipements : pannes, interventions, plans préventifs, historique, compétences des techniciens. Certains ERP proposent un module de maintenance, souvent suffisant pour des besoins simples ; dès que la maintenance est structurée, une GMAO dédiée ou une application sur mesure reliée à l’ERP est plus adaptée."
  - q: "Une PME industrielle a-t-elle besoin d’une GMAO ?"
    a: "Dès que l’on dépend de quelques équipements critiques et que l’historique des pannes vit dans la mémoire d’une ou deux personnes, oui. Une GMAO simple, même limitée aux demandes d’intervention, au préventif et à l’historique, réduit la dépendance aux personnes et prépare les décisions de renouvellement."
  - q: "Combien de temps faut-il pour mettre en place une GMAO ?"
    a: "L’outil lui-même se paramètre assez vite ; ce qui prend du temps, c’est l’inventaire des équipements, la construction de l’arborescence, la reprise des plans préventifs et de l’historique, puis la formation. Commencer par un atelier ou une ligne pilote permet de valider la méthode avant d’étendre."
  - q: "Peut-on connecter les machines à la GMAO ?"
    a: "Oui, à condition de disposer des données : compteurs d’heures ou de cycles, alarmes, mesures de vibration ou de température. Ces données déclenchent un préventif au bon moment (maintenance conditionnelle) plutôt qu’à date fixe. Le protocole et l’effort de connexion dépendent de l’âge et du type des automates."
  - q: "Qui doit utiliser la GMAO au quotidien ?"
    a: "Les techniciens de maintenance, pour leurs ordres de travail ; les opérateurs et chefs d’équipe, pour déclarer une anomalie ; le responsable maintenance, pour planifier et piloter ; les achats, pour les pièces. Une GMAO qui n’est alimentée que par le responsable maintenance reste un tableau de bord vide."
sources:
  - title: "NF EN 13306 : Maintenance, terminologie de la maintenance (janvier 2018)"
    publisher: "AFNOR"
    url: "https://www.boutique.afnor.org/fr-fr/norme/nf-en-13306/maintenance-terminologie-de-la-maintenance/fa185755/1713"
  - title: "Vérifications initiales et périodiques des machines"
    publisher: "INRS"
    url: "https://www.inrs.fr/risques/utilisation-machines/verifications-initiales-periodiques.html"
  - title: "Vérifications périodiques : un levier essentiel pour maintenir en état les équipements de travail (brochure ED 828)"
    publisher: "INRS"
    url: "https://www.inrs.fr/actualites/verifications-periodiques.html"
  - title: "ISO 55000:2024 Gestion d’actifs : vocabulaire, aperçu général et principes"
    publisher: "ISO"
    url: "https://www.iso.org/fr/standard/83053.html"
  - title: "OPC Unified Architecture"
    publisher: "OPC Foundation"
    url: "https://opcfoundation.org/about/opc-technologies/opc-ua/"
---

Une GMAO (gestion de maintenance assistée par ordinateur) est une application qui gère le parc d’équipements, les demandes et ordres de travail, les plans de maintenance préventive, les pièces détachées et l’historique des interventions. Pour une maintenance aux processus classiques, une GMAO du marché est en général le bon choix. Le sur-mesure se justifie quand la maintenance est imbriquée avec la production, la qualité ou un service vendu aux clients, ou quand les solutions du marché imposent une saisie que vos techniciens ne feront pas. Dans tous les cas, le succès dépend moins des fonctions que de la qualité des données et de la simplicité de saisie sur le terrain.

Ce guide aide les directeurs industriels, responsables maintenance et DSI de PME et d’ETI à poser le choix. Il complète nos repères pour le [secteur industriel](/secteurs/industrie).

## Que couvre une GMAO, concrètement ?

Le vocabulaire de la maintenance est normalisé : la norme [NF EN 13306](https://www.boutique.afnor.org/fr-fr/norme/nf-en-13306/maintenance-terminologie-de-la-maintenance/fa185755/1713) en fixe la terminologie. On y distingue notamment la maintenance **corrective**, réalisée après une défaillance, et la maintenance **préventive**, réalisée avant, qui peut être systématique (à intervalle fixe), conditionnelle (déclenchée par une mesure de l’état de l’équipement) ou prévisionnelle (déclenchée par une prévision de l’évolution de cet état).

Une GMAO organise ces différents types de maintenance autour de quelques fonctions de base :

- **L’arborescence des équipements** : site, atelier, ligne, machine, sous-ensemble, avec leurs caractéristiques, documents et criticité ;
- **Les demandes d’intervention**, émises par les opérateurs ou les chefs d’équipe, avec photo et localisation de l’équipement ;
- **Les ordres de travail**, affectés, planifiés, exécutés et clôturés avec temps passé, pièces consommées et cause de la panne ;
- **Les plans préventifs**, déclenchés par date, compteur ou mesure ;
- **Le magasin de pièces détachées** : stock, seuils, pièces critiques, lien avec les achats ;
- **L’historique et les indicateurs** par équipement ;
- **Les prestataires et contrats** de maintenance externe ;
- **Les vérifications réglementaires**, souvent oubliées dans les cahiers des charges.

## Les vérifications réglementaires, un sujet à part entière

Les obligations de vérification des équipements de travail sont une bonne raison de structurer sa maintenance. L’[INRS](https://www.inrs.fr/risques/utilisation-machines/verifications-initiales-periodiques.html) distingue les vérifications de mise ou de remise en service, les vérifications périodiques, destinées à repérer les défectuosités susceptibles de créer une situation dangereuse, et les vérifications d’usage réalisées par le personnel de production ou de maintenance. Certaines catégories d’équipements, comme les appareils de levage, les engins de chantier, les échafaudages ou certaines machines à risques spécifiques, sont soumises à des vérifications générales périodiques obligatoires.

Le résultat de ces vérifications est consigné dans un registre de sécurité, qui sert aussi à suivre les anomalies relevées et les travaux réalisés pour y remédier. Pour les autres machines, c’est à l’employeur de définir une organisation qui réponde au même objectif. L’INRS a publié une [nouvelle version de sa brochure ED 828](https://www.inrs.fr/actualites/verifications-periodiques.html) qui recense les principales vérifications périodiques, leur périodicité et les personnes habilitées à les réaliser.

Une GMAO bien conçue planifie ces vérifications comme des préventifs, rattache les rapports des organismes de contrôle à chaque équipement, suit la levée de chaque observation et produit le registre à la demande. C’est un gain de temps considérable au moment d’un contrôle, et une sécurité réelle pour les équipes.

## Pourquoi tant de GMAO restent-elles sous-utilisées ?

Beaucoup d’industriels ont déjà une GMAO… que seuls le responsable maintenance et un technicien utilisent vraiment. Les causes se ressemblent d’un site à l’autre :

1. **La saisie est trop lourde.** Un technicien qui doit remplir quinze champs sur un poste fixe au bureau, après son intervention, saisira le minimum, le soir ou jamais.
2. **L’arborescence est mal construite.** Trop détaillée, personne ne trouve l’équipement ; trop grossière, l’historique ne sert à rien.
3. **Les données reprises sont de mauvaise qualité** : doublons d’équipements, codes de panne inutilisables, plans préventifs obsolètes.
4. **Les opérateurs ne déclarent pas** les anomalies dans l’outil, parce que c’est plus simple d’appeler le technicien.
5. **La GMAO est isolée** : ni la production, ni les achats, ni la qualité n’y sont reliés.

Les points 2 et 3 relèvent de la méthode et se traitent dans n’importe quel projet, du marché ou sur mesure : notre [checklist de migration de données](/journal/migration-de-donnees-checklist) s’applique directement. Les points 1, 4 et 5, en revanche, dépendent beaucoup de l’outil choisi et de sa souplesse.

![Deux techniciens réparent un moteur électrique dans un atelier, photo en noir et blanc](/journal/industrie-maintenance-gmao-2.webp "La GMAO doit suivre le technicien au pied de la machine, pas l’attendre au bureau. Photo : Tania Melnyczuk / Unsplash")

## GMAO du marché, module d’ERP ou application sur mesure ?

La grille suivante résume les situations rencontrées le plus souvent. Elle prolonge notre méthode générale pour [construire, acheter ou assembler une application](/journal/construire-acheter-ou-assembler-application).

| Situation | Option la plus adaptée | Point de vigilance |
| --- | --- | --- |
| Maintenance simple, peu d’équipements, ERP déjà en place | Module maintenance de l’ERP | Vérifier l’usage sur mobile et la facilité de déclaration par les opérateurs |
| Service maintenance structuré, processus classiques | GMAO du marché | Choisir sur la qualité de l’application mobile et des API, pas sur la longueur de la liste de fonctions |
| Maintenance imbriquée avec la production et la qualité (arrêts, non-conformités, validations) | Application sur mesure, ou GMAO du marché complétée par des modules sur mesure | Définir clairement quel outil est la référence pour chaque donnée |
| Maintenance vendue comme un service (équipements installés chez vos clients) | Application sur mesure avec portail client | Contrats, niveaux de service, rapports clients et facturation à intégrer |
| Exigences de traçabilité fortes (pharmacie, agroalimentaire, aéronautique) | GMAO spécialisée du secteur, ou sur mesure si les règles sont très spécifiques | Signatures, audit trail, gestion des versions de procédures |

Le cas du constructeur ou de l’installateur qui assure la maintenance chez ses clients mérite une mention : il ne s’agit plus d’une GMAO interne, mais d’un outil de service, plus proche d’une [application de gestion des interventions terrain](/journal/application-gestion-interventions-terrain), avec planning, rapports signés et facturation.

## Quels indicateurs suivre ?

Une GMAO permet de calculer des indicateurs utiles, à condition que les données soient saisies avec rigueur. Les plus courants :

| Indicateur | Ce qu’il mesure | Donnée nécessaire |
| --- | --- | --- |
| MTBF (temps moyen entre défaillances) | La fiabilité d’un équipement | Dates de défaillance fiables, temps de fonctionnement |
| MTTR (temps moyen de réparation) | La rapidité de remise en état | Heures de début et de fin d’intervention réelles |
| Part du préventif dans le total des interventions | La maturité de l’organisation | Typologie correcte des ordres de travail |
| Taux de réalisation du préventif planifié | Le respect du plan | Ordres préventifs clôturés à temps |
| Retard des travaux en attente | La charge de l’équipe | Demandes ouvertes, estimations |

Ces indicateurs rejoignent ceux de la production, au premier rang desquels le TRS. Notre article sur le [suivi de production à l’atelier](/journal/industrie-suivi-de-production) explique comment capter les arrêts machine : ce sont souvent eux qui doivent déclencher les demandes d’intervention.

## Connecter la GMAO au reste du système d’information

La valeur d’une GMAO se multiplie lorsqu’elle est reliée aux autres outils :

- **Le suivi de production** : un arrêt déclaré à l’atelier crée automatiquement une demande d’intervention, et la remise en service est visible côté production ;
- **L’ERP** : achats de pièces détachées, valorisation du stock, immobilisations et coûts de maintenance par équipement ;
- **Les machines** : compteurs, alarmes et mesures remontés via des protocoles comme [OPC UA](https://opcfoundation.org/about/opc-technologies/opc-ua/) pour déclencher une maintenance conditionnelle plutôt que systématique ;
- **La qualité** : une dérive détectée sur un produit renvoie à l’historique de l’équipement concerné.

À plus long terme, la maintenance s’inscrit dans une démarche de gestion d’actifs, dont la norme [ISO 55000](https://www.iso.org/fr/standard/83053.html) donne le vocabulaire et les principes : décider de réparer, rénover ou remplacer un équipement sur la base de son historique réel, de ses coûts et de sa criticité. Une GMAO bien alimentée pendant quelques années rend ces arbitrages objectifs.

## Comment démarrer ?

1. **Inventorier** les équipements et définir l’arborescence avec les techniciens, pas seulement au bureau.
2. **Classer la criticité** de chaque équipement : c’est elle qui fixe l’effort de préventif.
3. **Recenser les vérifications réglementaires** applicables et leurs échéances.
4. **Choisir un périmètre pilote** (un atelier, une ligne) et y valider la saisie mobile.
5. **Décider de l’outil** à partir de ce pilote : les besoins réels apparaissent dès les premières semaines.

Si votre maintenance est étroitement liée à votre production ou à votre offre de services, une [application métier sur mesure](/services/applications-web) peut être la bonne réponse, ou le bon complément d’une GMAO existante. Décrivez votre contexte dans notre [diagnostic de projet](/estimation) : il prend deux minutes, et nous revenons vers vous avec une première analyse.
