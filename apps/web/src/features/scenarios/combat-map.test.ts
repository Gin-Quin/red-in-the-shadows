import { expect, test } from "bun:test";
import {
  cellTop,
  cellUnder,
  mapLayout,
  mapRegions,
  movementTrail,
  newLevel,
  renderPrompt,
  resizeLevel,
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
    { id: 1, name: "Grosse caisse" },
    { id: 2, name: "Cuve" },
  ];
  // Deux caisses de hauteur 1 qui se touchent, une isolée plus haute.
  for (const index of [0, 1])
    Object.assign(level.cells[index]!, { element: 1, height: 1 });
  Object.assign(level.cells[11]!, { element: 1, height: 2 });
  expect(mapRegions(level)).toEqual([
    { element: 1, height: 1, x0: 0, y0: 0, x1: 2, y1: 1, cells: 2 },
    { element: 1, height: 2, x0: 3, y0: 2, x1: 4, y1: 3, cells: 1 },
  ]);
  const prompt = renderPrompt(level);
  expect(prompt).toContain('"Grosse caisse", height 1');
  expect(prompt).not.toContain("Cuve");

  level.tokens = [
    { kind: "start", id: crypto.randomUUID(), x: 1, y: 1 },
    { kind: "start", id: crypto.randomUUID(), x: 3, y: 0 },
  ];
  resizeLevel(level, 2, 2);
  expect(level.cells).toHaveLength(4);
  expect(level.cells[1]).toMatchObject({ element: 1, height: 1 });
  expect(level.tokens.map(({ x }) => x)).toEqual([1]);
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
