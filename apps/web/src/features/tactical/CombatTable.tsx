import { orderedHudOptions } from "./hud-options";
import { combatView } from "./combat-view";
import {
  basicAction,
  basicActionArt,
  type BasicAction,
} from "../keywords/basic-actions";
import {
  $,
  batch,
  For,
  If,
  store,
  tick,
  untrack,
  useCleanup,
  useEffect,
  useMemo,
  type Observable,
} from "@gin-quin/voby";
import { cursorCss } from "../../assets/cursors";
import slotIcons from "../../assets/sheet-slots.webp";
import statIcons from "../../assets/sheet-stats.webp";
import portraits from "../../../../../content/rulebook/bestiary-portraits.json";
import * as engine from "../../../../../packages/game/src/combat";
import type {
  Catalogs,
  Combat,
  Combatant,
  LogEntry,
  Option,
  Side,
} from "../../../../../packages/game/src/combat";
import type { Scene } from "../../../../../packages/game/src/scenario";
import { statuses } from "../../../../../packages/game/src/shared/registry";
import { Select } from "../../components/Select";
import { Stepper } from "../../components/Stepper";
import { confirmAction } from "../../components/confirm";
import {
  loadCombatCatalogs,
  type CombatPreviewCatalogs,
} from "../../lib/catalogs";
import { showSheet, type SheetCharacter } from "../characters/CharacterSheet";
import { atlasCell } from "../../components/atlas";
import { LineIcon } from "../../components/LineIcon";
import { ActionPoint, ReactionPoint } from "../../components/Points";
import { optionExpress, type ExpressCard } from "../keywords/express";
import { gameText } from "../../components/game-text";
import { explain } from "../keywords/popovers";
import { useKeywordScope } from "../keywords/useKeywordScope";
import { mediaUrl } from "../scenarios/MediaCatalog";
import {
  cellLift,
  cellsPath,
  cellTop,
  cellUnder,
  drawGuide,
  gridPaths,
  mapLayout,
  movementTrail,
} from "../scenarios/combat-map";
import { fakePlayers, type FakePlayer } from "../scenarios/fake-players";
import { spellAttackSounds, invocationSound } from "./spell-sounds";
import { combatAudio, muted } from "./sounds";
import {
  contactTime,
  isGun,
  contactSound,
  strikeDuration,
  isMeleeStyle,
  departures,
  type AttackStyle as Style,
} from "./combat-cues";
import {
  drawField,
  drawStrike,
  fieldDuration,
  type FieldEffect,
  type Point,
} from "./combat-fx";
import { diceEnabled, toggleDice } from "./CombatRolls";
import "./tactical.css";

type CombatScene = Extract<Scene, { kind: "combat" }>;
type AttackOption = Extract<Option, { kind: "attack" }>;

/** Effets visuels que le MJ joue sur une case. */
const effectKinds = {
  explosion: "Explosion",
  fire: "Flammes",
  shock: "Décharge",
  smoke: "Fumée",
  heal: "Soin",
} as const;
type EffectKind = keyof typeof effectKinds;

interface Effect {
  id: number;
  started: number;
  level: string;
  x: number;
  y: number;
  kind: EffectKind | "damage" | "gain" | "miss" | Style;
  text?: string;
  /** Attaque : case de l’attaquant, et si elle touche. */
  from?: { x: number; y: number };
  hit?: boolean;
  deflect?: boolean;
}

/** Ce qu’un clic sur la carte fera. */
type Mode =
  | { kind: "move" }
  | { kind: "option"; option: string }
  | { kind: "add"; creature: string; side: Side }
  | { kind: "damage" | "heal" | "remove" }
  | { kind: "effect"; effect: EffectKind }
  | { kind: "teleport"; id?: string };

/** État de la table d’un aperçu : combat, sélection, outil du MJ. */
export interface Table {
  scenarioId: string;
  scene: CombatScene;
  catalogs?: CombatPreviewCatalogs;
  combat: Observable<Combat | undefined>;
  failed: Observable<boolean>;
  /** Personnage dont le HUD est ouvert. */
  selected: Observable<string | undefined>;
  /** Personnage analysé : survolé, sinon sélectionné. */
  hovered: Observable<string | undefined>;
  mode: Observable<Mode | undefined>;
  /** Dégâts ou soins du MJ. */
  amount: Observable<number>;
  error: Observable<string | undefined>;
  effects: Effect[];
  audio?: ReturnType<typeof combatAudio>;
  rolls: Observable<LogEntry[]>;
}

/**
 * Personnages du combat : les faux joueurs sur les départs, dans l’ordre (à
 * défaut, sur les premières cases libres), puis les créatures posées.
 */
function setup(scene: CombatScene, catalogs: Catalogs): Combat {
  const levels = store.unwrap(scene).levels;
  const c = engine.createCombat(
    levels.map(({ id, columns, rows, cells }) => ({
      id,
      columns,
      rows,
      cells,
    })),
    [],
  );
  const starts = levels.flatMap((level) =>
    level.tokens.flatMap((token) =>
      token.kind === "start"
        ? [{ level: level.id, x: token.x, y: token.y }]
        : [],
    ),
  );
  for (const level of levels)
    for (const token of level.tokens) {
      const definition =
        token.kind === "creature" && catalogs.bestiary[token.creature];
      if (definition)
        c.combatants.push(
          engine.creatureCombatant(definition, {
            id: token.id,
            level: level.id,
            x: token.x,
            y: token.y,
          }),
        );
    }
  fakePlayers.forEach((player, index) => {
    const at = starts[index] ?? firstFree(c);
    if (at && engine.isFree(c, at.level, at.x, at.y))
      c.combatants.push(
        engine.characterCombatant(player, catalogs, { id: player.id, ...at }),
      );
  });
  return c;
}
function firstFree(c: Combat) {
  for (const level of c.levels)
    for (let y = 0; y < level.rows; y++)
      for (let x = 0; x < level.columns; x++)
        if (engine.isFree(c, level.id, x, y)) return { level: level.id, x, y };
}

export function createTable(scenarioId: string, scene: CombatScene): Table {
  const table: Table = {
    scenarioId,
    scene,
    combat: $<Combat>(),
    failed: $(false),
    selected: $<string>(),
    hovered: $<string>(),
    mode: $<Mode>(),
    amount: $(3),
    error: $<string>(),
    effects: store<Effect[]>([]),
    rolls: $<LogEntry[]>([]),
  };
  loadCombatCatalogs().then(
    (catalogs) => {
      table.catalogs = catalogs;
      reset(table);
    },
    () => table.failed(true),
  );
  return table;
}
/** Remet la scène dans son placement initial. */
function reset(table: Table) {
  batch(() => {
    table.combat(store(setup(table.scene, table.catalogs!)));
    table.mode(undefined);
    table.selected(undefined);
    table.hovered(undefined);
    table.error(undefined);
    table.effects.splice(0);
    table.rolls([]);
  });
}

let errorTimer: ReturnType<typeof setTimeout> | undefined;
/** Applique une règle ; son refus s’affiche quelques secondes. */
function run(table: Table, action: (c: Combat) => void): boolean {
  const c = table.combat();
  if (!c) return false;
  // `batch` est asynchrone : une erreur levée dedans deviendrait une promesse
  // rejetée. L’action s’exécute tout de suite, on l’attrape donc à l’intérieur.
  let refusal: Error | undefined;
  batch(() => {
    try {
      action(c);
    } catch (cause) {
      refusal = cause as Error;
    }
  });
  table.error(refusal?.message);
  clearTimeout(errorTimer);
  if (refusal) errorTimer = setTimeout(() => table.error(undefined), 4000);
  return !refusal;
}

let effectIds = 0;
function play(table: Table, effect: Omit<Effect, "id" | "started">) {
  const id = ++effectIds;
  table.effects.push({ ...effect, id, started: performance.now() });
  const duration = Object.hasOwn(fieldDuration, effect.kind)
    ? fieldDuration[effect.kind as FieldEffect]
    : effect.from
      ? strikeDuration
      : 1400;
  setTimeout(() => drop(table, id), duration);
}
function drop(table: Table, id: number) {
  const index = table.effects.findIndex((fx) => fx.id === id);
  if (index >= 0) table.effects.splice(index, 1);
}

/** Carte du catalogue d’une option ; l’attaque d’une créature porte l’ID de son arme. */
function cardOf(table: Table, o: Option) {
  const catalogs = table.catalogs;
  if (!catalogs) return;
  return o.source
    ? catalogs[o.source.family][o.source.id]
    : catalogs.equipment[o.id];
}
const styles: Record<string, Style> = {
  blades: "blade",
  whips: "whip",
  impact: "blunt",
  unarmed: "fist",
  pistols: "pistol",
  "assault-rifles": "rifle",
  snipers: "sniper",
  crossbows: "bolt",
};
/** D’après la spécialisation de l’arme ; à défaut, sa portée. */
function styleOf(table: Table, o: AttackOption): Style {
  if (o.spell || table.catalogs?.spells[o.id]) return "spell";
  if (o.id === "mounted-smg" || o.id === "turret-machine-gun") return "rifle";
  if (o.id === "forearm-gun") return "pistol";
  const weapon = table.catalogs?.equipment[o.weapon ?? o.id];
  const pool =
    o.profile.pool.type === "calculated"
      ? o.profile.pool
      : weapon?.type === "weapon"
        ? weapon.attack.pool
        : undefined;
  return (
    (pool?.type === "calculated" && styles[pool.specializationId ?? ""]) ||
    (engine.isMelee(o)
      ? "blunt"
      : weapon?.type === "weapon"
        ? "pistol"
        : "spell")
  );
}

// ── Portraits ───────────────────────────────────────────────────────────────

/**
 * Visage d’une créature : carré dans le haut de sa case de planche, mis à
 * l’échelle par background-size/position en pourcentages.
 */
function face(art: {
  file: string;
  columns: number;
  rows: number;
  index: number;
}) {
  const sheet = portraits.find(({ file }) => file === art.file);
  if (!sheet) return {};
  const [w, h] = [sheet.width / art.columns, sheet.height / art.rows];
  const side = 0.72 * w;
  const x0 = (art.index % art.columns) * w + (w - side) / 2;
  const y0 = Math.floor(art.index / art.columns) * h + 0.03 * h;
  const [kx, ky] = [sheet.width / side, sheet.height / side];
  const at = (offset: number, k: number) =>
    k > 1 ? (offset / side / (k - 1)) * 100 : 0;
  return {
    backgroundImage: `url("/regles/images/${art.file}")`,
    backgroundSize: `${kx * 100}% ${ky * 100}%`,
    backgroundPosition: `${at(x0, kx)}% ${at(y0, ky)}%`,
  };
}
function Portrait({
  table,
  source,
}: {
  table: Table;
  source: Combatant["source"];
}) {
  if (source.kind === "player") {
    const player = fakePlayers.find(({ id }) => id === source.id);
    return (
      <img
        class="portrait"
        src={player?.portrait.src}
        style={{ objectPosition: player?.portrait.focus }}
        alt=""
      />
    );
  }
  const art = table.catalogs?.bestiary[source.id]?.illustration;
  return (
    <span class="portrait" style={art?.type === "atlas" ? face(art) : {}} />
  );
}

// ── Vue ─────────────────────────────────────────────────────────────────────

const percent = (value: number, total: number) => `${(value / total) * 100}%`;
/**
 * Attribut `data-*` présent seulement si la condition est vraie : Voby écrit
 * sinon `"false"`, que `[data-…]` sélectionnerait aussi.
 */
const on = (test: () => unknown) => () => (test() ? "" : undefined);
const ratio = (value: number, total: number) =>
  `${Math.max(0, Math.min(1, value / total)) * 100}%`;

/** Personnage dont le HUD est ouvert : un joueur n’a que le sien et ses invocations. */
function owner(table: Table, viewer: () => string | undefined) {
  const c = table.combat();
  if (!c) return;
  const selected = engine.find(c, table.selected() ?? "");
  const player = viewer();
  if (!player) return selected;
  return selected?.player === player ? selected : engine.find(c, player);
}
const controls = (x: Combatant, viewer: string | undefined) =>
  !viewer || x.player === viewer;
/** Une attaque attend sa cible : sa portée se marque en rouge. */
function attacking(table: Table, viewer: () => string | undefined) {
  const mode = table.mode();
  const me = mode?.kind === "option" && owner(table, viewer);
  return (
    !!me &&
    engine.activeOptions(me).find((o) => o.id === mode.option)?.kind ===
      "attack"
  );
}
const canMove = (c: Combat, x: Combatant) =>
  engine.canAct(c, x.id) &&
  engine.speed(x) > 0 &&
  !engine.has(x, "prone") &&
  (x.moves > 0 || x.actions > 0);

/**
 * Carte de combat d’une scène en aperçu : initiative, équipe, plateau,
 * analyse, journal et HUD. `viewer` : faux joueur qui regarde ; absent, le MJ.
 * Le MJ choisit le niveau regardé ; un joueur voit celui de son personnage.
 */
export function CombatStage({
  table,
  viewer,
  level,
}: {
  table: Table;
  viewer: () => string | undefined;
  level: Observable<string | undefined>;
}) {
  return () => {
    const c = table.combat();
    if (table.failed())
      return (
        <p class="combat-wait">Fiches indisponibles. Réessaie plus tard.</p>
      );
    if (!c) return <p class="combat-wait">Chargement des fiches…</p>;
    if (!c.levels.length)
      return <p class="combat-wait">Ajoute un niveau à ce combat.</p>;
    return untrack(() => (
      <Arena table={table} c={c} viewer={viewer} level={level} />
    ));
  };
}

function Arena({
  table,
  c,
  viewer,
  level,
}: {
  table: Table;
  c: Combat;
  viewer: () => string | undefined;
  level: Observable<string | undefined>;
}) {
  const audio = combatAudio();
  table.audio = audio;
  audio.prepare();
  useCleanup(() => {
    audio.dispose();
    table.audio = undefined;
  });
  const pan = (levelId: string, x: number) => {
    const level = c.levels.find((l) => l.id === levelId);
    return level ? (2 * x + 1) / level.columns - 1 : 0;
  };
  const view = useMemo(() => combatView(c, viewer(), level()));
  // Ne remonter le plateau (et le recentrer) que si le niveau change.
  const shown = useMemo(() => view().shown);
  // Le HUD suit le tour, la carte reste sur le niveau choisi par le MJ.
  const actor = useMemo(() => engine.current(c)?.id);
  useEffect(() => {
    const id = actor();
    const seat = viewer();
    untrack(() => {
      const x = id ? engine.find(c, id) : undefined;
      const kind = table.mode()?.kind;
      const aiming = !kind || kind === "move" || kind === "option";
      if (!x || !controls(x, seat)) {
        if (aiming) table.mode(undefined);
        return;
      }
      table.selected(x.id);
      if (aiming)
        table.mode(
          x.level === shown() && canMove(c, x) ? { kind: "move" } : undefined,
        );
    });
  });
  // Le journal anime la carte : attaques, PV gagnés ou perdus sur les jetons.
  const latest = $<LogEntry>();
  let seen = c.log.length;
  useEffect(() => {
    const fresh = c.log.slice(seen);
    seen = c.log.length;
    untrack(() => {
      const rolled = fresh.filter(
        (entry) => entry.roll && entry.dice?.some((pool) => pool.faces.length),
      );
      if (rolled.length) {
        latest(rolled.at(-1));
        if (diceEnabled()) {
          const animated = rolled.filter(
            (entry) => entry.roll?.kind !== "initiative",
          );
          if (animated.length) table.rolls((queue) => [...queue, ...animated]);
        }
      }
      // Un bruitage par attaque, même si elle vise plusieurs cibles.
      const heard = new Set<string>();

      const contactDelays = new Map<string, number>();
      for (const entry of fresh) {
        const movement = entry.movement;
        if (movement && movement.level === shown()) {
          const floor = table.scene.levels.find((l) => l.id === movement.level);
          if (floor) {
            let previous = movement.startHeight;
            const beat = movement.sprint ? 100 : 130;
            movement.path.forEach(([x, y], i) => {
              const tile = floor.cells[y * floor.columns + x]!;
              const surface =
                floor.elements.find((e) => e.id === tile.element)?.name ?? "";
              const wet = /\b(eau|flaques?|water)\b/i.test(surface);
              audio.play(
                wet ? "water" : tile.height < previous ? "landing" : "step",
                i * beat,
                pan(floor.id, x),
              );
              previous = tile.height;
            });
            if (movement.path.length > 1)
              audio.play(
                "stop",
                movement.path.length * beat,
                pan(floor.id, movement.path.at(-1)![0]),
              );
          }
        }
        const g = entry.gesture;
        if (g && g.level === shown()) {
          const actor = engine.find(c, g.actor);
          const weapons = actor
            ? engine
                .activeOptions(actor)
                .filter(
                  (o): o is AttackOption =>
                    o.kind === "attack" && !o.spell && !!o.weapon,
                )
            : [];
          const voice =
            actor?.source.kind === "player" ||
            (actor &&
              table.catalogs?.bestiary[actor.source.id]?.creatureType ===
                "person");
          const at = contactDelays.get(g.actor) ?? 0;
          const balance = pan(g.level, g.x);
          if (g.kind === "aim") {
            if (weapons.some((o) => styleOf(table, o) === "sniper"))
              audio.play("scope", 0, balance);
          } else if (g.kind === "draw") {
            audio.play(
              weapons.some((o) => styleOf(table, o) === "blade")
                ? "drawBlade"
                : "draw",
              0,
              balance,
            );
          } else if (g.kind === "pain" || g.kind === "death") {
            if (voice) audio.play(g.kind, at + 35, balance);
          } else
            audio.play(g.kind, at + (g.kind === "collapse" ? 160 : 0), balance);
        }
        const x = entry.target && engine.find(c, entry.target);
        if (x && entry.amount) {
          play(table, {
            level: x.level,
            x: x.x,
            y: x.y,
            kind: entry.amount < 0 ? "damage" : "gain",
            text: entry.amount > 0 ? `+${entry.amount}` : String(entry.amount),
          });
          if (entry.amount > 0) {
            play(table, { level: x.level, x: x.x, y: x.y, kind: "heal" });
            if (x.level === shown() && !heard.has("heal"))
              audio.play("mend", 120, pan(x.level, x.x));
            heard.add("heal");
          }
        }
        const { strike } = entry;
        const a = strike && engine.find(c, strike.attacker);
        const o = a?.options.find(({ id }) => id === strike!.option);
        if (!strike || !a || o?.kind !== "attack") continue;
        const style = styleOf(table, o);
        const where = { level: a.level, x: strike.x, y: strike.y };
        const deflect =
          isGun(style) &&
          (strike.impact === "metal" ||
            strike.impact === "armor" ||
            strike.impact === "weapon");
        play(table, {
          ...where,
          kind: style,
          from: { x: a.x, y: a.y },
          hit: strike.hit,
          deflect,
        });
        if (!strike.hit) play(table, { ...where, kind: "miss", text: "Raté" });
        if (a.level !== shown()) continue;
        const key = a.id + "/" + o.id;
        const balance = pan(a.level, strike.x);
        const contact = contactTime[style];
        if (strike.target) contactDelays.set(strike.target, contact);
        const cues =
          style === "spell"
            ? spellAttackSounds(o.id)
            : ({
                cast: style,
                impact: contactSound(style, strike.hit, strike.impact),
              } as const);
        // Une seule décharge magique au premier contact réussi d’une zone.
        const magicImpact = key + "/impact";
        const playContact =
          style !== "spell" || (strike.hit && !heard.has(magicImpact));
        for (const delay of departures(style)) {
          if (!heard.has(key)) {
            audio.play(cues.cast, delay, pan(a.level, a.x));
            if (isGun(style))
              audio.play("shell", delay + 195, pan(a.level, a.x));
          }
          if (cues.impact && playContact)
            audio.play(cues.impact, delay + contact, balance);
        }
        if (style === "spell" && playContact) heard.add(magicImpact);
        if (deflect) audio.play("ricochet", contact + 32, balance);
        heard.add(key);
      }
    });
  });
  return (
    <div
      class="arena"
      onPointerDown={audio.unlock}
      onKeyDown={audio.unlock}
      data-gm={on(() => !viewer())}
      // Les actions du HUD s’expliquent en infobulle, comme les termes du livre.
      ref={useKeywordScope("combat", { automatic: false })}
      style={{
        "--slot-icons": `url("${slotIcons}")`,
        "--stat-icons": `url("${statIcons}")`,
      }}
    >
      <div class="combat-brief">
        <strong>
          {() =>
            c.phase === "fight"
              ? `Round ${c.round}`
              : c.phase === "over"
                ? "Terminé"
                : "Préparation"
          }
        </strong>
        <span>
          <LineIcon name="next" /> {() => table.scene.title || "Rencontre"}
        </span>
        {() => {
          const x = view().elsewhere;
          if (!x) return;
          const floor = table.scene.levels.find(({ id }) => id === x.level);
          return (
            <button
              type="button"
              onClick={() => {
                level(x.level);
                table.hovered(undefined);
                table.selected(x.id);
                table.mode(canMove(c, x) ? { kind: "move" } : undefined);
              }}
            >
              Voir le tour · {floor?.name || "Sans nom"}
            </button>
          );
        }}
      </div>
      <Initiative table={table} c={c} viewer={viewer} />
      <div class="arena-board">
        {() => {
          const id = shown();
          return untrack(() => (
            <Board table={table} c={c} levelId={id} viewer={viewer} />
          ));
        }}
        {/* Seulement les repères que la carte dessine vraiment. */}
        <ul class="board-legend" aria-label="Légende">
          <li>
            <LineIcon name="select" /> Sélection
          </li>
          <li data-mark={() => (attacking(table, viewer) ? "range" : "near")}>
            {() =>
              table.mode()?.kind === "option"
                ? "Portée"
                : table.mode()?.kind === "add" ||
                    table.mode()?.kind === "teleport"
                  ? "Case libre"
                  : "1er déplacement"
            }
          </li>
          <If when={() => !table.mode() || table.mode()?.kind === "move"}>
            <li data-mark="far">2e déplacement</li>
          </If>
          <li data-mark="zone">Zone d’effet</li>
          <If when={() => !viewer()}>
            <li data-mark="blocked">Case bloquée</li>
          </If>
        </ul>
        {() =>
          !diceEnabled() &&
          latest()?.roll && (
            <div class="roll-receipt" role="status">
              <span>{latest()!.roll!.action}</span>
              <strong>{gameText(latest()!.roll!.result)}</strong>
            </div>
          )
        }
        <Decision table={table} c={c} viewer={viewer} />
        <p class="arena-error" role="alert">
          {table.error}
        </p>
      </div>
      <aside class="arena-side">
        <Analysis table={table} c={c} viewer={viewer} />
      </aside>
      <Hud table={table} c={c} viewer={viewer} shown={shown} />
    </div>
  );
}

function Initiative({
  table,
  c,
  viewer,
}: {
  table: Table;
  c: Combat;
  viewer: () => string | undefined;
}) {
  return (
    <div class="initiative" aria-label="Ordre d’initiative">
      <span class="initiative-label">Initiative</span>
      {/* Avant le combat, pas encore d’ordre : la liste sert à choisir qui placer. */}
      <ol>
        <For
          values={() =>
            c.phase === "setup" ? c.combatants.map(({ id }) => id) : c.order
          }
        >
          {(id) => {
            const x = () => engine.find(c, id);
            return (
              <If when={x}>
                <li
                  data-side={() => x()?.side}
                  data-turn={on(() => engine.current(c)?.id === id)}
                  data-selected={on(() => owner(table, viewer)?.id === id)}
                  data-down={on(() => !!x() && !engine.up(x()!))}
                >
                  <button
                    type="button"
                    aria-label={() => x()?.name}
                    aria-current={() =>
                      engine.current(c)?.id === id ? "step" : undefined
                    }
                    title={() =>
                      c.phase === "setup"
                        ? x()?.name
                        : `${x()?.name} · Initiative ${x()?.initiative}`
                    }
                    onClick={() => select(table, c, id, viewer())}
                    onPointerEnter={() => table.hovered(id)}
                    onPointerLeave={() => table.hovered(undefined)}
                  >
                    <Portrait table={table} source={x()!.source} />
                    <If when={() => c.phase !== "setup"}>
                      <span class="initiative-score">
                        {() => x()?.initiative}
                      </span>
                    </If>
                  </button>
                </li>
              </If>
            );
          }}
        </For>
      </ol>
      {() =>
        c.phase === "setup" ? (
          <span class="initiative-hint">
            {viewer()
              ? "Le MJ place les personnages."
              : "Place les personnages, puis démarre le combat."}
          </span>
        ) : null
      }
      <div class="initiative-controls">
        <span class="initiative-round">
          {() =>
            c.phase === "fight"
              ? `Round ${c.round}`
              : c.phase === "over"
                ? "Terminé"
                : ""
          }
        </span>
        <button
          type="button"
          class="combat-dice-toggle"
          aria-pressed={diceEnabled}
          title="Afficher les lancers de dés en 3D"
          onClick={toggleDice}
        >
          <LineIcon name="dice" /> Dés 3D
        </button>
        <button
          type="button"
          class="sound-toggle"
          aria-label="Bruitages"
          aria-pressed={() => !muted()}
          title={() =>
            muted() ? "Activer les bruitages" : "Couper les bruitages"
          }
          onClick={() => {
            muted(!muted());
            if (muted()) table.audio?.silence();
            else table.audio?.unlock();
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 9h4l5-4v14l-5-4H3z" />
            {() =>
              muted() ? (
                <path d="m16 9 5 6m0-6-5 6" />
              ) : (
                <path d="M15.5 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />
              )
            }
          </svg>
        </button>
      </div>
    </div>
  );
}

/** Le MJ ouvre n’importe quel HUD ; un joueur, le sien et ceux de ses invocations. */
function select(
  table: Table,
  c: Combat,
  id: string,
  viewer: string | undefined,
) {
  const x = engine.find(c, id);
  if (x && controls(x, viewer)) {
    if (owner(table, () => viewer)?.id !== id) table.mode(undefined);
    table.selected(id);
  }
  table.hovered(id);
}

// ── Plateau ─────────────────────────────────────────────────────────────────

/** Zoom du plateau : 1 montre toute la carte, au-delà elle défile. */
const zoomRange = { min: 1, max: 3, step: 1.25 };
/** Gardé d’un niveau et d’un aperçu à l’autre. */
const zoom = $(1.3);

/** Réticule sur la case visée : libre, sur une cible, sur un allié à soigner, hors d’atteinte. */
type Aim = "free" | "foe" | "ally" | "none";

function Board({
  table,
  c,
  levelId,
  viewer,
}: {
  table: Table;
  c: Combat;
  levelId: string;
  viewer: () => string | undefined;
}) {
  const level = table.scene.levels.find(({ id }) => id === levelId)!;
  const raw = store.unwrap(level);
  const layout = mapLayout(raw.columns, raw.rows);
  const paths = gridPaths(raw, layout);
  const image = () => {
    if (level.render) return mediaUrl(table.scenarioId, level.render);
    const canvas = document.createElement("canvas");
    drawGuide(canvas, raw, layout, true);
    return canvas.toDataURL();
  };
  const hover = $<{ x: number; y: number }>();
  const index = (x: number, y: number) => y * raw.columns + x;
  const center = (x: number, y: number): Point => {
    const top = cellTop(raw, layout, x, y);
    return [top.left + layout.cell / 2, top.top + layout.depth / 2];
  };

  // La recherche de chemin dépend du terrain, des personnages et de leurs
  // ressources. Le survol ne fait que lire la route déjà calculée.
  const range = useMemo(() => {
    const mode = table.mode();
    const near: number[] = [];
    const far: number[] = [];
    let routes: Map<number, engine.Reach> | undefined;
    let option: Option | undefined;
    const me = owner(table, viewer);
    const acting = me && me.level === levelId && engine.canAct(c, me.id);
    if (acting && mode?.kind === "move") {
      routes = engine.reachable(c, me.id);
      // Couleur du déplacement du tour : premier, ou second, même quand le
      // premier n’est pas épuisé (déplacement case par case).
      for (const [cell, step] of routes)
        (me.moveActions + step.actions <= 1 ? near : far).push(cell);
    }
    if (acting && mode?.kind === "option")
      option = engine.activeOptions(me).find((o) => o.id === mode.option);

    const free =
      option?.kind === "summon" ||
      mode?.kind === "add" ||
      (mode?.kind === "teleport" && mode.id);
    if (free || option) {
      for (let y = 0; y < raw.rows; y++)
        for (let x = 0; x < raw.columns; x++) {
          const cell = index(x, y);
          if (
            free
              ? engine.isFree(c, levelId, x, y)
              : raw.cells[cell]!.walkable &&
                engine.inReach(c, me!, option!, x, y)
          )
            near.push(cell);
        }
    }
    return {
      near: cellsPath(raw, layout, near),
      far: cellsPath(raw, layout, far),
      cells: new Set(near),
      routes,
      option,
      me,
    };
  });
  const marks = useMemo(() => {
    const at = hover();
    const mode = table.mode();
    let aim: Aim = "none";
    let zone = "";
    let path = "";
    let actions: number | undefined;
    if (mode && at) {
      const cell = index(at.x, at.y);
      const { routes, cells, me, option } = range();
      const someone = engine.occupant(c, levelId, at.x, at.y);
      if (cells.has(cell)) aim = "free";
      if (mode.kind === "move") {
        const route = routes?.get(cell);
        if (route && me) {
          aim = "free";
          actions = route.actions;
          path = movementTrail(raw, layout, me, route.path);
        }
      } else if (option?.kind === "attack" && me) {
        try {
          const area = (engine.zoneOf(c, me, option, at.x, at.y) ?? [])
            .filter(
              ([x, y]) => x >= 0 && y >= 0 && x < raw.columns && y < raw.rows,
            )
            .map(([x, y]) => index(x, y));
          zone = cellsPath(raw, layout, area);
          if (engine.targetsOf(c, me, option, at.x, at.y).length) aim = "foe";
        } catch {
          // Aucune cible valide sur cette case.
        }
      } else if (mode.kind === "effect") {
        zone = cellsPath(raw, layout, [cell]);
        aim = "free";
      } else if (someone) {
        if (
          mode.kind === "heal" ||
          (option?.kind === "heal" && cells.has(cell))
        )
          aim = "ally";
        else if (
          mode.kind === "damage" ||
          mode.kind === "remove" ||
          (mode.kind === "teleport" && !mode.id)
        )
          aim = "foe";
      }
    }
    return { aim, zone, path, actions };
  });
  const hatch = `blocked-${levelId}`;

  function locate(event: MouseEvent) {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    return cellUnder(
      raw,
      layout,
      ((event.clientX - box.left) / box.width) * layout.width,
      ((event.clientY - box.top) / box.height) * layout.height,
    );
  }

  let scroller: HTMLDivElement | undefined;
  let board: HTMLDivElement | undefined;
  /**
   * Zoom en gardant le point (x, y) de l’écran sur le même endroit de la carte.
   * Le plateau change de taille, sans `transform` : images et traits sont
   * redessinés à la résolution affichée.
   */
  function zoomTo(value: number, x?: number, y?: number) {
    const next = Math.min(zoomRange.max, Math.max(zoomRange.min, value));
    if (!scroller || !board || next === zoom()) return;
    const view = scroller.getBoundingClientRect();
    x ??= view.left + view.width / 2;
    y ??= view.top + view.height / 2;
    const before = board.getBoundingClientRect();
    const fx = (x - before.left) / before.width;
    const fy = (y - before.top) / before.height;
    zoom(next);
    tick(); // Appliquer la nouvelle taille avant de la mesurer.
    const after = board.getBoundingClientRect();
    scroller.scrollLeft += after.left + fx * after.width - x;
    scroller.scrollTop += after.top + fy * after.height - y;
  }

  return (
    <div class="board-frame">
      <div
        class="board-scroll"
        ref={(element) => {
          scroller = element;
          // Pincement du pavé tactile ou Ctrl/⌘ + molette ; la molette seule
          // fait défiler. Écouteur non passif pour bloquer le zoom de la page.
          element.addEventListener(
            "wheel",
            (event) => {
              if (!event.ctrlKey && !event.metaKey) return;
              event.preventDefault();
              zoomTo(
                zoom() * Math.exp(-event.deltaY * 0.01),
                event.clientX,
                event.clientY,
              );
            },
            { passive: false },
          );
          // Clic milieu maintenu : la carte suit la souris. Bloquer le
          // défilement automatique du navigateur (Windows, Linux).
          element.addEventListener("pointerdown", (event) => {
            if (event.button !== 1) return;
            event.preventDefault();
            element.setPointerCapture(event.pointerId);
            element.dataset.panning = "";
            let [x, y] = [event.clientX, event.clientY];
            const move = (next: PointerEvent) => {
              element.scrollLeft -= next.clientX - x;
              element.scrollTop -= next.clientY - y;
              [x, y] = [next.clientX, next.clientY];
            };
            const stop = () => {
              delete element.dataset.panning;
              element.removeEventListener("pointermove", move);
            };
            element.addEventListener("pointermove", move);
            element.addEventListener("lostpointercapture", stop, {
              once: true,
            });
          });
          // Ouvrir au centre de la carte.
          requestAnimationFrame(() => {
            element.scrollLeft =
              (element.scrollWidth - element.clientWidth) / 2;
            element.scrollTop =
              (element.scrollHeight - element.clientHeight) / 2;
          });
        }}
      >
        <div
          ref={(element) => {
            board = element;
          }}
          class="board"
          data-mode={() => table.mode()?.kind}
          data-attack={on(() => attacking(table, viewer))}
          style={() => {
            // Pointeur du joueur dont le HUD est ouvert (ou de son invocation).
            const x = owner(table, viewer);
            const id = x?.source.kind === "player" ? x.source.id : x?.player;
            const player = fakePlayers.find((p) => p.id === id);
            return {
              aspectRatio: `${layout.width} / ${layout.height}`,
              "--ratio": String(layout.width / layout.height),
              "--zoom": String(zoom()),
              "--cursor": cursorCss(player?.cursor),
            };
          }}
          onPointerMove={(event) => {
            const at = locate(event);
            const was = hover();
            if (at?.x !== was?.x || at?.y !== was?.y) hover(at);
          }}
          onPointerLeave={() => hover(undefined)}
          onClick={(event) => {
            const at = locate(event);
            if (at) click(table, c, levelId, at.x, at.y, viewer());
          }}
        >
          <img src={image()} alt="" draggable={false} />
          <svg
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id={hatch}
                patternUnits="userSpaceOnUse"
                width="14"
                height="14"
              >
                <rect width="14" height="14" fill="rgb(255 42 100 / 0.1)" />
                <path
                  d="M-1 1l2-2M0 14 14 0m-1 15 2-2"
                  stroke="rgb(255 61 108 / 0.55)"
                />
              </pattern>
            </defs>
            <path
              class="map-blocked"
              d={paths.blocked}
              style={{ fill: `url(#${hatch})` }}
            />
            <path class="map-grid" d={paths.walkable} />
            <path class="mark-far" d={() => range().far} />
            <path class="mark-near" d={() => range().near} />
            <path class="mark-zone" d={() => marks().zone} />
            <path
              class="mark-lift"
              d={() => {
                const at = table.mode() && hover();
                return at ? cellLift(raw, layout, at.x, at.y) : "";
              }}
            />
            <polyline class="mark-path-glow" points={() => marks().path} />
            <polyline class="mark-path" points={() => marks().path} />
          </svg>
          <For values={() => c.combatants.filter((x) => x.level === levelId)}>
            {(x) => (
              <Token
                table={table}
                c={c}
                x={x}
                viewer={viewer}
                center={center}
                place={() => {
                  const [cx, cy] = center(x.x, x.y);
                  return {
                    left: percent(cx, layout.width),
                    top: percent(cy, layout.height),
                    width: percent(layout.cell * 0.85, layout.width),
                    // Les rangées de devant recouvrent celles du fond.
                    zIndex: String(10 + x.y),
                  };
                }}
                onHover={() => hover({ x: x.x, y: x.y })}
              />
            )}
          </For>
          <For
            values={() =>
              table.effects.filter((fx) => fx.level === levelId && fx.text)
            }
          >
            {(fx) => {
              const top = cellTop(raw, layout, fx.x, fx.y);
              return (
                <span
                  class={`fx fx-${fx.kind}`}
                  style={{
                    left: percent(top.left + layout.cell / 2, layout.width),
                    top: percent(top.top + layout.depth / 2, layout.height),
                    width: percent(layout.cell, layout.width),
                  }}
                  onAnimationEnd={(event) => {
                    if (event.target === event.currentTarget)
                      drop(table, fx.id);
                  }}
                >
                  {fx.text}
                </span>
              );
            }}
          </For>
          <BoardEffects
            table={table}
            levelId={levelId}
            width={layout.width}
            height={layout.height}
            unit={layout.cell}
            center={center}
          />
          {/* Le réticule encadre la case visée, sous le vrai pointeur. */}
          <If when={() => !!table.mode() && !!hover()}>
            <span
              class="reticle"
              data-aim={() => marks().aim}
              style={() => {
                const at = hover()!;
                const top = cellTop(raw, layout, at.x, at.y);
                return {
                  left: percent(top.left + layout.cell / 2, layout.width),
                  top: percent(top.top + layout.depth / 2, layout.height),
                  width: percent(layout.cell * 0.9, layout.width),
                  aspectRatio: `${layout.cell} / ${layout.depth}`,
                };
              }}
            >
              <LineIcon name="select" />
              <If when={() => table.mode()?.kind === "option"}>
                <LineIcon name="range" />
              </If>
              {() =>
                marks().actions !== undefined && (
                  <small>{marks().actions} PA</small>
                )
              }
            </span>
          </If>
        </div>
      </div>
      <div class="board-zoom" role="group" aria-label="Zoom de la carte">
        <button
          type="button"
          aria-label="Dézoomer"
          title="Dézoomer (Ctrl/⌘ + molette)"
          disabled={() => zoom() <= zoomRange.min}
          onClick={() => zoomTo(zoom() / zoomRange.step)}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Voir toute la carte"
          title="Voir toute la carte"
          disabled={() => zoom() <= zoomRange.min}
          onClick={() => zoomTo(zoomRange.min)}
        >
          <LineIcon name="reset" />
        </button>
        <button
          type="button"
          aria-label="Zoomer"
          title="Zoomer (Ctrl/⌘ + molette)"
          disabled={() => zoom() >= zoomRange.max}
          onClick={() => zoomTo(zoom() * zoomRange.step)}
        >
          +
        </button>
      </div>
    </div>
  );
}
/** Une seule surface transparente par niveau, redessinée uniquement pendant les effets. */
function BoardEffects({
  table,
  levelId,
  width,
  height,
  unit,
  center,
}: {
  table: Table;
  levelId: string;
  width: number;
  height: number;
  unit: number;
  center: (x: number, y: number) => Point;
}) {
  const canvas = document.createElement("canvas");
  canvas.className = "board-fx";
  canvas.setAttribute("aria-hidden", "true");
  const brush = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    const events = table.effects.filter(
      (fx) => fx.level === levelId && !fx.text,
    );
    if (!brush) return;
    let frame = 0;
    function draw(now: number) {
      const c = brush!;
      c.resetTransform();
      c.clearRect(0, 0, canvas.width, canvas.height);
      if (!events.length) return;
      // Plateau zoomé : au plus ~16 Mpx, limite sûre de tous les navigateurs.
      const ratio = Math.min(
        2,
        window.devicePixelRatio || 1,
        Math.sqrt(16e6 / (canvas.clientWidth * canvas.clientHeight || 1)),
      );
      const w = Math.round(canvas.clientWidth * ratio),
        h = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      c.setTransform(w / width, 0, 0, h / height, 0, 0);
      let active = false;
      for (const fx of events) {
        const age = Math.max(0, now - fx.started);
        const life = fx.from
          ? strikeDuration
          : fieldDuration[fx.kind as FieldEffect];
        if (age >= life) continue;
        active = true;
        const target = center(fx.x, fx.y);
        // En mouvement réduit, une seule pose immobile reste visible.
        if (fx.from) {
          const style = fx.kind as Style;
          drawStrike(
            c,
            style,
            center(fx.from.x, fx.from.y),
            target,
            unit,
            !!fx.hit,
            motion.matches ? contactTime[style] * 0.7 : age,
            fx.id,
            fx.deflect,
          );
        } else {
          drawField(
            c,
            fx.kind as FieldEffect,
            target,
            unit,
            motion.matches ? life * 0.35 : age,
            fx.id,
          );
        }
      }
      if (active && !motion.matches) frame = requestAnimationFrame(draw);
    }
    untrack(() => draw(performance.now()));
    useCleanup(() => cancelAnimationFrame(frame));
  });
  return canvas;
}

function Token({
  table,
  c,
  x,
  viewer,
  place,
  center,
  onHover,
}: {
  table: Table;
  c: Combat;
  x: Combatant;
  viewer: () => string | undefined;
  center: (x: number, y: number) => Point;
  place: () => Record<string, string>;
  onHover: () => void;
}) {
  // Le jeton glisse entre les positions successives.
  let last = { x: x.x, y: x.y };
  const walk = $(0.25);
  useEffect(() => {
    const next = { x: x.x, y: x.y };
    const steps = Math.min(
      5,
      Math.max(Math.abs(next.x - last.x), Math.abs(next.y - last.y)),
    );
    last = next;
    untrack(() => {
      // Garder la transition de placement pour les outils du MJ.
      if (!steps || c.phase !== "fight" || table.mode()?.kind === "teleport")
        return;
      walk(steps * 0.13);
    });
  });
  let token: HTMLButtonElement;
  let latest = 0;
  let impulse: Animation | undefined;
  useEffect(() => {
    for (const fx of table.effects) {
      if (!fx.from || fx.level !== x.level || fx.id <= latest) continue;
      latest = fx.id;
      const firing = fx.from.x === x.x && fx.from.y === x.y;
      const struck = fx.hit && fx.x === x.x && fx.y === x.y;
      if (
        (!firing && !struck) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        continue;
      const from = center(fx.from.x, fx.from.y),
        to = center(fx.x, fx.y);
      const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
      const style = fx.kind as Style;
      const melee = isMeleeStyle(style);
      const push = firing ? (melee ? 16 : -9) : 13;
      const dx = Math.cos(angle) * push,
        dy = Math.sin(angle) * push;
      impulse?.cancel();
      impulse = token?.querySelector(".portrait")?.animate(
        [
          { translate: "0 0", offset: 0 },
          {
            translate: `${dx}% ${dy}%`,
            filter: struck ? "brightness(1.65)" : "none",
            offset: 0.19,
          },
          { translate: `${-dx * 0.22}% ${-dy * 0.22}%`, offset: 0.6 },
          { translate: "0 0", filter: "none", offset: 1 },
        ],
        {
          duration: firing && style === "rifle" ? departures(style)[1]! : 210,
          iterations: firing ? departures(style).length : 1,
          delay: firing ? 0 : contactTime[style],
          easing: "ease-out",
        },
      );
    }
  });
  useCleanup(() => impulse?.cancel());
  return (
    <button
      ref={(el) => {
        token = el;
      }}
      type="button"
      class="token"
      data-side={() => x.side}
      data-turn={on(
        () =>
          engine.current(c)?.id === x.id ||
          (engine.canAct(c, x.id) && !!x.summoner),
      )}
      data-selected={on(() => owner(table, viewer)?.id === x.id)}
      data-down={on(() => !engine.up(x))}
      data-dead={on(() => engine.dead(x))}
      data-summon={on(() => !!x.summoner)}
      style={() => ({ ...place(), "--walk": `${walk()}s` })}
      data-statuses={() => x.statuses.map(({ id }) => id).join(" ")}
      aria-label={() =>
        [
          `${x.name}, ${x.health} PV sur ${x.maxHealth}`,
          ...x.statuses.map(({ id, levels }) =>
            levels > 1 ? `${statuses[id]} ${levels}` : statuses[id],
          ),
        ].join(", ")
      }
      onClick={(event) => {
        event.stopPropagation();
        click(table, c, x.level, x.x, x.y, viewer());
      }}
      onPointerMove={(event) => {
        event.stopPropagation();
        onHover();
      }}
      onPointerEnter={() => table.hovered(x.id)}
      onPointerLeave={() => table.hovered(undefined)}
    >
      <Portrait table={table} source={x.source} />
      <span
        class="token-health"
        aria-hidden="true"
        style={() => ({ "--health": ratio(x.health, x.maxHealth) })}
      />
      <If when={() => owner(table, viewer)?.id === x.id}>
        <LineIcon name="select" />
      </If>
      {() =>
        x.statuses.map(({ id, levels }) => (
          <span
            class="status-fx"
            data-status={id}
            aria-hidden="true"
            style={{ "--levels": levels }}
          >
            {id === "burning" &&
              Array.from({ length: Math.min(levels * 3, 12) }, (_, i) => (
                <i style={{ "--i": i, "--n": Math.min(levels * 3, 12) }} />
              ))}
          </span>
        ))
      }
    </button>
  );
}

/** Clic sur une case : l’outil en cours, sinon la sélection. */
function click(
  table: Table,
  c: Combat,
  level: string,
  x: number,
  y: number,
  viewer: string | undefined,
) {
  const mode = table.mode();
  const target = engine.occupant(c, level, x, y);
  const me = owner(table, () => viewer);
  if (!mode) {
    // Placement : le MJ déplace le personnage choisi sur une case libre.
    if (!target && !viewer && c.phase === "setup" && me)
      run(table, (c) => engine.teleport(c, me.id, level, x, y));
    else if (target) select(table, c, target.id, viewer);
    return;
  }
  const catalogs = table.catalogs!;
  switch (mode.kind) {
    case "move":
      if (me?.level === level && run(table, (c) => engine.move(c, me.id, x, y)))
        if (!engine.speed(me) || (!me.moves && !me.actions))
          table.mode(undefined);
      return;
    case "option": {
      const option = (me && engine.activeOptions(me))?.find(
        ({ id }) => id === mode.option,
      );
      if (me?.level !== level || !option) return;
      const done = run(table, (c) => {
        if (option.kind === "attack") engine.attack(c, me.id, option.id, x, y);
        else if (option.kind === "heal") engine.heal(c, me.id, option.id, x, y);
        else {
          const definition = catalogs.bestiary[option.creature];
          if (!definition)
            throw new Error("Créature introuvable au bestiaire.");
          engine.summon(
            c,
            me.id,
            option.id,
            x,
            y,
            engine.creatureCombatant(definition, {
              id: crypto.randomUUID(),
              level,
              x,
              y,
            }),
          );
        }
      });
      if (done) table.mode(undefined);
      if (done && (option.kind === "heal" || option.kind === "summon")) {
        const floor = c.levels.find((floor) => floor.id === level)!;
        const isHeal = option.kind === "heal";
        const sound = isHeal
          ? "restoreCast"
          : invocationSound(catalogs.spells[option.id]?.specializationId);
        table.audio?.play(
          sound,
          0,
          (2 * (isHeal ? me.x : x) + 1) / floor.columns - 1,
        );
      }
      return;
    }
    case "add": {
      const definition = catalogs.bestiary[mode.creature];
      if (definition)
        run(table, (c) =>
          engine.place(
            c,
            engine.creatureCombatant(
              definition,
              { id: crypto.randomUUID(), level, x, y },
              mode.side,
            ),
          ),
        );
      return;
    }
    case "damage":
    case "heal":
      if (!target) return;
      run(table, (c) =>
        mode.kind === "damage"
          ? engine.inflict(c, target.id, table.amount())
          : engine.restoreHealth(c, target.id, table.amount()),
      );
      return;
    case "remove":
      if (target) run(table, (c) => engine.remove(c, target.id));
      return;
    case "effect":
      play(table, { level, x, y, kind: mode.effect });
      return;
    case "teleport":
      if (!mode.id) {
        if (target) table.mode({ kind: "teleport", id: target.id });
      } else if (run(table, (c) => engine.teleport(c, mode.id!, level, x, y)))
        table.mode({ kind: "teleport" });
  }
}

// ── Décisions en attente ────────────────────────────────────────────────────

function Decision({
  table,
  c,
  viewer,
}: {
  table: Table;
  c: Combat;
  viewer: () => string | undefined;
}) {
  return () => {
    const pending = c.pending;
    // Lue ici : la décision suit un changement de vue (MJ, joueur).
    const seat = viewer();
    if (!pending) return null;
    return untrack(() => {
      const who = engine.find(c, pending.reactor);
      if (!who) return null;
      if (!controls(who, seat))
        return (
          <div class="decision">En attente de la décision de {who.name}…</div>
        );
      const mover = engine.find(c, pending.walk.mover);
      return (
        <div class="decision" role="dialog" aria-label="Réaction">
          <p>
            <strong>{who.name}</strong> peut frapper{" "}
            <strong>{mover?.name}</strong>, qui quitte sa zone.
          </p>
          <div class="decision-actions">
            <button
              class="button"
              type="button"
              ref={(el: HTMLButtonElement) => {
                const attack = engine.opportunityAttack(who);
                if (!attack || !table.catalogs) return;
                const express = optionExpress(attack, table.catalogs);
                explain(el, {
                  name: "Attaque d’opportunité · " + attack.name,
                  source: "/regles/combat#reaction",
                  paragraphs: [],
                  express: {
                    ...express,
                    actions: undefined,
                    fatigue: undefined,
                    reactions: 1,
                  },
                });
              }}
              onClick={() => run(table, (c) => engine.react(c, true))}
            >
              <ReactionPoint /> Attaque d’opportunité
            </button>
            <button
              class="button ghost"
              type="button"
              onClick={() => run(table, (c) => engine.react(c, false))}
            >
              Laisser passer
            </button>
          </div>
        </div>
      );
    });
  };
}

// ── Analyse et journal ──────────────────────────────────────────────────────

/** Jauge de PV ou de fatigue : icône, libellé, valeur et barre segmentée. */
function Gauge({ x, fatigue }: { x: Combatant; fatigue?: boolean }) {
  const value = () => (fatigue ? x.fatigue : x.health);
  const max = () => (fatigue ? (x.maxFatigue ?? 1) : x.maxHealth);
  return (
    <div class="arena-vital" data-resource={fatigue ? "fatigue" : "health"}>
      <i
        class="glyph"
        style={`--index: ${fatigue ? glyph.fatigue : glyph.health}`}
      />
      <span>{fatigue ? "Fatigue" : "PV"}</span>
      <b>{() => `${value()} / ${max()}`}</b>
      <span class="bar">
        <span style={() => ({ width: ratio(value(), max()) })} />
      </span>
    </div>
  );
}

/** Ligne de statistique de l’analyse, avec son emblème de la fiche. */
const Stat = (p: { index: number; label: string; children: JSX.Child }) => (
  <>
    <dt>
      <i class="glyph" data-stat="" style={`--index: ${p.index}`} />
      {p.label}
    </dt>
    <dd>{p.children}</dd>
  </>
);

/** Sous-titre de l’analyse : métatype d’un joueur, créature du bestiaire. */
function kindOf(table: Table, x: Combatant) {
  if (x.source.kind === "creature")
    return table.catalogs?.bestiary[x.source.id]?.name ?? "";
  const player = fakePlayers.find(({ id }) => id === x.source.id);
  return player ? metatypes[player.metatype] : "";
}

function Analysis({
  table,
  c,
  viewer,
}: {
  table: Table;
  c: Combat;
  viewer: () => string | undefined;
}) {
  const target = () =>
    engine.find(c, table.hovered() ?? "") ?? owner(table, viewer);
  return () => {
    const x = target();
    if (!x)
      return <section class="analysis empty">Survole un personnage.</section>;
    return untrack(() => (
      <section
        class="analysis"
        data-side={x.side}
        aria-label={`Analyse : ${x.name}`}
      >
        <div class="portrait-frame">
          <Portrait table={table} source={x.source} />
        </div>
        <h3>{x.name}</h3>
        <p class="analysis-kind">{kindOf(table, x)}</p>
        <p class="analysis-state">
          {() =>
            engine.dead(x)
              ? "Mort"
              : !engine.up(x)
                ? "Inconscient"
                : ["", "Blessure légère", "Blessure grave"][engine.wound(x)]
          }
        </p>
        <div class="analysis-vitals">
          <Gauge x={x} />
          <If when={x.maxFatigue !== undefined}>
            <Gauge x={x} fatigue />
          </If>
        </div>
        <dl>
          <Stat index={stat.armor} label="Armure">
            {x.armor}
          </Stat>
          <Stat index={stat.dodge} label="Esquive">
            {() => engine.dodge(x)}
          </Stat>
          <Stat index={stat.movement} label="Déplacement">
            {() => engine.speed(x)}
          </Stat>
        </dl>
        <h4>
          <LineIcon name="turns" /> Statuts
        </h4>
        <p class="analysis-statuses">
          {() =>
            x.statuses
              .map(({ id, levels }) =>
                id === "burning" || id === "bleeding"
                  ? `${statuses[id]} ${levels}`
                  : statuses[id],
              )
              .join(" · ") || "Aucun état"
          }
        </p>
      </section>
    ));
  };
}

const diceTone = { base: "base", effects: "effects", power: "power" } as const;
function LogDice({ dice }: { dice: NonNullable<LogEntry["dice"]> }) {
  return (
    <span class="log-dice">
      {dice.flatMap(({ kind, faces, threshold }) =>
        faces.map((face) => (
          <span
            class={`die die-${diceTone[kind]}`}
            data-hit={
              (threshold !== undefined && face >= threshold) || undefined
            }
          >
            {face}
          </span>
        )),
      )}
    </span>
  );
}

export function CombatJournal({ c }: { c: Combat }) {
  const recent = () => c.log.slice(-40).reverse();
  return (
    <section class="journal" aria-label="Journal de combat">
      <h3>
        <LineIcon name="notes" /> Journal de combat
      </h3>
      <ol class="combat-log" aria-label="Journal du combat" aria-live="polite">
        <For values={recent}>
          {(entry: LogEntry) => (
            <li>
              <span>{gameText(entry.text)}</span>
              {entry.dice && <LogDice dice={entry.dice} />}
            </li>
          )}
        </For>
      </ol>
    </section>
  );
}

// ── HUD ─────────────────────────────────────────────────────────────────────

const glyph = { weapon: 8, ability: 13, health: 14, fatigue: 15 };
const stat = { dodge: 0, armor: 1, movement: 2 };
/** Coût en points d’action : autant de cristaux, comme sur la jauge. */
function Pips({ count }: { count: number }) {
  return (
    <span class="cost-actions">
      {Array.from({ length: count }, () => (
        <ActionPoint />
      ))}
    </span>
  );
}

/** Une même tuile reste survolable pendant la préparation et hors du tour. */
function ActionTile(
  p: (
    | { name: BasicAction; actor: Combatant }
    | { name: string; express: ExpressCard; fallbackGlyph: number }
  ) & {
    actions?: number;
    fatigue?: number;
    /** Chapitre du livre dont viennent les termes de l’infobulle. */
    chapter?: string;
    tint?: "violet" | "amber" | "rose";
    enabled: () => boolean;
    pressed?: () => boolean;
    onClick: () => void;
  },
) {
  const button = $<HTMLElement>();
  const actions = p.actions ?? 1;
  const art = "actor" in p ? basicActionArt(p.name) : p.express.art;
  useEffect(() => {
    const element = button();
    if (!element) return;
    const express = "actor" in p ? basicAction(p.name, p.actor) : p.express;
    explain(element, {
      name: p.name,
      paragraphs: [],
      express,
      source: `/regles/${p.chapter ?? "combat"}`,
    });
  });
  return (
    <button
      type="button"
      class="hud-action"
      ref={button}
      data-tint={p.tint}
      aria-label={p.name}
      aria-pressed={p.pressed}
      aria-disabled={() => !p.enabled()}
      onClick={() => p.enabled() && p.onClick()}
    >
      <span class="hud-tile control-face">
        {art?.type === "atlas" ? (
          <i class="action-art" style={atlasCell(art, art.index)} />
        ) : (
          <i
            class="glyph"
            style={`--index: ${"fallbackGlyph" in p ? p.fallbackGlyph : glyph.ability}`}
          />
        )}
        <span class="hud-cost">
          <Pips count={actions} />
          {p.fatigue ? (
            <span class="cost-fatigue">
              {p.fatigue}
              <i class="glyph" style={`--index: ${glyph.fatigue}`} />
            </span>
          ) : null}
        </span>
      </span>
      <span class="hud-caption" aria-hidden="true">
        {p.name}
      </span>
    </button>
  );
}

// ponytail: noms recopiés du catalogue des métatypes, que la table ne charge
// pas ; les lire du catalogue quand la fiche montrera un vrai personnage.
const metatypes = {
  human: "Humain",
  elf: "Elfe",
  dwarf: "Nain",
  ork: "Ork",
  troll: "Troll",
};

/** Fiche d’un faux joueur : sa préparation, et son état s’il est dans le combat. */
function sheetOf(table: Table, player: FakePlayer): SheetCharacter {
  const { catalogs } = table;
  const c = table.combat();
  // Hors de la carte : mêmes statistiques dérivées, à pleine santé.
  const x =
    (c && engine.find(c, player.id)) ??
    (catalogs &&
      engine.characterCombatant(player, catalogs, {
        id: player.id,
        level: "",
        x: 0,
        y: 0,
      }));
  const card = (definition?: {
    id: string;
    name: string;
    source: { chapter: string };
  }) => {
    if (!definition) return [];
    const matches =
      x?.options.filter((o) => o.source?.id === definition.id) ?? [];
    const active =
      x &&
      engine.activeOptions(x).filter((o) => o.source?.id === definition.id);
    // Une technique compatible avec plusieurs armes n’a pas une réserve unique.
    const options = active?.length ? active : matches;
    const option = options.length === 1 ? options[0] : undefined;
    return [
      {
        id: definition.id,
        name: option?.name ?? definition.name,
        source: `/regles/${definition.source.chapter}#${definition.id}`,
        express:
          option && catalogs ? optionExpress(option, catalogs) : undefined,
      },
    ];
  };
  const gear = player.equipment.flatMap((id) => catalogs?.equipment[id] ?? []);
  const owned = (id: string) =>
    catalogs?.equipment[id]?.type === "shield" ||
    !x ||
    x.options.some((o) => o.kind === "attack" && o.weapon === id);
  const weapons = x?.loadout
    ? x.loadout.sets.flatMap((set) =>
        [0, 1].map((i) => {
          const id = set[i];
          return id && owned(id) ? card(catalogs?.equipment[id])[0] : undefined;
        }),
      )
    : gear
        .filter((item) => item.type === "weapon" && owned(item.id))
        .flatMap(card);
  return {
    activeWeaponSet: x?.loadout?.active,
    name: player.name,
    metatype: metatypes[player.metatype],
    player: player.player,
    attributes: { ...player.attributes },
    metal: player.metal,
    health: [x?.health ?? player.health, player.health],
    fatigue: [x?.fatigue ?? player.fatigue, player.fatigue],
    skills: player.skills,
    specializations: player.specializations,
    stats: x
      ? [
          x.dodge,
          x.armor,
          x.movement,
          `${x.initiativeBonus < 0 ? "−" : "+"}${Math.abs(x.initiativeBonus)}`,
        ]
      : [],
    cards: {
      weapon: weapons,
      armor: gear.filter(({ type }) => type === "armor").flatMap(card),
      module: player.implants.flatMap((id) => {
        const implant = catalogs?.cyberware[id];
        return implant?.slot.id === "hacking-module" ? card(implant) : [];
      }),
      arm: player.implants.flatMap((id) => {
        const implant = catalogs?.cyberware[id];
        return implant?.slot.id === "arms" ? card(implant) : [];
      }),
      ability: [
        ...player.techniques.map((id) => catalogs?.techniques[id]),
        ...player.spells.map((id) => catalogs?.spells[id]),
        ...player.scripts.map((id) => catalogs?.hacking[id]),
      ].flatMap(card),
    },
  };
}
/** Ouvre la fiche du personnage, à tout moment du combat. */
function SheetButton({ table, player }: { table: Table; player: FakePlayer }) {
  return (
    <button
      type="button"
      class="hud-sheet"
      onClick={() => showSheet(sheetOf(table, player))}
    >
      Fiche <LineIcon name="next" />
    </button>
  );
}

function Hud({
  table,
  c,
  viewer,
  shown,
}: {
  table: Table;
  c: Combat;
  viewer: () => string | undefined;
  shown: () => string;
}) {
  return () => {
    const x = owner(table, viewer);
    if (!x) {
      const me = fakePlayers.find(({ id }) => id === viewer());
      return (
        <div class="hud hud-empty">
          {viewer()
            ? "Ton personnage n’est pas sur la carte."
            : "Choisis un personnage pour ouvrir son HUD."}
          {me && <SheetButton table={table} player={me} />}
        </div>
      );
    }
    return untrack(() => (
      <HudOf table={table} c={c} x={x} viewer={viewer} shown={shown} />
    ));
  };
}

/** Une rangée de tuiles de taille constante, même si le personnage connaît de nombreux sorts. */
function ActionBar({ name, children }: { name: string; children: JSX.Child }) {
  const scroller = $<HTMLDivElement>();
  const row = $<HTMLDivElement>();
  const before = $(false);
  const after = $(false);
  function update() {
    const el = scroller();
    if (!el) return;
    before(el.scrollLeft > 1);
    after(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }
  useEffect(() => {
    const el = scroller();
    const tiles = row();
    if (!el || !tiles) return;
    const resize = new ResizeObserver(update);
    resize.observe(el);
    resize.observe(tiles);
    useCleanup(() => resize.disconnect());
  });
  const scroll = (direction: number) => {
    const el = scroller();
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8 });
  };
  return (
    <div class="hud-actions">
      <div class="actions-heading">
        <h3>
          Actions <span>{name}</span>
        </h3>
        <If when={() => before() || after()}>
          <button
            type="button"
            aria-label="Actions précédentes"
            disabled={() => !before()}
            onClick={() => scroll(-1)}
          >
            <LineIcon name="next" />
          </button>
          <button
            type="button"
            aria-label="Actions suivantes"
            disabled={() => !after()}
            onClick={() => scroll(1)}
          >
            <LineIcon name="next" />
          </button>
        </If>
      </div>
      <div
        class="hud-tiles"
        ref={scroller}
        onScroll={update}
        role="group"
        aria-label="Actions"
      >
        <div class="action-row" ref={row}>
          {children}
        </div>
      </div>
    </div>
  );
}

function HudOf({
  table,
  c,
  x,
  viewer,
  shown,
}: {
  table: Table;
  c: Combat;
  x: Combatant;
  viewer: () => string | undefined;
  shown: () => string;
}) {
  const can = () => engine.canAct(c, x.id) && controls(x, viewer());
  const canTarget = () => can() && x.level === shown();
  const spare = () => can() && x.actions > 0;
  const toggle = (mode: Mode) =>
    table.mode(
      JSON.stringify(table.mode()) === JSON.stringify(mode) ? undefined : mode,
    );
  const active = (mode: Mode) => () =>
    JSON.stringify(table.mode()) === JSON.stringify(mode);
  const act = (rule: (c: Combat, id: string) => void) => () => {
    table.mode(undefined);
    run(table, (c) => rule(c, x.id));
  };
  // La fiche du personnage ; sur une invocation, celle de son joueur.
  const sheet = fakePlayers.find(
    ({ id }) => id === (x.source.kind === "player" ? x.source.id : x.player),
  );
  // Un joueur passe de son personnage à ses invocations.
  const party = () =>
    viewer() ? c.combatants.filter((o) => o.player === viewer()) : [];
  const affordable = (o: Option) => () =>
    canTarget() &&
    x.actions >= o.actions &&
    (o.spell || x.maxFatigue === undefined || x.fatigue >= o.fatigue) &&
    (o.kind === "heal" || !(x.powerful || (o.powerful && x.offensive))) &&
    (o.kind !== "attack" ||
      engine.optionRange(o) > 0 ||
      o.profile.targeting.type === "area");

  return (
    <section class="hud" data-side={x.side} aria-label={`HUD : ${x.name}`}>
      <div class="hud-who">
        <div class="portrait-frame">
          <Portrait table={table} source={x.source} />
        </div>
        <div class="hud-vitals">
          <If when={() => party().length > 1}>
            <div
              class="hud-party"
              role="group"
              aria-label="Personnages contrôlés"
            >
              <For values={party}>
                {(o) => (
                  <button
                    type="button"
                    aria-pressed={() => o.id === x.id}
                    onClick={() => select(table, c, o.id, viewer())}
                  >
                    {o.name}
                  </button>
                )}
              </For>
            </div>
          </If>
          <span class="hud-title">
            <strong class="hud-name">{x.name}</strong>
            {sheet && <SheetButton table={table} player={sheet} />}
          </span>
          <Gauge x={x} />
          <If when={x.maxFatigue !== undefined}>
            <Gauge x={x} fatigue />
          </If>
          <span class="hud-points">
            <span
              class="pips"
              role="img"
              aria-label={() => `${x.actions} points d’action`}
            >
              {[0, 1].map((spent) => (
                <ActionPoint spent={() => x.actions <= spent} />
              ))}
            </span>
            <span
              class="hud-reaction"
              role="img"
              aria-label={() => `${x.reactions} point de réaction`}
            >
              <ReactionPoint spent={() => x.reactions <= 0} />
            </span>
            <span class="hud-moves">
              <LineIcon name="next" /> {() => `${x.moves} dépl.`}
            </span>
          </span>
        </div>
      </div>
      <ActionBar name={x.name}>
        <ActionTile
          name="Se déplacer"
          actor={x}
          enabled={() => canTarget() && canMove(c, x)}
          pressed={active({ kind: "move" })}
          onClick={() => toggle({ kind: "move" })}
        />
        <If when={() => engine.otherSet(x).length > 0}>
          <ActionTile
            name="Changer de set d’armes"
            actions={1}
            actor={x}
            enabled={spare}
            onClick={async () => {
              const next = engine
                .otherSet(x)
                .map((o) => o.name)
                .join(" et ");
              if (
                await confirmAction(
                  `Passer au set ${x.loadout!.active === 0 ? 2 : 1} (${next}) ? Cela coûte 1 point d’action.`,
                  "Changer de set",
                )
              )
                act(engine.switchWeaponSet)();
            }}
          />
        </If>
        <ActionTile
          name="Viser"
          actor={x}
          enabled={() => spare() && !x.aimed}
          onClick={act(engine.aim)}
        />
        <If when={x.maxFatigue !== undefined}>
          <ActionTile
            name="Souffler"
            actor={x}
            enabled={spare}
            onClick={act(engine.breathe)}
          />
        </If>
        <ActionTile
          name="Mode défensif"
          actor={x}
          enabled={spare}
          onClick={act(engine.defend)}
        />
        <If when={() => engine.has(x, "prone")}>
          <ActionTile
            name="Se relever"
            actor={x}
            enabled={spare}
            onClick={act(engine.standUp)}
          />
        </If>
        <If when={() => engine.has(x, "restrained")}>
          <ActionTile
            name="Se libérer"
            actor={x}
            enabled={spare}
            onClick={act((c, id) => engine.escape(c, id))}
          />
        </If>
        <If when={() => engine.has(x, "burning")}>
          <ActionTile
            name="Éteindre"
            tint="amber"
            actor={x}
            enabled={spare}
            onClick={act((c, id) => engine.tend(c, id, "burning"))}
          />
        </If>
        <If when={() => engine.has(x, "bleeding")}>
          <ActionTile
            name="Compresser"
            tint="rose"
            actor={x}
            enabled={spare}
            onClick={act((c, id) => engine.tend(c, id, "bleeding"))}
          />
        </If>
        <For
          values={() =>
            orderedHudOptions(engine.activeOptions(x), table.catalogs!)
          }
        >
          {(o) => (
            <ActionTile
              name={o.name.replace(/ \(`[a-z0-9-]+`\)$/, "")}
              fallbackGlyph={o.spell ? glyph.ability : glyph.weapon}
              express={optionExpress(o, table.catalogs!)}
              actions={o.actions}
              fatigue={o.fatigue}
              chapter={cardOf(table, o)?.source.chapter}
              tint={
                o.spell || o.source?.family === "techniques"
                  ? "violet"
                  : o.kind === "attack" && o.unarmed
                    ? "rose"
                    : undefined
              }
              enabled={affordable(o)}
              pressed={active({ kind: "option", option: o.id })}
              onClick={() => toggle({ kind: "option", option: o.id })}
            />
          )}
        </For>
      </ActionBar>
      <div class="hud-turn">
        <button
          type="button"
          class="hud-end"
          disabled={() => !can()}
          onClick={() => {
            table.mode(undefined);
            run(table, engine.endTurn);
          }}
        >
          <span>
            Fin du tour <LineIcon name="next" />
          </span>
        </button>
      </div>
    </section>
  );
}

// ── Pouvoirs du MJ ──────────────────────────────────────────────────────────

/** Colonne du MJ : lancement du combat et outils de « god mode ». */
export function GodPanel({ table }: { table: Table }) {
  const creature = $<string>();
  const side = $<Side>("enemies");
  const effect = $<EffectKind>("explosion");
  const creatures = () =>
    Object.values(table.catalogs?.bestiary ?? {})
      .map(({ id, name, tier }) => ({
        value: id,
        label: tier ? `${name} (tier ${tier})` : name,
      }))
      .sort((a, b) => a.label.localeCompare(b.label, "fr"));
  const tool = (
    label: string,
    icon: Parameters<typeof LineIcon>[0]["name"],
    mode: () => Mode,
    hint: string,
  ) => (
    <button
      type="button"
      class="tool"
      title={hint}
      aria-pressed={() => table.mode()?.kind === mode().kind}
      onClick={() =>
        table.mode(table.mode()?.kind === mode().kind ? undefined : mode())
      }
    >
      <LineIcon name={icon} /> {label}
    </button>
  );
  // Les options ne changent qu’avec l’outil, pas avec son réglage.
  const activeTool = useMemo(() => table.mode()?.kind);
  const addMode = (): Mode => ({
    kind: "add",
    creature: creature() ?? "",
    side: side(),
  });
  const hints: Record<Mode["kind"], string> = {
    move: "Choisis une case éclairée pour t’y déplacer.",
    option: "Choisis la cible de l’action sur la carte.",
    add: "Clique une case libre pour y poser la créature.",
    damage: "Clique un personnage : il perd ces PV, sans armure.",
    heal: "Clique un personnage : il récupère ces PV.",
    remove: "Clique un personnage pour le retirer du combat.",
    effect: "Clique une case pour y jouer l’effet.",
    teleport: "Clique un personnage, puis sa nouvelle case.",
  };

  return (
    <section class="god-panel" aria-label="Pouvoirs du MJ">
      <h3>
        <LineIcon name="swords" /> Combat
      </h3>
      {() => {
        const c = table.combat();
        if (!c) return <p class="hint">Chargement…</p>;
        if (c.phase === "setup")
          return (
            <button
              class="button start"
              type="button"
              onClick={() => run(table, (c) => engine.startCombat(c))}
            >
              Démarrer le combat <LineIcon name="next" />
            </button>
          );
        return (
          <div class="god-phase">
            <p>
              {() =>
                c.phase === "over"
                  ? "Combat terminé."
                  : `Round ${c.round} : tour de ${engine.current(c)?.name ?? "—"}.`
              }
            </p>
            <If when={() => c.phase === "fight"}>
              <button
                class="button end-turn"
                type="button"
                disabled={() => !!c.pending}
                onClick={() => {
                  table.mode(undefined);
                  run(table, engine.endTurn);
                }}
              >
                Terminer ce tour <LineIcon name="next" />
              </button>
            </If>
            <button
              class="button ghost"
              type="button"
              onClick={() => reset(table)}
            >
              Recommencer <LineIcon name="reset" />
            </button>
          </div>
        );
      }}
      <h3 class="god-tools-title">
        <LineIcon name="bolt" /> Pouvoirs du MJ
      </h3>
      <div class="god-tools" role="group" aria-label="Outils du MJ">
        {tool("Ajouter", "plus", addMode, hints.add)}
        {tool("Déplacer", "move", () => ({ kind: "teleport" }), hints.teleport)}
        {tool("Dégâts", "burst", () => ({ kind: "damage" }), hints.damage)}
        {tool("Soigner", "heal", () => ({ kind: "heal" }), hints.heal)}
        {tool(
          "Effet",
          "layers",
          () => ({ kind: "effect", effect: effect() }),
          hints.effect,
        )}
        {tool("Retirer", "cross", () => ({ kind: "remove" }), hints.remove)}
      </div>
      {() => {
        const kind = activeTool();
        return untrack(() => (
          <div class="god-options">
            <If when={kind === "add"}>
              <Select
                label="Créature à ajouter"
                placeholder="Créature du bestiaire…"
                options={creatures}
                value={creature}
                onSelect={(id) => {
                  creature(id);
                  table.mode(addMode());
                }}
              />
              <div class="view-switch" role="group" aria-label="Camp">
                {(
                  [
                    ["enemies", "Ennemi"],
                    ["players", "Allié"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    type="button"
                    aria-pressed={() => side() === value}
                    onClick={() => {
                      side(value);
                      table.mode(addMode());
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </If>
            <If when={kind === "damage" || kind === "heal"}>
              <label class="god-amount" data-resource="health">
                PV
                <Stepper>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={table.amount()}
                    onInput={(event) =>
                      table.amount(
                        Math.max(
                          1,
                          Math.round(event.currentTarget.valueAsNumber) || 1,
                        ),
                      )
                    }
                  />
                </Stepper>
              </label>
            </If>
            <If when={kind === "effect"}>
              <div class="god-effects" role="group" aria-label="Effet">
                {(Object.entries(effectKinds) as [EffectKind, string][]).map(
                  ([value, label]) => (
                    <button
                      type="button"
                      class="tool"
                      aria-pressed={() => effect() === value}
                      onClick={() => {
                        effect(value);
                        table.mode({ kind: "effect", effect: value });
                      }}
                    >
                      {label}
                    </button>
                  ),
                )}
              </div>
            </If>
            <p class="hint">
              <LineIcon name="info" />
              {() =>
                kind
                  ? hints[kind]
                  : table.combat()?.phase === "setup"
                    ? "Choisis un personnage, puis une case libre pour l’y placer."
                    : "Clique un personnage pour consulter son HUD."
              }
            </p>
          </div>
        ));
      }}
    </section>
  );
}
