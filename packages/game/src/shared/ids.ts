import { object } from "@gin-quin/codec";

/** Identifiants explicites : jamais dérivés d’un nom traduit ou d’un index. */
export const stableIdPattern = /^[a-z0-9]+(?:[./:-][a-z0-9]+)*$/;
export function assertStableId(
  value: unknown,
  path = "id",
): asserts value is string {
  if (typeof value !== "string" || !stableIdPattern.test(value))
    throw new Error(`${path} : identifiant stable invalide`);
}

/** Une référence de définition ne désigne jamais une instance vivante. */
export const definitionReferenceSchema = object({
  catalogType: "string",
  definitionId: "string",
  revision: "uint",
});

/** Résolu sur l’instance au moment du jeu, jamais rempli avec un ID de modèle. */
export const instanceBindingSchema = object({
  id: "string",
  purpose: "string",
});
