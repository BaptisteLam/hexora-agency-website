import { ButtonLink, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col gap-10 py-32 md:py-40">
      <Label className="text-cobalt">Erreur 404</Label>
      <h1 className="max-w-[900px] text-[clamp(44px,7vw,96px)] leading-none font-medium tracking-[-0.05em]">
        Cette page n’existe pas.
      </h1>
      <p className="max-w-[520px] text-xl leading-normal text-muted">
        Le lien est peut-être erroné, ou la page a été déplacée.
      </p>
      <div>
        <ButtonLink href="/" variant="dark" size="lg">
          Retour à l’accueil
        </ButtonLink>
      </div>
    </section>
  );
}
