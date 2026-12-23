import type { Metadata } from "next";
import Link from "next/link";
import { LegalIdentity } from "@/components/LegalIdentity";
import { PageHeader } from "@/components/sections";
import { host, legal, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur, propriété intellectuelle et données personnelles du site hexora.agency.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Accueil" }, { label: "Mentions légales" }]} title="Mentions légales" />
      <section className="container-x pb-32">
        <div className="prose-hexora max-w-[720px] border-t border-ink pt-12">
          <p>
            Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie
            numérique, voici les informations relatives à l’éditeur et à l’hébergeur du site {site.url.replace("https://", "")}.
          </p>
          <h2>Éditeur du site</h2>
          <LegalIdentity />
          {legal.publicationDirector && (
            <>
              <h2>Directeur de la publication</h2>
              <p>{legal.publicationDirector}.</p>
            </>
          )}
          <h2>Hébergement</h2>
          <p>
            Le site est hébergé par {host.name}, {host.address} (
            <a href={host.url} target="_blank" rel="noreferrer">
              {host.url.replace("https://", "")}
            </a>
            ).
          </p>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus de ce site (textes, visuels, logo, mise en page, code) est la propriété
            d’{site.name} ou fait l’objet d’une autorisation d’utilisation, sauf mention contraire. Toute
            reproduction, représentation, modification ou adaptation, totale ou partielle, sans autorisation écrite
            préalable est interdite et constitue une contrefaçon sanctionnée par le Code de la propriété
            intellectuelle.
          </p>
          <p>
            Les logos et marques de nos clients reproduits sur le site restent la propriété de leurs titulaires
            respectifs et ne sont utilisés qu’à titre de références.
          </p>
          <h2>Données personnelles</h2>
          <p>
            Les informations transmises via nos formulaires sont acheminées par le service Formspree (Formspree, Inc.,
            États-Unis) et servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées. Le
            détail des traitements et de vos droits figure dans notre{" "}
            <Link href="/confidentialite">politique de confidentialité</Link>.
          </p>
          <h2>Cookies</h2>
          <p>
            Ce site ne dépose pas de cookie publicitaire ni de traceur soumis à consentement. Si une mesure
            d’audience est active, elle est réalisée sans cookie et de façon agrégée. Un identifiant de provenance
            (source de la visite) peut être conservé dans le stockage de votre navigateur pour accompagner une
            demande de contact ; vous pouvez l’effacer à tout moment depuis les réglages de votre navigateur.
          </p>
          <h2>Responsabilité et liens</h2>
          <p>
            {site.name} s’efforce de fournir des informations exactes et à jour, sans pouvoir garantir l’absence
            d’erreur ou d’omission. Les liens vers des sites tiers sont proposés à titre informatif ; {site.name}{" "}
            n’est pas responsable de leur contenu.
          </p>
          <h2>Droit applicable</h2>
          <p>
            Le présent site et ses mentions légales sont régis par le droit français. Les conditions applicables à
            nos prestations figurent dans nos <Link href="/cgv">conditions générales de vente</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
