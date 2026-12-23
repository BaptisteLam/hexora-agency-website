import type { Solution } from "../solutions";

/** [À relire] Cas d'usage : opérations terrain, planification, stocks et logistique */
export const operationSolutions: Solution[] = [
  {
    slug: "application-gestion-interventions",
    name: "Application de gestion des interventions",
    short: "Interventions terrain",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "mobile",
    headline: "Vos interventions planifiées, réalisées et facturées sans ressaisie.",
    intro:
      "Du bureau qui planifie au technicien qui intervient, une seule application : ordres de mission sur mobile, rapports signés sur place, pièces consommées et temps passés remontés directement vers la facturation.",
    signs: [
      "Les techniciens reçoivent leur planning par téléphone ou par message, et les changements de dernière minute se perdent.",
      "Les rapports d’intervention sont rédigés sur papier puis ressaisis au bureau, parfois plusieurs jours après.",
      "Personne ne sait, à un instant donné, quelles interventions sont terminées, en retard ou à reprogrammer.",
      "La facturation attend les bons signés et les pièces consommées arrivent incomplètes.",
    ],
    features: [
      { title: "Planning par technicien", text: "Vue semaine par équipe, glisser-déposer, prise en compte des compétences, des zones et des absences." },
      { title: "Ordre de mission mobile", text: "Adresse, historique de l’équipement, consignes et pièces jointes disponibles sur le téléphone du technicien." },
      { title: "Rapport et signature sur place", text: "Check-lists propres à chaque type d’intervention, photos, signature du client et envoi automatique du compte rendu." },
      { title: "Fonctionnement hors réseau", text: "Saisie en sous-sol ou en zone blanche, synchronisation automatique au retour du réseau." },
      { title: "Pièces et temps passés", text: "Consommation de pièces décomptée du stock du véhicule, temps de trajet et de travail horodatés." },
      { title: "Passage à la facturation", text: "Les interventions validées alimentent la facturation ou l’ERP, avec le détail attendu par le client." },
    ],
    data: ["Clients et sites", "Équipements installés", "Ordres d’intervention", "Techniciens et compétences", "Pièces et stocks embarqués", "Rapports et signatures"],
    firstRelease: [
      "Planning partagé et ordres de mission sur mobile",
      "Rapport d’intervention avec photos et signature",
      "Tableau de suivi des interventions du jour",
    ],
    integrations: ["sage", "odoo", "microsoft-365", "pennylane"],
    sectors: [
      { sector: "btp", text: "Interventions de SAV et de levée de réserves rattachées au chantier et au lot concerné." },
      { sector: "immobilier", text: "Demandes des locataires transformées en interventions, avec suivi visible par le gestionnaire." },
      { sector: "industrie", text: "Maintenance chez le client final, avec l’historique de chaque machine installée." },
      { sector: "services-b2b", text: "Prestations récurrentes planifiées selon les contrats et leurs fréquences de passage." },
    ],
    guides: ["application-gestion-interventions-terrain", "application-hors-ligne-terrain", "application-mobile-ou-pwa", "signature-electronique-application-metier"],
    related: ["planification-des-ressources", "gmao-maintenance-sur-mesure", "gestion-sav-reclamations"],
    faq: [
      {
        q: "L’application fonctionne-t-elle sans connexion ?",
        a: "Oui, si votre terrain l’exige. Les ordres de mission sont chargés à l’avance sur le téléphone, la saisie reste possible hors réseau et tout se synchronise au retour de la connexion.",
      },
      {
        q: "Faut-il installer une application depuis les stores ?",
        a: "Pas nécessairement. Une application web installable (PWA) suffit dans la plupart des cas ; une application native se justifie pour des besoins matériels particuliers.",
      },
      {
        q: "Peut-on reprendre l’historique de nos interventions ?",
        a: "Oui. Clients, sites, équipements et historique sont repris depuis vos tableurs ou votre outil actuel lors d’une migration testée avant la mise en service.",
      },
    ],
  },
  {
    slug: "planification-des-ressources",
    name: "Outil de planification des ressources",
    short: "Planification",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "hero",
    headline: "Un planning partagé qui tient compte de la réalité du terrain.",
    intro:
      "Équipes, machines, véhicules, salles : nous construisons l’outil de planification qui applique vos règles d’affectation, signale les conflits et se met à jour quand le terrain change.",
    signs: [
      "Le planning vit dans un tableur que seule une personne sait vraiment maintenir.",
      "Les conflits (double affectation, compétence manquante, absence) sont découverts le jour même.",
      "Chaque service a son propre planning et personne n’a la vue d’ensemble de la charge.",
      "Replanifier après un imprévu prend une demi-journée de téléphone.",
    ],
    features: [
      { title: "Vues par ressource et par période", text: "Jour, semaine, mois ; par personne, équipe, machine ou site, selon qui consulte." },
      { title: "Règles d’affectation", text: "Compétences, habilitations, temps de trajet, durées légales de travail : l’outil vérifie avant d’affecter." },
      { title: "Détection des conflits", text: "Surcharges, doublons et absences signalés en temps réel, avec des propositions de remplacement." },
      { title: "Charge et capacité", text: "Comparaison de la charge prévue et de la capacité disponible pour anticiper les recrutements ou la sous-traitance." },
      { title: "Diffusion automatique", text: "Chaque personne reçoit son planning à jour sur mobile, avec notification des changements." },
      { title: "Historique des modifications", text: "Qui a changé quoi et quand, pour comprendre les écarts entre le prévu et le réalisé." },
    ],
    data: ["Ressources (personnes, machines, véhicules)", "Compétences et habilitations", "Absences et disponibilités", "Tâches et missions à planifier", "Règles d’affectation", "Réalisé et écarts"],
    firstRelease: [
      "Planning partagé par équipe avec glisser-déposer",
      "Contrôle des compétences et des absences",
      "Diffusion du planning individuel sur mobile",
    ],
    integrations: ["microsoft-365", "sage", "odoo"],
    sectors: [
      { sector: "industrie", text: "Ordonnancement de la charge atelier par îlot, en fonction des ordres de fabrication et des capacités machines." },
      { sector: "btp", text: "Affectation des compagnons et des engins aux chantiers, avec les habilitations exigées sur site." },
      { sector: "sante-medico-social", text: "Plannings de soignants et d’intervenants à domicile respectant les qualifications et les temps de repos." },
      { sector: "logistique-transport", text: "Affectation des chauffeurs et des quais selon les créneaux de chargement et les temps de conduite." },
    ],
    guides: ["planification-des-ressources", "remplacer-excel-par-une-application", "suivi-des-temps-application"],
    related: ["application-gestion-interventions", "suivi-de-chantier", "application-suivi-des-temps"],
    faq: [
      {
        q: "L’outil peut-il proposer automatiquement un planning ?",
        a: "Oui, pour les règles qui s’expriment clairement : il peut proposer une affectation optimisée que le planificateur ajuste. Nous commençons généralement par l’aide à la décision avant d’automatiser.",
      },
      {
        q: "Peut-on synchroniser le planning avec Outlook ou Teams ?",
        a: "Oui. Les créneaux peuvent être publiés dans les agendas Microsoft 365 et les absences récupérées depuis votre outil RH.",
      },
      {
        q: "Pourquoi ne pas utiliser un outil de planning du marché ?",
        a: "Quand vos règles d’affectation sont simples, un outil du marché suffit. Le sur-mesure se justifie quand ces règles sont votre savoir-faire ou que le planning doit dialoguer avec vos autres outils.",
      },
    ],
  },
  {
    slug: "suivi-de-chantier",
    name: "Application de suivi de chantier",
    short: "Suivi de chantier",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "mobile",
    headline: "Le chantier documenté au fil de l’eau, du terrain au bureau.",
    intro:
      "Avancement, photos, réserves, comptes rendus, heures et matériel : une application pensée pour le conducteur de travaux, qui donne au bureau une vision fiable de chaque chantier sans attendre la réunion hebdomadaire.",
    signs: [
      "Les photos de chantier dorment dans les téléphones et sont introuvables au moment d’un litige.",
      "Les comptes rendus de réunion sont rédigés le soir, puis envoyés par e-mail à une liste incomplète.",
      "Les réserves sont suivies dans un tableur, sans preuve de levée.",
      "La marge d’un chantier n’est connue qu’une fois le chantier terminé.",
    ],
    features: [
      { title: "Journal de chantier", text: "Avancement par lot, météo, effectifs présents, événements et photos géolocalisées et horodatées." },
      { title: "Réserves et levées", text: "Réserves localisées sur plan, attribuées à l’entreprise concernée, levées avec photo à l’appui." },
      { title: "Comptes rendus de réunion", text: "Rédigés sur tablette pendant la réunion, diffusés automatiquement aux intervenants." },
      { title: "Heures et matériel", text: "Pointage des équipes et suivi des engins pour rapprocher le réalisé du budget du chantier." },
      { title: "Documents à jour", text: "Plans, PPSPS et fiches techniques dans leur dernière version, accessibles sur le terrain." },
      { title: "Tableau de bord des chantiers", text: "Avancement, réserves ouvertes et écarts budgétaires de tous les chantiers sur une seule vue." },
    ],
    data: ["Chantiers et lots", "Intervenants et sous-traitants", "Photos et journal", "Réserves", "Heures et matériel", "Documents et plans"],
    firstRelease: [
      "Journal de chantier avec photos sur mobile",
      "Suivi des réserves jusqu’à leur levée",
      "Compte rendu de réunion diffusé automatiquement",
    ],
    integrations: ["sage", "microsoft-365", "cegid"],
    sectors: [
      { sector: "btp", text: "Gros œuvre comme second œuvre : suivi par lot, sous-traitants et réception des travaux." },
      { sector: "immobilier", text: "Suivi des travaux d’un parc ou d’une opération de promotion, partagé avec la maîtrise d’ouvrage." },
      { sector: "industrie", text: "Chantiers d’installation ou de mise en service chez le client, avec procès-verbal de réception." },
    ],
    guides: ["btp-application-suivi-de-chantier", "btp-devis-metres-application", "application-hors-ligne-terrain"],
    related: ["application-gestion-interventions", "planification-des-ressources", "gestion-documentaire"],
    faq: [
      {
        q: "Les sous-traitants peuvent-ils accéder à l’application ?",
        a: "Oui, avec des droits limités à leurs lots : consultation des réserves qui les concernent, dépôt de photos de levée et accès aux documents utiles.",
      },
      {
        q: "Les photos ont-elles une valeur de preuve ?",
        a: "Elles sont horodatées, géolocalisées et conservées sans modification possible, ce qui renforce leur intérêt en cas de litige. Leur valeur juridique reste appréciée au cas par cas.",
      },
      {
        q: "Peut-on relier l’application à notre outil de devis ou de comptabilité ?",
        a: "Oui. Le budget du chantier peut venir de vos devis et les heures et achats remonter vers la comptabilité analytique.",
      },
    ],
  },
  {
    slug: "application-gestion-de-flotte",
    name: "Application de gestion de flotte",
    short: "Gestion de flotte",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "hero",
    headline: "Chaque véhicule, son conducteur, ses échéances et ses coûts au même endroit.",
    intro:
      "Affectations, contrôles techniques, entretiens, sinistres, cartes carburant et amendes : nous construisons l’application qui remplace le tableur de flotte et prévient avant chaque échéance.",
    signs: [
      "Un contrôle technique ou une révision a déjà été oublié.",
      "Il faut plusieurs jours pour savoir qui conduisait un véhicule à une date donnée.",
      "Les relevés de cartes carburant ne sont jamais rapprochés des véhicules.",
      "Le coût réel d’un véhicule sur sa durée de détention est inconnu.",
    ],
    features: [
      { title: "Registre des véhicules", text: "Fiche par véhicule : contrat, carte grise, équipements, kilométrage, documents et historique." },
      { title: "Affectations datées", text: "Qui conduit quel véhicule, depuis quand, avec la remise et la restitution documentées." },
      { title: "Échéances et alertes", text: "Contrôles techniques, entretiens, fins de contrat et assurances signalés avant l’échéance." },
      { title: "Sinistres et amendes", text: "Déclaration depuis le mobile, photos, suivi du dossier et désignation du conducteur." },
      { title: "Coûts consolidés", text: "Carburant, entretien, loyers et sinistres rattachés à chaque véhicule pour calculer le coût réel." },
      { title: "Réservation de véhicules", text: "Pool de véhicules partagés réservables par les collaborateurs, avec état des lieux." },
    ],
    data: ["Véhicules et contrats", "Conducteurs et permis", "Affectations", "Échéances et entretiens", "Sinistres et amendes", "Dépenses"],
    firstRelease: [
      "Registre des véhicules et des affectations",
      "Alertes sur les échéances réglementaires",
      "Déclaration de sinistre depuis le mobile",
    ],
    integrations: ["sage", "pennylane", "microsoft-365"],
    sectors: [
      { sector: "logistique-transport", text: "Poids lourds et véhicules utilitaires, avec les contrôles propres au transport de marchandises." },
      { sector: "btp", text: "Véhicules et engins affectés aux chantiers, avec suivi des heures moteur." },
      { sector: "services-b2b", text: "Véhicules de fonction et de service des équipes commerciales et techniques." },
    ],
    guides: ["application-gestion-de-flotte", "remplacer-excel-par-une-application", "gestion-des-contrats-echeances"],
    related: ["gestion-des-contrats", "planification-des-ressources", "application-gestion-interventions"],
    faq: [
      {
        q: "Peut-on importer les relevés des cartes carburant ?",
        a: "Oui. Les fichiers ou flux des émetteurs de cartes sont importés et rapprochés automatiquement des véhicules, avec signalement des anomalies.",
      },
      {
        q: "L’application gère-t-elle la désignation du conducteur pour les amendes ?",
        a: "Elle retrouve le conducteur affecté à la date de l’infraction et prépare les éléments de la désignation ; la démarche officielle reste effectuée sur le service de l’État prévu à cet effet.",
      },
      {
        q: "Peut-on y ajouter la géolocalisation des véhicules ?",
        a: "Oui, en connectant votre boîtier télématique existant, dans le respect des règles applicables à la géolocalisation des salariés.",
      },
    ],
  },
  {
    slug: "suivi-des-livraisons",
    name: "Application de suivi des livraisons",
    short: "Suivi des livraisons",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "mobile",
    headline: "Des livraisons suivies en temps réel, jusqu’à la preuve de livraison.",
    intro:
      "Tournées, statuts, preuves de livraison, anomalies et information du client : nous construisons l’outil qui relie l’exploitation, les chauffeurs et vos clients, sans appels pour demander où en est une livraison.",
    signs: [
      "Le service client passe ses journées à appeler les chauffeurs pour répondre aux clients.",
      "Les bons de livraison signés reviennent en fin de semaine, parfois illisibles.",
      "Les anomalies (casse, refus, absence) sont connues trop tard pour réagir.",
      "Les clients n’ont aucune visibilité sur l’heure de passage.",
    ],
    features: [
      { title: "Tournées du jour", text: "Liste ordonnée des livraisons sur le mobile du chauffeur, avec consignes et contacts sur place." },
      { title: "Preuve de livraison", text: "Signature, photo, nom du réceptionnaire et réserves éventuelles, transmis immédiatement." },
      { title: "Statuts en temps réel", text: "Chargé, en route, livré, en échec : l’exploitation voit l’état de chaque livraison." },
      { title: "Information client", text: "Message d’annonce de passage et lien de suivi, sans exposer la position du chauffeur en continu." },
      { title: "Gestion des anomalies", text: "Refus, casse, absence : déclaration guidée et déclenchement du traitement adapté." },
      { title: "Rapprochement", text: "Livraisons confirmées transmises à la facturation et à l’ERP, avec les écarts signalés." },
    ],
    data: ["Commandes et expéditions", "Tournées", "Chauffeurs et véhicules", "Statuts et événements", "Preuves de livraison", "Anomalies"],
    firstRelease: [
      "Tournée du jour et statuts sur mobile",
      "Preuve de livraison électronique",
      "Écran de suivi pour l’exploitation et le service client",
    ],
    integrations: ["sap-business-one", "odoo", "shopify", "sage"],
    sectors: [
      { sector: "logistique-transport", text: "Messagerie et livraison du dernier kilomètre, avec réserves transporteur." },
      { sector: "distribution-negoce", text: "Livraisons de négoce sur chantier ou en magasin, avec le détail des lignes livrées." },
      { sector: "agroalimentaire", text: "Livraisons sous température dirigée, avec relevé de température à la remise." },
    ],
    guides: ["transport-suivi-livraisons-temps-reel", "logistique-application-transport-entrepot", "application-hors-ligne-terrain"],
    related: ["application-gestion-de-flotte", "application-gestion-des-stocks", "portail-commandes-b2b"],
    faq: [
      {
        q: "Peut-on connecter l’application à notre TMS ou à notre ERP ?",
        a: "Oui. Les livraisons sont créées à partir de vos commandes ou de vos tournées existantes, et les statuts leur sont renvoyés.",
      },
      {
        q: "Les clients peuvent-ils suivre leur livraison ?",
        a: "Oui, par un lien de suivi qui affiche le statut et le créneau prévu, sans application à installer.",
      },
      {
        q: "Que se passe-t-il quand le chauffeur n’a pas de réseau ?",
        a: "La preuve de livraison est enregistrée sur le téléphone et transmise dès que la connexion revient.",
      },
    ],
  },
  {
    slug: "application-gestion-des-stocks",
    name: "Application de gestion des stocks",
    short: "Gestion des stocks",
    family: "Opérations & logistique",
    service: "erp",
    screen: "erp",
    headline: "Des stocks justes, sur tous vos sites, sans inventaire de rattrapage.",
    intro:
      "Entrées, sorties, transferts entre sites, inventaires tournants et seuils de réapprovisionnement : nous construisons l’application de stock qui colle à vos flux réels et se connecte à votre ERP et à vos ventes.",
    signs: [
      "Le stock informatique et le stock physique divergent, et l’inventaire annuel sert à tout corriger.",
      "Chaque site tient ses stocks à sa façon et les transferts ne sont pas tracés.",
      "Les ruptures sont découvertes au moment de servir le client.",
      "Les mouvements sont saisis en fin de journée, de mémoire.",
    ],
    features: [
      { title: "Mouvements scannés", text: "Réceptions, sorties et transferts saisis par lecture de code-barres ou QR code, au moment où ils ont lieu." },
      { title: "Multi-sites et emplacements", text: "Stock par site, zone et emplacement, avec transferts tracés de bout en bout." },
      { title: "Inventaires tournants", text: "Comptages réguliers par zone, sans arrêter l’activité, avec validation des écarts." },
      { title: "Seuils et réapprovisionnement", text: "Seuils par article et par site, propositions de commande et alertes de rupture." },
      { title: "Lots et dates", text: "Suivi des numéros de lot, de série et des dates limites quand votre activité l’exige." },
      { title: "Valorisation", text: "Valeur du stock selon la méthode retenue, transmise à la comptabilité." },
    ],
    data: ["Articles et références", "Sites et emplacements", "Mouvements", "Lots et numéros de série", "Inventaires", "Seuils et commandes"],
    firstRelease: [
      "Réceptions et sorties par scan sur mobile",
      "Stock en temps réel par site",
      "Alertes de seuil minimum",
    ],
    integrations: ["sage", "odoo", "sap-business-one", "shopify"],
    sectors: [
      { sector: "distribution-negoce", text: "Stocks multi-dépôts et réservations pour les commandes clients en cours." },
      { sector: "industrie", text: "Matières premières, en-cours et produits finis, consommés par les ordres de fabrication." },
      { sector: "agroalimentaire", text: "Gestion par lot et par date limite, avec règles de sortie du premier périmé." },
      { sector: "sante-medico-social", text: "Fournitures et consommables répartis entre plusieurs établissements." },
    ],
    guides: ["application-gestion-des-stocks", "erp-pme-approche-modulaire", "qualite-des-donnees"],
    related: ["gestion-des-achats", "tracabilite-des-lots", "suivi-des-livraisons"],
    faq: [
      {
        q: "Faut-il remplacer notre ERP pour mieux gérer les stocks ?",
        a: "Rarement. Nous construisons souvent l’application de terrain (scan, inventaires, transferts) qui alimente l’ERP existant, là où il est peu pratique au quotidien.",
      },
      {
        q: "Quel matériel faut-il pour scanner ?",
        a: "Un smartphone récent suffit dans beaucoup de cas. Pour des volumes importants, des terminaux durcis avec lecteur intégré sont plus confortables ; l’application fonctionne sur les deux.",
      },
      {
        q: "Le stock peut-il être synchronisé avec notre boutique en ligne ?",
        a: "Oui. Les disponibilités sont publiées vers la boutique et les commandes en ligne réservent le stock dès leur validation.",
      },
    ],
  },
  {
    slug: "gestion-des-achats",
    name: "Application de gestion des achats",
    short: "Achats",
    family: "Opérations & logistique",
    service: "erp",
    screen: "erp",
    headline: "Des achats demandés, validés et suivis dans un circuit clair.",
    intro:
      "Demandes d’achat, circuits de validation, consultations, bons de commande, réceptions et rapprochement des factures : une application qui encadre la dépense sans ralentir ceux qui achètent.",
    signs: [
      "Les demandes d’achat arrivent par e-mail et la validation dépend de qui est au bureau.",
      "Des commandes sont passées sans bon de commande, et les factures arrivent sans rattachement.",
      "Comparer les offres de plusieurs fournisseurs se fait dans des pièces jointes dispersées.",
      "Le budget engagé n’est connu qu’au moment de la facture.",
    ],
    features: [
      { title: "Demande d’achat guidée", text: "Catalogue interne, fournisseurs référencés, imputation analytique proposée automatiquement." },
      { title: "Circuit de validation", text: "Règles par montant, catégorie et budget ; validation depuis le mobile ou l’e-mail." },
      { title: "Consultations", text: "Demande de prix envoyée à plusieurs fournisseurs, réponses comparées dans un tableau." },
      { title: "Bons de commande", text: "Génération et envoi du bon de commande, suivi de la confirmation et du délai." },
      { title: "Réception et rapprochement", text: "Réception partielle ou totale, rapprochement commande, réception et facture." },
      { title: "Suivi budgétaire", text: "Budget engagé, réceptionné et facturé, par service et par projet." },
    ],
    data: ["Demandes d’achat", "Fournisseurs et contrats cadres", "Catalogue et prix", "Bons de commande", "Réceptions", "Factures fournisseurs"],
    firstRelease: [
      "Demande d’achat et circuit de validation",
      "Bon de commande généré automatiquement",
      "Suivi des engagements par budget",
    ],
    integrations: ["sage", "pennylane", "cegid", "sap-business-one"],
    sectors: [
      { sector: "industrie", text: "Achats de production et achats hors production suivis dans le même circuit." },
      { sector: "btp", text: "Achats imputés au chantier, avec réception des matériaux sur site." },
      { sector: "sante-medico-social", text: "Achats mutualisés entre établissements, avec règles de mise en concurrence." },
    ],
    guides: ["digitaliser-les-achats", "workflow-validation-demandes", "facturation-electronique-2026-pme-eti", "extranet-fournisseurs"],
    related: ["extranet-fournisseurs", "workflow-validation-demandes", "application-gestion-des-stocks"],
    faq: [
      {
        q: "L’application est-elle compatible avec la facturation électronique ?",
        a: "Oui. Les factures fournisseurs reçues via votre plateforme agréée peuvent être récupérées et rapprochées automatiquement des commandes et des réceptions.",
      },
      {
        q: "Peut-on gérer des règles de validation complexes ?",
        a: "Oui : seuils de montant, double validation, délégations pendant les absences, règles différentes par catégorie d’achat ou par entité.",
      },
      {
        q: "Nos fournisseurs doivent-ils utiliser l’application ?",
        a: "Non, ils reçoivent les bons de commande par e-mail. Un extranet fournisseurs peut être ajouté pour les consultations et les confirmations.",
      },
    ],
  },
];
