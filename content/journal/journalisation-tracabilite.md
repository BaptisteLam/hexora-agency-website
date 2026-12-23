---
title: "Journalisation et traçabilité : savoir qui a fait quoi dans l’application"
seoTitle: "Journalisation applicative : qui a fait quoi, et quand"
date: 2026-10-13
updated: 2026-10-13
category: "Sécurité & conformité"
service: "applications-web"
order: 88
excerpt: "Quels événements journaliser, quoi enregistrer, combien de temps conserver les traces : le guide de la traçabilité d’une application métier, conforme à la CNIL."
tags: ["journalisation", "traçabilité", "piste d’audit", "logs", "CNIL"]
image:
  src: "/journal/journalisation-tracabilite.webp"
  alt: "Caméra de surveillance blanche fixée sur un mur crépi"
  credit: "Alan J. Hendry"
  creditUrl: "https://unsplash.com/photos/KNt4zd8HPb0"
keyPoints:
  - "La journalisation consiste à enregistrer automatiquement les événements significatifs d’une application : connexions, accès, créations, modifications, suppressions, erreurs."
  - "Chaque trace doit répondre à quatre questions : quand, où, qui et quoi, avec un horodatage synchronisé sur tous les serveurs."
  - "La CNIL recommande de conserver les journaux sur une période glissante de six mois à un an, sauf obligation légale ou contrôle interne justifiant davantage."
  - "Les journaux ne doivent contenir ni mots de passe, ni jetons de session, ni données personnelles superflues, et doivent être protégés contre la modification."
  - "Une trace qui n’est jamais lue ne protège rien : l’OWASP insiste désormais sur l’alerte, c’est-à-dire la détection automatique des comportements anormaux."
faq:
  - q: "Quelle différence entre un journal technique et une piste d’audit métier ?"
    a: "Le journal technique sert aux équipes d’exploitation : erreurs, temps de réponse, redémarrages. La piste d’audit métier sert aux utilisateurs et aux contrôleurs : qui a modifié ce prix, qui a validé cette commande, quelle était l’ancienne valeur. Les deux sont utiles, mais n’ont ni le même public, ni la même durée de conservation."
  - q: "Faut-il informer les salariés que leurs actions sont journalisées ?"
    a: "Oui. La CNIL recommande d’informer les utilisateurs de la mise en place de la journalisation, par exemple lors de l’authentification ou dans la charte informatique, après consultation des instances représentatives du personnel lorsqu’elles existent."
  - q: "Peut-on utiliser les journaux pour mesurer l’activité des collaborateurs ?"
    a: "Non, pas sans finalité déclarée et encadrée. La CNIL cite l’exemple de traces servant à compter les heures travaillées comme un détournement de finalité. Les journaux de sécurité servent à garantir le bon usage du système et à enquêter sur les incidents."
  - q: "Où stocker les journaux d’une application métier ?"
    a: "Hors du serveur de l’application, dans un espace centralisé dont les droits d’écriture sont limités et dont les accès sont eux-mêmes tracés. Ainsi, un attaquant qui compromet l’application ne peut pas effacer ses traces, et une panne du serveur ne fait pas disparaître l’historique."
  - q: "La journalisation ralentit-elle l’application ?"
    a: "Très peu si elle est bien conçue : les événements sont écrits de façon asynchrone et envoyés par lots vers l’outil de centralisation. Le vrai coût est ailleurs : le volume stocké, d’où l’intérêt de choisir les événements utiles plutôt que de tout enregistrer."
sources:
  - title: "Sécurité : tracer les opérations"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/securite-tracer-les-acces-et-gerer-les-incidents"
  - title: "La CNIL publie une recommandation relative aux mesures de journalisation"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/node/9999"
  - title: "Logging Cheat Sheet"
    publisher: "OWASP Cheat Sheet Series"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
  - title: "A09:2025 Security Logging and Alerting Failures"
    publisher: "OWASP Top 10"
    url: "https://owasp.org/Top10/2025/A09_2025-Security_Logging_and_Alerting_Failures/"
  - title: "A01:2025 Broken Access Control"
    publisher: "OWASP Top 10"
    url: "https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/"
---

La journalisation d’une application consiste à enregistrer automatiquement, pour chaque événement important, **quand** il a eu lieu, **où**, **qui** l’a déclenché et **quoi** exactement. Bien conçue, elle permet de répondre en quelques minutes à la question « qui a modifié ce dossier, et quand ? », de détecter une intrusion et de prouver sa bonne foi en cas de litige. La CNIL recommande de conserver ces traces six mois à un an, de les protéger contre la modification et d’en exclure les données sensibles comme les mots de passe.

Dans beaucoup d’applications métier, la traçabilité se limite à une colonne « modifié le » qui écrase la précédente. Le jour où une remise anormale apparaît sur une facture ou qu’un client affirme ne jamais avoir validé une commande, personne ne peut reconstituer les faits.

## À quoi sert la traçabilité dans une application métier ?

On confond souvent deux usages qui obéissent à des règles différentes.

**La piste d’audit métier** retrace l’histoire des données : création d’une commande, modification d’un prix, changement de statut, validation d’une dépense. Elle s’adresse aux utilisateurs, aux managers, aux auditeurs internes ou aux commissaires aux comptes. Elle répond à des questions comme « pourquoi ce devis est-il passé de 12 à 9 % de remise ? ».

**Le journal de sécurité** enregistre les événements qui intéressent la protection du système : connexions réussies et échouées, refus d’accès, changements de droits, exports massifs, erreurs inhabituelles. Il sert à détecter et à enquêter.

La [CNIL](https://www.cnil.fr/fr/node/9999) résume l’objectif : assurer « une traçabilité des accès et des actions des différents utilisateurs habilités » et disposer d’un « outil efficace de détection et d’investigation en cas d’incident ». Les deux usages se complètent : la piste d’audit explique ce qui s’est passé, le journal de sécurité aide à comprendre comment.

## Quels événements faut-il journaliser ?

Tout enregistrer est une fausse bonne idée. L’[OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) met en garde contre le « brouillard d’alertes » : à force de tout tracer, plus personne ne voit l’essentiel. Voici la sélection que nous recommandons pour une application de gestion.

| Famille | Événements à tracer | Pourquoi |
| --- | --- | --- |
| Authentification | Connexions réussies et échouées, déconnexions, réinitialisations de mot de passe, activation de la MFA | Détecter les tentatives d’usurpation de compte |
| Autorisation | Refus d’accès, changements de rôle ou de périmètre, création de comptes administrateurs | Repérer une escalade de privilèges ou une erreur de paramétrage |
| Données métier | Création, modification (avant / après), suppression des objets sensibles : prix, remises, coordonnées bancaires, statuts | Reconstituer l’historique d’un dossier, trancher un litige |
| Opérations à risque | Exports, imports, téléchargements en masse, envois groupés | Détecter une exfiltration de données |
| Système | Erreurs applicatives, échecs d’intégration avec d’autres outils, changements de configuration | Diagnostiquer les pannes, prouver la disponibilité |
| Consentements | Acceptation des conditions, opt-in et opt-out | Démontrer la conformité |

La CNIL encourage précisément la journalisation « des actions d’accès, création, modification et suppression ». L’OWASP ajoute les actions métier suspectes, comme une suite d’opérations dans un ordre anormal ou des tentatives de dépasser une limite.

## Que doit contenir chaque trace ?

Une trace exploitable répond à quatre questions, selon la grille proposée par l’OWASP :

1. **Quand ?** La date et l’heure de l’événement, avec un fuseau horaire explicite. Tous les serveurs doivent être synchronisés sur la même horloge, sinon il devient impossible de recouper deux journaux.
2. **Où ?** L’application, sa version, le module ou l’adresse appelée.
3. **Qui ?** L’identifiant de l’utilisateur, ou du compte technique pour une synchronisation automatique, et l’adresse d’origine.
4. **Quoi ?** Le type d’événement, l’objet concerné (la commande n° 4521), le résultat (réussi, refusé, en erreur) et, pour une modification, l’ancienne et la nouvelle valeur.

Un identifiant de corrélation complète utilement l’ensemble : il relie tous les événements d’une même action, de l’écran jusqu’aux appels vers l’ERP ou la plateforme de facturation. C’est indispensable quand l’application échange avec d’autres outils, comme nous l’expliquons dans notre article sur les [synchronisations fiables](/journal/webhooks-fiabilite-synchronisation).

![Carnet à spirale ouvert sur une page blanche, avec un stylo posé dessus](/journal/journalisation-tracabilite-2.webp "Une piste d’audit, c’est un registre que personne ne peut raturer. Photo : Diana Polekhina / Unsplash")

## Ce qu’il ne faut jamais écrire dans un journal

Les journaux sont souvent moins protégés que la base de données. Y copier des informations sensibles crée donc une seconde fuite potentielle. L’OWASP et la CNIL convergent sur une liste d’exclusions :

- les mots de passe, et même leur empreinte, que la CNIL cite explicitement ;
- les jetons de session et clés d’accès aux API ;
- les coordonnées bancaires complètes et les données de carte de paiement ;
- les clés de chiffrement et chaînes de connexion aux bases de données ;
- les données personnelles qui ne sont pas nécessaires à la compréhension de l’événement.

Pour une modification de coordonnées bancaires, on trace l’événement, son auteur et les quatre derniers chiffres de l’IBAN, pas l’IBAN complet. Pour un dossier médical ou RH, on trace l’accès au dossier, pas son contenu. Ce principe de minimisation est au cœur du [RGPD appliqué aux applications métier](/journal/rgpd-application-metier).

## Combien de temps conserver les journaux ?

La CNIL recommande dans sa fiche [« Tracer les opérations »](https://www.cnil.fr/fr/securite-tracer-les-acces-et-gerer-les-incidents) de conserver les événements « sur une période glissante comprise entre six mois et un an ». Sa recommandation de 2021 admet une durée plus longue, jusqu’à trois ans dans les cas les plus courants, pour les traitements soumis à des mesures de contrôle interne, à condition de la justifier.

| Type de trace | Durée de référence | Justification à documenter |
| --- | --- | --- |
| Journal de sécurité (connexions, accès, refus) | 6 mois à 1 an | Recommandation CNIL |
| Piste d’audit de traitements soumis à contrôle interne | Jusqu’à 3 ans | Exigence de contrôle, démontrée et écrite |
| Historique métier rattaché à une pièce comptable ou contractuelle | Durée de conservation de la pièce elle-même | Obligation légale propre au document |
| Journal technique (erreurs, performances) | Quelques semaines à quelques mois | Besoin de diagnostic |

La CNIL range explicitement parmi les mauvaises pratiques le fait de « conserver les traces sans limite de durée ». Une purge automatique, paramétrée par type de trace, règle la question une fois pour toutes.

## Protéger, centraliser, exploiter

Une trace qui peut être effacée par celui qu’elle accuse ne vaut rien. Les recommandations sont convergentes :

- **Centraliser** les journaux hors du serveur de l’application, dans un espace dédié. L’OWASP cite parmi les défaillances classiques les journaux stockés uniquement en local.
- **Empêcher la modification** : stockage en ajout seul, contrôle d’intégrité, droits de lecture restreints et eux-mêmes tracés.
- **Superviser le dispositif** : la CNIL recommande de vérifier régulièrement la présence de journaux exploitables. Un journal qui s’arrête silencieusement après une mise à jour est un classique.
- **Encadrer les sous-traitants** : exiger contractuellement la journalisation et la notification rapide de tout incident, notamment chez l’hébergeur.

L’OWASP a d’ailleurs renommé sa catégorie dédiée en 2025 : elle s’intitule désormais [« Security Logging and Alerting Failures »](https://owasp.org/Top10/2025/A09_2025-Security_Logging_and_Alerting_Failures/), pour souligner que sans alerte, la réponse à incident arrive trop tard. Quelques règles d’alerte simples suffisent souvent à démarrer : une série d’échecs de connexion sur un compte, un export inhabituellement volumineux, une connexion administrateur à une heure atypique, une rafale de refus d’accès, qui signale souvent une tentative d’exploiter un [contrôle d’accès défaillant](/journal/gestion-des-droits-roles).

## Transparence et usages interdits

Journaliser les actions de salariés est un traitement de données personnelles. La CNIL demande d’**informer les utilisateurs**, par exemple à la connexion ou dans la charte informatique, après consultation des représentants du personnel. Elle rappelle surtout que les journaux ne doivent servir qu’à garantir le bon usage du système : les utiliser pour compter les heures travaillées est un détournement de finalité.

Une bonne pratique consiste à rendre la piste d’audit métier visible là où elle est utile : un onglet « historique » sur chaque dossier, consultable par ceux qui ont accès au dossier. La traçabilité devient alors un outil de travail, qui évite les échanges de courriels pour savoir qui a changé quoi, plutôt qu’un dispositif de surveillance.

## La checklist pour votre projet

1. Lister avec les métiers les objets sensibles dont l’historique doit être conservé (prix, remises, statuts, coordonnées bancaires, droits).
2. Définir les événements de sécurité à tracer et les règles d’alerte associées.
3. Fixer une durée de conservation par type de trace et automatiser la purge.
4. Exclure les données sensibles des journaux et le vérifier en recette.
5. Centraliser et protéger les journaux, avec des droits de lecture restreints.
6. Informer les utilisateurs et documenter la finalité.
7. Tester le dispositif : simuler un incident et vérifier que l’on retrouve la séquence complète.

Ces exigences s’intègrent naturellement au [cahier des charges](/ressources/cahier-des-charges) et pèsent peu dans un projet si elles sont prévues dès le départ. Les ajouter après coup est nettement plus laborieux. Elles contribuent aussi aux obligations de détection d’incidents que la directive [NIS2](/journal/nis2-pme-eti) impose aux entreprises concernées. Vous souhaitez évaluer la traçabilité de votre application actuelle ou la concevoir correctement pour un nouvel outil ? [Parlons-en](/contact).
