export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Slug du service concerné (lib/services.ts) */
  service?: string;
  /**
   * true = avis d'exemple, fictif. Ne publiez que des avis réels, validés par écrit par le client :
   * un faux témoignage est une pratique commerciale trompeuse.
   * Les avis d'exemple ne s'affichent que tant que le site n'est pas indexé (previews, préproduction).
   */
  placeholder: boolean;
};

// Avis clients réels uniquement, validés par écrit.
export const testimonials: Testimonial[] = [];
