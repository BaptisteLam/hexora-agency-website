---
title: "Facturation électronique 2026-2027 : ce que les PME et ETI doivent préparer"
seoTitle: "Facturation électronique 2026 : guide PME et ETI"
date: 2026-10-12
updated: 2026-10-12
category: "Intégrations & données"
service: "integrations-api"
order: 1
excerpt: "Réception dès septembre 2026, émission en 2026 ou 2027 selon votre taille : calendrier, plateforme agréée, données à fiabiliser et intégration à vos outils."
tags: ["facturation électronique", "plateforme agréée", "e-reporting", "Factur-X", "intégration ERP"]
image:
  src: "/journal/facturation-electronique-2026-pme-eti.webp"
  alt: "Pile de factures papier et de bordereaux empilés sur un bureau"
  credit: "Camilo Rueda Lopez"
  creditUrl: "https://unsplash.com/photos/3CLPBgNuX40"
keyPoints:
  - "Depuis le 1er septembre 2026, toutes les entreprises assujetties à la TVA en France doivent être capables de recevoir des factures électroniques."
  - "L’émission de factures électroniques et l’e-reporting s’imposent aux grandes entreprises et aux ETI depuis le 1er septembre 2026, et aux PME, TPE et micro-entreprises à partir du 1er septembre 2027."
  - "Les factures transitent par une plateforme agréée (PA) par l’administration, choisie par l’entreprise ; un PDF envoyé par e-mail n’est pas une facture électronique au sens de la réforme."
  - "Quatre nouvelles mentions deviennent obligatoires, dont le SIREN du client et la nature de l’opération (biens, services ou les deux)."
  - "Le vrai chantier est rarement la plateforme : c’est la qualité des données clients et la connexion entre la PA et les outils qui produisent les factures (ERP, back-office, CRM)."
faq:
  - q: "Une facture PDF envoyée par e-mail est-elle encore valable ?"
    a: "Entre entreprises assujetties à la TVA en France, non, dès que l’obligation d’émission s’applique à l’émetteur : la facture doit être émise dans un format structuré et transiter par une plateforme agréée. Le PDF seul reste possible pendant la période où l’émetteur n’est pas encore soumis à l’obligation, ou pour des opérations hors champ (particuliers, clients étrangers), qui relèvent alors de l’e-reporting."
  - q: "Quelle différence entre e-invoicing et e-reporting ?"
    a: "L’e-invoicing concerne les factures entre entreprises assujetties à la TVA en France : la facture elle-même circule sous forme électronique via une plateforme agréée. L’e-reporting concerne les opérations qui ne donnent pas lieu à une facture électronique (ventes aux particuliers, opérations internationales) : l’entreprise transmet à l’administration des données de transaction, comme le montant et la TVA."
  - q: "Mon ERP ou mon outil de facturation doit-il être remplacé ?"
    a: "Pas forcément. Beaucoup d’outils existants peuvent continuer à produire les factures, à condition d’être connectés à une plateforme agréée, directement ou via un connecteur. Il faut vérifier qu’ils savent produire les données exigées, notamment les nouvelles mentions, et récupérer les statuts de traitement des factures."
  - q: "Que risque une entreprise qui n’émet pas ses factures sous forme électronique ?"
    a: "Le Code général des impôts prévoit une amende de 50 € par facture non émise selon les règles, plafonnée à 15 000 € par année civile, et une amende de 500 € par transmission d’e-reporting manquante, avec le même plafond. Au-delà de l’amende, une facture non conforme peut retarder son paiement par le client."
  - q: "Combien de temps faut-il pour connecter ses outils à une plateforme agréée ?"
    a: "Cela dépend du nombre d’outils qui émettent ou reçoivent des factures, de la qualité des données clients et des capacités d’échange de chaque outil (API, exports). Une phase de diagnostic courte permet de cartographier les flux et d’estimer le travail avant de choisir la plateforme."
sources:
  - title: "Facturation électronique entre entreprises : calendrier et nouvelles mentions"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31808"
  - title: "Comment se mettre en conformité avec l’obligation de facturation électronique ?"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F39785"
  - title: "Je passe à la facturation électronique (guide, calendrier et liste des plateformes agréées)"
    publisher: "impots.gouv.fr"
    url: "https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique"
  - title: "Factur-X : le format de facture mixte franco-allemand"
    publisher: "FNFE-MPE"
    url: "https://fnfe-mpe.org/factur-x/"
  - title: "Sanctions en cas de non-conformité à l’obligation de facturation électronique"
    publisher: "Fiducial"
    url: "https://www.fiducial.fr/facturation-electronique/faq/sanctions-non-conformite-obligation-facturation-electronique"
---

La réforme de la facturation électronique est entrée en vigueur le 1er septembre 2026. Depuis cette date, toutes les entreprises assujetties à la TVA en France doivent pouvoir **recevoir** des factures électroniques, et les grandes entreprises et ETI doivent aussi les **émettre**. Les PME, TPE et micro-entreprises ont jusqu’au 1er septembre 2027 pour émettre à leur tour. Pour une PME ou une ETI, le sujet n’est donc plus « faut-il s’y préparer ? » mais « nos outils et nos données sont-ils prêts ? ».

Ce guide résume ce que dit la réglementation, puis se concentre sur ce qui fait réellement la différence sur le terrain : les flux de données entre vos outils et la plateforme que vous avez choisie.

## Qui doit faire quoi, et à partir de quand ?

Le calendrier distingue trois obligations : recevoir, émettre et transmettre des données à l’administration (e-reporting). Il dépend de la taille de l’entreprise, appréciée selon les catégories de l’Insee (micro-entreprise, PME, ETI, grande entreprise).

| Obligation | Grandes entreprises et ETI | PME, TPE et micro-entreprises |
| --- | --- | --- |
| Recevoir des factures électroniques | 1er septembre 2026 | 1er septembre 2026 |
| Émettre des factures électroniques (B2B en France) | 1er septembre 2026 | 1er septembre 2027 |
| E-reporting (ventes aux particuliers, opérations internationales) | 1er septembre 2026 | 1er septembre 2027 |

Source : [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F39785).

Deux conséquences pratiques :

- **Une PME reçoit déjà des factures électroniques** de ses fournisseurs ETI ou grands groupes. Si son circuit de validation des achats repose encore sur des PDF imprimés ou transférés par e-mail, il doit évoluer dès maintenant.
- **Une ETI émet déjà** vers tous ses clients professionnels, y compris les plus petits. La qualité de son fichier clients conditionne directement l’acheminement de ses factures.

## Plateforme agréée, annuaire, formats : les notions à connaître

### La plateforme agréée (PA)

Une plateforme agréée est un prestataire immatriculé par l’administration fiscale pour émettre, recevoir et transmettre les factures électroniques entre fournisseurs et clients. C’est aussi elle qui extrait et transmet à l’administration les données de facturation et, le cas échéant, de paiement. D’après [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F39785), elle est le « seul intermédiaire reconnu par l’administration fiscale ». La liste officielle est publiée sur [impots.gouv.fr](https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique).

Une **solution compatible** (un outil de facturation, un ERP, un module comptable) peut préparer les factures, mais elle doit être reliée à une plateforme agréée : elle ne peut pas transmettre directement à l’administration.

### L’annuaire

L’annuaire de la facturation électronique recense les entreprises assujetties, leur plateforme et leurs adresses de facturation. C’est grâce à lui que la plateforme de l’émetteur sait où acheminer une facture. Une entreprise mal identifiée dans votre base (SIREN erroné, entité juridique confondue avec un établissement) devient un destinataire introuvable.

### Les formats

Une facture électronique n’est pas une image : c’est un fichier structuré, lisible par une machine. Le socle de la réforme repose sur trois formats : **UBL** et **CII**, purement structurés, et **Factur-X**, un format mixte qui associe un PDF lisible et des données XML embarquées, documenté par le [FNFE-MPE](https://fnfe-mpe.org/factur-x/).

## Les nouvelles mentions obligatoires

La réforme ajoute quatre mentions aux factures, listées par [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F31808) :

1. **Le numéro SIREN du client**, lorsque le client est une entreprise.
2. **L’adresse de livraison des biens**, si elle diffère de l’adresse du client.
3. **La nature de l’opération** : livraison de biens, prestation de services, ou les deux.
4. **La mention « Option pour le paiement de la taxe d’après les débits »**, si le fournisseur a choisi ce régime.

Ces mentions paraissent anodines. En pratique, elles obligent à disposer d’une donnée fiable et structurée dans l’outil qui génère la facture : un champ SIREN renseigné et contrôlé pour chaque client, une distinction claire entre adresse de facturation et adresse de livraison, une typologie des lignes (bien ou service). Dans beaucoup d’entreprises, ces informations sont aujourd’hui dispersées entre le CRM, l’ERP et des tableurs.

![Deux collaborateurs vérifient des données sur des écrans dans un bureau](/journal/facturation-electronique-2026-pme-eti-2.webp "Le chantier principal : fiabiliser les données qui alimentent les factures. Photo : Invest Europe / Unsplash")

## Où se situe le vrai travail pour une PME ou une ETI ?

Choisir une plateforme agréée prend quelques semaines. Ce qui prend du temps, c’est tout ce qui se trouve **en amont** (les outils qui produisent les factures) et **en aval** (les outils qui consomment les factures reçues et leurs statuts).

### 1. Cartographier les flux de facturation

Commencez par lister tout ce qui émet ou reçoit une facture dans l’entreprise. On découvre souvent plus de flux que prévu :

- l’ERP ou l’outil de gestion commerciale pour les ventes de biens ;
- un outil métier spécifique pour les prestations (interventions, abonnements, locations) ;
- une plateforme e-commerce pour les ventes en ligne, parfois mixte B2B et B2C ;
- des factures « manuelles » faites dans un traitement de texte pour les cas particuliers ;
- côté achats, un circuit de validation par e-mail, un outil de dématérialisation, la comptabilité.

Pour chaque flux : quel outil, quel volume, quels clients (professionnels en France, particuliers, étrangers), quel format de sortie, quelles capacités d’échange (API, exports de fichiers, rien du tout).

### 2. Fiabiliser les données clients

C’est le chantier le plus sous-estimé. Une facture électronique est acheminée grâce à l’identifiant de son destinataire. Doublons, SIREN manquants, filiales confondues, adresses de livraison saisies en texte libre : chaque anomalie devient une facture rejetée ou bloquée.

Un contrôle automatique à la saisie (format du SIREN, cohérence avec les registres publics), un référentiel client unique partagé entre CRM et ERP, et une reprise des données existantes avant la bascule évitent l’essentiel des rejets. C’est le sujet de notre article sur [les données de référence](/journal/donnees-de-reference-mdm-pme).

### 3. Connecter les outils à la plateforme

Trois approches coexistent :

| Approche | Principe | Adaptée quand |
| --- | --- | --- |
| Connecteur natif de l’éditeur | L’ERP ou l’outil de facturation est déjà relié à une ou plusieurs PA | L’outil est récent et couvre la majorité des flux |
| Dépôt de fichiers | L’outil exporte des factures (Factur-X, UBL, CII) déposées automatiquement sur la PA | L’outil sait produire un format structuré mais n’a pas d’API |
| Intégration par API | Une couche d’intégration envoie les factures, récupère les statuts et les factures reçues | Plusieurs outils émetteurs, outils sur mesure, besoin de suivi fin des statuts |

Dans le troisième cas, l’intégration ne se limite pas à « envoyer la facture ». Elle doit gérer le **cycle de vie** : déposée, rejetée, refusée, approuvée, payée. Ces statuts remontent dans vos outils pour que le service client sache qu’une facture a été refusée, et pourquoi. C’est exactement le type de flux que nous construisons dans nos projets d’[intégrations et d’API](/services/integrations-api) : échanges planifiés ou en temps réel, reprise automatique en cas d’erreur, journal de chaque échange.

### 4. Repenser le traitement des factures reçues

La réception est l’occasion d’automatiser la saisie des factures fournisseurs : rapprochement avec le bon de commande et le bon de réception, circuit d’approbation, imputation analytique. Les données arrivent structurées : il n’y a plus besoin de les ressaisir ni de les extraire d’un PDF.

## Faut-il en profiter pour remplacer ses outils ?

Pas systématiquement. La réforme ne demande pas de changer d’ERP ; elle demande que les factures circulent dans un format structuré via une plateforme agréée. Si votre outil actuel produit des données fiables et dispose d’un connecteur, gardez-le.

En revanche, la réforme révèle souvent des fragilités plus anciennes : facturation éclatée entre plusieurs outils, règles de gestion dans des tableurs, ressaisies entre le CRM et la comptabilité. Dans ce cas, il peut être pertinent de centraliser la facturation dans un [back-office ou un ERP sur mesure](/services/erp) qui couvre exactement vos règles (abonnements, refacturation, remises contractuelles), et de le relier à la plateforme agréée et à votre comptabilité, par exemple [Pennylane](/integrations/pennylane) ou [Sage](/integrations/sage).

## Ce que coûte l’inaction

Le Code général des impôts prévoit des sanctions spécifiques, rappelées par [Fiducial](https://www.fiducial.fr/facturation-electronique/faq/sanctions-non-conformite-obligation-facturation-electronique) :

- **50 € par facture** non émise sous forme électronique, plafonnés à 15 000 € par année civile (article 1737 du CGI) ;
- **500 € par transmission d’e-reporting** manquante, avec le même plafond (article 1788 D du CGI).

Le risque le plus concret est pourtant ailleurs : des factures rejetées faute de données correctes, donc payées plus tard, et une équipe comptable qui passe ses journées à traiter des anomalies au lieu de piloter la trésorerie.

## La feuille de route en six étapes

1. **Identifier votre catégorie** (PME ou ETI) et donc vos échéances d’émission.
2. **Cartographier** tous les flux de factures émises et reçues, avec les outils et les volumes.
3. **Auditer les données clients** : SIREN, entités, adresses de livraison, nature des opérations.
4. **Choisir une plateforme agréée** en fonction de vos flux réels et de ses capacités d’intégration (API, connecteurs, gestion des statuts).
5. **Connecter et tester** chaque flux, avec des factures réelles et des cas d’erreur.
6. **Former les équipes** comptables et commerciales aux nouveaux statuts et au traitement des rejets.

Vous voulez savoir où en sont vos outils et quel travail d’intégration la réforme implique chez vous ? Décrivez votre situation dans notre [diagnostic de projet](/estimation) : il prend deux minutes et nous revenons vers vous avec une première analyse.
