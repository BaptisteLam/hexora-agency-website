import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingLink } from "@/components/BookingLink";
import { ContactForm, ContactFormFromUrl } from "@/components/ContactForm";
import { ContactReassurance } from "@/components/ContactReassurance";
import { PageHeader } from "@/components/sections";
import { Label } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact : parlons de votre projet d’application web",
  description: "Parlez-nous de votre projet d’application web, de SaaS, d’intranet, de CRM ou d’ERP.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { n: "01", t: "Nous lisons votre demande et revenons vers vous rapidement." },
  { n: "02", t: "Un premier échange pour comprendre votre contexte et vos objectifs." },
  { n: "03", t: "Une proposition claire : périmètre, planning et budget." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Contact" }]}
        title="Un projet ? Parlons-en."
        intro="Décrivez-nous votre besoin en quelques lignes. Pas besoin d’un cahier des charges : nous le construirons ensemble."
      />

      <section className="container-x flex flex-wrap gap-x-20 gap-y-16 pb-32">
        <div className="min-w-0 flex-[2_1_560px]">
          {/* Le même formulaire sert de rendu initial : aucun décalage de mise en page à l'hydratation */}
          <Suspense fallback={<ContactForm />}>
            <ContactFormFromUrl />
          </Suspense>
        </div>

        <aside className="flex flex-[1_1_280px] flex-col gap-12 self-start">
          <div className="flex flex-col gap-6 border-t border-ink pt-6">
            <Label className="text-cobalt">La suite</Label>
            <ol className="flex flex-col gap-5">
              {nextSteps.map((s) => (
                <li key={s.n} className="flex gap-4">
                  <span className="font-mono text-xs leading-6 text-muted">{s.n}</span>
                  <span className="text-base leading-[1.55]">{s.t}</span>
                </li>
              ))}
            </ol>
          </div>
          {site.bookingUrl && (
            <div className="flex flex-col gap-4 border-t border-line pt-6">
              <Label className="text-muted">Plus rapide</Label>
              <p className="text-base leading-[1.55]">Choisissez directement un créneau pour un premier échange.</p>
              <div>
                <BookingLink from="contact-aside" />
              </div>
            </div>
          )}
          <div className="flex flex-col gap-4 border-t border-line pt-6">
            <Label className="text-muted">Pas encore prêt ?</Label>
            <p className="text-base leading-[1.55]">
              Faites un premier diagnostic en 2 minutes avec{" "}
              <Link href="/estimation" className="text-cobalt underline underline-offset-2">
                notre outil en ligne
              </Link>
              , ou préparez votre projet avec{" "}
              <Link href="/ressources/cahier-des-charges" className="text-cobalt underline underline-offset-2">
                notre modèle de cahier des charges
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-col gap-4 border-t border-line pt-6">
            <Label className="text-muted">Directement</Label>
            <a href={`mailto:${site.email}`} className="text-xl font-medium tracking-[-0.02em] hover:text-cobalt">
              {site.email}
            </a>
            <a href={`tel:${site.phoneIntl}`} className="text-xl font-medium tracking-[-0.02em] hover:text-cobalt">
              {site.phone}
            </a>
            <address className="text-base not-italic text-muted">{site.address}</address>
          </div>
        </aside>
      </section>

      <ContactReassurance />
    </>
  );
}
