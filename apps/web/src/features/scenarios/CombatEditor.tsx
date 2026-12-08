import { $, For, If, store, untrack, useEffect, useMemo } from "@gin-quin/voby";
import {
  maxCellHeight,
  maxMapElements,
  maxMapSize,
  type MapCell,
  type MapLevel,
  type Scene,
} from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { Select } from "../../components/Select";
import { loadCatalog } from "../../lib/catalogs";
import { mediaUrl, type Media } from "./MediaCatalog";
import {
  drawGuide,
  elementColors,
  gridPaths,
  mapLayout,
  newLevel,
  renderPrompt,
  resizeLevel,
} from "./combat-map";

type Combat = Extract<Scene, { kind: "combat" }>;

/** Rendus en cours ou en échec, par niveau : survivent au changement de scène. */
const renders = store<Record<string, { error?: string }>>({});

/** Pixels du schéma de la grille, par case. */
const gridCell = 40;

/** Créatures du bestiaire proposées au placement, par nom. */
const creatures = $<{ value: string; label: string; revision: number }[]>([]);
void loadCatalog("bestiary").then((catalog) =>
  creatures(
    Object.values(catalog.definitions)
      .map(({ id, name, revision, tier }) => ({
        value: id,
        label: tier ? `${name} (tier ${tier})` : name,
        revision,
      }))
      .sort((a, b) => a.label.localeCompare(b.label, "fr")),
  ),
);
const creatureName = (id: string) =>
  creatures()
    .find(({ value }) => value === id)
    ?.label.replace(/ \(tier \d\)$/, "") ?? id;

/**
 * Carte d’un niveau, rendu ou à défaut schéma, avec la grille des cases
 * praticables et, pour le MJ, les cases bloquées. `version` : relire les cases.
 */
function MapView({
  scenarioId,
  level,
  version,
}: {
  scenarioId: string;
  level: MapLevel;
  version?: () => unknown;
}) {
  const raw = store.unwrap(level);
  const layout = useMemo(() => {
    version?.();
    return mapLayout(raw.columns, raw.rows);
  });
  const paths = useMemo(() => gridPaths(raw, layout()));
  const guide = () => {
    const canvas = document.createElement("canvas");
    drawGuide(canvas, raw, layout());
    return canvas.toDataURL();
  };
  // Image et grille remplissent le même cadre, centrées au même rapport :
  // elles restent alignées quelle que soit la taille affichée.
  return (
    <div
      class="map-view"
      style={() => `aspect-ratio: ${layout().width} / ${layout().height}`}
      role="img"
      aria-label={() => `Carte du niveau ${level.name}`}
    >
      <img
        src={() =>
          level.render ? mediaUrl(scenarioId, level.render) : guide()
        }
        alt=""
      />
      <svg
        viewBox={() => `0 0 ${layout().width} ${layout().height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <path class="map-blocked" d={() => paths().blocked} />
        <path class="map-grid" d={() => paths().walkable} />
      </svg>
    </div>
  );
}

/** Niveaux d’une scène de combat : grille, éléments, schéma et rendu. */
export function CombatEditor({
  scenarioId,
  scene,
  media,
  changed,
  onPreview,
}: {
  scenarioId: string;
  scene: Combat;
  media: Media[];
  changed: () => void;
  /** Ouvre l’aperçu de la scène sur ce niveau. */
  onPreview: (level: string) => void;
}) {
  const selected = $(scene.levels[0]?.id);
  const indexOf = (level: MapLevel) =>
    scene.levels.findIndex(({ id }) => id === level.id);

  function add() {
    const level = newLevel(`Niveau ${scene.levels.length + 1}`);
    scene.levels.push(level);
    selected(level.id);
    changed();
  }
  function duplicate(level: MapLevel) {
    const copy = {
      ...structuredClone(store.unwrap(level)),
      id: crypto.randomUUID(),
      name: `${level.name} (copie)`,
    };
    // Les créatures sont dupliquées ; les départs des joueurs restent uniques.
    copy.tokens = copy.tokens
      .filter((token) => token.kind === "creature")
      .map((token) => ({ ...token, id: crypto.randomUUID() }));
    scene.levels.splice(indexOf(level) + 1, 0, copy);
    selected(copy.id);
    changed();
  }
  async function remove(level: MapLevel) {
    if (
      !(await confirmAction(
        `Supprimer le niveau « ${level.name || "Sans nom"} » ? Son rendu reste dans les médias du scénario.`,
        "Supprimer",
      ))
    )
      return;
    const index = indexOf(level);
    scene.levels.splice(index, 1);
    selected(scene.levels[Math.min(index, scene.levels.length - 1)]?.id);
    changed();
  }

  return (
    <div class="panel combat">
      <h2>Niveaux du combat</h2>
      <p class="hint">
        Un niveau par étage ou partie de la carte. Un personnage ne voit que le
        niveau où il se trouve ; toi, tu les vois tous.
      </p>
      <div class="level-tabs" role="tablist" aria-label="Niveaux">
        <For values={() => scene.levels}>
          {(level) => (
            <button
              type="button"
              role="tab"
              aria-selected={() => selected() === level.id}
              onClick={() => selected(level.id)}
            >
              {() => level.name || "Sans nom"}
            </button>
          )}
        </For>
        <button class="button ghost" type="button" onClick={add}>
          + Niveau
        </button>
      </div>
      {() => {
        const id = selected();
        return untrack(() => {
          const level = scene.levels.find((level) => level.id === id);
          return (
            level && (
              <LevelEditor
                scenarioId={scenarioId}
                level={level}
                firstStart={() =>
                  scene.levels
                    .slice(0, indexOf(level))
                    .reduce(
                      (n, { tokens }) =>
                        n +
                        tokens.filter(({ kind }) => kind === "start").length,
                      0,
                    )
                }
                media={media}
                changed={changed}
                onPreview={() => onPreview(level.id)}
                onDuplicate={() => duplicate(level)}
                onRemove={() => remove(level)}
              />
            )
          );
        });
      }}
    </div>
  );
}

function LevelEditor({
  scenarioId,
  level,
  firstStart,
  media,
  changed,
  onPreview,
  onDuplicate,
  onRemove,
}: {
  scenarioId: string;
  level: MapLevel;
  /** Départs des niveaux précédents : numérote ceux de ce niveau. */
  firstStart: () => number;
  media: Media[];
  changed: () => void;
  onPreview: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  // Les cases changent hors du store, trop nombreuses pour être observées
  // une à une : `version` redessine la grille, le schéma et la carte.
  const raw = store.unwrap(level);
  const version = $(0);
  const redraw = () => version(version() + 1);
  const brush = $<Partial<MapCell>>({ walkable: false });
  // Jeton posé au clic à la place du pinceau : départ ou créature choisie.
  const placing = $<"start" | "creature">();
  const creature = $<string>();
  const isBrush = (value: Partial<MapCell>) => () =>
    !placing() && JSON.stringify(brush()) === JSON.stringify(value);
  const pick = (value: Partial<MapCell>) => {
    placing(undefined);
    brush(value);
  };

  let grid: HTMLCanvasElement | undefined;
  let guide: HTMLCanvasElement | undefined;
  const labels = () => ({ firstStart: firstStart(), name: creatureName });
  useEffect(() => {
    version();
    creatures();
    if (grid) drawGrid(grid, raw, labels());
    if (guide) drawGuide(guide, raw);
  });

  function cellAt(event: PointerEvent) {
    const box = grid!.getBoundingClientRect();
    const x = Math.floor(
      ((event.clientX - box.left) / box.width) * raw.columns,
    );
    const y = Math.floor(((event.clientY - box.top) / box.height) * raw.rows);
    return x < 0 || y < 0 || x >= raw.columns || y >= raw.rows
      ? undefined
      : { x, y };
  }
  /** Pose un jeton sur une case praticable libre, ou retire celui qui y est. */
  function toggleToken(x: number, y: number) {
    const index = raw.tokens.findIndex((t) => t.x === x && t.y === y);
    if (index >= 0) raw.tokens.splice(index, 1);
    else if (!raw.cells[y * raw.columns + x]!.walkable) return;
    else if (placing() === "start")
      raw.tokens.push({ kind: "start", id: crypto.randomUUID(), x, y });
    else {
      const chosen = creatures().find(({ value }) => value === creature());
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
    redraw();
    changed();
  }

  // Peindre : glisser sur la grille applique le pinceau à chaque case.
  let painted = false;
  function paint(event: PointerEvent) {
    const at = cellAt(event);
    if (!at) return;
    const cell = raw.cells[at.y * raw.columns + at.x]!;
    const next = { ...cell, ...brush() };
    if (JSON.stringify(next) === JSON.stringify(cell)) return;
    Object.assign(cell, next);
    // Une case bloquée ne garde pas de jeton.
    if (!cell.walkable)
      raw.tokens = raw.tokens.filter((t) => t.x !== at.x || t.y !== at.y);
    painted = true;
    redraw();
  }
  function stopPainting() {
    if (painted) changed();
    painted = false;
  }

  async function resize(columns: number, rows: number) {
    if (
      level.render &&
      !(await confirmAction(
        "Redimensionner retire le rendu de ce niveau, qui ne correspondrait plus à la grille. Il reste dans les médias du scénario.",
        "Redimensionner",
      ))
    )
      return false;
    level.render = undefined;
    resizeLevel(raw, columns, rows);
    redraw();
    changed();
    return true;
  }
  const sizeField = (label: string, key: "columns" | "rows") => (
    <label class="level-size">
      {label}
      <input
        type="number"
        min={1}
        max={maxMapSize}
        value={raw[key]}
        onChange={async (event) => {
          const input = event.currentTarget;
          const value = Math.min(
            maxMapSize,
            Math.max(1, Math.round(input.valueAsNumber) || raw[key]),
          );
          const size = { columns: raw.columns, rows: raw.rows, [key]: value };
          if (value === raw[key] || !(await resize(size.columns, size.rows)))
            input.value = String(raw[key]);
          else input.value = String(value);
        }}
      />
    </label>
  );

  function addElement() {
    const used = new Set(level.elements.map(({ id }) => id));
    const id = Array.from({ length: maxMapElements }, (_, i) => i + 1).find(
      (id) => !used.has(id),
    );
    if (!id) return;
    level.elements.push({ id, name: "" });
    brush({ element: id });
    changed();
  }
  async function removeElement(id: number, name: string) {
    const uses = raw.cells.filter(({ element }) => element === id).length;
    if (
      uses &&
      !(await confirmAction(
        `« ${name || "Sans nom"} » couvre ${uses} case${uses > 1 ? "s" : ""}, qui redeviendront du sol nu. Le retirer ?`,
        "Retirer",
      ))
    )
      return;
    for (const cell of raw.cells) if (cell.element === id) cell.element = 0;
    level.elements.splice(
      level.elements.findIndex((element) => element.id === id),
      1,
    );
    if (brush().element === id) brush({ element: 0 });
    redraw();
    changed();
  }

  const status = () => renders[raw.id];
  async function render() {
    if (status() && !status()!.error) return;
    renders[raw.id] = {};
    const layout = mapLayout(raw.columns, raw.rows);
    const canvas = document.createElement("canvas");
    drawGuide(canvas, raw, layout);
    const form = new FormData();
    try {
      const image = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );
      if (!image) throw new Error("schéma illisible");
      form.set("image", image, "schema.png");
      form.set("prompt", renderPrompt(raw, layout));
      form.set("name", `Rendu ${raw.name || "du niveau"}.webp`);
      const response = await fetch(`/api/scenarios/${scenarioId}/render`, {
        method: "POST",
        body: form,
      });
      const body = (await response.json().catch(() => ({}))) as Media & {
        error?: string;
      };
      if (!response.ok) throw new Error(body.error ?? "rendu impossible");
      media.push(body);
      level.render = body.id;
      changed();
      delete renders[raw.id];
    } catch (cause) {
      renders[raw.id] = {
        error: `Échec du rendu : ${(cause as Error).message}.`,
      };
    }
  }

  const tool = (label: string, value: Partial<MapCell>, title: string) => (
    <button
      type="button"
      class="tool"
      title={title}
      aria-pressed={isBrush(value)}
      onClick={() => pick(value)}
    >
      {label}
    </button>
  );
  const tokenCount = () => {
    version();
    const starts = raw.tokens.filter(({ kind }) => kind === "start").length;
    const others = raw.tokens.length - starts;
    return `${starts} départ${starts > 1 ? "s" : ""}, ${others} créature${others > 1 ? "s" : ""}`;
  };

  return (
    <section class="level" aria-label="Niveau choisi">
      <div class="level-head">
        <label class="level-name">
          Nom
          <input
            value={level.name}
            maxLength={60}
            onInput={(event) => {
              level.name = event.currentTarget.value;
              changed();
            }}
          />
        </label>
        {sizeField("Colonnes", "columns")}
        {sizeField("Lignes", "rows")}
        <button class="button" type="button" onClick={onPreview}>
          Prévisualiser
        </button>
        <button class="button ghost" type="button" onClick={onDuplicate}>
          Dupliquer
        </button>
        <button class="button ghost" type="button" onClick={onRemove}>
          Supprimer
        </button>
      </div>

      <div class="tools" role="group" aria-label="Pinceau">
        <span class="tools-label">Cases</span>
        {tool("Praticable", { walkable: true }, "Un personnage peut s’y tenir")}
        {tool("Bloquée", { walkable: false }, "Aucun personnage ne s’y tient")}
        <span class="tools-label">Hauteur</span>
        {Array.from({ length: maxCellHeight + 1 }, (_, height) =>
          tool(
            String(height),
            { height },
            `Hauteur ${height} (${height * 2} m)`,
          ),
        )}
        <span class="tools-label">Éléments</span>
        <button
          type="button"
          class="tool element"
          title="Retirer l’élément des cases"
          aria-pressed={isBrush({ element: 0 })}
          onClick={() => pick({ element: 0 })}
          style={`--swatch: ${elementColors[0]}`}
        >
          Sol nu
        </button>
        <For values={() => level.elements}>
          {(element) => (
            <span
              class="element-tool"
              data-active={isBrush({ element: element.id })}
              style={`--swatch: ${elementColors[element.id]}`}
            >
              <button
                type="button"
                class="swatch"
                title="Peindre cet élément"
                aria-label={() => `Peindre ${element.name || "cet élément"}`}
                onClick={() => pick({ element: element.id })}
              />
              <input
                value={element.name}
                placeholder="Plancher, cuve…"
                aria-label="Nom de l’élément"
                maxLength={80}
                onFocus={() => pick({ element: element.id })}
                onInput={(event) => {
                  element.name = event.currentTarget.value;
                  changed();
                }}
              />
              <button
                type="button"
                class="link"
                title="Retirer l’élément"
                aria-label="Retirer l’élément"
                onClick={() => removeElement(element.id, element.name)}
              >
                ✕
              </button>
            </span>
          )}
        </For>
        <button
          type="button"
          class="button ghost"
          disabled={() => level.elements.length >= maxMapElements}
          onClick={addElement}
        >
          + Élément
        </button>
      </div>
      <div class="tools" role="group" aria-label="Placement initial">
        <span class="tools-label">Placement</span>
        <button
          type="button"
          class="tool"
          title="Case de départ d’un joueur, numérotée dans l’ordre des joueurs"
          aria-pressed={() => placing() === "start"}
          onClick={() => placing("start")}
        >
          Départ joueur
        </button>
        <span class="token-picker" data-active={() => placing() === "creature"}>
          <Select
            label="Créature à poser"
            placeholder="Créature du bestiaire…"
            options={creatures}
            value={creature}
            onSelect={(id) => {
              creature(id);
              placing("creature");
            }}
          />
        </span>
        <span class="tools-count">{tokenCount}</span>
      </div>

      <canvas
        class="level-grid"
        ref={(element) => {
          grid = element;
          drawGrid(element, raw, labels());
        }}
        style={() => {
          version();
          return { width: `min(100%, ${raw.columns * 2.5}rem)` };
        }}
        onPointerDown={(event) => {
          const at = placing() && cellAt(event);
          if (placing()) return at && toggleToken(at.x, at.y);
          event.currentTarget.setPointerCapture(event.pointerId);
          paint(event);
        }}
        onPointerMove={(event) => !placing() && event.buttons && paint(event)}
        onPointerUp={stopPainting}
        onPointerCancel={stopPainting}
      />
      <p class="hint">
        Choisis un pinceau, puis clique ou glisse sur les cases. Les chiffres
        indiquent la hauteur, les croix les cases bloquées. Nomme les éléments
        comme tu veux les voir dessinés : plancher, sol métallique, grosse
        caisse, cuve… Pour placer un départ de joueur (rond cyan numéroté) ou
        une créature (rond rouge), clique une case praticable ; reclique pour
        retirer le jeton.
      </p>

      <label class="level-description">
        Lieu et ambiance, pour le rendu
        <textarea
          rows={2}
          value={level.description}
          maxLength={1000}
          placeholder="Étage de bureaux d’une tour corporatiste, nuit, néons bleus…"
          onInput={(event) => {
            level.description = event.currentTarget.value;
            changed();
          }}
        />
      </label>

      <div class="level-images">
        <figure>
          <canvas
            ref={(element) => {
              guide = element;
              drawGuide(element, raw);
            }}
          />
          <figcaption>Schéma envoyé au rendu</figcaption>
        </figure>
        <figure>
          <If
            when={() => level.render}
            fallback={<div class="render-empty">Pas encore de rendu</div>}
          >
            <MapView scenarioId={scenarioId} level={level} version={version} />
          </If>
          <figcaption>
            <button
              class="button"
              type="button"
              disabled={() => !!status() && !status()!.error}
              onClick={render}
            >
              {() =>
                status() && !status()!.error
                  ? "Rendu en cours…"
                  : level.render
                    ? "Relancer le rendu"
                    : "Lancer le rendu"
              }
            </button>
            <span role="status">
              {() =>
                status()?.error ??
                (status()
                  ? "Une à deux minutes ; tu peux continuer à éditer."
                  : "")
              }
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/**
 * Grille vue de dessus : couleur de l’élément, hauteur, croix si bloquée,
 * puis les jetons : départs numérotés, créatures par leurs initiales.
 */
function drawGrid(
  canvas: HTMLCanvasElement,
  level: MapLevel,
  { firstStart, name }: { firstStart: number; name: (id: string) => string },
) {
  canvas.width = level.columns * gridCell;
  canvas.height = level.rows * gridCell;
  const context = canvas.getContext("2d")!;
  context.font = `600 ${gridCell * 0.45}px system-ui, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  level.cells.forEach(({ height, walkable, element }, index) => {
    const x = (index % level.columns) * gridCell;
    const y = Math.floor(index / level.columns) * gridCell;
    context.fillStyle = elementColors[element] ?? elementColors[0];
    context.fillRect(x, y, gridCell, gridCell);
    context.strokeStyle = "rgb(0 0 0 / 0.45)";
    context.lineWidth = 1;
    context.strokeRect(x + 0.5, y + 0.5, gridCell - 1, gridCell - 1);
    if (!walkable) {
      context.strokeStyle = "#ff2d4f";
      context.lineWidth = 2.5;
      context.beginPath();
      context.moveTo(x + 6, y + 6);
      context.lineTo(x + gridCell - 6, y + gridCell - 6);
      context.moveTo(x + gridCell - 6, y + 6);
      context.lineTo(x + 6, y + gridCell - 6);
      context.stroke();
    }
    if (height) {
      context.fillStyle = "#fff";
      context.strokeStyle = "#000";
      context.lineWidth = 3;
      context.strokeText(String(height), x + gridCell / 2, y + gridCell / 2);
      context.fillText(String(height), x + gridCell / 2, y + gridCell / 2);
    }
  });
  let start = firstStart;
  context.font = `700 ${gridCell * 0.32}px system-ui, sans-serif`;
  for (const token of level.tokens) {
    const [x, y] = [(token.x + 0.5) * gridCell, (token.y + 0.5) * gridCell];
    context.beginPath();
    context.arc(x, y, gridCell * 0.38, 0, 2 * Math.PI);
    context.fillStyle = token.kind === "start" ? "#37e6f0" : "#ff2d4f";
    context.fill();
    context.lineWidth = 2;
    context.strokeStyle = "#000";
    context.stroke();
    context.fillStyle = token.kind === "start" ? "#000" : "#fff";
    const label =
      token.kind === "start"
        ? String(++start)
        : name(token.creature)
            .split(/[\s’'-]+/)
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    context.fillText(label, x, y);
  }
}
