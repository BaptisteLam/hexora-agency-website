import { getImageProps } from "next/image";
import heroMobile from "@/assets/images/hero-m.webp";
import { screens } from "@/lib/screens";

/**
 * Visuel du hero en « direction artistique » : composition portrait sur mobile, large sur ordinateur.
 * Une seule des deux images est téléchargée selon la largeur d'écran.
 */
export function HeroImage() {
  const common = { alt: screens.hero.alt, priority: true, sizes: "(min-width: 1280px) 1232px, 100vw" } as const;
  const { props: desktop } = getImageProps({ ...common, src: screens.hero.src });
  const {
    props: { srcSet: mobileSrcSet, ...mobile },
  } = getImageProps({ ...common, src: heroMobile });

  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} width={mobile.width} height={mobile.height} />
      <img {...desktop} alt={screens.hero.alt} className="h-auto w-full" />
    </picture>
  );
}
