import type { Solution } from "../solutions";

/** [À relire] Cas d'usage, lot 2 : terrain, parc matériel, inspections, ventes itinérantes, environnement */
export const operationSolutions2: Solution[] = [
  {
    slug: "gestion-des-reservations",
    name: "Application de réservation de ressources",
    short: "Réservations",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "hero",
    headline: "Salles, véhicules, matériel : réserver sans conflit ni tableau partagé.",
    intro:
      "Une application de réservation qui applique vos règles (qui peut réserver quoi, pour combien de temps, avec quelle validation), affiche les disponibilités en temps réel et suit l’état des ressources au retour.",
    signs: [
      "Les réservations se font dans un tableur ou un agenda partagé, avec des doublons réguliers.",
      "Un véhicule ou un équipement revient abîmé sans que personne ne sache qui l’avait.",
      "Les ressources rares sont monopolisées par quelques personnes.",
      "Personne ne sait si le parc est sous-utilisé ou saturé.",
    ],
    features: [
      { title: "Disponibilités en temps réel", text: "Calendrier par ressource, recherche par date, lieu et caractéristiques." },
      { title: "Règles de réservation", text: "Durées maximales, délais de prévenance, profils autorisés, validation pour certaines ressources." },
      { title: "Remise et retour", text: "État des lieux au départ et au retour, avec photos, kilométrage ou compteur." },
      { title: "Signalement d’anomalie", text: "Panne ou dégât déclaré au retour, ressource bloquée jusqu’à réparation." },
      { title: "Agendas synchronisés", text: "Réservations publiées dans Outlook ou Google Agenda." },
      { title: "Taux d’utilisation", text: "Occupation par ressource et par site pour dimensionner le parc." },
    ],
    data: ["Ressources et caractéristiques", "Sites", "Réservations", "Règles par profil", "États des lieux", "Anomalies"],
    firstRelease: [
      "Catalogue des ressources et calendrier de réservation",
      "Règles d’accès par profil",
      "État des lieux au retour depuis le mobile",
    ],
    integrations: ["microsoft-365", "google-workspace", "slack"],
    sectors: [
      { sector: "services-b2b", text: "Salles de réunion, postes en flex office et véhicules partagés entre plusieurs bureaux." },
      { sector: "btp", text: "Engins et outillage partagés entre chantiers, avec contrôle des habilitations à la réservation." },
      { sector: "sante-medico-social", text: "Véhicules de service et salles partagés entre établissements et services." },
    ],
    guides: ["remplacer-excel-par-une-application", "planification-des-ressources", "authentification-unique-sso"],
    related: ["application-gestion-de-flotte", "planification-des-ressources", "gestion-du-parc-materiel"],
    faq: [
      {
        q: "Peut-on réserver depuis Outlook ou Teams ?",
        a: "Oui. Les réservations peuvent être créées dans l’application et publiées dans les agendas, ou initiées depuis Microsoft 365 selon le parcours retenu.",
      },
      {
        q: "Peut-on imposer une validation pour certaines ressources ?",
        a: "Oui, ressource par ressource : une salle se réserve librement, un engin coûteux passe par la validation d’un responsable.",
      },
      {
        q: "L’application gère-t-elle plusieurs sites ?",
        a: "Oui. Chaque ressource est rattachée à un site, et chacun voit d’abord les ressources de son site.",
      },
    ],
  },
  {
    slug: "gestion-du-parc-materiel",
    name: "Application de gestion du parc matériel",
    short: "Parc matériel",
    family: "Opérations & logistique",
    service: "applications-web",
    screen: "erp",
    headline: "Savoir où est chaque équipement, qui l’a, et quand il doit être contrôlé.",
    intro:
      "Outillage, équipements de protection, appareils de mesure, matériel informatique : une application qui trace chaque équipement par QR code, suit ses affectations et prévient avant chaque contrôle ou étalonnage.",
    signs: [
      "Des outils disparaissent sans qu’on sache sur quel chantier ou chez qui ils sont.",
      "Les dates de vérification des équipements sont suivies dans un tableur incomplet.",
      "On rachète du matériel qui dort dans un autre dépôt.",
      "Les équipements de protection sont remis sans trace de la date ni du bénéficiaire.",
    ],
    features: [
      { title: "Identification par QR code", text: "Une étiquette par équipement, scannée pour consulter sa fiche ou enregistrer un mouvement." },
      { title: "Affectations et mouvements", text: "Sortie, retour, transfert entre dépôts ou chantiers, avec la personne responsable." },
      { title: "Contrôles et étalonnages", text: "Échéances de vérification périodique, certificats joints, matériel bloqué s’il est périmé." },
      { title: "Dotations individuelles", text: "Équipements de protection et matériel remis à chaque salarié, avec accusé de réception." },
      { title: "Réparations et réformes", text: "Envoi en réparation, retour, mise au rebut documentée." },
      { title: "Inventaire rapide", text: "Inventaire par scan d’un dépôt ou d’un véhicule, écarts signalés." },
    ],
    data: ["Équipements et catégories", "Étiquettes", "Dépôts, véhicules et chantiers", "Affectations", "Contrôles et certificats", "Dotations individuelles"],
    firstRelease: [
      "Étiquetage et fiche de chaque équipement",
      "Sorties et retours par scan",
      "Alertes avant les échéances de contrôle",
    ],
    integrations: ["sage", "microsoft-365", "odoo"],
    sectors: [
      { sector: "btp", text: "Outillage et équipements suivis entre dépôt, camionnettes et chantiers." },
      { sector: "industrie", text: "Instruments de mesure et leurs étalonnages, exigés par les audits qualité." },
      { sector: "logistique-transport", text: "Matériel de manutention et terminaux affectés par équipe et par site." },
    ],
    guides: ["application-gestion-des-stocks", "application-hors-ligne-terrain", "journalisation-tracabilite"],
    related: ["application-gestion-des-stocks", "gestion-des-reservations", "audits-inspections-terrain"],
    faq: [
      {
        q: "Faut-il un matériel de scan particulier ?",
        a: "Non. Les QR codes se lisent avec l’appareil photo d’un smartphone ; des étiquettes résistantes conviennent pour l’outillage de chantier.",
      },
      {
        q: "Peut-on suivre les équipements de protection individuelle ?",
        a: "Oui : remise, taille, date, renouvellement et accusé de réception par le salarié.",
      },
      {
        q: "Peut-on reprendre notre inventaire existant ?",
        a: "Oui. Le tableur actuel est importé, puis complété au fil de l’étiquetage.",
      },
    ],
  },
  {
    slug: "audits-inspections-terrain",
    name: "Application d’audits et d’inspections",
    short: "Audits & inspections",
    family: "Production & qualité",
    service: "applications-web",
    screen: "mobile",
    headline: "Des inspections menées sur mobile, et des écarts réellement suivis.",
    intro:
      "Visites sécurité, audits qualité, contrôles de site, tournées d’hygiène : une application qui déroule vos grilles sur le terrain, documente chaque écart par photo et transforme les constats en actions suivies.",
    signs: [
      "Les grilles d’audit sont imprimées, remplies à la main puis ressaisies.",
      "Les écarts constatés ne donnent pas lieu à des actions suivies.",
      "Comparer les résultats entre sites ou entre périodes est impossible.",
      "Les rapports partent plusieurs jours après la visite.",
    ],
    features: [
      { title: "Grilles configurables", text: "Questions, barèmes, points critiques et photos obligatoires, par type d’inspection." },
      { title: "Saisie hors ligne", text: "Inspection complète sans réseau, synchronisée au retour." },
      { title: "Écarts et actions", text: "Chaque non-conformité crée une action attribuée, datée et relancée." },
      { title: "Rapport immédiat", text: "Rapport généré à la fin de la visite et envoyé aux responsables du site." },
      { title: "Planification des visites", text: "Programme d’audits par site et par auditeur, avec rappels." },
      { title: "Comparaisons", text: "Scores par site, par thème et dans le temps." },
    ],
    data: ["Grilles et questions", "Sites et zones", "Inspections", "Constats et photos", "Actions correctives", "Scores"],
    firstRelease: [
      "Une grille prioritaire déroulée sur mobile",
      "Rapport automatique en fin de visite",
      "Suivi des actions issues des écarts",
    ],
    integrations: ["microsoft-365", "google-workspace", "slack"],
    sectors: [
      { sector: "btp", text: "Visites sécurité de chantier et contrôle du respect du plan de prévention." },
      { sector: "agroalimentaire", text: "Tournées d’hygiène et contrôles du plan de maîtrise sanitaire." },
      { sector: "distribution-negoce", text: "Audits de magasins ou d’agences selon un référentiel commun." },
      { sector: "immobilier", text: "Visites d’immeubles et état des parties communes." },
    ],
    guides: ["application-qualite-non-conformites", "application-hors-ligne-terrain", "digitaliser-processus-papier"],
    related: ["qualite-non-conformites", "gmao-maintenance-sur-mesure", "gestion-du-parc-materiel"],
    faq: [
      {
        q: "Qui peut modifier les grilles d’audit ?",
        a: "Les responsables habilités, depuis une interface d’administration, sans développement. Les anciennes versions restent liées aux audits déjà réalisés.",
      },
      {
        q: "Peut-on noter les sites et les comparer ?",
        a: "Oui. Chaque question peut être pondérée pour calculer un score, comparé entre sites et dans le temps.",
      },
      {
        q: "Les photos sont-elles intégrées au rapport ?",
        a: "Oui, chaque photo est rattachée à la question concernée et apparaît dans le rapport.",
      },
    ],
  },
  {
    slug: "prise-de-commande-terrain",
    name: "Application de prise de commande terrain",
    short: "Prise de commande",
    family: "Clients & partenaires",
    service: "crm",
    screen: "crm",
    headline: "Vos commerciaux prennent les commandes chez le client, sans ressaisie au retour.",
    intro:
      "Catalogue, tarifs du client, stocks, historique d’achat et signature : une application de prise de commande pour les commerciaux itinérants, qui fonctionne hors réseau et transmet directement les commandes à l’ERP.",
    signs: [
      "Les commandes sont notées sur papier ou dans un tableur, puis ressaisies le soir.",
      "Les commerciaux ne connaissent pas les stocks disponibles au moment de vendre.",
      "Les conditions tarifaires du client sont vérifiées après coup.",
      "Les visites ne laissent aucune trace exploitable pour le reste de l’équipe.",
    ],
    features: [
      { title: "Catalogue embarqué", text: "Produits, photos, fiches techniques et tarifs disponibles même sans réseau." },
      { title: "Conditions du client", text: "Prix négociés, remises et franco appliqués automatiquement." },
      { title: "Historique d’achat", text: "Dernières commandes et produits habituels pour proposer le réassort." },
      { title: "Bon de commande signé", text: "Récapitulatif signé par le client et envoyé par e-mail." },
      { title: "Compte rendu de visite", text: "Notes, actions et prochaines étapes partagées dans le CRM." },
      { title: "Transmission à l’ERP", text: "Commande créée dans l’ERP dès la synchronisation." },
    ],
    data: ["Clients et sites", "Catalogue et tarifs", "Stocks", "Commandes", "Visites", "Objectifs"],
    firstRelease: [
      "Catalogue et tarifs client sur tablette",
      "Commande hors ligne transmise à l’ERP",
      "Historique d’achat du client",
    ],
    integrations: ["sage", "sap-business-one", "hubspot", "salesforce"],
    sectors: [
      { sector: "distribution-negoce", text: "Commerciaux itinérants chez les professionnels, avec tarifs par client." },
      { sector: "agroalimentaire", text: "Prise de commande chez les restaurateurs et détaillants, avec jours de livraison." },
      { sector: "industrie", text: "Visites des distributeurs et commandes de pièces ou de consommables." },
    ],
    guides: ["adoption-crm-commerciaux", "application-hors-ligne-terrain", "synchroniser-crm-et-erp"],
    related: ["portail-commandes-b2b", "configurateur-devis", "application-gestion-des-stocks"],
    faq: [
      {
        q: "L’application fonctionne-t-elle sans réseau chez le client ?",
        a: "Oui. Catalogue, tarifs et historique sont chargés sur l’appareil ; la commande part dès le retour de la connexion.",
      },
      {
        q: "Les stocks affichés sont-ils à jour ?",
        a: "Ils sont actualisés à chaque synchronisation, et l’ERP confirme la disponibilité à la réception de la commande.",
      },
      {
        q: "Faut-il remplacer notre CRM ?",
        a: "Non. L’application peut lire les comptes du CRM existant et y enregistrer les visites.",
      },
    ],
  },
  {
    slug: "suivi-environnemental-rse",
    name: "Application de suivi environnemental et RSE",
    short: "Suivi RSE",
    family: "Pilotage & fonctions support",
    service: "applications-web",
    screen: "hero",
    headline: "Des données environnementales collectées une fois, fiables et traçables.",
    intro:
      "Consommations d’énergie, déchets, déplacements, achats : une application qui collecte les données de vos sites et de vos outils, en garde la preuve et produit les indicateurs demandés par vos clients, vos financeurs ou votre reporting de durabilité.",
    signs: [
      "Les données environnementales sont rassemblées une fois par an dans l’urgence.",
      "Chaque site envoie ses chiffres dans un format différent.",
      "Les questionnaires RSE des clients demandent les mêmes informations, sans source unique.",
      "Impossible de retrouver la pièce justificative d’un chiffre déclaré.",
    ],
    features: [
      { title: "Collecte par site", text: "Formulaires simples pour les relevés, avec contrôles de cohérence d’une période à l’autre." },
      { title: "Imports automatiques", text: "Factures d’énergie, achats et déplacements récupérés depuis vos outils existants." },
      { title: "Pièces justificatives", text: "Chaque valeur est rattachée à sa source pour l’audit." },
      { title: "Calculs documentés", text: "Facteurs d’émission et méthodes de calcul versionnés et traçables." },
      { title: "Indicateurs et tendances", text: "Suivi par site, par activité et dans le temps." },
      { title: "Réponses aux questionnaires", text: "Données réutilisées pour les demandes clients et les rapports." },
    ],
    data: ["Sites et périmètres", "Relevés et consommations", "Facteurs d’émission", "Pièces justificatives", "Indicateurs", "Objectifs"],
    firstRelease: [
      "Collecte des consommations d’énergie et des déchets par site",
      "Rattachement des justificatifs",
      "Tableau de bord des indicateurs clés",
    ],
    integrations: ["sage", "pennylane", "microsoft-365"],
    sectors: [
      { sector: "industrie", text: "Énergie, matières et déchets par site de production, demandés par les donneurs d’ordres." },
      { sector: "logistique-transport", text: "Consommations de carburant et émissions par véhicule et par tournée." },
      { sector: "immobilier", text: "Consommations énergétiques par bâtiment, suivies dans le temps." },
    ],
    guides: ["ecoconception-numerique-rgesn", "qualite-des-donnees", "entrepot-de-donnees-pme"],
    related: ["tableau-de-bord-pilotage", "gestion-des-achats", "application-gestion-de-flotte"],
    faq: [
      {
        q: "L’application calcule-t-elle notre bilan carbone ?",
        a: "Elle structure les données d’activité et applique les facteurs d’émission que vous retenez, par exemple ceux de la Base Empreinte de l’ADEME. La méthode reste définie avec votre conseil ou votre responsable RSE.",
      },
      {
        q: "Peut-on remplacer nos tableurs de collecte ?",
        a: "Oui. Les tableurs actuels servent de base pour définir les formulaires et leurs données historiques sont reprises.",
      },
      {
        q: "Les données sont-elles auditables ?",
        a: "Chaque valeur conserve sa source, son auteur et son historique de modification.",
      },
    ],
  },
];
