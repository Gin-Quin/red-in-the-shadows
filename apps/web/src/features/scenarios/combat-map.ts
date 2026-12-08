import {
  maxCellHeight,
  type MapCell,
  type MapLevel,
} from "../../../../../packages/game/src/scenario";

/**
 * Couleur des cases dans le schéma, par `MapElement.id` ; 0 : sol nu. Le
 * prompt de rendu dit ce que chaque couleur représente.
 */
export const elementColors = [
  "#4a505a",
  "#d9822b",
  "#3a6fd0",
  "#d8c23a",
  "#2fa3a3",
  "#9a5cc8",
  "#c8463f",
  "#5fae3a",
  "#b0b0b0",
  "#8a6d4a",
  "#e08cc0",
  "#e8dcc0",
  "#1f7a5a",
] as const;
const background = "#111317";

/** Bord long du schéma, en pixels ; le rendu garde exactement sa taille. */
const longEdge = 1536;
/** Profondeur d’une case et hauteur d’un niveau (2 m), en largeurs de case. */
const depthRatio = 0.75;
const riseRatio = 0.6;

/**
 * Place du schéma et de son rendu, en pixels de l’image : case `x, y` à la
 * hauteur `h` = rectangle de `cell × depth` en
 * `(left + x·cell, top + y·depth − h·rise)`.
 */
export interface MapLayout {
  width: number;
  height: number;
  cell: number;
  depth: number;
  rise: number;
  left: number;
  top: number;
}

const multipleOf16 = (value: number) => Math.round(value / 16) * 16;

/**
 * Vue de trois quarts, orthogonale et sans perspective, reprise de l’essai
 * `output/cartes/essai-grille`. Les dimensions sont des multiples de 16, de
 * rapport 1:3 à 3:1, comme l’exige l’API d’images. La hauteur maximale est
 * toujours réservée : changer une hauteur ne déplace rien.
 * ponytail: bord long fixe ; un 40 × 40 a donc des cases de 36 px. Agrandir
 * `longEdge` (jusqu’à 2560) si les grandes cartes manquent de détail.
 */
export function mapLayout(columns: number, rows: number): MapLayout {
  // Une demi-case de marge de chaque côté.
  const unitsWide = columns + 1;
  const unitsHigh = rows * depthRatio + maxCellHeight * riseRatio + 1;
  const [width, height] =
    unitsWide >= unitsHigh
      ? [
          longEdge,
          multipleOf16(
            Math.max(longEdge / 3, (longEdge * unitsHigh) / unitsWide),
          ),
        ]
      : [
          multipleOf16(
            Math.max(longEdge / 3, (longEdge * unitsWide) / unitsHigh),
          ),
          longEdge,
        ];
  const cell = Math.floor(Math.min(width / unitsWide, height / unitsHigh));
  const depth = Math.round(cell * depthRatio);
  const rise = Math.round(cell * riseRatio);
  const ground = rows * depth + maxCellHeight * rise;
  return {
    width,
    height,
    cell,
    depth,
    rise,
    left: Math.round((width - columns * cell) / 2),
    top: Math.round((height - ground) / 2) + maxCellHeight * rise,
  };
}

const cellAt = (level: MapLevel, x: number, y: number) =>
  level.cells[y * level.columns + x]!;

function shade(hex: string, factor: number) {
  const value = parseInt(hex.slice(1), 16);
  const channels = [value >> 16, (value >> 8) & 255, value & 255].map(
    (channel) => Math.min(255, Math.round(channel * factor)),
  );
  return `rgb(${channels.join(" ")})`;
}

/**
 * Schéma envoyé au rendu : chaque case est un bloc de la couleur de son
 * élément, face supérieure éclairée, face avant sombre si la case de devant
 * est plus basse. Dessiné du fond vers l’avant : l’avant recouvre.
 */
export function drawGuide(
  canvas: HTMLCanvasElement,
  level: MapLevel,
  layout = mapLayout(level.columns, level.rows),
) {
  const { width, height, cell, depth, rise, left, top } = layout;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);
  for (let y = 0; y < level.rows; y++)
    for (let x = 0; x < level.columns; x++) {
      const { height: h, element } = cellAt(level, x, y);
      const front = y + 1 < level.rows ? cellAt(level, x, y + 1).height : 0;
      const color = elementColors[element] ?? elementColors[0];
      const px = left + x * cell;
      const py = top + y * depth - h * rise;
      context.fillStyle = shade(color, 1 + 0.12 * h);
      context.fillRect(px, py, cell, depth);
      if (h <= front) continue;
      context.fillStyle = shade(color, 0.6);
      context.fillRect(px, py + depth, cell, (h - front) * rise);
    }
}

/** Grille du plateau en chemins SVG : cases praticables, cases bloquées. */
export function gridPaths(
  level: MapLevel,
  { cell, depth, rise, left, top } = mapLayout(level.columns, level.rows),
) {
  let walkable = "";
  let blocked = "";
  for (let y = 0; y < level.rows; y++)
    for (let x = 0; x < level.columns; x++) {
      const { height, walkable: open } = cellAt(level, x, y);
      const square = `M${left + x * cell} ${top + y * depth - height * rise}h${cell}v${depth}h${-cell}z`;
      if (open) walkable += square;
      else blocked += square;
    }
  return { walkable, blocked };
}

/** Coin haut-gauche de la face supérieure d’une case, en pixels de l’image. */
export function cellTop(
  level: MapLevel,
  { cell, depth, rise, left, top }: MapLayout,
  x: number,
  y: number,
) {
  return {
    left: left + x * cell,
    top: top + y * depth - cellAt(level, x, y).height * rise,
  };
}

/**
 * Case surélevée, en chemin SVG : face avant sous sa face supérieure, puis
 * emprise au sol. Rend lisible une case qui semble chevaucher deux rangées.
 */
export function cellLift(
  level: MapLevel,
  layout: MapLayout,
  x: number,
  y: number,
) {
  const lift = cellAt(level, x, y).height * layout.rise;
  if (!lift) return "";
  const { left, top } = cellTop(level, layout, x, y);
  const { cell, depth } = layout;
  return (
    `M${left} ${top + depth}v${lift}h${cell}v${-lift}` +
    `M${left} ${top + lift}h${cell}v${depth}h${-cell}z`
  );
}

/** Centre des cases du chemin du moteur, jusqu’au bord du cadre de destination. */
export function movementTrail(
  level: MapLevel,
  layout: MapLayout,
  from: { x: number; y: number },
  steps: [number, number][],
): string {
  if (!steps.length) return "";
  const center = (x: number, y: number): [number, number] => {
    const { left, top } = cellTop(level, layout, x, y);
    return [left + layout.cell / 2, top + layout.depth / 2];
  };
  const points = [
    center(from.x, from.y),
    ...steps.map(([x, y]) => center(x, y)),
  ];
  const end = points.at(-1)!;
  const before = points.at(-2)!;
  const dx = end[0] - before[0];
  const dy = end[1] - before[1];
  // Le cadre occupe 90 % de la face supérieure, même sur une case surélevée.
  const inset = Math.min(
    1,
    (0.45 * layout.cell) / Math.abs(dx),
    (0.45 * layout.depth) / Math.abs(dy),
  );
  end[0] -= dx * inset;
  end[1] -= dy * inset;
  return points.map((point) => point.join(",")).join(" ");
}

/**
 * Case visible en un point de l’image : sa face supérieure ou sa face avant.
 * Les rangées de devant, dessinées après, recouvrent celles du fond.
 */
export function cellUnder(
  level: MapLevel,
  layout: MapLayout,
  px: number,
  py: number,
): { x: number; y: number } | undefined {
  const x = Math.floor((px - layout.left) / layout.cell);
  if (x < 0 || x >= level.columns) return;
  for (let y = level.rows - 1; y >= 0; y--) {
    const { height } = cellAt(level, x, y);
    const front = y + 1 < level.rows ? cellAt(level, x, y + 1).height : 0;
    const face = cellTop(level, layout, x, y).top;
    const bottom =
      face + layout.depth + Math.max(0, height - front) * layout.rise;
    if (py >= face && py < bottom) return { x, y };
  }
}

/** Faces supérieures de ces cases (indices ligne par ligne), en chemin SVG. */
export function cellsPath(
  level: MapLevel,
  layout: MapLayout,
  cells: Iterable<number>,
) {
  let path = "";
  for (const index of cells) {
    const x = index % level.columns;
    const { left, top } = cellTop(
      level,
      layout,
      x,
      (index - x) / level.columns,
    );
    path += `M${left} ${top}h${layout.cell}v${layout.depth}h${-layout.cell}z`;
  }
  return path;
}

interface Region {
  element: number;
  height: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  cells: number;
}

/**
 * Zones d’un même élément à une même hauteur, cases voisines par un côté,
 * sauf le sol nu au niveau 0. Bornes en cases, `x1`/`y1` exclus.
 */
export function mapRegions(level: MapLevel): Region[] {
  const seen = new Uint8Array(level.cells.length);
  const regions: Region[] = [];
  const same = (a: MapCell, b: MapCell) =>
    a.element === b.element && a.height === b.height;
  level.cells.forEach((start, index) => {
    if (seen[index] || (!start.element && !start.height)) return;
    const region = {
      element: start.element,
      height: start.height,
      x0: Infinity,
      y0: Infinity,
      x1: 0,
      y1: 0,
      cells: 0,
    };
    const stack = [index];
    seen[index] = 1;
    while (stack.length) {
      const current = stack.pop()!;
      const x = current % level.columns;
      const y = (current - x) / level.columns;
      region.cells++;
      region.x0 = Math.min(region.x0, x);
      region.y0 = Math.min(region.y0, y);
      region.x1 = Math.max(region.x1, x + 1);
      region.y1 = Math.max(region.y1, y + 1);
      for (const [nx, ny] of [
        [x - 1, y],
        [x + 1, y],
        [x, y - 1],
        [x, y + 1],
      ] as const) {
        if (nx < 0 || ny < 0 || nx >= level.columns || ny >= level.rows)
          continue;
        const next = ny * level.columns + nx;
        if (seen[next] || !same(level.cells[next]!, start)) continue;
        seen[next] = 1;
        stack.push(next);
      }
    }
    regions.push(region);
  });
  return regions;
}

/** Au-delà, le prompt devient trop long pour aider le modèle. */
const maxRegions = 80;

/**
 * Consignes envoyées avec le schéma, en anglais, la langue la mieux suivie
 * par le modèle d’images. Les noms d’éléments restent ceux du MJ.
 */
export function renderPrompt(
  level: MapLevel,
  layout = mapLayout(level.columns, level.rows),
): string {
  const { width, height, cell, depth, rise, left, top } = layout;
  const used = new Set(level.cells.map(({ element }) => element));
  const nameOf = (element: number) =>
    element
      ? `"${level.elements.find(({ id }) => id === element)?.name.trim() || "obstacle"}"`
      : "bare ground";
  const legend = [...used]
    .sort((a, b) => a - b)
    .map(
      (element) =>
        `- ${elementColors[element]}: ${element ? nameOf(element) : "bare ground or floor matching the place"}`,
    );
  const regions = mapRegions(level);
  const regionLines = regions.slice(0, maxRegions).map((region) => {
    const x0 = left + region.x0 * cell;
    const x1 = left + region.x1 * cell;
    const y0 = top + region.y0 * depth - region.height * rise;
    const y1 = top + region.y1 * depth - region.height * rise;
    const area = (region.x1 - region.x0) * (region.y1 - region.y0);
    return (
      `- ${nameOf(region.element)}, height ${region.height}: top face x ${x0}-${x1}, y ${y0}-${y1}` +
      (region.height
        ? `, front face down to y ${y1 + region.height * rise}`
        : "") +
      (region.cells < area ? ", irregular shape within these bounds" : "")
    );
  });
  return [
    `Use case: sketch-to-render. Asset: finished tactical RPG battle map, ${width}x${height} pixels.`,
    "Input image: a flat colour-coded blockout of the map. It is the edit target and the absolute authority for camera, framing and geometry. Treat it as a locked architectural blockout to texture, not a composition to reinterpret.",
    "Primary request: repaint the blockout as a richly detailed, gritty, hand-painted battle map for a near-future world of cyberware, hacking and magic.",
    level.description.trim() && `Place and mood: ${level.description.trim()}`,
    `Projection: orthographic three-quarter top-down view, no perspective convergence, all edges axis-aligned. Each square cell (2 m) is ${cell} px wide and ${depth} px deep. Each height level (2 m) raises a block's lit top face by ${rise} px and shows a darker vertical front face below it.`,
    "Colour legend: each flat colour stands for what must be painted there.",
    ...legend,
    regionLines.length > 0 &&
      "Blocks in image pixels (exact projected silhouettes, do not move or resize them):",
    ...regionLines,
    "Keep exactly: image size, camera, framing, ground outline, and every block's position, footprint, height and silhouette. Outside the map, keep a near-black background with at most faint shadows.",
    "Allowed: small flat ground details (cracks, stains, cables, markings, reflections), lighting, ambient occlusion and cast shadows that reveal the volumes. Keep walkable surfaces readable.",
    "Avoid: grid lines, characters, creatures, vehicles, UI, readable text, logos, watermark, new obstacles, camera changes, cropping or reframing.",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Niveau vide : sol nu praticable, au niveau 0. */
export function newLevel(name: string, columns = 12, rows = 9): MapLevel {
  return {
    id: crypto.randomUUID(),
    name,
    description: "",
    columns,
    rows,
    elements: [],
    cells: Array.from({ length: columns * rows }, () => ({
      height: 0,
      walkable: true,
      element: 0,
    })),
    tokens: [],
  };
}

/** Redimensionne en gardant les cases restées dans la grille. */
export function resizeLevel(level: MapLevel, columns: number, rows: number) {
  const fresh = newLevel("", columns, rows).cells;
  for (let y = 0; y < Math.min(rows, level.rows); y++)
    for (let x = 0; x < Math.min(columns, level.columns); x++)
      fresh[y * columns + x] = cellAt(level, x, y);
  level.columns = columns;
  level.rows = rows;
  level.cells = fresh;
  level.tokens = level.tokens.filter(({ x, y }) => x < columns && y < rows);
}
