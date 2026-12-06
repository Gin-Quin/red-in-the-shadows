/** Archive du format local antérieur au socle commun ; ne pas utiliser pour de nouvelles données. */
import {
  array,
  literal,
  object,
  optional,
  record,
  union,
  type InferType,
} from "@gin-quin/codec";

/** Format V1 publié : ne pas modifier ces schémas après la première publication. */
const choices = <const T extends readonly string[]>(...values: T) =>
  union(values.map((value) => literal<T[number]>(value)));

export const equipmentStatusV1 = choices(
  "bleeding",
  "burning",
  "stunned",
  "prone",
  "restrained",
  "slowed",
  "poisoned",
  "short-circuited",
  "marked",
  "blinded",
  "frightened",
  "hidden",
);

const testV1 = object({
  attributes: array(choices("Muscle", "Finesse", "Will")),
  skill: optional(choices("Perception")),
  successes: optional("uint"),
  difficulty: optional(choices("attack-successes")),
});

/** Opérations déclaratives ; leur exécution appartient au futur moteur. */
export const equipmentOperationV1 = union("string", {
  "damage-bonus": { amount: "int" },
  "apply-status": { status: equipmentStatusV1, levels: optional("uint") },
  "remove-status": { status: equipmentStatusV1, levels: optional("uint") },
  "prevent-status": { status: equipmentStatusV1 },
  push: { cells: "uint" },
  piercing: { amount: "uint" },
  disarm: {
    save: testV1,
    dealsDamage: "boolean",
    until: choices("combat-end"),
  },
  "test-dice": {
    amount: "int",
    skill: optional("string"),
    context: optional(
      choices("climbing", "silent-movement", "detect-hidden-living"),
    ),
  },
  "stat-modifier": {
    stat: choices(
      "movement",
      "initiative",
      "effect-dice",
      "incoming-precision",
      "incoming-piercing",
      "summon-duration-turns",
    ),
    amount: "int",
  },
  "status-decay": { status: equipmentStatusV1, levelsPerTurn: "uint" },
  "restore-health": { amount: "uint" },
  "restore-fatigue": { amount: "uint" },
  "spend-fatigue": { amount: "uint" },
  "ignore-power-die-fatigue": { face: "uint", dice: "uint" },
  "ignore-wound-penalties": {},
  "ignore-opportunity-attacks": {},
  "ignore-inhaled-hazards": { hazards: array(choices("gas", "smoke")) },
  "ignore-slippery-ground": {},
  "ignore-fall-damage": { maxHeightCells: "uint" },
  vision: { mode: choices("astral", "night", "thermal") },
  "swap-positions": {
    linkedItemId: "string",
    rangeCells: "uint",
    lineOfSight: "boolean",
    preventsOpportunityAttacks: "boolean",
    soldAsPair: "boolean",
  },
  "cross-obstacle": {
    maxThicknessCells: "uint",
    destinationMustBeFree: "boolean",
    exit: choices("opposite-side"),
  },
  "reflect-spell": {
    requiresOnlyWearerTarget: "boolean",
    newTarget: choices("caster"),
  },
  "translate-speech": {
    languages: choices("common"),
    bidirectional: "boolean",
    translatesWriting: "boolean",
  },
  "silent-communication": { matchingItemId: "string", sameScene: "boolean" },
  "imitate-voice": { requiresRecording: "boolean", recognition: testV1 },
  "question-dead": {
    questions: "uint",
    answers: choices("yes-no"),
    requiresContact: "boolean",
    truthful: "boolean",
    knowledge: choices("during-life"),
  },
  "anti-magic-zone": {
    width: "uint",
    height: "uint",
    centeredOnWearer: "boolean",
    blocksCastingFrom: "boolean",
    blocksSpellTargets: "boolean",
    includesWearerSpells: "boolean",
    blocksSummonEntry: "boolean",
  },
  "copy-appearance": {
    scanRangeCells: "uint",
    copiesVoice: "boolean",
    recognition: testV1,
  },
  "grant-ally-action": {
    actions: array(choices("move", "ordinary-attack")),
    lineOfSight: "boolean",
    spendsAllyActionPoints: "boolean",
    immediate: "boolean",
  },
  "cast-through-summon": {
    extraFatigue: "uint",
    requiresPresentSummon: "boolean",
    rangeOrigin: choices("summon"),
    sightOrigin: choices("summon"),
  },
  "remote-network-access": {
    rangeCells: "uint",
    lineOfSight: "boolean",
    requiresRemoteModule: "boolean",
    requiresNetworkPoint: "boolean",
    through: choices("connected-electronic-device"),
  },
  "switch-weapon-set": { actionPoints: "uint" },
  "bleeding-treatment": {
    levels: "uint",
    actionPoints: "uint",
    allowsAdjacentAlly: "boolean",
  },
  "concealed-storage": {
    requiresConcealable: "boolean",
    bypassesThoroughSearch: "boolean",
    bypassesScanner: "boolean",
  },
  "grapple-movement": {
    maxCells: "uint",
    directions: array(choices("up", "down")),
    requiresVisibleAnchor: "boolean",
  },
  "cancel-forced-movement": { cancelsProne: "boolean", cancelsPush: "boolean" },
  "gain-charge": {
    amount: "uint",
    maximum: "uint",
    expires: choices("combat-end"),
  },
  "spend-charges-for-damage": { spendsAll: "boolean", damagePerCharge: "uint" },
  "place-beacon": { maximum: "uint", location: choices("wearer-cell") },
  "return-to-beacon": { rangeCells: "uint", destinationMustBeFree: "boolean" },
  "extra-weapon-set": {
    totalSets: "uint",
    switchActionPoints: "uint",
    hiddenFromSearch: "boolean",
    hiddenFromScanner: "boolean",
  },
  "surface-movement": {
    surfaces: array(choices("metal-wall", "metal-ceiling")),
  },
  "air-walk": { ascentPointsPerCell: "uint" },
  "unsupported-upkeep": { fatigue: "uint", failure: choices("fall") },
  teleport: {
    rangeCells: "uint",
    lineOfSight: "boolean",
    destinationMustBeFree: "boolean",
    preventsOpportunityAttacks: "boolean",
  },
  "block-enemy-summons": {
    includesWearerCell: "boolean",
    includesAdjacentCells: "boolean",
  },
  resurrect: {
    health: "uint",
    unconscious: "boolean",
    deadSinceAtMost: choices("end-of-target-last-turn"),
  },
  "erase-memory": { minutes: "uint" },
  "disable-electronics": {
    devices: array(
      choices(
        "lights",
        "cameras",
        "turrets",
        "electronic-doors",
        "network-points",
      ),
    ),
  },
  "ranged-cover": {},
  "create-network-point": {
    adjacent: "boolean",
    requiresNetworkConnection: "boolean",
    attachesTo: array(choices("cable", "device")),
  },
  "reveal-hacking-targets": {
    rangeCells: "uint",
    throughWalls: "boolean",
    networkPoints: "boolean",
    wiredTargets: "boolean",
    revealsNetworkContents: "boolean",
  },
});

export const equipmentAbilityV1 = object({
  activation: choices(
    "passive",
    "action",
    "reaction",
    "triggered",
    "free",
    "turn-start",
    "unspecified",
  ),
  actionPoints: optional("uint"),
  fatigue: optional("uint"),
  lightning: optional("uint"),
  limit: optional(
    object({ count: "uint", period: choices("combat", "turn", "scene") }),
  ),
  trigger: optional(
    choices(
      "attack-hit",
      "damaging-melee-hit",
      "damaging-unarmed-hit",
      "aimed-attack",
      "breathe",
      "power-die-one",
      "spell-targeted",
      "frightened-applied",
      "prone-or-push-applied",
      "damaging-attack-received",
      "turn-end-without-support",
      "parried-attack-missed",
      "cast-spell",
      "bleeding-treatment",
    ),
  ),
  target: optional(
    choices(
      "wearer",
      "attack-target",
      "attacker",
      "visible-ally",
      "wearer-or-adjacent-ally",
      "adjacent-character",
      "each-adjacent-character",
      "area-characters",
      "adjacent-corpse",
    ),
  ),
  conditions: array(
    choices(
      "out-of-combat",
      "sprinting",
      "attack-deals-damage",
      "melee-attack",
      "unarmed-attack",
      "spell-only-targets-wearer",
      "summon-present",
      "attacker-adjacent",
    ),
  ),
  rangeCells: optional("uint"),
  area: optional(
    object({
      width: "uint",
      height: "uint",
      includesAllies: "boolean",
      center: choices("wearer", "selected-cell"),
    }),
  ),
  duration: optional(
    union("string", {
      turns: { count: "uint" },
      until: {
        event: choices(
          "turn-end",
          "next-turn-start",
          "scene-end",
          "combat-end",
        ),
      },
    }),
  ),
  endsOn: array(
    choices(
      "wearer-attacks",
      "wearer-takes-damage",
      "wearer-short-circuited",
      "wearer-leaves-cell",
    ),
  ),
  save: optional(testV1),
  operations: array(equipmentOperationV1),
  /** Effets différés, à l’expiration de la durée, sans nouvelle activation. */
  expirationOperations: array(equipmentOperationV1),
});

const commonV1 = {
  name: "string",
  tier: union([literal(1), literal(2), literal(3)]),
  price: "uint",
  source: object({
    chapter: choices("equipement", "hacking"),
    section: "string",
  }),
  /** Texte intégral conservé pour le livre et les cas nécessitant une décision du MJ. */
  rulesText: "string",
  traits: array(
    choices(
      "concealable",
      "silent",
      "heavy",
      "reach",
      "burst",
      "automatic-fire",
      "encumbering",
      "visible",
    ),
  ),
  abilities: array(equipmentAbilityV1),
  requirements: array(
    object({ attribute: choices("Muscle"), minimum: "uint" }),
  ),
  unresolved: array("string"),
  illustration: optional(
    object({ file: "string", columns: "uint", rows: "uint", index: "uint" }),
  ),
} as const;

export const equipmentDefinitionV1 = union("string", {
  weapon: {
    ...commonV1,
    specialization: choices(
      "Blades",
      "Impact",
      "Whips",
      "Unarmed",
      "Pistols",
      "Crossbows",
      "Assault Rifles",
      "Snipers",
    ),
    skill: choices("Melee", "Ranged"),
    hands: union([literal(1), literal(2)]),
    range: union("string", { contact: {}, cells: { count: "uint" } }),
    effectDice: "uint",
    piercing: "uint",
    cannotFireAfterMovement: "boolean",
  },
  armor: { ...commonV1, armor: "uint" },
  shield: { ...commonV1, parries: choices("melee", "all-attacks") },
  accessory: {
    ...commonV1,
    slot: choices("ring", "necklace", "helmet", "belt", "boots"),
  },
  consumable: { ...commonV1, destroyedAfterUse: literal(true) },
  gadget: { ...commonV1, destroyedAfterUse: "boolean" },
});

/** Mise en page éditoriale ; les tableaux sont produits depuis les définitions. */
const blockV1 = union("string", {
  prose: { markdown: "string" },
  table: {
    id: "string",
    equipmentIds: array("string"),
    layout: choices("weapon", "armor", "standard", "consumable"),
  },
});

export const equipmentCatalogFieldsV1 = {
  catalogType: "string",
  contentRevision: "uint",
  equipment: record(equipmentDefinitionV1),
  chapters: record(array(blockV1)),
  keywords: record(
    object({
      label: "string",
      rulesText: "string",
      operations: array(equipmentOperationV1),
      maxAttacksPerTurn: optional("uint"),
      rangeCells: optional("uint"),
      bonusAttackDice: optional("uint"),
      precisionPerAdditionalBurst: optional("int"),
      actionPoints: optional("uint"),
      areaWidth: optional("uint"),
      areaHeight: optional("uint"),
    }),
  ),
  rules: object({
    gridCellMeters: "uint",
    weaponSets: "uint",
    switchSetActionPoints: "uint",
    armorLimit: "uint",
    helmetLimit: "uint",
    bootsPairLimit: "uint",
    ringLimit: "uint",
    necklaceLimit: "uint",
    consumableLimit: "uint",
    backpackCapacity: "uint",
    backpackUsableInCombat: "boolean",
    duplicateEquipmentAllowed: "boolean",
    duplicateConsumablesAllowed: "boolean",
    beltSlot: choices("unresolved"),
    incompatibleSlots: array(
      object({
        equipmentSlot: choices("helmet", "boots"),
        implantSlot: choices("head", "legs"),
      }),
    ),
    weaponSetCombinations: array(
      array(choices("one-handed-weapon", "two-handed-weapon", "shield")),
    ),
    stylesHaveDefaultEffects: "boolean",
    parry: object({
      reactionPoints: "uint",
      incomingPrecision: "int",
      stacksWithSprint: "boolean",
    }),
    lightning: object({
      repeatable: "boolean",
      requiresAttackSuccess: "boolean",
      requiresDamage: "boolean",
      stackableStatuses: array(equipmentStatusV1),
    }),
  }),
} as const;

export type EquipmentDefinitionV1 = InferType<typeof equipmentDefinitionV1>;
export type EquipmentAbilityV1 = InferType<typeof equipmentAbilityV1>;
export type EquipmentOperationV1 = InferType<typeof equipmentOperationV1>;
