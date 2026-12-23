import Image from "next/image";
import antoine from "@/assets/images/equipe/antoine.webp";
import camille from "@/assets/images/equipe/camille.webp";
import julien from "@/assets/images/equipe/julien.webp";
import lea from "@/assets/images/equipe/lea.webp";
import type { Metadata } from "next";
import { AgencyCommitments, AgencyDisciplines, AgencyStory } from "@/components/AgencyDetails";
import { CtaBanner, PageHeader } from "@/components/sections";
import { ButtonLink, Label, RuleBlock, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "L’agence : designers et développeurs web pour PME et ETI",
  description: "Hexora, agence de développement web : une équipe resserrée de designers et de développeurs au service des ETI.",
  alternates: { canonical: "/agence" },
};

// Portraits Unsplash (licence Unsplash) : Tony Luginsland, Giorgio Trovato, Tony Luginsland, Olawale Munna.
const team = [
  { name: "Julien Mercier", role: "Fondateur · Direction technique", photo: julien },
  { name: "Camille Rousseau", role: "Product designer", photo: camille },
  { name: "Léa Fontaine", role: "Développeuse full-stack", photo: lea },
  { name: "Antoine Lefèvre", role: "Chef de projet", photo: antoine },
];

export default function AgencePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Accueil" }, { label: "Agence" }]}
        title="Une équipe resserrée, un seul interlocuteur."
        intro="Hexora réunit designers et développeurs autour d’une conviction : un bon outil métier est un outil qu’on oublie, parce qu’il fait exactement ce qu’on attend de lui."
      />

      <section className="container-x flex flex-col gap-16 pb-28">
        <SectionHeading label="01 — Nos valeurs" title="Ce qui guide chaque projet." />
        <div className="grid gap-8 md:grid-cols-3">
          <RuleBlock marker="A" title="Clarté">
            Un discours direct, des estimations honnêtes, des arbitrages expliqués. Pas de jargon pour masquer les problèmes.
          </RuleBlock>
          <RuleBlock marker="B" title="Exigence">
            Un code relu, testé et documenté. Nous construisons des produits que nous serions fiers de maintenir.
          </RuleBlock>
          <RuleBlock marker="C" title="Engagement">
            Nous restons à vos côtés après la mise en production, pour faire évoluer le produit avec votre activité.
          </RuleBlock>
        </div>
      </section>

      <AgencyStory />

      <section className="border-t border-line bg-surface">
        <div className="container-x flex flex-col gap-16 py-28">
          <SectionHeading label="02 — Équipe" title="Les personnes derrière vos projets." />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={i} className="flex flex-col gap-4">
                <Image
                  src={m.photo}
                  alt={m.name}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                  className="aspect-[4/5] h-auto w-full rounded-[var(--radius-card)] border border-line bg-paper object-cover"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-lg font-medium tracking-[-0.02em]">{m.name}</span>
                  <span className="text-sm text-muted">{m.role}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AgencyCommitments />

      <AgencyDisciplines />

      <section id="carrieres" className="container-x flex scroll-mt-24 flex-wrap items-end justify-between gap-x-16 gap-y-8 py-28">
        <div className="flex flex-[1_1_480px] flex-col gap-6">
          <Label className="text-cobalt">03 — Carrières</Label>
          <h2 className="text-[clamp(36px,5vw,64px)] leading-[1.02] font-medium tracking-[-0.04em]">Envie de nous rejoindre ?</h2>
          <p className="max-w-[560px] text-lg leading-[1.55] text-muted">
            Nous n’avons pas d’offre ouverte en ce moment, mais les candidatures spontanées de designers et de développeurs
            sont toujours lues avec attention.
          </p>
        </div>
        <ButtonLink href={`mailto:${site.email}?subject=Candidature`} variant="outline" size="lg">
          Candidature spontanée
        </ButtonLink>
      </section>

      <CtaBanner />
    </>
  );
}
