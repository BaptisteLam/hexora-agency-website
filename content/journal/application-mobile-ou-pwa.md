---
title: "Application mobile native ou PWA : comment choisir pour votre entreprise"
seoTitle: "Application mobile native ou PWA : comment choisir"
date: 2026-10-12
updated: 2026-10-12
category: "Outils métier"
service: "applications-web"
order: 25
excerpt: "Natif, multiplateforme ou web app installable (PWA) : la grille de décision selon vos utilisateurs, le hors-ligne, le matériel, les stores et la maintenance."
tags: ["PWA", "application mobile", "web app", "application native", "application terrain"]
image:
  src: "/journal/application-mobile-ou-pwa.webp"
  alt: "Une main tient un smartphone affichant un tableau de bord, devant un ordinateur de bureau et un portable"
  credit: "Balázs Kétyi"
  creditUrl: "https://unsplash.com/photos/sScmok4Iq1o"
keyPoints:
  - "Une PWA (progressive web app) est une application web installable sur l’écran d’accueil, capable de fonctionner hors connexion, développée une seule fois pour tous les appareils."
  - "Une application native est développée spécifiquement pour iOS et Android, distribuée par les stores, et accède à l’ensemble des fonctions du téléphone."
  - "Pour une application métier interne (terrain, entrepôt, chantier, commerciaux), la PWA est souvent le meilleur choix : un seul code, des mises à jour instantanées, aucune validation de store."
  - "Le natif s’impose quand l’application dépend de fonctions matérielles avancées, d’un usage intensif en arrière-plan, ou d’une présence dans les stores pour toucher le grand public."
  - "Depuis iOS et iPadOS 16.4, les web apps ajoutées à l’écran d’accueil peuvent recevoir des notifications push, ce qui a levé l’un des principaux freins aux PWA."
faq:
  - q: "Une PWA fonctionne-t-elle sur iPhone ?"
    a: "Oui. Une PWA s’ouvre dans Safari et peut être ajoutée à l’écran d’accueil. Depuis iOS 16.4, ces web apps installées peuvent aussi recevoir des notifications push, à condition que l’utilisateur l’accepte après une action explicite. Certaines API web avancées restent toutefois moins bien prises en charge sur iPhone que sur Android : il faut vérifier chaque fonction nécessaire."
  - q: "Peut-on publier une PWA sur l’App Store ou Google Play ?"
    a: "C’est possible en l’emballant dans une coque native, mais Apple rappelle dans ses règles de validation qu’une application doit apporter plus qu’un site web reconditionné. Pour une application interne, la question ne se pose généralement pas : la distribution par simple lien, sans store, est un avantage de la PWA."
  - q: "Une PWA fonctionne-t-elle sans réseau ?"
    a: "Oui, si elle a été conçue pour. Grâce aux service workers, une PWA peut garder en cache ses écrans et une partie des données, enregistrer les saisies faites hors connexion et les synchroniser au retour du réseau. Cela demande une conception soignée de la synchronisation et de la gestion des conflits."
  - q: "Le multiplateforme (React Native, Flutter) est-il un bon compromis ?"
    a: "Souvent, quand une application installée depuis les stores est nécessaire. Ces technologies produisent des applications distribuées par les stores à partir d’un code largement commun pour iOS et Android. Elles restent soumises aux validations des stores et aux mises à jour des deux plateformes, et ne remplacent pas l’application web si les mêmes écrans doivent aussi être utilisés au bureau."
  - q: "Combien de temps faut-il pour publier une mise à jour ?"
    a: "Pour une PWA, la mise à jour est disponible dès sa mise en ligne, au prochain chargement de l’application. Pour une application native ou multiplateforme, il faut soumettre la nouvelle version aux stores, attendre la validation, puis que les utilisateurs l’installent, ce qui oblige à gérer plusieurs versions en parallèle."
sources:
  - title: "Progressive web apps"
    publisher: "MDN Web Docs"
    url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps"
  - title: "What are Progressive Web Apps?"
    publisher: "web.dev (Google)"
    url: "https://web.dev/articles/what-are-pwas"
  - title: "Web Push for Web Apps on iOS and iPadOS"
    publisher: "WebKit"
    url: "https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/"
  - title: "App Review Guidelines"
    publisher: "Apple Developer"
    url: "https://developer.apple.com/app-store/review/guidelines/"
  - title: "Web Bluetooth API"
    publisher: "MDN Web Docs"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API"
---

Une application native est développée spécifiquement pour iOS et Android et distribuée par les stores ; une PWA (progressive web app) est une application web installable sur l’écran d’accueil, capable de fonctionner hors connexion, développée une seule fois pour tous les appareils. Pour la majorité des applications métier internes (équipes terrain, entrepôt, chantier, commerciaux), la PWA est le choix le plus simple et le plus économe en maintenance. Le natif s’impose quand l’application dépend de fonctions matérielles avancées, d’un fonctionnement intensif en arrière-plan ou d’une visibilité dans les stores auprès du grand public.

Ce guide pose les définitions, puis propose une grille de décision fondée sur vos usages réels plutôt que sur les modes technologiques.

## Native, multiplateforme, PWA : de quoi parle-t-on ?

Trois grandes familles se partagent le terrain, et la frontière entre elles est plus fine qu’on ne le croit.

- **L’application native** est écrite dans les langages propres à chaque plateforme (Swift pour iOS, Kotlin pour Android). Elle accède à toutes les fonctions du téléphone et offre l’expérience la plus intégrée, au prix de deux bases de code à développer et maintenir.
- **L’application multiplateforme** (React Native, Flutter) produit des applications installables depuis les stores à partir d’un code largement commun. C’est le compromis le plus répandu quand une présence dans les stores est nécessaire.
- **La PWA** est, selon la définition de [MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps), une application construite avec les technologies du web mais qui offre une expérience comparable à celle d’une application propre à une plateforme. Comme un site, elle fonctionne sur tous les appareils à partir d’un seul code ; comme une application, elle peut être installée, fonctionner hors connexion et s’intégrer à l’appareil.

Concrètement, une PWA s’ouvre d’abord dans le navigateur, puis l’utilisateur l’ajoute à son écran d’accueil. Elle se lance alors dans sa propre fenêtre, sans barre d’adresse, avec son icône, comme n’importe quelle application. Google résume l’ambition sur [web.dev](https://web.dev/articles/what-are-pwas) : toucher n’importe quel utilisateur, sur n’importe quel appareil, avec une seule base de code.

## Que sait faire une PWA en 2026 ?

Les capacités du web ont beaucoup progressé, et une partie des objections d’il y a quelques années ne tiennent plus.

**Ce qui fonctionne bien sur les navigateurs actuels :**

- l’installation sur l’écran d’accueil et le lancement en plein écran ;
- le **fonctionnement hors connexion** grâce aux service workers, des scripts qui s’exécutent en arrière-plan et interceptent les requêtes réseau ;
- l’appareil photo, la lecture de codes-barres et de QR codes via la caméra, la géolocalisation, les fichiers ;
- les **notifications push**, y compris sur iPhone : depuis iOS et iPadOS 16.4, comme l’a annoncé l’équipe [WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), une web app ajoutée à l’écran d’accueil peut demander l’autorisation d’envoyer des notifications, à condition que la demande fasse suite à une action explicite de l’utilisateur.

**Ce qui reste limité ou inégal :**

- certaines API matérielles, comme [Web Bluetooth](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API), que MDN classe comme expérimentale et non disponible dans plusieurs des navigateurs les plus utilisés ;
- les traitements longs en arrière-plan quand l’application est fermée (suivi GPS continu, synchronisation lourde) ;
- l’intégration fine au système : widgets, raccourcis avancés, interactions avec d’autres applications installées.

La règle pratique : listez les fonctions dont votre application a réellement besoin, puis vérifiez chacune sur les appareils de vos utilisateurs, en particulier sur iPhone.

![Une personne utilise son smartphone dans un bureau, un ordinateur portable en arrière-plan](/journal/application-mobile-ou-pwa-2.webp "Pour une application métier, l’essentiel est que l’outil soit disponible là où le travail se fait. Photo : Jonas Leupe / Unsplash")

## Comment choisir : la grille de décision

Le bon choix dépend de cinq questions : qui sont les utilisateurs, comment ils reçoivent l’application, de quelles fonctions de l’appareil elle a besoin, dans quelles conditions de réseau elle est utilisée, et qui la maintiendra.

| Critère | PWA | Multiplateforme | Native |
| --- | --- | --- | --- |
| Utilisateurs | Salariés, partenaires, clients B2B | Grand public ou B2B exigeant une app de store | Grand public, usage quotidien intensif |
| Distribution | Un lien, aucune validation | Stores (validation Apple et Google) | Stores (validation Apple et Google) |
| Mises à jour | Immédiates pour tous | Via les stores, versions multiples en circulation | Via les stores, versions multiples en circulation |
| Hors connexion | Oui, à concevoir avec soin | Oui | Oui |
| Fonctions matérielles avancées | Limitées et variables selon le navigateur | Larges, via des modules | Complètes |
| Bases de code | Une, partagée avec la version bureau | Une pour le mobile, une pour le web | Deux pour le mobile, une pour le web |
| Effort de maintenance | Le plus faible | Intermédiaire | Le plus élevé |

Deux critères pèsent souvent plus que les autres dans une PME ou une ETI.

**La version bureau.** Une application métier est rarement uniquement mobile : le technicien saisit sur son téléphone, mais le planificateur, le responsable qualité et la comptabilité travaillent sur grand écran. Avec une PWA, c’est la même [application web](/services/applications-web), avec une interface adaptée à chaque écran. Avec du natif, il faut développer et maintenir une application web à côté.

**La distribution.** Pour une application interne, passer par les stores est une contrainte plus qu’un avantage : comptes développeurs, validations, publication privée ou gestion de flotte. Apple rappelle d’ailleurs dans ses [règles de validation](https://developer.apple.com/app-store/review/guidelines/) (section 4.2) qu’une application doit apporter des fonctionnalités, des contenus et une interface qui la placent au-dessus d’un simple site web reconditionné. Une PWA se distribue par un lien ou un QR code, et chaque mise en ligne profite immédiatement à tous les utilisateurs.

## Dans quels cas la PWA est-elle le bon choix ?

La PWA est particulièrement adaptée aux situations suivantes :

- **Les applications terrain** : bons d’intervention, rapports de visite, états des lieux, relevés. C’est le cas typique d’une [application de gestion des interventions](/journal/application-gestion-interventions-terrain), où l’essentiel est la saisie rapide, la photo, la signature du client et le hors-ligne.
- **Le suivi de chantier**, avec des équipes qui changent souvent et des téléphones personnels ou de chantier hétérogènes, comme nous le détaillons pour le [BTP](/journal/btp-application-suivi-de-chantier).
- **L’entrepôt et la logistique** : préparation, réception, inventaire, avec lecture de codes-barres par la caméra ou par des terminaux durcis équipés d’un navigateur.
- **Les portails clients et partenaires**, consultés tantôt sur ordinateur, tantôt sur mobile, sans que l’utilisateur ait envie d’installer une application de plus.
- **Les premières versions** d’un produit : une PWA permet de valider l’usage auprès de vrais utilisateurs avant d’investir dans des applications de store, dans l’esprit d’un [MVP](/journal/mvp-pme-eti).

## Dans quels cas faut-il du natif ou du multiplateforme ?

Le natif, ou le multiplateforme, reste préférable dans plusieurs cas :

- **Une application grand public** dont la découverte passe par les stores et qui doit être présente sur l’écran d’accueil de milliers d’utilisateurs.
- **Des fonctions matérielles avancées** : communication Bluetooth avec des capteurs ou des équipements, NFC, suivi de localisation en continu, traitement d’images lourd sur l’appareil.
- **Un fonctionnement en arrière-plan** soutenu : synchronisation régulière de gros volumes même application fermée, enregistrement continu.
- **Une intégration poussée au système** : widgets, raccourcis, partage avancé avec d’autres applications.

Une stratégie fréquente consiste à combiner les deux : l’application web (et PWA) couvre l’essentiel des usages au bureau et sur le terrain, et une application multiplateforme ciblée ne traite que le cas qui l’exige, par exemple la connexion à un équipement en Bluetooth. Les deux s’appuient sur les mêmes API et la même base de données.

## Les points de vigilance, quel que soit le choix

Quelle que soit la technologie retenue, les mêmes sujets font la différence entre une application adoptée et une application contournée :

1. **Concevoir le hors-ligne dès le départ** : quelles données sont disponibles sans réseau, comment les saisies sont mises en file d’attente, comment les conflits sont résolus quand deux personnes modifient le même dossier.
2. **Penser l’ergonomie terrain** : gros boutons, contraste élevé pour l’extérieur, saisie minimale, valeurs proposées par défaut. Les principes de l’[UX des applications métier](/journal/ux-applications-metier) s’appliquent doublement sur mobile.
3. **Sécuriser l’authentification** : session longue mais révocable, déconnexion à distance d’un appareil perdu, chiffrement des données stockées localement.
4. **Tester sur les vrais appareils** des utilisateurs, y compris les plus anciens, et pas seulement sur le dernier modèle du chef de projet.
5. **Prévoir l’intégration** avec l’ERP, le CRM ou l’outil de planification, pour que les données saisies sur le terrain arrivent là où elles servent.

## En résumé

Pour une application métier destinée à vos équipes, vos partenaires ou vos clients professionnels, commencez par vous demander si une PWA ne suffit pas : c’est le cas le plus fréquent, et le plus économe à faire vivre. Réservez le natif ou le multiplateforme aux usages qui l’exigent vraiment, et identifiez-les fonction par fonction plutôt que par principe.

Vous hésitez entre les deux pour votre projet ? Décrivez vos utilisateurs et vos contraintes dans notre [diagnostic de projet](/estimation) : en deux minutes, vous obtenez une première orientation, et nous revenons vers vous avec une analyse détaillée.
