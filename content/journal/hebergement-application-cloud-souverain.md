---
title: "Héberger une application métier : cloud souverain, SecNumCloud ou HDS ?"
seoTitle: "Héberger une application : cloud souverain, HDS"
date: 2026-10-12
updated: 2026-10-12
category: "Sécurité & conformité"
service: "applications-web"
order: 38
excerpt: "Cloud public, cloud souverain, SecNumCloud, HDS : comment choisir l’hébergement d’une application métier selon vos données, vos clients et vos obligations."
tags: ["hébergement application", "cloud souverain", "SecNumCloud", "HDS", "réversibilité"]
image:
  src: "/journal/hebergement-application-cloud-souverain.webp"
  alt: "Baies de serveurs dans un centre de données, câbles réseau et voyants allumés"
  credit: "Taylor Vick"
  creditUrl: "https://unsplash.com/photos/M5tzZtFCOfs"
keyPoints:
  - "Le choix de l’hébergement d’une application métier dépend d’abord de la nature des données traitées, des obligations réglementaires et des exigences de vos clients, pas de la réputation du fournisseur."
  - "Les données de santé à caractère personnel doivent être confiées à un hébergeur certifié HDS ; depuis le référentiel publié en mai 2024, cet hébergement physique doit être réalisé exclusivement dans l’Espace économique européen."
  - "SecNumCloud est une qualification délivrée par l’ANSSI à des offres cloud (IaaS, PaaS, SaaS) qui protègent notamment les données contre l’application de lois extraterritoriales ; elle devient obligatoire pour certaines données sensibles de l’État."
  - "« Cloud souverain » n’est pas une catégorie juridique : seules les qualifications et certifications vérifiables (SecNumCloud, HDS) engagent le fournisseur."
  - "Une qualification de l’hébergeur ne sécurise pas l’application elle-même : configuration, sauvegardes, accès et réversibilité restent à concevoir et à contractualiser."
faq:
  - q: "Une PME doit-elle obligatoirement héberger ses données en France ?"
    a: "Non, il n’existe pas d’obligation générale de localisation en France. Le RGPD encadre les transferts de données personnelles hors de l’Union européenne, et certaines réglementations sectorielles ajoutent des exigences, comme la certification HDS pour les données de santé, avec un hébergement dans l’Espace économique européen. Vos contrats clients peuvent toutefois imposer une localisation ou une qualification précise."
  - q: "Héberger chez un grand fournisseur américain dans une région européenne, est-ce conforme au RGPD ?"
    a: "C’est possible : la localisation dans l’Union européenne limite les transferts, et la décision d’adéquation adoptée en juillet 2023 permet les transferts vers les organisations américaines certifiées dans le cadre du Data Privacy Framework. La question distincte est l’exposition aux lois extraterritoriales : si vos données sont stratégiques ou si un client l’exige, une offre qualifiée SecNumCloud apporte une protection spécifique sur ce point."
  - q: "Mon application traite des données de santé : que dois-je vérifier ?"
    a: "Vérifiez que l’hébergeur est certifié HDS pour les activités qui correspondent à votre architecture (infrastructure physique, plateforme, infogérance, sauvegarde), que la certification suit le nouveau référentiel et que le contrat précise les éventuels accès depuis l’extérieur de l’Union européenne. L’éditeur de l’application peut lui-même devoir être certifié s’il administre l’hébergement."
  - q: "Combien de temps faut-il pour changer d’hébergeur ?"
    a: "Cela dépend surtout de la façon dont l’application a été construite. Une application conteneurisée, dont l’infrastructure est décrite sous forme de code et qui utilise des bases de données standard, se déplace en quelques semaines. Une application qui dépend de nombreux services propriétaires d’un fournisseur demande une réécriture partielle."
  - q: "Faut-il un plan de reprise d’activité pour une application métier ?"
    a: "Dès que l’activité s’arrête quand l’application s’arrête, oui. Le plan fixe deux objectifs : la durée d’interruption acceptable et la quantité de données qu’on accepte de perdre. Ces objectifs déterminent l’architecture des sauvegardes et de la redondance, et doivent être testés au moins une fois par an."
sources:
  - title: "SecNumCloud pour les fournisseurs de services cloud"
    publisher: "ANSSI, cyber.gouv.fr"
    url: "https://cyber.gouv.fr/secnumcloud-pour-les-fournisseurs-de-services-cloud"
  - title: "SecNumCloud : six GIP assujettis, les données sensibles enfin définies"
    publisher: "Banque des Territoires"
    url: "https://www.banquedesterritoires.fr/secnumcloud-6-gip-assujettis-les-donnees-sensibles-enfin-definies"
  - title: "Évolution du référentiel d’exigences relatif aux prestataires de services d’informatique en nuage"
    publisher: "Landot & associés"
    url: "https://blog.landot-avocats.net/2026/08/17/important-notamment-pour-certains-marches-publics-evolution-du-referentiel-dexigences-relatif-aux-prestataires-de-services-dinformatique-en-nuage/"
  - title: "Nouveau référentiel de certification des hébergeurs de données de santé (HDS)"
    publisher: "CMS Francis Lefebvre"
    url: "https://cms.law/en/fra/news-information/nouveau-referentiel-de-certification-des-hebergeurs-de-donnees-de-sante-hds"
  - title: "Transférer des données hors de l’UE"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/les-outils-de-la-conformite/transferer-des-donnees-hors-de-lue"
  - title: "Transferts de données vers les États-Unis : la Commission européenne adopte une nouvelle décision d’adéquation"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/transferts-de-donnees-vers-les-etats-unis-la-commission-europeenne-adopte-une-nouvelle-decision"
---

Pour héberger une application métier, partez de vos données, pas des fournisseurs. Une application qui traite des données de gestion courantes peut être hébergée dans un cloud public, dans une région européenne, avec un contrat conforme au RGPD. Des données de santé imposent un hébergeur certifié HDS. Des données sensibles de l’État, ou des données stratégiques que vous voulez protéger des lois extraterritoriales, orientent vers une offre qualifiée SecNumCloud par l’ANSSI. Dans tous les cas, la sécurité et la réversibilité de l’application se conçoivent en plus du choix de l’hébergeur.

Ce guide clarifie les labels, puis propose une grille de décision et la liste de ce qu’un contrat d’hébergement doit couvrir.

## Cloud public, cloud souverain, SecNumCloud : de quoi parle-t-on ?

Les termes se mélangent dans les discours commerciaux. Voici les définitions utiles.

- **Un cloud public** est une infrastructure mutualisée, louée à la demande, opérée par un fournisseur qui la partage entre de nombreux clients. Les grands fournisseurs proposent des « régions » européennes où les données sont stockées.
- **Un cloud « souverain »** désigne, dans l’usage courant, une offre opérée par une entreprise européenne, sur des centres de données européens, et non soumise à des lois étrangères. Ce n’est **pas une catégorie juridique** : n’importe qui peut employer le mot.
- **SecNumCloud** est une qualification délivrée par l’ANSSI. Selon [l’agence](https://cyber.gouv.fr/secnumcloud-pour-les-fournisseurs-de-services-cloud), elle reconnaît des offres IaaS, PaaS ou SaaS « de confiance », capables de protéger les données sensibles face à la menace cybercriminelle et à l’application de lois extraterritoriales. La liste des offres qualifiées est publiée dans le catalogue de l’ANSSI.
- **HDS** (hébergeur de données de santé) est une certification obligatoire, prévue par l’article L.1111-8 du code de la santé publique, pour quiconque héberge des données de santé à caractère personnel pour le compte d’un tiers.

Trois sigles décrivent le niveau de service acheté. **IaaS** : vous louez des machines et du stockage, et vous administrez le reste. **PaaS** : le fournisseur gère aussi les systèmes, les bases de données ou l’exécution du code. **SaaS** : vous utilisez une application prête à l’emploi. Plus vous montez, moins vous avez à administrer, mais plus vous dépendez du fournisseur.

## Ce que disent les textes en 2026

### Données de santé : le référentiel HDS renforcé

Le référentiel de certification HDS a été révisé par un arrêté du 26 avril 2024, publié au Journal officiel le 16 mai 2024. D’après l’[analyse du cabinet CMS](https://cms.law/en/fra/news-information/nouveau-referentiel-de-certification-des-hebergeurs-de-donnees-de-sante-hds), il apporte trois changements majeurs :

- l’hébergement physique des données de santé doit être réalisé **exclusivement dans l’Espace économique européen** ;
- si les données sont accessibles depuis un pays hors de l’Union ou si l’hébergeur est soumis à une législation extra-européenne non adéquate, il doit en informer son client dans le contrat, avec les risques et les mesures prises ;
- l’hébergeur publie sur son site une cartographie des transferts de données hors de l’EEE.

Les hébergeurs déjà certifiés avaient jusqu’au 16 mai 2026 pour basculer sur ce nouveau référentiel : en 2026, un certificat HDS à jour doit donc s’y référer. Si vous opérez dans le [secteur sanitaire et médico-social](/secteurs/sante-medico-social), c’est la première vérification à faire.

### Données sensibles de l’État : SecNumCloud devient opposable

La loi visant à sécuriser et réguler l’espace numérique (dite SREN) impose aux administrations, aux opérateurs de l’État et à certains groupements d’intérêt public de recourir, pour les données d’une sensibilité particulière, à des offres cloud protégées contre les lois extraterritoriales. Le décret n° 2026-272 du 14 avril 2026 a précisé la notion de données sensibles et, selon la [Banque des Territoires](https://www.banquedesterritoires.fr/secnumcloud-6-gip-assujettis-les-donnees-sensibles-enfin-definies), rend « enfin opposable » l’obligation de recourir à des prestataires qualifiés SecNumCloud ou à une certification européenne équivalente. Un arrêté du 12 août 2026 a ensuite approuvé le référentiel d’exigences correspondant, comme le relève le [cabinet Landot](https://blog.landot-avocats.net/2026/08/17/important-notamment-pour-certains-marches-publics-evolution-du-referentiel-dexigences-relatif-aux-prestataires-de-services-dinformatique-en-nuage/).

Pour une PME ou une ETI, ces textes ne s’appliquent pas directement. Ils comptent dès que vous développez ou opérez un service pour un acheteur public concerné : l’exigence se retrouve alors dans le marché.

### Données personnelles : le RGPD encadre les transferts, pas la nationalité

Le RGPD n’impose pas d’héberger en France. Il encadre les **transferts** de données personnelles hors de l’Union, qui exigent une décision d’adéquation ou des garanties appropriées, comme l’explique la [CNIL](https://www.cnil.fr/fr/les-outils-de-la-conformite/transferer-des-donnees-hors-de-lue). Pour les États-Unis, la Commission européenne a adopté le 10 juillet 2023 une décision d’adéquation qui couvre les organisations certifiées dans le cadre du Data Privacy Framework. L’hébergeur reste votre sous-traitant au sens du RGPD : le contrat doit en porter les clauses. Nous détaillons ces points dans notre article sur [le RGPD dans une application métier](/journal/rgpd-application-metier).

![Allée d’un centre de données bordée d’armoires techniques](/journal/hebergement-application-cloud-souverain-2.webp "Le label de l’hébergeur ne dispense pas de concevoir la sécurité de l’application. Photo : İsmail Enes Ayhan / Unsplash")

## Quelle option pour quel besoin ?

| Option | Points forts | Points de vigilance | Adaptée à |
| --- | --- | --- | --- |
| Cloud public, région européenne | Catalogue de services très large, montée en charge, outillage mature | Exposition aux lois extraterritoriales, dépendance aux services propriétaires | Applications de gestion, SaaS B2B sans données sensibles |
| Fournisseur cloud européen non qualifié | Opérateur soumis au droit européen, interlocuteurs proches | Catalogue plus restreint, niveau de sécurité à vérifier soi-même | Données confidentielles, clients attentifs à la souveraineté |
| Offre qualifiée SecNumCloud | Exigences contrôlées par l’ANSSI, protection contre les lois extraterritoriales | Offres moins nombreuses, services managés plus limités | Données sensibles, marchés publics concernés, secrets industriels |
| Hébergeur certifié HDS | Conformité obligatoire pour la santé, hébergement dans l’EEE | Périmètre de certification à vérifier activité par activité | Toute application qui héberge des données de santé |
| Serveurs internes (sur site) | Maîtrise physique totale | Sécurité, redondance, astreinte et mises à jour entièrement à votre charge | Contraintes très spécifiques, réseau isolé d’atelier |

Ces options se combinent. Une même application peut héberger son cœur métier sur une offre qualifiée et utiliser un service tiers pour l’envoi d’e-mails, à condition de savoir précisément quelles données sortent et vers où.

## La grille de décision en six questions

Avant de comparer des offres, répondez à ces questions, de préférence avec votre DPO et vos principaux clients :

1. **Quelles données l’application traite-t-elle ?** Données de gestion, données personnelles, données de santé, secrets d’affaires, données couvertes par un secret légal.
2. **Une réglementation impose-t-elle un label ?** HDS pour la santé, exigences SecNumCloud dans certains marchés publics, obligations de sécurité liées à [NIS2](/journal/nis2-pme-eti) pour les entités concernées.
3. **Que demandent vos clients ?** De plus en plus de questionnaires de sécurité de grands comptes interrogent la localisation, l’exposition extraterritoriale et la certification de l’hébergeur.
4. **Quelle interruption pouvez-vous tolérer ?** Le délai maximal de remise en service (RTO) et la perte de données maximale admissible (RPO) dimensionnent la redondance et les sauvegardes.
5. **Qui administre ?** Votre équipe, votre prestataire de développement, un infogérant ? La réponse détermine le niveau de service (IaaS, PaaS) et parfois le périmètre de certification.
6. **Comment en sortir ?** Si changer d’hébergeur demande de réécrire l’application, vous n’avez pas vraiment choisi.

## Ce que le label ne fait pas à votre place

L’ANSSI le rappelle elle-même : la qualification d’une offre ne garantit pas la sécurité des services numériques que le client y héberge. Le modèle est celui de la **responsabilité partagée** : le fournisseur sécurise son infrastructure, vous restez responsable de ce que vous y déployez.

Côté application, cela recouvre notamment :

- **la gestion des accès** : authentification forte pour les administrateurs, comptes nominatifs, droits minimaux ;
- **le chiffrement** des données en transit et au repos, avec une gestion des clés maîtrisée ;
- **les sauvegardes** : automatiques, stockées hors de l’environnement principal, et surtout restaurées régulièrement à titre de test ;
- **la journalisation** des actions sensibles et la surveillance des anomalies ;
- **les mises à jour** des composants, suivies dans le cadre de la [maintenance applicative](/journal/maintenance-tma-application-web) ;
- **la sécurité du code** lui-même, qui relève des bonnes pratiques décrites dans notre article sur l’[OWASP Top 10](/journal/securite-application-web-owasp).

## Comment garder la liberté de changer d’hébergeur ?

La réversibilité se prépare dans l’architecture et dans le contrat.

Dans l’architecture, trois choix limitent la dépendance : **conteneuriser** l’application pour qu’elle tourne à l’identique d’un fournisseur à l’autre, **décrire l’infrastructure sous forme de code** pour pouvoir la recréer ailleurs, et privilégier des **briques standard** (bases de données relationnelles, stockage objet compatible, files de messages ouvertes) plutôt que des services exclusifs à un fournisseur. Ce n’est pas un dogme : un service propriétaire peut être un bon choix s’il fait gagner beaucoup, à condition d’isoler son usage.

Dans le contrat, vérifiez au minimum :

| Clause | Ce qu’elle doit prévoir |
| --- | --- |
| Localisation | Pays des centres de données, des sauvegardes et des équipes d’administration |
| Sous-traitance | Liste des sous-traitants ultérieurs et information en cas de changement |
| Accès étrangers | Exposition à des lois non européennes, conduite en cas de demande d’une autorité |
| Disponibilité | Engagement de service, pénalités, procédure d’incident |
| Sauvegardes | Fréquence, durée de conservation, tests de restauration |
| Réversibilité | Restitution des données dans un format standard, délais, assistance, effacement certifié |
| Certifications | Périmètre exact (activités HDS, services qualifiés SecNumCloud), dates de validité |

Pour le code de l’application lui-même, la réversibilité relève du contrat de développement : c’est l’objet de notre article sur [la propriété du code source](/journal/propriete-code-source-reversibilite).

## En pratique : la démarche que nous recommandons

1. Classer les données de l’application par niveau de sensibilité dès le cadrage.
2. En déduire les labels obligatoires, puis les attentes des clients clés.
3. Fixer les objectifs de reprise (RTO, RPO) avec la direction, pas seulement avec l’informatique.
4. Choisir l’hébergeur sur cette base, puis concevoir une architecture portable.
5. Contractualiser localisation, sous-traitance, sauvegardes et réversibilité.
6. Tester la restauration et le plan de reprise avant la mise en production, puis chaque année.

Lorsque nous développons une [application web sur mesure](/services/applications-web), l’hébergement fait partie du cadrage : nous déployons sur l’infrastructure qui correspond à vos données et à vos clients, et la documentation permet de la reprendre ou de la déplacer. Pour savoir quel niveau d’hébergement votre projet exige, décrivez-le dans notre [diagnostic de projet](/estimation).
