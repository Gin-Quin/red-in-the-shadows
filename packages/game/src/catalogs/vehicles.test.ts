import { describe, expect, test } from "bun:test";
import { vehiclesCatalog } from "../../../../content/catalogs/vehicles";
import {
  renderVehiclesChapter,
  vehiclesEditorial,
} from "../../../../content/catalogs/vehicles-editorial";
import { vehiclesCatalogCodec, type VehicleDefinition } from "./vehicles";

type Vehicle = Extract<VehicleDefinition, { type: "vehicle" }>;
const definitions = vehiclesCatalog.definitions;
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const vehicle = (id: string, catalog = vehiclesCatalog): Vehicle => {
  const item = catalog.definitions[id];
  if (item?.type !== "vehicle") throw new Error(`Véhicule absent : ${id}`);
  return item;
};
const cannon = () => {
  const item = definitions["tank-cannon"];
  if (item?.type !== "mounted-weapon") throw new Error("Canon absent");
  return item.attack;
};

describe("catalogue de véhicules V1", () => {
  test("douze véhicules et trois armes montées, chacun présenté une fois dans sa rubrique", () => {
    const { categories, weapons } = vehiclesEditorial;
    expect([...Object.values(categories).flat(), ...weapons].sort()).toEqual(
      Object.keys(definitions).sort(),
    );
    expect(Object.values(categories).flat()).toHaveLength(12);
    for (const [categoryId, ids] of Object.entries(categories))
      for (const id of ids) expect(vehicle(id).categoryId).toBe(categoryId);
    for (const [id, item] of Object.entries(definitions))
      expect(item).toMatchObject({
        id,
        revision: 1,
        source: { chapter: "vehicules" },
        unresolved: [],
      });
  });

  test("restitue le catalogue complet, avec des octets stables et des copies indépendantes", () => {
    const bytes = vehiclesCatalogCodec.encode(vehiclesCatalog);
    const decoded = vehiclesCatalogCodec.decode(bytes);
    expect(plain(decoded)).toEqual(plain(vehiclesCatalog));
    expect(vehiclesCatalogCodec.encode(decoded)).toEqual(bytes);
    vehicle("battle-tank", decoded).speed = 99;
    expect(vehicle("battle-tank").speed).toBe(6);
    expect(
      vehicle("battle-tank", vehiclesCatalogCodec.decode(bytes)).speed,
    ).toBe(6);
  });

  test("le char d’assaut porte son canon : zone, deux actions, portée minimale et malus en mouvement", () => {
    const tank = vehicle("battle-tank");
    expect(tank).toMatchObject({
      tier: 3,
      size: { width: 2, length: 4 },
      speed: 6,
      handling: -2,
      armor: 8,
      health: 70,
      passengers: 2,
      traitIds: ["armored"],
      rulesText: "Blindé ; Armes montées : canon de char, mitrailleuse montée",
    });
    // Sans prix : un char ne s’achète pas.
    expect(tank.price).toBeUndefined();
    expect(tank.mountedWeapons).toEqual([
      { catalogType: "vehicles", definitionId: "tank-cannon", revision: 1 },
      {
        catalogType: "vehicles",
        definitionId: "mounted-machine-gun",
        revision: 1,
      },
    ]);
    expect(cannon()).toMatchObject({
      piercing: 8,
      costs: [{ type: "action-points", amount: 2 }],
      dice: { type: "effects", count: 4 },
      damage: { type: "successes", bonus: { type: "fixed", value: 8 } },
      targeting: {
        type: "area",
        shape: { type: "square", width: 3, height: 3 },
        includesSelf: false,
      },
    });
    const rule = (id: string) =>
      cannon().abilities.find((ability) => ability.id === id)!.effects[0]!;
    expect(rule("minimum-range").operation).toMatchObject({
      type: "adjudicate",
      parameters: { minimumDistance: { type: "number", value: 5 } },
    });
    expect(rule("moving-fire-penalty")).toMatchObject({
      operation: { statId: "precision", amount: { value: -1 } },
      conditions: [{ factId: "vehicle-moving", expected: true }],
    });
  });

  test("la validation refuse particularité, catégorie, arme, champ et entier invalides", () => {
    const broken = (change: (sedan: Vehicle) => void) => () => {
      const copy = structuredClone(vehiclesCatalog);
      change(vehicle("sedan", copy));
      vehiclesCatalogCodec.encode(copy);
    };
    expect(broken((sedan) => sedan.traitIds.push("amphibious"))).toThrow(
      "référence inconnue",
    );
    expect(broken((sedan) => (sedan.categoryId = "boat"))).toThrow(
      "référence inconnue",
    );
    expect(broken((sedan) => delete sedan.tier)).toThrow("tier attendu");
    expect(
      broken((sedan) =>
        sedan.mountedWeapons.push({
          catalogType: "vehicles",
          definitionId: "sedan",
          revision: 1,
        }),
      ),
    ).toThrow("arme montée inconnue");
    expect(broken((sedan) => (sedan.speed = 1.5))).toThrow();
    expect(broken((sedan) => (sedan.armor = -1))).toThrow();
    expect(broken((sedan) => Object.assign(sedan, { wheels: 4 }))).toThrow();
  });

  test("vehicules.md est une vue générée du catalogue", async () => {
    const generated = (
      await Bun.file(
        `${import.meta.dir}/../../../../content/rulebook/vehicules.md`,
      ).text()
    ).replace(
      "\n<!-- Généré depuis content/catalogs/vehicles.ts ; ne pas éditer ce fichier. -->\n",
      "",
    );
    expect(Bun.markdown.html(generated)).toBe(
      Bun.markdown.html(renderVehiclesChapter()),
    );
  });
});
