export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Slug du service concerné (lib/services.ts) */
  service?: string;
  /** true = emplacement non publié. */
  placeholder: boolean;
};

// Avis clients réels uniquement, validés par écrit.
export const testimonials: Testimonial[] = [];
