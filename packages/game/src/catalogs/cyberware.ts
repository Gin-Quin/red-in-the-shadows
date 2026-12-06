import { array, object, optional, type InferType } from "@gin-quin/codec";
import {
  attackProfileSchema,
  createCatalogCodec,
  definitionFields,
  numericValueSchema,
  testSchema,
} from "../shared";

/** Policies are definitions, never a patient's current state or a live connection. */
export const cyberwareDefinitionSchema = object({
  ...definitionFields,
  price: "uint",
  purchase: object({ currency: "string", xpAllowed: "boolean" }),
  metal: "uint",
  slot: object({
    id: "string",
    capacity: "uint",
    excludesEquipment: array("string"),
  }),
  installation: object({
    id: "string",
    clinicPrice: numericValueSchema,
    clinicAlwaysSucceeds: "boolean",
    streetPrice: numericValueSchema,
    streetTest: testSchema,
    streetFailure: object({
      defective: "boolean",
      convalescenceMultiplier: "uint",
    }),
    convalescenceDays: numericValueSchema,
    convalescenceDiceModifier: "int",
    inactiveDuringConvalescence: "boolean",
    removalPrice: numericValueSchema,
    removalClinicOnly: "boolean",
    removalUsesSameConvalescence: "boolean",
    metalRemovedOn: "string",
    secondHandPrice: numericValueSchema,
    secondHandMetalIncrease: "uint",
    defectivePrice: numericValueSchema,
    refurbishmentPrice: numericValueSchema,
    refurbishmentClinicOnly: "boolean",
    discountsStack: "boolean",
    feesUseCatalogPrice: "boolean",
    creationAlreadyInstalled: "boolean",
    creationInstallationFee: "uint",
    creationConvalescenceDays: "uint",
  }),
  hostRules: object({
    id: "string",
    hasImplantCardLimit: "boolean",
    dependentMetalMinimum: "uint",
    usableMagicCeiling: numericValueSchema,
    magicPurchasePreserved: "boolean",
    spellAccessMagicThresholds: array("uint"),
    usableMagicMinimum: "uint",
  }),
  vulnerability: object({
    id: "string",
    disablingStatusId: "string",
    disablesAttributeBonuses: "boolean",
    disablesIntegratedWeapons: "boolean",
    recalculateDerivedStats: "boolean",
    preserveCurrentHealth: "boolean",
    preserveCurrentFatigue: "boolean",
    defectiveOnly: "boolean",
    exceptions: array(
      object({
        catalogType: "string",
        definitionId: "string",
        revision: "uint",
      }),
    ),
    failureEffectDieFace: "uint",
    effectDieCheckOnlyWhenUsedInAttack: "boolean",
    activationCheckWithoutEffectDiceOnly: "boolean",
    passiveCheckAlwaysActiveOnly: "boolean",
    activationCheck: object({
      dice: "uint",
      sides: "uint",
      failureFace: "uint",
    }),
    passiveCheckEventId: "string",
    failureOnShortCircuit: "boolean",
    finishCurrentAttack: "boolean",
    inactiveUntilRepaired: "boolean",
    repairOutsideCombat: "boolean",
    repairBy: array("string"),
    repairTest: testSchema,
  }),
  integratedWeapon: optional(
    object({
      id: "string",
      weaponSetHands: "uint",
      immuneToStatusIds: array("string"),
      followsWeaponAndStyleRules: "boolean",
    }),
  ),
  module: optional(
    object({
      id: "string",
      requiredForHacking: "boolean",
      maximumModules: "uint",
      fixedMetal: "uint",
      remoteBonusGapMinimum: "uint",
      local: object({
        id: "string",
        bonusDice: "int",
        connectionActions: "uint",
        networkPointAdjacent: "boolean",
        wiredTargetContact: "boolean",
        remainAdjacent: "boolean",
      }),
      remote: optional(
        object({
          id: "string",
          bonusDice: "int",
          rangeCells: "uint",
          connectionActions: "uint",
          lineOfSight: "boolean",
          lineOfSightWaivedForStatusId: optional("string"),
        }),
      ),
      maximumConnectedNetworks: "uint",
      arrivalNode: "string",
    }),
  ),
  attacks: array(attackProfileSchema),
  tests: array(testSchema),
});
export type CyberwareDefinition = InferType<typeof cyberwareDefinitionSchema>;
export const cyberwareCatalogCodec = createCatalogCodec(
  "cyberware",
  cyberwareDefinitionSchema,
  2,
);
export type CyberwareCatalog = Parameters<
  typeof cyberwareCatalogCodec.encode
>[0];
