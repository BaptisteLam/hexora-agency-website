import Link from "next/link";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

const agencyLinks = [
  { href: "/estimation", label: "Évaluer un projet" },
  { href: "/solutions", label: "Solutions" },
  { href: "/integrations", label: "Intégrations" },
  { href: "/comparatifs", label: "Comparatifs" },
  { href: "/ressources/cahier-des-charges", label: "Cahier des charges" },
  { href: "/lexique", label: "Lexique" },
  { href: "/methode", label: "Méthode" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/journal", label: "Journal" },
  { href: "/agence", label: "Agence" },
  { href: "/agence#carrieres", label: "Carrières" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-paper print:hidden">
      <div className="container-x flex flex-col gap-16 pt-20 pb-10">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="flex flex-[1_1_280px] flex-col gap-4">
            <Logo variant="dark" />
            <p className="max-w-[300px] text-[15px] leading-[1.55] text-muted-dark">
              Agence de développement web et de solutions digitales sur mesure.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-20 gap-y-12">
            <FooterColumn title="Services">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="hover:text-cobalt-light">
                  {s.title}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn title="Secteurs">
              {sectors.map((s) => (
                <Link key={s.slug} href={`/secteurs/${s.slug}`} className="hover:text-cobalt-light">
                  {s.name}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn title="Agence">
              {agencyLinks.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-cobalt-light">
                  {l.label}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn title="Contact">
              <a href={`mailto:${site.email}`} className="hover:text-cobalt-light">
                {site.email}
              </a>
              <a href={`tel:${site.phoneIntl}`} className="hover:text-cobalt-light">
                {site.phone}
              </a>
              <address className="not-italic">
                {site.postalAddress.streetAddress}
                <br />
                {site.postalAddress.postalCode} {site.postalAddress.addressLocality}
              </address>
              {new URL(site.linkedin).pathname.length > 1 && (
                <a href={site.linkedin} className="hover:text-cobalt-light" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
            </FooterColumn>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line-dark pt-6 text-[13px] text-muted-dark">
          <span>© {new Date().getFullYear()} Hexora</span>
          <span className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-paper">
              Mentions légales
            </Link>
            <Link href="/cgv" className="hover:text-paper">
              CGV
            </Link>
            <Link href="/confidentialite" className="hover:text-paper">
              Confidentialité
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-[15px]">
      <span className="label text-muted-dark">{title}</span>
      {children}
    </div>
  );
}
