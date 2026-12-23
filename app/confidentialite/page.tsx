import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Données personnelles collectées sur le site Hexora : finalités, durée de conservation, destinataires et exercice de vos droits.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Confidentialité" }]}
        title="Politique de confidentialité"
        intro="Comment nous traitons les données que vous nous confiez via ce site."
      />
      <section className="container-x pb-32">
        <div className="prose-hexora max-w-[720px] border-t border-ink pt-12">
          <h2>Responsable du traitement</h2>
          <p>
            Hexora, {site.address}. Contact : <a href={`mailto:${site.email}`}>{site.email}</a>,{" "}
            <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>.
          </p>
          <h2>Données collectées</h2>
          <p>
            Via le formulaire de contact : nom, adresse e-mail, entreprise, type de projet et contenu de
            votre message. Ces données servent uniquement à répondre à votre demande.
          </p>
          <h2>Base légale et durée de conservation</h2>
          <p>
            Le traitement repose sur votre consentement. Les données sont conservées 3 ans à compter de notre dernier
            échange, puis supprimées.
          </p>
          <h2>Destinataires</h2>
          <p>
            Les données sont réservées à l’équipe Hexora et à nos sous-traitants techniques : Netlify, Inc.
            (hébergement du site) et Formspree, Inc. (acheminement des formulaires), tous deux situés aux États-Unis
            et encadrés par les clauses contractuelles types de la Commission européenne. Elles ne sont jamais
            vendues.
          </p>
          <h2>Vos droits</h2>
          <p>
            Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de
            portabilité. Pour l’exercer, écrivez-nous à <a href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez
            également introduire une réclamation auprès de la CNIL.
          </p>
          <h2>Cookies</h2>
          <p>
            Ce site ne dépose pas de cookie publicitaire ni de traceur soumis à consentement. La mesure d’audience,
            lorsqu’elle est active, est réalisée sans cookie. Voir aussi nos{" "}
            <Link href="/mentions-legales">mentions légales</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
