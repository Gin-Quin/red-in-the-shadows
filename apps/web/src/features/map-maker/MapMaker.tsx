import { $, For, If, store, untrack, useEffect, useMemo } from "@gin-quin/voby";
import {
  type ElementKind,
  facings,
  type MapCell,
  type MapDoor,
  type MapPiece,
  type MapSprite,
  maxCellHeight,
  maxLevelReferences,
  maxMapElements,
  maxMapSize,
  maxSpriteSize,
  pieceSize,
} from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { LineIcon, type LineIconName } from "../../components/LineIcon";
import { Select } from "../../components/Select";
import { Stepper } from "../../components/Stepper";
import {
  doorAxis,
  drawGuide,
  drawLabels,
  elementColors,
  eraseCell,
  gridPaths,
  keySprite,
  mapLayout,
  type MapLayout,
  newLevel,
  type PaintedElement,
  type PaintedLevel,
  renderPrompt,
  renderReferences,
  resizeLevel,
  spritePrompt,
  spriteReferences,
  type SpriteView,
} from "../scenarios/combat-map";
import {
  doorOf,
  doorSprite,
  spriteUrl,
  type DecorItem,
  type DecorSheet,
} from "./decor";
import "./map-maker.css";

/**
 * Créateur de cartes d’un niveau de combat, en deux couches. Le schéma
 * (combat-map.ts) : cases, hauteurs et éléments fixes (sol, murs, comptoir,
 * scène…), repeints d’un seul tenant par l’API d’images. Par-dessus, les
 * sprites : éléments « sprite » générés en même temps que le rendu, en quatre
 * orientations, puis objets et portes de la bibliothèque de décor. L’hôte
 * range images, références et rendus dans les médias du scénario.
 */

/** Ce que fournit la scène de combat. */
export interface MapHost {
  /** URL d’une image du niveau : référence ou rendu. */
  imageUrl: (image: string) => string;
  /** Choisit une image de référence, rangée telle quelle dans le niveau. */
  pickReference: (label: string, choose: (image: string) => void) => void;
  /**
   * Repeint le schéma, ou génère la planche d’un sprite sans `schema` ;
   * renvoie l’image produite.
   */
  render: (request: RenderRequest) => Promise<string>;
  /** Après chaque modification du niveau. */
  changed: () => void;
}
export interface RenderRequest {
  name: string;
  /** Schéma et sa copie annotée, de même taille. */
  schema?: { image: Blob; labels: Blob };
  prompt: string;
  /** Images de référence, dans l’ordre du prompt. */
  references: string[];
}
/** Placement initial d’un niveau de scénario : départs et créatures. */
export interface Placement {
  /** Départs des niveaux précédents : numérote ceux de ce niveau. */
  firstStart: () => number;
  creatures: () => { value: string; label: string; revision: number }[];
}

type Category = "map" | "door" | "prop" | "placement";
interface Sprite {
  sheet: string;
  item: DecorItem;
}
type Brush =
  | { kind: "cell"; cell: Partial<MapCell> }
  | { kind: "door" | "prop"; sprite: Sprite }
  | { kind: "toggle" }
  | { kind: "piece"; element: number }
  | { kind: "rotate" }
  | { kind: "start" }
  | { kind: "creature"; creature: string };

const categories: { value: Category; label: string; icon: LineIconName }[] = [
  { value: "map", label: "Carte", icon: "layers" },
  { value: "door", label: "Portes", icon: "door" },
  { value: "prop", label: "Objets", icon: "dice" },
];
const placementTab = {
  value: "placement",
  label: "Placement",
  icon: "user",
} as const;

/** Types d’élément : peints par le rendu, ou sprite posé par-dessus. */
const kindOptions: { value: ElementKind; label: string }[] = [
  { value: "object", label: "Fixe" },
  { value: "wall", label: "Mur" },
  { value: "liquid", label: "Liquide" },
  { value: "floor", label: "Sol" },
  { value: "sprite", label: "Sprite" },
];
/** Emprises proposées pour un sprite, vu de face. */
const sizeOptions = Array.from({ length: maxSpriteSize ** 2 }, (_, i) => {
  const columns = (i % maxSpriteSize) + 1;
  const rows = Math.floor(i / maxSpriteSize) + 1;
  return { value: `${columns}x${rows}`, label: `${columns} × ${rows}` };
});
/** Flèche de l’orientation d’un sprite pas encore généré. */
const arrows = { down: "↓", right: "→", up: "↑", left: "←" } as const;
/** Couleurs proposées pour un élément, celles du schéma par défaut. */
const swatches = elementColors.slice(1, 9);
const colorOf = (element: PaintedElement) =>
  element.color ?? elementColors[element.id] ?? elementColors[0];

const images = new Map<string, HTMLImageElement>();
/** Planches de sprites détourées, par URL : leurs pixels et leurs quatre vues. */
const cutSheets = new Map<
  string,
  { sheet: HTMLCanvasElement; views: (SpriteView | undefined)[] }
>();

/** Bibliothèque de sprites, chargée une fois. */
const sheets = $<DecorSheet[] | null>();
let sheetsRequested = false;
function loadSheets() {
  if (sheetsRequested) return;
  sheetsRequested = true;
  fetch("/api/decor")
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<DecorSheet[]>;
    })
    .then(sheets, () => sheets(null));
}
const itemOf = (sheet: string, item: string) =>
  sheets()
    ?.find(({ id }) => id === sheet)
    ?.items.find(({ id }) => id === item);
/** Emprise d’un objet posé ; 1 × 1 tant que sa planche est inconnue. */
const sizeOf = (prop: MapSprite) =>
  itemOf(prop.sheet, prop.item)?.size ?? [1, 1];

/** Rendus en cours ou en échec, par niveau : survivent au changement de niveau. */
const renders = store<Record<string, { error?: string }>>({});

export function MapMaker({
  level,
  host,
  placement,
}: {
  /** Niveau édité, dans un store. */
  level: PaintedLevel;
  host: MapHost;
  placement?: Placement;
}) {
  loadSheets();

  const category = $<Category>("map");
  const propSheet = $("common");
  const brush = $<Brush>({ kind: "cell", cell: { walkable: false } });
  const showGrid = $(true);

  // Le schéma : un niveau de combat. Ses cases, portes, objets et jetons
  // changent hors du store, trop nombreux pour être observés ; chaque
  // changement redessine la carte.
  const raw = store.unwrap(level);
  const size = $({ columns: raw.columns, rows: raw.rows });
  let canvas: HTMLCanvasElement | undefined;
  let hover: { x: number; y: number } | undefined;
  const changed = () => {
    host.changed();
    tokens(tokenCount());
    draw();
  };

  // Rendu : image de la taille exacte du schéma ; montrée à la place du
  // schéma, sauf pendant qu’on peint les cases.
  const render = () => level.render;
  const renderUrl = () => level.render && host.imageUrl(level.render);
  const showRender = $(true);
  const status = () => renders[raw.id];
  const rendering = () => !!status() && !status()!.error;
  const guide = document.createElement("canvas");
  useEffect(() => {
    // Sprites ou créatures arrivés : la carte se redessine.
    sheets();
    placement?.creatures();
    untrack(draw);
  });

  /** Sprites proposés pour la catégorie affichée. */
  const palette = useMemo((): Sprite[] => {
    const all = sheets() ?? [];
    const of = (test: (sheet: DecorSheet) => boolean) =>
      all
        .filter(test)
        .flatMap((sheet) =>
          sheet.items.map((item) => ({ sheet: sheet.id, item })),
        );
    switch (category()) {
      case "door":
        // Une tuile par porte : sa vue de face fermée.
        return of((sheet) => sheet.id.startsWith("doors-")).filter(({ item }) =>
          item.id.endsWith("-front-closed"),
        );
      case "prop":
        return of((sheet) => sheet.id === propSheet());
      default:
        return [];
    }
  });
  const propSheets = useMemo(() =>
    (sheets() ?? [])
      .filter((sheet) => sheet.kind === "prop")
      .map(({ id, name }) => ({ value: id, label: name })),
  );

  const image = (url: string) => {
    let found = images.get(url);
    if (!found) {
      found = new Image();
      found.src = url;
      images.set(url, found);
    }
    // Un sprite encore en chargement redessine la carte à son arrivée.
    if (!found.complete) found.addEventListener("load", draw, { once: true });
    return found;
  };
  const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

  const index = (x: number, y: number) => y * raw.columns + x;
  const heightAt = (x: number, y: number) => raw.cells[index(x, y)]!.height;
  const doorAt = (x: number, y: number) =>
    raw.doors.find((door) => door.x === x && door.y === y);
  const doorHeight = (door: MapDoor) =>
    itemOf(door.sheet, `${door.item}-front-closed`)?.height ?? 2;
  const tokenAt = (x: number, y: number) =>
    raw.tokens.find((token) => token.x === x && token.y === y);
  const propAt = (x: number, y: number) =>
    raw.props.findLast((prop) => {
      const [w, h] = sizeOf(prop);
      return x >= prop.x && y >= prop.y && x < prop.x + w && y < prop.y + h;
    });
  const creatureName = (id: string) =>
    placement
      ?.creatures()
      .find(({ value }) => value === id)
      ?.label.replace(/ \(tier \d\)$/, "") ?? id;

  const elementOf = (id: number) =>
    raw.elements.find((element) => element.id === id);
  const footprint = (piece: MapPiece) =>
    pieceSize(elementOf(piece.element)?.size, piece.facing);
  const pieceAt = (x: number, y: number) =>
    raw.pieces.findLast((piece) => {
      const [w, h] = footprint(piece);
      return x >= piece.x && y >= piece.y && x < piece.x + w && y < piece.y + h;
    });
  /** Vue détourée d’un sprite généré, une fois sa planche chargée. */
  function spriteView(id: number, facing: MapPiece["facing"]) {
    const asset = elementOf(id)?.sprite;
    if (!asset) return;
    const url = host.imageUrl(asset);
    let cut = cutSheets.get(url);
    if (!cut) {
      const img = image(url);
      if (!ready(img)) return;
      const sheet = document.createElement("canvas");
      sheet.width = img.naturalWidth;
      sheet.height = img.naturalHeight;
      const context = sheet.getContext("2d")!;
      context.drawImage(img, 0, 0);
      const pixels = context.getImageData(0, 0, sheet.width, sheet.height);
      const views = keySprite(pixels.data, sheet.width, sheet.height);
      context.putImageData(pixels, 0, 0);
      cut = { sheet, views };
      cutSheets.set(url, cut);
    }
    const view = cut.views[facings.indexOf(facing)];
    return view && { sheet: cut.sheet, view };
  }
  /** Hauteur d’une vue de sprite posée sur `w` cases. */
  const viewHeight = (
    { x0, y0, x1, y1 }: SpriteView,
    w: number,
    cell: number,
  ) => ((y1 - y0) * w * cell) / (x1 - x0);

  /** Hauteur d’un sprite d’objet posé sur `w` cases, une fois chargé. */
  const propHeight = (img: HTMLImageElement, w: number, cell: number) =>
    (img.naturalHeight * w * cell) / img.naturalWidth;

  /**
   * Partie montrée de l’image : la grille seule, sans les marges du rendu,
   * agrandie vers le haut pour ce qui dépasse de la première rangée (blocs
   * surélevés, portes, objets hauts).
   * ponytail: la vue bouge quand un tel débord apparaît ; réserver la
   * hauteur maximale si ce saut gêne.
   */
  function viewOf(layout: MapLayout) {
    const { cell, depth, rise, left, top } = layout;
    let y = top;
    for (let row = 0; row < raw.rows; row++)
      for (let x = 0; x < raw.columns; x++)
        y = Math.min(y, top + row * depth - heightAt(x, row) * rise);
    for (const door of raw.doors)
      y = Math.min(
        y,
        top +
          door.y * depth -
          (heightAt(door.x, door.y) + doorHeight(door)) * rise,
      );
    for (const prop of raw.props) {
      const item = itemOf(prop.sheet, prop.item);
      if (!item) continue;
      const img = image(spriteUrl(prop.sheet, prop.item));
      if (!ready(img)) continue;
      const [w, h] = item.size;
      const bottom =
        top + (prop.y + h) * depth - heightAt(prop.x, prop.y + h - 1) * rise;
      y = Math.min(y, bottom - propHeight(img, w, cell));
    }
    for (const piece of raw.pieces) {
      const cut = spriteView(piece.element, piece.facing);
      if (!cut) continue;
      const [w, h] = footprint(piece);
      const bottom =
        top + (piece.y + h) * depth - heightAt(piece.x, piece.y + h - 1) * rise;
      y = Math.min(y, bottom - viewHeight(cut.view, w, cell));
    }
    y = Math.max(0, Math.floor(y));
    return {
      x: left,
      y,
      width: raw.columns * cell,
      height: top + raw.rows * depth - y,
    };
  }
  let view = { x: 0, y: 0, width: 0, height: 0 };

  function draw() {
    if (!canvas) return;
    const layout = mapLayout(raw.columns, raw.rows);
    const { width, height, cell, depth, rise, left, top } = layout;
    // Fond : le rendu, sinon le schéma aux couleurs des éléments.
    let base: CanvasImageSource = guide;
    const rendered = renderUrl() && image(renderUrl()!);
    if (showRender() && rendered && ready(rendered)) base = rendered;
    else drawGuide(guide, raw, layout, true);
    view = viewOf(layout);
    canvas.width = view.width;
    canvas.height = view.height;
    const context = canvas.getContext("2d")!;
    // On dessine aux coordonnées de l’image entière, décalées sur la vue.
    context.translate(-view.x, -view.y);
    context.drawImage(base, 0, 0, width, height);

    /** Ombre de contact, sous un sprite. */
    const shadow = (x: number, y: number, w: number, h: number) => {
      context.save();
      context.translate(x + w / 2, y + h * 0.55);
      context.scale(1, h / w);
      const gradient = context.createRadialGradient(0, 0, 0, 0, 0, w * 0.5);
      gradient.addColorStop(0, "rgb(0 0 0 / 0.55)");
      gradient.addColorStop(1, "rgb(0 0 0 / 0)");
      context.fillStyle = gradient;
      context.fillRect(-w / 2, -w / 2, w, w);
      context.restore();
    };

    // Du fond vers l’avant : ce qui est devant recouvre ce qui est derrière.
    for (let y = 0; y < raw.rows; y++) {
      // Les blocs surélevés de la rangée, repris du fond, cachent les
      // sprites placés derrière eux.
      for (let x = 0; x < raw.columns; x++) {
        const h = heightAt(x, y);
        if (!h) continue;
        const sx = left + x * cell;
        const sy = top + y * depth - h * rise;
        const sh = depth + h * rise;
        context.drawImage(base, sx, sy, cell, sh, sx, sy, cell, sh);
      }
      for (const door of raw.doors) {
        if (door.y !== y) continue;
        const { x } = door;
        const front = doorAxis(raw, x, y) !== "vertical";
        const img = image(
          spriteUrl(door.sheet, doorSprite(door.item, front, door.open)),
        );
        const bottom = top + (y + 1) * depth - heightAt(x, y) * rise;
        const tall = depth + doorHeight(door) * rise;
        if (ready(img))
          context.drawImage(img, left + x * cell, bottom - tall, cell, tall);
      }
      for (const prop of raw.props) {
        const item = itemOf(prop.sheet, prop.item);
        if (!item) continue;
        const [w, h] = item.size;
        if (prop.y + h - 1 !== y) continue;
        const img = image(spriteUrl(prop.sheet, prop.item));
        if (!ready(img)) continue;
        // Mis à l’échelle sur la largeur de son emprise, posé sur son bord
        // avant, à la hauteur de sa case.
        const lift = heightAt(prop.x, y) * rise;
        const x0 = left + prop.x * cell;
        const y0 = top + prop.y * depth - lift;
        shadow(x0, y0, w * cell, h * depth);
        const spriteWidth = w * cell;
        const spriteHeight = propHeight(img, w, cell);
        context.drawImage(
          img,
          x0,
          y0 + h * depth - spriteHeight,
          spriteWidth,
          spriteHeight,
        );
      }
      for (const piece of raw.pieces) {
        const [w, h] = footprint(piece);
        if (piece.y + h - 1 !== y) continue;
        const lift = heightAt(piece.x, y) * rise;
        const x0 = left + piece.x * cell;
        const y0 = top + piece.y * depth - lift;
        const cut = spriteView(piece.element, piece.facing);
        if (!cut) {
          // Pas encore généré : son emprise, à la couleur de l’élément, et
          // une flèche vers son devant.
          const element = elementOf(piece.element);
          context.globalAlpha = 0.8;
          context.fillStyle = element ? colorOf(element) : elementColors[0];
          context.fillRect(x0 + 3, y0 + 3, w * cell - 6, h * depth - 6);
          context.globalAlpha = 1;
          context.fillStyle = "#fff";
          context.font = `700 ${Math.round(depth * 0.5)}px system-ui, sans-serif`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(
            arrows[piece.facing],
            x0 + (w * cell) / 2,
            y0 + (h * depth) / 2,
          );
          continue;
        }
        const { sheet, view } = cut;
        shadow(x0, y0, w * cell, h * depth);
        const spriteHeight = viewHeight(view, w, cell);
        context.drawImage(
          sheet,
          view.x0,
          view.y0,
          view.x1 - view.x0,
          view.y1 - view.y0,
          x0,
          y0 + h * depth - spriteHeight,
          w * cell,
          spriteHeight,
        );
      }
    }

    if (showGrid()) {
      const { walkable, blocked } = gridPaths(raw, layout);
      context.fillStyle = "rgb(255 45 79 / 0.22)";
      context.fill(new Path2D(blocked));
      context.strokeStyle = "rgb(255 255 255 / 0.22)";
      context.lineWidth = 1;
      context.stroke(new Path2D(walkable));
    }
    // Jetons du placement : départs numérotés, créatures par leurs initiales.
    let start = placement?.firstStart() ?? 0;
    const radius = Math.min(cell, depth) * 0.38;
    context.font = `700 ${radius * 0.85}px system-ui, sans-serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    for (const token of raw.tokens) {
      const x = left + (token.x + 0.5) * cell;
      const y =
        top + (token.y + 0.5) * depth - heightAt(token.x, token.y) * rise;
      context.beginPath();
      context.arc(x, y, radius, 0, 2 * Math.PI);
      context.fillStyle = token.kind === "start" ? "#37e6f0" : "#ff2d4f";
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = "#000";
      context.stroke();
      context.fillStyle = token.kind === "start" ? "#000" : "#fff";
      const label =
        token.kind === "start"
          ? String(++start)
          : creatureName(token.creature)
              .split(/[\s’'-]+/)
              .map((word) => word[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
      context.fillText(label, x, y);
    }
    if (hover) {
      const current = brush();
      const [w, h] =
        current.kind === "prop"
          ? current.sprite.item.size
          : current.kind === "piece"
            ? pieceSize(elementOf(current.element)?.size, "down")
            : [1, 1];
      // Un bloc haut est encadré entier, dessus et face avant jusqu’à sa base :
      // on le distingue de la case qu’il cache derrière lui.
      const lift = heightAt(hover.x, hover.y) * rise;
      const outline = () =>
        context.strokeRect(
          left + hover!.x * cell + 1,
          top + hover!.y * depth - lift + 1,
          w * cell - 2,
          h * depth + lift - 2,
        );
      // Masque des blocs hauts posés devant, colonne par colonne : du haut du
      // plus haut d’entre eux jusqu’en bas. Sous le masque, le cadre passe en
      // pointillés pâles ; une élévation 1 n’en cache que le bas.
      const bottom = top + (hover.y + h) * depth;
      const mask = new Path2D();
      for (let x = hover.x; x < Math.min(hover.x + w, raw.columns); x++) {
        let hidden = bottom;
        for (let y = hover.y + h; y < raw.rows; y++)
          hidden = Math.min(hidden, top + y * depth - heightAt(x, y) * rise);
        if (hidden < bottom)
          mask.rect(left + x * cell, hidden, cell, height - hidden);
      }
      const visible = new Path2D();
      visible.rect(0, 0, width, height);
      visible.addPath(mask);
      context.lineWidth = 3;
      context.save();
      context.clip(visible, "evenodd");
      context.strokeStyle = "#3be4ff";
      outline();
      context.restore();
      context.save();
      context.clip(mask);
      context.strokeStyle = "rgb(59 228 255 / 0.75)";
      context.setLineDash([7, 5]);
      outline();
      context.restore();
    }
  }

  /**
   * Case visée par son emprise au sol, hauteurs ignorées : la base d’un bloc
   * haut le désigne, et ce qu’il recouvre derrière lui reste atteignable.
   */
  function cellAt(event: PointerEvent) {
    const box = canvas!.getBoundingClientRect();
    const scale = canvas!.width / box.width;
    const { left, top, cell, depth } = mapLayout(raw.columns, raw.rows);
    const x = Math.floor(
      ((event.clientX - box.left) * scale + view.x - left) / cell,
    );
    const y = Math.floor(
      ((event.clientY - box.top) * scale + view.y - top) / depth,
    );
    if (x >= 0 && y >= 0 && x < raw.columns && y < raw.rows) return { x, y };
  }

  const without = <T,>(list: T[], item: T | undefined) =>
    list.filter((other) => other !== item);

  function apply(x: number, y: number, dragging: boolean, erase: boolean) {
    const i = index(x, y);
    const cell = raw.cells[i]!;
    if (erase) {
      // Clic droit : une couche par clic, la plus haute d’abord. Jeton,
      // sprite, objet, porte, puis le schéma de la case (eraseCell).
      if (dragging) return;
      const token = tokenAt(x, y);
      const piece = pieceAt(x, y);
      const prop = propAt(x, y);
      const door = doorAt(x, y);
      if (token) raw.tokens = without(raw.tokens, token);
      else if (piece) raw.pieces = without(raw.pieces, piece);
      else if (prop) raw.props = without(raw.props, prop);
      else if (door) raw.doors = without(raw.doors, door);
      else if (eraseCell(cell)) showRender(false);
      else return;
      changed();
      return;
    }
    const current = brush();
    switch (current.kind) {
      case "cell": {
        const next = { ...cell, ...current.cell };
        if (JSON.stringify(next) === JSON.stringify(cell)) return;
        // Le schéma change : on le montre tant qu’il n’est pas rendu.
        Object.assign(cell, next);
        // Une case bloquée ne garde pas de jeton.
        if (!cell.walkable) raw.tokens = without(raw.tokens, tokenAt(x, y));
        showRender(false);
        break;
      }
      case "door": {
        const item = doorOf(current.sprite.item.id);
        const door = doorAt(x, y);
        if (door?.sheet === current.sprite.sheet && door.item === item) return;
        raw.doors = without(raw.doors, door);
        raw.doors.push({
          sheet: current.sprite.sheet,
          item,
          x,
          y,
          open: false,
        });
        break;
      }
      case "toggle": {
        const door = doorAt(x, y);
        if (dragging || !door) return;
        door.open = !door.open;
        break;
      }
      case "rotate": {
        // Quart de tour dans le sens horaire ; recalé dans la carte.
        const piece = pieceAt(x, y);
        if (dragging || !piece) return;
        piece.facing =
          facings[(facings.indexOf(piece.facing) + 1) % facings.length]!;
        const [w, h] = footprint(piece);
        piece.x = Math.max(0, Math.min(piece.x, raw.columns - w));
        piece.y = Math.max(0, Math.min(piece.y, raw.rows - h));
        if (piece.x + w > raw.columns || piece.y + h > raw.rows)
          raw.pieces = without(raw.pieces, piece);
        break;
      }
      case "piece": {
        if (dragging) return;
        const element = elementOf(current.element);
        if (element?.kind !== "sprite") return;
        const [w, h] = pieceSize(element.size, "down");
        // Comme un objet : l’emprise reste dans la carte et remplace les
        // sprites qu’elle touche.
        const px = Math.min(x, raw.columns - w);
        const py = Math.min(y, raw.rows - h);
        if (px < 0 || py < 0) return;
        raw.pieces = raw.pieces.filter((piece) => {
          const [pw, ph] = footprint(piece);
          return (
            piece.x + pw <= px ||
            piece.x >= px + w ||
            piece.y + ph <= py ||
            piece.y >= py + h
          );
        });
        raw.pieces.push({ element: element.id, x: px, y: py, facing: "down" });
        break;
      }
      case "prop": {
        if (dragging) return;
        const [w, h] = current.sprite.item.size;
        // L’emprise reste dans la carte et remplace les objets qu’elle touche.
        const px = Math.min(x, raw.columns - w);
        const py = Math.min(y, raw.rows - h);
        if (px < 0 || py < 0) return;
        raw.props = raw.props.filter((prop) => {
          const [pw, ph] = sizeOf(prop);
          return (
            prop.x + pw <= px ||
            prop.x >= px + w ||
            prop.y + ph <= py ||
            prop.y >= py + h
          );
        });
        raw.props.push({
          sheet: current.sprite.sheet,
          item: current.sprite.item.id,
          x: px,
          y: py,
        });
        break;
      }
      case "start":
      case "creature": {
        // Un jeton par case praticable ; recliquer le retire.
        if (dragging) return;
        const token = tokenAt(x, y);
        if (token) raw.tokens = without(raw.tokens, token);
        else if (!cell.walkable) return;
        else if (current.kind === "start")
          raw.tokens.push({ kind: "start", id: crypto.randomUUID(), x, y });
        else {
          const chosen = placement
            ?.creatures()
            .find(({ value }) => value === current.creature);
          if (!chosen) return;
          raw.tokens.push({
            kind: "creature",
            id: crypto.randomUUID(),
            x,
            y,
            creature: chosen.value,
            revision: chosen.revision,
          });
        }
      }
    }
    changed();
  }

  let last: string | undefined;
  function paint(event: PointerEvent, dragging: boolean) {
    const at = cellAt(event);
    if (!at) return;
    const key = `${at.x},${at.y}`;
    if (dragging && key === last) return;
    last = key;
    // Bouton droit enfoncé : gomme, quel que soit le pinceau.
    apply(at.x, at.y, dragging, (event.buttons & 2) !== 0);
  }

  async function resize(columns: number, rows: number) {
    if (
      render() &&
      !(await confirmAction(
        "Redimensionner retire le rendu, qui ne correspondrait plus à la grille. Il reste dans les médias.",
        "Redimensionner",
      ))
    )
      return false;
    level.render = undefined;
    resizeLevel(raw, columns, rows);
    raw.props = raw.props.filter((prop) => {
      const [w, h] = sizeOf(prop);
      return prop.x + w <= columns && prop.y + h <= rows;
    });
    raw.pieces = raw.pieces.filter((piece) => {
      const [w, h] = footprint(piece);
      return piece.x + w <= columns && piece.y + h <= rows;
    });
    size({ columns, rows });
    changed();
    return true;
  }
  const sizeField = (label: string, key: "columns" | "rows") => (
    <label class="map-size">
      {label}
      <Stepper>
        <input
          type="number"
          min={1}
          max={maxMapSize}
          value={() => size()[key]}
          onChange={async (event) => {
            const input = event.currentTarget;
            const value = Math.min(
              maxMapSize,
              Math.max(1, Math.round(input.valueAsNumber) || raw[key]),
            );
            const next = { columns: raw.columns, rows: raw.rows, [key]: value };
            if (value === raw[key] || !(await resize(next.columns, next.rows)))
              input.value = String(raw[key]);
          }}
        />
      </Stepper>
    </label>
  );

  function addElement() {
    const used = new Set(level.elements.map(({ id }) => id));
    const id = Array.from({ length: maxMapElements }, (_, i) => i + 1).find(
      (id) => !used.has(id),
    );
    if (!id) return;
    level.elements.push({ id, name: "", kind: "object" });
    brush({ kind: "cell", cell: { element: id } });
    changed();
  }
  /** Images du lieu (photos, peintures), envoyées avant celles des éléments. */
  function addPlaceReference() {
    host.pickReference("Référence du lieu", (image) => {
      if (
        level.references.length >= maxLevelReferences ||
        level.references.includes(image)
      )
        return;
      level.references.push(image);
      changed();
    });
  }
  /** Pinceau d’un élément : peindre ses cases, ou poser son sprite. */
  const brushOf = (element: PaintedElement): Brush =>
    element.kind === "sprite"
      ? { kind: "piece", element: element.id }
      : { kind: "cell", cell: { element: element.id } };
  /** Cases peintes et sprites posés d’un élément, en toutes lettres. */
  function usesOf(id: number) {
    const cells = raw.cells.filter(({ element }) => element === id).length;
    const pieces = raw.pieces.filter(({ element }) => element === id).length;
    return [
      cells && `couvre ${cells} case${cells > 1 ? "s" : ""}`,
      pieces && `est posé ${pieces} fois`,
    ]
      .filter(Boolean)
      .join(" et ");
  }
  async function removeElement(id: number, name: string) {
    const uses = usesOf(id);
    if (
      uses &&
      !(await confirmAction(
        `« ${name || "Sans nom"} » ${uses}. Le retirer de la carte ?`,
        "Retirer",
      ))
    )
      return;
    for (const cell of raw.cells) if (cell.element === id) cell.element = 0;
    raw.pieces = raw.pieces.filter(({ element }) => element !== id);
    const index = level.elements.findIndex((element) => element.id === id);
    level.elements.splice(index, 1);
    if (isElement(id)()) brush({ kind: "cell", cell: { element: 0 } });
    changed();
  }
  /**
   * Un sprite ne se peint pas sur les cases et un élément peint ne se pose
   * pas : changer de famille retire l’un ou l’autre.
   */
  async function changeKind(element: PaintedElement, kind: ElementKind) {
    if (kind === element.kind) return;
    if ((kind === "sprite") !== (element.kind === "sprite")) {
      const uses = usesOf(element.id);
      if (
        uses &&
        !(await confirmAction(
          `« ${element.name || "Sans nom"} » ${uses}, que ce changement de type retire. Continuer ?`,
          "Changer",
        ))
      )
        return;
      for (const cell of raw.cells)
        if (cell.element === element.id) cell.element = 0;
      raw.pieces = raw.pieces.filter(({ element: id }) => id !== element.id);
      element.size = kind === "sprite" ? { columns: 1, rows: 1 } : undefined;
      element.sprite = undefined;
    }
    element.kind = kind;
    brush(brushOf(element));
    changed();
  }
  /** Nouvelle emprise : l’ancienne planche ne lui correspond plus. */
  function resizeSprite(element: PaintedElement, value: string) {
    const [columns, rows] = value.split("x").map(Number) as [number, number];
    element.size = { columns, rows };
    element.sprite = undefined;
    raw.pieces = raw.pieces.filter((piece) => {
      if (piece.element !== element.id) return true;
      const [w, h] = footprint(piece);
      return piece.x + w <= raw.columns && piece.y + h <= raw.rows;
    });
    changed();
  }

  /**
   * Lance ensemble le rendu du schéma et la planche de chaque sprite posé ;
   * chacun s’affiche dès qu’il arrive.
   */
  async function startRender() {
    if (rendering()) return;
    renders[raw.id] = {};
    const failures: string[] = [];
    const fail = (what: string) => (cause: Error) =>
      void failures.push(`${what} : ${cause.message}`);
    const layout = mapLayout(raw.columns, raw.rows);
    const background = (async () => {
      const schema = document.createElement("canvas");
      const labels = document.createElement("canvas");
      drawGuide(schema, raw, layout);
      drawLabels(labels, raw, layout);
      const png = (canvas: HTMLCanvasElement) =>
        new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/png"),
        );
      const [image, annotated] = await Promise.all([png(schema), png(labels)]);
      if (!image || !annotated) throw new Error("schéma illisible");
      const rendered = await host.render({
        name: `Rendu ${raw.name || "du niveau"}.webp`,
        schema: { image, labels: annotated },
        prompt: renderPrompt(raw, layout),
        references: renderReferences(raw).map(({ asset }) => asset),
      });
      // Un redimensionnement pendant le rendu l’a rendu caduc.
      const now = mapLayout(raw.columns, raw.rows);
      if (now.width !== layout.width || now.height !== layout.height)
        throw new Error("la grille a changé de taille");
      level.render = rendered;
      showRender(true);
      changed();
    })().catch(fail("rendu"));
    const sprites = level.elements
      .filter(
        ({ id, kind }) =>
          kind === "sprite" && raw.pieces.some(({ element }) => element === id),
      )
      .map((element) => {
        const name = element.name || "Sans nom";
        const size = JSON.stringify(element.size);
        return host
          .render({
            name: `Sprite ${name}.png`,
            prompt: spritePrompt(raw, element),
            references: spriteReferences(raw, element),
          })
          .then((sprite) => {
            // Emprise changée entre-temps : la planche ne correspond plus.
            if (JSON.stringify(element.size) !== size)
              throw new Error("emprise changée");
            element.sprite = sprite;
            changed();
          })
          .catch(fail(name));
      });
    await Promise.all([background, ...sprites]);
    if (failures.length)
      renders[raw.id] = { error: `Échec : ${failures.join(" ; ")}.` };
    else delete renders[raw.id];
  }

  const cellTool = (label: string, cell: Partial<MapCell>, title: string) => (
    <button
      type="button"
      class="tool"
      title={title}
      aria-pressed={() => {
        const current = brush();
        return (
          current.kind === "cell" &&
          JSON.stringify(current.cell) === JSON.stringify(cell)
        );
      }}
      onClick={() => brush({ kind: "cell", cell })}
    >
      {label}
    </button>
  );
  const isElement = (element: number) => () => {
    const current = brush();
    return (
      (current.kind === "cell" && current.cell.element === element) ||
      (current.kind === "piece" && current.element === element)
    );
  };

  const selected = (sprite: Sprite) => () => {
    const current = brush();
    return (
      "sprite" in current &&
      current.sprite.sheet === sprite.sheet &&
      current.sprite.item.id === sprite.item.id
    );
  };

  const kinds = (element: PaintedElement) =>
    // Les portes sont des sprites ; un ancien élément « porte » le reste.
    element.kind === "door"
      ? [...kindOptions, { value: "door" as const, label: "Porte" }]
      : kindOptions;
  const tokenCount = () => {
    const starts = raw.tokens.filter(({ kind }) => kind === "start").length;
    const others = raw.tokens.length - starts;
    return `${starts} départ${starts > 1 ? "s" : ""}, ${others} créature${others > 1 ? "s" : ""}`;
  };
  const tokens = $(tokenCount());

  return (
    <div class="map-maker">
      <aside class="map-palette panel">
        <div class="map-tabs" role="tablist">
          <For values={placement ? [...categories, placementTab] : categories}>
            {({ value, label, icon }) => (
              <button
                type="button"
                role="tab"
                class="tool"
                aria-selected={() => category() === value}
                onClick={() => category(value)}
              >
                <LineIcon name={icon} />
                {label}
              </button>
            )}
          </For>
        </div>
        <If when={() => category() === "map"}>
          <div class="map-schema">
            <h3 class="map-heading">Tuiles / cases</h3>
            <div class="map-brushes">
              <div class="map-row" role="group" aria-label="Type de cases">
                <LineIcon name="grid" />
                <span>Type de cases</span>
                <div class="tools">
                  {cellTool(
                    "Praticable",
                    { walkable: true },
                    "Un personnage peut s’y tenir",
                  )}
                  {cellTool(
                    "Bloquée",
                    { walkable: false },
                    "Aucun personnage ne s’y tient",
                  )}
                </div>
              </div>
              <div class="map-row" role="group" aria-label="Hauteur">
                <LineIcon name="layers" />
                <span>Hauteur</span>
                <div class="tools">
                  {Array.from({ length: maxCellHeight + 1 }, (_, height) =>
                    cellTool(
                      String(height),
                      { height },
                      `Hauteur ${height} (${height * 2} m)`,
                    ),
                  )}
                </div>
              </div>
              <div class="map-row" role="group" aria-label="Éléments">
                <LineIcon name="dice" />
                <span>Éléments</span>
                <button
                  type="button"
                  class="tool element"
                  title="Retirer l’élément des cases"
                  aria-pressed={isElement(0)}
                  onClick={() => brush({ kind: "cell", cell: { element: 0 } })}
                  style={`--swatch: ${elementColors[0]}`}
                >
                  Sol nu
                </button>
                <For values={() => level.elements}>
                  {(element) => (
                    <div
                      class="element-tool map-element"
                      data-active={isElement(element.id)}
                      onFocusIn={() => brush(brushOf(element))}
                    >
                      <button
                        type="button"
                        class="swatch"
                        title="Couleur dans le schéma"
                        aria-label="Couleur de l’élément"
                        style={() => `--swatch: ${colorOf(element)}`}
                        ref={(button) =>
                          button.setAttribute(
                            "popovertarget",
                            `swatches-${element.id}`,
                          )
                        }
                      />
                      <div
                        id={`swatches-${element.id}`}
                        class="map-swatches"
                        popover="auto"
                      >
                        {swatches.map((color) => (
                          <button
                            type="button"
                            class="swatch"
                            aria-label={`Couleur ${color}`}
                            aria-pressed={() => colorOf(element) === color}
                            style={`--swatch: ${color}`}
                            onClick={(event) => {
                              element.color = color;
                              event.currentTarget
                                .closest<HTMLElement>("[popover]")!
                                .hidePopover();
                              changed();
                            }}
                          />
                        ))}
                      </div>
                      <input
                        value={element.name}
                        placeholder="Nom"
                        aria-label="Nom de l’élément"
                        maxLength={80}
                        onInput={(event) => {
                          element.name = event.currentTarget.value;
                          host.changed();
                        }}
                      />
                      <span class="kind-picker">
                        <Select
                          label={`Type de ${element.name || "l’élément"}`}
                          placeholder="Type"
                          options={() => kinds(element)}
                          value={() => element.kind}
                          onSelect={(kind) =>
                            changeKind(element, kind as ElementKind)
                          }
                        />
                      </span>
                      {() =>
                        element.kind === "sprite" && (
                          <span class="kind-picker size-picker">
                            <Select
                              label={`Emprise de ${element.name || "l’élément"}, vu de face`}
                              placeholder="Emprise"
                              options={() => sizeOptions}
                              value={() =>
                                element.size &&
                                `${element.size.columns}x${element.size.rows}`
                              }
                              onSelect={(value) => resizeSprite(element, value)}
                            />
                          </span>
                        )
                      }
                      {() =>
                        element.reference ? (
                          <button
                            type="button"
                            class="map-reference"
                            title="Retirer l’image de référence"
                            aria-label="Retirer l’image de référence"
                            onClick={() => {
                              element.reference = undefined;
                              changed();
                            }}
                          >
                            <img
                              src={host.imageUrl(element.reference)}
                              alt=""
                            />
                          </button>
                        ) : (
                          <button
                            type="button"
                            class="map-reference"
                            title="Image de référence, pour le rendu"
                            aria-label="Image de référence de l’élément"
                            onClick={() =>
                              host.pickReference(
                                `Référence de « ${element.name || "Sans nom"} »`,
                                (image) => {
                                  element.reference = image;
                                  changed();
                                },
                              )
                            }
                          >
                            <LineIcon name="image" />
                          </button>
                        )
                      }
                      <button
                        type="button"
                        class="map-remove"
                        title="Retirer l’élément"
                        aria-label="Retirer l’élément"
                        onClick={() => removeElement(element.id, element.name)}
                      >
                        <LineIcon name="cross" />
                      </button>
                    </div>
                  )}
                </For>
                <button
                  type="button"
                  class="button ghost map-add"
                  title="Ajouter un élément"
                  aria-label="Ajouter un élément"
                  disabled={() => level.elements.length >= maxMapElements}
                  onClick={addElement}
                >
                  <LineIcon name="plus" />
                </button>
              </div>
            </div>
            <h3 class="map-heading" id="map-description">
              Lieu et ambiance, pour le rendu
            </h3>
            <div class="map-references">
              <For values={() => level.references}>
                {(url) => (
                  <button
                    type="button"
                    class="map-reference"
                    title="Retirer l’image de référence"
                    aria-label="Retirer l’image de référence du lieu"
                    onClick={() => {
                      level.references = level.references.filter(
                        (other) => other !== url,
                      );
                      changed();
                    }}
                  >
                    <img src={host.imageUrl(url)} alt="" />
                  </button>
                )}
              </For>
              <If when={() => level.references.length < maxLevelReferences}>
                <button
                  type="button"
                  class="map-reference add"
                  title="Photo ou image du lieu : matériaux, couleurs, ambiance"
                  onClick={addPlaceReference}
                >
                  <LineIcon name="image" />
                  Référence du lieu
                </button>
              </If>
            </div>
            <textarea
              class="map-description"
              rows={3}
              aria-labelledby="map-description"
              value={() => level.description}
              maxLength={1000}
              placeholder="Bar à cocktails chic, nuit, sol de marbre sombre, reflets de néons rouges et cyan…"
              onInput={(event) => {
                level.description = event.currentTarget.value;
                host.changed();
              }}
            />
            <aside class="map-note">
              <h3>
                <LineIcon name="info" />À savoir
              </h3>
              <ul>
                <li>
                  Le rendu peint tout le schéma d’un seul tenant : sol, murs et
                  éléments fixes, avec leur lumière et leurs ombres.
                </li>
                <li>
                  Un élément « Sprite » (meuble, caisse, véhicule…) ne se peint
                  pas : il se pose par-dessus la carte et se tourne. Le rendu
                  génère en même temps, à part, chaque sprite posé dans ses
                  quatre orientations.
                </li>
                <li>Laisse en sol nu les cases des portes et des objets.</li>
              </ul>
            </aside>
          </div>
        </If>
        <If when={() => category() === "placement"}>
          <div class="map-placement tools" role="group" aria-label="Placement">
            <button
              type="button"
              class="tool"
              title="Case de départ d’un joueur, numérotée dans l’ordre des joueurs"
              aria-pressed={() => brush().kind === "start"}
              onClick={() => brush({ kind: "start" })}
            >
              Départ joueur
            </button>
            <span
              class="token-picker"
              data-active={() => brush().kind === "creature"}
            >
              <Select
                label="Créature à poser"
                placeholder="Créature du bestiaire…"
                options={() => placement?.creatures() ?? []}
                value={() => {
                  const current = brush();
                  return current.kind === "creature"
                    ? current.creature
                    : undefined;
                }}
                onSelect={(creature) => brush({ kind: "creature", creature })}
              />
            </span>
            <span class="tools-count">{tokens}</span>
          </div>
          <p class="hint">
            Clique une case praticable pour y poser un départ de joueur (rond
            cyan numéroté) ou la créature choisie (rond rouge) ; reclique pour
            retirer le jeton.
          </p>
        </If>
        <If when={() => category() === "prop"}>
          <Select
            label="Décor"
            placeholder="Décor…"
            options={propSheets}
            value={propSheet}
            onSelect={propSheet}
          />
        </If>
        <If when={() => category() !== "map"}>
          {() => {
            if (sheets() === undefined) return <p class="empty">Chargement…</p>;
            if (sheets() === null)
              return <p class="error">Impossible de charger les sprites.</p>;
            return (
              <div class="map-sprites">
                <For values={palette}>
                  {(sprite) => (
                    <button
                      type="button"
                      title={sprite.item.name}
                      aria-pressed={selected(sprite)}
                      onClick={() =>
                        brush({
                          kind: category() as "door" | "prop",
                          sprite,
                        })
                      }
                    >
                      <img
                        src={spriteUrl(sprite.sheet, sprite.item.id)}
                        alt={sprite.item.name}
                        loading="lazy"
                      />
                    </button>
                  )}
                </For>
              </div>
            );
          }}
        </If>
      </aside>

      <section class="map-stage">
        <div class="tools map-toolbar" role="group" aria-label="Outils">
          <button
            type="button"
            class="tool"
            title="Clique une porte pour l’ouvrir ou la fermer"
            aria-pressed={() => brush().kind === "toggle"}
            onClick={() => brush({ kind: "toggle" })}
          >
            <LineIcon name="door" />
            Ouvrir / fermer
          </button>
          <button
            type="button"
            class="tool"
            title="Clique un sprite pour le tourner d’un quart de tour"
            aria-pressed={() => brush().kind === "rotate"}
            onClick={() => brush({ kind: "rotate" })}
          >
            Tourner
          </button>
          <span class="map-separator" />
          <label class="map-check">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(event) => {
                showGrid(event.currentTarget.checked);
                draw();
              }}
            />
            Grille
          </label>
          <If when={() => !!render()}>
            <label class="map-check">
              <input
                type="checkbox"
                checked={showRender}
                onChange={(event) => {
                  showRender(event.currentTarget.checked);
                  draw();
                }}
              />
              Rendu
            </label>
          </If>
          {sizeField("Colonnes", "columns")}
          {sizeField("Rangées", "rows")}
          <button
            type="button"
            class="button"
            onClick={async () => {
              if (
                !(await confirmAction(
                  "Effacer le schéma, les sprites, les portes et les objets de la carte ?",
                  "Effacer",
                ))
              )
                return;
              raw.cells = newLevel("", raw.columns, raw.rows).cells;
              raw.doors = [];
              raw.props = [];
              raw.pieces = [];
              showRender(false);
              changed();
            }}
          >
            <LineIcon name="eraser" />
            Effacer
          </button>
          <button
            class="button map-render"
            type="button"
            disabled={rendering}
            onClick={startRender}
          >
            <LineIcon name="generate" />
            {() =>
              rendering()
                ? "Rendu en cours…"
                : render()
                  ? "Relancer le rendu"
                  : "Lancer le rendu"
            }
          </button>
          <If when={() => !!render()}>
            <a class="button ghost" href={renderUrl} download>
              Télécharger le rendu
            </a>
          </If>
        </div>
        <p class="map-status" role="status" hidden={() => !status()}>
          {() =>
            status()?.error ??
            "Une à deux minutes ; tu peux continuer à éditer la carte."
          }
        </p>
        <div class="map-frame">
          <canvas
            class="map-canvas"
            ref={(element) => {
              canvas = element;
              draw();
            }}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              last = undefined;
              paint(event, false);
            }}
            onPointerMove={(event) => {
              const at = cellAt(event);
              const moved = at?.x !== hover?.x || at?.y !== hover?.y;
              hover = at;
              if (event.buttons) paint(event, true);
              else if (moved) draw();
            }}
            onContextMenu={(event) => event.preventDefault()}
            onPointerLeave={() => {
              hover = undefined;
              draw();
            }}
          />
        </div>
        <p class="map-help">
          <LineIcon name="cursor" />
          <span>
            Choisis un pinceau ou un sprite, puis clique ou glisse sur les
            cases. Chaque clic droit retire une couche de la case : jeton,
            sprite, objet, porte, élément, hauteur, puis blocage. Un sprite se
            pose orienté vers le bas ; « Tourner » le fait pivoter. Une porte se
            pose entre deux murs du schéma et se tourne seule : de face entre
            des murs à gauche et à droite, de profil entre des murs devant et
            derrière. Un objet se pose depuis sa case en haut à gauche, à la
            hauteur de cette case ; un bloc surélevé placé devant le cache.
          </span>
        </p>
      </section>
    </div>
  );
}
