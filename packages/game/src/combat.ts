import type { BestiaryDefinition } from "./catalogs/bestiary";
import type { EquipmentDefinition } from "./catalogs/equipment";
import type { SpellDefinition } from "./catalogs/spells";
import type { TechniqueDefinition } from "./catalogs/techniques";
import type { MapLevel } from "./scenario";
import type { RuleCost } from "./shared/abilities";
import type { AttackProfile } from "./shared/attacks";
import type { PlayerAttributeBlock } from "./shared/characters";
import { statuses } from "./shared/registry";
import type { Targeting } from "./shared/targeting";
import type { NumericValue } from "./shared/values";

/*
 * Moteur de combat : les règles du chapitre Combat appliquées à un état JS
 * simple, modifié sur place. Sans interface ni réseau : l’aperçu du MJ le pilote
 * en local, la table de jeu le pilotera depuis Pulsify. Une erreur de règle
 * (pas son tour, hors de portée…) lève une `Error` au message montrable.
 */

export type Side = "players" | "enemies";
/** Lance un d6. Injecté pour rendre les tests déterministes. */
export type Die = () => number;
export const d6: Die = () => 1 + Math.floor(Math.random() * 6);

export type StatusId = keyof typeof statuses;
const stackable = (id: StatusId) => id === "burning" || id === "bleeding";
/** États qui durent jusqu’à une action, un soin ou la fin du combat. */
const lasting = new Set<StatusId>([
  "prone",
  "restrained",
  "poisoned",
  "disarmed",
  "burning",
  "bleeding",
]);
const machineImmunities = new Set<StatusId>([
  "frightened",
  "poisoned",
  "bleeding",
]);

export interface Status {
  id: StatusId;
  /** En feu, Saignement : niveaux cumulés ; 1 sinon. */
  levels: number;
  /** Tour du porteur à la fin duquel l’état cesse ; 0 : jusqu’à son retrait. */
  until: number;
  /** Entravé : réussites à obtenir pour se libérer. */
  strength?: number;
}

/** Ce qu’une technique ajoute à l’attaque de l’arme. */
export interface AttackBonus {
  precision: number;
  effectDice: number;
  piercing: number;
}

interface OptionBase {
  id: string;
  name: string;
  /** Points d’action dépensés. */
  actions: number;
  fatigue: number;
  /** Sort : la fatigue manquante se paie en PV ; ailleurs, elle est exigée. */
  spell: boolean;
  /** Sort puissant ou invocation : aucune autre action offensive du tour. */
  powerful: boolean;
  /** Carte du catalogue d’origine : son icône, son texte. */
  source?: { family: "equipment" | "spells" | "techniques"; id: string };
}
/** Bouton du HUD : attaque (arme, sort, technique), soin ou invocation. */
export type Option =
  | (OptionBase & {
      kind: "attack";
      /** Réserve avant esquive et malus. */
      dice: number;
      profile: AttackProfile;
      bonus?: AttackBonus;
      /** Mains nues : ne menace pas, pas d’attaque d’opportunité. */
      unarmed?: boolean;
      /** Arme équipée utilisée, y compris par une technique. */
      weapon?: string;
    })
  | (OptionBase & {
      kind: "heal";
      dice: number;
      /** En cases ; 1 : contact. */
      range: number;
      perSuccess: number;
      removes: StatusId[];
    })
  | (OptionBase & { kind: "summon"; creature: string; turns: number });
type AttackOption = Extract<Option, { kind: "attack" }>;

export interface Combatant {
  id: string;
  name: string;
  side: Side;
  /** Fiche d’origine : faux joueur ou définition du bestiaire. */
  source: { kind: "player" | "creature"; id: string };
  /** Joueur qui le dirige (invocation comprise) ; absent : le MJ. */
  player?: string;
  /** Invocation : joue pendant le tour de son invocateur. */
  summoner?: string;
  /** Tours de l’invocateur restants, tour en cours compris. */
  summonTurns?: number;
  level: string;
  x: number;
  y: number;
  maxHealth: number;
  /** Négatif quand il est inconscient, jusqu’au seuil de la mort. */
  health: number;
  /** Absent : une machine, sans fatigue. */
  maxFatigue?: number;
  fatigue: number;
  armor: number;
  dodge: number;
  movement: number;
  initiativeBonus: number;
  /** Fatigue rendue par Souffler : le plus élevé entre Will et Grit. */
  breath: number;
  /** Dés du test pour se libérer : Muscle + Finesse. */
  escape: number;
  machine: boolean;
  options: Option[];
  loadout?: { sets: [string[], string[]]; active: 0 | 1 };
  statuses: Status[];
  initiative?: number;
  /** Tours commencés. */
  turns: number;
  // État du tour en cours.
  actions: number;
  reactions: number;
  /** Points de déplacement restants. */
  moves: number;
  /** Diagonales du tour : la 2e, la 4e… coûtent 2. */
  diagonals: number;
  moveActions: number;
  /** Une autre action que le déplacement : plus de sprint. */
  acted: boolean;
  aimed: boolean;
  defensive: boolean;
  sprint: boolean;
  offensive: boolean;
  powerful: boolean;
  /** Ranimé : 1 point d’action à son prochain tour. */
  woke: boolean;
}

/** Ce que le moteur lit d’un niveau. */
export type Terrain = Pick<MapLevel, "id" | "columns" | "rows" | "cells">;

export interface LogEntry {
  id: number;
  text: string;
  /** Dés lancés, à montrer avec leur couleur ; seuil des dés de base. */
  dice?: {
    kind: "base" | "effects" | "power";
    faces: number[];
    threshold?: number;
  }[];
  /** Présentation du jet résolu, conservée même si une cible disparaît. */
  roll?: {
    action: string;
    result: string;
    details: string[];
    kind?: "initiative";
  };
  /** PV gagnés (positif) ou perdus par `target`, à montrer sur son jeton. */
  target?: string;
  amount?: number;
  movement?: {
    level: string;
    path: [number, number][];
    startHeight: number;
    sprint: boolean;
  };
  gesture?: {
    kind:
      | "draw"
      | "disarm"
      | "aim"
      | "rise"
      | "fall"
      | "collapse"
      | "burn"
      | "pain"
      | "death";
    actor: string;
    level: string;
    x: number;
  };
  /** Attaque portée sur une case, touchée ou non : à montrer sur la carte. */
  strike?: {
    attacker: string;
    option: string;
    x: number;
    y: number;
    hit: boolean;
    impact?: "armor" | "body" | "metal" | "weapon";
    target?: string;
  };
}

export interface LightningChoice {
  id: string;
  label: string;
  cost: number;
  /** Payable plusieurs fois : dégâts, Perforant, état cumulable. */
  repeatable: boolean;
  damage: number;
  piercing: number;
  status?: StatusId;
  levels: number;
  push?: number;
  bounce?: number;
  disarm?: boolean;
  /** Une partie de l’effet reste à arbitrer par le MJ. */
  adjudicate: boolean;
}
interface Walk {
  mover: string;
  path: [number, number][];
  /** Réacteurs déjà sollicités pour le prochain pas. */
  asked: string[];
}
/** Décision attendue avant de poursuivre. */
export type Pending = { kind: "opportunity"; reactor: string; walk: Walk };

export interface Combat {
  levels: Terrain[];
  combatants: Combatant[];
  /** Placement, combat, puis fin quand un camp n’a plus personne debout. */
  phase: "setup" | "fight" | "over";
  /** Initiative décroissante ; les invocations jouent au tour de leur invocateur. */
  order: string[];
  turn: number;
  round: number;
  pending?: Pending;
  log: LogEntry[];
}

export function createCombat(
  levels: Terrain[],
  combatants: Combatant[],
): Combat {
  return {
    levels,
    combatants,
    phase: "setup",
    order: [],
    turn: 0,
    round: 0,
    log: [],
  };
}

// ── Lecture de l’état ──────────────────────────────────────────────────────

export const find = (c: Combat, id: string) =>
  c.combatants.find((x) => x.id === id);
const terrain = (c: Combat, level: string) =>
  c.levels.find(({ id }) => id === level)!;
const heightAt = (t: Terrain, x: number, y: number) =>
  t.cells[y * t.columns + x]!.height;
export const has = (x: Combatant, id: StatusId) =>
  x.statuses.some((s) => s.id === id);
/** Conscient : PV positifs. */
export const up = (x: Combatant) => x.health > 0;
export const dead = (x: Combatant) =>
  x.health <= x.maxHealth - Math.floor((4 * x.maxHealth) / 3);
export const occupant = (c: Combat, level: string, x: number, y: number) =>
  c.combatants.find((o) => o.level === level && o.x === x && o.y === y);
export const summonsOf = (c: Combat, id: string) =>
  c.combatants.filter((x) => x.summoner === id);
export const current = (c: Combat) =>
  c.phase === "fight" ? find(c, c.order[c.turn] ?? "") : undefined;

/** Blessure : 0, légère (−1 dé) ou grave (−2 dés, −1 esquive, −1 déplacement). */
export function wound(x: Combatant): 0 | 1 | 2 {
  const lost = x.maxHealth - x.health;
  if (lost <= 0) return 0;
  if (lost >= Math.floor((2 * x.maxHealth) / 3)) return 2;
  return lost >= Math.floor(x.maxHealth / 3) ? 1 : 0;
}
/** Dés retirés de ses tests : blessure, Empoisonné. */
const penalty = (x: Combatant) => wound(x) + (has(x, "poisoned") ? 1 : 0);
export const dodge = (x: Combatant) =>
  Math.max(0, x.dodge - (wound(x) === 2 ? 1 : 0));
export function speed(x: Combatant): number {
  if (has(x, "restrained")) return 0;
  const base = Math.max(0, x.movement - (wound(x) === 2 ? 1 : 0));
  return has(x, "slowed") ? Math.floor(base / 2) : base;
}

/** Distance en cases : la 2e, la 4e… diagonale compte 2, la hauteur si elle dépasse. */
export function distance(dx: number, dy: number, dh = 0): number {
  const [x, y] = [Math.abs(dx), Math.abs(dy)];
  return Math.max(
    Math.max(x, y) + Math.floor(Math.min(x, y) / 2),
    Math.abs(dh),
  );
}

const value = (v: NumericValue | undefined) =>
  v?.type === "fixed" ? v.value : 0;

/** Portée d’une attaque en cases ; 0 : non automatisée (piratage…). */
export function optionRange(o: Option): number {
  if (o.kind === "heal") return o.range;
  if (o.kind !== "attack") return 0;
  const { range, keywords } = o.profile;
  if (range.type === "contact")
    return keywords.some((k) => k.keywordId === "reach") ? 2 : 1;
  if (range.type === "self") return 0;
  return range.type === "cells" ? value(range.distance) : 0;
}
export const isMelee = (o: Option) =>
  o.kind === "attack" && o.profile.range.type === "contact";

let entries = 0;
function note(c: Combat, text: string, extra: Partial<LogEntry> = {}) {
  c.log.push({ id: ++entries, text, ...extra });
}
function gesture(x: Combatant, kind: NonNullable<LogEntry["gesture"]>["kind"]) {
  return { gesture: { kind, actor: x.id, level: x.level, x: x.x } };
}
const plural = (n: number, word: string) =>
  `${n} ${word}${Math.abs(n) > 1 ? "s" : ""}`;

// ── Dés ─────────────────────────────────────────────────────────────────────

const roll = (count: number, die: Die) =>
  Array.from({ length: Math.max(0, count) }, die);
/** Un 6 compte pour 2 réussites. */
export const successes = (faces: number[], threshold: number) =>
  faces.reduce((n, f) => n + (f >= threshold ? (f === 6 ? 2 : 1) : 0), 0);
/** 1 éclair sur 4 ou 5, 2 sur un 6. */
export const lightningOf = (faces: number[]) =>
  faces.reduce((n, f) => n + (f === 6 ? 2 : f >= 4 ? 1 : 0), 0);

// ── PV, fatigue, états ─────────────────────────────────────────────────────

function hurt(c: Combat, x: Combatant, amount: number, why: string) {
  if (amount <= 0) return;
  const wasUp = up(x);
  const wasDead = dead(x);
  x.health = Math.max(
    x.maxHealth - Math.floor((4 * x.maxHealth) / 3),
    x.health - amount,
  );
  note(c, `${x.name} perd ${amount} PV (${why}).`, {
    target: x.id,
    amount: -amount,
    ...(!wasDead && (wasUp || dead(x))
      ? gesture(x, dead(x) ? "death" : "pain")
      : {}),
  });
  if (x.summoner && !up(x)) vanish(c, x, "ses PV tombent à 0");
  else if (dead(x)) note(c, `${x.name} est mort.`);
  else if (wasUp && !up(x))
    note(c, `${x.name} tombe inconscient.`, gesture(x, "collapse"));
}
/** PV rendus ; un personnage inconscient revenu au-dessus de 0 se réveille. */
function restore(c: Combat, x: Combatant, amount: number) {
  if (amount <= 0 || dead(x)) return;
  const wasUp = up(x);
  const gain = Math.min(amount, x.maxHealth - x.health);
  x.health += gain;
  note(c, `${x.name} récupère ${gain} PV.`, {
    target: x.id,
    amount: gain,
  });
  if (!wasUp && up(x)) {
    x.woke = true;
    note(c, `${x.name} reprend conscience.`);
  }
}
/** Un soin : PV, un niveau d’En feu et de Saignement en moins, fin du poison. */
function cure(c: Combat, x: Combatant, amount: number) {
  restore(c, x, amount);
  reduce(x, "burning", 1);
  reduce(x, "bleeding", 1);
  reduce(x, "poisoned");
}
/** Fatigue payée ; la part manquante coûte des PV si `overflow`. */
function exhaust(c: Combat, x: Combatant, amount: number, overflow: boolean) {
  if (x.maxFatigue === undefined || amount <= 0) return;
  const paid = Math.min(amount, x.fatigue);
  x.fatigue -= paid;
  if (overflow) hurt(c, x, amount - paid, "fatigue manquante");
}
export function applyStatus(
  c: Combat,
  x: Combatant,
  id: StatusId,
  levels = 1,
  strength?: number,
) {
  if (x.machine && machineImmunities.has(id)) return;
  const until = lasting.has(id) ? 0 : x.turns + 1;
  const status = x.statuses.find((s) => s.id === id);
  if (status) {
    if (stackable(id)) status.levels += levels;
    status.until = until;
    if (strength !== undefined) status.strength = strength;
  } else
    x.statuses.push({
      id,
      levels: stackable(id) ? levels : 1,
      until,
      ...(strength === undefined ? {} : { strength }),
    });
  note(
    c,
    `${x.name} : ${statuses[id]}${stackable(id) ? ` ${status?.levels ?? levels}` : ""}.`,
    id === "burning"
      ? gesture(x, "burn")
      : id === "prone" && !status
        ? gesture(x, "fall")
        : {},
  );
}
function reduce(x: Combatant, id: StatusId, levels = Infinity) {
  const status = x.statuses.find((s) => s.id === id);
  if (!status) return;
  status.levels -= levels;
  if (status.levels <= 0) x.statuses.splice(x.statuses.indexOf(status), 1);
}
function vanish(c: Combat, x: Combatant, why: string) {
  c.combatants.splice(c.combatants.indexOf(x), 1);
  note(c, `${x.name} disparaît : ${why}.`);
}

// ── Tours ──────────────────────────────────────────────────────────────────

/** Le combat s’arrête quand un camp n’a plus personne debout. */
function checkEnd(c: Combat): boolean {
  if (c.phase !== "fight") return c.phase === "over";
  const standing = (side: Side) =>
    c.combatants.some((x) => x.side === side && up(x));
  if (standing("enemies") && standing("players")) return false;
  c.phase = "over";
  c.pending = undefined;
  note(
    c,
    standing("players")
      ? "Plus aucun ennemi debout : le combat est gagné."
      : "Plus aucun personnage debout : le combat est perdu.",
  );
  return true;
}

function rollInitiative(x: Combatant, die: Die) {
  const faces = roll(2, die);
  x.initiative = faces[0]! + faces[1]! + x.initiativeBonus;
  return { kind: "base" as const, faces };
}
const byInitiative = (c: Combat) => (a: string, b: string) => {
  const [x, y] = [find(c, a)!, find(c, b)!];
  return y.initiative! - x.initiative! || y.initiativeBonus - x.initiativeBonus;
};

/** Initiative de chacun (2d6 + bonus), puis premier tour. */
export function startCombat(c: Combat, die = d6) {
  if (c.phase !== "setup") throw new Error("Le combat a déjà commencé.");
  const fighters = c.combatants.filter((x) => !x.summoner);
  const dice = fighters.map((x) => rollInitiative(x, die));
  c.order = fighters.map(({ id }) => id).sort(byInitiative(c));
  for (const x of c.combatants) x.reactions = 1;
  c.phase = "fight";
  c.round = 1;
  c.turn = 0;
  const facesById = new Map(
    fighters.map((fighter, i) => [fighter.id, dice[i]!.faces]),
  );
  const scores = c.order.map((id) => find(c, id)!);
  note(
    c,
    `Initiative : ${scores.map((x) => x.name + " " + x.initiative).join(", ")}.`,
    {
      dice,
      roll: {
        action: "Jet d’initiative",
        result: scores.length
          ? scores[0]!.name + " ouvre le combat"
          : "Aucun combattant",
        details: scores.map(
          (x) =>
            x.name +
            " · " +
            facesById.get(x.id)!.join(" + ") +
            " + " +
            x.initiativeBonus +
            " = " +
            x.initiative,
        ),
        kind: "initiative",
      },
    },
  );
  begin(c);
}

/** Début du tour : points d’action et de réaction, puis En feu et Saignement. */
function refresh(c: Combat, x: Combatant) {
  x.turns++;
  x.actions = Math.max(0, 2 - (has(x, "stunned") ? 1 : 0) - (x.woke ? 1 : 0));
  x.reactions = 1;
  x.moves = x.diagonals = x.moveActions = 0;
  x.woke = x.acted = x.aimed = x.defensive = x.sprint = false;
  x.offensive = x.powerful = false;
  for (const id of ["burning", "bleeding"] as const) {
    const status = x.statuses.find((s) => s.id === id);
    if (!status) continue;
    hurt(
      c,
      x,
      id === "burning" ? 2 * status.levels : status.levels,
      statuses[id],
    );
    reduce(x, id, 1);
  }
}
/** Fin du tour : états expirés ; une invocation arrivée à terme disparaît. */
function finish(c: Combat, actor: Combatant) {
  for (const x of [actor, ...summonsOf(c, actor.id)]) {
    x.statuses = x.statuses.filter((s) => !s.until || s.until > x.turns);
    x.actions = x.moves = 0;
    if (x.summoner && --x.summonTurns! <= 0) vanish(c, x, "fin de sa durée");
  }
}
function advance(c: Combat) {
  if (++c.turn < c.order.length) return;
  c.turn = 0;
  c.round++;
}
/** Ouvre le tour courant ; passe ceux qui sont hors de combat. */
function begin(c: Combat) {
  for (let guard = 0; guard <= 2 * c.order.length; guard++) {
    const actor = current(c);
    if (!actor) return;
    for (const x of [actor, ...summonsOf(c, actor.id)]) refresh(c, x);
    if (checkEnd(c)) return;
    if (up(actor)) {
      note(c, `Round ${c.round} : tour de ${actor.name}.`);
      return;
    }
    finish(c, actor);
    advance(c);
  }
}

export function endTurn(c: Combat) {
  const actor = current(c);
  if (!actor || c.pending) throw new Error("Une décision est attendue.");
  finish(c, actor);
  advance(c);
  begin(c);
}

/** Peut agir maintenant : son tour, ou celui de son invocateur. */
export function canAct(c: Combat, id: string): boolean {
  const x = find(c, id);
  const actor = current(c);
  return (
    !!x &&
    !!actor &&
    !c.pending &&
    up(x) &&
    (x.id === actor.id || x.summoner === actor.id)
  );
}
function ready(c: Combat, id: string, actions = 1): Combatant {
  if (!canAct(c, id)) throw new Error("Ce n’est pas son tour.");
  const x = find(c, id)!;
  if (x.actions < actions) throw new Error("Plus assez de points d’action.");
  return x;
}
function spend(c: Combat, id: string): Combatant {
  const x = ready(c, id);
  x.actions--;
  x.acted = true;
  return x;
}

export function activeOptions(x: Combatant): Option[] {
  const loadout = x.loadout;
  if (!loadout) return x.options;
  const equipped = loadout.sets[loadout.active];
  return x.options.filter(
    (o) => o.kind !== "attack" || !o.weapon || equipped.includes(o.weapon),
  );
}
export function otherSet(x: Combatant) {
  const loadout = x.loadout;
  if (!loadout) return [];
  const ids = loadout.sets[loadout.active === 0 ? 1 : 0];
  return x.options.filter(
    (o): o is AttackOption => o.kind === "attack" && ids.includes(o.id),
  );
}
export function switchWeaponSet(c: Combat, id: string) {
  const x = ready(c, id);
  const next = otherSet(x);
  if (!x.loadout || !next.length) throw new Error("Aucun autre set équipé.");
  spend(c, id);
  x.loadout.active = x.loadout.active === 0 ? 1 : 0;
  note(
    c,
    `${x.name} passe au set ${x.loadout.active + 1} · ${next.map((o) => o.name).join(" et ")}.`,
    gesture(x, "draw"),
  );
}

// ── Déplacement ────────────────────────────────────────────────────────────

export interface Reach {
  /** Points de déplacement. */
  cost: number;
  /** Actions de déplacement à dépenser en plus des points restants. */
  actions: number;
  path: [number, number][];
}
const steps = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
] as const;

/**
 * Pas d’une case à sa voisine. Monter coûte 2 par case de hauteur (escalier,
 * échelle) ; sauter d’une case vers le bas ne coûte rien de plus ; descendre
 * de 2 se fait comme on monte.
 * ponytail: le schéma ne distingue pas escalier et paroi : pas de test
 * d’escalade, pas de chute volontaire.
 */
function stepCost(
  t: Terrain,
  from: number,
  to: number,
  diagonal: boolean,
  parity: number,
) {
  const base = diagonal && parity ? 2 : 1;
  const dh = t.cells[to]!.height - t.cells[from]!.height;
  return base + (dh > 0 ? 2 * dh : dh < -1 ? -2 * dh : 0);
}

/**
 * Cases que `id` peut atteindre ce tour, avec le chemin le moins coûteux et
 * les actions de déplacement à dépenser. Les cases occupées bloquent, et l’on
 * ne coupe pas entre deux cases bloquées.
 * ponytail: tous les personnages bloquent, alliés compris ; à arbitrer.
 */
export function reachable(c: Combat, id: string): Map<number, Reach> {
  const x = find(c, id)!;
  const t = terrain(c, x.level);
  const result = new Map<number, Reach>();
  const pace = speed(x);
  const budget = x.moves + pace * x.actions;
  if (has(x, "prone") || !budget) return result;
  const n = t.columns * t.rows;
  const open = (cx: number, cy: number) =>
    cx >= 0 &&
    cy >= 0 &&
    cx < t.columns &&
    cy < t.rows &&
    t.cells[cy * t.columns + cx]!.walkable;
  const taken = new Uint8Array(n);
  for (const o of c.combatants)
    if (o !== x && o.level === x.level) taken[o.y * t.columns + o.x] = 1;
  // État : case × parité des diagonales du tour.
  const cost = new Float64Array(2 * n).fill(Infinity);
  const previous = new Int32Array(2 * n).fill(-1);
  const start = (x.y * t.columns + x.x) * 2 + (x.diagonals % 2);
  cost[start] = 0;
  const buckets: number[][] = [[start]];
  for (let d = 0; d < buckets.length; d++)
    for (const state of buckets[d] ?? []) {
      if (cost[state] !== d) continue;
      const cell = state >> 1;
      const parity = state & 1;
      const cx = cell % t.columns;
      const cy = (cell - cx) / t.columns;
      for (const [dx, dy] of steps) {
        const [nx, ny] = [cx + dx, cy + dy];
        if (!open(nx, ny) || taken[ny * t.columns + nx]) continue;
        const diagonal = dx !== 0 && dy !== 0;
        if (diagonal && !open(cx + dx, cy) && !open(cx, cy + dy)) continue;
        const next = ny * t.columns + nx;
        const total = d + stepCost(t, cell, next, diagonal, parity);
        if (total > budget) continue;
        const nextState = next * 2 + (diagonal ? 1 - parity : parity);
        if (total >= cost[nextState]!) continue;
        cost[nextState] = total;
        previous[nextState] = state;
        (buckets[total] ??= []).push(nextState);
      }
    }
  for (let state = 0; state < 2 * n; state++) {
    const total = cost[state]!;
    const cell = state >> 1;
    if (total === Infinity || cell === start >> 1) continue;
    if ((result.get(cell)?.cost ?? Infinity) <= total) continue;
    const path: [number, number][] = [];
    for (let s = state; s !== start && s >= 0; s = previous[s]!)
      path.unshift([(s >> 1) % t.columns, Math.floor((s >> 1) / t.columns)]);
    result.set(cell, {
      cost: total,
      actions: total <= x.moves ? 0 : Math.ceil((total - x.moves) / pace),
      path,
    });
  }
  return result;
}

/** Cases menacées : arme de corps à corps (Allonge : 2 cases), 1 case de hauteur au plus. */
function threatens(c: Combat, o: Combatant, x: number, y: number) {
  const reach = Math.max(
    0,
    ...activeOptions(o)
      .filter(
        (option) =>
          isMelee(option) &&
          !option.spell &&
          !(option.kind === "attack" && option.unarmed),
      )
      .map(optionRange),
  );
  if (!reach) return false;
  const t = terrain(c, o.level);
  return (
    distance(o.x - x, o.y - y) <= reach &&
    Math.abs(heightAt(t, x, y) - heightAt(t, o.x, o.y)) <= 1
  );
}

/** Se déplace vers une case atteignable ; dépense les actions de déplacement nécessaires. */
export function move(c: Combat, id: string, x: number, y: number) {
  const mover = ready(c, id, 0);
  const t = terrain(c, mover.level);
  const target = reachable(c, id).get(y * t.columns + x);
  if (!target) throw new Error("Case hors de portée.");
  mover.actions -= target.actions;
  mover.moveActions += target.actions;
  mover.moves += target.actions * speed(mover);
  walk(c, { mover: id, path: target.path, asked: [] });
}

/** Pas à pas ; s’arrête pour une attaque d’opportunité possible. */
function walk(c: Combat, w: Walk) {
  const x = find(c, w.mover);
  if (!x) return;
  const t = terrain(c, x.level);
  const path: [number, number][] = [];
  const startHeight = heightAt(t, x.x, x.y);
  while (w.path.length) {
    if (!up(x) || has(x, "prone") || has(x, "restrained")) break;
    const [nx, ny] = w.path[0]!;
    const reactor = c.combatants.find(
      (o) =>
        !w.asked.includes(o.id) &&
        o.side !== x.side &&
        o.level === x.level &&
        up(o) &&
        o.reactions > 0 &&
        threatens(c, o, x.x, x.y) &&
        !threatens(c, o, nx, ny),
    );
    if (reactor) {
      c.pending = {
        kind: "opportunity",
        reactor: reactor.id,
        walk: { ...w, asked: [...w.asked, reactor.id] },
      };
      break;
    }
    const diagonal = nx !== x.x && ny !== x.y;
    const from = x.y * t.columns + x.x;
    x.moves -= stepCost(
      t,
      from,
      ny * t.columns + nx,
      diagonal,
      x.diagonals % 2,
    );
    if (diagonal) x.diagonals++;
    [x.x, x.y] = [nx, ny];
    path.push([nx, ny]);
    w = { ...w, path: w.path.slice(1), asked: [] };
  }
  const sprint = x.moveActions >= 2 && !x.acted;
  if (!c.pending && sprint) x.sprint = true;
  if (path.length)
    note(c, `${x.name} se déplace en (${x.x + 1}, ${x.y + 1}).`, {
      movement: { level: x.level, startHeight, path, sprint },
    });
}

/** Option effectivement utilisée quand ce combattant réagit au déplacement. */
export function opportunityAttack(reactor: Combatant) {
  return activeOptions(reactor).find(
    (o): o is AttackOption =>
      o.kind === "attack" && isMelee(o) && !o.spell && !o.unarmed,
  );
}

/** Attaque d’opportunité acceptée ou refusée, puis le déplacement reprend. */
export function react(c: Combat, accept: boolean, die = d6) {
  const pending = c.pending;
  if (pending?.kind !== "opportunity")
    throw new Error("Aucune réaction attendue.");
  c.pending = undefined;
  const reactor = find(c, pending.reactor);
  const mover = find(c, pending.walk.mover);
  const option = reactor && opportunityAttack(reactor);
  if (accept && reactor && mover && option) {
    reactor.reactions--;
    note(c, `${reactor.name} : attaque d’opportunité contre ${mover.name}.`);
    const before = [mover.x, mover.y];
    strike(c, reactor, option, [mover], die);
    if (mover.x !== before[0] || mover.y !== before[1]) {
      checkEnd(c);
      return;
    }
    if (c.pending || checkEnd(c)) return;
  }
  walk(c, pending.walk);
}

// ── Attaques ───────────────────────────────────────────────────────────────

/** Précision de `a` contre `t` (positive : seuil plus bas). */
function precision(c: Combat, a: Combatant, t: Combatant, o: AttackOption) {
  const ranged = !isMelee(o);
  const level = terrain(c, a.level);
  let p = o.profile.precision + (o.bonus?.precision ?? 0);
  if (a.aimed) p++;
  if (has(t, "marked")) p++;
  if (ranged && heightAt(level, t.x, t.y) <= heightAt(level, a.x, a.y) - 2) p++;
  if (t.defensive || t.sprint) p--;
  if (has(a, "blinded")) p--;
  if (has(t, "prone")) p += ranged ? -1 : 1;
  return p;
}

/** Effets payables en éclairs : dégâts, Perforant, états ; le reste est à arbitrer. */
export function lightningChoices(profile: AttackProfile): LightningChoice[] {
  const choices: LightningChoice[] = [];
  for (const ability of profile.abilities) {
    const cost = ability.costs.reduce(
      (n, cost) => n + (cost.type === "lightning" ? cost.amount : 0),
      0,
    );
    if (!cost) continue;
    const choice: LightningChoice = {
      id: ability.id,
      label: "",
      cost,
      repeatable: true,
      damage: 0,
      piercing: 0,
      levels: 0,
      adjudicate: false,
    };
    for (const { operation: op } of ability.effects) {
      if (op.type === "modifier" && op.statId === "damage")
        choice.damage += value(op.amount);
      else if (
        (op.type === "modifier" && op.statId === "piercing") ||
        (op.type === "keyword" && op.keywordId === "piercing")
      )
        choice.piercing += value(op.amount);
      else if (op.type === "apply-status" && op.statusId in statuses) {
        choice.status = op.statusId as StatusId;
        choice.levels = op.levels ? value(op.levels) : 1;
        choice.repeatable = stackable(choice.status);
      } else if (
        op.type === "movement" &&
        op.direction === "away-from-source"
      ) {
        choice.push = value(op.distance);
      } else if (op.type === "adjudicate" && op.handlerId === "disarm") {
        choice.disarm = true;
        choice.repeatable = false;
      } else if (
        op.type === "adjudicate" &&
        ["resolve-chain-bounce", "chain-lightning-repeat"].includes(
          op.handlerId,
        )
      ) {
        const range = op.parameters?.distance;
        choice.bounce = range?.type === "number" ? range.value : 3;
        choice.repeatable = false;
      } else if (!(
        op.type === "modify-rule" &&
        [
          "reuse-attack-successes",
          "reuse-attack-lightning",
          "apply-new-target-armor",
        ].includes(op.ruleId)
      ))
        choice.adjudicate = true;
    }

    choice.label =
      [
        choice.damage && `+${plural(choice.damage, "dégât")}`,
        choice.piercing && `Perforant ${choice.piercing}`,
        choice.push && `Poussée de ${plural(choice.push, "case")}`,
        choice.disarm && "Désarmement",
        choice.bounce && "Rebond",
        choice.adjudicate && (ability.name ?? ability.rulesText),
        choice.status &&
          statuses[choice.status] +
            (stackable(choice.status) ? ` ${choice.levels}` : ""),
      ]
        .filter(Boolean)
        .join(", ") + (choice.adjudicate ? " (suite à arbitrer)" : "");
    choices.push(choice);
  }
  return choices.sort((a, b) => b.cost - a.cost);
}

/** Cases d’une zone d’attaque visée en `x, y`. */
function areaCells(
  a: Combatant,
  targeting: Extract<Targeting, { type: "area" }>,
  x: number,
  y: number,
): [number, number][] {
  const { shape } = targeting;
  const around = (cx: number, cy: number, w: number, h: number) =>
    Array.from({ length: w * h }, (_, i): [number, number] => [
      cx - Math.floor(w / 2) + (i % w),
      cy - Math.floor(h / 2) + Math.floor(i / w),
    ]);
  if (shape.type === "adjacent")
    return around(a.x, a.y, 3, 3).filter(
      ([cx, cy]) => cx !== a.x || cy !== a.y,
    );
  if (shape.type === "square") return around(x, y, shape.width, shape.height);
  if (shape.type === "radius")
    return around(x, y, 2 * shape.cells + 1, 2 * shape.cells + 1).filter(
      ([cx, cy]) => distance(cx - x, cy - y) <= shape.cells,
    );
  throw new Error("Zone en ligne : à arbitrer par le MJ.");
}

/** `x, y` à portée : au contact, 1 case de hauteur d’écart au plus. */
export function inReach(
  c: Combat,
  a: Combatant,
  o: Option,
  x: number,
  y: number,
): boolean {
  const t = terrain(c, a.level);
  if (x < 0 || y < 0 || x >= t.columns || y >= t.rows) return false;
  const reach = has(a, "blinded")
    ? Math.min(1, optionRange(o))
    : optionRange(o);
  const dh = heightAt(t, x, y) - heightAt(t, a.x, a.y);
  return isMelee(o) || reach <= 1
    ? distance(x - a.x, y - a.y) <= reach && Math.abs(dh) <= 1
    : distance(x - a.x, y - a.y, dh) <= reach;
}

/** Cases d’une attaque de zone visée en `x, y` ; `undefined` : cible unique. */
export function zoneOf(
  c: Combat,
  a: Combatant,
  o: AttackOption,
  x: number,
  y: number,
): [number, number][] | undefined {
  const { targeting } = o.profile;
  if (targeting.type !== "area") return;
  const origin =
    targeting.origin === "adjacent-cell"
      ? distance(x - a.x, y - a.y) <= 1
      : targeting.shape.type === "adjacent" || inReach(c, a, o, x, y);
  if (!origin) throw new Error("Zone hors de portée.");
  return areaCells(a, targeting, x, y);
}

/** Personnages visés par une attaque en `x, y`, après contrôle de portée. */
export function targetsOf(
  c: Combat,
  a: Combatant,
  o: AttackOption,
  x: number,
  y: number,
): Combatant[] {
  const { targeting } = o.profile;
  const zone = zoneOf(c, a, o, x, y);
  if (zone && targeting.type === "area")
    return c.combatants.filter(
      (o) =>
        o.level === a.level &&
        zone.some(([cx, cy]) => cx === o.x && cy === o.y) &&
        (targeting.includesSelf || o !== a) &&
        (targeting.relation !== "enemy" || o.side !== a.side),
    );
  if (!optionRange(o))
    throw new Error("Portée non automatisée : à arbitrer par le MJ.");
  const target = occupant(c, a.level, x, y);
  if (!target) throw new Error("Aucune cible sur cette case.");
  if (target === a && !(targeting.type === "selected" && targeting.allowSelf))
    throw new Error("Impossible de se viser soi-même.");
  if (!inReach(c, a, o, x, y)) throw new Error("Cible hors de portée.");
  return [target];
}

const offensive = (o: Option) => o.kind !== "heal";
/** Paie actions et fatigue ; un sort puissant exclut toute autre action offensive. */
function pay(c: Combat, a: Combatant, o: Option) {
  if (a.actions < o.actions) throw new Error("Plus assez de points d’action.");
  if (offensive(o) && (a.powerful || (o.powerful && a.offensive)))
    throw new Error(
      "Un sort puissant interdit toute autre action offensive ce tour.",
    );
  if (!o.spell && a.maxFatigue !== undefined && o.fatigue > a.fatigue)
    throw new Error("Pas assez de fatigue.");
  a.actions -= o.actions;
  a.acted = true;
  if (offensive(o)) a.offensive = true;
  if (o.powerful) a.powerful = true;
  exhaust(c, a, o.fatigue, o.spell);
}

/** Attaque une case avec une arme, un sort offensif ou une technique. */
export function attack(
  c: Combat,
  id: string,
  optionId: string,
  x: number,
  y: number,
  die = d6,
) {
  const a = ready(c, id, 0);
  const o = activeOptions(a).find((o) => o.id === optionId);
  if (o?.kind !== "attack") throw new Error("Attaque inconnue.");
  const targets = targetsOf(c, a, o, x, y);
  pay(c, a, o);
  if (!targets.length)
    note(c, `${a.name} : ${o.name}, personne dans la zone.`, {
      strike: { attacker: a.id, option: o.id, x, y, hit: false },
    });
  strike(c, a, o, targets, die);
  checkEnd(c);
}

/** Les cibles d’une zone partagent les mêmes dés d’effets ou de pouvoir. */
function strike(
  c: Combat,
  a: Combatant,
  o: AttackOption,
  targets: Combatant[],
  die: Die,
) {
  const { profile } = o;
  const effectCount =
    profile.dice.type === "none"
      ? 0
      : profile.dice.count + (o.bonus?.effectDice ?? 0);
  const effects = roll(effectCount, die);
  const lightning = lightningOf(effects);
  const kind = profile.dice.type === "power" ? "power" : "effects";
  const backlash = kind === "power" ? effects.filter((f) => f === 1).length : 0;
  // Calculer les réserves et les seuils avant toute blessure ou poussée dans la zone.
  const attacks = targets.map((t) => {
    const pool = Math.max(1, o.dice - dodge(t) - penalty(a));
    const threshold = Math.min(6, 4 - precision(c, a, t, o));
    const faces = roll(pool, die);
    return { t, threshold, faces, count: successes(faces, threshold) };
  });
  a.aimed = false;
  exhaust(c, a, backlash, true);
  if (!targets.length && effects.length) {
    note(c, `${a.name} utilise ${o.name} · Zone vide.`, {
      dice: [{ kind, faces: effects }],
      roll: {
        action: a.name + " utilise " + o.name,
        result: "Aucune cible",
        details: [
          plural(lightning, "éclair") + " sans cible",
          ...(backlash ? ["Contrecoup · " + backlash + " fatigue"] : []),
        ],
      },
    });
  }
  const choices = lightningChoices(profile);
  for (const [index, { t, threshold, faces, count }] of attacks.entries()) {
    const x = t.x,
      y = t.y;
    const action = `${a.name} attaque ${t.name} avec ${o.name}`;
    const details = [
      plural(count, "réussite") + " au seuil de " + threshold + "+",
    ];
    if (effectCount)
      details.push(
        plural(lightning, "éclair") + (index ? " (jet commun)" : ""),
      );
    if (!index && backlash) details.push(`Contrecoup · ${backlash} fatigue`);
    const presentation = { action, result: count ? "Touché" : "Raté", details };
    const strike: NonNullable<LogEntry["strike"]> = {
      attacker: a.id,
      option: o.id,
      target: t.id,
      x,
      y,
      hit: count > 0,
    };
    note(c, `${action} · ${presentation.result} · ${details.join(" · ")}.`, {
      dice: [
        { kind: "base", faces, threshold },
        ...(!index && effects.length
          ? [{ kind, faces: effects } as const]
          : []),
      ],
      roll: presentation,
      strike,
    });
    if (!count) continue;
    const allocation = allocateLightning(c, a, t, targets, choices, lightning);
    const start = c.log.length;
    const { damage, impact } = land(c, a, t, o, count, allocation, die);
    strike.impact = impact;
    presentation.result = "Touché · " + plural(damage, "dégât");
    details.push(
      ...c.log
        .slice(start)
        .filter((entry) => !(entry.target === t.id && entry.amount === -damage))
        .map((entry) => entry.text),
    );
  }
}

/** À coût égal, le tri stable conserve l’ordre déclaré sur la fiche. */
function allocateLightning(
  c: Combat,
  a: Combatant,
  t: Combatant,
  targets: Combatant[],
  choices: LightningChoice[],
  lightning: number,
) {
  const paid: { choice: LightningChoice; times: number }[] = [];
  let left = lightning;
  let secondary: Combatant | undefined;
  const weapon = activeOptions(t).find(
    (option): option is AttackOption =>
      option.kind === "attack" && !!option.weapon,
  );
  for (const choice of choices) {
    if (choice.cost > left || (choice.disarm && !weapon)) continue;
    if (
      choice.status &&
      t.machine &&
      machineImmunities.has(choice.status) &&
      !choice.damage &&
      !choice.piercing &&
      !choice.push
    )
      continue;
    if (choice.bounce) {
      const range = choice.bounce;
      const dist = (other: Combatant) => distance(other.x - t.x, other.y - t.y);
      secondary = c.combatants
        .filter(
          (other) =>
            other.level === t.level &&
            other.side !== a.side &&
            up(other) &&
            !targets.includes(other) &&
            dist(other) <= range,
        )
        .sort((one, two) => dist(one) - dist(two))[0];
      if (!secondary) continue;
    }
    const times = choice.repeatable ? Math.floor(left / choice.cost) : 1;
    paid.push({ choice, times });
    left -= times * choice.cost;
  }
  return { paid, secondary, weapon };
}

/** Résout les dégâts après armure et les effets achetés, y compris sur le rebond. */
function land(
  c: Combat,
  a: Combatant,
  t: Combatant,
  o: AttackOption,
  count: number,
  { paid, secondary, weapon }: ReturnType<typeof allocateLightning>,
  die: Die,
) {
  const { profile } = o;
  let primaryDamage = 0;
  let impact: NonNullable<LogEntry["strike"]>["impact"];
  if (paid.length)
    note(
      c,
      `Effets · ${paid.map(({ choice, times }) => choice.label + (times > 1 ? " × " + times : "")).join(" · ")}.`,
    );
  const disarm = paid.some(({ choice }) => choice.disarm);
  const bonus = paid.reduce(
    (n, { choice, times }) => n + choice.damage * times,
    0,
  );
  const piercing =
    profile.piercing +
    (o.bonus?.piercing ?? 0) +
    paid.reduce((n, { choice, times }) => n + choice.piercing * times, 0);
  const raw =
    profile.damage.type === "successes"
      ? count + value(profile.damage.bonus)
      : profile.damage.type === "fixed"
        ? value(profile.damage.amount)
        : 0;
  for (const target of secondary ? [t, secondary] : [t]) {
    const damage =
      disarm || profile.damage.type === "none"
        ? 0
        : Math.max(0, raw + bonus - Math.max(0, target.armor - piercing));
    if (target === t) {
      primaryDamage = damage;
      if (disarm) impact = "weapon";
      else if (damage) impact = target.machine ? "metal" : "body";
      else if (profile.damage.type !== "none" && raw + bonus > 0)
        impact = "armor";
    }
    if (damage) hurt(c, target, damage, o.name);
    else if (!disarm && profile.damage.type !== "none")
      note(c, `${target.name} : l’armure absorbe tout.`);
    for (const { choice, times } of paid) {
      if (!find(c, target.id)) break;
      if (choice.status)
        applyStatus(
          c,
          target,
          choice.status,
          choice.levels * times,
          choice.status === "restrained" ? count : undefined,
        );
      if (choice.push) pushAway(c, a, target, choice.push * times);
      if (choice.disarm && weapon) resolveDisarm(c, target, weapon, count, die);
    }
  }
  return { damage: primaryDamage, impact };
}

function resolveDisarm(
  c: Combat,
  target: Combatant,
  weapon: AttackOption,
  count: number,
  die: Die,
) {
  const save = roll(escapePool(target), die);
  const defense = successes(save, 4);
  const resisted = defense >= count;
  const result = resisted ? "Arme conservée" : "Arme subtilisée";
  note(c, `${target.name} · ${result}.`, {
    dice: [{ kind: "base", faces: save, threshold: 4 }],
    ...(!resisted ? gesture(target, "disarm") : {}),
    roll: {
      action: target.name + " résiste au désarmement",
      result,
      details: [plural(defense, "réussite") + " / " + count + " requises"],
    },
  });
  if (!resisted) {
    target.options = target.options.filter(
      (option) => option.kind !== "attack" || option.weapon !== weapon.weapon,
    );
    applyStatus(c, target, "disarmed");
  }
}

function pushAway(
  c: Combat,
  source: Combatant,
  target: Combatant,
  cells: number,
) {
  const level = terrain(c, target.level);
  const dx = Math.sign(target.x - source.x),
    dy = Math.sign(target.y - source.y);
  for (let i = 0; i < cells; i++) {
    const x = target.x + dx,
      y = target.y + dy;
    if (!isFree(c, level.id, x, y)) break;
    const drop = heightAt(level, target.x, target.y) - heightAt(level, x, y);
    if (drop < -1) break;
    target.x = x;
    target.y = y;
    if (drop > 1) {
      hurt(c, target, 2 * (drop - 1), "chute");
      if (find(c, target.id)) applyStatus(c, target, "prone");
      break;
    }
  }
}

// ── Sorts sans attaque ─────────────────────────────────────────────────────

/** Soin : test du lanceur, PV par réussite, puis états retirés. */
export function heal(
  c: Combat,
  id: string,
  optionId: string,
  x: number,
  y: number,
  die = d6,
) {
  const a = ready(c, id, 0);
  const o = activeOptions(a).find((o) => o.id === optionId);
  if (o?.kind !== "heal") throw new Error("Soin inconnu.");
  const target = occupant(c, a.level, x, y);
  if (!target) throw new Error("Personne sur cette case.");
  if (!inReach(c, a, o, x, y)) throw new Error("Cible hors de portée.");
  pay(c, a, o);
  const faces = roll(Math.max(1, o.dice - penalty(a)), die);
  const count = successes(faces, 4);
  const before = target.health;
  if (count) {
    cure(c, target, count * o.perSuccess);
    for (const status of o.removes) reduce(target, status, 1);
  }
  const action = `${a.name} soigne ${target.name} avec ${o.name}`;
  const result = count
    ? `Soin · ${target.health - before} PV rendus`
    : "Soin raté";
  note(c, action + " · " + result + ".", {
    dice: [{ kind: "base", faces, threshold: 4 }],
    roll: { action, result, details: [plural(count, "réussite")] },
  });
}

/** Invocation : la créature apparaît sur une case libre et joue au tour de son invocateur. */
export function summon(
  c: Combat,
  id: string,
  optionId: string,
  x: number,
  y: number,
  creature: Combatant,
) {
  const a = ready(c, id, 0);
  const o = activeOptions(a).find((o) => o.id === optionId);
  if (o?.kind !== "summon") throw new Error("Invocation inconnue.");
  if (!isFree(c, a.level, x, y)) throw new Error("Case occupée ou bloquée.");
  pay(c, a, o);
  Object.assign(creature, {
    level: a.level,
    x,
    y,
    side: a.side,
    summoner: a.id,
    summonTurns: o.turns,
    actions: 2,
    reactions: 1,
    turns: 1,
  });
  if (a.player) creature.player = a.player;
  c.combatants.push(creature);
  note(
    c,
    `${a.name} invoque ${creature.name} pour ${plural(o.turns, "tour")}.`,
  );
}

// ── Actions de base ────────────────────────────────────────────────────────

export function aim(c: Combat, id: string) {
  const x = spend(c, id);
  x.aimed = true;
  note(
    c,
    `${x.name} vise : +1 en précision à sa prochaine attaque.`,
    gesture(x, "aim"),
  );
}
export function breathe(c: Combat, id: string) {
  if (find(c, id)?.maxFatigue === undefined)
    throw new Error("Une machine n’a pas de fatigue.");
  const x = spend(c, id);
  const gain = Math.min(x.breath, x.maxFatigue! - x.fatigue);
  x.fatigue += gain;
  note(c, `${x.name} souffle : +${gain} fatigue.`);
}
/** Mode défensif : dernière action du tour. */
export function defend(c: Combat, id: string) {
  const x = spend(c, id);
  x.defensive = true;
  x.actions = 0;
  note(c, `${x.name} passe en mode défensif.`);
}
export function standUp(c: Combat, id: string) {
  if (!has(find(c, id)!, "prone")) throw new Error("Il n’est pas à terre.");
  const x = spend(c, id);
  reduce(x, "prone");
  note(c, `${x.name} se relève.`, gesture(x, "rise"));
}
export const escapePool = (x: Combatant) => Math.max(1, x.escape - penalty(x));
/** Se libérer : Muscle + Finesse contre la force de l’entrave. */
export function escape(c: Combat, id: string, die = d6) {
  const status = find(c, id)?.statuses.find((s) => s.id === "restrained");
  if (!status) throw new Error("Il n’est pas entravé.");
  const x = spend(c, id);
  const faces = roll(escapePool(x), die);
  const count = successes(faces, 4);
  const freed = count >= (status.strength ?? 1);
  if (freed) reduce(x, "restrained");
  note(
    c,
    `${x.name} tente de se libérer : ${freed ? "libre" : "toujours entravé"}.`,
    {
      dice: [{ kind: "base", faces, threshold: 4 }],
      roll: {
        action: x.name + " tente de se libérer",
        result: freed ? "Libéré" : "Toujours entravé",
        details: [
          plural(count, "réussite") +
            " / " +
            (status.strength ?? 1) +
            " requises",
        ],
      },
    },
  );
}
/** Éteindre les flammes ou compresser la plaie : 1 niveau de moins. */
export function tend(c: Combat, id: string, status: "burning" | "bleeding") {
  if (!has(find(c, id)!, status))
    throw new Error(`Pas d’état ${statuses[status]}.`);
  const x = spend(c, id);
  reduce(x, status, 1);
  note(c, `${x.name} : ${statuses[status]} −1.`);
}

// ── Pouvoirs du MJ ─────────────────────────────────────────────────────────

export const isFree = (c: Combat, level: string, x: number, y: number) => {
  const t = terrain(c, level);
  return (
    !!t &&
    x >= 0 &&
    y >= 0 &&
    x < t.columns &&
    y < t.rows &&
    t.cells[y * t.columns + x]!.walkable &&
    !occupant(c, level, x, y)
  );
};

/** Dégâts bruts, sans armure. */
export function inflict(c: Combat, id: string, amount: number) {
  const x = find(c, id);
  if (!x) return;
  hurt(c, x, amount, "MJ");
  checkEnd(c);
}
/** PV rendus, sans les effets d’un soin. */
export function restoreHealth(c: Combat, id: string, amount: number) {
  const x = find(c, id);
  if (x) restore(c, x, amount);
}
/** Ajoute un personnage ; en plein combat, il prend sa place dans l’initiative. */
export function place(c: Combat, x: Combatant, die = d6) {
  if (!isFree(c, x.level, x.x, x.y))
    throw new Error("Case occupée ou bloquée.");
  c.combatants.push(x);
  if (c.phase !== "fight" || x.summoner) return;
  const dice = rollInitiative(x, die);
  const order = [...c.order, x.id].sort(byInitiative(c));
  const index = order.indexOf(x.id);
  c.order.splice(index, 0, x.id);
  if (index <= c.turn) c.turn++;
  note(c, `${x.name} entre dans le combat (initiative ${x.initiative}).`, {
    dice: [dice],
    roll: {
      action: x.name + " lance son initiative",
      result: "Initiative " + x.initiative,
      details: [],
      kind: "initiative",
    },
  });
}
export function remove(c: Combat, id: string) {
  const index = c.order.indexOf(id);
  const wasCurrent = c.phase === "fight" && index === c.turn;
  for (const x of c.combatants.filter((x) => x.id === id || x.summoner === id))
    c.combatants.splice(c.combatants.indexOf(x), 1);
  if (index >= 0) {
    c.order.splice(index, 1);
    if (index < c.turn) c.turn--;
  }
  const pending = c.pending;
  if (pending && (pending.reactor === id || pending.walk.mover === id))
    c.pending = undefined;
  if (c.phase !== "fight" || checkEnd(c) || !wasCurrent) return;
  if (c.turn >= c.order.length) {
    c.turn = 0;
    c.round++;
  }
  begin(c);
}
export function teleport(
  c: Combat,
  id: string,
  level: string,
  x: number,
  y: number,
) {
  const o = find(c, id);
  if (!o) return;
  if (!isFree(c, level, x, y)) throw new Error("Case occupée ou bloquée.");
  Object.assign(o, { level, x, y });
}

// ── Fiches → combattants ───────────────────────────────────────────────────

export interface Catalogs {
  bestiary: Record<string, BestiaryDefinition>;
  equipment: Record<string, EquipmentDefinition>;
  spells: Record<string, SpellDefinition>;
  techniques: Record<string, TechniqueDefinition>;
}
/** Ce qu’il faut d’une fiche de personnage pour combattre. */
export interface CharacterSheet {
  id: string;
  name: string;
  attributes: PlayerAttributeBlock;
  metal: number;
  health: number;
  fatigue: number;
  skills: Partial<Record<string, number>>;
  specializations: Partial<Record<string, number>>;
  /** IDs du catalogue d’équipement : armes et armure portées. */
  equipment: string[];
  weaponSets?: [string[], string[]];
  spells: string[];
  techniques: string[];
}
type Place = Pick<Combatant, "id" | "level" | "x" | "y">;

function fresh(
  sheet: Omit<
    Combatant,
    | "health"
    | "fatigue"
    | "statuses"
    | "turns"
    | "actions"
    | "reactions"
    | "moves"
    | "diagonals"
    | "moveActions"
    | "acted"
    | "aimed"
    | "defensive"
    | "sprint"
    | "offensive"
    | "powerful"
    | "woke"
  >,
): Combatant {
  return {
    ...sheet,
    health: sheet.maxHealth,
    fatigue: sheet.maxFatigue ?? 0,
    statuses: [],
    turns: 0,
    actions: 0,
    reactions: 1,
    moves: 0,
    diagonals: 0,
    moveActions: 0,
    acted: false,
    aimed: false,
    defensive: false,
    sprint: false,
    offensive: false,
    powerful: false,
    woke: false,
  };
}

const actionCost = (costs: RuleCost[]) =>
  costs.find((cost) => cost.type === "action-points")?.amount ?? 1;
const fatigueCost = (costs: RuleCost[]) => {
  const cost = costs.find((cost) => cost.type === "fatigue");
  return cost?.type === "fatigue" ? value(cost.amount) : 0;
};
function attackOption(
  id: string,
  name: string,
  profile: AttackProfile,
  dice: number,
): AttackOption {
  return {
    kind: "attack",
    id,
    name,
    profile,
    dice,
    actions: actionCost(profile.costs),
    fatigue: 0,
    spell: false,
    powerful: profile.keywords.some((k) => k.keywordId === "powerful"),
  };
}

/** Mains nues, sans arme Unarmed : contact, aucun dé d’effet, −1 dégât. */
const unarmed: AttackProfile = {
  id: "unarmed",
  name: "Mains nues",
  pool: {
    type: "calculated",
    attributeIds: ["muscle", "finesse"],
    attributeCombination: "maximum",
    skillId: "melee",
    specializationId: "unarmed",
  },
  range: { type: "contact" },
  targeting: {
    type: "selected",
    relation: "any",
    count: 1,
    range: { type: "contact" },
  },
  dice: { type: "none" },
  damage: {
    type: "successes",
    resourceId: "health",
    bonus: { type: "fixed", value: -1 },
  },
  piercing: 0,
  precision: 0,
  keywords: [],
  costs: [{ type: "action-points", amount: 1 }],
  abilities: [],
  rulesText: "Corps à corps, contact, aucun dé d’effet et −1 dégât.",
};

/**
 * Combattant d’après une fiche : armes, mains nues, techniques d’attaque et
 * sorts dont la résolution est automatisée (attaque, soin, invocation).
 * ponytail: seules les techniques qui modifient précision, dés d’effets et
 * Perforant de l’arme sont proposées ; les autres attendent leur résolution.
 */
export function characterCombatant(
  sheet: CharacterSheet,
  catalogs: Catalogs,
  place: Place,
): Combatant {
  const a = sheet.attributes;
  const attribute = (id: string) =>
    id === "magic"
      ? Math.min(a.magic, Math.max(0, 6 - sheet.metal))
      : (a[id as keyof PlayerAttributeBlock] ?? 0);
  const rank = (skill?: string, specialization?: string) =>
    (skill ? (sheet.skills[skill] ?? 0) : 0) +
    (specialization ? (sheet.specializations[specialization] ?? 0) : 0);
  const pool = (p: AttackProfile["pool"]) => {
    if (p.type === "fixed") return p.dice;
    const values = p.attributeIds.map(attribute);
    const base =
      p.attributeCombination === "maximum"
        ? Math.max(0, ...values)
        : values.reduce((n, v) => n + v, 0);
    return base + rank(p.skillId, p.specializationId) + value(p.bonus);
  };
  const items = sheet.equipment.flatMap((id) => catalogs.equipment[id] ?? []);
  const weapons = items.filter((item) => item.type === "weapon");
  const options: Option[] = weapons.map((w) => {
    const profile = {
      ...w.attack,
      keywords: [...w.attack.keywords, ...w.keywords],
    };
    return {
      ...attackOption(w.id, w.name, profile, pool(profile.pool)),
      weapon: w.id,
      source: { family: "equipment", id: w.id },
    };
  });
  if (
    !weapons.some(
      (w) =>
        w.attack.pool.type === "calculated" &&
        w.attack.pool.specializationId === "unarmed",
    )
  )
    options.push({
      ...attackOption("unarmed", "Mains nues", unarmed, pool(unarmed.pool)),
      unarmed: true,
    });

  for (const id of sheet.techniques) {
    const technique = catalogs.techniques[id];
    const plan = technique?.attacks[0];
    const activation = technique?.abilities.find(
      (ab) => ab.activation.type === "action",
    );
    if (!technique || !plan || !activation || plan.base !== "active-weapon")
      continue;
    const bonus = { precision: 0, effectDice: 0, piercing: 0 };
    const automated = plan.effects.every(({ operation: op }) => {
      if (op.type === "modifier" && op.statId === "precision")
        bonus.precision += value(op.amount);
      else if (op.type === "modifier" && op.statId === "effect-dice")
        bonus.effectDice += value(op.amount);
      else if (op.type === "keyword" && op.keywordId === "piercing")
        bonus.piercing += value(op.amount);
      else return false;
      return true;
    });
    // Un plan vide peut porter une charge ou une attaque de zone : ces
    // mécaniques ne doivent pas devenir une attaque ordinaire par défaut.
    if (!automated || !plan.effects.length) continue;
    for (const w of weapons) {
      const p = w.attack.pool;
      if (p.type !== "calculated" || p.skillId !== plan.skillId) continue;
      if (
        technique.requirements.some(
          (r) =>
            r.type === "specialization" &&
            r.specializationId !== p.specializationId,
        )
      )
        continue;
      const option = options.find((o) => o.id === w.id) as AttackOption;
      options.push({
        ...option,
        id: `${technique.id}:${w.id}`,
        name: `${technique.name} (${w.name})`,
        actions: actionCost(activation.costs),
        fatigue: fatigueCost(activation.costs),
        bonus,
        source: { family: "techniques", id: technique.id },
      });
    }
  }

  for (const id of sheet.spells) {
    const spell = catalogs.spells[id];
    const cast = spell?.abilities.find((ab) => ab.activation.type === "action");
    if (!spell || !cast) continue;
    const base = {
      id: spell.id,
      name: spell.name,
      actions: actionCost(cast.costs),
      fatigue: spell.fatigue,
      spell: true,
      powerful: spell.powerful || spell.kind === "invocation",
      source: { family: "spells" as const, id: spell.id },
    };
    const effect = (type: string) =>
      cast.effects.find((e) => e.operation.type === type);
    const summoned = effect("summon");
    const healing = effect("heal")?.operation;
    if (spell.resolution === "attack" && spell.attacks[0])
      options.push({
        ...base,
        kind: "attack",
        profile: spell.attacks[0],
        dice: pool(spell.attacks[0].pool),
      });
    else if (summoned?.operation.type === "summon")
      options.push({
        ...base,
        kind: "summon",
        creature: summoned.operation.creature.definitionId,
        turns: summoned.duration.type === "turns" ? summoned.duration.count : 1,
      });
    else if (healing?.type === "heal" && healing.amount.type === "formula") {
      const perSuccess = healing.amount.terms.find(
        ({ source }) =>
          source.type === "context" && source.key === "spell-successes",
      )?.coefficient;
      if (!perSuccess) continue;
      options.push({
        ...base,
        kind: "heal",
        dice: attribute("magic") + rank("sorcery", spell.specializationId),
        range: spell.range.type === "cells" ? value(spell.range.distance) : 1,
        perSuccess,
        removes: cast.effects.flatMap(({ operation: op }) =>
          op.type === "remove-status" && op.statusId in statuses
            ? [op.statusId as StatusId]
            : [],
        ),
      });
    }
  }

  return fresh({
    ...place,
    name: sheet.name,
    side: "players",
    source: { kind: "player", id: sheet.id },
    player: sheet.id,
    maxHealth: sheet.health,
    maxFatigue: sheet.fatigue,
    armor: Math.max(
      0,
      ...items.map((item) => (item.type === "armor" ? item.armor : 0)),
    ),
    dodge: Math.floor(a.finesse / 3),
    movement: Math.floor((18 + a.muscle + a.finesse) / 6),
    initiativeBonus: a.finesse + a.cool,
    breath: Math.max(a.will, a.grit),
    escape: a.muscle + a.finesse,
    machine: false,
    ...(sheet.weaponSets && {
      loadout: {
        sets: [[...sheet.weaponSets[0]], [...sheet.weaponSets[1]]],
        active: 0 as const,
      },
    }),
    options,
  });
}

/** Créature du bestiaire : profil et réserves déjà calculés par la fiche. */
export function creatureCombatant(
  definition: BestiaryDefinition,
  place: Place,
  side: Side = "enemies",
): Combatant {
  const { profile, attributes } = definition;
  return fresh({
    ...place,
    name: definition.name,
    side,
    source: { kind: "creature", id: definition.id },
    maxHealth: profile.health,
    ...(profile.fatigue === undefined ? {} : { maxFatigue: profile.fatigue }),
    armor: profile.armor,
    dodge: profile.dodge,
    movement: profile.movement,
    initiativeBonus: profile.initiative,
    breath: Math.max(attributes.will ?? 0, attributes.grit),
    escape: attributes.muscle + attributes.finesse,
    machine: definition.creatureType === "machine",
    options: definition.attacks.map((attack) => ({
      ...attackOption(
        attack.id,
        attack.name,
        attack,
        attack.pool.type === "fixed" ? attack.pool.dice : 0,
      ),
      weapon: definition.equipment.find(
        (item) => item.reference.definitionId === attack.id,
      )?.reference.definitionId,
    })),
  });
}
