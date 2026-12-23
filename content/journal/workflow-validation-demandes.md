---
title: "Automatiser les circuits de validation : achats, congés, notes de frais"
seoTitle: "Automatiser les circuits de validation"
date: 2026-10-13
updated: 2026-10-13
category: "Outils métier"
service: "applications-web"
order: 60
excerpt: "Routage, délégations, relances, traçabilité : comment automatiser les circuits de validation des achats, des congés et des notes de frais sans les alourdir."
tags: ["circuit de validation", "workflow d’approbation", "demande d’achat", "demande de congés", "notes de frais"]
image:
  src: "/journal/workflow-validation-demandes.webp"
  alt: "Un responsable stylo en main examine un document que lui présente une collaboratrice"
  credit: "Carrie Allen"
  creditUrl: "https://unsplash.com/photos/1H1LBKvD7ew"
keyPoints:
  - "Un circuit de validation automatisé achemine chaque demande vers les bonnes personnes selon des règles explicites (montant, catégorie, service), relance les retardataires, gère les absences et garde la trace de chaque décision."
  - "Le gain ne vient pas du formulaire en ligne mais des règles de routage : une demande qui sait où aller n’attend plus dans une boîte de réception."
  - "Trois modes d’approbation couvrent l’essentiel des besoins : séquentiel (l’un après l’autre), parallèle avec accord de tous, ou premier qui répond."
  - "La délégation en cas d’absence et l’escalade après un délai sont indispensables : sans elles, un seul congé bloque tout le circuit."
  - "Le demandeur ne doit jamais pouvoir valider sa propre demande : cette séparation des tâches se code dans les règles, elle ne se confie pas à la vigilance de chacun."
faq:
  - q: "Combien de niveaux de validation faut-il prévoir ?"
    a: "Le moins possible. Chaque niveau ajoute un délai. Une bonne pratique consiste à faire valider par le responsable direct, puis à n’ajouter un second niveau qu’au-delà d’un seuil de montant ou pour certaines catégories sensibles. Si un valideur approuve systématiquement sans rien modifier, son étape est sans doute inutile."
  - q: "Que se passe-t-il quand un valideur est absent ?"
    a: "Le circuit doit prévoir une délégation, déclarée à l’avance par le valideur ou déduite automatiquement de son absence validée, et une escalade : après un délai défini, la demande remonte au niveau supérieur ou à un suppléant. Sans ces deux mécanismes, les demandes restent bloquées pendant les congés."
  - q: "Peut-on valider une demande directement depuis un e-mail ou Teams ?"
    a: "Oui, la plupart des outils de workflow permettent d’approuver ou de refuser depuis une notification, un e-mail ou une carte dans Microsoft Teams. La décision doit rester enregistrée dans l’outil, avec son auteur et sa date, pour que l’historique soit complet."
  - q: "Power Automate suffit-il pour automatiser nos validations ?"
    a: "Pour des circuits simples dans un environnement Microsoft 365, souvent oui. Quand les règles de routage deviennent nombreuses, qu’il faut contrôler un budget, rapprocher une commande d’une facture ou alimenter plusieurs outils métier, une application dédiée devient plus facile à maintenir que des dizaines de flux."
  - q: "Comment mesurer l’efficacité d’un circuit de validation ?"
    a: "Suivez le délai entre la soumission et la décision, le nombre de demandes en attente par valideur, le taux de refus et le taux de demandes renvoyées pour complément. Un taux de renvoi élevé signale un formulaire mal conçu, pas des demandeurs négligents."
sources:
  - title: "Commencer avec les approbations de Power Automate"
    publisher: "Microsoft Learn"
    url: "https://learn.microsoft.com/fr-fr/power-automate/get-started-approvals"
  - title: "Congés payés du salarié dans le secteur privé"
    publisher: "Service Public Entreprendre"
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F2258"
  - title: "Business Process Model and Notation (BPMN), version 2.0.2"
    publisher: "Object Management Group"
    url: "https://www.omg.org/spec/BPMN/2.0.2/About-BPMN"
---

Automatiser un circuit de validation consiste à remplacer les e-mails, les formulaires papier et les relances orales par une application qui achemine chaque demande (achat, congé, note de frais) vers les bonnes personnes selon des règles explicites, relance les valideurs en retard, gère les absences et conserve la trace de chaque décision. Le bénéfice principal n’est pas la dématérialisation du formulaire : c’est la fin des demandes qui dorment dans une boîte de réception parce que personne ne sait qui doit les valider. Un circuit bien conçu est plus court, plus rapide et plus contrôlé que l’ancien.

Ce guide décrit les éléments d’un circuit de validation, les spécificités des trois cas les plus courants, et la façon de choisir entre un outil du marché et une application dédiée.

## Qu’est-ce qu’un circuit de validation ?

Un circuit de validation (ou workflow d’approbation) est la suite d’étapes qu’une demande doit franchir avant d’être exécutée : une commande passée, un congé posé, une dépense remboursée. Chaque étape a un responsable, une décision possible (approuver, refuser, demander un complément) et un délai attendu.

Microsoft, dans sa documentation sur les approbations de Power Automate, cite justement comme scénarios courants l’approbation des demandes de congés, des documents à signer et des notes de frais ([Microsoft Learn](https://learn.microsoft.com/fr-fr/power-automate/get-started-approvals)). Ce sont aussi les trois circuits par lesquels la plupart des PME commencent.

Pour décrire ces circuits sans ambiguïté, il existe une notation standard, **BPMN** (Business Process Model and Notation), publiée par l’Object Management Group ([OMG](https://www.omg.org/spec/BPMN/2.0.2/About-BPMN)). Elle est conçue pour être lisible par les équipes métier tout en restant assez précise pour être traduite en application. Un schéma BPMN d’une page vaut mieux qu’une longue procédure écrite.

## Les six composants d’un circuit automatisé

1. **Le formulaire de demande** : uniquement les champs utiles, avec des listes de valeurs plutôt que du texte libre, et les pièces jointes obligatoires (devis, justificatif).
2. **Les règles de routage** : qui valide, en fonction du montant, de la catégorie, du service, du centre de coût ou du projet. C’est le cœur du dispositif.
3. **Le mode d’approbation** : séquentiel, parallèle ou premier qui répond (voir plus bas).
4. **La délégation et l’escalade** : un valideur absent délègue ; une demande sans réponse après un délai remonte automatiquement.
5. **Les notifications** : e-mail, notification mobile ou carte dans la messagerie d’équipe, avec un lien qui ouvre directement la demande.
6. **La traçabilité et l’intégration aval** : chaque décision est horodatée et attribuée ; une demande approuvée crée ce qu’elle doit créer (bon de commande, absence dans le planning, remboursement).

## Séquentiel, parallèle, premier qui répond : quel mode choisir ?

La documentation de Power Automate distingue plusieurs types d’approbation qui couvrent l’essentiel des besoins, quel que soit l’outil :

| Mode | Fonctionnement | Exemple d’usage |
| --- | --- | --- |
| Séquentiel | Les valideurs se prononcent l’un après l’autre, dans un ordre défini | Achat important : responsable, puis contrôle de gestion, puis direction |
| Tous doivent approuver | Les valideurs sont sollicités en même temps ; un seul refus suffit à rejeter | Contrat validé en parallèle par le juridique et les achats |
| Premier qui répond | La demande est envoyée à un groupe ; la première décision l’emporte | Validation par l’un des deux responsables d’une équipe |

Le choix a un effet direct sur les délais. Un circuit séquentiel à quatre niveaux cumule les temps de réponse de chacun ; le même contrôle en parallèle ne prend que le temps du plus lent.

## Achats, congés, notes de frais : ce qui change d’un circuit à l’autre

### Les demandes d’achat

Le routage dépend du montant et de la catégorie : au-delà de certains seuils définis par votre politique d’achat, un second niveau s’ajoute. L’application peut vérifier le **budget disponible** du centre de coût avant même la première validation, proposer les fournisseurs référencés et générer le bon de commande une fois l’accord obtenu. En aval, la commande approuvée sert au rapprochement avec la facture fournisseur, que la [réforme de la facturation électronique](/journal/facturation-electronique-2026-pme-eti) fait désormais arriver sous forme de données structurées.

### Les demandes de congés

Les règles sont en partie légales. Selon [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F2258), la période de prise des congés est communiquée aux salariés au moins deux mois avant son ouverture, l’ordre des départs au moins un mois à l’avance, et l’employeur ne peut plus modifier des dates accordées moins d’un mois avant le départ, sauf circonstances exceptionnelles. L’application affiche le solde de congés, montre au valideur qui est déjà absent dans l’équipe sur la période, et alimente automatiquement le planning, sujet traité dans notre article sur [la planification des ressources](/journal/planification-des-ressources).

### Les notes de frais

Le circuit contrôle d’abord la conformité à la politique de frais (plafonds, catégories, justificatif présent) avant de solliciter le manager, ce qui évite à celui-ci de vérifier des montants ligne par ligne. Une fois approuvée, la note de frais part vers la comptabilité et le paiement sans ressaisie.

| Demande | Contrôles automatiques avant validation | Ce que crée l’approbation |
| --- | --- | --- |
| Achat | Budget disponible, fournisseur référencé, devis joint | Bon de commande, engagement budgétaire |
| Congé | Solde suffisant, chevauchements dans l’équipe, délais | Absence dans le planning et la paie |
| Note de frais | Plafonds, catégorie, justificatif, doublons | Écriture comptable, remboursement |

![Mains sur le clavier d’un ordinateur portable dans un bureau, un smartphone posé à côté](/journal/workflow-validation-demandes-2.webp "Une validation ne doit pas demander plus de quelques clics, depuis n’importe quel poste. Photo : Mina Rad / Unsplash")

## Les règles de contrôle à ne pas oublier

Un circuit automatisé est aussi un outil de contrôle interne. Quelques règles se codent une fois pour toutes :

- **la séparation des tâches** : le demandeur ne peut jamais être valideur de sa propre demande, même par délégation ;
- **l’intégrité de la demande** : toute modification après une validation renvoie la demande au début du circuit ;
- **le motif de refus obligatoire** : il évite les allers-retours et documente la décision ;
- **la conservation de l’historique** : qui a demandé quoi, qui a validé, quand, avec quelle version des pièces jointes ;
- **les droits de consultation** : un manager voit les demandes de son équipe, pas celles des autres services.

## Les erreurs qui font revenir les e-mails

Un circuit automatisé mal conçu est vite contourné. On retrouve les mêmes causes d’une entreprise à l’autre :

- **reproduire le papier à l’identique**, avec toutes ses signatures historiques, au lieu de se demander lesquelles contrôlent réellement quelque chose ;
- **un formulaire trop long**, qui pousse les demandeurs à envoyer un e-mail « en attendant » ;
- **des valideurs noyés** sous des notifications qu’ils finissent par ignorer, faute de regroupement quotidien ou de tableau de bord ;
- **aucune réponse au demandeur** sur l’avancement : il relance par téléphone, et le circuit parallèle renaît ;
- **des règles codées en dur** que personne ne sait modifier quand l’organigramme change.

Le dernier point est souvent le plus coûteux : la matrice de délégation doit pouvoir être mise à jour par un administrateur métier, dans un écran prévu pour cela.

## Outil du marché ou application dédiée ?

Les outils de workflow intégrés aux suites bureautiques, comme Power Automate dans [Microsoft 365](/integrations/microsoft-365), conviennent bien aux circuits simples : un formulaire, un ou deux valideurs, une notification. Ils deviennent difficiles à maintenir quand les règles se multiplient, quand il faut interroger un budget, un ERP ou un outil RH, ou quand plusieurs dizaines de flux finissent par se croiser sans documentation.

Une application dédiée se justifie quand les validations sont au cœur de votre fonctionnement : nombreuses demandes, règles propres à votre organisation, besoin d’un tableau de bord des demandes en attente, intégration à plusieurs outils. Elle peut prendre place dans votre [intranet](/services/intranet-extranet) pour offrir un guichet unique à toutes les demandes internes. Notre comparatif [no-code ou développement sur mesure](/comparatifs/no-code-ou-developpement-sur-mesure) aide à situer la frontière.

## Comment mener le projet ?

1. **Cartographier les circuits actuels**, y compris les contournements : qui valide vraiment, par quel canal, avec quels délais. Notre méthode pour [digitaliser un processus papier](/journal/digitaliser-processus-papier) s’applique directement.
2. **Simplifier avant d’automatiser** : supprimer les étapes qui n’apportent aucun contrôle réel.
3. **Écrire la matrice de délégation** : pour chaque type de demande, les seuils et les valideurs.
4. **Commencer par un circuit** fréquent et irritant, souvent les achats ou les congés.
5. **Mesurer** le délai de décision, les demandes en attente et le taux de renvoi pour complément.
6. **Étendre** aux autres demandes avec le même socle : même formulaire, mêmes notifications, même historique.

Vous voulez automatiser vos circuits de validation sans multiplier les outils ? Décrivez vos demandes et vos règles dans notre [diagnostic de projet](/estimation) : nous revenons vers vous avec une première analyse.
