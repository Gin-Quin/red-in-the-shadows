/**
 * Bibliothèque de sprites de décor (docs/art/decor-prop-prompts.json), servie
 * allégée par `/api/decor` ; les PNG viennent de `output/decor/`, en
 * développement seulement (voir docs/art/README.md).
 */
/** Objet posé, ou porte au gabarit d’un mur ; sols et murs sont peints par le rendu. */
export type DecorKind = "prop" | "structure";

export interface DecorItem {
  id: string;
  name: string;
  /** Emprise en cases de 2 m : colonnes × rangées. */
  size: [number, number];
  /** Porte : 2 (4 m), comme un mur. */
  height?: number;
}

export interface DecorSheet {
  id: string;
  name: string;
  kind: DecorKind;
  items: DecorItem[];
}

/** Manifeste complet → ce dont le navigateur a besoin, sans les prompts. */
export function slimDecor(manifest: {
  sheets: (Omit<DecorSheet, "kind"> & { kind?: DecorKind })[];
}): DecorSheet[] {
  return manifest.sheets.map(({ id, name, kind = "prop", items }) => ({
    id,
    name,
    kind,
    items: items.map(({ id, name, size, height }) => ({
      id,
      name,
      size,
      height,
    })),
  }));
}

export const spriteUrl = (sheet: string, item: string) =>
  `/decor/${sheet}/${item}.png`;

/** Une porte se dessine de face ou de profil, fermée ou ouverte. */
export const doorSprite = (door: string, front: boolean, open: boolean) =>
  `${door}-${front ? "front" : "side"}-${open ? "open" : "closed"}`;
/** Identifiant d’une porte sans son état : `door-service-front-closed` → `door-service`. */
export const doorOf = (id: string) =>
  id.replace(/-(front|side)-(open|closed)$/, "");
