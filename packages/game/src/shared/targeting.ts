import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import { numericValueSchema } from "./values";

export const rangeSchema = union("string", {
  self: {},
  contact: {},
  cells: { distance: numericValueSchema },
  "hacking-link": {},
  unlimited: {},
  unspecified: { reason: "string" },
});
export const areaSchema = union("string", {
  square: { width: "uint", height: "uint" },
  adjacent: {},
  radius: { cells: "uint" },
  line: { length: "uint", width: "uint" },
});
export const targetingSchema = union("string", {
  self: {},
  "event-target": {},
  "event-source": {},
  selected: {
    relation: "string",
    count: "uint",
    range: rangeSchema,
    lineOfSight: optional("boolean"),
    allowSelf: optional("boolean"),
  },
  area: {
    shape: areaSchema,
    origin: "string",
    range: optional(rangeSchema),
    relation: "string",
    includesSelf: "boolean",
    followsSource: optional("boolean"),
  },
  "bound-instance": { bindingId: "string" },
  scene: { relation: "string" },
  unspecified: { reason: "string" },
});
export const durationSchema = union("string", {
  immediate: {},
  attack: {},
  "status-default": {},
  scene: {},
  combat: {},
  permanent: {},
  turns: { count: "uint", anchor: "string", expiresAt: "string" },
  until: { eventId: "string", subject: "string" },
  while: { conditionId: "string", subject: "string" },
  unspecified: { reason: "string" },
});
export const conditionSchema = union("string", {
  fact: { factId: "string", subject: "string", expected: "boolean" },
  comparison: {
    left: numericValueSchema,
    operator: "string",
    right: numericValueSchema,
  },
  status: { statusId: "string", subject: "string", present: "boolean" },
  unspecified: { reason: "string" },
});
export type Targeting = InferType<typeof targetingSchema>;
export type RuleDuration = InferType<typeof durationSchema>;
export type RuleCondition = InferType<typeof conditionSchema>;
export const immediate: RuleDuration = { type: "immediate" };
export const self: Targeting = { type: "self" };

export const triggerSchema = object({
  eventId: "string",
  subject: "string",
  conditions: array(conditionSchema),
});
