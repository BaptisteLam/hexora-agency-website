import Link from "next/link";
import { TextLink } from "@/components/ui";

/** Liste de cas d'usage (/solutions) pour le maillage des pages secteurs et services */
export function SolutionLinks({ title, items }: { title: string; items: { slug: string; name: string; text: string }[] }) {
  if (items.length === 0) return null;
  return (
    <section className="border-t border-line">
      <div className="container-x flex flex-col gap-10 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(24px,3vw,36px)] leading-[1.1] font-medium tracking-[-0.035em]">{title}</h2>
          <TextLink href="/solutions">Toutes les solutions →</TextLink>
        </div>
        <ul className="grid gap-x-10 gap-y-8 border-t border-ink pt-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className="group flex flex-col gap-2">
                <span className="text-lg leading-snug font-medium tracking-[-0.02em] group-hover:text-cobalt">{s.name}</span>
                <span className="text-[15px] leading-[1.5] text-muted">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
