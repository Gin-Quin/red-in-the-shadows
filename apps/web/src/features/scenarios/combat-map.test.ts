import { expect, test } from "bun:test";
import {
  cellTop,
  cellUnder,
  doorAxis,
  eraseCell,
  keySprite,
  mapLayout,
  mapRegions,
  movementTrail,
  newLevel,
  type PaintedLevel,
  renderPrompt,
  renderReferences,
  resizeLevel,
  spritePrompt,
} from "./combat-map";

test("le schéma respecte les tailles acceptées par l’API d’images", () => {
  for (const [columns, rows] of [
    [1, 1],
    [12, 9],
    [40, 1],
    [1, 40],
    [40, 40],
  ] as const) {
    const { width, height, cell, depth, rise, left, top } = mapLayout(
      columns,
      rows,
    );
    expect(width % 16).toBe(0);
    expect(height % 16).toBe(0);
    expect(width / height).toBeWithin(1 / 3, 3.0001);
    expect(width * height).toBeGreaterThanOrEqual(655_360);
    // La carte entière, hauteur maximale comprise, tient dans l’image.
    expect(left).toBeGreaterThanOrEqual(0);
    expect(left + columns * cell).toBeLessThanOrEqual(width);
    expect(top - 2 * rise).toBeGreaterThanOrEqual(0);
    expect(top + rows * depth).toBeLessThanOrEqual(height);
  }
});

test("les zones et la légende ne citent que les éléments posés", () => {
  const level = newLevel("Hall", 4, 3);
  level.elements = [
    { id: 1, name: "Grosse caisse", kind: "object" },
    { id: 2, name: "Cuve", kind: "object" },
  ];
  // Deux caisses de hauteur 1 qui se touchent, une isolée plus haute.
  for (const index of [0, 1])
    Object.assign(level.cells[index]!, { element: 1, height: 1 });
  Object.assign(level.cells[11]!, { element: 1, height: 2 });
  expect(mapRegions(level)).toEqual([
    {
      ...{ element: 1, height: 1, x0: 0, y0: 0, x1: 2, y1: 1, cells: 2 },
      label: { x: 0, y: 0 },
    },
    {
      ...{ element: 1, height: 2, x0: 3, y0: 2, x1: 4, y1: 3, cells: 1 },
      label: { x: 3, y: 2 },
    },
  ]);
  const prompt = renderPrompt(level);
  expect(prompt).toContain('"Grosse caisse", height 1');
  expect(prompt).not.toContain("Cuve");
  // Le schéma est gris : le prompt ne parle d’aucune couleur d’élément.
  expect(prompt).not.toMatch(/#[0-9a-f]{6}/i);

  level.tokens = [
    { kind: "start", id: crypto.randomUUID(), x: 1, y: 1 },
    { kind: "start", id: crypto.randomUUID(), x: 3, y: 0 },
  ];
  resizeLevel(level, 2, 2);
  expect(level.cells).toHaveLength(4);
  expect(level.cells[1]).toMatchObject({ element: 1, height: 1 });
  expect(level.tokens.map(({ x }) => x)).toEqual([1]);
});

test("le nom d’une zone en L s’écrit sur l’une de ses cases", () => {
  const level = newLevel("Bureaux", 3, 3);
  level.elements = [{ id: 1, name: "Bureau", kind: "object" }];
  for (const index of [0, 3, 6, 7, 8]) level.cells[index]!.element = 1;
  // Centre de la zone : (0,6 ; 1,4), sur la case (1, 1) hors du L.
  const { x, y } = mapRegions(level)[0]!.label;
  expect(level.cells[y * 3 + x]!.element).toBe(1);
  expect(Math.abs(x - 1) + Math.abs(y - 1)).toBe(1);
});

test("les références partent dans l’ordre du prompt, éléments posés seulement", () => {
  const [place, turret, unused] = [
    crypto.randomUUID(),
    crypto.randomUUID(),
    crypto.randomUUID(),
  ];
  const level = newLevel("Labo", 3, 2);
  level.references = [place];
  level.elements = [
    { id: 1, name: "Cuve", kind: "object", reference: unused },
    { id: 2, name: "Tourelle auto", kind: "object", reference: turret },
  ];
  level.cells[4]!.element = 2;
  expect(renderReferences(level)).toEqual([
    { asset: place },
    { asset: turret, element: "Tourelle auto" },
  ]);
  const prompt = renderPrompt(level);
  expect(prompt).toContain("Image 3: reference for the whole place");
  expect(prompt).toContain('Image 4: reference for "Tourelle auto"');
  expect(prompt).not.toContain("Image 5");
  expect(prompt).toContain("Never copy their camera");
  expect(prompt).toContain("drawn from above, top and front face only");
});

test("une porte suit son mur et chaque type a ses consignes", () => {
  // Mur horizontal percé d’une porte, bassin dessous.
  const level = newLevel("Couloir", 3, 3);
  level.elements = [
    { id: 1, name: "Mur en béton", kind: "wall" },
    { id: 2, name: "Porte", kind: "door" },
    { id: 3, name: "eau", kind: "liquid" },
  ];
  for (const [index, element] of [
    [0, 1],
    [1, 2],
    [2, 1],
    [7, 3],
  ] as const)
    level.cells[index]!.element = element;
  expect(doorAxis(level, 1, 0)).toBe("horizontal");
  // Au bord gauche, entre deux murs empilés : battant vertical.
  level.cells[1]!.element = 0;
  level.cells[2]!.element = 0;
  level.cells[3]!.element = 2;
  level.cells[6]!.element = 1;
  expect(doorAxis(level, 0, 1)).toBe("vertical");
  // Sans mur autour : pas de sens.
  expect(doorAxis(level, 1, 1)).toBeUndefined();

  const prompt = renderPrompt(level);
  expect(prompt).toContain('- "Mur en béton": solid wall drawn as a cutaway');
  expect(prompt).toContain("door leaf runs top to bottom");
  expect(prompt).toContain("recessed pool filled with eau");
});

test("un clic sur une case haute la désigne, face avant comprise", () => {
  const level = newLevel("Quai", 3, 3);
  level.cells[1]!.height = 2;
  const layout = mapLayout(3, 3);
  const { cell, depth, rise } = layout;
  const raised = cellTop(level, layout, 1, 0);
  const center = (x: number, y: number) => {
    const { left, top } = cellTop(level, layout, x, y);
    return cellUnder(level, layout, left + cell / 2, top + depth / 2);
  };
  expect(center(1, 0)).toEqual({ x: 1, y: 0 });
  expect(center(1, 1)).toEqual({ x: 1, y: 1 });
  // La face avant du bloc, au-dessus de la case de devant.
  expect(
    cellUnder(level, layout, raised.left + 1, raised.top + depth + rise),
  ).toEqual({ x: 1, y: 0 });
  expect(cellUnder(level, layout, raised.left - cell, raised.top)).toBe(
    undefined,
  );
});

test("le tracé suit chaque pas du moteur et rejoint le cadre de la destination en hauteur", () => {
  const level = newLevel("Quai", 4, 3);
  const layout = {
    width: 400,
    height: 300,
    left: 0,
    top: 60,
    cell: 100,
    depth: 80,
    rise: 60,
  };
  level.cells[6]!.height = 1;
  const from = { x: 0, y: 1 };
  expect(movementTrail(level, layout, from, [])).toBe("");
  // Un pas droit, une montée, puis un virage vers la dernière case.
  expect(
    movementTrail(level, layout, from, [
      [1, 1],
      [2, 1],
      [2, 2],
    ]),
  ).toBe("50,180 150,180 250,120 250,224");
  // Une diagonale autorisée rejoint directement le coin du sélecteur.
  expect(movementTrail(level, layout, from, [[1, 2]])).toBe("50,180 105,224");
});

test("la description d’un élément du créateur de cartes rejoint le prompt", () => {
  const level: PaintedLevel = newLevel("Bar", 2, 1);
  level.elements = [
    {
      id: 1,
      name: "Comptoir",
      kind: "object",
      color: "#ff00aa",
      description: "zinc, néon rouge",
    },
  ];
  level.cells[0]!.element = 1;
  const prompt = renderPrompt(level);
  expect(prompt).toContain('- "Comptoir" (zinc, néon rouge): object');
  // La couleur reste celle de l’éditeur, jamais du rendu.
  expect(prompt).not.toContain("#ff00aa");
});

test("la gomme retire élément, hauteur puis blocage, un par passage", () => {
  const cell = { height: 2, walkable: false, element: 3 };
  const steps = [];
  while (eraseCell(cell)) steps.push({ ...cell });
  expect(steps).toEqual([
    { height: 2, walkable: false, element: 0 },
    { height: 0, walkable: false, element: 0 },
    { height: 0, walkable: true, element: 0 },
  ]);
});

test("une planche de sprite perd son magenta et donne une vue par quart", () => {
  // 4 × 4 pixels magenta ; un pixel gris dans les quarts haut-droite et bas-gauche.
  const data = new Uint8ClampedArray(4 * 4 * 4);
  for (let i = 0; i < data.length; i += 4) data.set([255, 0, 255, 255], i);
  data.set([90, 90, 90, 255], (0 * 4 + 3) * 4);
  data.set([90, 90, 90, 255], (2 * 4 + 1) * 4);
  // Bruit presque transparent : effacé, hors des bornes.
  data.set([10, 10, 10, 3], (3 * 4 + 3) * 4);
  const views = keySprite(data, 4, 4);
  expect(views).toEqual([
    undefined,
    { x0: 3, y0: 0, x1: 4, y1: 1 },
    { x0: 1, y0: 2, x1: 2, y1: 3 },
    undefined,
  ]);
  expect(data[3]).toBe(0);
  expect(data[(3 * 4 + 3) * 4 + 3]).toBe(0);
  expect(data[(0 * 4 + 3) * 4 + 3]).toBe(255);
});

test("le prompt d’un sprite décrit ses quatre vues et son emprise tournée", () => {
  const level = newLevel("Bar", 6, 4) as PaintedLevel;
  const element = {
    id: 1,
    name: "Canapé",
    kind: "sprite" as const,
    size: { columns: 2, rows: 1 },
  };
  level.elements.push(element);
  const prompt = spritePrompt(level, element);
  expect(prompt).toContain('named "Canapé" in French');
  expect(prompt).toContain("footprint 2 squares wide, 1 deep");
  expect(prompt).toContain(
    "front facing the right of the image; footprint 1 wide, 2 deep",
  );
  expect(prompt).not.toContain("Image 1");
});

test("le rendu du décor laisse de côté les sprites posés", () => {
  const level = newLevel("Club", 6, 4) as PaintedLevel;
  level.elements.push({ id: 1, name: "Tables", kind: "sprite" });
  expect(renderPrompt(level)).not.toContain('"Tables"');
  level.pieces.push({ element: 1, x: 0, y: 0, facing: "down" });
  expect(renderPrompt(level)).toContain('Never draw "Tables"');
});
