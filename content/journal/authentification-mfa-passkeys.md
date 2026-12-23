---
title: "Authentification forte, MFA et passkeys : sécuriser l’accès à vos applications"
seoTitle: "MFA et passkeys : sécuriser vos applications"
date: 2026-10-13
updated: 2026-10-13
category: "Sécurité & conformité"
service: "applications-web"
order: 86
excerpt: "SMS, application d’authentification, clé de sécurité, passkeys : quelles méthodes d’authentification forte choisir pour une application métier, et comment les déployer."
tags: ["authentification multifacteur", "MFA", "passkeys", "FIDO2 WebAuthn", "sécurité des accès"]
image:
  src: "/journal/authentification-mfa-passkeys.webp"
  alt: "Empreinte digitale lumineuse au centre d’un lecteur circulaire sombre"
  credit: "George Prentzas"
  creditUrl: "https://unsplash.com/photos/glowing-fingerprint-on-circular-scanner-SRFG7iwktDk"
keyPoints:
  - "L’authentification multifacteur (MFA) combine au moins deux facteurs de catégories différentes : ce que l’on sait, ce que l’on possède, ce que l’on est."
  - "Une étude de Microsoft Research a estimé que l’activation de la MFA réduisait de 99,22 % le risque de compromission des comptes observés."
  - "Toutes les méthodes ne se valent pas : le SMS est déconseillé par l’ANSSI, et les codes à usage unique saisis à la main ne résistent pas à l’hameçonnage."
  - "Les passkeys, fondées sur le standard FIDO et WebAuthn, résistent à l’hameçonnage par construction : la clé privée ne quitte pas l’appareil ou le gestionnaire de l’utilisateur et n’est utilisable que sur le bon site."
  - "Dans une application métier, on adapte le niveau d’authentification au profil et à l’action : authentification unique pour les salariés, méthodes résistantes à l’hameçonnage pour les administrateurs, vérification renforcée pour les opérations sensibles."
faq:
  - q: "Une passkey remplace-t-elle le mot de passe ?"
    a: "Oui, elle peut le remplacer entièrement : l’utilisateur se connecte en déverrouillant son téléphone ou son ordinateur (empreinte, visage ou code). Comme la passkey combine la possession de l’appareil et un geste de déverrouillage, elle constitue à elle seule une authentification forte. En pratique, beaucoup d’applications conservent un mot de passe en secours pendant la transition."
  - q: "L’empreinte digitale est-elle envoyée au serveur ?"
    a: "Non. Avec une passkey, la biométrie sert uniquement à déverrouiller la clé stockée sur l’appareil. Le serveur ne reçoit qu’une signature cryptographique ; il ne stocke ni empreinte, ni image du visage, ni secret réutilisable."
  - q: "Que se passe-t-il si un utilisateur perd son téléphone ?"
    a: "Les passkeys synchronisées sont récupérées sur un nouvel appareil via le compte du gestionnaire de l’utilisateur. Pour les passkeys liées à un seul appareil ou à une clé physique, il faut avoir enregistré une seconde méthode (une autre clé, des codes de secours) ou passer par une procédure de récupération avec vérification d’identité. Ce parcours doit être conçu dès le départ."
  - q: "Faut-il imposer la MFA aux clients d’un portail B2B ?"
    a: "C’est recommandé dès que le portail donne accès à des données sensibles ou permet d’engager l’entreprise (commandes, coordonnées bancaires). Pour limiter la friction, on propose les passkeys en priorité, on mémorise les appareils de confiance pendant une durée raisonnable et l’on réserve une vérification supplémentaire aux actions sensibles."
  - q: "Faut-il encore forcer le changement de mot de passe tous les 90 jours ?"
    a: "Non. Le NIST interdit désormais d’exiger des changements périodiques et ne les impose qu’en cas de compromission ; l’ANSSI ne les recommande pas non plus pour les utilisateurs standards. Mieux vaut des mots de passe longs, vérifiés contre les listes de mots de passe compromis, et la MFA."
sources:
  - title: "Recommandations relatives à l’authentification multifacteur et aux mots de passe"
    publisher: "ANSSI"
    url: "https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe"
  - title: "Sécurité : authentifier les utilisateurs"
    publisher: "CNIL"
    url: "https://www.cnil.fr/fr/securite-authentifier-les-utilisateurs"
  - title: "Digital Identity Guidelines: Authentication and Authenticator Management (SP 800-63B-4)"
    publisher: "NIST"
    url: "https://pages.nist.gov/800-63-4/sp800-63b.html"
  - title: "Passkeys"
    publisher: "FIDO Alliance"
    url: "https://fidoalliance.org/passkeys/"
  - title: "How effective is multifactor authentication at deterring cyberattacks?"
    publisher: "Microsoft Research"
    url: "https://www.microsoft.com/en-us/research/publication/how-effective-is-multifactor-authentication-at-deterring-cyberattacks/"
  - title: "Web Authentication: An API for accessing Public Key Credentials, Level 3"
    publisher: "W3C"
    url: "https://www.w3.org/TR/webauthn-3/"
---

Pour sécuriser l’accès à une application métier, la règle est simple : un mot de passe seul ne suffit plus, et toutes les authentifications fortes ne se valent pas. L’authentification multifacteur (MFA) doit être la norme, au minimum pour les administrateurs et les accès depuis l’extérieur, et il faut privilégier les méthodes qui résistent à l’hameçonnage, comme les **passkeys** et les clés de sécurité, plutôt que le SMS ou les codes à recopier. Pour les salariés, le plus efficace est souvent de déléguer l’authentification à l’annuaire de l’entreprise, qui applique déjà ces règles.

## Qu’est-ce que l’authentification multifacteur ?

L’authentification multifacteur consiste à prouver son identité avec au moins deux facteurs appartenant à des catégories différentes. La [CNIL](https://www.cnil.fr/fr/securite-authentifier-les-utilisateurs) en retient trois : ce que l’on **sait** (un mot de passe, un code), ce que l’on **possède** (un téléphone, une clé physique, une carte), ce que l’on **est** (une empreinte, un visage).

La nuance compte. L’[ANSSI](https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe) distingue la « double authentification », qui peut reposer sur deux éléments de la même catégorie (deux mots de passe, par exemple), de l’authentification multifacteur proprement dite. Demander un mot de passe puis une question secrète n’est pas de la MFA : ce sont deux choses que l’on sait, et toutes deux peuvent être volées de la même manière.

L’efficacité de la MFA est bien documentée. Une [étude de Microsoft Research](https://www.microsoft.com/en-us/research/publication/how-effective-is-multifactor-authentication-at-deterring-cyberattacks/) publiée en 2023, portant sur des comptes de sa plateforme d’identité qui présentaient une activité suspecte, a estimé que la MFA réduisait de 99,22 % le risque de compromission sur l’ensemble des comptes étudiés, et de 98,56 % pour ceux dont les identifiants avaient fuité.

## Toutes les méthodes se valent-elles ?

Non. La menace principale aujourd’hui est l’**hameçonnage en temps réel** : un faux site, identique au vrai, récupère le mot de passe et le code saisis par l’utilisateur et les rejoue immédiatement sur le vrai site. Face à cette attaque, une méthode qui consiste à recopier un code ne protège pas : l’utilisateur le donne lui-même à l’attaquant.

| Méthode | Résiste à l’hameçonnage | Ergonomie | Ce qu’en disent les référentiels |
| --- | --- | --- | --- |
| Mot de passe seul | Non | Bonne, mais mots de passe réutilisés | Insuffisant pour des données sensibles |
| Code reçu par SMS | Non | Moyenne, dépend du réseau | Déconseillé par l’ANSSI (détournement de ligne, protocoles vulnérables) ; usage restreint par le NIST |
| Code d’une application d’authentification (TOTP) | Non | Moyenne | Le NIST rappelle qu’un code saisi à la main n’est pas résistant à l’hameçonnage |
| Notification à valider sur le téléphone | Partiellement | Bonne | Exposée aux validations par lassitude si l’on ne fait pas recopier un nombre affiché |
| Passkey synchronisée | Oui | Très bonne | Admise par le NIST au niveau d’assurance intermédiaire (AAL2) |
| Clé de sécurité ou passkey liée à un appareil | Oui | Bonne, un objet à ne pas perdre | Admise par le NIST au niveau le plus élevé (AAL3), contrairement aux passkeys synchronisées |

La version 4 des lignes directrices du [NIST sur l’authentification](https://pages.nist.gov/800-63-4/sp800-63b.html) va plus loin : au niveau d’assurance intermédiaire, le service doit **proposer** au moins une option résistante à l’hameçonnage. C’est une bonne cible pour toute application qui manipule des données clients ou financières.

## Les passkeys, expliquées simplement

Une **passkey** est un identifiant de connexion fondé sur les standards de la [FIDO Alliance](https://fidoalliance.org/passkeys/) et sur la norme [WebAuthn du W3C](https://www.w3.org/TR/webauthn-3/), qui remplace le mot de passe par une paire de clés cryptographiques. Le fonctionnement tient en trois idées :

1. **À l’inscription**, l’appareil de l’utilisateur crée une paire de clés propre à ce site. La clé publique est envoyée au serveur ; la clé privée reste sur l’appareil ou dans le gestionnaire de l’utilisateur.
2. **À la connexion**, le serveur envoie un défi que l’appareil signe avec la clé privée, après que l’utilisateur l’a déverrouillé (empreinte, visage ou code de l’appareil).
3. **La passkey est liée au nom de domaine** du site. Sur un faux site, même parfaitement imité, elle ne fonctionne tout simplement pas : c’est ce qui la rend résistante à l’hameçonnage par construction.

Le serveur ne stocke aucun secret réutilisable : une fuite de sa base ne livre que des clés publiques, inutilisables pour se connecter. Et la biométrie ne quitte jamais l’appareil.

On distingue deux familles. Les **passkeys synchronisées** sont copiées d’un appareil à l’autre par le gestionnaire de l’utilisateur, ce qui règle le problème du téléphone perdu. Les **passkeys liées à un appareil**, notamment sur une clé de sécurité physique, ne le quittent jamais et offrent le niveau d’assurance le plus élevé, au prix d’une gestion plus stricte. L’adoption progresse : dans une enquête commandée par la FIDO Alliance en 2024, 53 % des personnes interrogées déclaraient avoir activé les passkeys sur au moins un de leurs comptes.

![Trousseau de trois clés argentées posé sur un fond blanc](/journal/authentification-mfa-passkeys-2.webp "Une passkey par site : chaque clé n’ouvre que la porte pour laquelle elle a été créée. Photo : Jozsef Hocza / Unsplash")

## Que mettre en place selon le profil des utilisateurs ?

Une application métier sert des publics différents, qui n’appellent pas la même réponse.

| Profil | Recommandation | Pourquoi |
| --- | --- | --- |
| Salariés | Authentification unique via l’annuaire de l’entreprise, qui impose la MFA | Une seule politique, un départ géré en un clic, pas de mot de passe supplémentaire |
| Administrateurs et comptes à privilèges | Méthode résistante à l’hameçonnage obligatoire (clé de sécurité, passkey) | Un compte administrateur compromis donne accès à tout |
| Clients et partenaires d’un portail B2B | Passkeys proposées en priorité, application d’authentification en secours | Sécurité élevée sans imposer d’outil à des personnes extérieures |
| Postes partagés en atelier ou en entrepôt | Session courte, badge ou code personnel, droits limités au poste | Ergonomie terrain, traçabilité par personne |

Pour les salariés, déléguer l’authentification à [Microsoft Entra ID ou Google Workspace](/journal/authentification-unique-sso) est presque toujours la meilleure option : la politique de MFA, l’accès conditionnel et la désactivation des comptes se gèrent à un seul endroit. C’est un point que nous intégrons systématiquement lors des connexions avec [Microsoft 365](/integrations/microsoft-365).

Pour un [portail client B2B](/journal/portail-client-b2b), la logique est différente : l’application gère elle-même ses comptes, et l’ergonomie conditionne l’adoption. Les passkeys sont alors un avantage, pas une contrainte.

### Renforcer la vérification au moment des actions sensibles

Le niveau d’authentification ne se décide pas seulement à la connexion. Certaines actions justifient une **vérification renforcée** au moment où elles sont demandées, même si l’utilisateur est déjà connecté : modifier des coordonnées bancaires, valider un paiement, exporter une base clients, attribuer des droits d’administration. Combinée à une [gestion fine des rôles](/journal/gestion-des-droits-roles), cette vérification limite fortement l’impact d’une session détournée.

## Le mot de passe disparaît-il ?

Pas encore. Pendant la transition, il reste la méthode de secours de nombreux comptes. Autant qu’il soit bien géré, et les règles ont changé :

- **La longueur prime sur la complexité.** Le NIST exige au moins 15 caractères pour un mot de passe utilisé seul et interdit d’imposer des règles de composition (majuscule, chiffre, caractère spécial).
- **Pas de changement périodique forcé.** Le NIST l’interdit, sauf en cas de compromission ; l’ANSSI ne le recommande pas pour les utilisateurs standards.
- **Un stockage à l’état de l’art.** La CNIL demande de ne conserver qu’une empreinte du mot de passe, calculée avec une fonction conçue pour cet usage et un sel, et proscrit les fonctions obsolètes comme MD5 ou SHA-1.
- **Les gestionnaires de mots de passe bienvenus.** La CNIL range parmi les mauvaises pratiques le blocage du copier-coller et de la saisie automatique dans les formulaires.
- **Une limitation des tentatives** pour freiner les attaques par essais successifs, sujet traité dans notre article sur [l’OWASP Top 10](/journal/securite-application-web-owasp).

## La récupération de compte, maillon faible de la chaîne

Une authentification forte peut être contournée par un parcours de récupération faible. Si « j’ai perdu mon téléphone » mène à un simple lien envoyé par e-mail ou à un code par SMS, l’attaquant passera par là.

Quelques principes :

1. **Permettre plusieurs méthodes** dès l’inscription : deux passkeys, ou une passkey et des codes de secours imprimés.
2. **Exiger une vérification d’identité** pour les réinitialisations traitées par le support, avec une procédure écrite.
3. **Notifier l’utilisateur** de toute nouvelle méthode ajoutée ou de toute récupération, sur un canal distinct.
4. **Journaliser** chaque changement de méthode d’authentification.

## Comment déployer sans braquer les utilisateurs ?

L’authentification forte échoue rarement pour des raisons techniques. Elle échoue quand les utilisateurs la vivent comme une contrainte imposée du jour au lendemain. Un déploiement réussi suit généralement ces étapes :

1. **Commencer par les administrateurs** et les comptes à privilèges, sans exception.
2. **Proposer avant d’imposer** : un enrôlement guidé, en quelques écrans, avec une période pendant laquelle l’activation est encouragée mais pas encore obligatoire.
3. **Mémoriser les appareils de confiance** pendant une durée raisonnable, pour ne pas redemander un second facteur à chaque connexion depuis le poste habituel.
4. **Mesurer** le taux d’enrôlement et les demandes au support, et ajuster.
5. **Expliquer le pourquoi**, avec des exemples concrets d’attaques, dans la logique de [conduite du changement](/journal/conduite-du-changement-nouvel-outil) qui accompagne tout nouvel outil.

L’authentification se conçoit dès le début d’un projet, pas au moment de la mise en production. Toutes les [applications que nous développons](/services/applications-web) intègrent l’authentification forte, les passkeys et l’authentification unique selon vos publics. Pour faire le point sur la sécurité des accès d’une application existante ou à venir, [contactez-nous](/contact).
