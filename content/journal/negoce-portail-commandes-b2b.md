---
title: "Portail de commande B2B pour le négoce : fonctions et intégration ERP"
seoTitle: "Portail de commande B2B négoce : le guide"
date: 2026-10-13
updated: 2026-10-13
category: "Secteurs"
service: "intranet-extranet"
order: 92
excerpt: "Tarifs négociés, commande rapide, encours, reliquats, factures : ce qu’un portail de commande B2B doit couvrir pour un négociant, et comment le relier à l’ERP."
tags: ["portail de commande B2B", "négoce", "distribution professionnelle", "extranet client", "intégration ERP"]
image:
  src: "/journal/negoce-portail-commandes-b2b.webp"
  alt: "Allée d’un entrepôt de distribution avec des rayonnages chargés de cartons de part et d’autre"
  credit: "Lance Chang"
  creditUrl: "https://unsplash.com/photos/h3pVxOIpnzk"
keyPoints:
  - "Un portail de commande B2B est un espace en ligne sécurisé où les clients professionnels d’un négociant passent leurs commandes à leurs propres conditions : tarifs négociés, catalogue autorisé, encours et délais de paiement."
  - "Sa valeur vient moins de la vitrine que des données qu’il expose : prix nets par client, disponibilité réelle par dépôt, état des commandes et reliquats, factures et avoirs."
  - "Un portail de négoce vit de son intégration à l’ERP : les prix, les stocks et les commandes doivent rester calculés et validés au même endroit, sinon la confiance des clients s’effondre à la première erreur."
  - "Les fonctions qui font la différence sont propres au métier : commande rapide par référence, réassort à partir de l’historique, comptes multi-acheteurs avec circuits de validation, gestion des unités de vente."
  - "Le bon déroulé consiste à démarrer avec les clients qui commandent le plus souvent par e-mail ou par téléphone, puis à étendre le périmètre une fois la fiabilité des prix et des stocks démontrée."
faq:
  - q: "Un portail B2B remplace-t-il les commerciaux d’un négoce ?"
    a: "Non. Il absorbe les commandes répétitives et les questions administratives (où en est ma commande, envoyez-moi la facture), ce qui libère du temps commercial pour le conseil, les projets et la prospection. Les commerciaux restent souvent les premiers prescripteurs du portail auprès de leurs clients."
  - q: "Faut-il afficher les prix publics ou les prix nets négociés ?"
    a: "Pour un client connecté, il faut afficher son prix net, calculé avec ses conditions : remises par famille, prix spéciaux, franco, tarifs par quantité. Afficher un prix public puis appliquer la remise sur facture crée des écarts et des réclamations. Les prix doivent venir du moteur tarifaire de l’ERP, pas d’une copie."
  - q: "Combien de temps faut-il pour lancer un portail de commande B2B ?"
    a: "Cela dépend surtout de l’état des données (catalogue, conditions tarifaires) et des capacités d’échange de l’ERP. Une première version limitée à quelques clients pilotes, avec catalogue, prix nets, commande et suivi, se construit généralement en quelques mois ; la suite s’ajoute par lots."
  - q: "Quelle différence entre un portail de commande B2B et l’EDI ?"
    a: "L’EDI échange des documents structurés (commandes, avis d’expédition, factures) de système à système, sans intervention humaine : il convient aux grands comptes équipés. Le portail s’adresse à des acheteurs humains qui commandent eux-mêmes. Un négociant a souvent besoin des deux, alimentés par les mêmes données."
  - q: "Un site e-commerce classique peut-il servir de portail B2B ?"
    a: "Parfois, si le besoin se limite à un catalogue et à des remises simples. Dès qu’il faut gérer des conditions par client, des encours, plusieurs acheteurs par compte, des reliquats et une forte intégration ERP, les plateformes grand public demandent beaucoup d’extensions, et un portail conçu pour vos règles devient souvent plus simple à maintenir."
sources:
  - title: "More B2B buyers are willing to spend big bucks per online order (B2B Pulse de McKinsey)"
    publisher: "Digital Commerce 360"
    url: "https://www.digitalcommerce360.com/2024/09/12/more-b2b-buyers-are-willing-to-spend-big-bucks-per-online-order/"
  - title: "B2B Website Usability for Converting Users into Leads and Customers (3e édition)"
    publisher: "Nielsen Norman Group"
    url: "https://www.nngroup.com/reports/b2b-websites-usability/"
  - title: "Délais de paiement entre professionnels"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23211"
  - title: "Facturation électronique entre entreprises : calendrier et nouvelles mentions"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31808"
---

Un portail de commande B2B est un espace en ligne sécurisé où les clients professionnels d’un négociant commandent eux-mêmes, à leurs conditions : catalogue autorisé, prix nets négociés, disponibilité par dépôt, encours et délais de paiement. Pour un distributeur, il sert d’abord à absorber les commandes répétitives qui arrivent aujourd’hui par e-mail, par téléphone ou par photo d’un bon griffonné, et à donner aux clients l’accès à leurs commandes, livraisons et factures sans solliciter l’ADV. Sa réussite dépend moins du design que de la fiabilité des prix et des stocks, donc de son intégration à l’ERP.

Ce guide s’adresse aux dirigeants de négoce (matériaux, fournitures industrielles, pièces détachées, alimentaire, sanitaire-chauffage, électricité) qui envisagent un portail ou veulent comprendre pourquoi le premier essai n’a pas pris.

## Pourquoi les clients professionnels attendent un portail de commande

Les acheteurs professionnels ont pris l’habitude de commander en ligne dans leur vie personnelle, et ils transposent cette exigence au travail : savoir à 22 h si une référence est disponible, recommander la même liste que le mois dernier, retrouver une facture sans appeler. L’étude B2B Pulse de McKinsey, relayée par [Digital Commerce 360](https://www.digitalcommerce360.com/2024/09/12/more-b2b-buyers-are-willing-to-spend-big-bucks-per-online-order/), indique que 39 % des acheteurs B2B interrogés se disaient prêts à dépenser plus de 500 000 dollars par commande en libre-service ou à distance, contre 28 % deux ans plus tôt. Le libre-service n’est donc plus réservé aux petits paniers.

Côté négociant, l’enjeu est tout aussi concret. Chaque commande saisie à la main par l’administration des ventes coûte du temps, génère des erreurs de référence ou de quantité, et retarde la préparation. Un portail bien conçu déplace la saisie chez le client, qui connaît ses besoins mieux que personne, et laisse l’ADV traiter les exceptions.

Le portail ne remplace pas la relation commerciale. Il retire du quotidien des commerciaux ce qui n’en relève pas : confirmer un délai, renvoyer un duplicata de facture, vérifier un prix. Notre page [distribution et négoce](/secteurs/distribution-negoce) détaille les autres outils que nous construisons pour ce secteur.

## Les fonctions qui comptent vraiment dans un négoce

Un portail de négoce n’est pas une boutique en ligne avec une remise. Les fonctions qui créent de l’usage sont celles qui reproduisent la manière dont vos clients achètent réellement.

| Fonction | Ce qu’elle résout | Point d’attention |
| --- | --- | --- |
| Prix nets par client | Le client voit son prix réel, remises et conditions incluses | Calculer les prix dans l’ERP, ne jamais les recopier |
| Commande rapide par référence | Les acheteurs qui connaissent leurs codes saisissent une liste en une minute | Accepter vos références, celles du fabricant et les références client |
| Réassort depuis l’historique | Recommander en deux clics ce qui a été acheté le mois dernier | Signaler les articles remplacés ou arrêtés |
| Disponibilité par dépôt | Savoir où et quand l’article est disponible | Afficher un stock disponible, pas un stock physique |
| Suivi des commandes et reliquats | Voir ce qui est livré, en préparation, en attente | Remonter les statuts sans délai depuis l’ERP et le WMS |
| Factures, avoirs, relevés | Télécharger ses documents, voir son encours | Rester cohérent avec la comptabilité |
| Comptes multi-acheteurs | Plusieurs acheteurs par client, avec plafonds et validation | Prévoir les droits par chantier, site ou service |
| Unités de vente | Vendre au carton, au mètre, à la palette | Gérer les conditionnements et les multiples imposés |

Le rapport de [Nielsen Norman Group](https://www.nngroup.com/reports/b2b-websites-usability/) sur l’ergonomie des sites B2B, fondé sur l’étude de 293 sites, consacre des chapitres entiers à l’affichage des prix complexes, aux spécifications techniques et au panier B2B. C’est un bon rappel : dans le B2B, l’acheteur compare, partage avec un collègue, fait valider. Le portail doit lui permettre d’enregistrer un panier, de l’envoyer pour approbation et de retrouver ses listes habituelles.

### Les fonctions qui viennent ensuite

Une fois le socle en place, d’autres modules prennent de la valeur : demandes de prix pour des quantités hors norme, devis convertibles en commande (un sujet en soi : les configurateurs et outils de devis), fiches techniques et fiches de données de sécurité téléchargeables, retours et réclamations avec photo, prise de rendez-vous au comptoir ou à la cour de chargement.

![Vrac de vis dorées, typique des catalogues de négoce aux milliers de références](/journal/negoce-portail-commandes-b2b-2.webp "Des milliers de références, des conditionnements multiples : le catalogue est le cœur du portail. Photo : Lucas / Unsplash")

## Prix, stock, encours : pourquoi l’intégration à l’ERP décide de tout

Dans un négoce, l’ERP (ou la gestion commerciale) est la source de vérité pour trois données sensibles : les prix, les stocks et le crédit client. Le portail ne doit jamais les recalculer de son côté. Il les demande à l’ERP, en temps réel ou par synchronisation fréquente, et lui renvoie les commandes.

### Les prix

Les conditions tarifaires d’un négociant s’empilent : tarif de base, remise par famille, prix spécial sur un article, prix de projet, franco, remise de quantité, promotion. Recopier ces règles dans le portail revient à maintenir deux moteurs tarifaires, et à découvrir l’écart le jour où un client conteste sa facture. La bonne architecture interroge l’ERP pour obtenir le prix net d’un article pour un client donné, avec un cache court pour garder des temps de réponse acceptables.

### Les stocks

Un stock physique n’est pas un stock disponible. Il faut retrancher les quantités réservées, les commandes en préparation et parfois un stock de sécurité. Afficher « en stock » sur une référence déjà promise à un autre client produit une rupture annoncée trop tard, la pire expérience possible. Le portail affiche donc une disponibilité calculée, par dépôt, avec une date de réapprovisionnement quand elle est fiable.

### L’encours et les conditions de paiement

Le portail doit connaître l’encours autorisé et les impayés pour bloquer ou mettre en attente une commande, et afficher les échéances. En France, le délai de paiement entre professionnels ne peut pas dépasser 60 jours à compter de la date d’émission de la facture, ou 45 jours fin de mois si cela est prévu au contrat, sauf régimes sectoriels particuliers, rappelle [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F23211). Afficher clairement les factures échues dans le portail réduit souvent les relances téléphoniques.

Les flux de données à prévoir, et leurs fréquences, suivent la même logique que pour [synchroniser un CRM et un ERP](/journal/synchroniser-crm-et-erp). Si votre gestion commerciale est Sage, [SAP Business One](/integrations/sap-business-one) ou Odoo, la question n’est pas « est-ce possible ? » mais « quelles données exposer, à quelle fréquence, avec quelle reprise sur erreur ? ».

## Portail, EDI, e-commerce : quel canal pour quel client ?

Un négociant sert des clients très différents : grands comptes industriels, artisans, collectivités, revendeurs. Un seul canal ne convient pas à tous.

- **L’EDI** relie votre système à celui des grands clients qui commandent en volume et veulent zéro saisie. C’est le sujet de notre article sur [l’EDI avec la grande distribution et l’industrie](/journal/edi-echanges-commerciaux).
- **Le portail de commande** s’adresse aux acheteurs qui commandent eux-mêmes, régulièrement, avec des conditions propres.
- **Le site e-commerce public** vise les clients occasionnels ou de passage, avec des prix publics.
- **Le comptoir et le téléphone** restent indispensables pour l’urgence, le conseil technique et les clients peu numériques.

Les quatre canaux doivent puiser dans les mêmes données : même catalogue, mêmes prix nets, mêmes stocks. C’est la condition pour qu’un client qui commande le matin au portail et l’après-midi au comptoir obtienne les mêmes réponses. Un référentiel article propre, avec des désignations, des unités et des conditionnements cohérents, est le préalable : voir notre article sur les [données de référence](/journal/donnees-de-reference-mdm-pme).

## Comment lancer le portail sans décevoir les premiers clients

La première impression est décisive : un client qui trouve un prix faux ou un article annoncé disponible qui ne l’est pas retourne au téléphone, et n’en revient pas. La méthode consiste à réduire le périmètre pour garantir la fiabilité.

1. **Choisir les clients pilotes.** Ceux qui commandent souvent, par e-mail ou par téléphone, des références récurrentes. Ce sont eux qui gagnent le plus de temps.
2. **Nettoyer le catalogue de ces clients.** Désignations, unités, conditionnements, photos, références fabricant. Inutile de traiter tout le catalogue d’un coup.
3. **Brancher les prix et les stocks sur l’ERP** et vérifier, client par client, que le prix affiché est celui de la facture.
4. **Ouvrir le portail avec un accompagnement.** Une démonstration par le commercial, des listes de commande préremplies à partir de l’historique, un contact ADV identifié.
5. **Mesurer l’usage.** Part des commandes passées en ligne par client pilote, nombre d’appels « où en est ma commande », erreurs de saisie évitées. Ces indicateurs guident l’extension.
6. **Étendre par lots.** Nouveaux clients, nouvelles familles, nouvelles fonctions (devis, retours, multi-acheteurs).

Cette démarche par lots est celle que nous appliquons à tous nos projets d’[intranet et d’extranet](/services/intranet-extranet) : une première version utile rapidement, puis des livraisons régulières montrées aux utilisateurs.

## Les erreurs qui font échouer un portail de négoce

Les échecs se ressemblent d’un négoce à l’autre.

- **Copier les tarifs dans le portail.** Deux moteurs de prix finissent toujours par diverger.
- **Afficher le stock physique.** Le client découvre la rupture à la livraison.
- **Ouvrir à tous les clients en même temps.** Les anomalies se multiplient et l’ADV est débordée.
- **Ignorer les commerciaux.** S’ils voient le portail comme une menace sur leurs commissions, ils ne le recommanderont pas. Il faut décider dès le départ comment les commandes en ligne sont rattachées à leur portefeuille.
- **Oublier les documents.** Pour beaucoup de clients, retrouver une facture ou un bon de livraison signé est la première raison de se connecter.
- **Négliger la facturation électronique.** Depuis le 1er septembre 2026, les entreprises assujetties doivent pouvoir recevoir des factures électroniques, et l’émission se généralise selon un calendrier rappelé par [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F31808). Le portail ne remplace pas la plateforme agréée, mais il doit afficher des documents cohérents avec ce qui y circule. Nous détaillons ce sujet dans notre guide sur [la facturation électronique](/journal/facturation-electronique-2026-pme-eti).

## Solution du marché ou portail sur mesure ?

Il existe des modules B2B pour les plateformes e-commerce et des portails fournis par certains éditeurs d’ERP. Ils conviennent quand les règles commerciales sont simples et que l’ERP est bien couvert par un connecteur existant.

Le sur-mesure se justifie quand vos conditions tarifaires sont riches, quand plusieurs dépôts et plusieurs sociétés coexistent, quand vos clients ont besoin de circuits de validation internes, ou quand le portail doit aussi servir vos commerciaux et votre comptoir. Dans ces cas, adapter une plateforme générique coûte souvent plus cher, à terme, que construire un portail qui épouse vos règles. Notre article sur le [portail client B2B](/journal/portail-client-b2b) détaille les fonctions communes à tous les secteurs.

Vous voulez savoir ce qu’un portail de commande changerait pour vos clients et votre ADV ? Décrivez votre situation dans notre [diagnostic de projet](/estimation) : en deux minutes, vous obtenez une première analyse et nous revenons vers vous.
