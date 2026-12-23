import { isIndexable } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";
import { Reveal } from "./Reveal";
import { TestimonialsCarousel } from "./TestimonialsCarousel";
import { Label } from "./ui";
import { Watermark } from "./Watermark";

/** Section avis clients. Masquée en production tant qu'il ne reste que des emplacements à compléter. */
export function Testimonials({ service }: { service?: string }) {
  const real = testimonials.filter((t) => !t.placeholder);
  let items = isIndexable ? real : testimonials;
  if (service) {
    const forService = items.filter((t) => t.service === service);
    if (forService.length) items = forService;
  }
  if (items.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-ink text-paper" aria-labelledby="avis-titre">
      <Watermark className="-right-24 -bottom-32 w-[min(640px,110vw)] text-cobalt-light opacity-[0.09] md:-right-16" />
      <Reveal className="container-x relative flex flex-col gap-12 py-28">
        <Label className="text-cobalt-light">
          <span id="avis-titre">Ils en parlent</span>
        </Label>
        <TestimonialsCarousel items={items} />
      </Reveal>
    </section>
  );
}
