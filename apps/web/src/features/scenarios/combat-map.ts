import {
  maxCellHeight,
  type ElementKind,
  type MapCell,
  type MapElement,
  type MapLevel,
} from "../../../../../packages/game/src/scenario";

/**
 * Élément du créateur de cartes, qui n’est pas enregistré : il choisit sa
 * couleur et se décrit au rendu. Un niveau de scénario en est un cas
 * particulier, sans ces deux champs.
 */
export interface PaintedElement extends MapElement {
  color?: string;
  description?: string;
}
export type PaintedLevel = Omit<MapLevel, "elements"> & {
  elements: PaintedElement[];
};

/** Couleur des éléments dans l’éditeur, par `MapElement.id` ; 0 : sol nu. */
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
const riseRatio = 0.45;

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

const kindOf = (level: MapLevel, element: number) =>
  element
    ? (level.elements.find(({ id }) => id === element)?.kind ?? "object")
    : undefined;

/** Gris de la face supérieure, par type ; sol nu sans type. */
const kindGrey: Record<ElementKind | "bare", string> = {
  bare: "#64686f",
  floor: "#787c83",
  object: "#8c9097",
  wall: "#34373c",
  door: "#64686f",
  liquid: "#4a4e54",
  // Un sprite ne se peint pas sur les cases : il se pose par-dessus.
  sprite: "#64686f",
};

/**
 * Sens d’une porte : son battant suit le mur qui l’entoure, à gauche et à
 * droite (« horizontal ») ou devant et derrière (« vertical »). Mur, porte,
 * case bloquée et bord de la carte comptent comme mur.
 */
export function doorAxis(
  level: MapLevel,
  x: number,
  y: number,
): "horizontal" | "vertical" | undefined {
  const solid = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= level.columns || y >= level.rows) return true;
    const cell = cellAt(level, x, y);
    const kind = kindOf(level, cell.element);
    return kind === "wall" || kind === "door" || !cell.walkable;
  };
  const across = solid(x - 1, y) && solid(x + 1, y);
  const along = solid(x, y - 1) && solid(x, y + 1);
  if (across && !along) return "horizontal";
  if (along && !across) return "vertical";
}

/**
 * Schéma envoyé au rendu : la géométrie seule, en gris, pour que le modèle
 * n’en reprenne aucune couleur. Le gris dit le type d’élément (mur sombre,
 * objet clair…) et s’éclaircit avec la hauteur ; face avant sombre si la case
 * de devant est plus basse ; trait noir entre deux zones. Une porte montre
 * son battant, un liquide le bord intérieur de son bassin. `colored` :
 * couleurs de l’éditeur, pour un aperçu sans rendu. Dessiné du fond vers
 * l’avant : l’avant recouvre.
 */
export function drawGuide(
  canvas: HTMLCanvasElement,
  level: PaintedLevel,
  layout = mapLayout(level.columns, level.rows),
  colored = false,
) {
  const { width, height, cell, depth, rise, left, top } = layout;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);
  const line = Math.max(2, Math.round(cell / 20));
  const inside = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < level.columns && y < level.rows;
  const differs = (a: MapCell, x: number, y: number) => {
    if (!inside(x, y)) return false;
    const b = cellAt(level, x, y);
    return a.element !== b.element || a.height !== b.height;
  };
  for (let y = 0; y < level.rows; y++)
    for (let x = 0; x < level.columns; x++) {
      const here = cellAt(level, x, y);
      const { height: h, element } = here;
      const kind = kindOf(level, element);
      const front = y + 1 < level.rows ? cellAt(level, x, y + 1).height : 0;
      const color = colored
        ? colorOf(level, element)
        : kindGrey[kind ?? "bare"];
      const px = left + x * cell;
      const py = top + y * depth - h * rise;
      context.fillStyle = shade(color, 1 + 0.18 * h);
      context.fillRect(px, py, cell, depth);
      if (kind === "door") {
        // Battant clair, dans l’axe du mur ; sans mur autour, un cadre.
        const axis = doorAxis(level, x, y);
        const leaf = Math.round(cell * 0.22);
        context.fillStyle = "#c4c8ce";
        if (axis !== "vertical")
          context.fillRect(px, py + (depth - leaf) / 2, cell, leaf);
        if (axis !== "horizontal")
          context.fillRect(px + (cell - leaf) / 2, py, leaf, depth);
      }
      if (
        kind === "liquid" &&
        !(inside(x, y - 1) && cellAt(level, x, y - 1).element === element)
      ) {
        // Bord intérieur du bassin, vu au fond du creux.
        context.fillStyle = "#1e2024";
        context.fillRect(px, py, cell, Math.round(depth * 0.3));
      }
      context.fillStyle = "#000";
      if (differs(here, x - 1, y)) context.fillRect(px, py, line, depth);
      if (differs(here, x + 1, y))
        context.fillRect(px + cell - line, py, line, depth);
      if (differs(here, x, y - 1)) context.fillRect(px, py, cell, line);
      if (differs(here, x, y + 1))
        context.fillRect(px, py + depth - line, cell, line);
      if (h <= front) continue;
      context.fillStyle = shade(color, 0.55);
      context.fillRect(px, py + depth, cell, (h - front) * rise);
    }
}

/** Couleur d’un élément dans l’éditeur : la sienne, sinon celle de son ID. */
const colorOf = (level: PaintedLevel, element: number) =>
  (element && level.elements.find(({ id }) => id === element)?.color) ||
  (elementColors[element] ?? elementColors[0]);

/** Nom d’un élément pour le rendu ; 0 : sol nu surélevé. */
const elementName = (level: MapLevel, element: number) =>
  element
    ? level.elements.find(({ id }) => id === element)?.name.trim() || "obstacle"
    : "raised bare floor";

/**
 * Copie annotée du schéma, deuxième image du rendu : le nom de chaque zone
 * d’élément, écrit sur l’une de ses cases, près de son centre.
 */
export function drawLabels(
  canvas: HTMLCanvasElement,
  level: MapLevel,
  layout = mapLayout(level.columns, level.rows),
) {
  drawGuide(canvas, level, layout);
  const context = canvas.getContext("2d")!;
  context.font = `700 ${Math.max(12, Math.round(layout.cell * 0.34))}px system-ui, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.lineJoin = "round";
  context.lineWidth = 4;
  context.strokeStyle = "#000";
  context.fillStyle = "#fff";
  for (const { element, label } of mapRegions(level)) {
    if (!element) continue;
    const { left, top } = cellTop(level, layout, label.x, label.y);
    const name = elementName(level, element);
    const [x, y] = [left + layout.cell / 2, top + layout.depth / 2];
    context.strokeText(name, x, y);
    context.fillText(name, x, y);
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
  /** Case de la zone la plus proche de son centre, où écrire son nom. */
  label: { x: number; y: number };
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
      label: { x: 0, y: 0 },
    };
    const members: { x: number; y: number }[] = [];
    const stack = [index];
    seen[index] = 1;
    while (stack.length) {
      const current = stack.pop()!;
      const x = current % level.columns;
      const y = (current - x) / level.columns;
      members.push({ x, y });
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
    const cx = members.reduce((sum, { x }) => sum + x, 0) / members.length;
    const cy = members.reduce((sum, { y }) => sum + y, 0) / members.length;
    const distance = ({ x, y }: { x: number; y: number }) =>
      (x - cx) ** 2 + (y - cy) ** 2;
    region.label = members.reduce((best, member) =>
      distance(member) < distance(best) ? member : best,
    );
    regions.push(region);
  });
  return regions;
}

const objectRecipe =
  "object or furniture standing on the floor, filling most of its footprint (a one-cell object still fills most of its 2 m cell), seen from the high camera: its top and only its front face, never its sides";
/** Consignes de rendu par type d’élément ; `name` : nom donné par le MJ. */
const kindRecipes: Record<ElementKind, (name: string) => string> = {
  object: () => objectRecipe,
  sprite: () => objectRecipe,
  wall: () =>
    "solid wall drawn as a cutaway: a continuous thick wall top (dark cap, hard straight edges) covering exactly its cells; walls join seamlessly into one structure; no floor texture and nothing standing on them",
  door: () =>
    "closed door set in the wall line: a narrow door leaf in its frame spanning the gap between the walls (the light bar on image 1), flush and aligned with the walls, seen from above; never a free-standing frame, never seen from the front",
  liquid: (name) =>
    `recessed pool filled with ${name}: flat liquid surface about 30 cm below the floor, with a rim along its edges and its far inner edge visible (the dark band on image 1); ripples and depth; not a wet floor, not puddles`,
  floor: () =>
    "flat floor covering or marking on the ground: no volume, nothing stands on it",
};

/** Au-delà, le prompt devient trop long pour aider le modèle. */
const maxRegions = 80;

/**
 * Images de référence envoyées au rendu après le schéma et sa copie annotée,
 * dans cet ordre : lieu, puis éléments posés sur la carte.
 */
export function renderReferences(
  level: MapLevel,
): { asset: string; element?: string }[] {
  const used = new Set(level.cells.map(({ element }) => element));
  return [
    ...level.references.map((asset) => ({ asset })),
    ...level.elements.flatMap(({ id, reference }) =>
      reference && used.has(id)
        ? [{ asset: reference, element: elementName(level, id) }]
        : [],
    ),
  ];
}

/**
 * Consignes envoyées avec le schéma, en anglais, la langue la mieux suivie
 * par le modèle d’images. Les noms d’éléments restent ceux du MJ.
 */
export function renderPrompt(
  level: PaintedLevel,
  layout = mapLayout(level.columns, level.rows),
): string {
  const { width, height, cell, depth, rise, left, top } = layout;
  const references = renderReferences(level);
  const regions = mapRegions(level);
  const used = new Set(regions.map(({ element }) => element));
  const elementLines = level.elements
    .filter(({ id }) => used.has(id))
    .map(({ id, kind, description }) => {
      const name = elementName(level, id);
      const details = description?.trim();
      return `- "${name}"${details ? ` (${details})` : ""}: ${kindRecipes[kind](name)}.`;
    });
  const regionLines = regions.slice(0, maxRegions).map((region) => {
    const x0 = left + region.x0 * cell;
    const x1 = left + region.x1 * cell;
    const y0 = top + region.y0 * depth - region.height * rise;
    const y1 = top + region.y1 * depth - region.height * rise;
    const area = (region.x1 - region.x0) * (region.y1 - region.y0);
    const axis =
      kindOf(level, region.element) === "door" &&
      doorAxis(level, region.label.x, region.label.y);
    return (
      `- "${elementName(level, region.element)}", height ${region.height}: top face x ${x0}-${x1}, y ${y0}-${y1}` +
      (axis === "horizontal"
        ? ", door leaf runs left to right (passage from top to bottom)"
        : axis === "vertical"
          ? ", door leaf runs top to bottom (passage from left to right)"
          : "") +
      (region.height
        ? `, front face down to y ${y1 + region.height * rise}`
        : "") +
      (region.cells < area ? ", irregular shape within these bounds" : "")
    );
  });
  const description = level.description.trim();
  // Sprites posés : générés à part, ils ne doivent pas apparaître ici.
  const placed = new Set(level.pieces.map(({ element }) => element));
  const sprites = level.elements
    .filter(({ id, kind }) => kind === "sprite" && placed.has(id))
    .map(({ name }) => `"${name.trim() || "prop"}"`);
  return [
    `Task: turn a grey blockout into a finished tactical RPG battle map, ${width}x${height} pixels, hand-painted and gritty, for a near-future world of cyberware, hacking and magic. Keep the blockout's exact projection and geometry.`,
    "\nInput images:",
    "- Image 1: grey blockout, the edit target. Geometry only: position, footprint and height of every block. Its greys, black outlines and flat shading are construction marks, not materials or colours: replace them entirely.",
    "- Image 2: the same blockout with white labels naming each block. Labels are instructions: never draw text, letters or labels.",
    ...references.map(({ element }, index) =>
      element
        ? `- Image ${index + 3}: reference for "${element}": copy what this object looks like (shape, parts, materials, colours), redrawn from the map's high camera, filling exactly its block.`
        : `- Image ${index + 3}: reference for the whole place: borrow its materials, palette, lighting, small decorations and mood.`,
    ),
    references.length > 0 &&
      "References are ordinary photos or paintings, usually seen at eye level and in perspective, nothing like the blockout's view. Take only their content: materials, textures, colours, lighting, the shape and parts of the listed objects. The furniture and objects they show are not on this map unless they are listed blocks (see 'What to draw'). Never copy their camera, horizon, vanishing points, framing or composition, and never paste, crop or collage them into the map. Rebuild everything you borrow from scratch in the projection below: an object seen from the front in a photo is drawn from above, top and front face only, at the size of its block, not at its size in the photo.",
    "\nProjection, identical to image 1 (most important):",
    "- Orthographic three-quarter view from high above the bottom edge of the image, looking towards the top. No perspective at all: parallel lines stay parallel, nothing converges to a vanishing point, a far cell is exactly as large as a near cell.",
    `- Each 2 m square cell is a ${cell}x${depth} px rectangle on screen, the same everywhere. Columns run left to right; rows run from the back (top of the image) to the front (bottom).`,
    `- Only top faces and front faces (facing the bottom of the image) are visible. Each 2 m of height lifts a top face ${rise} px up and shows a front face ${rise} px tall below it. Left, right and back sides are never visible: every vertical edge is perfectly vertical and every horizontal edge perfectly horizontal.`,
    "- Furniture, machines and props follow the same rule: drawn from that same high camera, top and front face only, never from eye level, never turned at an angle.",
    "- No horizon, sky, ceiling, back wall seen from inside, or floor receding into the distance.",
    description && `\nPlace and mood: ${description}`,
    elementLines.length > 0 && "\nElements, how to draw each one:",
    ...elementLines,
    regionLines.length > 0 &&
      "\nBlocks, named on image 2, in image pixels (exact projected silhouettes, do not move or resize them):",
    ...regionLines,
    "\nWhat to draw, and nothing more (as important as the projection):",
    "- Draw only the floor of the place and the listed blocks, each exactly on its block. This is the minimum: when in doubt, leave it out.",
    "- Every unlisted cell is open floor where characters walk and fight. Nothing that would block, slow down or hide a character may stand on it: no furniture, seats, armchairs, tables, counters, shelves, crates, machines, instruments, vehicles, columns, partitions, steps or debris.",
    "- Allowed on unlisted cells, only as small decorations that never hamper movement: lamps and wall lights, small potted plants against an edge, bottles and glasses on a listed counter, rugs and carpets, cables, flat signs and markings, cracks, stains, reflections. Keep them small and sparse.",
    sprites.length > 0 &&
      `- Never draw ${sprites.join(", ")} (French names), nor anything resembling them, anywhere on the map, even if the references show them: they are separate movable pieces placed on top of the map later. Their spots stay clear floor.`,
    "\nKeep exactly: image size, framing, ground outline, and every block's position, footprint, height and silhouette. Outside the map: flat near-black void, no walls, no scenery.",
    "Lighting, ambient occlusion and cast shadows reveal the volumes. Keep walkable surfaces readable.",
    "Avoid: perspective, grid lines, text, labels, characters, creatures, vehicles, UI, logos, watermark, any obstacle that is not a listed block, cropping or reframing, grey untextured surfaces.",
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
    references: [],
    columns,
    rows,
    elements: [],
    cells: Array.from({ length: columns * rows }, () => ({
      height: 0,
      walkable: true,
      element: 0,
    })),
    tokens: [],
    doors: [],
    props: [],
    pieces: [],
  };
}

/**
 * Gomme du schéma : retire la couche la plus haute d’une case, élément (mur,
 * porte ou autre), puis hauteur, puis blocage. Répétée, elle laisse une case
 * vide et praticable ; `false` si la case l’était déjà.
 */
export function eraseCell(cell: MapCell) {
  if (cell.element) cell.element = 0;
  else if (cell.height) cell.height = 0;
  else if (!cell.walkable) cell.walkable = true;
  else return false;
  return true;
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
  level.doors = level.doors.filter(({ x, y }) => x < columns && y < rows);
}

/**
 * Images de référence d’un sprite généré, dans l’ordre du prompt : lieu, puis
 * l’objet lui-même.
 */
export function spriteReferences(level: MapLevel, element: MapElement) {
  return [
    ...level.references,
    ...(element.reference ? [element.reference] : []),
  ];
}

/**
 * Consignes d’un sprite : un seul objet, en quatre vues sur une planche de
 * 2 × 2, dans l’ordre de `facings`, sur un magenta uni que `keySprite` rend
 * transparent. Style et caméra des sprites de décor (docs/art/README.md).
 */
export function spritePrompt(
  level: PaintedLevel,
  element: PaintedElement,
): string {
  const name = element.name.trim() || "prop";
  const details = element.description?.trim();
  const { columns, rows } = element.size ?? { columns: 1, rows: 1 };
  const places = level.references.length;
  const description = level.description.trim();
  return [
    `Sprite sheet of one single prop for a tactical RPG battle map, shown in four orientations. Gritty hand-painted near-future city of cyberware, hacking and magic: worn and weathered materials, small red and cyan neon accents only on real light sources.`,
    `\nWhat to draw (most important): exactly one object, named "${name}" in French by the game master${details ? ` (${details})` : ""}. First work out which object this French name designates, choosing the meaning that fits the place. The name alone decides what the object is, never the images. Draw that object and nothing else: no other furniture, decor, objects or scenery, even those the images show.`,
    description && `Place where it stands: ${description}`,
    places > 0 &&
      `Images 1${places > 1 ? ` and 2` : ""}: the place, for style only (materials, palette, lighting). They do not show "${name}": never draw anything they show.`,
    element.reference &&
      `Image ${places + 1}: "${name}" itself: copy what it looks like (shape, parts, materials, colours), redrawn from the camera below. Never copy the photo's camera, framing or background.`,
    "\nCamera, most important: orthographic three-quarter view from high above the bottom edge of the image, looking towards the top. Only the top face and the face pointing to the bottom of the image are visible; every vertical edge is perfectly vertical, every horizontal edge perfectly horizontal; no perspective, no vanishing point, never seen from eye level, never turned at an angle.",
    `\nLayout: an invisible grid of 2 columns × 2 rows of equal square cells, the same object once in each cell, centered, at the same scale everywhere, with a wide empty margin; nothing touches or crosses a cell border. The ground is divided into 2 m squares; the object stands on ${columns} × ${rows} of them.`,
    `- Top-left cell: its front faces the viewer (the bottom of the image); footprint ${columns} squares wide, ${rows} deep.`,
    `- Top-right cell: the same object turned a quarter turn, its front facing the right of the image; footprint ${rows} wide, ${columns} deep; the visible face is its side.`,
    `- Bottom-left cell: turned half a turn, its front facing away towards the top of the image; footprint ${columns} wide, ${rows} deep; the visible face is its back.`,
    `- Bottom-right cell: turned three quarters, its front facing the left of the image; footprint ${rows} wide, ${columns} deep; the visible face is its other side.`,
    "\nBackground: one perfectly flat, uniform pure magenta (#FF00FF) everywhere around the object, no gradient, no floor, no ground texture, no cast shadow, no glow spilling onto it. Never use magenta or pink inside the object.",
    "Each view is complete and uncropped. No text, letters, numbers, logos, labels, grid lines, frames, characters or creatures.",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Bornes d’une vue détourée, en pixels de la planche ; `x1`/`y1` exclus. */
export interface SpriteView {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/**
 * Détoure une planche de sprite (RGBA, modifiée sur place) : le magenta
 * devient transparent, comme `-fuzz 30% -transparent #FF00FF` des planches de
 * décor ; un liseré rose est ramené au neutre. L’API rend parfois déjà un
 * fond transparent, semé de pixels presque invisibles : ils sont effacés.
 * Renvoie les bornes de la partie à demi opaque de l’objet dans chaque quart, dans l’ordre de `facings` ; `undefined` si un quart est
 * vide.
 * ponytail: seuils fixes ; les régler si les bords gardent du rose.
 */
export function keySprite(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): (SpriteView | undefined)[] {
  const halfW = Math.floor(width / 2);
  const halfH = Math.floor(height / 2);
  const views = Array.from({ length: 4 }, () => ({
    x0: Infinity,
    y0: Infinity,
    x1: -Infinity,
    y1: -Infinity,
  }));
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const [r, g, b] = [data[i]!, data[i + 1]!, data[i + 2]!];
      const distance = Math.hypot(255 - r, g, 255 - b);
      if (distance < 132) {
        data[i + 3] = 0;
        continue;
      }
      if (distance < 200) {
        // Liseré : à demi transparent, sans sa teinte magenta.
        const spill = Math.min(r, b) - g;
        if (spill > 0) {
          data[i] = r - spill;
          data[i + 2] = b - spill;
        }
        data[i + 3] = Math.round((data[i + 3]! * (distance - 132)) / 68);
      }
      // Bruit quasi transparent du modèle : effacé, il élargirait la vue.
      if (data[i + 3]! < 16) data[i + 3] = 0;
      if (data[i + 3]! < 128) continue;
      // Quarts dans l’ordre de `facings` : haut-gauche, haut-droite, bas-gauche, bas-droite.
      const view = views[(y < halfH ? 0 : 2) + (x < halfW ? 0 : 1)]!;
      view.x0 = Math.min(view.x0, x);
      view.y0 = Math.min(view.y0, y);
      view.x1 = Math.max(view.x1, x + 1);
      view.y1 = Math.max(view.y1, y + 1);
    }
  return views.map((view) => (view.x1 > view.x0 ? view : undefined));
}
