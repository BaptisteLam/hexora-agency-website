import type { PhotoKey } from "./photos";

/**
 * Contenu complémentaire des pages secteurs : une journée type avant / après, les indicateurs
 * que l'outil permet de suivre et les points de vigilance du secteur. Aucun chiffre inventé.
 */
export type SectorDetail = {
  photo: PhotoKey;
  body: string[];
  day: { time: string; before: string; after: string }[];
  kpis: string[];
  vigilance: { title: string; text: string }[];
};

export const sectorDetails: Record<string, SectorDetail> = {
  industrie: {
    photo: "industrie",
    body: [
      "Dans l’industrie, l’information circule entre le bureau d’études, les méthodes, l’atelier, la qualité et la logistique. Chaque rupture dans cette chaîne se paie en arrêts, en non-conformités ou en délais client.",
      "Nous construisons des outils qui s’installent au plus près des postes de travail (tablettes d’atelier, bornes, terminaux mobiles) et qui dialoguent avec votre ERP de production, sans le remplacer.",
    ],
    day: [
      { time: "7 h", before: "Le chef d’équipe imprime les ordres de fabrication et les distribue à la main.", after: "Chaque poste affiche ses OF du jour, priorisés, sur une tablette d’atelier." },
      { time: "10 h", before: "Un défaut est noté sur un carnet, la qualité le découvrira demain.", after: "La non-conformité est déclarée avec photo, la qualité est alertée immédiatement." },
      { time: "14 h", before: "Le commercial appelle l’atelier pour connaître l’avancement d’une commande.", after: "L’avancement est visible en temps réel depuis le CRM." },
      { time: "18 h", before: "Les temps passés sont ressaisis dans l’ERP en fin de journée.", after: "Les déclarations de production remontent automatiquement dans l’ERP." },
    ],
    kpis: ["Taux de rendement synthétique", "Taux de service client", "Non-conformités par ligne", "Temps de changement de série", "Encours par atelier", "Délais réels vs promis"],
    vigilance: [
      { title: "Environnement d’atelier", text: "Écrans lisibles avec des gants, connexion parfois instable : l’ergonomie se teste sur place." },
      { title: "Traçabilité", text: "Lots, numéros de série et historiques doivent rester consultables des années après." },
      { title: "Continuité de production", text: "Les bascules se préparent en dehors des pics, avec retour arrière possible." },
    ],
  },
  btp: {
    photo: "chantierEquipe",
    body: [
      "Dans le BTP, l’essentiel de la valeur se crée sur des chantiers dispersés, loin du bureau. Les informations voyagent par téléphone, par photo et par papier, et se reconstituent tant bien que mal en fin de semaine.",
      "Nous concevons des applications mobiles utilisables sans réseau, pensées pour les compagnons et les conducteurs de travaux, connectées au chiffrage, à la paie et à la comptabilité.",
    ],
    day: [
      { time: "7 h", before: "Le conducteur de travaux appelle chaque chef de chantier pour faire le point.", after: "Le tableau de bord affiche l’état de chaque chantier, mis à jour la veille." },
      { time: "11 h", before: "Une réserve est photographiée et envoyée par message, puis oubliée.", after: "La réserve est créée sur place, localisée sur le plan, assignée au bon lot." },
      { time: "16 h", before: "Les bons de livraison s’accumulent dans la cabine du camion.", after: "Les bons sont photographiés et rapprochés des commandes automatiquement." },
      { time: "Vendredi", before: "Les heures sont ressaisies à partir des feuilles papier.", after: "Les pointages remontent directement vers la paie, validés par le chef de chantier." },
    ],
    kpis: ["Avancement par chantier", "Heures réelles vs prévues", "Réserves ouvertes et levées", "Marge à l’avancement", "Achats par chantier", "Délais de facturation"],
    vigilance: [
      { title: "Zones blanches", text: "Le mode hors ligne n’est pas une option : il conditionne l’adoption sur chantier." },
      { title: "Simplicité", text: "Trois touches maximum pour une saisie courante, utilisable avec des gants." },
      { title: "Sous-traitants", text: "Des accès limités et temporaires pour les partenaires de chantier." },
    ],
  },
  "logistique-transport": {
    photo: "entrepot",
    body: [
      "En logistique et transport, chaque minute compte et chaque information manquante se transforme en appel, en attente ou en litige. Les outils doivent suivre le rythme de l’exploitation, de jour comme de nuit.",
      "Nous construisons des portails clients, des applications chauffeurs et des tableaux de bord d’exploitation connectés à votre WMS, votre TMS et vos transporteurs.",
    ],
    day: [
      { time: "5 h", before: "L’exploitation reconstitue le plan de transport à partir de plusieurs fichiers.", after: "Le plan du jour est prêt, alimenté par les commandes de la veille." },
      { time: "9 h", before: "Les clients appellent pour savoir où en est leur livraison.", after: "Ils suivent leurs expéditions en ligne, avec notification en cas de retard." },
      { time: "15 h", before: "La preuve de livraison papier revient au dépôt le lendemain.", after: "Photo et signature sont enregistrées par le chauffeur, le client est notifié." },
      { time: "20 h", before: "La facturation attend le retour de tous les bons.", after: "Les prestations livrées sont facturables dès la clôture de la tournée." },
    ],
    kpis: ["Taux de livraison à l’heure", "Taux de remplissage", "Litiges ouverts", "Coût par expédition", "Délai de facturation", "Productivité par quai"],
    vigilance: [
      { title: "Intégrations", text: "WMS, TMS, transporteurs, EDI clients : la valeur est dans les échanges de données." },
      { title: "Disponibilité", text: "L’exploitation ne s’arrête pas : supervision et astreinte se prévoient dès le départ." },
      { title: "Mobilité", text: "Applications chauffeurs simples, robustes, utilisables en cabine." },
    ],
  },
  "distribution-negoce": {
    photo: "rayons",
    body: [
      "Dans la distribution et le négoce, la marge se joue sur la justesse des prix, la disponibilité des stocks et la réactivité commerciale. Les données sont nombreuses, et souvent éclatées entre ERP, CRM, e-commerce et tableurs de tarifs.",
      "Nous construisons des CRM orientés négoce, des portails de commande B2B et des outils de pilotage des marges, connectés à votre ERP.",
    ],
    day: [
      { time: "8 h", before: "Les commerciaux consultent trois outils avant d’appeler un client.", after: "La fiche client affiche historique, encours, prix négociés et stocks disponibles." },
      { time: "11 h", before: "Un devis est construit dans un tableur à partir d’un tarif de l’an dernier.", after: "Le devis reprend automatiquement les conditions du client et le tarif en vigueur." },
      { time: "14 h", before: "Le client renvoie sa commande par e-mail, elle est ressaisie.", after: "Il commande sur son portail B2B, la commande arrive directement dans l’ERP." },
      { time: "17 h", before: "La direction attend la fin du mois pour connaître ses marges.", after: "Les marges par client et par famille sont visibles en continu." },
    ],
    kpis: ["Marge par client et par famille", "Taux de transformation des devis", "Rotation des stocks", "Part des commandes en ligne", "Clients inactifs", "Panier moyen"],
    vigilance: [
      { title: "Tarification", text: "Grilles, remises, conditions particulières : la complexité doit être modélisée finement." },
      { title: "Catalogue", text: "La qualité des fiches articles conditionne le portail B2B." },
      { title: "Adoption commerciale", text: "Le CRM doit faire gagner du temps aux commerciaux dès la première semaine." },
    ],
  },
  "sante-medico-social": {
    photo: "sante",
    body: [
      "Dans la santé et le médico-social, les équipes consacrent une part croissante de leur temps à l’administratif, au détriment de l’accompagnement. Les outils doivent alléger cette charge, sans jamais compromettre la confidentialité.",
      "Nous construisons des outils de coordination, des intranets multi-établissements et des applications de suivi d’activité, dans le respect des règles d’hébergement et d’accès propres au secteur.",
    ],
    day: [
      { time: "7 h", before: "Les transmissions se font à l’oral et sur un cahier.", after: "Les transmissions sont saisies et consultables par l’équipe suivante, selon les droits." },
      { time: "10 h", before: "Le planning du jour change, chacun l’apprend par téléphone.", after: "Le planning à jour est visible sur mobile, les remplacements sont notifiés." },
      { time: "15 h", before: "La procédure de référence existe en plusieurs versions selon l’établissement.", after: "L’intranet propose une version unique, validée et datée." },
      { time: "Fin de mois", before: "Les remontées d’activité sont consolidées à la main.", after: "Les indicateurs d’activité sont calculés automatiquement." },
    ],
    kpis: ["Activité par établissement", "Taux d’occupation", "Délais de prise en charge", "Absences et remplacements", "Demandes en attente", "Formations réalisées"],
    vigilance: [
      { title: "Données de santé", text: "Hébergement adapté et contrôle strict des accès lorsque des données de santé sont traitées." },
      { title: "Interopérabilité", text: "Les échanges avec les outils métiers existants respectent leurs règles d’accès." },
      { title: "Temps disponible", text: "Les équipes ont peu de temps à consacrer à la formation : l’outil doit être évident." },
    ],
  },
  "services-b2b": {
    photo: "servicesB2b",
    body: [
      "Dans les services B2B (conseil, ingénierie, expertise, maintenance), l’actif principal est le temps des équipes. Chaque heure non saisie est une heure non facturée, chaque dossier mal suivi un client mécontent.",
      "Nous construisons des outils de gestion de missions, des espaces clients et des plateformes qui transforment une méthode éprouvée en service en ligne commercialisable.",
    ],
    day: [
      { time: "9 h", before: "Le chef de projet cherche le dernier état du dossier dans ses e-mails.", after: "Le dossier centralise documents, échanges et prochaines échéances." },
      { time: "12 h", before: "Le client demande où en est sa mission.", after: "Il consulte l’avancement et les livrables dans son espace client." },
      { time: "16 h", before: "Les temps sont saisis dans un tableur en fin de semaine, de mémoire.", after: "Les temps sont saisis au fil de l’eau, rattachés à la bonne mission." },
      { time: "Fin de mois", before: "La facturation reconstitue les heures à partir de plusieurs sources.", after: "Les factures sont préparées à partir des temps et forfaits validés." },
    ],
    kpis: ["Taux d’occupation", "Rentabilité par mission", "Délais de facturation", "Satisfaction client", "Missions en dépassement", "Temps non facturable"],
    vigilance: [
      { title: "Saisie des temps", text: "Elle doit prendre quelques secondes, sinon elle ne sera pas faite." },
      { title: "Confidentialité", text: "Les documents clients sont cloisonnés par dossier et par équipe." },
      { title: "Productisation", text: "Transformer une méthode en SaaS demande de distinguer le standard du spécifique." },
    ],
  },
  immobilier: {
    photo: "immeubles",
    body: [
      "Dans l’immobilier, les acteurs sont nombreux (propriétaires, locataires, prestataires, gestionnaires) et chacun attend une information à jour. Les échanges se dispersent entre e-mails, appels et outils de gestion.",
      "Nous construisons des portails locataires et propriétaires, des outils de gestion des interventions et des back-offices connectés à vos outils de gestion immobilière.",
    ],
    day: [
      { time: "9 h", before: "Un locataire signale une fuite par téléphone, le message est noté sur un post-it.", after: "La demande est déposée en ligne avec photos, un ticket est créé et suivi." },
      { time: "11 h", before: "Le gestionnaire cherche le bon prestataire et son devis.", after: "Le prestataire est affecté depuis l’outil, son devis y est rattaché." },
      { time: "15 h", before: "Le propriétaire demande un point sur son bien.", after: "Il consulte son espace : interventions, documents et échéances." },
      { time: "Fin de trimestre", before: "Le reporting consolidé prend plusieurs jours.", after: "Les indicateurs par immeuble et par portefeuille sont à jour en continu." },
    ],
    kpis: ["Délai de traitement des demandes", "Taux de vacance", "Interventions par immeuble", "Échéances à venir", "Impayés", "Satisfaction des locataires"],
    vigilance: [
      { title: "Multiplicité des acteurs", text: "Chaque profil a ses droits : locataire, propriétaire, prestataire, gestionnaire." },
      { title: "Connexion à l’existant", text: "Le portail affiche les données de votre outil de gestion, sans double saisie." },
      { title: "Documents", text: "Baux, diagnostics, quittances : un archivage fiable et consultable." },
    ],
  },
  agroalimentaire: {
    photo: "rayonFrais",
    body: [
      "Dans l’agroalimentaire, la traçabilité, la sécurité des aliments et la gestion des dates sont non négociables. Les exigences des clients de la grande distribution et des audits multiplient les documents à produire.",
      "Nous construisons des outils de traçabilité, des portails fournisseurs et des applications qualité connectés à votre ERP, à vos balances et à vos échanges de données informatisés.",
    ],
    day: [
      { time: "6 h", before: "Les contrôles à réception sont notés sur une fiche papier.", after: "Les contrôles sont saisis sur tablette, avec températures et photos, liés au lot." },
      { time: "10 h", before: "Un client demande la traçabilité d’un lot, la recherche prend des heures.", after: "La traçabilité amont et aval du lot s’affiche en quelques clics." },
      { time: "14 h", before: "Les certificats fournisseurs expirés passent inaperçus.", after: "Le portail fournisseurs alerte avant chaque expiration." },
      { time: "Audit", before: "Les documents sont rassemblés dans l’urgence.", after: "Le dossier d’audit est constitué à partir des enregistrements existants." },
    ],
    kpis: ["Taux de conformité à réception", "Pertes et casse", "Dates courtes en stock", "Non-conformités par fournisseur", "Délai de traçabilité d’un lot", "Respect des plannings de production"],
    vigilance: [
      { title: "Traçabilité", text: "Chaque lot doit pouvoir être retracé, de la matière première au client final." },
      { title: "Équipements", text: "Balances, imprimantes d’étiquettes et automates se connectent à l’outil." },
      { title: "Audits", text: "Les enregistrements doivent être horodatés, non modifiables et exportables." },
    ],
  },
};
