import { expect, test } from "bun:test";
import { object } from "@gin-quin/codec";
import {
  createCatalogCodec,
  definition,
  definitionFields,
  ability,
  effect,
  fixed,
  validateSchema,
} from "./index";

const shape = object({ ...definitionFields, price: "uint", armor: "uint" });
const codec = createCatalogCodec("equipment", shape);
const other = createCatalogCodec("spells", shape);
const sample = () => ({
  catalogType: "equipment" as const,
  schemaVersion: 1 as const,
  catalogId: "base-equipment",
  contentRevision: 1,
  definitions: {
    katana: {
      ...definition("katana", "Katana", {
        chapter: "equipement",
        section: "lames",
      }),
      price: 3000,
      armor: 0,
      abilities: [
        ability("ordinary-attack", {
          activation: { type: "action" },
          costs: [{ type: "action-points", amount: 1 }],
          targeting: { type: "event-target" },
          effects: [
            effect(
              "extra-damage",
              {
                type: "modifier",
                statId: "damage",
                amount: fixed(1),
                mode: "add",
              },
              {
                target: { type: "event-target" },
                duration: { type: "attack" },
              },
            ),
          ],
        }),
      ],
    },
  },
});

test("l’enveloppe identifie la famille avant de lire son contenu", () => {
  const c = sample();
  const bytes = codec.encode(c);
  expect(codec.encode(codec.decode(bytes))).toEqual(bytes);
  expect(() => other.decode(bytes)).toThrow("attendu spells");
  expect(() => codec.decode(new Uint8Array([...bytes, 0]))).toThrow(
    "Octets supplémentaires",
  );
});
test("les nombres invalides sont refusés avant toute troncature", () => {
  for (const value of [-1, 2.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    const c = sample();
    c.definitions.katana.price = value;
    expect(() => codec.encode(c)).toThrow();
  }
  const c = sample();
  c.definitions.katana.abilities[0]!.costs = [
    { type: "fatigue", amount: fixed(-3), overflow: "forbidden" },
  ];
  // Un montant signé peut être utile à un modificateur ; un coût négatif ne l’est pas.
  expect(() => validateSchema("uint", -3)).toThrow();
  expect(() => codec.encode(c)).toThrow("montant non négatif");
});
test("une propriété inconnue n’est jamais supprimée silencieusement", () => {
  const c = sample();
  Reflect.set(c.definitions.katana.abilities[0]!, "typoCost", 3);
  expect(() => codec.encode(c)).toThrow("propriété inconnue");
});
test("les identifiants de capacités et d’effets ne dépendent pas de leur position", () => {
  const c = sample();
  const first = c.definitions.katana.abilities[0]!;
  c.definitions.katana.abilities.unshift(ability("inspect"));
  const decoded = codec.decode(codec.encode(c));
  expect(
    decoded.definitions.katana!.abilities.find(
      (a) => a.id === "ordinary-attack",
    )?.effects[0]?.id,
  ).toBe("extra-damage");
  c.definitions.katana.abilities.push(first);
  expect(() => codec.encode(c)).toThrow("identifiant répété");
});
test("les références couvrent toutes les familles et rejettent les fautes", () => {
  const c = sample();
  const op = c.definitions.katana.abilities[0]!.effects[0]!.operation;
  if (op.type !== "modifier") throw new Error("modificateur attendu");
  op.statId = "damge";
  expect(() => codec.encode(c)).toThrow("référence inconnue");
});
test("un objet sans entrée dans le livre peut être enregistré", () => {
  const c = sample();
  c.definitions.katana.source = {
    chapter: "custom-scenario",
    section: "custom-items",
  };
  expect(codec.decode(codec.encode(c)).definitions.katana!.id).toBe("katana");
});
test("les chaînes d’identifiants se conservent indépendamment des registres", () => {
  const c = sample();
  const bytes = codec.encode(c);
  expect(new TextDecoder().decode(bytes)).toContain("extra-damage");
  expect(codec.decode(bytes).definitions.katana!.abilities[0]?.id).toBe(
    "ordinary-attack",
  );
});

test("les valeurs nominales inconnues et les distances négatives sont refusées", () => {
  const c = sample();
  const op = c.definitions.katana.abilities[0]!.effects[0]!.operation;
  if (op.type !== "modifier") throw new Error("modificateur attendu");
  op.mode = "ad";
  expect(() => codec.encode(c)).toThrow("valeur inconnue");
  op.mode = "add";
  c.definitions.katana.abilities[0]!.targeting = {
    type: "selected",
    relation: "any",
    count: 1,
    range: { type: "cells", distance: fixed(-1) },
  };
  expect(() => codec.encode(c)).toThrow("montant non négatif");
});
