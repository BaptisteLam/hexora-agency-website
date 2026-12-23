import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/photos";

/** Photo d'illustration optimisée (formats modernes, flou de chargement). */
export function Photo({
  name,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "h-full w-full object-cover",
  priority,
}: {
  name: PhotoKey;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const p = photos[name];
  return (
    <Image
      src={p.src}
      alt={p.alt}
      sizes={sizes}
      priority={priority}
      placeholder={priority ? "empty" : "blur"}
      className={className}
    />
  );
}
