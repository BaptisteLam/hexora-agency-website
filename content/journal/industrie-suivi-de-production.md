---
title: "Industrie : digitaliser le suivi de production à l’atelier, étape par étape"
seoTitle: "Digitaliser le suivi de production à l’atelier"
date: 2026-10-12
updated: 2026-10-12
category: "Secteurs"
service: "erp"
order: 40
excerpt: "Déclarations au poste, arrêts, rebuts, TRS, lien avec l’ERP : comment digitaliser le suivi de production d’un atelier sans projet MES démesuré."
tags: ["suivi de production", "MES", "TRS", "atelier", "ordres de fabrication"]
image:
  src: "/journal/industrie-suivi-de-production.webp"
  alt: "Ligne de production automatisée avec un pupitre de commande à écran tactile au premier plan"
  credit: "Homa Appliances"
  creditUrl: "https://unsplash.com/photos/_XDK4naBbgw"
keyPoints:
  - "Digitaliser le suivi de production consiste à capter au poste de travail ce qui se passe réellement (début et fin d’opération, quantités bonnes, rebuts, arrêts et leurs causes) et à le relier aux ordres de fabrication de l’ERP."
  - "Dans le modèle ISA-95 (IEC 62264), le suivi de production relève du niveau 3, celui de la gestion des opérations de fabrication, tandis que l’ERP occupe le niveau 4 ; la qualité du projet se joue à l’interface entre les deux."
  - "Le TRS (taux de rendement synthétique), défini en France par la norme NF E60-182, se calcule comme le produit de la disponibilité, de la performance et de la qualité ; il n’est fiable que si les arrêts et leurs causes sont correctement déclarés."
  - "On peut commencer par des déclarations simples sur tablette ou par scan, puis connecter progressivement les machines, par exemple via le standard OPC UA."
  - "Le choix entre MES du marché, module d’ERP et application sur mesure dépend de la spécificité des processus, du parc machines et des intégrations existantes."
faq:
  - q: "Quelle différence entre un ERP et un MES ?"
    a: "L’ERP planifie et gère l’entreprise : commandes, achats, stocks, ordres de fabrication, coûts. Le MES pilote l’exécution à l’atelier : qui fait quoi, sur quelle machine, avec quelles quantités, quels arrêts et quels contrôles. L’ERP raisonne en jours et en semaines, le MES en minutes ; les deux échangent les ordres de fabrication et les déclarations de production."
  - q: "Faut-il connecter les machines dès le départ ?"
    a: "Non. Les déclarations manuelles simplifiées, sur tablette ou par scan, apportent déjà une vision fiable de l’avancement et des rebuts. La connexion des machines vient ensuite, en commençant par les équipements goulots, là où la mesure automatique des arrêts et des cadences apporte le plus."
  - q: "Comment éviter que les opérateurs vivent le suivi de production comme de la surveillance ?"
    a: "En expliquant l’objectif (identifier les causes d’arrêt et les problèmes de flux, pas noter les personnes), en affichant les résultats à l’atelier, en associant les équipes au choix des causes d’arrêt et en informant le CSE en amont. Les indicateurs se lisent par poste, par machine et par cause, pas par individu."
  - q: "Combien de causes d’arrêt faut-il prévoir ?"
    a: "Peu : une liste courte, hiérarchisée en quelques familles, que l’opérateur choisit en un geste. Une liste trop longue produit des déclarations approximatives ou la cause « divers », qui rend l’analyse inutile. La liste s’affine ensuite à partir des données réelles."
  - q: "Quel matériel faut-il à l’atelier ?"
    a: "Selon l’environnement : tablettes durcies, écrans tactiles fixes au poste, terminaux de scan, parfois simples lecteurs de badges. Le critère principal est la rapidité de saisie avec des gants ou des mains sales, et la résistance à la poussière, aux chocs et aux projections."
sources:
  - title: "ISA-95 Standard: Enterprise-Control System Integration"
    publisher: "International Society of Automation"
    url: "https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard"
  - title: "NF E60-182 : indicateurs de performance des moyens de production (TRS, TRG, TRE)"
    publisher: "AFNOR"
    url: "https://www.boutique.afnor.org/en-gb/standard/nf-e60182/manufacturing-systems-performance-indications-overall-equipment-effectivene/fa120534/513"
  - title: "Taux de rendement synthétique (TRS) : comment mesurer et améliorer l’efficacité des équipements"
    publisher: "Kaizen Institute"
    url: "https://kaizen.com/fr/publications/trs-ameliorer-efficacite-equipements/"
  - title: "OPC Unified Architecture"
    publisher: "OPC Foundation"
    url: "https://opcfoundation.org/about/opc-technologies/opc-ua/"
---

Digitaliser le suivi de production, c’est remplacer les fiches suiveuses, les relevés papier et les ressaisies du soir par une déclaration au poste de travail, sur tablette, écran tactile ou par scan, reliée aux ordres de fabrication de l’ERP. L’atelier déclare en temps réel les débuts et fins d’opération, les quantités bonnes, les rebuts et les arrêts avec leur cause ; la direction obtient un avancement fiable, un TRS mesuré et une traçabilité exploitable. La bonne démarche commence par des déclarations simples sur un îlot pilote, puis connecte progressivement les machines, plutôt que de lancer un grand projet MES d’un bloc.

Ce guide s’adresse aux dirigeants, directeurs industriels et responsables de production de PME et d’ETI qui veulent sortir du papier sans transformer l’atelier en chantier informatique.

## Où se situe le suivi de production dans le système d’information ?

Le standard international ISA-95, aussi publié sous la référence IEC 62264, découpe l’entreprise industrielle en niveaux. D’après l’[International Society of Automation](https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard) :

| Niveau ISA-95 | Contenu | Outils typiques | Horizon de temps |
| --- | --- | --- | --- |
| 0 à 1 | Le procédé physique, les capteurs et actionneurs | Machines, capteurs, vannes | Millisecondes |
| 2 | Supervision et contrôle | Automates, supervision | Secondes |
| 3 | Gestion des opérations de fabrication | MES, suivi de production, qualité | Minutes, heures |
| 4 | Planification et logistique de l’entreprise | ERP | Jours, semaines |

Le suivi de production appartient au **niveau 3**. Le standard traite principalement de l’interface entre les niveaux 3 et 4, c’est-à-dire entre l’atelier et l’ERP. C’est exactement là que se jouent la plupart des projets : l’ERP envoie les ordres de fabrication, les gammes et les nomenclatures ; l’atelier renvoie les quantités produites, les consommations, les temps et les rebuts.

Un **MES** (Manufacturing Execution System) est l’outil qui pilote l’exécution de la production à l’atelier. Dans une PME, il n’est pas toujours nécessaire d’acheter un MES complet : une application ciblée de suivi de production couvre souvent l’essentiel du besoin.

## Quelles données faut-il capter à l’atelier ?

Toutes les données ne se valent pas. Voici celles qui apportent le plus, avec leur source possible :

| Donnée | Source possible | À quoi elle sert |
| --- | --- | --- |
| Début et fin d’opération par ordre de fabrication | Déclaration au poste, scan de la fiche suiveuse | Avancement réel, temps passés, coûts de revient |
| Quantités bonnes et rebuts, avec motif | Déclaration, balance, compteur machine | Rendement, qualité, réapprovisionnement |
| Arrêts et leurs causes | Signal machine pour la durée, opérateur pour la cause | TRS, priorités d’amélioration, maintenance |
| Consommations et numéros de lot | Scan des étiquettes matières | Traçabilité amont et aval, stocks justes |
| Contrôles qualité | Saisie guidée par le plan de contrôle | Non-conformités, preuves d’audit |
| Présence et affectation des opérateurs | Badge ou sélection rapide | Charge par poste, compétences, analytique |

La tentation est de tout capter. Mieux vaut commencer par les deux ou trois données qui répondent à la question qui coûte le plus cher aujourd’hui : « où en est cette commande ? », « pourquoi cette ligne n’atteint pas sa cadence ? », « quel lot a servi pour ce produit ? ».

![Opérateurs travaillant autour d’une ligne d’assemblage circulaire dans un atelier lumineux](/journal/industrie-suivi-de-production-2.webp "Le suivi de production se conçoit à partir des gestes réels des opérateurs. Photo : Homa Appliances / Unsplash")

## Le TRS : l’indicateur clé, à condition de bien le mesurer

Le **TRS** (taux de rendement synthétique, en anglais OEE) mesure l’efficacité globale d’un équipement. En France, il est défini avec le TRG et le TRE par la norme [NF E60-182](https://www.boutique.afnor.org/en-gb/standard/nf-e60182/manufacturing-systems-performance-indications-overall-equipment-effectivene/fa120534/513) de l’AFNOR. Comme le résume le [Kaizen Institute](https://kaizen.com/fr/publications/trs-ameliorer-efficacite-equipements/), il se calcule ainsi :

**TRS = Disponibilité × Performance × Qualité**

Chaque facteur isole une famille de pertes :

- **la disponibilité** baisse quand l’équipement est arrêté alors qu’il devrait produire : pannes, changements de série, réglages ;
- **la performance** baisse quand il tourne moins vite que sa cadence de référence : micro-arrêts, ralentissements, marche à vide ;
- **la qualité** baisse quand des pièces sont rebutées ou retouchées, y compris au démarrage.

Le calcul est simple ; la mesure ne l’est pas. Un TRS n’a de valeur que si trois conditions sont réunies :

1. **Une cadence de référence juste** pour chaque produit et chaque machine, et non une valeur moyenne approximative.
2. **Des arrêts déclarés avec leur cause**, au moment où ils se produisent, dans une liste courte et compréhensible.
3. **Des règles de calcul stables** : ce qui compte comme temps requis, comment on traite les arrêts planifiés, les essais, les pauses.

Sans ces conditions, le TRS devient un chiffre que chacun conteste en réunion. Avec elles, il désigne les pertes à attaquer en priorité, ce qui est son seul intérêt. Il prend alors place dans un [tableau de bord de pilotage](/journal/tableau-de-bord-pilotage-kpi) partagé entre l’atelier et la direction.

## Saisie manuelle, scan ou connexion des machines ?

Trois niveaux de captation coexistent, et se combinent souvent dans un même atelier :

| Niveau | Principe | Avantages | Limites |
| --- | --- | --- | --- |
| Déclaration au poste | L’opérateur déclare début, fin, quantités, arrêts sur un écran tactile | Rapide à déployer, fonctionne sur tout le parc | Dépend de la rigueur de saisie, imprécis sur les micro-arrêts |
| Scan | Codes-barres ou QR sur les fiches suiveuses, emplacements et lots | Supprime les erreurs de recopie, idéal pour la traçabilité | Demande un étiquetage discipliné |
| Connexion machine | Récupération automatique des états, compteurs et alarmes | Mesure exacte des arrêts et des cadences | Hétérogénéité du parc, interfaces à développer |

Pour la connexion, le standard **OPC UA** est devenu la référence : la [fondation OPC](https://opcfoundation.org/about/opc-technologies/opc-ua/) le décrit comme une architecture orientée services, indépendante des plateformes, utilisable du micro-contrôleur embarqué jusqu’au cloud. Les machines récentes le proposent souvent ; les plus anciennes se connectent par des boîtiers d’acquisition qui lisent des signaux simples (marche, arrêt, comptage de cycles).

Le schéma le plus efficace : **la machine dit quand elle s’arrête, l’opérateur dit pourquoi**. On combine la précision de la mesure automatique et la connaissance du terrain.

## MES du marché, module d’ERP ou application sur mesure ?

La question ne se tranche pas par principe, mais par l’adéquation à vos processus.

| Votre situation | Option à examiner en premier |
| --- | --- |
| Votre ERP propose un module atelier qui couvre vos déclarations et votre parc est simple | Le module de l’ERP, éventuellement complété |
| Processus standards, forte exigence réglementaire, budget et équipe pour un projet structuré | Un MES du marché |
| Processus spécifiques, parc machines hétérogène, plusieurs outils à relier, besoin d’ergonomie poussée au poste | Une application de suivi sur mesure, intégrée à l’ERP |
| Besoin immédiat sur un îlot, sans visibilité sur la cible | Une application ciblée, conçue pour évoluer ou être remplacée |

Dans le dernier cas comme dans le troisième, l’application dialogue avec l’ERP existant, qu’il s’agisse de [SAP Business One](/integrations/sap-business-one), d’[Odoo](/integrations/odoo) ou d’un autre outil, via une [couche d’intégration](/services/integrations-api) qui synchronise ordres de fabrication, nomenclatures et stocks. Si votre ERP lui-même montre ses limites, l’[approche modulaire](/journal/erp-pme-approche-modulaire) permet de le faire évoluer sans tout remplacer.

## Comment mener le projet sans perturber la production ?

1. **Choisir un îlot pilote** représentatif, avec un chef d’équipe volontaire et un problème concret à résoudre.
2. **Observer les postes** : gestes, gants, bruit, éclairage, temps disponible entre deux cycles. L’écran se conçoit à partir de là.
3. **Définir la liste des causes d’arrêt** avec les opérateurs et la maintenance, en peu de familles.
4. **Livrer une première version** de déclaration au poste reliée aux ordres de fabrication, en quelques sprints.
5. **Afficher les résultats à l’atelier** dès les premières semaines : avancement, arrêts principaux, rebuts.
6. **Connecter les machines goulots** une fois les déclarations stabilisées.
7. **Étendre** îlot par îlot, en supprimant au fur et à mesure les fiches papier remplacées.

Deux précautions. Associez le CSE en amont : un dispositif qui enregistre l’activité au poste relève de son information-consultation, et l’adhésion des équipes en dépend. Et gardez une procédure dégradée simple en cas de panne réseau, pour que la production ne dépende jamais d’un écran.

Les principes de [digitalisation d’un processus papier](/journal/digitaliser-processus-papier) s’appliquent pleinement : partir du processus réel, simplifier avant d’automatiser, mesurer le temps gagné.

## Ce que l’atelier y gagne, au-delà des chiffres

Bien conçu, le suivi de production n’est pas un outil de contrôle mais un outil de travail. L’opérateur trouve au poste la gamme, le plan et les instructions à jour ; le chef d’équipe voit sa charge et ses retards sans faire le tour de l’atelier ; la qualité retrouve un lot en quelques clics au lieu de fouiller des classeurs ; la direction pilote sur des données qu’elle n’a plus à faire vérifier.

Vous voulez sortir du papier à l’atelier ou relier votre production à votre ERP ? Notre [page Industrie](/secteurs/industrie) présente les applications que nous concevons pour les sites de production, et notre [diagnostic de projet](/estimation) vous permet de décrire votre situation en deux minutes pour recevoir une première analyse.
