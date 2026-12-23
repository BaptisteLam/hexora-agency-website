---
title: "BTP : du devis à la facturation de situation dans un même outil"
seoTitle: "BTP : devis, métrés et situations de travaux"
date: 2026-10-13
updated: 2026-10-13
category: "Secteurs"
service: "erp"
order: 100
excerpt: "Métrés, devis, avenants, situations, retenue de garantie, révision de prix : comment relier toute la chaîne commerciale et financière d’un chantier sans ressaisie."
tags: ["devis BTP", "situation de travaux", "métrés", "retenue de garantie", "facturation BTP"]
image:
  src: "/journal/btp-devis-metres-application.webp"
  alt: "Un conducteur de travaux de dos consulte un plan papier sur un chantier en cours"
  credit: "GN Group"
  creditUrl: "https://unsplash.com/photos/9gCRnfwSkwo"
keyPoints:
  - "Dans le BTP, la chaîne commerciale et financière d’un chantier va du métré au devis, puis au marché signé, aux avenants, aux situations mensuelles et au décompte final : chaque rupture entre outils crée ressaisies, oublis de facturation et marges inconnues."
  - "Une situation de travaux est une facture d’acompte établie d’après l’avancement cumulé de chaque poste du marché, dont on déduit ce qui a déjà été facturé."
  - "En marché privé, la retenue de garantie est plafonnée à 5 % des acomptes par la loi du 16 juillet 1971 et peut être remplacée par une caution ; elle est libérée un an après la réception, sauf opposition motivée du maître d’ouvrage."
  - "Pour les sous-traitants du bâtiment, la TVA est autoliquidée par le donneur d’ordre pour les contrats conclus depuis le 1er janvier 2014, et la facture porte la mention « autoliquidation »."
  - "Un outil unique ne veut pas dire un outil qui fait tout : l’essentiel est que le devis, les situations et le suivi de chantier partagent les mêmes postes, et que la comptabilité et la plateforme de facturation électronique soient alimentées sans ressaisie."
faq:
  - q: "Quelle différence entre une situation de travaux et une facture classique ?"
    a: "Une facture classique porte sur une prestation terminée. Une situation de travaux est une facture d’acompte périodique, souvent mensuelle, calculée sur l’avancement cumulé de chaque poste du marché : on facture la différence entre le cumul à date et le cumul déjà facturé. Le solde est arrêté à la fin du chantier par un décompte final."
  - q: "Comment gérer la révision de prix dans les situations ?"
    a: "Le marché fixe une formule de révision, généralement fondée sur des index publiés par l’Insee (index BT pour le bâtiment, TP pour les travaux publics). L’outil doit stocker la formule, récupérer les index publiés et calculer l’effet de la révision sur chaque situation, avec une valeur provisoire tant que l’index du mois n’est pas paru."
  - q: "Peut-on faire les métrés directement depuis la maquette numérique ?"
    a: "Quand une maquette numérique de qualité est disponible, on peut en extraire des quantités par type d’ouvrage, ce qui accélère le métré. Il faut toutefois contrôler ces quantités, car la maquette ne contient pas toujours le niveau de détail nécessaire au chiffrage, et garder la possibilité de métrer sur plan quand elle n’existe pas."
  - q: "Faut-il remplacer son ERP ou sa comptabilité pour gérer les situations ?"
    a: "Rarement. Le besoin porte surtout sur la partie commerciale et chantier : bibliothèque d’ouvrages, devis, avenants, situations. Ces données peuvent ensuite alimenter la comptabilité existante, par exemple Sage ou Pennylane, par une intégration plutôt que par une ressaisie."
  - q: "La facturation électronique change-t-elle quelque chose pour les situations de travaux ?"
    a: "Oui : les situations émises entre entreprises assujetties à la TVA en France entrent dans le champ de la réforme, avec ses nouvelles mentions et le passage par une plateforme agréée selon le calendrier applicable à l’entreprise. Un outil qui produit déjà des situations structurées, avec le SIREN du client et le détail des postes, facilite beaucoup la transition."
sources:
  - title: "Focus sur la retenue de garantie en matière de travaux"
    publisher: "BJA Avocats"
    url: "https://www.bjavocat.com/2023/02/01/focus-sur-la-retenue-de-garantie-en-matiere-de-travaux/"
  - title: "Autoliquidation de la TVA dans la sous-traitance du bâtiment"
    publisher: "CAPEB"
    url: "https://www.capeb.fr/actualites/autoliquidation-de-la-tva"
  - title: "L’Insee réduit les délais de production des index Bâtiment, Travaux publics et divers de la construction"
    publisher: "Insee"
    url: "https://www.insee.fr/fr/information/6325913"
  - title: "CCAG Travaux 2021, article 12 : modalités de règlement des comptes"
    publisher: "marche-public.fr"
    url: "https://www.marche-public.fr/CCAG-travaux2021/12-modalites-reglement-comptes.htm"
  - title: "CCAG Travaux : le paiement des situations mensuelles"
    publisher: "Fédération Française du Bâtiment"
    url: "https://www.ffbatiment.fr/gestion-entreprise/passer-executer-un-marche/facturation-paiement/dossier-ba/ccag-travaux-paiement-situations-mensuelles"
  - title: "Délais de paiement entre entreprises"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23211"
---

Dans le BTP, la chaîne commerciale et financière d’un chantier va du métré au devis, puis au marché signé, aux avenants, aux situations de travaux mensuelles et enfin au décompte final. Quand chaque étape vit dans un outil différent, souvent un tableur, l’entreprise ressaisit, oublie de facturer des travaux supplémentaires et ne connaît sa marge réelle qu’à la clôture. Réunir cette chaîne dans un même outil, ou dans des outils qui partagent exactement les mêmes postes, est l’un des projets les plus rentables pour une entreprise de travaux. Cet article explique ce que cet outil doit gérer, règles comprises.

Il s’adresse aux dirigeants, directeurs administratifs et financiers et responsables d’études de prix des PME et ETI du [bâtiment et des travaux publics](/secteurs/btp).

## Pourquoi la chaîne devis-facturation se casse-t-elle si souvent ?

Le parcours type d’une affaire dans une entreprise de second œuvre ou de gros œuvre ressemble souvent à ceci : le métré est fait sur plan dans un tableur, le devis est édité dans un outil de devis, le marché signé est classé en PDF, les avenants sont négociés par e-mail, les situations sont recalculées chaque mois dans un nouveau tableur, puis ressaisies en comptabilité.

Chaque passage d’un outil à l’autre produit les mêmes effets :

- **des postes qui ne correspondent plus** entre le devis, le marché et les situations ;
- **des travaux supplémentaires réalisés mais jamais facturés**, faute d’avenant formalisé à temps ;
- **des retenues de garantie oubliées** au moment de leur libération ;
- **une marge connue trop tard**, parce que les coûts du chantier ne sont jamais rapprochés des postes vendus.

## Du métré au devis : bâtir sur une bibliothèque d’ouvrages

Le métré est le relevé des quantités d’ouvrages à réaliser (mètres carrés de cloison, mètres linéaires de réseau, nombre d’équipements), établi à partir des plans ou de la maquette numérique. Le devis valorise ces quantités à partir d’une **bibliothèque d’ouvrages** : pour chaque ouvrage, la composition en matériaux, main-d’œuvre et matériel, qui donne le déboursé sec, auquel s’appliquent frais de chantier, frais généraux et marge.

C’est cette bibliothèque qui fait la valeur de l’entreprise : elle contient des années de savoir-faire sur les rendements réels des équipes. Un outil de devis bien conçu permet de :

1. **Maintenir la bibliothèque** : prix des fournisseurs mis à jour, rendements corrigés à partir des chantiers terminés ;
2. **Métrer de façon traçable** : chaque quantité garde sa provenance (plan, niveau, zone), pour pouvoir la contrôler et la justifier ;
3. **Produire des variantes** sans dupliquer tout le devis ;
4. **Structurer le devis en postes** qui serviront tels quels pour le marché, les situations et le suivi de chantier.

Ce dernier point est le plus important. Si les postes du devis ne sont pas ceux sur lesquels on mesure l’avancement et les coûts, aucune comparaison n’est possible ensuite.

## Comment fonctionne une situation de travaux ?

Une situation de travaux est une facture d’acompte établie d’après l’avancement cumulé de chaque poste du marché. Le principe est toujours le même : on mesure le cumul réalisé à date, on en déduit ce qui a déjà été facturé, et on applique les retenues et révisions prévues par le contrat. Prenons un exemple hypothétique de lot plâtrerie à trois postes :

| Poste du marché | Avancement cumulé à fin du mois précédent | Avancement cumulé à fin du mois | Part du poste facturée ce mois |
| --- | --- | --- | --- |
| Cloisons séparatives | 40 % | 70 % | 30 % |
| Doublages | 20 % | 50 % | 30 % |
| Faux plafonds | 0 % | 10 % | 10 % |
| Avenant 1 : cloisons supplémentaires | 0 % | 100 % | 100 % |

L’outil calcule ensuite le montant de la situation à partir des montants du marché et applique les règles décrites plus bas. Travailler en cumul plutôt qu’en montant du mois a un avantage majeur : une erreur d’appréciation un mois donné se corrige automatiquement le mois suivant.

En marchés publics, le principe est le même avec un formalisme précis. Selon l’article 12 du [CCAG Travaux 2021](https://www.marche-public.fr/CCAG-travaux2021/12-modalites-reglement-comptes.htm), le titulaire remet avant la fin de chaque mois sa demande de paiement au maître d’œuvre sous la forme d’un projet de décompte, établi à partir des prix initiaux du marché, sans actualisation ni révision et hors TVA. Le maître d’œuvre en tire ensuite un état d’acompte qui fait apparaître notamment la TVA, les pénalités, l’effet de la révision des prix et les retenues. La [Fédération Française du Bâtiment](https://www.ffbatiment.fr/gestion-entreprise/passer-executer-un-marche/facturation-paiement/dossier-ba/ccag-travaux-paiement-situations-mensuelles) détaille ce circuit.

![Plans d’architecte imprimés étalés sur une table](/journal/btp-devis-metres-application-2.webp "Les postes du devis doivent rester ceux de la situation et du suivi de chantier. Photo : Marina Zvada / Unsplash")

## Les règles qui compliquent la facture, et que l’outil doit porter

Ce sont ces règles qui rendent les tableurs fragiles : elles s’appliquent à chaque situation, varient d’un marché à l’autre et ne pardonnent pas l’oubli.

| Règle | Ce qu’elle impose | Ce que l’outil doit faire |
| --- | --- | --- |
| Retenue de garantie (marchés privés) | Au plus 5 % des acomptes, consignée ou remplacée par une caution, libérée un an après la réception sauf opposition | Calculer la retenue, suivre caution ou consignation, alerter à l’échéance de libération |
| Révision de prix | Formule contractuelle fondée sur des index, souvent BT ou TP | Stocker la formule, récupérer les index, calculer une valeur provisoire puis définitive |
| Autoliquidation de la TVA en sous-traitance | Le donneur d’ordre acquitte la TVA, la facture du sous-traitant porte la mention « autoliquidation » | Appliquer automatiquement le bon régime selon le contrat |
| Délais de paiement | Délais légaux maximaux et conditions du contrat | Calculer l’échéance de chaque situation et suivre les retards |
| Facturation électronique | Format structuré, nouvelles mentions, plateforme agréée | Produire des situations structurées et récupérer leurs statuts |

Quelques précisions sourcées. Sur la retenue de garantie, la loi du 16 juillet 1971 limite la retenue à 5 % du montant des acomptes ; comme l’explique [BJA Avocats](https://www.bjavocat.com/2023/02/01/focus-sur-la-retenue-de-garantie-en-matiere-de-travaux/), elle doit être prévue au contrat, consignée ou remplacée par une caution, et elle est libérée un an après la réception, sauf opposition motivée du maître d’ouvrage. Sur la TVA, la [CAPEB](https://www.capeb.fr/actualites/autoliquidation-de-la-tva) rappelle que l’autoliquidation s’applique aux contrats de sous-traitance conclus à compter du 1er janvier 2014. Sur la révision de prix, l’[Insee](https://www.insee.fr/fr/information/6325913) publie les index bâtiment et travaux publics environ 45 jours après la fin du mois concerné : il faut donc souvent facturer avec un index provisoire, puis régulariser. Enfin, les [délais de paiement entre entreprises](https://entreprendre.service-public.gouv.fr/vosdroits/F23211) sont plafonnés par la loi, et la [réforme de la facturation électronique](/journal/facturation-electronique-2026-pme-eti) s’applique aussi aux situations.

## Avenants, travaux supplémentaires et marge réelle

La marge d’un chantier se perd rarement dans le chiffrage initial. Elle se perd dans les travaux supplémentaires exécutés sur simple demande orale, dans les avenants signés trop tard et dans les dépassements qui ne sont vus qu’à la clôture.

Un outil unique traite ces trois points en reliant les mêmes postes :

- **Les travaux supplémentaires** sont saisis dès la demande, sur le chantier, et deviennent un devis d’avenant en quelques clics ;
- **L’avenant signé** s’ajoute aux postes du marché et apparaît automatiquement dans la situation suivante ;
- **Les coûts réels** (heures, achats, sous-traitance, matériel) sont rapprochés des postes vendus au fil de l’eau, ce qui donne une marge à date, pas seulement une marge finale.

Les heures et les constats du terrain viennent idéalement d’une application de chantier. Notre article sur [l’application de suivi de chantier](/journal/btp-application-suivi-de-chantier) détaille cette partie ; l’enjeu ici est que les deux outils parlent des mêmes postes.

## Solution du marché ou outil sur mesure ?

Il existe de nombreuses solutions du marché de devis et facturation pour le BTP, souvent bien adaptées aux artisans et aux petites entreprises aux affaires simples. Le sur-mesure se justifie dans d’autres cas.

| Votre situation | Option adaptée |
| --- | --- |
| Petits chantiers, devis courts, peu de situations | Solution du marché spécialisée BTP |
| Bibliothèque d’ouvrages propre à un métier pointu, méthodes de chiffrage spécifiques | Outil sur mesure, ou solution du marché complétée par un module de chiffrage sur mesure |
| Marchés publics et privés, sous-traitance, cotraitance, plusieurs sociétés | Outil sur mesure relié à la comptabilité existante |
| ERP déjà en place pour les achats et la comptabilité | Modules sur mesure intégrés à l’ERP, approche [modulaire](/journal/erp-pme-approche-modulaire) |

Dans les cas complexes, la bonne architecture est rarement un outil qui remplace tout. C’est un [ERP ou back-office sur mesure](/services/erp) centré sur la chaîne affaire (bibliothèque, devis, marché, avenants, situations, marge), connecté à l’application de chantier, à la comptabilité, par exemple [Sage](/integrations/sage), et à la plateforme de facturation électronique.

## Comment démarrer ?

1. **Reprenez trois chantiers récents** et retracez le parcours de chaque poste, du métré au dernier décompte : chaque ressaisie et chaque écart est un besoin.
2. **Normalisez la structure de vos postes** pour qu’elle serve à la fois au devis, aux situations et au suivi des coûts.
3. **Listez les règles contractuelles** que vous appliquez réellement : retenues, révisions, cautions, sous-traitance, pénalités.
4. **Commencez par les situations** si c’est là que le temps et l’argent se perdent, ou par la bibliothèque d’ouvrages si c’est le chiffrage qui bloque.

Vous voulez savoir quelle partie de votre chaîne mérite d’être outillée en premier ? Présentez votre entreprise et vos chantiers dans notre [diagnostic de projet](/estimation) : il prend deux minutes, et nous revenons vers vous avec une première analyse.
