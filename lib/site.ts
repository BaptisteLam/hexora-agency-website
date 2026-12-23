export const site = {
  name: "Hexora",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hexora.agency",
  description:
    "Hexora conçoit et développe des solutions digitales sur mesure pour les ETI : applications web, SaaS, intranets, CRM et ERP.",
  email: "contact@hexora.agency",
  phone: "02 31 77 97 00",
  /** Format international pour les liens tel: et les données structurées. */
  phoneIntl: "+33231779700",
  address: "2 rue Victor Hugo, 75116 Paris",
  postalAddress: {
    streetAddress: "2 rue Victor Hugo",
    postalCode: "75116",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
  linkedin: "https://www.linkedin.com/",
  /** Lien de prise de rendez-vous (Cal.com, Calendly…). Vide = bouton masqué. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
};

/**
 * Indexation par les moteurs de recherche.
 * Désactivée par défaut : à passer à "true" uniquement sur le domaine définitif,
 * pour éviter d'indexer un domaine provisoire (*.netlify.app, previews…).
 */
/**
 * Identité légale de la société (mentions légales, CGV).
 * Un champ vide n'est pas affiché : ne jamais y mettre de valeur provisoire.
 */
export const legal = {
  /** Raison sociale, ex. « Hexora SAS ». */
  companyName: "",
  /** Forme juridique, ex. « SAS ». */
  legalForm: "",
  /** Capital social, ex. « 1 000 € ». */
  capital: "",
  /** Immatriculation, ex. « RCS Paris 123 456 789 ». */
  registration: "",
  siren: "",
  vatNumber: "",
  /** Directeur de la publication, ex. « Jeanne Martin, présidente ». */
  publicationDirector: "",
};

export const host = {
  name: "Netlify, Inc.",
  address: "512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis",
  url: "https://www.netlify.com",
};

export const isIndexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";

/** Jeton de la balise de vérification Google Search Console (méthode « Balise HTML »). Vide = pas de balise. */
export const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/methode", label: "Méthode" },
  { href: "/agence", label: "Agence" },
] as const;
