---
title: "Maîtriser les coûts de l’IA dans une application : tokens, cache, modèles"
seoTitle: "Coûts de l’IA : tokens, cache et choix du modèle"
date: 2026-10-13
updated: 2026-10-13
category: "IA"
service: "applications-web"
order: 82
excerpt: "Tokens, cache de prompt, traitement par lots, choix du modèle : les leviers concrets pour garder la facture d’une fonctionnalité IA prévisible en production."
tags: ["coûts IA", "tokens", "cache de prompt", "choix du modèle LLM", "FinOps IA"]
image:
  src: "/journal/maitriser-couts-ia.webp"
  alt: "Rangée de compteurs électriques sous un enchevêtrement de câbles sur un mur de briques"
  credit: "ABDURREHMAN"
  creditUrl: "https://unsplash.com/photos/five-electric-meters-on-wall-veAjsOjXpvQ"
keyPoints:
  - "Le coût d’usage d’une fonctionnalité d’IA générative dépend surtout du volume de tokens envoyés et reçus, multiplié par le tarif du modèle choisi."
  - "Le contexte envoyé à chaque appel (instructions, historique, documents, définitions d’outils) pèse souvent plus lourd que la question de l’utilisateur."
  - "Le cache de prompt facture les tokens relus depuis le cache à une fraction du tarif normal, à condition que le début du prompt reste strictement identique d’un appel à l’autre."
  - "Les traitements qui n’exigent pas de réponse immédiate peuvent passer par les API de traitement par lots, facturées 50 % moins cher chez les principaux fournisseurs."
  - "Le levier le plus puissant reste le choix du modèle par tâche : un modèle léger pour classer ou extraire, un modèle avancé seulement quand la tâche l’exige."
  - "Une consommation pilotée se mesure par fonctionnalité, par client et par utilisateur, avec des quotas et des alertes, comme n’importe quelle ressource d’infrastructure."
faq:
  - q: "Qu’est-ce qu’un token et combien en consomme une demande ?"
    a: "Un token est un fragment de texte, souvent un morceau de mot, que le modèle lit ou produit. Une demande consomme les tokens de tout ce qui est envoyé (instructions, historique, documents, question) plus ceux de la réponse générée. C’est pourquoi une question de trois lignes peut coûter cher si elle embarque cinquante pages de contexte."
  - q: "Le coût de l’IA est-il prévisible ?"
    a: "Oui, à condition de le mesurer dès le prototype : nombre moyen de tokens par demande, nombre de demandes par utilisateur et par jour, part du contexte qui peut être mise en cache. Avec ces trois chiffres et la grille tarifaire du fournisseur, on obtient une estimation fiable, que l’on encadre ensuite par des quotas et des alertes."
  - q: "Faut-il héberger son propre modèle pour réduire les coûts ?"
    a: "Rarement pour une PME ou une ETI. Un modèle hébergé en propre supprime la facture à l’usage mais ajoute des serveurs à calcul intensif, de l’exploitation et des mises à jour. C’est pertinent pour de très gros volumes stables ou pour des contraintes de confidentialité fortes ; dans les autres cas, une API bien optimisée reste plus économique."
  - q: "Le choix d’un modèle moins cher dégrade-t-il la qualité ?"
    a: "Pas forcément : beaucoup de tâches (classer un e-mail, extraire des champs, reformuler) sont très bien traitées par des modèles légers. Pour le vérifier, on constitue un jeu de cas de test représentatifs et on compare les modèles sur ce jeu avant de basculer, plutôt que de se fier à une impression."
  - q: "Comment refacturer l’IA à ses clients dans un SaaS ?"
    a: "La plupart des éditeurs combinent un volume inclus dans l’abonnement et des quotas ou des crédits au-delà. Cela suppose de mesurer la consommation par client dans l’application elle-même, pour l’afficher, la plafonner et la facturer sans surprise."
sources:
  - title: "Prompt caching (mise en cache des prompts)"
    publisher: "OpenAI"
    url: "https://developers.openai.com/api/docs/guides/prompt-caching"
  - title: "Prompt caching (mise en cache des prompts)"
    publisher: "Anthropic"
    url: "https://platform.claude.com/docs/en/docs/build-with-claude/prompt-caching"
  - title: "Batch API (traitement par lots)"
    publisher: "OpenAI"
    url: "https://developers.openai.com/api/docs/guides/batch"
  - title: "Batch processing (traitement par lots)"
    publisher: "Anthropic"
    url: "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
  - title: "FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance"
    publisher: "Chen, Zaharia, Zou (Stanford), arXiv"
    url: "https://arxiv.org/abs/2305.05176"
  - title: "Intelligence artificielle en entreprise : quels impacts environnementaux ?"
    publisher: "Direction générale des Entreprises"
    url: "https://www.entreprises.gouv.fr/decryptages-de-nos-experts/intelligence-artificielle-en-entreprise-quels-impacts-environnementaux"
---

Le coût d’usage d’une fonctionnalité d’IA générative se résume à une multiplication : le nombre de tokens envoyés et reçus, multiplié par le tarif du modèle, multiplié par le nombre d’appels. Pour le maîtriser, on agit sur ces trois facteurs : envoyer moins de contexte (ou le mettre en cache), choisir le modèle le plus léger qui fait correctement le travail, et regrouper ou éviter les appels inutiles. Bien conçue, une fonctionnalité IA a une facture aussi prévisible qu’un hébergement ; mal conçue, elle peut dériver sans que personne ne s’en aperçoive avant la fin du mois.

Cet article s’adresse aux dirigeants et responsables métier qui intègrent de l’IA dans une application (assistant interne, extraction de documents, rédaction de réponses, agent) et veulent comprendre d’où vient la dépense et comment la piloter.

## De quoi se compose la facture d’une fonctionnalité IA ?

Les fournisseurs de modèles facturent à l’usage, au **token**. Un token est un fragment de texte, souvent un morceau de mot, que le modèle lit (tokens d’entrée) ou produit (tokens de sortie). Chez la plupart des fournisseurs, les tokens de sortie coûtent plus cher que les tokens d’entrée, et les modèles dits « de raisonnement » facturent aussi les étapes de réflexion intermédiaires qu’ils génèrent avant de répondre.

Ce qui surprend le plus souvent, c’est la taille de l’entrée. À chaque appel, l’application envoie bien plus que la question de l’utilisateur :

- les **instructions système** (le rôle de l’assistant, les règles, le ton, le format attendu) ;
- l’**historique de la conversation**, renvoyé intégralement à chaque nouveau message ;
- les **documents** récupérés pour répondre, dans une architecture [RAG](/journal/rag-ia-documents-internes) ;
- les **définitions des outils** que le modèle peut appeler (recherche, consultation d’une fiche client, création d’un ticket).

Une question de trois lignes peut donc embarquer plusieurs milliers de tokens de contexte. Et dans une conversation de vingt échanges, le dernier message transporte les dix-neuf précédents.

## Quels sont les leviers pour réduire la facture ?

Six leviers couvrent l’essentiel des économies possibles. Ils se cumulent.

| Levier | Principe | Effet principal | À utiliser quand |
| --- | --- | --- | --- |
| Choix du modèle par tâche | Un modèle léger pour les tâches simples, un modèle avancé pour les cas difficiles | Divise le tarif unitaire | Toujours : c’est le premier réglage |
| Cache de prompt | Le début du prompt, identique d’un appel à l’autre, est relu depuis le cache | Réduit fortement le coût de l’entrée | Instructions longues, documents de référence, outils nombreux |
| Traitement par lots | Les demandes sont soumises en masse et traitées en différé | Remise de 50 % chez les principaux fournisseurs | Traitements de nuit, classement de stock, analyses en volume |
| Contexte réduit | Moins de documents, historique résumé, champs utiles seulement | Moins de tokens d’entrée | Conversations longues, RAG trop généreux |
| Sortie maîtrisée | Format structuré, longueur plafonnée, pas de préambule | Moins de tokens de sortie | Extraction, classement, réponses courtes |
| Pas d’IA du tout | Règles, recherche classique, cache applicatif de réponses identiques | Supprime l’appel | Tâches déterministes ou questions répétitives |

### Choisir le modèle tâche par tâche

Les écarts de tarif entre modèles d’un même fournisseur sont considérables, et la plupart des tâches d’une application métier ne demandent pas le modèle le plus puissant. Classer un e-mail entrant, extraire un numéro de commande, reformuler une note : un modèle léger suffit très souvent.

Des chercheurs de Stanford ont formalisé cette idée sous le nom de **cascade de modèles** dans l’étude [FrugalGPT](https://arxiv.org/abs/2305.05176) : on interroge d’abord un modèle peu coûteux, et l’on ne passe à un modèle plus cher que si la réponse n’est pas jugée suffisante. Ils rapportent pouvoir égaler les performances du meilleur modèle de l’époque avec une réduction de coût allant jusqu’à 98 % sur leurs jeux de test. Le chiffre dépend fortement des tâches, mais le principe est robuste : réserver le modèle haut de gamme aux cas qui le justifient.

### Mettre en cache le début du prompt

Le **cache de prompt** est une fonction proposée par les grands fournisseurs : lorsque le début d’un prompt est strictement identique à celui d’un appel récent, le modèle réutilise un calcul déjà fait et facture ces tokens à prix réduit. Chez [Anthropic](https://platform.claude.com/docs/en/docs/build-with-claude/prompt-caching), la lecture depuis le cache coûte 0,1 fois le tarif d’entrée normal pour la plupart des modèles, l’écriture dans le cache coûtant 1,25 fois ce tarif pour une durée de cinq minutes. [OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching) annonce des remises allant jusqu’à 95 % sur les tokens en cache, avec aussi un gain de latence.

La condition est exigeante : tout le préfixe doit correspondre au caractère près. La règle de conception qui en découle est simple : **le contenu stable d’abord** (instructions, définitions d’outils, documents de référence), **le contenu variable à la fin** (date du jour, données de l’utilisateur, question). Une simple date placée en tête du prompt suffit à rendre le cache inopérant.

### Traiter en différé ce qui peut attendre

Toutes les tâches n’ont pas besoin d’une réponse en deux secondes. Requalifier un fichier de 50 000 fiches produits, classer l’historique des réclamations, générer des résumés pour le reporting du lundi : ces traitements peuvent passer par les API de **traitement par lots**. OpenAI comme Anthropic les facturent [50 % moins cher](https://developers.openai.com/api/docs/guides/batch) que les appels synchrones ; OpenAI s’engage sur un traitement sous 24 heures, et Anthropic indique que la plupart des lots se terminent en moins d’une heure.

![Calculatrice et stylo posés sur une feuille de calculs manuscrits](/journal/maitriser-couts-ia-2.webp "Une estimation en tokens, faite dès le prototype, évite les mauvaises surprises. Photo : Aaron Lefler / Unsplash")

## Comment estimer le coût avant de lancer ?

L’estimation se fait en tokens, puis se convertit avec la grille tarifaire du fournisseur retenu. Trois mesures, relevées sur un prototype avec des cas réels, suffisent :

1. **Les tokens d’entrée moyens par demande**, en distinguant la partie stable (cachable) et la partie variable.
2. **Les tokens de sortie moyens par demande.**
3. **Le volume** : nombre d’utilisateurs, demandes par utilisateur et par jour, pics éventuels.

Prenons un exemple hypothétique : un assistant interne qui traite 2 000 demandes par jour, avec 3 000 tokens d’entrée par demande, dont 2 500 d’instructions et de documents de référence stables, et 400 tokens de sortie. Sans optimisation, l’application consomme 6 millions de tokens d’entrée par jour. Si les 2 500 tokens stables sont relus depuis le cache au dixième du tarif, chaque demande ne pèse plus que l’équivalent de 750 tokens d’entrée (500 variables + 2 500 × 0,1), soit une entrée réduite d’environ 75 %, avant même de toucher au choix du modèle. Les tokens de sortie, eux, ne bougent pas : c’est le format de réponse qu’il faut alors resserrer.

Ce calcul a un autre mérite : il montre au métier ce que coûte chaque choix fonctionnel. Garder tout l’historique d’une conversation, joindre dix documents plutôt que trois, demander une réponse rédigée plutôt qu’un tableau, tout cela se traduit en tokens.

## Comment piloter la consommation en production ?

Les API renvoient, à chaque appel, le nombre de tokens consommés (y compris ceux lus depuis le cache). Une application bien conçue les enregistre et les rattache à leur contexte métier. Le pilotage repose sur quelques pratiques :

- **Mesurer par fonctionnalité, par client et par utilisateur**, et non seulement au niveau de la facture globale du fournisseur.
- **Poser des quotas** : par utilisateur et par jour, par client dans un produit multi-clients, avec un message clair quand la limite est atteinte.
- **Alerter sur les anomalies** : une consommation qui double d’un jour à l’autre signale souvent une boucle, un bug ou un usage détourné.
- **Plafonner les agents** : un [agent IA](/journal/agents-ia-automatisation-processus) qui enchaîne des appels d’outils doit avoir un nombre maximal d’étapes et un budget de tokens par tâche.
- **Afficher les indicateurs** dans un [tableau de bord](/journal/tableau-de-bord-pilotage-kpi) partagé entre l’équipe technique et le métier : coût par demande, taux de cache, répartition par modèle.

Dans un produit SaaS, cette mesure devient une donnée commerciale : elle sert à définir les volumes inclus dans chaque offre et à facturer les dépassements, un sujet que nous détaillons dans l’article sur [les abonnements et la facturation récurrente](/journal/saas-abonnements-facturation).

## Les pièges qui font dériver la facture

Les dérives viennent rarement d’un usage intensif légitime. Elles viennent de choix de conception invisibles pour l’utilisateur :

- **L’historique renvoyé en entier** à chaque message, sans résumé ni fenêtre glissante.
- **Le RAG trop généreux** qui joint vingt extraits quand trois suffisent, souvent faute d’un bon classement des résultats.
- **Un élément variable en tête de prompt** (horodatage, identifiant de session) qui casse le cache.
- **Le même modèle partout**, choisi pendant le prototype et jamais remis en question.
- **Les nouvelles tentatives sans limite** : un appel en erreur relancé en boucle, parfois par plusieurs composants à la fois.
- **Les réponses bavardes** : formules de politesse, reformulation de la question, explications que personne ne lit.
- **Les tests automatisés branchés sur le modèle réel**, lancés à chaque modification du code.

Chacun de ces points se corrige en quelques jours lorsqu’il est identifié. Le plus difficile est de le voir, d’où l’importance de la mesure.

## Coût, qualité, latence : comment arbitrer ?

Réduire le coût ne doit pas dégrader le service. Avant de changer de modèle ou de raccourcir un contexte, on constitue un **jeu d’évaluation** : une centaine de cas réels avec la réponse attendue, sur lesquels on compare les configurations. On change de configuration quand la qualité est équivalente, pas quand elle « semble correcte ».

La latence entre aussi dans l’équation. Un modèle léger répond généralement plus vite, et le cache de prompt réduit le temps de traitement de l’entrée. À l’inverse, le traitement par lots n’a de sens que là où personne n’attend la réponse.

Enfin, la question la plus économique est celle de la nécessité. Le référentiel AFNOR sur l’IA frugale, présenté par la [Direction générale des Entreprises](https://www.entreprises.gouv.fr/decryptages-de-nos-experts/intelligence-artificielle-en-entreprise-quels-impacts-environnementaux), recommande de choisir la solution en considérant les alternatives à l’IA, et d’y renoncer si nécessaire. Une règle métier, une recherche plein texte ou une liste déroulante bien conçue font parfois mieux, plus vite et sans facture à l’usage. C’est aussi l’une des clés du choix entre [un assistant du marché et une IA intégrée sur mesure](/journal/copilot-ou-ia-sur-mesure).

## Les questions à poser avant de développer

1. Quelle tâche précise l’IA accomplit-elle, et existe-t-il une solution sans IA aussi bonne ?
2. Quel est le volume attendu, et quels sont les pics ?
3. Quelle part du prompt est stable et peut être mise en cache ?
4. Quel est le modèle le plus léger qui réussit le jeu d’évaluation ?
5. Quelles demandes peuvent être traitées en différé ?
6. Où la consommation sera-t-elle mesurée, plafonnée et affichée ?

Ces réponses se construisent pendant le cadrage, avec un prototype et des données réelles. Si vous envisagez d’intégrer de l’IA dans une [application métier](/services/applications-web) et souhaitez en estimer l’usage avant de vous engager, décrivez votre projet dans notre [diagnostic en ligne](/estimation) : nous revenons vers vous avec une première analyse.
