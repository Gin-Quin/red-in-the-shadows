/** Valeurs nominales stockées comme chaînes, indépendantes de leur ordre ici. */
export const comparisonOperators = [
  "less-than",
  "less-or-equal",
  "greater-than",
  "greater-or-equal",
  "equal",
  "not-equal",
  "<",
  "<=",
  ">",
  ">=",
  "==",
  "!=",
] as const;
export const attributeCombinations = ["sum", "maximum", "unresolved"] as const;
export const activationChoices = [
  "automatic",
  "optional",
  "unspecified",
] as const;
export const fatigueOverflowPolicies = [
  "forbidden",
  "health",
  "unspecified",
] as const;
export const modifierModes = [
  "add",
  "set",
  "replace",
  "multiply",
  "minimum",
  "maximum",
] as const;

export function assertVocabulary(
  values: readonly string[],
  value: unknown,
  path: string,
): void {
  if (typeof value !== "string" || !values.includes(value))
    throw new Error(`${path} : valeur inconnue « ${String(value)} »`);
}
