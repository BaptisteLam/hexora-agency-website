---
title: "Digitaliser les achats : de la demande au rapprochement des factures"
seoTitle: "Digitaliser les achats : demande, commande, facture"
date: 2026-10-13
updated: 2026-10-13
category: "Outils métier"
service: "erp"
order: 108
excerpt: "Demande d’achat, validation, bon de commande, réception et rapprochement avec la facture : comment une application d’achats fiabilise les dépenses d’une PME ou d’une ETI."
tags: ["achats", "demande d’achat", "bon de commande", "rapprochement des factures", "procure to pay"]
image:
  src: "/journal/digitaliser-les-achats.webp"
  alt: "Cartons d’expédition étiquetés posés au sol à côté d’une petite imprimante d’étiquettes"
  credit: "Karori Production"
  creditUrl: "https://unsplash.com/photos/cpwP43LnGRk"
keyPoints:
  - "Un processus d’achat digitalisé suit cinq étapes : demande, validation, commande, réception, rapprochement avec la facture, puis paiement."
  - "Le rapprochement à trois voies compare la commande, la réception et la facture : il ne paie que ce qui a été commandé et réellement reçu."
  - "Entre professionnels, le délai de paiement est en principe de 30 jours après réception ou prestation, et ne peut dépasser 60 jours après émission de la facture, ou 45 jours fin de mois si le contrat le prévoit."
  - "La généralisation de la facturation électronique entre entreprises, effective depuis le 1er septembre 2026, rend le rapprochement automatique beaucoup plus simple."
  - "Le référentiel fournisseurs et articles est la condition de tout le reste : sans lui, aucune analyse des dépenses n’est fiable."
faq:
  - q: "Faut-il une application d’achats si l’ERP a déjà un module achats ?"
    a: "Pas forcément. Le module achats de l’ERP gère souvent bien les commandes et les factures, mais mal les demandes des opérationnels et les circuits de validation. Une application dédiée peut couvrir l’amont (demande, validation, catalogue) et transmettre les commandes validées à l’ERP."
  - q: "Qu’est-ce qu’un rapprochement à trois voies ?"
    a: "C’est le contrôle qui compare trois documents : la commande (ce qui a été demandé et à quel prix), la réception (ce qui est réellement arrivé) et la facture (ce qui est réclamé). Si les trois concordent, dans une tolérance définie, la facture peut être mise en paiement sans intervention."
  - q: "Comment gérer les petits achats sans alourdir le processus ?"
    a: "En fixant des seuils : en dessous d’un montant, une validation par le responsable direct suffit, voire aucune pour certaines catégories avec un budget annuel. Au-delà, le circuit s’allonge. Les cartes d’achat ou les catalogues négociés couvrent bien les petites dépenses récurrentes."
  - q: "Combien de temps conserver les documents d’achat ?"
    a: "Les factures et pièces comptables se conservent en principe 10 ans à compter de la clôture de l’exercice, et les contrats et correspondances commerciales 5 ans. L’application doit associer ces durées aux documents et les archiver."
sources:
  - title: "Délais de paiement entre professionnels et pénalités de retard"
    publisher: "Entreprendre Service Public"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23211"
  - title: "Je passe à la facturation électronique"
    publisher: "impots.gouv.fr"
    url: "https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique"
  - title: "Quels sont les délais de conservation des documents pour les entreprises ?"
    publisher: "Entreprendre Service Public"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F10029"
---

Digitaliser les achats, c’est faire passer chaque dépense par un même parcours : une demande saisie par l’opérationnel, une validation selon des règles claires, un bon de commande envoyé au fournisseur, une réception enregistrée, puis un rapprochement automatique avec la facture avant le paiement. L’entreprise sait alors ce qu’elle a engagé avant de recevoir la facture, ne paie que ce qu’elle a reçu et dispose d’une vision fiable de ses dépenses par fournisseur et par catégorie.

## Pourquoi les achats échappent souvent au contrôle

Dans beaucoup de PME et d’ETI, l’achat se fait par e-mail ou par téléphone, la validation est orale et la facture arrive à la comptabilité sans que personne ne sache qui l’a commandée. Résultat :

- des **factures orphelines** qu’il faut faire valider a posteriori, en relançant tout le monde ;
- des **engagements invisibles** : le budget est consommé avant que la facture n’arrive ;
- des **écarts non détectés** entre ce qui a été commandé, livré et facturé ;
- une **négociation affaiblie** : sans vision consolidée, impossible de regrouper les volumes par fournisseur.

## Le parcours cible, étape par étape

| Étape | Qui | Ce que fait l’application |
| --- | --- | --- |
| Demande d’achat | Opérationnel | Formulaire simple, catalogue ou saisie libre, imputation budgétaire |
| Validation | Responsable, achats, direction selon le montant | Circuit paramétré par seuil et par catégorie |
| Commande | Acheteur | Bon de commande généré et envoyé au fournisseur |
| Réception | Magasin ou demandeur | Quantités reçues, écarts, réserves |
| Facture | Comptabilité | Réception, rapprochement, mise en paiement |

### La demande : simple ou elle sera contournée

La demande d’achat doit prendre moins de temps qu’un e-mail. Un catalogue des articles et prestations courants, avec des fournisseurs référencés et des prix négociés, couvre la majorité des cas. Pour le reste, une saisie libre avec description, montant estimé et justification. L’imputation (centre de coût, projet, budget) se propose automatiquement.

### La validation : des règles, pas des humeurs

Le circuit dépend du montant, de la catégorie et du budget restant. En dessous d’un seuil, le responsable direct valide seul ; au-delà, les achats puis la direction interviennent. Ces circuits se paramètrent comme tous les [circuits de validation automatisés](/journal/workflow-validation-demandes), avec délégations pendant les absences et relances automatiques.

### La commande : un engagement visible

Une fois validée, la demande devient un bon de commande numéroté, envoyé au fournisseur. Dès ce moment, le montant est **engagé** : le budget le voit, la direction financière aussi, bien avant la facture.

![Feuilles imprimées et stylo posés sur une table en bois](/journal/digitaliser-les-achats-2.webp "Chaque bon de commande engage l’entreprise : il doit être visible avant même l’arrivée de la facture. Photo : 2H Media / Unsplash")

## Le rapprochement à trois voies

C’est le contrôle central. L’application compare :

1. **la commande** : quoi, combien, à quel prix ;
2. **la réception** : ce qui est réellement arrivé, en quelle quantité ;
3. **la facture** : ce que le fournisseur réclame.

Si les trois concordent, dans une tolérance définie (un écart d’arrondi, quelques pour cent sur certaines catégories), la facture part en paiement sans intervention. Sinon, elle est bloquée et l’écart est soumis à la bonne personne : le demandeur pour une quantité, l’acheteur pour un prix.

La facturation électronique facilite énormément ce contrôle. La généralisation de la facturation électronique entre entreprises et de la transmission de données à l’administration est effective depuis le 1er septembre 2026 ([impots.gouv.fr](https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique)). Les factures arrivent en données structurées, avec le numéro de commande, ce qui permet un rapprochement automatique au lieu d’une ressaisie. Notre article sur [la facturation électronique pour les PME et ETI](/journal/facturation-electronique-2026-pme-eti) détaille le calendrier et les impacts.

## Payer dans les délais

Le rapprochement doit être rapide, car les délais de paiement sont encadrés. Entre professionnels, le délai est en principe de 30 jours à partir de la réception de la marchandise ou de la réalisation de la prestation. Les parties peuvent convenir d’un délai plus long dans certaines limites : 60 jours à compter de la date d’émission de la facture, ou 45 jours fin de mois si le contrat le prévoit et que ce n’est pas abusif pour le fournisseur. Des délais spécifiques existent pour certains secteurs, et des pénalités sont dues en cas de retard ([Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F23211)). L’application calcule l’échéance de chaque facture et alerte quand un blocage menace de la faire dépasser.

## Les référentiels : la base de tout

Aucune analyse des dépenses n’est fiable sans référentiels propres :

- **fournisseurs** : un seul enregistrement par fournisseur, avec ses coordonnées bancaires sécurisées et validées (une modification de RIB est un scénario de fraude classique) ;
- **catégories d’achat** : une nomenclature courte et stable ;
- **articles et prestations** du catalogue, avec les prix négociés.

Notre article sur [les données de référence](/journal/donnees-de-reference-mdm-pme) explique comment les gouverner dans la durée.

## L’articulation avec l’ERP et la comptabilité

L’application d’achats ne remplace pas la comptabilité. Elle lui transmet les factures rapprochées et les imputations, et récupère les statuts de paiement. Si votre ERP gère déjà les commandes, l’application peut se limiter à l’amont (demande, catalogue, validation) et lui envoyer les commandes validées, dans l’esprit d’une [approche modulaire de l’ERP](/journal/erp-pme-approche-modulaire). Les pièces se conservent ensuite selon leur nature : 10 ans pour les pièces comptables, 5 ans pour les contrats et la correspondance commerciale ([Entreprendre Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F10029)).

## Par où commencer

1. Cartographier les achats actuels : volumes, catégories, circuits réels.
2. Nettoyer le référentiel fournisseurs.
3. Définir les seuils et les circuits de validation.
4. Lancer la demande et la validation, puis la commande.
5. Ajouter la réception et le rapprochement automatique.

Nous concevons des outils d’achats reliés à votre ERP et à votre comptabilité dans le cadre de notre offre [ERP et back-office](/services/erp). Décrivez vos circuits actuels dans notre [diagnostic de projet](/estimation) pour un premier avis.
