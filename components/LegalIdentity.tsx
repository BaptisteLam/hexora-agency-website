import { legal, site } from "@/lib/site";

/** Identité de l'éditeur : seuls les champs renseignés dans `legal` sont affichés. */
export function LegalIdentity() {
  const name = legal.companyName || site.name;
  const form = [legal.legalForm, legal.capital && `au capital de ${legal.capital}`].filter(Boolean).join(" ");
  const lines = [
    form ? `${name}, ${form}` : name,
    `Siège social : ${site.address}`,
    legal.registration,
    legal.siren && `SIREN : ${legal.siren}`,
    legal.vatNumber && `TVA intracommunautaire : ${legal.vatNumber}`,
  ].filter(Boolean);

  return (
    <p>
      {lines.map((l) => (
        <span key={l}>
          {l}
          <br />
        </span>
      ))}
      Téléphone : <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>
      <br />
      E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
    </p>
  );
}
