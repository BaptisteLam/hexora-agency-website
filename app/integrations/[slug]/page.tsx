import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { ScreenImage } from "@/components/ScreenImage";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/JsonLd";
import { CtaBanner, PageHeader } from "@/components/sections";
import { ServiceSignals } from "@/components/ServiceDeepDive";
import { ButtonLink, Label, SectionHeading } from "@/components/ui";
import { getIntegration, integrations } from "@/lib/integrations";
import { screens } from "@/lib/screens";
import { serviceDetails } from "@/lib/service-details";
import { sectors } from "@/lib/sectors";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return integrations.map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const integ = getIntegration(slug);
  if (!integ) return {};
  return {
    title: `Intégration ${integ.name} sur mesure`,
    description: `Connectez ${integ.name} à votre ERP, CRM ou application métier : synchronisation des données, automatisation des flux, sans ressaisie.`,
    alternates: { canonical: `/integrations/${integ.slug}` },
  };
}

export default async function IntegrationPage({ params }: Props) {
  const { slug } = await params;
  const integ = getIntegration(slug);
  if (!integ) notFound();

  const path = `/integrations/${integ.slug}`;
  const pairs = integ.pairsWith.map(getIntegration).filter((i) => i !== undefined);
  const relatedSectors = sectors.filter((s) => s.integrations.includes(integ.slug));

  return (
    <>
      <JsonLd
        data={[
          serviceLd({
            name: `Intégration ${integ.name}`,
            description: `Connexion de ${integ.name} aux applications et outils de l’entreprise.`,
            path,
          }),
          breadcrumbLd([
            { name: "Intégrations", path: "/integrations" },
            { name: integ.name, path },
          ]),
          faqLd(integ.faq),
        ]}
      />
      <PageHeader
        crumbs={[
          { href: "/", label: "Accueil" },
          { href: "/integrations", label: "Intégrations" },
          { label: integ.name },
        ]}
        title={`Connectez ${integ.name} au reste de votre entreprise.`}
        intro={`${integ.about} Nous le relions à vos autres outils et à vos applications sur mesure, pour que les données circulent sans ressaisie.`}
        visual={<ScreenImage screen={screens.api} priority sizes="(min-width: 1024px) 480px, 100vw" />}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact?type=integrations-api" size="lg" arrow>
            Connecter {integ.name}
          </ButtonLink>
          <ButtonLink href="/estimation" variant="outline" size="lg">
            Évaluer mon projet
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-col gap-16 py-28">
          <SectionHeading label={`01 — Flux ${integ.name}`} title="Ce que nous automatisons le plus souvent." />
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {integ.flows.map((f, i) => (
              <div key={f.title} className="flex flex-col gap-3 border-t border-ink pt-6">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[26px] font-medium tracking-[-0.03em]">{f.title}</h3>
                <p className="max-w-[520px] text-base leading-[1.55] text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x flex flex-wrap gap-x-16 gap-y-10 py-28">
        <div className="flex flex-[1_1_320px] flex-col gap-6">
          <Label className="text-cobalt">02 — Comment</Label>
          <h2 className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-medium tracking-[-0.04em]">
            Une intégration robuste, supervisée et documentée.
          </h2>
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col border-t border-ink">
          {[
            { t: "Connexion", d: integ.method },
            { t: "Fiabilité", d: "Journalisation de chaque échange, reprise automatique sur erreur passagère et alertes en cas d’anomalie." },
            { t: "Sécurité", d: "Accès limités au strict nécessaire, secrets chiffrés, aucune donnée stockée sans besoin." },
            { t: "Maintenance", d: "Suivi des évolutions de l’API de l’éditeur et tests à chaque mise à jour." },
          ].map((row) => (
            <div key={row.t} className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-5">
              <span className="label w-32 shrink-0 pt-1 text-muted">{row.t}</span>
              <span className="min-w-0 flex-[1_1_240px] text-base leading-[1.55]">{row.d}</span>
            </div>
          ))}
        </div>
      </section>

      {pairs.length > 0 && (
        <section className="bg-ink text-paper">
          <div className="container-x flex flex-col gap-10 py-24">
            <Label className="text-cobalt-light">Souvent combiné avec</Label>
            <ul className="grid gap-x-6 border-t border-line-dark sm:grid-cols-3">
              {pairs.map((p) => (
                <li key={p.slug} className="border-b border-line-dark">
                  <Link href={`/integrations/${p.slug}`} className="flex flex-col gap-2 py-6 hover:text-cobalt-light">
                    <span className="text-2xl font-medium tracking-[-0.02em]">
                      {integ.name} + {p.name}
                    </span>
                    <span className="label text-muted-dark">{p.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ServiceSignals detail={serviceDetails["integrations-api"]} />

      <Faq items={integ.faq} title={`Questions sur l’intégration ${integ.name}`} />

      {relatedSectors.length > 0 && (
        <section className="border-t border-line">
          <div className="container-x flex flex-col gap-8 py-20">
            <Label className="text-muted">Secteurs où nous intégrons {integ.name}</Label>
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {relatedSectors.map((s) => (
                <li key={s.slug}>
                  <Link href={`/secteurs/${s.slug}`} className="text-2xl font-medium tracking-[-0.03em] hover:text-cobalt">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container-x pb-12 text-xs text-muted">
        {integ.name} est une marque de son propriétaire. Hexora n’est pas affilié à l’éditeur.
      </section>

      <CtaBanner title={`Connecter ${integ.name} ?`} />
    </>
  );
}
