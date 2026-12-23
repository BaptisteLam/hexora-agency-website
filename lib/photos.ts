import type { StaticImageData } from "next/image";
import accueilTablette from "@/assets/images/photos/accueil-tablette.webp";
import alleeEntrepot from "@/assets/images/photos/allee-entrepot.webp";
import chantierEquipe from "@/assets/images/photos/chantier-equipe.webp";
import immeubles from "@/assets/images/photos/immeubles.webp";
import plans from "@/assets/images/photos/plans.webp";
import rayonFrais from "@/assets/images/photos/rayon-frais.webp";
import rayonsMagasin from "@/assets/images/photos/rayons-magasin.webp";
import sante from "@/assets/images/photos/sante.webp";
import servicesB2b from "@/assets/images/photos/services-b2b.webp";
import tableReunion from "@/assets/images/photos/table-reunion.webp";
import atelierPostIt from "@/assets/images/photos/atelier-post-it.webp";
import binome from "@/assets/images/photos/binome.webp";
import bureauVueDessus from "@/assets/images/photos/bureau-vue-dessus.webp";
import cadrageCarnet from "@/assets/images/photos/cadrage-carnet.webp";
import chantier from "@/assets/images/photos/chantier.webp";
import code from "@/assets/images/photos/code.webp";
import demoSprint from "@/assets/images/photos/demo-sprint.webp";
import entrepot from "@/assets/images/photos/entrepot.webp";
import equipeOrdinateurs from "@/assets/images/photos/equipe-ordinateurs.webp";
import industrie from "@/assets/images/photos/industrie.webp";
import maquettesUx from "@/assets/images/photos/maquettes-ux.webp";
import reunion from "@/assets/images/photos/reunion.webp";
import reussite from "@/assets/images/photos/reussite.webp";
import serveurs from "@/assets/images/photos/serveurs.webp";
import tableauDeBord from "@/assets/images/photos/tableau-de-bord.webp";
import terrainMobile from "@/assets/images/photos/terrain-mobile.webp";

/**
 * Photos d'illustration libres de droits (licence Unsplash : usage commercial autorisé, sans attribution obligatoire).
 * Ce sont des photos d'ambiance, pas des photos de l'équipe Hexora ni de projets clients.
 * `source` garde la trace de l'original.
 */
export type Photo = { src: StaticImageData; alt: string; source: string };

const unsplash = (id: string) => `https://unsplash.com/photos/${id}`;

export const photos = {
  atelier: { src: atelierPostIt, alt: "Atelier de cadrage : une équipe organise des post-it au mur", source: unsplash("photo-1552664730-d307ca884978") },
  binome: { src: binome, alt: "Deux personnes travaillent ensemble devant un écran", source: unsplash("photo-1531482615713-2afd69097998") },
  bureau: { src: bureauVueDessus, alt: "Vue du dessus d’une table de travail avec plusieurs ordinateurs", source: unsplash("photo-1519389950473-47ba0277781c") },
  cadrage: { src: cadrageCarnet, alt: "Liste de points à valider notée dans un carnet", source: unsplash("photo-1484480974693-6ca0a78fb36b") },
  chantier: { src: chantier, alt: "Compagnons au travail sur un chantier de construction", source: unsplash("photo-1504307651254-35680f356dfd") },
  code: { src: code, alt: "Code source affiché dans un éditeur sur un ordinateur portable", source: unsplash("photo-1555066931-4365d14bab8c") },
  demo: { src: demoSprint, alt: "Présentation d’une démonstration devant une équipe", source: unsplash("photo-1556761175-5973dc0f32e7") },
  entrepot: { src: entrepot, alt: "Entrepôt logistique avec rayonnages et colis", source: unsplash("photo-1586528116311-ad8dd3c8310d") },
  equipe: { src: equipeOrdinateurs, alt: "Équipe en séance de travail autour d’ordinateurs portables", source: unsplash("photo-1522071820081-009f0129c71c") },
  industrie: { src: industrie, alt: "Technicienne sur un ordinateur portable dans un atelier de production", source: unsplash("photo-1581091226825-a6a2a5aee158") },
  maquettes: { src: maquettesUx, alt: "Maquettes d’écrans reliées entre elles sur un mur", source: unsplash("photo-1531403009284-440f080d1e12") },
  reunion: { src: reunion, alt: "Réunion de travail autour d’une grande table", source: unsplash("photo-1521737604893-d14cc237f11d") },
  reussite: { src: reussite, alt: "Deux collègues se tapent dans la main devant un ordinateur", source: unsplash("photo-1600880292203-757bb62b4baf") },
  serveurs: { src: serveurs, alt: "Salle de serveurs éclairée, une personne consulte une tablette", source: unsplash("photo-1573164713988-8665fc963095") },
  dashboard: { src: tableauDeBord, alt: "Tableau de bord d’indicateurs sur un ordinateur portable", source: unsplash("photo-1460925895917-afdab827c52f") },
  terrain: { src: terrainMobile, alt: "Saisie sur téléphone et ordinateur portable", source: unsplash("photo-1563986768609-322da13575f3") },
  accueil: { src: accueilTablette, alt: "Accueil client avec une tablette dans un commerce", source: unsplash("photo-1556740758-90de374c12ad") },
  allee: { src: alleeEntrepot, alt: "Allée d’entrepôt bordée de rayonnages chargés", source: unsplash("photo-1553413077-190dd305871c") },
  chantierEquipe: { src: chantierEquipe, alt: "Équipe de chantier en tenue de sécurité sur une dalle en construction", source: unsplash("photo-1541888946425-d81bb19240f5") },
  immeubles: { src: immeubles, alt: "Immeubles de bureaux vus en contre-plongée", source: unsplash("photo-1486406146926-c627a92ad1ab") },
  plans: { src: plans, alt: "Plans techniques annotés à la main sur une table", source: unsplash("photo-1503387762-592deb58ef4e") },
  rayonFrais: { src: rayonFrais, alt: "Rayon de fruits et légumes frais", source: unsplash("photo-1542838132-92c53300491e") },
  rayons: { src: rayonsMagasin, alt: "Allée de magasin avec des rayons de produits", source: unsplash("photo-1604719312566-8912e9227c6a") },
  sante: { src: sante, alt: "Ordinateur portable et stéthoscope sur un bureau", source: unsplash("photo-1576091160550-2173dba999ef") },
  servicesB2b: { src: servicesB2b, alt: "Deux personnes travaillent sur des documents et des ordinateurs portables", source: unsplash("photo-1454165804606-c3d57bc86b40") },
  tableReunion: { src: tableReunion, alt: "Prise de notes autour d’une table de réunion", source: unsplash("photo-1517048676732-d65bc937f952") },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
