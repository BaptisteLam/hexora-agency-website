import { gallery } from "@/lib/screens";
import { Reveal } from "./Reveal";
import { ScreenImage } from "./ScreenImage";

/** Galerie d'interfaces de démonstration. Défilement horizontal sur mobile, grille sur grand écran. */
export function Gallery() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0">
        {gallery.map((s, i) => (
          <Reveal as="li" key={s.caption} delay={(i % 2) * 80} className="w-[85%] shrink-0 snap-start md:w-auto">
            <figure className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
                <ScreenImage screen={s} sizes="(min-width: 768px) 640px, 85vw" />
              </div>
              <figcaption className="text-sm text-muted">{s.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
      <p className="text-xs text-muted">Interfaces de démonstration conçues par Hexora · données fictives.</p>
    </div>
  );
}
