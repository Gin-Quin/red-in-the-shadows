import {
  type vehicleCategories,
  vehicleTraits,
  type VehicleDefinition,
  type VehiclesCatalog,
} from "../../packages/game/src/catalogs/vehicles";
import {
  ability,
  definition,
  effect,
  fixed,
  self,
  type AttackProfile,
  type RuleAbility,
  type RuleDuration,
  type RuleOperation,
  type Targeting,
} from "../../packages/game/src/shared";

type Vehicle = Extract<VehicleDefinition, { type: "vehicle" }>;
type MountedWeapon = Extract<VehicleDefinition, { type: "mounted-weapon" }>;

const permanent: RuleDuration = { type: "permanent" };
const eventTarget: Targeting = { type: "event-target" };
const cells = (distance: number): AttackProfile["range"] => ({
  type: "cells",
  distance: fixed(distance),
});
const single = (distance: number): Targeting => ({
  type: "selected",
  relation: "any",
  count: 1,
  range: cells(distance),
});
const rangedPool = (specializationId?: string): AttackProfile["pool"] => ({
  type: "calculated",
  attributeIds: ["finesse"],
  attributeCombination: "sum",
  skillId: "ranged",
  ...(specializationId ? { specializationId } : {}),
});

/** Effet payé en éclairs quand l’attaque touche. */
const lightning = (
  id: string,
  cost: number,
  rulesText: string,
  operation: RuleOperation,
  duration: RuleDuration,
): RuleAbility =>
  ability(`lightning-${id}`, {
    rulesText,
    activation: {
      type: "triggered",
      eventId: "attack-hit",
      choice: "optional",
    },
    costs: [{ type: "lightning", amount: cost }],
    targeting: eventTarget,
    effects: [effect(id, operation, { target: eventTarget, duration })],
  });
const damageBonus = (amount: number): RuleAbility =>
  lightning(
    "damage-bonus",
    1,
    `⚡ +${amount} dégât${amount > 1 ? "s" : ""}`,
    {
      type: "modifier",
      statId: "damage",
      amount: fixed(amount),
      mode: "add",
      scope: "outgoing-attack",
    },
    { type: "attack" },
  );
const applyStatus = (
  statusId: string,
  rulesText: string,
  levels?: number,
): RuleAbility =>
  lightning(
    `apply-status-${statusId}`,
    2,
    rulesText,
    {
      type: "apply-status",
      statusId,
      ...(levels ? { levels: fixed(levels) } : {}),
    },
    { type: "status-default" },
  );
/** Règle permanente de l’arme, sans coût ni activation. */
const passive = (
  id: string,
  rulesText: string,
  operation: RuleOperation,
  conditions: RuleAbility["effects"][number]["conditions"] = [],
): RuleAbility =>
  ability(id, {
    rulesText,
    activation: { type: "passive" },
    targeting: self,
    effects: [effect(id, operation, { duration: permanent, conditions })],
  });

const mountedWeapon = (
  id: string,
  name: string,
  rulesText: string,
  actions: number,
  attack: Omit<
    AttackProfile,
    "id" | "name" | "rulesText" | "precision" | "costs"
  >,
): MountedWeapon => ({
  ...definition(
    id,
    name,
    { chapter: "vehicules", section: "armes-montees" },
    { rulesText },
  ),
  type: "mounted-weapon",
  attack: {
    id: "ordinary-attack",
    name,
    rulesText,
    precision: 0,
    costs: [{ type: "action-points", amount: actions }],
    ...attack,
  },
});

const minimumRange =
  "Le centre de la zone se trouve à 5 cases ou plus du char.";
const weapons = {
  "mounted-machine-gun": mountedWeapon(
    "mounted-machine-gun",
    "Mitrailleuse montée",
    "Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre",
    1,
    {
      pool: rangedPool("assault-rifles"),
      range: cells(25),
      targeting: single(25),
      dice: { type: "effects", count: 3 },
      damage: { type: "successes", resourceId: "health", bonus: fixed(0) },
      piercing: 1,
      keywords: [{ keywordId: "burst" }, { keywordId: "automatic-fire" }],
      abilities: [damageBonus(1), applyStatus("prone", "⚡⚡ À terre")],
    },
  ),
  autocannon: mountedWeapon(
    "autocannon",
    "Canon automatique",
    "Lourde ; Perforant 3 ; ⚡ +3 dégâts ; ⚡⚡ En feu 1",
    1,
    {
      pool: rangedPool("assault-rifles"),
      range: cells(30),
      targeting: single(30),
      dice: { type: "effects", count: 5 },
      damage: { type: "successes", resourceId: "health", bonus: fixed(0) },
      piercing: 3,
      keywords: [{ keywordId: "heavy" }],
      abilities: [damageBonus(3), applyStatus("burning", "⚡⚡ En feu 1", 1)],
    },
  ),
  "tank-cannon": mountedWeapon(
    "tank-cannon",
    "Canon de char",
    "Zone 3 × 3 ; Perforant 8 ; +8 dégâts ; ⚡ +2 dégâts ; ⚡⚡ À terre",
    2,
    {
      pool: rangedPool(),
      range: cells(40),
      targeting: {
        type: "area",
        shape: { type: "square", width: 3, height: 3 },
        origin: "selected-cell",
        range: cells(40),
        relation: "any",
        includesSelf: false,
      },
      dice: { type: "effects", count: 4 },
      damage: { type: "successes", resourceId: "health", bonus: fixed(8) },
      piercing: 8,
      keywords: [],
      abilities: [
        damageBonus(2),
        applyStatus("prone", "⚡⚡ À terre"),
        // Aucune primitive de portée minimale : arbitrage explicite et chiffré.
        passive("minimum-range", minimumRange, {
          type: "adjudicate",
          handlerId: "minimum-range",
          instruction: minimumRange,
          references: [],
          parameters: { minimumDistance: { type: "number", value: 5 } },
        }),
        passive(
          "moving-fire-penalty",
          "−1 en précision si le char est en mouvement.",
          {
            type: "modifier",
            statId: "precision",
            amount: fixed(-1),
            mode: "add",
            scope: "outgoing-attack",
          },
          [
            {
              type: "fact",
              factId: "vehicle-moving",
              subject: "self",
              expected: true,
            },
          ],
        ),
      ],
    },
  ),
} satisfies Record<string, MountedWeapon>;

// Ancre de la rubrique du chapitre pour chaque catégorie.
const sections: Record<keyof typeof vehicleCategories, string> = {
  motorcycle: "motos",
  car: "voitures",
  combat: "vehicules-de-combat",
  aircraft: "helicopteres-et-avions",
};

/** Texte de carte : particularités, piste, puis armes montées. */
const particulars = (
  traitIds: readonly (keyof typeof vehicleTraits)[],
  runway: number | undefined,
  weaponIds: readonly (keyof typeof weapons)[],
): string => {
  const plural = weaponIds.length > 1 ? "s" : "";
  return (
    [
      ...traitIds.map((id) => vehicleTraits[id]),
      ...(runway ? [`Piste ${runway}`] : []),
      ...(weaponIds.length
        ? [
            `Arme${plural} montée${plural} : ` +
              weaponIds
                .map((id) => weapons[id].name.toLocaleLowerCase("fr"))
                .join(", "),
          ]
        : []),
    ].join(" ; ") || "Aucune"
  );
};

const vehicle = (
  id: string,
  tier: number,
  name: string,
  categoryId: keyof typeof vehicleCategories,
  [width, length]: [number, number],
  [speed, handling, armor, health, passengers]: number[],
  price: number | undefined,
  options: {
    traitIds?: (keyof typeof vehicleTraits)[];
    runway?: number;
    weaponIds?: (keyof typeof weapons)[];
  } = {},
): Vehicle => {
  const { traitIds = [], runway, weaponIds = [] } = options;
  return {
    ...definition(
      id,
      name,
      { chapter: "vehicules", section: sections[categoryId] },
      { tier, rulesText: particulars(traitIds, runway, weaponIds) },
    ),
    type: "vehicle",
    categoryId,
    size: { width, length },
    speed: speed!,
    handling: handling!,
    armor: armor!,
    health: health!,
    passengers: passengers!,
    ...(price === undefined ? {} : { price }),
    traitIds,
    ...(runway === undefined ? {} : { runway }),
    mountedWeapons: weaponIds.map((definitionId) => ({
      catalogType: "vehicles",
      definitionId,
      revision: weapons[definitionId].revision,
    })),
  };
};

// Ordre des colonnes : taille, puis [Vitesse, Maniabilité, Armure, PV,
// Passagers], puis prix (absent : ne s’achète pas).
const open = { traitIds: ["open" as const] };
const armored = { traitIds: ["armored" as const] };
const vehicles = [
  vehicle(
    "street-bike",
    1,
    "Moto de rue",
    "motorcycle",
    [1, 1],
    [12, 1, 0, 12, 1],
    3000,
    open,
  ),
  vehicle(
    "racing-bike",
    2,
    "Moto sportive",
    "motorcycle",
    [1, 1],
    [16, 2, 0, 12, 1],
    12000,
    open,
  ),
  vehicle("sedan", 1, "Berline", "car", [1, 2], [10, 0, 1, 24, 4], 5000),
  vehicle(
    "sports-car",
    2,
    "Voiture de sport",
    "car",
    [1, 2],
    [14, 1, 1, 20, 1],
    30000,
  ),
  vehicle("van", 1, "Fourgon", "car", [1, 3], [8, -1, 1, 30, 7], 8000),
  vehicle(
    "armored-limo",
    3,
    "Limousine blindée",
    "car",
    [1, 3],
    [9, -1, 3, 36, 5],
    60000,
    armored,
  ),
  vehicle(
    "armored-truck",
    2,
    "Fourgon d’intervention",
    "combat",
    [1, 3],
    [8, -1, 3, 40, 9],
    undefined,
    armored,
  ),
  vehicle(
    "troop-carrier",
    3,
    "Transport de troupes blindé",
    "combat",
    [2, 4],
    [7, -2, 5, 50, 9],
    undefined,
    {
      ...armored,
      weaponIds: ["mounted-machine-gun"],
    },
  ),
  vehicle(
    "battle-tank",
    3,
    "Char d’assaut",
    "combat",
    [2, 4],
    [6, -2, 8, 70, 2],
    undefined,
    {
      ...armored,
      weaponIds: ["tank-cannon", "mounted-machine-gun"],
    },
  ),
  vehicle(
    "light-helicopter",
    2,
    "Hélicoptère léger",
    "aircraft",
    [2, 4],
    [14, 0, 1, 24, 3],
    80000,
    {
      traitIds: ["hover"],
    },
  ),
  vehicle(
    "gunship",
    3,
    "Hélicoptère de combat",
    "aircraft",
    [2, 5],
    [16, 1, 4, 45, 1],
    undefined,
    {
      traitIds: ["armored", "hover"],
      weaponIds: ["autocannon"],
    },
  ),
  vehicle(
    "private-jet",
    3,
    "Jet privé",
    "aircraft",
    [4, 8],
    [30, -1, 1, 36, 8],
    undefined,
    { runway: 15 },
  ),
];

export const vehiclesCatalog: VehiclesCatalog = {
  catalogType: "vehicles",
  schemaVersion: 1,
  catalogId: "base-vehicles",
  contentRevision: 1,
  definitions: {
    ...Object.fromEntries(vehicles.map((item) => [item.id, item])),
    ...weapons,
  },
};
