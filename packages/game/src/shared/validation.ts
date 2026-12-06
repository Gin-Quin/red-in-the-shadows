import type { Schema } from "@gin-quin/codec";

/** Codec est un sérialiseur ; cette frontière rejette les pertes avant encodage. */
export function validateSchema(
  schema: Schema,
  value: unknown,
  path = "$",
  depth = 0,
): void {
  const fail = (why: string): never => {
    throw new Error(`${path} : ${why}`);
  };
  if (depth > 100) fail("structure trop profonde ou cyclique");
  const child = (s: Schema, v: unknown, p: string) =>
    validateSchema(s, v, p, depth + 1);
  if (typeof schema === "function") return child(schema(), value, path);
  if (typeof schema === "string") {
    switch (schema) {
      case "string":
        if (typeof value !== "string" || !value.isWellFormed())
          fail("chaîne attendue");
        return;
      case "boolean":
        if (typeof value !== "boolean") fail("booléen attendu");
        return;
      case "null":
        if (value !== null) fail("null attendu");
        return;
      case "undefined":
        if (value !== undefined) fail("undefined attendu");
        return;
      case "int":
      case "uint":
      case "int32":
      case "uint32":
      case "int64":
      case "uint64": {
        if (typeof value !== "number" || !Number.isSafeInteger(value))
          fail("entier sûr attendu");
        const n = value as number;
        if (schema.startsWith("uint") && n < 0)
          fail("entier non négatif attendu");
        if (schema === "int32" && (n < -2147483648 || n > 2147483647))
          fail("int32 hors limites");
        if (schema === "uint32" && n > 4294967295) fail("uint32 hors limites");
        return;
      }
      case "float32":
      case "float64":
        if (typeof value !== "number" || !Number.isFinite(value))
          fail("nombre fini attendu");
        if (schema === "float32" && Math.fround(value as number) !== value)
          fail("valeur non représentable sans perte en float32");
        return;
      case "date":
        if (!(value instanceof Date) || !Number.isFinite(value.getTime()))
          fail("date valide attendue");
        return;
      case "uint8Array":
        if (!(value instanceof Uint8Array)) fail("Uint8Array attendu");
        return;
      case "unknown":
      case "schema":
        fail("schéma dynamique interdit dans un catalogue de jeu");
    }
  }
  if (typeof schema === "string") return;
  const asObject = (): Record<string, unknown> => {
    if (
      value === null ||
      typeof value !== "object" ||
      Array.isArray(value) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(value))
    )
      fail("objet simple attendu");
    return value as Record<string, unknown>;
  };
  const fields = (
    properties: Record<string, Schema>,
    extraKeys: string[] = [],
  ) => {
    const obj = asObject();
    for (const key of Object.keys(obj))
      if (!Object.hasOwn(properties, key) && !extraKeys.includes(key))
        fail(`propriété inconnue « ${key} »`);
    for (const [key, s] of Object.entries(properties))
      child(s, obj[key], `${path}.${key}`);
  };
  switch (schema._type) {
    case "literal":
      if (!Object.is(value, schema.value))
        fail(`valeur littérale ${String(schema.value)} attendue`);
      return;
    case "optional":
      if (value !== undefined) child(schema.schema, value, path);
      return;
    case "object":
      fields(schema.fields);
      return;
    case "record":
      for (const [key, item] of Object.entries(asObject()))
        child(schema.element, item, `${path}.${key}`);
      return;
    case "array": {
      if (!Array.isArray(value)) fail("tableau attendu");
      const arr = value as unknown[];
      for (let i = 0; i < arr.length; i++) {
        if (!Object.hasOwn(arr, i)) fail("tableau creux interdit");
        child(schema.element, arr[i], `${path}[${i}]`);
      }
      return;
    }
    case "union": {
      const obj = asObject();
      const tag = obj[schema.tagName];
      child(schema.type, tag, `${path}.${schema.tagName}`);
      const properties = schema.variants[String(tag)];
      if (!properties || !Object.hasOwn(schema.variants, String(tag)))
        fail(`variante inconnue « ${String(tag)} »`);
      fields(properties!, [schema.tagName]);
      return;
    }
    case "untaggedUnion": {
      for (const variant of schema.variants) {
        try {
          child(variant, value, path);
          return;
        } catch {}
      }
      fail("aucune variante valide");
      return;
    }
    case "tuple": {
      if (!Array.isArray(value) || value.length !== schema.elements.length)
        fail("tuple de longueur incorrecte");
      schema.elements.forEach((s, i) =>
        child(s, (value as unknown[])[i], `${path}[${i}]`),
      );
      return;
    }
    case "map":
      if (!(value instanceof Map)) fail("Map attendue");
      else
        for (const [k, v] of value) {
          child(schema.key, k, `${path}.key`);
          child(schema.element, v, `${path}.value`);
        }
      return;
    case "set":
      if (!(value instanceof Set)) fail("Set attendu");
      else for (const v of value) child(schema.element, v, `${path}.value`);
      return;
    case "bigint":
      if (typeof value !== "bigint") fail("bigint attendu");
      return;
  }
}

export function assertUniqueIds(
  values: readonly { id: string }[],
  path: string,
): void {
  const ids = new Set<string>();
  for (const value of values) {
    if (ids.has(value.id))
      throw new Error(`${path} : identifiant répété « ${value.id} »`);
    ids.add(value.id);
  }
}
