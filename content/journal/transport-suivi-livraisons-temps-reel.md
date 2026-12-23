---
title: "Transport : suivi des livraisons en temps réel et preuve de livraison"
seoTitle: "Suivi de livraison en temps réel et preuve de livraison"
date: 2026-10-13
updated: 2026-10-13
category: "Secteurs"
service: "applications-web"
order: 98
excerpt: "Signature, photos, réserves, géolocalisation, suivi client : comment concevoir une preuve de livraison électronique qui tient en cas de litige, et un suivi conforme."
tags: ["preuve de livraison électronique", "ePOD", "suivi de livraison", "transport routier", "e-CMR"]
image:
  src: "/journal/transport-suivi-livraisons-temps-reel.webp"
  alt: "Un livreur remet un carton à son destinataire, gros plan sur les mains et le colis"
  credit: "RoseBox رز باکس"
  creditUrl: "https://unsplash.com/photos/BFdSCxmqvYc"
keyPoints:
  - "Une preuve de livraison électronique (ePOD) est l’ensemble des données horodatées collectées à la remise de la marchandise : identité du réceptionnaire, signature, photos, réserves, scans des colis et position."
  - "En transport routier intérieur, l’action contre le transporteur pour avarie ou perte partielle suppose une protestation motivée dans les trois jours suivant la réception (article L133-3 du Code de commerce) : des réserves précises prises à la livraison pèsent lourd dans un litige."
  - "Le règlement eIDAS interdit de refuser une signature électronique comme preuve au seul motif qu’elle est électronique, mais sa force probante dépend des éléments qui l’entourent : horodatage, géolocalisation, photos, journal des événements."
  - "La géolocalisation des véhicules des salariés est encadrée par la CNIL : finalités limitées, désactivation possible hors temps de travail, conservation en principe limitée à deux mois."
  - "Le règlement européen eFTI s’applique pleinement le 9 juillet 2027 : les autorités devront accepter les informations de transport partagées électroniquement via des plateformes certifiées."
faq:
  - q: "Une signature sur smartphone remplace-t-elle la lettre de voiture papier ?"
    a: "Elle peut remplacer la signature manuscrite sur le bon de livraison, à condition que l’ensemble du dispositif soit probant : identité du signataire, horodatage, intégrité du document signé, conservation. Pour la lettre de voiture elle-même, en particulier en transport international, il faut s’appuyer sur le cadre prévu (lettre de voiture électronique e-CMR) et vérifier ce qu’acceptent vos clients et les pays traversés."
  - q: "Peut-on envoyer au client la position exacte du camion ?"
    a: "On peut informer le destinataire de l’heure d’arrivée estimée et de l’avancement de sa livraison, ce qui répond à son besoin. Diffuser en continu la position précise du véhicule n’est généralement pas nécessaire et pose des questions de protection des données du conducteur : une estimation d’arrivée et un statut suffisent dans la plupart des cas."
  - q: "Combien de temps conserver les preuves de livraison ?"
    a: "La durée dépend de l’usage : traitement des litiges, justification de la facturation, obligations contractuelles. Les données de géolocalisation des salariés obéissent, elles, aux durées fixées par la CNIL. Il faut donc distinguer dans l’application la preuve de livraison elle-même et les traces de position, avec des durées de conservation différentes."
  - q: "L’application doit-elle fonctionner sans réseau ?"
    a: "Oui. Les livraisons se font souvent dans des sous-sols, des zones industrielles ou des quais mal couverts. L’application doit enregistrer la livraison complète hors connexion, avec l’heure réelle de l’événement, puis synchroniser dès que le réseau revient, sans créer de doublons."
  - q: "Que faire si le destinataire refuse de signer ?"
    a: "L’application doit prévoir ce cas comme un statut à part entière : refus de signature, motif sélectionné, photos de la marchandise et du lieu, nom de la personne présente si elle le donne. Ces éléments horodatés et géolocalisés constituent une trace exploitable, bien plus utile qu’une case laissée vide."
sources:
  - title: "Avarie ou perte partielle : la protestation motivée de l’article L133-3 du Code de commerce"
    publisher: "CMS Francis Lefebvre"
    url: "https://cms.law/fr/FRA/Publication/Avarie-ou-perte-partielle"
  - title: "Règlement (UE) n° 910/2014 sur l’identification électronique et les services de confiance (eIDAS)"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32014R0910"
  - title: "La géolocalisation des véhicules des salariés"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/la-geolocalisation-des-vehicules-des-salaries"
  - title: "Protocole additionnel à la Convention CMR concernant la lettre de voiture électronique : état des signatures et ratifications"
    publisher: "Collection des traités des Nations Unies"
    url: "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XI-B-11-b&chapter=11&clang=_fr"
  - title: "Electronic Freight Transport Information (eFTI) Regulation"
    publisher: "Commission européenne"
    url: "https://transport.ec.europa.eu/transport-themes/logistics-and-multimodal-transport/efti-regulation_en"
  - title: "Serial Shipping Container Code (SSCC)"
    publisher: "GS1"
    url: "https://www.gs1.org/standards/id-keys/sscc"
---

Une preuve de livraison électronique (ePOD, pour *electronic proof of delivery*) est l’ensemble des données horodatées collectées au moment de la remise de la marchandise : identité du réceptionnaire, signature, photos, réserves, scans des colis et position. Associée à un suivi en temps réel, elle permet d’informer le client de l’arrivée de sa livraison, de facturer dès la remise et de défendre l’entreprise en cas de litige. Une bonne application de livraison ne se juge donc pas à sa carte animée, mais à la qualité de la preuve qu’elle produit et à sa capacité à fonctionner là où le réseau ne passe pas.

Cet article s’adresse aux transporteurs, aux distributeurs qui livrent avec leur propre flotte et aux industriels qui organisent leurs tournées : retrouvez nos autres repères pour le [secteur logistique et transport](/secteurs/logistique-transport).

## Pourquoi la preuve de livraison vaut-elle de l’argent ?

La remise de la marchandise est le moment où la responsabilité change de mains. Tout ce qui n’est pas constaté à cet instant devient difficile à prouver ensuite.

En transport routier intérieur, l’article L133-3 du Code de commerce est très strict. Comme le rappelle [CMS Francis Lefebvre](https://cms.law/fr/FRA/Publication/Avarie-ou-perte-partielle), l’action contre le transporteur pour avarie ou perte partielle n’est recevable que si le destinataire lui a notifié une protestation motivée, par acte extrajudiciaire ou lettre recommandée, dans les trois jours qui suivent la réception, jours fériés non compris. La jurisprudence admet aussi comme protestation des réserves claires et précises prises à la livraison, en présence du transporteur, et que celui-ci ne conteste pas.

Côté transporteur comme côté destinataire, la qualité des réserves est donc décisive. « Colis abîmé » griffonné sur un bon ne prouve pas grand-chose ; « palette 3 sur 5, film déchiré, deux cartons enfoncés, photos jointes, 14 h 32 » est exploitable.

La preuve de livraison a aussi un effet direct sur la trésorerie. Tant que le bon signé n’est pas revenu au bureau, souvent avec le conducteur en fin de tournée, voire en fin de semaine, la facture attend. Une ePOD transmise à la seconde où elle est signée permet de facturer le jour même et de répondre immédiatement au client qui demande « avez-vous livré ? ».

## Que doit capter l’application au moment de la livraison ?

Le tableau ci-dessous liste les données utiles, ce qu’elles prouvent et la façon de les collecter sans ralentir le conducteur.

| Donnée | Ce qu’elle prouve | Comment la capter |
| --- | --- | --- |
| Horodatage de chaque étape (arrivée, début et fin de déchargement, départ) | La chronologie, les temps d’attente facturables | Automatique, à chaque changement de statut |
| Position au moment de la remise | Le lieu de livraison | Automatique, ponctuelle (pas de suivi continu nécessaire) |
| Identité du réceptionnaire | Qui a reçu | Nom saisi ou sélectionné, fonction |
| Signature | L’acceptation de la livraison | Sur l’écran, rattachée au document affiché |
| Scans des colis ou palettes | Ce qui a été remis, unité par unité | Lecture des étiquettes logistiques, par exemple le code [SSCC GS1](https://www.gs1.org/standards/id-keys/sscc) |
| Réserves structurées | L’état constaté, les manquants | Liste de motifs, quantité concernée, commentaire |
| Photos | L’état de la marchandise et du lieu | Appareil photo intégré, photos liées à une réserve |
| Échec ou refus de livraison | Pourquoi la livraison n’a pas eu lieu | Motif obligatoire, photo, heure |

Trois principes de conception rendent ces données fiables :

1. **Structurer plutôt que laisser en texte libre.** Une réserve choisie dans une liste (avarie, manquant, emballage endommagé, retard) se compte, se filtre et se facture ; un commentaire libre ne s’exploite pas.
2. **Lier chaque photo à un objet** (une réserve, une palette, un lieu) plutôt que d’accumuler des images anonymes dans une galerie.
3. **Rendre l’événement inaltérable** une fois validé : une correction crée un nouvel événement tracé, elle n’écrase pas l’original.

## Une signature sur smartphone a-t-elle une valeur juridique ?

Oui, avec des nuances. Le [règlement eIDAS](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32014R0910) pose un principe de non-discrimination : l’effet juridique et la recevabilité d’une signature électronique comme preuve en justice ne peuvent être refusés au seul motif qu’elle se présente sous forme électronique ou qu’elle ne satisfait pas aux exigences de la signature qualifiée.

Mais recevable ne veut pas dire incontestable. Une signature tracée au doigt sur un écran est une signature électronique simple : sa force probante dépend du faisceau d’éléments qui l’entoure. D’où l’intérêt de l’associer au document exact présenté au signataire, à l’horodatage, à la position, aux photos et à un journal des événements que personne ne peut modifier après coup. C’est ce faisceau, plus que le trait de la signature, qui convaincra en cas de contestation.

![Conducteur au volant, un smartphone fixé au tableau de bord affiche l’itinéraire](/journal/transport-suivi-livraisons-temps-reel-2.webp "Le suivi en temps réel informe le client ; la preuve de livraison protège l’entreprise. Photo : Paul Hanaoka / Unsplash")

## Suivi en temps réel : informer le client sans surveiller le conducteur

Les destinataires attendent de savoir quand leur livraison arrive, pour préparer le quai, prévenir le magasinier ou être présents. Le suivi en temps réel répond à ce besoin : statut de la tournée, heure d’arrivée estimée recalculée au fil de la journée, notification quelques minutes avant l’arrivée, lien de suivi.

Ce suivi repose souvent sur la position des véhicules, donc sur des données personnelles des conducteurs. La [CNIL](https://www.cnil.fr/fr/la-geolocalisation-des-vehicules-des-salaries) encadre précisément la géolocalisation des véhicules des salariés :

- elle est admise notamment pour suivre, justifier et facturer une prestation de transport, ou pour mieux allouer les moyens ;
- elle ne doit pas servir à contrôler le respect des limitations de vitesse ni à surveiller un employé en permanence ;
- le salarié doit pouvoir désactiver la collecte en dehors de son temps de travail ;
- les données ne doivent en principe pas être conservées plus de deux mois, durée portée à un an lorsqu’elles servent à optimiser les tournées ou à prouver les interventions et qu’aucun autre moyen ne le permet ;
- les représentants du personnel doivent être informés ou consultés, et chaque salarié informé.

En pratique, cela conduit à séparer deux usages dans l’application : un suivi de position à faible durée de vie pour calculer l’heure d’arrivée, et une position ponctuelle enregistrée dans la preuve de livraison. Le client reçoit une estimation et un statut, pas la trace du véhicule.

## Quelle architecture pour une application de livraison fiable ?

Une solution de suivi et d’ePOD comporte généralement quatre éléments :

1. **L’application conducteur**, sur smartphone ou terminal durci, qui fonctionne entièrement hors connexion : liste des arrêts, scans, réserves, photos, signature, puis synchronisation dès que le réseau revient. Le choix entre application native et web app est détaillé dans notre article [application mobile native ou PWA](/journal/application-mobile-ou-pwa).
2. **Le cœur de l’application**, qui reçoit les événements, calcule les heures d’arrivée, stocke les preuves et applique les règles (relance d’une réserve, alerte sur un retard).
3. **Les connexions** avec le TMS ou l’outil de planification des tournées, l’ERP pour la facturation, éventuellement le WMS pour les retours. Elles doivent supporter les reprises : un événement reçu deux fois ne doit pas créer deux livraisons. Notre guide pour [connecter ses outils](/journal/connecter-ses-outils-api-webhooks) présente les options.
4. **L’accès client**, sous forme de notifications, de lien de suivi ou d’un [portail client](/journal/portail-client-b2b) où les destinataires retrouvent leurs preuves de livraison et ouvrent un litige.

Le mode hors ligne mérite une attention particulière : l’heure enregistrée doit être celle de l’événement réel, pas celle de la synchronisation, et l’application doit signaler clairement au conducteur ce qui n’est pas encore transmis.

## e-CMR et eFTI : la dématérialisation des documents de transport avance

Deux textes structurent la suite. Le premier est le protocole additionnel à la Convention CMR sur la lettre de voiture électronique (e-CMR), destiné au transport routier international : d’après la [collection des traités des Nations Unies](https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XI-B-11-b&chapter=11&clang=_fr), la France y a adhéré le 5 octobre 2016.

Le second est le règlement européen eFTI. Selon la [Commission européenne](https://transport.ec.europa.eu/transport-themes/logistics-and-multimodal-transport/efti-regulation_en), il s’applique pleinement le 9 juillet 2027 : à partir de cette date, les autorités des États membres doivent accepter les informations de transport partagées électroniquement par les opérateurs via des plateformes eFTI certifiées. Une application qui produit déjà des données de livraison structurées aura une longueur d’avance. Notre article sur [les applications qui complètent un WMS ou un TMS](/journal/logistique-application-transport-entrepot) revient sur ce chantier.

## Solution du marché ou application sur mesure ?

Les solutions d’ePOD du marché sont nombreuses et souvent efficaces pour des tournées standard. Le sur-mesure se justifie quand la livraison comporte des étapes propres à votre métier.

| Votre situation | Option adaptée |
| --- | --- |
| Livraison de colis standard, peu de réserves spécifiques | Module ePOD de votre TMS ou solution du marché |
| Livraisons techniques : installation, mise en service, reprise de matériel, consignes | Application sur mesure ou module sur mesure connecté au TMS |
| Plusieurs transporteurs ou sous-traitants à fédérer | Couche sur mesure qui normalise les preuves de chacun |
| Preuves de livraison au cœur de la facturation (attente, manutention, reprise) | Sur mesure, relié directement à l’ERP |

Si vos livraisons ressemblent à des interventions (pose, mise en service, enlèvement de l’ancien matériel), lisez aussi notre article sur [les applications de gestion des interventions terrain](/journal/application-gestion-interventions-terrain), qui partagent beaucoup de briques.

## Par où commencer ?

Reprenez vos dix derniers litiges de livraison et regardez ce qui a manqué pour les trancher : une photo, une heure, une réserve précise, le nom du réceptionnaire. Cette liste constitue le cahier des charges de votre preuve de livraison. Si vous voulez la transformer en application, présentez votre contexte dans notre [diagnostic de projet](/estimation) : il prend deux minutes, et nous revenons vers vous avec une première analyse.
