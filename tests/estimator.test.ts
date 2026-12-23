import { describe, expect, it } from "vitest";
import {
  MAX_BUDGET,
  assessProject,
  computeEstimate,
  designLevels,
  integrationCounts,
  migrations,
  modules,
  projectKinds,
  userScales,
} from "@/lib/estimator";

/** Toutes les combinaisons de modules (2^n) */
function subsets<T>(items: readonly T[]): T[][] {
  return items.reduce<T[][]>((acc, item) => acc.concat(acc.map((s) => [...s, item])), [[]]);
}

describe("estimateur", () => {
  it(`ne dépasse jamais ${MAX_BUDGET} k€, quelle que soit la combinaison`, () => {
    const moduleSets = subsets(modules.map((m) => m.id));
    let count = 0;
    const failures: string[] = [];
    for (const k of projectKinds)
      for (const u of userScales)
        for (const mods of moduleSets)
          for (const i of integrationCounts)
            for (const m of migrations)
              for (const d of designLevels) {
                const sel = { kind: k.id, users: u.id, modules: mods, integrations: i.id, migration: m.id, design: d.id };
                const e = computeEstimate(sel);
                const ok =
                  e !== null && e.high <= MAX_BUDGET && e.low > 0 && e.low < e.high && e.weeksLow <= e.weeksHigh;
                if (!ok) failures.push(JSON.stringify({ sel, e }));
                count++;
              }
    expect(failures.slice(0, 3)).toEqual([]);
    expect(count).toBeGreaterThan(100_000);
  }, 60_000);

  it("signale le découpage en lots quand le périmètre dépasse le plafond", () => {
    const max = computeEstimate({
      kind: "erp",
      users: "l",
      modules: modules.map((m) => m.id),
      integrations: "6+",
      migration: "complex",
      design: "custom",
    })!;
    expect(max.phased).toBe(true);
    expect(max.high).toBe(MAX_BUDGET);
    expect(max.summary.join(" ")).toMatch(/lots/);

    const small = computeEstimate({ kind: "api", users: "xs", modules: [], integrations: "0", migration: "none", design: "standard" })!;
    expect(small.phased).toBe(false);
  });

  it("refuse une sélection invalide (données venant du navigateur)", () => {
    const base = { kind: "crm", users: "s", modules: [], integrations: "0", migration: "none", design: "standard" };
    expect(computeEstimate({ ...base, kind: "inconnu" })).toBeNull();
    expect(computeEstimate({ ...base, users: "zz" })).toBeNull();
    expect(computeEstimate({ ...base, modules: "roles" as unknown as string[] })).toBeNull();
    // Un module inconnu est ignoré, pas compté
    expect(computeEstimate({ ...base, modules: ["piratage"] })).toEqual(computeEstimate(base));
  });

  it("le diagnostic affiché ne contient aucun montant", () => {
    for (const k of projectKinds) {
      const a = assessProject({ kind: k.id, users: "m", modules: ["roles"], integrations: "1-2", migration: "simple", design: "standard" })!;
      expect(["Essentiel", "Intermédiaire", "Avancé"]).toContain(a.level);
      expect(a.weeksLow).toBeLessThanOrEqual(a.weeksHigh);
      expect(JSON.stringify(a)).not.toMatch(/€|k€|euro/i);
    }
  });
});
