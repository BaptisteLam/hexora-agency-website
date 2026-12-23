import { Label } from "./ui";

/** FAQ en accordéons natifs (<details>) : accessible et sans JavaScript. */
export function Faq({ items, title = "Questions fréquentes" }: { items: { q: string; a: string }[]; title?: string }) {
  if (items.length === 0) return null;
  return (
    <section className="container-x flex flex-wrap gap-x-16 gap-y-10 py-28 [contain-intrinsic-size:auto_520px] [content-visibility:auto]">
      <div className="flex flex-[1_1_280px] flex-col gap-6">
        <Label className="text-cobalt">FAQ</Label>
        <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-medium tracking-[-0.04em]">{title}</h2>
      </div>
      <div className="min-w-0 flex-[2_1_480px] border-t border-ink">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden="true"
                className="relative size-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-4 before:bg-ink after:absolute after:top-0 after:left-1/2 after:h-4 after:w-px after:bg-ink after:transition-transform group-open:after:scale-y-0"
              />
            </summary>
            <p className="max-w-[640px] pb-6 text-base leading-[1.6] text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
