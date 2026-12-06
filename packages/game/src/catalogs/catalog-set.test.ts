import { expect, test } from "bun:test";
import {
  baseCatalogs,
  coreCatalog,
  spellsCatalog,
  bestiaryCatalog,
} from "../../../../content/catalogs";
import {
  validateCatalogSet,
  validateStateReferences,
  reviseDefinition,
  attributes,
  skills,
  specializations,
  statuses,
} from "../shared";
import { coreCatalogCodec } from "./core";

test("les neuf catalogues ont des identités distinctes et toutes leurs références existent", () => {
  expect(baseCatalogs.map((c) => c.catalogType)).toEqual([
    "core",
    "equipment",
    "spells",
    "techniques",
    "bestiary",
    "cyberware",
    "hacking",
    "metatypes",
    "vehicles",
  ]);
  expect(validateCatalogSet(baseCatalogs)).toBeGreaterThan(500);
  for (const catalog of baseCatalogs)
    for (const [id, definition] of Object.entries(catalog.definitions))
      expect(definition).toMatchObject({ id, revision: 1 });
});
test("une référence absente ou une mauvaise révision empêche l’assemblage", () => {
  const broken = structuredClone(spellsCatalog);
  const summon = Object.values(broken.definitions).find((d) =>
    d.references.some((r) => r.catalogType === "bestiary"),
  )!;
  const reference = summon.references.find(
    (r) => r.catalogType === "bestiary",
  )!;
  reference.definitionId = "unknown-creature";
  expect(() =>
    validateCatalogSet(
      baseCatalogs.map((c) => (c.catalogType === "spells" ? broken : c)),
    ),
  ).toThrow("référence introuvable");
  reference.definitionId = Object.keys(bestiaryCatalog.definitions)[0]!;
  reference.revision = 999;
  expect(() =>
    validateCatalogSet(
      baseCatalogs.map((c) => (c.catalogType === "spells" ? broken : c)),
    ),
  ).toThrow("mauvaise révision");
});
test("les registres communs couvrent les sept attributs, toutes les compétences et les quatorze états", () => {
  expect(Object.keys(attributes)).toHaveLength(7);
  expect(Object.keys(skills)).toHaveLength(10);
  expect(Object.keys(specializations)).toHaveLength(18);
  expect(Object.keys(statuses)).toHaveLength(14);
  expect(coreCatalog.definitions["attribute:magic"]).toMatchObject({
    attributeId: "magic",
    initial: 0,
  });
  expect(coreCatalog.definitions["skill:influence"]).toMatchObject({
    attributeIds: ["cool"],
    unresolved: [],
  });
  expect(coreCatalog.definitions["skill:piloting"]).toMatchObject({
    attributeIds: ["finesse"],
    unresolved: [],
  });
  expect(coreCatalog.definitions["skill:engineering"]).toBeUndefined();
  const decoded = coreCatalogCodec.decode(coreCatalogCodec.encode(coreCatalog));
  expect(JSON.parse(JSON.stringify(decoded))).toEqual(
    JSON.parse(JSON.stringify(coreCatalog)),
  );
});
test("les compteurs locaux inconnus sont refusés et une révision ne change pas l’ID", () => {
  expect(() =>
    validateStateReferences({
      id: "item",
      state: [],
      operation: {
        type: "counter-change",
        counterId: "missing",
        subject: "self",
      },
    }),
  ).toThrow("état local non déclaré");
  const revised = reviseDefinition(
    { id: "katana", revision: 1, name: "Katana" },
    { name: "Autre katana" },
  );
  expect(revised).toEqual({ id: "katana", revision: 2, name: "Autre katana" });
});
