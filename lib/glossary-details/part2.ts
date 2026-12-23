import type { GlossaryDetail } from "../glossary-details";

/** [À relire] Développements du lexique, partie 2 */
export const glossaryDetails2: Record<string, GlossaryDetail> = {
  saas: {
    details: [
      "Avec un SaaS, le client n’installe rien : il accède à l’application depuis un navigateur et paie un abonnement. L’éditeur se charge de l’hébergement, des mises à jour, de la sécurité et des sauvegardes pour l’ensemble de ses clients.",
      "Pour une entreprise qui détient un savoir-faire métier, transformer un outil interne en SaaS peut créer un revenu récurrent. Cela suppose de penser produit : architecture multi-tenant, gestion des abonnements, accompagnement des utilisateurs et feuille de route.",
    ],
    examples: [
      "Un outil de gestion conçu pour un réseau de cabinets et commercialisé à d’autres cabinets.",
      "Une plateforme de suivi réglementaire vendue par abonnement mensuel.",
      "Un portail métier proposé aux partenaires d’une fédération professionnelle.",
    ],
    related: ["multi-tenant", "mvp", "reversibilite"],
    guides: ["lancer-saas-b2b-multi-tenant", "saas-abonnements-facturation", "onboarding-utilisateurs-saas"],
    faq: [
      {
        q: "Quelle différence entre SaaS et application sur mesure ?",
        a: "Un SaaS est un produit partagé par de nombreux clients. Une application sur mesure est construite pour une seule entreprise, qui en possède le code.",
      },
      {
        q: "Peut-on transformer un outil interne en SaaS ?",
        a: "Oui, à condition de le rendre multi-clients, paramétrable et sécurisé, et de prévoir l’accompagnement commercial et le support.",
      },
    ],
  },
  sprint: {
    details: [
      "Le sprint est l’unité de temps des méthodes agiles, en particulier Scrum. Au début du sprint, l’équipe s’engage sur un ensemble de fonctionnalités prioritaires ; à la fin, elle présente ce qui fonctionne réellement lors d’une revue.",
      "Ce rythme régulier donne de la visibilité au client et lui permet d’ajuster les priorités à partir de ce qu’il voit, plutôt qu’à partir d’un document rédigé des mois plus tôt. Il limite l’effet tunnel des projets livrés en une fois.",
    ],
    examples: [
      "Une revue de sprint où les utilisateurs clés testent les nouveaux écrans.",
      "Une priorité réordonnée après un retour terrain inattendu.",
      "Une version mise en recette à la fin de chaque sprint.",
    ],
    related: ["user-story", "recette", "ci-cd"],
    guides: ["livrer-a-chaque-sprint", "user-stories-criteres-acceptation", "forfait-ou-regie-projet-web"],
    faq: [
      {
        q: "Quelle durée pour un sprint ?",
        a: "Le plus souvent une à quatre semaines ; deux semaines est un rythme courant pour les applications métier.",
      },
      {
        q: "Le client doit-il participer aux sprints ?",
        a: "Oui, au minimum aux revues et à la priorisation. Sa disponibilité pour trancher les questions est l’un des premiers facteurs de réussite.",
      },
    ],
  },
  sso: {
    details: [
      "Avec le SSO, l’utilisateur s’authentifie une fois auprès d’un fournisseur d’identité (Microsoft Entra ID, Google Workspace ou un annuaire d’entreprise), qui confirme ensuite son identité aux différentes applications. Les protocoles les plus utilisés sont SAML et OpenID Connect.",
      "Pour l’entreprise, le SSO centralise la gestion des accès : l’arrivée d’un collaborateur ouvre ses droits, son départ les coupe partout. Combiné à l’authentification multifacteur, il renforce nettement la sécurité.",
    ],
    examples: [
      "Les collaborateurs accèdent à l’intranet avec leur compte Microsoft 365.",
      "Un client grand compte se connecte au portail avec l’annuaire de son entreprise.",
      "La désactivation d’un compte à un départ coupe l’accès à toutes les applications.",
    ],
    related: ["mfa", "intranet", "multi-tenant"],
    guides: ["authentification-unique-sso", "authentification-mfa-passkeys", "gestion-des-droits-roles"],
    faq: [
      {
        q: "Le SSO est-il compatible avec une application sur mesure ?",
        a: "Oui. Une application sur mesure peut s’appuyer sur les protocoles standards SAML ou OpenID Connect pour déléguer l’authentification.",
      },
      {
        q: "Le SSO crée-t-il un point de défaillance unique ?",
        a: "Il concentre l’enjeu sur le compte principal, d’où l’importance de l’authentification multifacteur et d’une procédure d’accès de secours.",
      },
    ],
  },
  "sur-mesure": {
    details: [
      "Le développement sur mesure part des processus de l’entreprise pour concevoir l’outil, là où une solution du marché demande d’adapter les processus à l’outil. Le client possède généralement le code et décide seul des évolutions.",
      "Ce n’est pas toujours la bonne réponse. Pour la paie, la comptabilité ou la messagerie, des solutions éprouvées existent. Le sur-mesure prend son sens sur les processus différenciants, mal couverts par le marché, ou pour relier entre eux des outils standards.",
    ],
    examples: [
      "Un outil de chiffrage qui encode le savoir-faire technique d’une entreprise.",
      "Une application terrain adaptée aux contraintes précises des équipes.",
      "Une couche de pilotage qui réunit les données de plusieurs outils du marché.",
    ],
    related: ["application-metier", "no-code", "propriete-du-code"],
    guides: ["sur-mesure-ou-logiciel-du-marche", "construire-acheter-ou-assembler-application", "cout-application-web-sur-mesure"],
    faq: [
      {
        q: "Le sur-mesure est-il plus cher qu’une solution du marché ?",
        a: "L’investissement initial est souvent plus élevé, mais il n’y a pas de licences par utilisateur et l’outil colle aux processus. La comparaison se fait sur plusieurs années, coûts de contournement compris.",
      },
      {
        q: "Peut-on combiner sur-mesure et solutions du marché ?",
        a: "Oui, c’est souvent la meilleure approche : des solutions standards pour les fonctions communes, du sur-mesure pour ce qui fait la différence, et des intégrations entre les deux.",
      },
    ],
  },
  "tests-automatises": {
    details: [
      "Les tests automatisés vérifient le comportement de l’application à plusieurs niveaux : tests unitaires sur une fonction précise, tests d’intégration sur l’échange entre composants, tests de bout en bout qui simulent un utilisateur dans le navigateur.",
      "Ils sont exécutés à chaque modification du code. Leur valeur est de détecter une régression, c’est-à-dire une fonctionnalité qui marchait et ne marche plus, avant qu’un utilisateur ne la découvre en production.",
    ],
    examples: [
      "Un test qui vérifie le calcul d’une remise selon toutes les conditions tarifaires.",
      "Un scénario automatisé qui crée une commande de bout en bout dans le navigateur.",
      "Un test qui s’assure qu’un utilisateur n’accède pas aux données d’un autre client.",
    ],
    related: ["ci-cd", "recette", "dette-technique"],
    guides: ["tests-automatises-pourquoi", "recette-application-web", "securite-application-web-owasp"],
    faq: [
      {
        q: "Les tests automatisés remplacent-ils la recette ?",
        a: "Non. Ils vérifient que le code fait ce qui a été programmé ; la recette vérifie que c’est bien ce dont le métier a besoin.",
      },
      {
        q: "Faut-il tester tout le code ?",
        a: "L’objectif n’est pas un pourcentage, mais de couvrir les règles critiques, les calculs et les parcours principaux.",
      },
    ],
  },
  ux: {
    details: [
      "L’UX couvre tout ce qui fait qu’une application est facile et agréable à utiliser : l’organisation des écrans, la clarté des libellés, le nombre d’étapes, la rapidité, la gestion des erreurs, l’accessibilité. L’UI, ou interface utilisateur, en est la partie visuelle.",
      "Dans un outil métier utilisé toute la journée, chaque clic en trop se multiplie par des milliers d’usages. Une bonne UX se construit en observant les utilisateurs au travail, puis en testant des maquettes avec eux avant de développer.",
    ],
    examples: [
      "Une saisie réduite de dix champs à trois grâce aux valeurs proposées automatiquement.",
      "Des boutons agrandis pour une utilisation avec des gants sur tablette.",
      "Un message d’erreur qui explique quoi corriger au lieu d’un code technique.",
    ],
    related: ["maquette-interactive", "design-system", "application-metier"],
    guides: ["ux-applications-metier", "ateliers-utilisateurs-observation-terrain", "accessibilite-numerique-eaa-rgaa"],
    faq: [
      {
        q: "L’UX est-elle importante pour un outil interne ?",
        a: "Oui, peut-être plus encore : les utilisateurs n’ont pas le choix de l’outil, et une mauvaise ergonomie se paie en temps perdu, en erreurs et en contournements.",
      },
      {
        q: "Comment mesurer l’UX d’une application métier ?",
        a: "Par le temps nécessaire pour accomplir les tâches courantes, le taux d’erreurs, les demandes de support et l’adoption réelle.",
      },
    ],
  },
  webhook: {
    details: [
      "Un webhook fonctionne comme une notification entre applications : lorsqu’un événement survient (commande créée, paiement reçu, statut modifié), l’application source envoie immédiatement un message à une adresse web définie par l’application destinataire.",
      "Il évite d’interroger sans cesse un service pour savoir si quelque chose a changé. Pour être fiable, la réception doit vérifier l’authenticité du message, gérer les doublons et les messages arrivés dans le désordre, et prévoir une reprise en cas d’indisponibilité.",
    ],
    examples: [
      "La plateforme de paiement prévient l’application dès qu’un abonnement est réglé.",
      "La boutique en ligne signale chaque nouvelle commande à l’outil de préparation.",
      "Le CRM notifie l’ERP lorsqu’une affaire passe à l’état gagné.",
    ],
    related: ["api", "integration", "workflow"],
    guides: ["webhooks-fiabilite-synchronisation", "connecter-ses-outils-api-webhooks"],
    faq: [
      {
        q: "Que se passe-t-il si l’application destinataire est indisponible ?",
        a: "La plupart des services renvoient le webhook plusieurs fois. Il faut aussi prévoir un rattrapage par API pour les messages définitivement perdus.",
      },
      {
        q: "Comment savoir qu’un webhook est authentique ?",
        a: "Les services sérieux signent leurs messages ; l’application destinataire vérifie cette signature avant de traiter le contenu.",
      },
    ],
  },
  "ia-generative": {
    details: [
      "Les modèles d’IA générative, ou grands modèles de langage, comprennent et produisent du texte. Dans une entreprise, ils servent moins à rédiger qu’à traiter de l’information : extraire des données de documents, classer des demandes, résumer, répondre à partir d’une base documentaire.",
      "Leur intégration dans une application métier demande des garde-fous : vérification humaine des décisions importantes, respect des droits d’accès, choix d’un fournisseur compatible avec la confidentialité des données, et maîtrise des coûts d’utilisation.",
    ],
    examples: [
      "La lecture automatique des bons de commande reçus en PDF.",
      "Le tri et la priorisation des demandes arrivées au service client.",
      "Un assistant qui répond aux questions des équipes à partir des procédures internes.",
    ],
    related: ["rag", "mcp", "rgpd"],
    solutions: ["extraction-documents-ia", "base-de-connaissances-ia", "reponse-appels-offres"],
    guides: ["ia-generative-applications-metier-cas-usage", "securite-ia-generative-risques", "maitriser-couts-ia"],
    faq: [
      {
        q: "Nos données servent-elles à entraîner les modèles ?",
        a: "Pas avec les offres professionnelles des principaux fournisseurs, qui excluent cet usage contractuellement. Il faut le vérifier dans les conditions de chaque service.",
      },
      {
        q: "Que faire contre les erreurs de l’IA ?",
        a: "Faire répondre l’IA à partir de sources citées, contrôler ses résultats par des règles métier et garder une validation humaine là où une erreur coûte cher.",
      },
    ],
  },
  gmao: {
    details: [
      "Une GMAO structure le patrimoine technique (sites, lignes, équipements, sous-ensembles), planifie la maintenance préventive selon un calendrier ou des compteurs, et suit les interventions correctives depuis la demande jusqu’à la clôture.",
      "Elle produit l’historique qui manque souvent : pannes récurrentes, temps d’arrêt, coûts par équipement. Ces données permettent de décider s’il faut réparer, remplacer ou renforcer le préventif.",
    ],
    examples: [
      "Une révision déclenchée automatiquement toutes les 500 heures de fonctionnement.",
      "Une demande d’intervention déclarée depuis l’atelier avec une photo.",
      "Le suivi des contrôles réglementaires d’un parc de bâtiments.",
    ],
    related: ["application-metier", "mode-hors-ligne", "erp"],
    solutions: ["gmao-maintenance-sur-mesure", "application-gestion-interventions"],
    guides: ["industrie-maintenance-gmao", "application-gestion-interventions-terrain"],
    faq: [
      {
        q: "GMAO du marché ou sur mesure ?",
        a: "Une GMAO du marché convient aux besoins classiques. Le sur-mesure se justifie quand la maintenance doit s’intégrer finement à la production ou à des règles de sécurité spécifiques.",
      },
      {
        q: "Quels indicateurs suivre avec une GMAO ?",
        a: "Les plus courants sont le temps moyen entre pannes, le temps moyen de réparation, la part du préventif et les coûts de maintenance par équipement.",
      },
    ],
  },
  pwa: {
    details: [
      "Une PWA est une application web qui utilise les capacités modernes des navigateurs : installation sur l’écran d’accueil, fonctionnement hors ligne grâce à un service worker, notifications, accès à l’appareil photo ou à la géolocalisation.",
      "Un seul code sert à la fois aux ordinateurs, aux téléphones Android et iOS. Les applications natives restent utiles pour certains besoins matériels ou une intégration poussée au système, mais la PWA couvre la plupart des usages des applications métier.",
    ],
    examples: [
      "Une application d’intervention installée sur les téléphones des techniciens sans passer par un store.",
      "Un outil d’inventaire qui scanne les codes-barres avec l’appareil photo.",
      "Un portail client consultable hors ligne dans les transports.",
    ],
    related: ["mode-hors-ligne", "ux", "application-metier"],
    guides: ["application-mobile-ou-pwa", "application-hors-ligne-terrain", "performance-application-web"],
    faq: [
      {
        q: "Une PWA fonctionne-t-elle sur iPhone ?",
        a: "Oui. Les iPhone permettent d’installer une PWA sur l’écran d’accueil et de recevoir ses notifications, avec quelques limites par rapport à Android.",
      },
      {
        q: "Quand préférer une application native ?",
        a: "Pour des besoins matériels avancés (Bluetooth spécifique, traitements lourds sur l’appareil) ou une présence nécessaire dans les stores.",
      },
    ],
  },
  "no-code": {
    details: [
      "Les outils no-code permettent de créer des bases de données, des formulaires, des interfaces ou des automatisations en assemblant des blocs visuels. Ils rendent la création d’outils accessible à des personnes qui ne développent pas.",
      "Ils sont efficaces pour prototyper ou outiller un petit processus. Avec la croissance, les limites apparaissent : performances, règles complexes, sécurité fine, coûts par utilisateur et dépendance à un éditeur dont on ne maîtrise ni l’évolution ni la pérennité.",
    ],
    examples: [
      "Un formulaire de demande relié à un tableau partagé et à des notifications.",
      "Une automatisation qui copie les leads d’un formulaire dans le CRM.",
      "Un prototype d’application validé avec les utilisateurs avant un développement.",
    ],
    related: ["low-code", "sur-mesure", "workflow"],
    guides: ["no-code-low-code-limites", "construire-acheter-ou-assembler-application"],
    faq: [
      {
        q: "Quand passer du no-code au développement sur mesure ?",
        a: "Quand l’outil devient critique, que les données grossissent, que les règles se complexifient ou que les licences par utilisateur pèsent plus lourd que l’investissement.",
      },
      {
        q: "Peut-on migrer une application no-code ?",
        a: "Oui. Les données s’exportent en général ; la logique et les écrans sont à reconstruire, en s’appuyant sur l’existant comme spécification.",
      },
    ],
  },
  "low-code": {
    details: [
      "Les plateformes low-code fournissent des composants préconstruits (formulaires, tableaux, workflows, connecteurs) et permettent d’ajouter du code pour les besoins spécifiques. Elles s’adressent à des équipes techniques qui veulent produire plus vite.",
      "Le gain de rapidité au démarrage se paie par une dépendance à la plateforme : modèle de licence, limites techniques, compétences rares, difficulté à migrer. Le choix se fait en comparant le coût total sur plusieurs années.",
    ],
    examples: [
      "Une application d’approbation construite sur une plateforme d’entreprise.",
      "Un back-office généré à partir d’une base de données existante.",
      "Des formulaires métier assemblés puis complétés par quelques scripts.",
    ],
    related: ["no-code", "sur-mesure", "dette-technique"],
    guides: ["no-code-low-code-limites", "sur-mesure-ou-logiciel-du-marche"],
    faq: [
      {
        q: "Quelle différence entre no-code et low-code ?",
        a: "Le no-code vise les non-développeurs et ne demande aucune ligne de code. Le low-code vise les équipes techniques et permet d’écrire du code pour aller plus loin.",
      },
      {
        q: "Le low-code est-il adapté aux applications critiques ?",
        a: "Certaines plateformes le permettent, mais il faut évaluer la réversibilité, les performances et le coût des licences à l’échelle.",
      },
    ],
  },
  workflow: {
    details: [
      "Un workflow décrit un processus sous forme d’étapes, de rôles et de règles : une demande est créée, vérifiée, validée ou refusée, puis déclenche une action. Chaque étape a un responsable, un délai et des conditions de passage.",
      "Automatiser un workflow supprime les relances manuelles, garantit que les règles sont appliquées de la même façon pour tous et laisse une trace de chaque décision, utile en cas d’audit.",
    ],
    examples: [
      "Une demande d’achat validée par le manager, puis par la direction au-delà d’un seuil.",
      "Une non-conformité qui passe de la déclaration à l’analyse puis à l’action corrective.",
      "L’arrivée d’un collaborateur qui déclenche la création de ses accès et la commande de son matériel.",
    ],
    related: ["intranet", "webhook", "application-metier"],
    solutions: ["workflow-validation-demandes", "gestion-des-notes-de-frais", "onboarding-collaborateurs"],
    guides: ["workflow-validation-demandes", "digitaliser-processus-papier", "agents-ia-automatisation-processus"],
    faq: [
      {
        q: "Un workflow peut-il évoluer sans développement ?",
        a: "Les validateurs, seuils et délais peuvent être paramétrables. Une nouvelle logique métier demande en général un développement.",
      },
      {
        q: "Workflow et automatisation, est-ce la même chose ?",
        a: "Le workflow organise les étapes et les décisions humaines ; l’automatisation exécute sans intervention les tâches qui peuvent l’être. Les deux se combinent.",
      },
    ],
  },
  "portail-client": {
    details: [
      "Un portail client donne aux clients un accès direct à leurs informations : commandes, livraisons, factures, contrats, documents, demandes en cours. Chaque client, voire chaque utilisateur chez le client, ne voit que ce qui le concerne.",
      "Sa valeur dépend de la fraîcheur des informations affichées, donc de sa connexion aux outils internes (ERP, CRM, outil de gestion). Un portail qui affiche des données périmées génère plus d’appels qu’il n’en évite.",
    ],
    examples: [
      "Un distributeur qui suit ses commandes et télécharge ses factures à toute heure.",
      "Un client de cabinet qui dépose ses pièces et suit l’avancement de son dossier.",
      "Un acheteur qui recommande en un clic à partir de son historique.",
    ],
    related: ["extranet", "crm", "sso"],
    solutions: ["portail-client", "portail-commandes-b2b", "portail-locataires"],
    guides: ["portail-client-b2b", "espace-client-self-service"],
    faq: [
      {
        q: "Quelle différence entre portail client et extranet ?",
        a: "Le portail client est un extranet destiné aux clients. Le terme extranet couvre aussi les espaces fournisseurs ou partenaires.",
      },
      {
        q: "Comment encourager les clients à utiliser le portail ?",
        a: "En y mettant des informations qu’ils ne trouvent pas ailleurs, en simplifiant la connexion et en les y renvoyant systématiquement dans les échanges.",
      },
    ],
  },
  edi: {
    details: [
      "L’EDI remplace l’envoi de documents papier ou PDF par l’échange de fichiers structurés, lus directement par les systèmes des deux partenaires. Les normes les plus répandues sont EDIFACT, souvent dans ses variantes sectorielles, et des formats XML.",
      "Les échanges transitent souvent par un prestataire spécialisé qui assure la conversion et l’acheminement. Pour une PME, l’EDI est fréquemment exigé par un grand client ; l’enjeu est alors de l’intégrer à l’ERP pour éviter toute ressaisie.",
    ],
    examples: [
      "Une commande reçue d’une enseigne de distribution, intégrée automatiquement dans l’ERP.",
      "Un avis d’expédition envoyé au client au départ de la marchandise.",
      "Des factures transmises sous forme structurée à un donneur d’ordres.",
    ],
    related: ["api", "integration", "facturation-electronique"],
    guides: ["edi-echanges-commerciaux", "negoce-portail-commandes-b2b", "facturation-electronique-2026-pme-eti"],
    faq: [
      {
        q: "Quelle différence entre EDI et API ?",
        a: "L’EDI échange des documents normalisés, souvent par lots. Les API permettent des échanges en temps réel et plus souples. Les deux coexistent.",
      },
      {
        q: "La facturation électronique remplace-t-elle l’EDI ?",
        a: "Pour les factures, la réforme impose de passer par une plateforme agréée. L’EDI reste utilisé pour les commandes et les avis d’expédition.",
      },
    ],
  },
  rag: {
    details: [
      "Le RAG combine un moteur de recherche et un modèle d’IA générative. Lorsqu’un utilisateur pose une question, le système recherche les passages pertinents dans les documents de l’entreprise, puis demande au modèle de répondre uniquement à partir de ces extraits.",
      "Cette approche permet de citer les sources, de tenir compte de documents récents sans réentraîner de modèle et de filtrer les documents selon les droits de l’utilisateur. Sa qualité dépend d’abord de celle des documents indexés.",
    ],
    examples: [
      "Un assistant qui répond aux questions des techniciens à partir des notices des équipements.",
      "La recherche dans les procédures qualité avec citation de la version en vigueur.",
      "L’aide à la réponse aux appels d’offres à partir des mémoires techniques passés.",
    ],
    related: ["ia-generative", "mcp", "rgpd"],
    solutions: ["base-de-connaissances-ia", "gestion-documentaire"],
    guides: ["rag-ia-documents-internes", "preparer-donnees-pour-ia", "securite-ia-generative-risques"],
    faq: [
      {
        q: "Le RAG supprime-t-il les erreurs de l’IA ?",
        a: "Il les réduit fortement en ancrant les réponses dans des sources, sans les supprimer. Les citations permettent à l’utilisateur de vérifier.",
      },
      {
        q: "Faut-il entraîner un modèle sur nos documents ?",
        a: "Non. Le RAG utilise un modèle existant et lui fournit les extraits utiles au moment de la question.",
      },
    ],
  },
  mcp: {
    details: [
      "Le Model Context Protocol, publié en open source par Anthropic fin 2024, définit une manière commune pour les assistants d’IA d’accéder à des outils et à des données : lire des fichiers, interroger une base, appeler une fonction métier.",
      "Pour une entreprise, il permet d’exposer certaines fonctions de ses applications à un assistant d’IA sans développer une intégration différente par assistant. Les droits, la journalisation et la validation des actions sensibles restent à concevoir avec soin.",
    ],
    examples: [
      "Un assistant qui consulte le stock d’un article dans l’ERP pour répondre à un commercial.",
      "Un connecteur qui donne accès aux tickets du service client en lecture seule.",
      "Une action de création de demande soumise à confirmation de l’utilisateur.",
    ],
    related: ["ia-generative", "api", "rag"],
    guides: ["mcp-model-context-protocol", "agents-ia-automatisation-processus", "copilot-ou-ia-sur-mesure"],
    faq: [
      {
        q: "MCP remplace-t-il les API ?",
        a: "Non. Un serveur MCP s’appuie le plus souvent sur les API existantes et les présente d’une façon compréhensible par un assistant d’IA.",
      },
      {
        q: "Est-ce risqué de connecter une IA à nos outils ?",
        a: "Le risque se maîtrise par des droits limités, des actions en lecture seule par défaut, une confirmation humaine pour les écritures et la journalisation des appels.",
      },
    ],
  },
  "facturation-electronique": {
    details: [
      "La réforme française impose l’échange de factures entre entreprises assujetties à la TVA sous forme électronique structurée, via des plateformes agréées par l’administration, ainsi que la transmission de certaines données de transaction (e-reporting).",
      "Depuis le 1er septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques ; l’émission est obligatoire pour les grandes entreprises et les ETI depuis cette date, et pour les PME et micro-entreprises à partir du 1er septembre 2027. Les outils de gestion doivent donc produire et lire des factures structurées.",
    ],
    examples: [
      "Les factures fournisseurs reçues via la plateforme agréée et rapprochées des commandes.",
      "Les factures clients émises depuis l’ERP dans un format structuré.",
      "Les statuts de facture (reçue, acceptée, payée) remontés dans l’outil de gestion.",
    ],
    related: ["edi", "erp", "integration"],
    solutions: ["gestion-des-achats"],
    guides: ["facturation-electronique-2026-pme-eti", "digitaliser-les-achats", "qualite-des-donnees"],
    faq: [
      {
        q: "Un PDF envoyé par e-mail est-il une facture électronique ?",
        a: "Non, au sens de la réforme. La facture doit être émise dans un format structuré (comme Factur-X, UBL ou CII) et transiter par une plateforme agréée.",
      },
      {
        q: "Nos outils sur mesure sont-ils concernés ?",
        a: "Oui, s’ils émettent ou reçoivent des factures : ils doivent se connecter à une plateforme agréée, directement ou via l’ERP ou la comptabilité.",
      },
    ],
  },
  mfa: {
    details: [
      "L’authentification multifacteur combine au moins deux éléments de natures différentes : ce que l’on sait (mot de passe), ce que l’on possède (téléphone, clé de sécurité) et ce que l’on est (empreinte, visage). Le vol d’un seul facteur ne suffit plus pour se connecter.",
      "Les méthodes les plus robustes sont les clés de sécurité et les passkeys, résistantes au hameçonnage. Les codes par SMS restent préférables à l’absence de MFA, mais sont les plus faibles.",
    ],
    examples: [
      "Une connexion au portail client confirmée par une application d’authentification.",
      "Une passkey enregistrée sur le téléphone de l’utilisateur.",
      "Une MFA exigée uniquement pour les actions sensibles, comme un changement de RIB.",
    ],
    related: ["sso", "rgpd", "extranet"],
    guides: ["authentification-mfa-passkeys", "securite-application-web-owasp", "nis2-pme-eti"],
    faq: [
      {
        q: "Qu’est-ce qu’une passkey ?",
        a: "C’est une clé d’authentification stockée sur l’appareil de l’utilisateur, débloquée par son empreinte, son visage ou son code. Elle remplace le mot de passe et résiste au hameçonnage.",
      },
      {
        q: "La MFA gêne-t-elle les utilisateurs ?",
        a: "Peu, si elle est bien conçue : appareils de confiance mémorisés, passkeys, vérification renforcée seulement en cas de connexion inhabituelle.",
      },
    ],
  },
  tma: {
    details: [
      "La tierce maintenance applicative regroupe la maintenance corrective (correction des anomalies), préventive (mises à jour de sécurité et des composants), évolutive (nouvelles fonctionnalités) et la supervision de l’application en production.",
      "Un contrat de TMA précise les niveaux de service : délais de prise en charge et de correction selon la gravité, horaires couverts, modalités de demande et de suivi. Il prévoit aussi la réversibilité en fin de contrat.",
    ],
    examples: [
      "Une faille de sécurité d’une bibliothèque corrigée dans les jours qui suivent sa publication.",
      "Une anomalie bloquante prise en charge dans le délai prévu au contrat.",
      "Un lot d’évolutions planifié chaque trimestre.",
    ],
    related: ["dette-technique", "reversibilite", "ci-cd"],
    guides: ["maintenance-tma-application-web", "sauvegardes-plan-de-reprise", "dette-technique-expliquee-aux-dirigeants"],
    faq: [
      {
        q: "Une application peut-elle se passer de maintenance ?",
        a: "Non. Même sans évolution, ses composants et son environnement changent ; sans mises à jour, elle devient vulnérable et finit par ne plus fonctionner.",
      },
      {
        q: "Peut-on confier la TMA à un autre prestataire que celui qui a développé ?",
        a: "Oui, si le code et la documentation sont accessibles. Une phase de reprise permet au nouveau prestataire de s’approprier l’application.",
      },
    ],
  },
  "user-story": {
    details: [
      "La user story exprime un besoin en partant de la personne qui en bénéficie : son rôle, ce qu’elle veut faire et pourquoi. Elle est volontairement courte et sert de support à une conversation entre le métier et l’équipe de développement.",
      "Elle est complétée par des critères d’acceptation, des conditions vérifiables qui définissent quand la fonctionnalité est terminée. Ces critères servent ensuite de base aux tests et à la recette.",
    ],
    examples: [
      "En tant que technicien, je veux voir l’historique de l’équipement afin de préparer mon intervention.",
      "En tant que responsable des achats, je veux être alerté des commandes non confirmées afin de relancer le fournisseur.",
      "En tant que client, je veux télécharger mes factures afin de ne plus les demander par e-mail.",
    ],
    related: ["sprint", "recette", "cahier-des-charges"],
    guides: ["user-stories-criteres-acceptation", "cahier-des-charges-application-web"],
    faq: [
      {
        q: "Qui écrit les user stories ?",
        a: "Le plus souvent le responsable produit, avec les utilisateurs et l’équipe. Le client peut en rédiger, l’équipe les affine avec lui.",
      },
      {
        q: "Les user stories remplacent-elles le cahier des charges ?",
        a: "Dans un projet itératif, elles en sont souvent la forme détaillée, construite au fil du projet plutôt que figée au départ.",
      },
    ],
  },
  "migration-de-donnees": {
    details: [
      "Migrer des données ne se limite pas à les copier : il faut les extraire de l’ancien système, les nettoyer (doublons, champs mal remplis, valeurs incohérentes), les transformer vers le nouveau modèle, puis les charger et vérifier le résultat.",
      "Une migration réussie se répète plusieurs fois sur des copies avant la bascule réelle, avec des contrôles de cohérence (nombre d’enregistrements, totaux, échantillons vérifiés par les métiers). La bascule elle-même se planifie pour limiter l’interruption.",
    ],
    examples: [
      "La reprise de dix ans d’historique d’une base Access dans une nouvelle application.",
      "La fusion de fichiers clients tenus séparément par chaque agence.",
      "Le contrôle que le total des encours est identique avant et après bascule.",
    ],
    related: ["recette", "erp", "rgpd"],
    solutions: ["migration-access-application-web"],
    guides: ["migration-de-donnees-checklist", "migrer-base-access-application-web", "qualite-des-donnees"],
    faq: [
      {
        q: "Faut-il reprendre tout l’historique ?",
        a: "Pas forcément. On peut reprendre les données actives et archiver le reste en consultation, ce qui simplifie la migration.",
      },
      {
        q: "Combien de temps la bascule interrompt-elle l’activité ?",
        a: "Avec des répétitions préalables, la bascule se fait souvent sur un week-end ou une soirée, avec un retour arrière prévu en cas de problème.",
      },
    ],
  },
};
