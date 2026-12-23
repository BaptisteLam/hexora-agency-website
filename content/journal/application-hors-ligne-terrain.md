---
title: "Application hors ligne : travailler sans réseau sur le terrain"
seoTitle: "Application web hors ligne pour le terrain"
date: 2026-10-13
updated: 2026-10-13
category: "Méthode"
service: "applications-web"
order: 106
excerpt: "Service worker, stockage local, file d’attente de synchronisation et gestion des conflits : comment concevoir une application qui fonctionne sans réseau, en atelier ou sur chantier."
tags: ["mode hors ligne", "offline first", "service worker", "PWA", "synchronisation"]
image:
  src: "/journal/application-hors-ligne-terrain.webp"
  alt: "Silhouette d’un technicien en équipement de protection consultant une tablette à contre-jour"
  credit: "Vitaly Gariev"
  creditUrl: "https://unsplash.com/photos/pghJ4Y-Re3o"
keyPoints:
  - "Une application hors ligne continue de fonctionner sans réseau : elle affiche les données utiles, enregistre les saisies localement et les synchronise au retour de la connexion."
  - "Côté web, trois briques rendent cela possible : le service worker qui met en cache l’application, IndexedDB qui stocke les données et une file d’attente des modifications."
  - "Le service worker n’est disponible que dans un contexte sécurisé (HTTPS), ce qui est de toute façon la règle pour une application métier."
  - "La vraie difficulté n’est pas technique mais fonctionnelle : décider quelles données embarquer et comment résoudre les conflits quand deux personnes modifient la même chose."
  - "L’utilisateur doit toujours savoir ce qui est synchronisé et ce qui ne l’est pas encore."
faq:
  - q: "Une application web peut-elle vraiment fonctionner hors ligne ?"
    a: "Oui. Une application web progressive (PWA) peut s’installer sur un téléphone ou une tablette, s’ouvrir sans réseau grâce au service worker et stocker ses données dans le navigateur. Pour la plupart des usages terrain (formulaires, consultation, photos, signatures), c’est suffisant, sans passer par une application native."
  - q: "Combien de données peut-on stocker sur l’appareil ?"
    a: "Les navigateurs accordent un espace de stockage qui dépend de l’appareil et de l’espace disque disponible. Il suffit largement pour des fiches, des plannings et des photos compressées, mais il ne faut pas embarquer toute la base : on synchronise le périmètre utile à chaque utilisateur."
  - q: "Que se passe-t-il si l’appareil est perdu avant la synchronisation ?"
    a: "Les saisies non synchronisées sont perdues. C’est pourquoi l’application synchronise dès que le réseau revient, même brièvement, et affiche clairement le nombre d’éléments en attente. Le stockage local doit aussi être protégé : verrouillage de l’appareil et déconnexion à distance."
  - q: "Faut-il prévoir le hors ligne dès le départ ?"
    a: "Oui, si le besoin est connu. Ajouter le hors ligne à une application conçue pour être toujours connectée oblige à revoir la gestion des données et des identifiants. Le prévoir dès la conception coûte beaucoup moins cher."
sources:
  - title: "API Service Worker"
    publisher: "MDN Web Docs"
    url: "https://developer.mozilla.org/fr/docs/Web/API/Service_Worker_API"
  - title: "API IndexedDB"
    publisher: "MDN Web Docs"
    url: "https://developer.mozilla.org/fr/docs/Web/API/IndexedDB_API"
  - title: "The offline cookbook"
    publisher: "web.dev"
    url: "https://web.dev/articles/offline-cookbook"
---

Une application hors ligne continue de fonctionner quand le réseau disparaît : elle s’ouvre, affiche les données dont l’utilisateur a besoin, enregistre ses saisies sur l’appareil et les envoie au serveur dès que la connexion revient. Pour les équipes de terrain (chantiers, ateliers, sous-sols, zones rurales, entrepôts mal couverts), c’est souvent la condition pour que l’outil soit adopté. Techniquement, une application web sait le faire. Le vrai travail est de décider quelles données embarquer et comment gérer les conflits.

## Pourquoi le hors ligne change l’adoption

Un technicien qui ne peut pas valider son rapport parce que le réseau ne passe pas dans la chaufferie reviendra au papier. Un chef de chantier qui attend vingt secondes chaque écran abandonnera l’application. Le hors ligne n’est pas un luxe : il conditionne l’usage réel, comme le montrent nos guides sur [le suivi de chantier](/journal/btp-application-suivi-de-chantier) et [la gestion des interventions](/journal/application-gestion-interventions-terrain).

Un bénéfice moins visible : une application conçue pour le hors ligne est aussi plus rapide en ligne, puisqu’elle lit d’abord ses données locales au lieu d’attendre le serveur.

## Les trois briques techniques

### Le service worker : l’application s’ouvre sans réseau

Le service worker est un script que le navigateur exécute en arrière-plan. MDN le décrit comme un worker capable d’intercepter et de modifier les requêtes de navigation et de ressources, et de mettre en cache les ressources de manière très granulaire ([MDN](https://developer.mozilla.org/fr/docs/Web/API/Service_Worker_API)). Il permet à l’application de s’afficher même sans connexion. Il ne fonctionne que dans un contexte sécurisé, en HTTPS.

Le guide de référence de web.dev, *The offline cookbook*, décrit les stratégies de cache possibles : cache d’abord, réseau d’abord, cache puis mise à jour en arrière-plan, selon le type de ressource ([web.dev](https://web.dev/articles/offline-cookbook)). L’interface de l’application se sert généralement depuis le cache ; les données, elles, suivent leur propre logique.

### IndexedDB : les données sur l’appareil

Pour stocker les données métier, le navigateur propose IndexedDB, une API qui permet de stocker côté client des quantités importantes de données structurées, y compris des fichiers, avec des index pour des recherches performantes ([MDN](https://developer.mozilla.org/fr/docs/Web/API/IndexedDB_API)). C’est là que vivent les fiches clients, le planning de la semaine, les formulaires en cours et les photos prises sur place.

### La file d’attente : rien ne se perd

Chaque modification faite hors ligne est enregistrée dans une file d’attente locale, avec un identifiant unique, puis rejouée vers le serveur au retour du réseau. Le serveur doit accepter de recevoir deux fois la même opération sans la dupliquer : c’est l’idempotence, déjà indispensable pour [des synchronisations fiables](/journal/webhooks-fiabilite-synchronisation).

![Homme souriant consultant une tablette en extérieur, en noir et blanc](/journal/application-hors-ligne-terrain-2.webp "Sur le terrain, l’application doit répondre instantanément, réseau ou pas. Photo : Vitaly Gariev / Unsplash")

## Les décisions fonctionnelles, les plus importantes

### Quelles données embarquer ?

On n’embarque pas toute la base. On définit un périmètre par utilisateur : ses interventions de la semaine, les fiches des sites concernés, les catalogues utiles, les documents de référence. Ce périmètre se met à jour à chaque connexion. Trop restreint, l’utilisateur est bloqué sur place ; trop large, la synchronisation devient lente et l’appareil se remplit.

### Que faire en cas de conflit ?

Deux personnes modifient la même fiche, l’une hors ligne, l’autre au bureau. Plusieurs règles sont possibles, à choisir donnée par donnée :

| Stratégie | Principe | Quand l’utiliser |
| --- | --- | --- |
| Dernière écriture gagnante | La modification la plus récente remplace l’autre | Données peu sensibles, un seul modificateur habituel |
| Fusion par champ | Chaque champ modifié est conservé s’il n’a pas été touché par l’autre | Fiches où chacun modifie des champs différents |
| Ajout seulement | On n’écrase jamais, on ajoute des événements (relevés, commentaires, photos) | Rapports, historiques, mesures |
| Arbitrage humain | L’application signale le conflit et demande de choisir | Données critiques : quantités, montants, statuts |

La stratégie « ajout seulement » est la plus robuste : un relevé de compteur ou une photo ne remplace rien, il s’ajoute. Concevoir les données sous forme d’événements plutôt que de champs écrasés supprime une grande partie des conflits.

### Que voit l’utilisateur ?

L’utilisateur doit savoir où il en est : un indicateur de connexion, le nombre d’éléments en attente, l’heure de la dernière synchronisation, et un signal clair quand une opération a échoué. Rien n’est plus destructeur pour la confiance qu’une saisie qui disparaît sans prévenir.

## Les limites à connaître

- **La synchronisation en arrière-plan** n’est pas disponible partout : MDN indique que l’API Background Synchronization ne fonctionne pas dans certains des navigateurs les plus utilisés. L’application doit donc synchroniser aussi à l’ouverture et au retour du réseau.
- **L’authentification** doit tenir pendant les périodes hors ligne, sans laisser une session ouverte indéfiniment sur un appareil perdu.
- **Les règles métier** vérifiées côté serveur (stock disponible, droits) ne peuvent pas toutes l’être hors ligne : certaines saisies restent « en attente de validation ».

## Application web ou native ?

Pour la grande majorité des besoins terrain, une application web progressive suffit et évite la publication dans les magasins d’applications. Une application native se justifie pour des besoins matériels particuliers ou un usage intensif de fonctions de l’appareil. Notre comparatif [application mobile native ou PWA](/journal/application-mobile-ou-pwa) détaille ce choix.

## En résumé

Le hors ligne se conçoit dès le départ, à partir des situations réelles du terrain : où passe le réseau, quelles données sont indispensables, qui modifie quoi. Nos équipes conçoivent des [applications web](/services/applications-web) qui tiennent ces contraintes. Décrivez vos conditions de terrain dans notre [diagnostic de projet](/estimation) pour un premier avis.
