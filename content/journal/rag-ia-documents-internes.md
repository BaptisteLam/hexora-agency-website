---
title: "RAG : brancher une IA sur les documents internes de l’entreprise"
seoTitle: "RAG : une IA branchée sur vos documents internes"
date: 2026-10-12
updated: 2026-10-12
category: "IA"
service: "intranet-extranet"
order: 31
excerpt: "Comment fonctionne le RAG, ce qu’il permet sur vos procédures, contrats et fiches techniques, et les règles de sécurité pour que l’IA ne révèle rien à la mauvaise personne."
tags: ["RAG", "IA documents internes", "base de connaissances", "recherche augmentée", "IA générative"]
image:
  src: "/journal/rag-ia-documents-internes.webp"
  alt: "Allée de bibliothèque bordée de rayonnages remplis de livres classés"
  credit: "Zetong Li"
  creditUrl: "https://unsplash.com/photos/xYyJAC0IdyI"
keyPoints:
  - "Le RAG (Retrieval-Augmented Generation, génération augmentée par la recherche) consiste à rechercher les passages pertinents dans vos documents au moment de la question, puis à les fournir à un modèle de langage pour qu’il rédige une réponse sourcée."
  - "Le modèle n’apprend pas vos documents : il les lit à chaque question. On peut donc mettre à jour la base, retirer un document ou appliquer des droits d’accès sans réentraîner quoi que ce soit."
  - "La qualité d’un RAG dépend d’abord de la recherche : découpage des documents, indexation, filtrage par droits, classement des passages. Le modèle de langage ne peut pas bien répondre à partir de mauvais extraits."
  - "Règle de sécurité absolue : l’IA ne doit retrouver que les documents que l’utilisateur a le droit de consulter, et chaque réponse doit citer ses sources."
  - "Les documents eux-mêmes peuvent contenir des instructions malveillantes : l’OWASP classe l’injection de prompt et les faiblesses des bases vectorielles parmi les principaux risques des applications d’IA."
faq:
  - q: "Le RAG nécessite-t-il d’entraîner un modèle sur nos documents ?"
    a: "Non, et c’est tout son intérêt. Le modèle reste générique ; ce sont les passages retrouvés dans vos documents qui lui sont fournis au moment de chaque question. Une mise à jour de procédure est prise en compte dès qu’elle est réindexée, sans aucun réentraînement."
  - q: "Quels documents peut-on brancher sur un RAG ?"
    a: "Tout document contenant du texte exploitable : procédures, modes opératoires, fiches techniques, contrats, conditions générales, comptes rendus, base de tickets, pages d’intranet. Les documents scannés doivent d’abord passer par une reconnaissance de caractères, et les tableaux complexes demandent un traitement spécifique."
  - q: "Le RAG supprime-t-il les erreurs de l’IA ?"
    a: "Il les réduit fortement, sans les supprimer. L’IA peut mal interpréter un passage, combiner deux extraits contradictoires ou répondre alors que la recherche n’a rien trouvé de pertinent. C’est pourquoi chaque réponse doit citer ses sources et l’IA doit être autorisée à répondre « je ne sais pas »."
  - q: "Où sont stockés nos documents dans un système RAG ?"
    a: "Les documents et leur index (souvent une base vectorielle) sont stockés là où vous le décidez : chez votre hébergeur, dans un cloud européen ou sur votre propre infrastructure. Seuls les passages retenus pour une question sont envoyés au modèle de langage, ce qui oblige à choisir ce modèle et son hébergement avec soin si les documents sont sensibles."
  - q: "Combien de documents faut-il pour qu’un RAG soit utile ?"
    a: "Il n’y a pas de minimum. À l’inverse, quand la base documentaire est très petite, il peut être plus simple de fournir tous les documents au modèle à chaque question, sans moteur de recherche. Le RAG devient indispensable dès que le volume dépasse ce que le modèle peut lire en une fois, ou que les droits d’accès diffèrent selon les documents."
sources:
  - title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (Lewis et al., 2020)"
    publisher: "arXiv"
    url: "https://arxiv.org/abs/2005.11401"
  - title: "Introducing Contextual Retrieval"
    publisher: "Anthropic"
    url: "https://www.anthropic.com/news/contextual-retrieval"
  - title: "LLM01:2025 Prompt Injection"
    publisher: "OWASP GenAI Security Project"
    url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  - title: "LLM08:2025 Vector and Embedding Weaknesses"
    publisher: "OWASP GenAI Security Project"
    url: "https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/"
  - title: "Recommandations de sécurité pour un système d’IA générative"
    publisher: "ANSSI"
    url: "https://messervices.cyber.gouv.fr/guides/recommandations-de-securite-pour-un-systeme-dia-generative"
  - title: "RAG et IA générative (Azure AI Search)"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/fr-fr/azure/search/retrieval-augmented-generation-overview"
---

Le RAG (Retrieval-Augmented Generation, ou génération augmentée par la recherche) est la technique qui permet de brancher une IA générative sur les documents internes d’une entreprise. À chaque question, le système recherche les passages pertinents dans vos procédures, contrats ou fiches techniques, puis les transmet à un modèle de langage qui rédige une réponse en citant ses sources. Le modèle n’apprend pas vos documents : il les lit au moment de la question, ce qui permet de les mettre à jour et d’appliquer des droits d’accès sans réentraînement. La qualité d’un RAG dépend d’abord de la recherche et du respect des droits, bien plus que du modèle choisi.

Cet article explique le fonctionnement concret d’un RAG, ses cas d’usage dans une PME ou une ETI, les choix qui font sa qualité et les règles de sécurité à ne pas négocier.

## Comment fonctionne un RAG ?

Le principe a été formalisé en 2020 par une équipe de chercheurs de Facebook AI Research dans un article intitulé [« Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks »](https://arxiv.org/abs/2005.11401). L’idée : plutôt que de compter sur ce qu’un modèle a mémorisé pendant son entraînement, on lui fournit à la demande les connaissances dont il a besoin.

Dans une application d’entreprise, le fonctionnement se déroule en deux temps.

**En amont, l’indexation :**

1. Les documents sont collectés depuis leurs emplacements (intranet, gestion documentaire, partages de fichiers, base de tickets).
2. Ils sont découpés en passages de taille raisonnable, quelques paragraphes en général.
3. Chaque passage est transformé en **vecteur** (ou *embedding*) : une représentation numérique de son sens, qui permet de retrouver des passages proches d’une question même s’ils n’emploient pas les mêmes mots.
4. Les vecteurs sont stockés dans un index avec leurs métadonnées : document d’origine, date, auteur et surtout **droits d’accès**.

**À chaque question :**

1. La question de l’utilisateur est transformée en vecteur.
2. Le système recherche les passages les plus proches, **parmi ceux que cet utilisateur a le droit de voir**.
3. Les meilleurs passages sont transmis au modèle de langage avec la question et une consigne : répondre uniquement à partir de ces extraits et citer les sources.
4. La réponse s’affiche avec les liens vers les documents d’origine.

La documentation de [Microsoft sur le RAG](https://learn.microsoft.com/fr-fr/azure/search/retrieval-augmented-generation-overview) décrit la même architecture, en insistant sur deux points : la qualité d’un RAG dépend de la façon dont le contenu est préparé pour la recherche, et les utilisateurs ne doivent récupérer que du contenu auquel ils sont autorisés à accéder.

## RAG, recherche classique ou entraînement : quelle différence ?

| Approche | Principe | Mise à jour des connaissances | Droits d’accès par document | Réponses sourcées |
| --- | --- | --- | --- | --- |
| Moteur de recherche classique | Liste de documents correspondant aux mots-clés | Immédiate après indexation | Oui | Oui, mais l’utilisateur doit lire |
| Modèle généraliste seul | Répond à partir de ses connaissances d’entraînement | Impossible sans nouveau modèle | Non | Non |
| Modèle entraîné ou affiné sur vos documents | Les documents sont « absorbés » dans le modèle | Lourde : nouvel entraînement | Non | Difficilement |
| RAG | Recherche des passages, puis rédaction d’une réponse | Immédiate après indexation | Oui | Oui |

La colonne des droits d’accès est décisive. L’[ANSSI](https://messervices.cyber.gouv.fr/guides/recommandations-de-securite-pour-un-systeme-dia-generative) le souligne dans son guide de sécurité pour l’IA générative : la gestion des droits d’accès n’est pas possible sur les données d’entraînement d’un modèle, alors qu’elle l’est sur les données additionnelles utilisées en production. Autrement dit, ce qu’un modèle a appris, il peut le restituer à n’importe qui. Ce qu’un RAG retrouve peut être filtré utilisateur par utilisateur.

## Quels cas d’usage pour une PME ou une ETI ?

Le RAG est utile partout où des collaborateurs passent du temps à chercher une information qui existe déjà quelque part.

- **Procédures et qualité** : « Quelle est la procédure en cas de non-conformité sur un lot ? » Réponse en trois lignes, avec le lien vers la procédure à jour.
- **Support technique** : un technicien interroge les fiches produits, les notices et l’historique des tickets résolus avant de rappeler le client.
- **Commerce** : « Quelles sont nos conditions de garantie pour ce client ? » à partir des conditions générales et des contrats signés.
- **RH** : questions courantes sur les congés, la mutuelle, les notes de frais, à partir des accords et du règlement intérieur.
- **Accueil des nouveaux arrivants** : un point d’entrée unique pour découvrir l’organisation et ses règles.
- **Portail client** : une aide en ligne qui répond à partir de votre documentation publique et de l’historique du client.

Le RAG trouve naturellement sa place dans un [intranet ou un extranet](/services/intranet-extranet), où les documents, les utilisateurs et leurs droits sont déjà organisés. Pour une vue plus large des usages de l’IA dans les outils internes, consultez notre article sur les [cas d’usage de l’IA générative](/journal/ia-generative-applications-metier-cas-usage).

![Tiroir de fichier métallique ouvert, rempli de fiches classées avec des onglets](/journal/rag-ia-documents-internes-2.webp "Un RAG vaut ce que vaut son classement : découpage, métadonnées et droits. Photo : Maksym Kaharlytskyi / Unsplash")

## Ce qui fait la qualité d’un RAG

La plupart des RAG décevants échouent à l’étape de recherche, pas à l’étape de rédaction. Si les bons passages ne sont pas retrouvés, le modèle répond à côté, ou invente.

### Le découpage des documents

Un passage trop court perd son contexte, un passage trop long dilue l’information. Anthropic illustre bien le problème dans un [article sur la « recherche contextuelle »](https://www.anthropic.com/news/contextual-retrieval) : un extrait qui dit « le chiffre d’affaires a progressé de 3 % » est inutilisable s’il ne précise ni l’entreprise ni la période. La technique proposée consiste à ajouter à chaque passage un court résumé de son contexte avant l’indexation. Sur leurs tests, combinée à une recherche par mots-clés, elle a réduit de 49 % le taux d’échec de la recherche, et de 67 % avec une étape supplémentaire de reclassement des résultats.

### La recherche hybride

La recherche par vecteurs trouve des passages proches par le sens ; la recherche par mots-clés trouve les références exactes (un code article, un numéro de norme, un nom de client). Les deux se complètent, et les meilleurs systèmes les combinent.

### La qualité de la base documentaire

Un RAG ne corrige pas une documentation obsolète : il la cite avec aplomb. Avant de brancher l’IA, il faut savoir quelles versions font foi, retirer les doublons et les brouillons, et désigner un responsable par grande famille de documents. C’est souvent le chantier le plus utile du projet, avec ou sans IA.

### Le droit de dire « je ne sais pas »

La consigne donnée au modèle doit l’autoriser, et même l’obliger, à répondre qu’il n’a pas trouvé l’information plutôt qu’à combler le vide.

### Quand le RAG n’est pas nécessaire

Selon le même article d’Anthropic, une base de connaissances de moins de 200 000 tokens (environ 500 pages) peut être fournie en entier au modèle à chaque question, sans moteur de recherche. Pour un petit corpus homogène sans droits d’accès différenciés, c’est une option plus simple à envisager.

## Les règles de sécurité à ne pas négocier

Un RAG ouvre un accès en langage naturel à des documents qui étaient jusque-là dispersés et protégés par des droits. Mal conçu, il devient une fuite d’information très efficace.

1. **Respect strict des droits d’accès.** L’IA ne doit retrouver que les documents que l’utilisateur pourrait ouvrir lui-même. L’[OWASP](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) recommande des contrôles d’accès fins et des bases vectorielles « conscientes des permissions », avec un cloisonnement des données entre groupes d’utilisateurs.
2. **Filtrage à la recherche, pas à l’affichage.** Le filtre par droits s’applique avant que les passages soient transmis au modèle. Un passage confidentiel envoyé au modèle puis masqué dans la réponse a déjà fuité.
3. **Méfiance envers le contenu des documents.** Un document peut contenir des instructions cachées que l’IA risque de suivre. L’OWASP décrit ce scénario d’[injection indirecte de prompt](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) et recommande de séparer et signaler clairement le contenu non fiable. Les documents venant de l’extérieur (e-mails, pièces jointes de clients) demandent une vigilance particulière.
4. **Journalisation.** Questions posées, documents retrouvés, réponses produites : l’ANSSI recommande de journaliser l’ensemble des traitements du système d’IA, en protégeant ces journaux, qui contiennent eux-mêmes des données sensibles.
5. **Choix de l’hébergement.** Les passages retrouvés sont transmis au modèle de langage. Pour des documents sensibles, le lieu d’hébergement du modèle et les engagements contractuels du fournisseur comptent autant que ceux de la base documentaire. Notre article sur l’[hébergement d’une application métier](/journal/hebergement-application-cloud-souverain) détaille les options.

## Construire un RAG : par où commencer ?

1. **Choisir un périmètre** : une famille de documents, un public, une question métier récurrente. Par exemple, les procédures qualité pour les chefs d’atelier.
2. **Nettoyer ce périmètre** : versions à jour, doublons retirés, responsable désigné.
3. **Écrire une cinquantaine de questions réelles** avec la réponse attendue et le document source. Ce jeu de test sert à mesurer la qualité à chaque réglage.
4. **Construire et régler la recherche** (découpage, recherche hybride, filtrage par droits) avant de soigner la rédaction des réponses.
5. **Intégrer l’assistant là où les gens travaillent** : dans l’intranet, l’outil métier ou l’environnement [Microsoft 365](/integrations/microsoft-365) existant, plutôt que dans un outil de plus.
6. **Ouvrir à un groupe pilote**, recueillir les questions sans réponse et les réponses jugées fausses, puis élargir.

Si vos documents vivent aujourd’hui dans SharePoint, notre comparatif [SharePoint ou intranet sur mesure](/comparatifs/sharepoint-ou-intranet-sur-mesure) vous aidera à décider où construire cet assistant.

## Ce qu’il faut retenir

Le RAG est aujourd’hui la façon la plus sûre et la plus économique de faire travailler une IA sur les connaissances de l’entreprise : pas d’entraînement, des réponses sourcées, une base qui se met à jour en continu et des droits d’accès respectés. Sa réussite repose sur trois piliers : une documentation propre, une recherche bien réglée et une sécurité pensée dès la conception.

Vous souhaitez rendre vos procédures, contrats ou fiches techniques interrogeables par vos équipes ? Décrivez votre projet dans notre [diagnostic de projet](/estimation) : il prend deux minutes et nous revenons vers vous avec une première analyse.
