import { describe, expect, it } from "vitest";
import { projectTypes, timelines, validateContact } from "@/lib/contact";
import { formspreePayload, leadSubject, sanitizeAttribution } from "@/lib/leads";

const valid = {
  name: "Marie Dupont",
  email: "marie@acme.fr",
  company: "",
  projectType: projectTypes[0],
  timeline: timelines[0],
  message: "Nous voulons remplacer notre tableur de suivi par une application.",
  consent: true,
};

describe("validation du formulaire de contact", () => {
  it("accepte une demande complète", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("signale chaque champ invalide", () => {
    const errors = validateContact({ ...valid, name: "A", email: "pas-un-email", projectType: "x", message: "court", consent: false });
    expect(Object.keys(errors).sort()).toEqual(["consent", "email", "message", "name", "projectType"]);
  });

  it("refuse une échéance hors liste", () => {
    expect(validateContact({ ...valid, timeline: "Hier" }).timeline).toBeDefined();
    expect(validateContact({ ...valid, timeline: "" }).timeline).toBeUndefined();
  });
});

describe("attribution", () => {
  it("ne garde que les clés connues, tronquées", () => {
    const out = sanitizeAttribution({ utm_source: "linkedin", evil: "<script>", referrer: "x".repeat(1000), utm_medium: 42 });
    expect(out).toEqual({ utm_source: "linkedin", referrer: "x".repeat(300) });
  });

  it("ignore une valeur non objet", () => {
    expect(sanitizeAttribution("utm_source=x")).toEqual({});
    expect(sanitizeAttribution(null)).toEqual({});
  });
});

describe("envoi Formspree", () => {
  const base = { name: "Marie Dupont", email: "marie@acme.fr", attribution: {} };

  it("adapte l'objet au formulaire d'origine", () => {
    expect(leadSubject({ ...base, source: "contact", company: "Acme", projectType: "CRM sur mesure" })).toBe(
      "Nouvelle demande de projet — CRM sur mesure — Marie Dupont (Acme)",
    );
    expect(leadSubject({ ...base, source: "estimateur", projectType: "ERP" })).toBe("Diagnostic de projet — ERP — Marie Dupont");
    expect(leadSubject({ ...base, source: "ressource" })).toBe("Téléchargement du cahier des charges — Marie Dupont");
  });

  it("n'envoie que les champs remplis, avec l'e-mail de réponse", () => {
    const payload = formspreePayload({
      ...base,
      source: "contact",
      company: "",
      timeline: "Dans les 3 mois",
      message: "Remplacer notre tableur.",
      attribution: { utm_source: "linkedin" },
    });
    expect(payload).toEqual({
      _subject: "Nouvelle demande de projet — Projet — Marie Dupont",
      email: "marie@acme.fr",
      Formulaire: "Formulaire de contact",
      Nom: "Marie Dupont",
      "Échéance": "Dans les 3 mois",
      Message: "Remplacer notre tableur.",
      Provenance: "utm_source : linkedin",
    });
  });
});
