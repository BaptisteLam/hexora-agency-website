---
title: "Test d’intrusion d’une application web : quand le faire et comment"
seoTitle: "Test d’intrusion application web : quand et comment"
date: 2026-10-13
updated: 2026-10-13
category: "Sécurité & conformité"
service: "applications-web"
order: 89
excerpt: "Pentest d’une application web : à quel moment le lancer, boîte noire ou grise, choix d’un auditeur PASSI, préparation, lecture du rapport et contre-test."
tags: ["test d’intrusion", "pentest", "audit de sécurité", "PASSI", "OWASP"]
image:
  src: "/journal/test-intrusion-application-web.webp"
  alt: "Main manipulant un cadenas à code sur un coffre en bois, en noir et blanc"
  credit: "Ariel"
  creditUrl: "https://unsplash.com/photos/Oal07Ai4oTk"
keyPoints:
  - "Un test d’intrusion (ou pentest) est une attaque simulée, autorisée par écrit, menée par des spécialistes pour trouver les failles exploitables d’une application avant un attaquant réel."
  - "Les moments clés sont la première mise en production, toute évolution majeure (nouveau portail client, nouvelle API, changement d’authentification) et un rythme régulier, souvent annuel, pour les applications exposées."
  - "Pour une application métier, le test en boîte grise, avec des comptes de test pour chaque rôle, est généralement le meilleur compromis : il révèle les failles de droits entre utilisateurs."
  - "En France, l’ANSSI qualifie des prestataires d’audit (PASSI) pour cinq activités, dont les tests d’intrusion et l’audit de code source."
  - "Le pentest ne remplace pas la sécurité intégrée au développement : l’OWASP le juge à lui seul « too little too late » et recommande de tester à chaque étape."
faq:
  - q: "Quelle différence entre un scan de vulnérabilités et un test d’intrusion ?"
    a: "Un scan est automatique : un outil compare l’application à une base de failles connues et produit une liste, souvent avec des faux positifs. Un test d’intrusion est mené par des humains qui cherchent à exploiter réellement les failles, à les enchaîner et à contourner la logique métier, ce qu’aucun outil ne fait seul."
  - q: "Combien de temps dure un test d’intrusion d’application web ?"
    a: "Cela dépend du périmètre : nombre d’écrans et d’API, nombre de rôles, complexité des parcours. Un portail simple se teste en quelques jours, une plateforme multi-profils avec API et application mobile demande davantage. Comptez aussi le temps de préparation, de rédaction du rapport et du contre-test après correction."
  - q: "Faut-il tester en production ou en préproduction ?"
    a: "Le plus souvent en préproduction, sur un environnement identique à la production mais alimenté avec des données fictives. Cela évite de perturber l’activité et d’exposer des données réelles. Certains contrôles de configuration (en-têtes, certificats, exposition réseau) se vérifient en revanche sur la production, avec l’accord de l’hébergeur."
  - q: "Un test d’intrusion est-il obligatoire ?"
    a: "Aucune loi générale ne l’impose à toutes les entreprises, mais il est souvent exigé par un client grand compte, un assureur cyber, un référentiel sectoriel ou une démarche de conformité. Pour les entités concernées par NIS2, il fait partie des moyens d’évaluer l’efficacité des mesures de sécurité."
  - q: "Qui doit corriger les failles trouvées ?"
    a: "L’équipe qui maintient l’application, interne ou prestataire, selon un plan priorisé par criticité. Le contrat de maintenance devrait prévoir ce cas. Un contre-test par l’auditeur confirme ensuite que les corrections sont efficaces et n’ont rien cassé."
sources:
  - title: "Web Security Testing Guide, introduction (v4.2)"
    publisher: "OWASP"
    url: "https://wstg.owasp.org/v4.2/2-Introduction/"
  - title: "Catalogue des produits et services qualifiés, section Audit de la sécurité des systèmes d’information (PASSI)"
    publisher: "ANSSI"
    url: "https://messervices.cyber.gouv.fr/visas/catalogue-produits-services-profils-de-protection-sites-certifies-qualifies-agrees-anssi.pdf"
  - title: "Application Security Verification Standard (ASVS)"
    publisher: "OWASP"
    url: "https://owasp.org/www-project-application-security-verification-standard/"
  - title: "A01:2025 Broken Access Control"
    publisher: "OWASP Top 10"
    url: "https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/"
  - title: "Sécurité : encadrer les développements informatiques"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/securite-encadrer-les-developpements-informatiques"
---

Un test d’intrusion d’application web est une attaque simulée, autorisée par écrit, menée par des spécialistes pour découvrir les failles réellement exploitables avant qu’un attaquant ne le fasse. Il se réalise idéalement avant la première mise en production, après chaque évolution majeure et à intervalle régulier pour les applications exposées sur Internet. Pour une application métier, le format le plus utile est souvent le test en « boîte grise », avec un compte de test par rôle, suivi d’un rapport priorisé, des corrections et d’un contre-test.

C’est aussi un exercice souvent mal préparé : périmètre flou, environnement indisponible, comptes de test oubliés, rapport rangé dans un tiroir. Voici comment en tirer le maximum.

## Qu’est-ce qu’un test d’intrusion, et que n’est-il pas ?

Un test d’intrusion (pentest en anglais) consiste à se mettre dans la peau d’un attaquant pour tenter de contourner les protections d’une application : accéder aux données d’un autre client, obtenir des droits d’administrateur, injecter des commandes, détourner un parcours de paiement ou de validation. L’auditeur ne se contente pas de repérer une faiblesse : il démontre qu’elle est exploitable et mesure ses conséquences.

Il se distingue de plusieurs exercices voisins, qui se complètent :

| Exercice | Qui le mène | Ce qu’il trouve | Limite |
| --- | --- | --- | --- |
| Scan de vulnérabilités | Un outil automatique | Composants obsolètes, failles connues, erreurs de configuration | Ne comprend pas la logique métier, nombreux faux positifs |
| Test d’intrusion | Des auditeurs spécialisés | Failles exploitables, enchaînements, contournement des droits | Photographie à un instant donné, sur un périmètre limité |
| Audit de code source | Des auditeurs qui lisent le code | Failles de logique, erreurs de contrôle d’accès, secrets dans le code | Demande l’accès au code et du temps |
| Audit de configuration | Des auditeurs système | Serveurs, bases, cloud mal paramétrés | Ne teste pas l’application elle-même |
| Programme de bug bounty | Des chercheurs externes rémunérés au résultat | Failles variées, en continu | Adapté aux produits matures et très exposés |

Le guide de test de l’OWASP note que l’analyse du code source est la technique de choix pour trouver des problèmes comme les erreurs de logique métier et de contrôle d’accès. Pour une application à forts enjeux, combiner un test d’intrusion et une revue ciblée du code est souvent le plus efficace. Les grandes familles de failles recherchées sont présentées dans notre article sur [l’OWASP Top 10 expliqué aux dirigeants](/journal/securite-application-web-owasp).

## Quand faut-il faire un test d’intrusion ?

Le bon moment dépend de l’exposition de l’application et de ce qu’elle contient. Voici les déclencheurs que nous recommandons de prévoir dans la feuille de route.

1. **Avant la première mise en production** d’une application accessible depuis Internet, surtout si elle héberge des données clients, financières ou personnelles. Planifiez le test quelques semaines avant la date cible, pour garder le temps de corriger.
2. **Après une évolution majeure** : ouverture d’un [portail client](/journal/portail-client-b2b), nouvelle API publique, changement du mode d’authentification, intégration d’un assistant d’IA générative, migration d’hébergement.
3. **À intervalle régulier**, souvent annuel, pour les applications critiques, car les techniques d’attaque et les composants évoluent même quand le code ne change pas.
4. **À la demande d’un tiers** : un donneur d’ordre qui l’exige dans son questionnaire de sécurité, un assureur cyber, une démarche de certification, ou les obligations d’évaluation des mesures de sécurité prévues pour les entités soumises à [NIS2](/journal/nis2-pme-eti).
5. **Après un incident**, pour vérifier que la faille exploitée est corrigée et qu’il n’en existe pas d’autres du même type.

À l’inverse, un pentest sur une application encore instable, dont les écrans changent chaque semaine, a peu de valeur : le rapport sera périmé avant d’être lu.

## Boîte noire, grise ou blanche : quel niveau d’information donner ?

Le niveau d’information transmis à l’auditeur change profondément ce que le test peut trouver.

- **Boîte noire** : l’auditeur part de l’adresse de l’application, sans compte ni documentation, comme un attaquant extérieur. Utile pour mesurer l’exposition publique, mais il passe beaucoup de temps à découvrir ce que vous auriez pu lui dire.
- **Boîte grise** : il dispose de comptes de test pour chaque rôle (utilisateur, responsable, administrateur client, partenaire) et d’une description des parcours. C’est le format le plus rentable pour une application métier, car il permet de vérifier qu’un utilisateur d’une entreprise ne peut pas lire les données d’une autre.
- **Boîte blanche** : il a accès au code source, à l’architecture et à la configuration. Le test est plus exhaustif et se rapproche d’un audit de code.

Le guide de l’OWASP souligne que beaucoup de problèmes importants sont difficiles à trouver en boîte noire. Or la première catégorie de risques de l’[OWASP Top 10 2025](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/), le contrôle d’accès défaillant, se teste précisément en comparant ce que voient des comptes de rôles différents. Une bonne [matrice des droits](/journal/gestion-des-droits-roles) devient alors le meilleur support de l’auditeur.

![Loupe tenue au-dessus du clavier d’un ordinateur portable](/journal/test-intrusion-application-web-2.webp "Le pentest examine l’application comme le ferait un attaquant, mais avec un mandat écrit. Photo : Agence Olloweb / Unsplash")

## Comment choisir un prestataire ?

Un test d’intrusion donne à un tiers un accès privilégié à votre système et à vos failles. La confiance dans le prestataire est donc essentielle.

En France, l’ANSSI qualifie des **prestataires d’audit de la sécurité des systèmes d’information (PASSI)**. D’après le [catalogue officiel de l’ANSSI](https://messervices.cyber.gouv.fr/visas/catalogue-produits-services-profils-de-protection-sites-certifies-qualifies-agrees-anssi.pdf), mis à jour au moins une fois par mois, ces prestataires peuvent être qualifiés pour une ou plusieurs de cinq activités : audit organisationnel et physique, audit d’architecture, audit de configuration, audit de code source et tests d’intrusion. La qualification n’est pas obligatoire pour toutes les entreprises, mais elle constitue un repère solide, et elle est exigée dans certains contextes réglementaires.

Au-delà du label, posez ces questions :

- Qui réalisera concrètement les tests, et quelle est leur expérience sur des applications web comparables ?
- Quelle méthodologie suivez-vous ? Les références habituelles sont le [guide de test de l’OWASP](https://wstg.owasp.org/v4.2/2-Introduction/) et son standard de vérification [ASVS](https://owasp.org/www-project-application-security-verification-standard/).
- Pouvez-vous montrer un exemple de rapport anonymisé ?
- Le contre-test après correction est-il inclus ?
- Comment sont protégées les informations que vous collectez sur nos failles ?

## Préparer le test : la liste de contrôle

Une bonne préparation fait gagner des jours d’audit et évite les mauvaises surprises.

1. **Délimiter le périmètre** : adresses, API, application mobile, espaces exclus, et ce qui est interdit (déni de service, ingénierie sociale, tests sur la production).
2. **Signer une autorisation écrite** : l’accès frauduleux à un système d’information est un délit au sens de l’article 323-1 du Code pénal. La convention d’audit protège l’auditeur et vous. Si l’application est hébergée chez un tiers, prévenez-le et vérifiez ses conditions.
3. **Préparer un environnement** identique à la production, alimenté avec des données fictives réalistes.
4. **Créer des comptes de test** pour chaque rôle et pour au moins deux entreprises clientes différentes, afin de tester l’étanchéité entre elles.
5. **Faire une sauvegarde** de l’environnement de test et prévenir l’équipe d’exploitation des dates, pour qu’une alerte de sécurité ne déclenche pas une fausse crise.
6. **Désigner un interlocuteur** joignable pendant le test, capable de débloquer un accès ou d’arrêter l’exercice si nécessaire.

## Lire le rapport et corriger

Un rapport de test d’intrusion contient en général une synthèse pour la direction, puis une fiche par vulnérabilité : description, preuve d’exploitation, niveau de criticité, recommandation de correction. Trois réflexes aident à en tirer parti.

**Prioriser selon le risque métier, pas seulement selon la note.** Une faille « moyenne » qui permet de télécharger les factures de tous les clients peut mériter plus d’urgence qu’une faille « haute » sur une page d’administration interne déjà protégée par un VPN.

**Corriger la cause, pas le symptôme.** Si l’auditeur trouve qu’un écran ne vérifie pas la propriété d’un dossier, la vraie correction est de centraliser ce contrôle pour tous les écrans, puis d’ajouter des [tests automatisés](/journal/tests-automatises-pourquoi) qui empêcheront la régression.

**Programmer le contre-test.** Une fois les corrections déployées, l’auditeur vérifie qu’elles sont efficaces. C’est la seule preuve à présenter à un client ou un assureur.

## Le pentest ne suffit pas : intégrer la sécurité au développement

Le guide de l’OWASP est sans ambiguïté : utilisé seul, le test d’intrusion arrive « too little too late », trop peu et trop tard dans le cycle de développement. Il rappelle qu’un défaut détecté tôt se corrige plus vite et à moindre coût. La [CNIL](https://www.cnil.fr/fr/securite-encadrer-les-developpements-informatiques) recommande de son côté des tests complets, y compris de sécurité, et une revue de code avant toute mise en production d’une mise à jour.

Concrètement, une application bien construite combine :

- des exigences de sécurité écrites dès le cadrage, en s’appuyant sur l’ASVS ;
- des revues de code systématiques et des analyses automatiques à chaque livraison ;
- des tests automatisés des droits d’accès ;
- une mise à jour régulière des composants, prévue dans le contrat de [maintenance](/journal/maintenance-tma-application-web) ;
- un test d’intrusion aux moments clés, pour valider l’ensemble avec un regard extérieur.

Le pentest devient alors une vérification, pas une découverte. Vous préparez la mise en production d’une application exposée, ou vous devez répondre à l’exigence de sécurité d’un client ? Décrivez votre projet dans notre [diagnostic en ligne](/estimation) : nous vous aiderons à définir le bon périmètre et le bon calendrier.
