import { expect, test } from "bun:test";
import { equipmentCatalog } from "../../../../content/catalogs/equipment";
import { equipmentCatalogCodec } from "./equipment";
import { decodeEquipmentCatalog as decodeLegacy } from "./equipment-legacy";

const plain = (v: unknown) => JSON.parse(JSON.stringify(v));
const bytes = equipmentCatalogCodec.encode(equipmentCatalog);
test("103 équipements utilisent le codec commun et conservent toutes les données", () => {
  const decoded = equipmentCatalogCodec.decode(bytes);
  expect(Object.keys(decoded.definitions)).toHaveLength(103);
  expect(plain(decoded)).toEqual(plain(equipmentCatalog));
  expect(equipmentCatalogCodec.encode(decoded)).toEqual(bytes);
});
test("une copie éditée ne modifie ni la source ni une ancienne sauvegarde", () => {
  const copy = equipmentCatalogCodec.decode(bytes);
  copy.definitions.katana!.name = "Katana de campagne";
  copy.definitions.katana!.revision++;
  expect(
    equipmentCatalogCodec.decode(equipmentCatalogCodec.encode(copy)).definitions
      .katana!.name,
  ).toBe("Katana de campagne");
  expect(equipmentCatalogCodec.decode(bytes).definitions.katana!.name).toBe(
    "Katana",
  );
});
test("les valeurs initiales des 103 cartes restent identiques au témoin historique", async () => {
  const legacy = decodeLegacy(
    new Uint8Array(
      await Bun.file(
        new URL("./fixtures/equipment-v1.codec", import.meta.url),
      ).arrayBuffer(),
    ),
  );
  for (const [id, old] of Object.entries(legacy.equipment)) {
    const current = equipmentCatalog.definitions[id]!;
    expect(current).toMatchObject({
      id,
      name: old.name,
      price: old.price,
      tier: old.tier,
      rulesText: old.rulesText,
      type: old.type,
    });
    if (current.type === "weapon" && old.type === "weapon")
      expect(current).toMatchObject({
        hands: old.hands,
        attack: {
          dice: { type: "effects", count: old.effectDice },
          piercing: old.piercing,
        },
      });
  }
});
test("les nombres invalides et propriétés inconnues sont refusés avant sérialisation", () => {
  const c = equipmentCatalogCodec.decode(bytes);
  const katana = c.definitions.katana!;
  if (katana.type !== "weapon") throw new Error("arme attendue");
  katana.attack.piercing = -1;
  expect(() => equipmentCatalogCodec.encode(c)).toThrow("entier non négatif");
  katana.attack.piercing = 0;
  const armor = c.definitions["stealth-suit"]!;
  if (armor.type !== "armor") throw new Error("armure attendue");
  armor.armor = 2.5;
  expect(() => equipmentCatalogCodec.encode(c)).toThrow("entier sûr");
  armor.armor = 1;
  Reflect.set(katana, "unknownProperty", true);
  expect(() => equipmentCatalogCodec.encode(c)).toThrow("propriété inconnue");
});
test("les capacités, effets, charges, balises et appairages ont des IDs stables", () => {
  const c = equipmentCatalogCodec.decode(bytes);
  const knife = c.definitions["combat-knife"]!;
  if (knife.type !== "weapon") throw new Error("arme attendue");
  const before = knife.attack.abilities.map((a) => a.id);
  knife.attack.abilities.reverse();
  expect(
    equipmentCatalogCodec.decode(equipmentCatalogCodec.encode(c)).definitions[
      "kinetic-belt"
    ]!.state,
  ).toContainEqual({
    type: "counter",
    id: "kinetic-charges",
    initial: 0,
    maximum: 3,
    resetsOn: ["combat-end"],
  });
  expect([...knife.attack.abilities.map((a) => a.id)].sort()).toEqual(
    [...before].sort(),
  );
  expect(c.definitions["recall-belt"]!.state).toContainEqual({
    type: "position",
    id: "recall-beacon",
    maximum: 1,
  });
  expect(c.definitions["oath-rings"]!.state).toContainEqual({
    type: "instance-binding",
    id: "paired-ring",
    purpose: "other-ring-in-same-pair",
  });
});
test("fureur distingue activation et bonus aux attaques futures, puis fatigue subie", () => {
  const a = equipmentCatalog.definitions["fury-inhaler"]!.abilities[0]!;
  expect(a.activation).toEqual({ type: "action" });
  expect(a.activationConditions).toEqual([]);
  expect(a.effects[0]).toMatchObject({
    duration: { type: "turns", count: 3, anchor: "self" },
    trigger: { eventId: "damaging-melee-hit" },
    operation: { type: "modifier", scope: "outgoing-attack" },
    onExpire: [
      {
        type: "inflict-fatigue",
        amount: { type: "fixed", value: 3 },
        overflowToHealth: true,
      },
    ],
  });
});
test("un équipement personnalisé n’a pas à être présent dans le livre", () => {
  const c = equipmentCatalogCodec.decode(bytes);
  const custom = structuredClone(c.definitions.katana!);
  custom.id = "scenario-blade";
  custom.source = { chapter: "custom-scenario", section: "loot" };
  c.definitions[custom.id] = custom;
  expect(
    equipmentCatalogCodec.decode(equipmentCatalogCodec.encode(c)).definitions[
      custom.id
    ]?.id,
  ).toBe(custom.id);
});
