import {
  createCodec,
  createDecoder,
  object,
  record,
  union,
  type Schema,
  type InferType,
} from "@gin-quin/codec";
import { assertStableId } from "./ids";
import {
  attributes,
  skills,
  specializations,
  statuses,
  stats,
  keywords,
  catalogTypes,
  assertRegistryId,
} from "./registry";
import { validateSchema, assertUniqueIds } from "./validation";
import {
  comparisonOperators,
  attributeCombinations,
  activationChoices,
  fatigueOverflowPolicies,
  modifierModes,
  assertVocabulary,
} from "./vocabulary";

const headerSchema = object({ format: "string", catalogType: "string" });
const headerCodec = createCodec(headerSchema);
const format = "red-in-the-shadows/catalog/1";

export function validateRuleReferences(value: unknown, path = "$"): void {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((v, i) => validateRuleReferences(v, `${path}[${i}]`));
    return;
  }
  const obj = value as Record<string, unknown>;
  if (obj.type === "comparison")
    assertVocabulary(comparisonOperators, obj.operator, `${path}.operator`);
  if (obj.attributeCombination !== undefined)
    assertVocabulary(
      attributeCombinations,
      obj.attributeCombination,
      `${path}.attributeCombination`,
    );
  if (obj.choice !== undefined)
    assertVocabulary(activationChoices, obj.choice, `${path}.choice`);
  if (obj.type === "fatigue")
    assertVocabulary(fatigueOverflowPolicies, obj.overflow, `${path}.overflow`);
  if (obj.type === "modifier")
    assertVocabulary(modifierModes, obj.mode, `${path}.mode`);
  for (const key of ["distance", "maximumDistance", "levels", "strength"]) {
    const amount = obj[key];
    if (
      amount &&
      typeof amount === "object" &&
      "type" in amount &&
      amount.type === "fixed" &&
      "value" in amount &&
      typeof amount.value === "number" &&
      amount.value < 0
    )
      throw new Error(`${path}.${key} : montant non négatif attendu`);
  }
  if (obj.type === "square" && (obj.width === 0 || obj.height === 0))
    throw new Error(`${path} : dimensions de zone positives attendues`);
  if (
    typeof obj.catalogType === "string" &&
    !catalogTypes.some((kind) => kind === obj.catalogType)
  )
    throw new Error(`${path}.catalogType : famille inconnue`);
  const registries: Record<string, object> = {
    attributeId: attributes,
    skillId: skills,
    specializationId: specializations,
    statusId: statuses,
    statId: stats,
    keywordId: keywords,
  };
  for (const [key, child] of Object.entries(obj)) {
    if (child === undefined) continue;
    if (typeof child === "string" && (key === "id" || key.endsWith("Id")))
      assertStableId(child, `${path}.${key}`);
    if (registries[key] && typeof child === "string")
      assertRegistryId(registries[key]!, child, `${path}.${key}`);
    if ((key === "attributeIds" || key === "statusIds") && Array.isArray(child))
      for (const id of child) {
        assertStableId(id);
        assertRegistryId(
          key === "attributeIds" ? attributes : statuses,
          id,
          `${path}.${key}`,
        );
      }
    if (
      ["abilities", "effects", "limits", "state", "attacks"].includes(key) &&
      Array.isArray(child)
    ) {
      assertUniqueIds(
        child.filter(
          (v): v is { id: string } =>
            typeof v === "object" && v !== null && typeof v.id === "string",
        ),
        `${path}.${key}`,
      );
    }
    validateRuleReferences(child, `${path}.${key}`);
  }
  if (obj.divisor === 0) throw new Error(`${path}.divisor : division par zéro`);
  if (
    ["fatigue", "damage", "heal", "inflict-fatigue", "counter"].includes(
      String(obj.type),
    ) &&
    obj.amount &&
    typeof obj.amount === "object" &&
    "type" in obj.amount &&
    obj.amount.type === "fixed" &&
    "value" in obj.amount &&
    typeof obj.amount.value === "number" &&
    obj.amount.value < 0
  )
    throw new Error(`${path}.amount : montant non négatif attendu`);
  if (obj.type === "turns" && obj.count === 0)
    throw new Error(`${path}.count : durée positive attendue`);
  if (obj.type === "selected" && obj.count === 0)
    throw new Error(`${path}.count : nombre de cibles positif attendu`);
  if (typeof obj.uses === "number" && obj.uses < 1)
    throw new Error(`${path}.uses : limite positive attendue`);
  if (
    typeof obj.initial === "number" &&
    typeof obj.maximum === "number" &&
    obj.initial > obj.maximum
  )
    throw new Error(`${path} : compteur initial au-delà du maximum`);
  if (
    typeof obj.skillId === "string" &&
    typeof obj.specializationId === "string"
  ) {
    const spec =
      specializations[obj.specializationId as keyof typeof specializations];
    if (spec && spec.skillId !== obj.skillId)
      throw new Error(
        `${path} : spécialisation incompatible avec la compétence`,
      );
  }
  if (typeof obj.revision === "number" && obj.revision < 1)
    throw new Error(`${path}.revision : révision positive attendue`);
  if (typeof obj.tier === "number" && ![1, 2, 3].includes(obj.tier))
    throw new Error(`${path}.tier : tier inconnu`);
  if (
    obj.type === "atlas" &&
    typeof obj.columns === "number" &&
    typeof obj.rows === "number" &&
    typeof obj.index === "number" &&
    (obj.columns < 1 || obj.rows < 1 || obj.index >= obj.columns * obj.rows)
  )
    throw new Error(`${path} : case d’atlas invalide`);
}

/** Vérifie uniquement les états locaux déclarés, pas les états de cibles externes. */
export function validateStateReferences(definition: unknown): void {
  if (!definition || typeof definition !== "object") return;
  const data = definition as Record<string, unknown>;
  const state = Array.isArray(data.state) ? data.state : [];
  const ids = new Map(
    state
      .filter((s) => s && typeof s === "object" && typeof s.id === "string")
      .map((s) => [s.id, s.type]),
  );
  const walk = (value: unknown, path: string): void => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach((v, i) => walk(v, `${path}[${i}]`));
      return;
    }
    const obj = value as Record<string, unknown>;
    if (obj.subject === undefined || obj.subject === "self")
      for (const [key, kind] of [
        ["counterId", "counter"],
        ["stateId", "position"],
        ["bindingId", "instance-binding"],
      ] as const) {
        const id = obj[key];
        if (typeof id === "string" && ids.get(id) !== kind)
          throw new Error(`${path}.${key} : état local non déclaré « ${id} »`);
      }
    for (const [key, v] of Object.entries(obj)) walk(v, `${path}.${key}`);
  };
  walk(definition, String(data.id));
}

/** Enveloppe commune lue AVANT le schéma propre à la famille. */
export function createCatalogCodec<const K extends string, S extends Schema>(
  catalogType: K,
  definitionSchema: S,
  schemaVersion: number = 1,
) {
  assertStableId(catalogType, "catalogType");
  const schema = union({
    tagName: "schemaVersion",
    tagType: "uint",
    variants: {
      [schemaVersion]: {
        catalogId: "string",
        contentRevision: "uint",
        definitions: record(definitionSchema),
      },
    },
  });
  type Body = InferType<typeof schema>;
  type Catalog = Body & { catalogType: K };
  const codec = createCodec(schema);
  const validate = (catalog: Catalog): void => {
    if (catalog.catalogType !== catalogType)
      throw new Error(`Catalogue ${catalogType} attendu`);
    const { catalogType: _type, ...body } = catalog;
    validateSchema(schema, body);
    assertStableId(body.catalogId, "catalogId");
    if (body.contentRevision < 1)
      throw new Error("contentRevision doit être positive");
    for (const [id, definition] of Object.entries(body.definitions)) {
      assertStableId(id, `definitions.${id}`);
      if (
        !definition ||
        typeof definition !== "object" ||
        !("id" in definition) ||
        definition.id !== id ||
        !("revision" in definition) ||
        typeof definition.revision !== "number" ||
        definition.revision < 1
      )
        throw new Error(`Définition ${id} : ID ou révision incohérente`);
      validateStateReferences(definition);
    }
    validateRuleReferences(body);
  };
  const encode = (catalog: Catalog): Uint8Array<ArrayBuffer> => {
    validate(catalog);
    const { catalogType: _type, ...body } = catalog;
    const header = headerCodec.encode({ format, catalogType });
    const payload = codec.encode(body);
    const bytes = new Uint8Array(header.length + payload.length);
    bytes.set(header);
    bytes.set(payload, header.length);
    return bytes;
  };
  const decode = (bytes: Uint8Array): Catalog => {
    const decoder = createDecoder(bytes);
    const header = headerCodec.decode(decoder);
    if (header.format !== format || header.catalogType !== catalogType)
      throw new Error(
        `Fichier de catalogue incompatible : ${header.catalogType}, attendu ${catalogType}`,
      );
    const body = codec.decode(decoder);
    if (decoder.pos !== bytes.length)
      throw new Error("Octets supplémentaires après le catalogue");
    const catalog = { catalogType, ...body };
    validate(catalog);
    return catalog;
  };
  return { schema, definitionSchema, validate, encode, decode };
}

export interface CatalogForAssembly {
  catalogType: string;
  catalogId: string;
  definitions: Record<string, { id: string; revision: number }>;
}
/** Les références externes sont vérifiées lorsque toutes les familles sont présentes. */
export function validateCatalogSet(
  catalogs: readonly CatalogForAssembly[],
): number {
  const byType = new Map<string, CatalogForAssembly>();
  for (const catalog of catalogs) {
    if (byType.has(catalog.catalogType))
      throw new Error(
        `Famille répétée dans l’assemblage : ${catalog.catalogType}`,
      );
    byType.set(catalog.catalogType, catalog);
  }
  let count = 0;
  const visit = (value: unknown, path: string): void => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach((v, i) => visit(v, `${path}[${i}]`));
      return;
    }
    const obj = value as Record<string, unknown>;
    if (
      typeof obj.catalogType === "string" &&
      typeof obj.definitionId === "string"
    ) {
      const target = byType.get(obj.catalogType)?.definitions[obj.definitionId];
      if (!target)
        throw new Error(
          `${path} : référence introuvable ${obj.catalogType}/${obj.definitionId}`,
        );
      if (target.revision !== obj.revision)
        throw new Error(
          `${path} : mauvaise révision de ${obj.catalogType}/${obj.definitionId}`,
        );
      count++;
    }
    for (const [key, v] of Object.entries(obj)) visit(v, `${path}.${key}`);
  };
  for (const catalog of catalogs) visit(catalog, catalog.catalogType);
  return count;
}

/** Utiliser une nouvelle révision lors d’une modification explicite du modèle. */
export function reviseDefinition<T extends { id: string; revision: number }>(
  definition: T,
  changes: Partial<Omit<T, "id" | "revision">>,
): T {
  return {
    ...definition,
    ...changes,
    id: definition.id,
    revision: definition.revision + 1,
  };
}
