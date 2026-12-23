---
title: "Accessibilité numérique : ce que l’EAA change pour les entreprises"
seoTitle: "European Accessibility Act : guide entreprises"
date: 2026-10-12
updated: 2026-10-12
category: "Sécurité & conformité"
service: "applications-web"
order: 37
excerpt: "Depuis le 28 juin 2025, l’EAA impose l’accessibilité à de nombreux services en ligne. Qui est concerné, quelles règles (RGAA, WCAG 2.2) et comment s’y mettre."
tags: ["accessibilité numérique", "European Accessibility Act", "RGAA", "WCAG 2.2", "EN 301 549"]
image:
  src: "/journal/accessibilite-numerique-eaa-rgaa.webp"
  alt: "Mains posées sur une plage braille reliée à un clavier d’ordinateur"
  credit: "Compagnons"
  creditUrl: "https://unsplash.com/photos/4MoIpDcSlr4"
keyPoints:
  - "La directive européenne sur l’accessibilité (European Accessibility Act, directive (UE) 2019/882) s’applique en France depuis le 28 juin 2025 à une liste précise de produits et de services destinés aux consommateurs, dont le commerce électronique et les services bancaires."
  - "Les microentreprises prestataires de services (moins de 10 salariés et chiffre d’affaires ou total de bilan inférieur à 2 millions d’euros) sont exemptées de ces obligations ; les autres entreprises doivent rendre leurs sites et applications perceptibles, utilisables, compréhensibles et robustes."
  - "En France, la DGCCRF contrôle l’accessibilité des produits et services concernés, et une absence de conformité peut être sanctionnée par une contravention de 5e classe et une astreinte journalière."
  - "Le RGAA, référentiel français, traduit la norme européenne EN 301 549 en critères vérifiables ; les WCAG 2.2 du W3C, publiées en octobre 2023, ajoutent neuf critères utiles à intégrer dès la conception."
  - "Rendre une application accessible coûte beaucoup moins cher pendant sa conception qu’après sa mise en production : le sujet se traite dans le cadrage, les maquettes, le développement et la recette."
faq:
  - q: "Mon intranet ou mon application interne est-il concerné par l’European Accessibility Act ?"
    a: "Pas directement : l’EAA vise des produits et des services fournis aux consommateurs, comme le commerce électronique ou les services bancaires. Un outil interne reste toutefois concerné par d’autres règles, notamment l’obligation d’aménagement raisonnable du poste de travail d’un salarié en situation de handicap. Concevoir accessible dès le départ évite de devoir corriger l’outil le jour où un collaborateur en a besoin."
  - q: "Mon site B2B doit-il être conforme à l’EAA ?"
    a: "Le texte vise les services destinés aux consommateurs. Un site qui vend exclusivement à des professionnels n’entre pas dans le périmètre du commerce électronique au sens de la directive. En revanche, une plateforme mixte, ouverte aussi aux particuliers, doit l’être, et les entreprises dont le chiffre d’affaires en France dépasse 250 millions d’euros relèvent en plus d’une obligation spécifique d’accessibilité de leurs services en ligne."
  - q: "Quelle différence entre RGAA, WCAG et EN 301 549 ?"
    a: "Les WCAG sont les règles internationales du W3C pour l’accessibilité des contenus web. La norme européenne EN 301 549 les reprend et les complète pour l’ensemble des technologies de l’information. Le RGAA est la méthode française qui transforme ces exigences en critères et en tests concrets, utilisée pour auditer un site et rédiger la déclaration d’accessibilité."
  - q: "Un outil de surcouche ou un widget d’accessibilité suffit-il à être conforme ?"
    a: "Non. Ces surcouches ajoutent des réglages d’affichage, mais ne corrigent pas la structure du code : un bouton sans nom, un formulaire sans étiquette ou une navigation impossible au clavier restent des non-conformités. La conformité se joue dans le code et les contenus de l’application elle-même."
  - q: "Combien de temps faut-il pour rendre une application existante accessible ?"
    a: "Tout dépend du nombre de gabarits de pages, des composants réutilisés et de la dette d’interface accumulée. Un audit sur un échantillon représentatif de pages permet de chiffrer les corrections ; quand l’application repose sur une bibliothèque de composants partagée, corriger un composant corrige souvent des dizaines d’écrans d’un coup."
sources:
  - title: "Directive (UE) 2019/882 relative aux exigences en matière d’accessibilité applicables aux produits et services"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/eli/dir/2019/882/oj"
  - title: "Fiche d’information sur la directive européenne accessibilité des produits et services"
    publisher: "DGCCRF (via handicap.gouv.fr)"
    url: "https://handicap.gouv.fr/sites/handicap/files/2025-07/Fiche-conso-DGCCRF.pdf"
  - title: "Accessibilité numérique et handicap : entrée en vigueur de l’EAA"
    publisher: "Mon Parcours Handicap"
    url: "https://www.monparcourshandicap.gouv.fr/actualite/accessibilite-numerique-et-handicap-entree-en-vigueur-de-leaa"
  - title: "Champ d’application des obligations d’accessibilité numérique"
    publisher: "DINUM, accessibilite.numerique.gouv.fr"
    url: "https://accessibilite.numerique.gouv.fr/obligations/champ-application/"
  - title: "What’s New in WCAG 2.2"
    publisher: "W3C Web Accessibility Initiative"
    url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/"
  - title: "The WebAIM Million (2026)"
    publisher: "WebAIM"
    url: "https://webaim.org/projects/million/"
---

L’European Accessibility Act (EAA, directive (UE) 2019/882) s’applique depuis le 28 juin 2025 : les entreprises qui proposent aux consommateurs certains services, dont le commerce électronique, les services bancaires, les transports de voyageurs et les communications électroniques, doivent rendre leurs sites, applications mobiles et parcours d’achat accessibles aux personnes en situation de handicap. Seules les microentreprises prestataires de services sont exemptées. En France, la DGCCRF contrôle et peut sanctionner. Concrètement, il faut aligner ses interfaces sur la norme européenne EN 301 549, que le référentiel français RGAA décline en critères vérifiables.

Ce guide fait le point sur le périmètre réel du texte, souvent mal compris, puis sur la façon d’intégrer l’accessibilité dans un projet d’application sans en faire un chantier interminable.

## Qui est concerné par l’European Accessibility Act ?

La directive ne vise pas « tous les sites web ». Elle dresse une liste fermée de produits et de services. Pour les services, la [fiche d’information de la DGCCRF](https://handicap.gouv.fr/sites/handicap/files/2025-07/Fiche-conso-DGCCRF.pdf) retient :

- les services de communications électroniques (téléphonie fixe ou mobile) ;
- l’accès aux services de médias audiovisuels, comme la vidéo à la demande par abonnement ;
- les services de transport de voyageurs (aérien, ferroviaire, autocar, métro, tramway, voie navigable) : sites, applications mobiles, billetterie, information en temps réel, bornes ;
- les services bancaires aux consommateurs : crédit, services de paiement, comptes, monnaie électronique ;
- le commerce électronique.

Côté produits, le texte couvre notamment les ordinateurs, smartphones, tablettes, terminaux de paiement, bornes libre-service et liseuses.

Le point décisif est le **destinataire** : l’EAA protège les consommateurs. Une boutique en ligne grand public, un espace client bancaire ou un tunnel de réservation sont dans le périmètre. Un extranet réservé à des clients professionnels ou un outil interne ne le sont pas, au titre de cette directive.

### Les exemptions et périodes de transition

Trois cas permettent d’échapper à tout ou partie des obligations, selon la DGCCRF :

| Situation | Effet | Ce qu’il faut pouvoir montrer |
| --- | --- | --- |
| Microentreprise prestataire de services (moins de 10 salariés, chiffre d’affaires ou total de bilan inférieur à 2 millions d’euros) | Aucune obligation d’accessibilité pour ses services | Les données sociales et financières |
| Mise en conformité qui modifierait fondamentalement la nature du service | Exemption pour l’exigence concernée | Une évaluation documentée |
| Charge disproportionnée pour l’opérateur | Exemption, selon des critères fixés par la réglementation | Une évaluation documentée, à réviser |
| Contrat de service conclu avant le 28 juin 2025 | Il s’applique sans modification jusqu’à son terme | Au plus tard jusqu’au 28 juin 2030 |

Attention au piège de la « charge disproportionnée » : c’est une exception à démontrer, au cas par cas, pas une dispense générale. Le site officiel de la DINUM rappelle d’ailleurs, pour les services soumis à la loi française, que cette dérogation s’invoque [fonctionnalité par fonctionnalité](https://accessibilite.numerique.gouv.fr/obligations/champ-application/) et n’exempte pas de publier une déclaration d’accessibilité.

### Et les grandes entreprises, même en B2B ?

Indépendamment de l’EAA, l’article 47 de la loi du 11 février 2005 impose l’accessibilité des services de communication au public en ligne aux entreprises dont le chiffre d’affaires moyen réalisé en France dépasse 250 millions d’euros sur les trois derniers exercices. Pour ces ETI et grands groupes, la question « suis-je dans le périmètre de l’EAA ? » est donc secondaire : leurs sites sont concernés dans tous les cas.

## Que faut-il concrètement rendre accessible ?

Un service accessible permet à une personne en situation de handicap de le percevoir, de l’utiliser, de le comprendre et de le commander, y compris avec des technologies d’assistance : lecteur d’écran, plage braille, commande vocale, navigation au seul clavier, zoom. La DGCCRF reprend les quatre principes des règles internationales :

1. **Perceptible** : un équivalent textuel pour chaque image utile, des vidéos sous-titrées, des contrastes suffisants, un contenu qui reste lisible quand on l’agrandit.
2. **Utilisable** : toutes les fonctions accessibles au clavier, un ordre de navigation logique, assez de temps pour remplir un formulaire, aucun contenu clignotant dangereux.
3. **Compréhensible** : des pages au comportement prévisible, des libellés explicites, une aide à la correction des erreurs de saisie.
4. **Robuste** : un code propre et standard, compatible avec les technologies d’assistance actuelles et futures.

S’y ajoutent deux obligations souvent oubliées : fournir une **information accessible sur l’accessibilité du service** lui-même, et des **services d’assistance** (centre d’appels, support) capables de répondre sur ces sujets par des moyens de communication accessibles.

## RGAA, WCAG 2.2, EN 301 549 : quelle référence suivre ?

Trois référentiels coexistent et s’emboîtent :

| Référentiel | Origine | Rôle | Version à connaître |
| --- | --- | --- | --- |
| WCAG | W3C, international | Les règles de base pour les contenus web, en trois niveaux (A, AA, AAA) | 2.2, recommandation d’octobre 2023 |
| EN 301 549 | Normalisation européenne | La norme qui donne la présomption de conformité aux exigences européennes, au-delà du seul web | V3.2.1, citée par la DGCCRF |
| RGAA | État français (DINUM) | La méthode d’audit : critères, tests, déclaration d’accessibilité | 4.1.2, une version 5 annoncée pour fin 2026 |

En pratique, une équipe projet travaille avec le niveau AA des WCAG comme objectif de conception et avec le RGAA comme grille de contrôle. Les [WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) ont ajouté neuf critères, dont plusieurs changent directement la conception d’une application métier :

- **taille minimale des cibles cliquables** (2.5.8, niveau AA) : fini les icônes de 12 pixels dans les tableaux de données ;
- **alternative aux glisser-déposer** (2.5.7, AA) : un planning ou un tableau kanban doit aussi être utilisable sans faire glisser ;
- **focus non masqué** (2.4.11, AA) : un bandeau collant ou une fenêtre ne doit pas cacher l’élément actif ;
- **saisie redondante** (3.3.7, A) : ne pas redemander une information déjà fournie dans le même parcours ;
- **authentification accessible** (3.3.8, AA) : pas de test cognitif imposé pour se connecter, le copier-coller du mot de passe doit fonctionner.

Viser les WCAG 2.2 dès aujourd’hui coûte à peine plus que viser les 2.1 et évite une remise à niveau quand les référentiels de contrôle les intégreront.

![Mains sur le clavier d’un ordinateur portable, navigation sans souris](/journal/accessibilite-numerique-eaa-rgaa-2.webp "Une application doit pouvoir s’utiliser entièrement au clavier. Photo : Glenn Carstens-Peters / Unsplash")

## Où en sont les sites aujourd’hui ?

Le constat est sévère. L’étude annuelle [WebAIM Million](https://webaim.org/projects/million/), qui analyse automatiquement les pages d’accueil du million de sites les plus visités, relève en 2026 des erreurs WCAG détectables sur 95,9 % d’entre elles. Les plus fréquentes sont aussi les plus simples à corriger :

- textes au contraste insuffisant (83,9 % des pages) ;
- images sans texte alternatif (53,1 %) ;
- champs de formulaire sans étiquette (51 %) ;
- liens vides (46,3 %) et boutons vides (30,6 %).

Deux enseignements pour une PME ou une ETI. D’abord, l’essentiel des défauts vient de quelques composants répétés partout : corriger le bouton, le champ et la carte produit de la bibliothèque d’interface corrige des centaines d’occurrences. Ensuite, un outil automatique ne repère qu’une partie des problèmes ; l’ordre de lecture, la pertinence d’un texte alternatif ou la logique d’un parcours exigent un contrôle humain.

## Que risque une entreprise qui ne s’y conforme pas ?

La DGCCRF contrôle les produits et services concernés, en coordination avec l’Arcom, l’Arcep, la Banque de France, l’ACPR et l’AMF selon les secteurs. Les consommateurs peuvent signaler un manquement sur SignalConso. Selon [Mon Parcours Handicap](https://www.monparcourshandicap.gouv.fr/actualite/accessibilite-numerique-et-handicap-entree-en-vigueur-de-leaa), le site d’information de l’État, les manquements exposent à :

- des amendes pouvant atteindre 7 500 € au titre des contraventions de 5e classe ;
- une astreinte de 3 000 € par jour, plafonnée à 300 000 €, pour contraindre à la mise en conformité.

Le risque commercial est plus immédiat que la sanction. Un tunnel de commande inutilisable au clavier ou avec un lecteur d’écran fait perdre des ventes, et l’accessibilité figure de plus en plus souvent dans les cahiers des charges des grands comptes et des acheteurs publics. Elle profite enfin à tous : contrastes lisibles en extérieur, formulaires clairs, navigation rapide au clavier pour les utilisateurs intensifs.

## Comment intégrer l’accessibilité dans un projet d’application ?

L’accessibilité se traite comme la sécurité : elle coûte peu quand elle est prévue, cher quand elle est rattrapée. Voici comment nous l’intégrons à chaque étape d’un projet d’[application web sur mesure](/services/applications-web).

### Au cadrage

- Identifier si le service entre dans le périmètre de l’EAA ou de l’article 47, et fixer la cible (WCAG 2.2 niveau AA dans la plupart des cas).
- Inscrire l’exigence dans le cahier des charges, avec la grille de contrôle retenue ; notre [modèle de cahier des charges](/ressources/cahier-des-charges) prévoit une rubrique dédiée.
- Repérer les parcours critiques : inscription, connexion, commande, paiement, contact.

### En conception

- Choisir une palette dont les contrastes sont vérifiés dès la charte, pas après.
- Prévoir des alternatives aux interactions complexes (glisser-déposer, graphiques, cartes).
- Rédiger des libellés et des messages d’erreur explicites ; c’est aussi un sujet d’[ergonomie des applications métier](/journal/ux-applications-metier).

### En développement

- Construire une bibliothèque de composants accessibles une fois pour toutes : boutons, champs, fenêtres modales, tableaux, menus.
- Utiliser le HTML standard plutôt que des éléments réinventés, et réserver les attributs ARIA aux cas où le HTML ne suffit pas.
- Ajouter des tests automatiques d’accessibilité dans la chaîne d’intégration, pour bloquer les régressions.

### En recette et après la mise en production

- Tester les parcours critiques au clavier et avec un lecteur d’écran, en plus des outils automatiques ; c’est une ligne à part entière du [cahier de recette](/journal/recette-application-web).
- Faire réaliser un audit RGAA sur un échantillon de pages, publier la déclaration d’accessibilité et un moyen de contact pour signaler un défaut.
- Maintenir le niveau dans le temps : chaque nouvelle fonctionnalité passe les mêmes contrôles.

## Par où commencer si votre service est déjà en ligne ?

Pour une application existante, la démarche la plus efficace tient en cinq étapes :

1. **Qualifier le périmètre** : quels services sont destinés aux consommateurs, quelle est votre taille, quels contrats sont antérieurs au 28 juin 2025.
2. **Auditer un échantillon représentatif** : un exemplaire de chaque gabarit de page et les parcours critiques, plutôt que tout le site.
3. **Prioriser par impact** : un défaut bloquant sur le paiement passe avant un contraste imparfait sur une page d’archives.
4. **Corriger à la source** : les composants partagés et les gabarits d’abord, les contenus ensuite (textes alternatifs, titres, documents téléchargeables).
5. **Documenter** : déclaration d’accessibilité, évaluation écrite en cas de charge disproportionnée invoquée, plan de mise en conformité daté.

Si l’audit révèle une interface trop ancienne pour être corrigée raisonnablement, la question devient celle d’une [modernisation progressive](/journal/moderniser-application-historique), parcours par parcours, plutôt que d’une refonte d’un bloc.

Vous lancez une application ou un [portail client](/services/intranet-extranet) et vous voulez l’accessibilité intégrée dès le départ, ou vous devez évaluer un service existant ? Décrivez votre situation dans notre [diagnostic de projet](/estimation) : nous revenons vers vous avec une première analyse du périmètre et des priorités.
