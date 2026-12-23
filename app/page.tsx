import type { Metadata } from "next";
import Link from "next/link";
import { AiFeatures } from "@/components/AiFeatures";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CadrageExpress } from "@/components/CadrageExpress";
import { CostCalculator } from "@/components/CostCalculator";
import { Coulisses } from "@/components/Coulisses";
import { DsiSection } from "@/components/DsiSection";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { HeroImage } from "@/components/HeroImage";
import { JsonLd, faqLd } from "@/components/JsonLd";
import { KeyFacts } from "@/components/KeyFacts";
import { Manifesto } from "@/components/Manifesto";
import { IntegrationsMarquee } from "@/components/Marquee";
import { NeedQuiz } from "@/components/NeedQuiz";
import { ResourcesHub } from "@/components/ResourcesHub";
import { Reveal } from "@/components/Reveal";
import { ScreenImage } from "@/components/ScreenImage";
import { ClientLogos } from "@/components/ClientLogos";
import { CaseStudyCard, CtaBanner } from "@/components/sections";
import { Testimonials } from "@/components/Testimonials";
import { ButtonLink, Label, SectionHeading, TextLink } from "@/components/ui";
import { getCaseStudies, isDraftStudy } from "@/lib/content";
import { homeFaq } from "@/lib/home-faq";
import { processSteps } from "@/lib/process";
import { screenByService, screens } from "@/lib/screens";
import { sectors } from "@/lib/sectors";
import { services } from "@/lib/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const studies = getCaseStudies()
    .filter((c) => !isDraftStudy(c))
    .slice(0, 2);

  return (
    <>
      <JsonLd data={faqLd(homeFaq)} />

      {/* HERO */}
      <section className="container-x flex flex-col gap-10 pt-20 pb-20 md:gap-12 md:pt-28">
        <Label className="animate-rise text-muted">Agence web : applications métier sur mesure pour PME et ETI</Label>
        <h1 className="max-w-[1100px] animate-rise text-[clamp(40px,7.5vw,104px)] leading-[0.98] font-medium tracking-[-0.05em] [animation-delay:80ms]">
          Les applications web qui font tourner <span className="text-cobalt">votre entreprise.</span>
        </h1>
        <div className="flex animate-rise flex-wrap items-end justify-between gap-x-16 gap-y-8 [animation-delay:160ms]">
          <p className="max-w-[560px] flex-[1_1_320px] text-lg leading-normal text-muted md:text-xl">
            Applications métier, CRM, ERP, intranets : nous concevons des outils que vos équipes adoptent, connectés à
            ceux que vous utilisez déjà. Le code vous appartient.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href="/contact" size="lg" arrow>
              Parler de votre projet
            </ButtonLink>
            <ButtonLink href="/estimation" variant="outline" size="lg">
              Évaluer mon projet
            </ButtonLink>
          </div>
        </div>
        <div className="mt-4 animate-fade-up overflow-hidden rounded-2xl border border-line bg-paper [animation-delay:240ms]">
          <HeroImage />
        </div>
      </section>

      <IntegrationsMarquee />

      <ClientLogos />

      <div className="pt-20 md:pt-24">
        <KeyFacts />
      </div>

      <Manifesto />

      {/* SERVICES */}
      <section className="container-x flex flex-col gap-12 pt-28 pb-20 md:gap-16 md:pt-36">
        <Reveal>
          <SectionHeading
            label="01 — Ce que nous construisons"
            title="Six expertises, une seule exigence."
            action={<TextLink href="/services">Tous les services</TextLink>}
          />
        </Reveal>
        <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 90} className="w-[80%] shrink-0 snap-start md:w-auto">
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-[border-color,transform] duration-300 ease-[var(--ease-hexora)] hover:-translate-y-1 hover:border-ink"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-line bg-paper">
                  <ScreenImage
                    screen={screenByService[s.slug]}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 80vw"
                    className="h-full w-full object-cover object-left-top transition-transform duration-500 ease-[var(--ease-hexora)] group-hover:scale-[1.03]"
                  />
                </div>
                <span className="flex flex-1 flex-col gap-2 p-6 pb-8">
                  <span className="font-mono text-xs text-muted group-hover:text-cobalt">{s.number}</span>
                  <span className="text-[24px] font-medium tracking-[-0.03em] group-hover:text-cobalt md:text-[26px]">{s.title}</span>
                  <span className="text-base leading-[1.55] text-muted">{s.summary}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* SECTEURS */}
      <Reveal as="section" className="container-x flex flex-wrap items-baseline gap-x-16 gap-y-5 pb-24">
        <Label className="w-48 shrink-0 text-muted">Par secteur</Label>
        <ul className="flex min-w-0 flex-[1_1_480px] flex-wrap gap-x-8 gap-y-3">
          {sectors.map((s) => (
            <li key={s.slug}>
              <Link href={`/secteurs/${s.slug}`} className="text-lg font-medium tracking-[-0.02em] hover:text-cobalt md:text-xl">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <BeforeAfter />

      {/* APPLICATION TERRAIN */}
      <section className="bg-ink text-paper">
        <div className="container-x flex flex-col gap-10 py-24 md:py-28">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="flex max-w-[680px] flex-col gap-6">
              <Label className="text-cobalt-light">Du bureau au terrain</Label>
              <h2 className="text-[clamp(32px,5vw,64px)] leading-[1.02] font-medium tracking-[-0.045em]">
                Vos équipes saisissent sur place. <span className="text-cobalt-light">Le bureau voit tout, tout de suite.</span>
              </h2>
            </div>
            <p className="max-w-[420px] text-base leading-[1.6] text-muted-dark">
              Applications utilisables sur téléphone, même sans réseau, synchronisées avec votre ERP et votre CRM : fini les
              rapports papier ressaisis le soir.
            </p>
          </Reveal>
          <Reveal className="overflow-hidden rounded-2xl border border-line-dark">
            <ScreenImage
              screen={screens.mobile}
              sizes="(min-width: 1280px) 1232px, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover md:aspect-auto"
            />
          </Reveal>
        </div>
      </section>

      <CadrageExpress />

      {/* METHODE */}
      <section className="container-x flex flex-col gap-14 pt-28 pb-24 md:gap-16 md:pt-36">
        <Reveal>
          <SectionHeading
            label="02 — Méthode"
            title="Quatre étapes, zéro surprise."
            action={<TextLink href="/methode">Notre méthode</TextLink>}
          />
        </Reveal>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 120} className="flex flex-col gap-4">
              <div className="h-0.5 bg-line">
                <div className="reveal-line h-full bg-cobalt" style={{ transitionDelay: `${300 + i * 200}ms` }} />
              </div>
              <span className="font-mono text-xs text-muted">{step.number}</span>
              <span className="text-2xl font-medium tracking-[-0.02em]">{step.title}</span>
              <span className="text-base leading-[1.55] text-muted">{step.summary}</span>
            </Reveal>
          ))}
        </ol>
      </section>

      <Coulisses />

      <DsiSection />

      <AiFeatures />

      <CostCalculator />

      {/* INTERFACES / REALISATIONS */}
      <section className="container-x flex flex-col gap-12 pt-28 pb-28 md:gap-16 md:pt-36">
        <Reveal>
          <SectionHeading
            label="03 — En images"
            title="Des interfaces que vos équipes ont envie d’ouvrir."
            action={<TextLink href="/realisations">Voir les réalisations</TextLink>}
          />
        </Reveal>
        {studies.length > 0 ? (
          <div className="flex flex-wrap gap-6">
            {studies.map((s) => (
              <CaseStudyCard key={s.slug} study={s} />
            ))}
          </div>
        ) : (
          <Gallery />
        )}
      </section>

      <Testimonials />

      <NeedQuiz />

      <ResourcesHub />

      <Faq items={homeFaq} title="L’essentiel en quatre questions" />

      <CtaBanner />
    </>
  );
}
