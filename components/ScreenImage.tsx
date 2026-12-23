import Image from "next/image";
import type { Screen } from "@/lib/screens";

/** Capture d'interface optimisée (formats modernes, tailles adaptées, flou de chargement). */
export function ScreenImage({
  screen,
  sizes = "(min-width: 1280px) 1280px, 100vw",
  priority,
  className = "h-auto w-full",
}: {
  screen: Screen;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={screen.src}
      alt={screen.alt}
      sizes={sizes}
      priority={priority}
      placeholder={priority ? "empty" : "blur"}
      className={className}
    />
  );
}
