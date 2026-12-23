---
title: "SAV et réclamations clients : l’application qui trace chaque dossier"
seoTitle: "Application SAV et gestion des réclamations"
date: 2026-10-13
updated: 2026-10-13
category: "Outils métier"
service: "crm"
order: 109
excerpt: "Enregistrement, qualification, diagnostic, retour produit, réparation et analyse des causes : comment une application de SAV et de réclamations améliore le service et la qualité."
tags: ["SAV", "réclamations clients", "service après-vente", "garantie", "retour produit"]
image:
  src: "/journal/application-sav-reclamations.webp"
  alt: "Technicien portant un casque-micro et des lunettes de protection, concentré"
  credit: "Jimmy Nilsson Masth"
  creditUrl: "https://unsplash.com/photos/am6DicYD2bw"
keyPoints:
  - "Une application de SAV enregistre chaque demande comme un dossier unique, avec un statut, un responsable, des délais et un historique complet des échanges."
  - "La qualification à l’entrée (produit, numéro de série, date d’achat, type de problème) conditionne tout le reste : garantie applicable, circuit, priorité."
  - "Pour un consommateur, la garantie légale de conformité s’applique aux défauts qui apparaissent dans un délai de 2 ans à compter de la délivrance du bien."
  - "La norme ISO 10002 fournit des lignes directrices pour le traitement des réclamations, applicables aux organisations de toute taille et de tout secteur."
  - "Le SAV est aussi une source d’information : analyser les causes des réclamations améliore les produits, les fournisseurs et les processus."
faq:
  - q: "Quelle différence entre un CRM et une application de SAV ?"
    a: "Le CRM gère la relation commerciale : prospects, opportunités, contacts. L’application de SAV gère des dossiers techniques : produits, numéros de série, diagnostics, pièces, réparations, retours. Les deux doivent partager la même fiche client, mais leurs écrans et leurs règles sont différents."
  - q: "Comment gérer les retours de produits ?"
    a: "Par un numéro d’autorisation de retour délivré par l’application, qui précise le produit, le motif et l’adresse de retour. À réception, le produit est contrôlé, le diagnostic enregistré et la décision prise : réparation, remplacement, avoir ou refus motivé."
  - q: "Faut-il un portail client pour le SAV ?"
    a: "C’est très utile dès que les volumes augmentent : le client déclare sa demande avec les bonnes informations, joint des photos et suit l’avancement sans appeler. Cela réduit les appels de relance et améliore la qualité des déclarations."
  - q: "Comment mesurer la qualité du SAV ?"
    a: "Avec quelques indicateurs simples : délai de première réponse, délai de résolution, taux de dossiers rouverts, taux de résolution au premier contact, et satisfaction du client à la clôture. L’important est de les suivre dans le temps, par type de demande."
sources:
  - title: "Garantie légale de conformité pour un bien ou un service numérique"
    publisher: "Service Public"
    url: "https://www.service-public.fr/particuliers/vosdroits/F11094"
  - title: "ISO 10002:2018 – Management de la qualité – Satisfaction des clients – Lignes directrices pour le traitement des réclamations dans les organismes"
    publisher: "ISO"
    url: "https://www.iso.org/standard/71580.html"
---

Une application de SAV et de gestion des réclamations transforme chaque demande d’un client en un dossier tracé : qui l’a reçue, quel produit est concerné, quelle garantie s’applique, qui le traite, où il en est et comment il a été résolu. Elle remplace les e-mails transférés, les tableurs de suivi et les post-it du technicien. Le client obtient une réponse plus rapide et cohérente ; l’entreprise, elle, découvre enfin pourquoi ses clients se plaignent, et peut agir sur les causes.

## Le constat : des demandes dispersées

Dans beaucoup d’entreprises, une réclamation arrive par téléphone, par e-mail au commercial, par le formulaire du site ou par le technicien sur place. Chacun la traite à sa façon. Les conséquences sont prévisibles :

- le client doit **réexpliquer** son problème à chaque interlocuteur ;
- personne ne sait **où en est** le dossier quand il rappelle ;
- les **délais** dérapent sans que personne ne s’en aperçoive ;
- les **causes** ne sont jamais analysées : le même défaut revient, mois après mois.

## Le dossier SAV : les informations qui comptent

| Rubrique | Contenu | Utilité |
| --- | --- | --- |
| Client et contact | Fiche partagée avec le CRM | Historique complet de la relation |
| Produit | Référence, numéro de série, date d’achat ou d’installation | Garantie applicable, rappels éventuels |
| Demande | Canal, description, photos, documents | Diagnostic à distance |
| Qualification | Type de problème, gravité, priorité | Circuit et délais |
| Traitement | Diagnostic, pièces, interventions, retour atelier | Suivi et coûts |
| Décision | Réparation, remplacement, avoir, refus motivé | Clôture traçable |
| Cause | Défaut produit, transport, usage, fournisseur | Amélioration continue |

La qualification à l’entrée est décisive. Une demande mal qualifiée part dans le mauvais circuit, attend, puis repart. Un formulaire guidé, qui demande les bonnes informations selon le type de produit et de problème, évite la plupart de ces allers-retours.

## Garanties : savoir ce qui s’applique

Le traitement dépend de la garantie applicable : garantie commerciale prévue au contrat, contrat de maintenance, ou garanties légales. Pour les ventes à des consommateurs, la garantie légale de conformité permet à l’acheteur d’agir lorsqu’un défaut, existant au moment de la délivrance, apparaît dans un délai de 2 ans à compter de celle-ci, que le bien soit neuf, d’occasion ou reconditionné. Elle ne s’applique qu’aux contrats entre un acheteur non professionnel et un vendeur professionnel ([Service Public](https://www.service-public.fr/particuliers/vosdroits/F11094)). Entre professionnels, ce sont surtout les conditions générales et les contrats qui fixent les règles.

L’application calcule automatiquement, à partir de la date d’achat ou d’installation et du type de client, la garantie qui s’applique. Le technicien n’a plus à chercher : il voit si l’intervention est couverte.

![Mains d’un technicien réparant un appareil photo sur un établi](/journal/application-sav-reclamations-2.webp "Chaque diagnostic enregistré nourrit l’analyse des causes et améliore le produit. Photo : tommao wang / Unsplash")

## Le circuit de traitement

1. **Réception et accusé** : le client reçoit un numéro de dossier et un délai indicatif.
2. **Qualification** : type, gravité, garantie, affectation à une équipe.
3. **Diagnostic** : à distance d’abord, avec photos et questions guidées ; sur site ou en atelier ensuite.
4. **Retour produit si nécessaire** : numéro d’autorisation de retour, étiquette, réception contrôlée.
5. **Résolution** : réparation, remplacement, avoir ou refus motivé, avec les pièces et le temps consommés.
6. **Clôture** : information du client, mesure de satisfaction, saisie de la cause.

Les interventions sur site s’articulent avec le planning des techniciens, comme dans notre guide sur [les applications de gestion des interventions](/journal/application-gestion-interventions-terrain). Les pièces consommées mettent à jour le stock.

## S’appuyer sur une norme reconnue

La norme ISO 10002 fournit des lignes directrices pour le traitement des réclamations dans les organisations, de toute taille et de tout secteur ([ISO](https://www.iso.org/standard/71580.html)). Ses principes se traduisent directement en fonctions d’application : accessibilité du dispositif de réclamation, accusé de réception rapide, traitement objectif, confidentialité des informations personnelles, approche centrée sur le client, responsabilités définies et amélioration continue fondée sur l’analyse des réclamations.

## Le portail client : moins d’appels, de meilleures déclarations

Un [espace client en self-service](/journal/espace-client-self-service) permet au client de déclarer sa demande avec les bonnes informations, de joindre des photos ou une vidéo et de suivre l’avancement. Les appels « où en est mon dossier ? » diminuent, et les techniciens disposent d’un dossier complet dès le départ. Pour les clients professionnels, ce portail s’intègre naturellement à un [portail client B2B](/journal/portail-client-b2b).

## Analyser les causes : la vraie valeur

Un SAV qui se contente de résoudre les dossiers rate l’essentiel. En codifiant la cause de chaque réclamation, l’entreprise identifie :

- les **produits ou lots** qui concentrent les défauts ;
- les **fournisseurs** dont les composants posent problème ;
- les **défauts de transport** ou d’emballage ;
- les **notices** mal comprises qui génèrent des demandes évitables.

Ces analyses alimentent la qualité, comme dans notre guide sur [la gestion des non-conformités](/journal/application-qualite-non-conformites). L’IA peut aider à pré-classer les demandes et à suggérer des réponses, à condition de garder une validation humaine, comme nous l’expliquons pour [le service client assisté par l’IA](/journal/chatbot-service-client-ia).

## Les indicateurs à suivre

- délai de première réponse ;
- délai de résolution, par type de demande ;
- taux de dossiers rouverts ;
- part des demandes résolues sans déplacement ;
- satisfaction à la clôture ;
- coût par dossier : pièces, temps, transport.

## En résumé

Une application de SAV réussie part du dossier unique et d’une qualification soignée, s’appuie sur le CRM pour la fiche client et sur le stock pour les pièces, et restitue les causes pour améliorer les produits. Notre offre de [CRM sur mesure](/services/crm) couvre ce type d’outil. Décrivez votre SAV actuel dans notre [diagnostic de projet](/estimation) pour un premier avis.
