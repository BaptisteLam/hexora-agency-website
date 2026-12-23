---
title: "Intégrer la signature électronique dans une application métier"
seoTitle: "Signature électronique dans une application métier"
date: 2026-10-13
updated: 2026-10-13
category: "Intégrations & données"
service: "integrations-api"
order: 105
excerpt: "Signature simple, avancée ou qualifiée, règlement eIDAS, choix du prestataire, intégration par API et preuves à conserver : le guide pour signer dans vos outils métier."
tags: ["signature électronique", "eIDAS", "signature qualifiée", "intégration API", "dématérialisation"]
image:
  src: "/journal/signature-electronique-application-metier.webp"
  alt: "Stylo-plume posé sur une feuille manuscrite, en lumière tamisée"
  credit: "Álvaro Serrano"
  creditUrl: "https://unsplash.com/photos/hjwKMkehBco"
keyPoints:
  - "Le règlement européen eIDAS (n° 910/2014) encadre l’identification électronique, les services de confiance et les documents électroniques dans toute l’Union."
  - "Il distingue trois niveaux de signature électronique : simple, avancée et qualifiée ; seule la signature qualifiée a un effet juridique équivalent à celui d’une signature manuscrite."
  - "Les certificats de signature qualifiés sont délivrés par des prestataires qualifiés, référencés par l’ANSSI, qui n’en délivre pas elle-même."
  - "Dans une application métier, la signature s’intègre presque toujours par l’API d’un prestataire de confiance, pas en la développant soi-même."
  - "Le dossier de preuve (document signé, identité, horodatage, journal des étapes) doit être conservé avec le document, aussi longtemps que celui-ci."
faq:
  - q: "Une signature électronique simple a-t-elle une valeur juridique ?"
    a: "Oui. Le règlement eIDAS interdit de refuser une signature électronique comme preuve en justice au seul motif qu’elle est électronique ou qu’elle n’est pas qualifiée. Mais en cas de contestation, c’est à celui qui s’en prévaut de démontrer sa fiabilité, d’où l’importance du dossier de preuve."
  - q: "Quel niveau de signature choisir pour des devis et des bons de commande ?"
    a: "Pour la plupart des documents commerciaux courants, une signature simple ou avancée, bien tracée, suffit. Le niveau qualifié se justifie pour les actes à fort enjeu ou quand un texte l’exige. Le choix se fait document par document, en fonction du risque de contestation."
  - q: "Peut-on signer plusieurs documents en une fois ?"
    a: "Oui, la plupart des prestataires proposent la signature d’un lot de documents en une seule opération, ainsi que des circuits à plusieurs signataires dans un ordre défini. L’application métier prépare le lot et récupère les documents signés à la fin."
  - q: "Que se passe-t-il si le prestataire de signature disparaît ?"
    a: "Les documents signés et leurs preuves doivent être récupérés et conservés par votre application ou votre archivage, pas seulement chez le prestataire. C’est une clause à vérifier dans le contrat, avec les formats d’export et la durée de conservation de leur côté."
sources:
  - title: "Règlement (UE) n° 910/2014 sur l’identification électronique et les services de confiance (eIDAS)"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32014R0910"
  - title: "Qu’est-ce que le règlement eIDAS ?"
    publisher: "ANSSI"
    url: "https://cyber.gouv.fr/reglementation/reglementation-identite-confiance-numerique/securite-echanges-voie-electronique/reglement-eidas/reglement-eidas-n9102014/"
  - title: "Obtenir un certificat de signature électronique"
    publisher: "ANSSI"
    url: "https://cyber.gouv.fr/reglementation/reglementation-identite-confiance-numerique/securite-echanges-voie-electronique/reglement-eidas/obtenir-certificat-signature-electronique/"
---

Intégrer la signature électronique dans une application métier, c’est permettre à un client, un fournisseur ou un collaborateur de signer un devis, un contrat ou un procès-verbal sans quitter le parcours de l’application, puis récupérer automatiquement le document signé et ses preuves. En pratique, on ne développe pas la signature soi-même : on choisit un prestataire de confiance et on l’intègre par API. Les vraies décisions portent sur le niveau de signature adapté à chaque document, le parcours du signataire et la conservation des preuves.

## Ce que dit le règlement eIDAS

Le cadre juridique est européen. Le règlement n° 910/2014, dit eIDAS, traite de l’identification électronique, des services de confiance et des documents électroniques ([ANSSI](https://cyber.gouv.fr/reglementation/reglementation-identite-confiance-numerique/securite-echanges-voie-electronique/reglement-eidas/reglement-eidas-n9102014/)). Il a été modifié depuis pour introduire notamment le portefeuille européen d’identité numérique, mais ses principes sur la signature restent les mêmes.

Le règlement distingue trois niveaux de signature électronique ([EUR-Lex](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32014R0910)) :

| Niveau | Principe | Usage typique |
| --- | --- | --- |
| Simple | Des données électroniques associées à d’autres et utilisées pour signer, par exemple un clic avec un code reçu par SMS | Documents internes, accusés de réception, devis courants |
| Avancée | Liée au signataire de manière univoque, permet de l’identifier, sous son contrôle exclusif, et détecte toute modification ultérieure du document | Contrats commerciaux, bons de commande importants |
| Qualifiée | Signature avancée créée avec un dispositif qualifié et reposant sur un certificat qualifié | Actes à fort enjeu, cas où un texte l’exige |

Le règlement pose deux principes clés. Une signature électronique ne peut pas être privée d’effet juridique ni refusée comme preuve au seul motif qu’elle est électronique ou qu’elle n’est pas qualifiée. Et la signature qualifiée a un effet juridique équivalent à celui d’une signature manuscrite. En droit français, l’article 1367 du Code civil complète ce cadre en exigeant un procédé fiable d’identification garantissant le lien de la signature avec l’acte.

Pour la signature qualifiée, les certificats sont délivrés par des prestataires de services de confiance qualifiés. L’ANSSI précise qu’elle ne délivre pas elle-même ces certificats et renvoie à la liste des prestataires qualifiés de son catalogue ([ANSSI](https://cyber.gouv.fr/reglementation/reglementation-identite-confiance-numerique/securite-echanges-voie-electronique/reglement-eidas/obtenir-certificat-signature-electronique/)).

## Choisir le niveau, document par document

Le bon niveau dépend du risque de contestation et des exigences légales, pas d’une préférence générale. Dans une même application, on combine souvent plusieurs niveaux :

- **le bon d’intervention** signé sur tablette par le client à la fin d’une intervention : signature simple, bien tracée ;
- **le devis accepté en ligne** : signature simple ou avancée selon les montants ;
- **le contrat cadre** avec un grand compte : signature avancée, voire qualifiée si le client l’exige ;
- **les documents RH** sensibles : niveau à valider avec le conseil juridique.

Plus le niveau est élevé, plus le parcours du signataire est exigeant (vérification d’identité, dispositif dédié). Monter en niveau sans raison fait chuter le taux de signature.

![Bloc-notes portant une étiquette « sign here » à côté d’une case réservée à la signature](/journal/signature-electronique-application-metier-2.webp "Dans l’application, le moment de signer doit arriver au bon endroit du parcours, sans rupture. Photo : Kelly Sikkema / Unsplash")

## Comment s’intègre la signature dans l’application

Le schéma est presque toujours le même :

1. **L’application génère le document** (PDF du devis, du contrat, du procès-verbal) à partir de ses données.
2. **Elle crée une transaction de signature** chez le prestataire via son API : document, signataires, ordre de signature, niveau, champs à remplir.
3. **Le signataire signe**, soit dans un parcours intégré à l’application, soit via un lien reçu par e-mail.
4. **Le prestataire notifie l’application** par un webhook quand la transaction change d’état : signée, refusée, expirée.
5. **L’application récupère le document signé et le dossier de preuve**, les archive et met à jour le statut métier : le devis devient une commande, le contrat devient actif.

Les points d’attention sont ceux de toute intégration : gestion des erreurs, relances, idempotence des webhooks. Notre article sur [la fiabilité des synchronisations](/journal/webhooks-fiabilite-synchronisation) détaille ces mécanismes, et notre page sur [les intégrations et API](/services/integrations-api) présente notre approche.

## Les preuves : ce qu’il faut conserver

La valeur d’une signature électronique se joue le jour d’une contestation. Il faut alors produire :

- le document signé, avec ses signatures intégrées ;
- l’identité du signataire et la manière dont elle a été vérifiée ;
- l’horodatage de chaque étape ;
- le journal des événements : envoi, ouverture, consentement, signature ;
- les certificats utilisés.

Ces éléments doivent être conservés par l’entreprise, dans son application ou son système d’archivage, pas seulement chez le prestataire. Leur durée de conservation suit celle du document : celle d’un contrat commercial, par exemple. Notre article sur [la journalisation et la traçabilité](/journal/journalisation-tracabilite) explique comment organiser ces traces.

## Bien choisir son prestataire

Quelques critères concrets :

- **Niveaux proposés** : simple, avancé, qualifié, et la présence du prestataire dans les listes de confiance pour le niveau qualifié.
- **Qualité de l’API** : documentation, environnement de test, webhooks, signature intégrée dans l’application.
- **Parcours signataire** : sur mobile, sans création de compte, en français.
- **Hébergement et données** : localisation, sous-traitants, conformité au RGPD.
- **Réversibilité** : export des documents et des preuves, conditions de fin de contrat.

## En résumé

La signature électronique n’est pas un projet en soi : c’est une étape d’un parcours métier, qui doit arriver au bon moment et déclencher la suite automatiquement. Bien intégrée, elle supprime les impressions, les scans et les relances. Elle s’articule naturellement avec une [gestion des contrats](/journal/gestion-des-contrats-echeances) qui exploite ensuite les dates et les clauses. Pour intégrer la signature dans vos outils, décrivez votre parcours dans notre [diagnostic de projet](/estimation).
