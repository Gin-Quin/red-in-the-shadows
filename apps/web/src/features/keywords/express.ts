import { basicActionArt } from "./basic-actions";
import { spellCopy, techniqueCopy, type AbilityCopy } from "./ability-copy";
import type { CombatPreviewCatalogs } from "../../lib/catalogs";
import type {
  AttackProfile,
  BaseDefinition,
  RuleCost,
  Targeting,
} from "../../../../../packages/game/src/shared";
import type { EquipmentDefinition } from "../../../../../packages/game/src/catalogs/equipment";
import type { VehicleDefinition } from "../../../../../packages/game/src/catalogs/vehicles";
import type { SpellDefinition } from "../../../../../packages/game/src/catalogs/spells";
import type { TechniqueDefinition } from "../../../../../packages/game/src/catalogs/techniques";
import type { Option } from "../../../../../packages/game/src/combat";

type Definition =
  | EquipmentDefinition
  | VehicleDefinition
  | SpellDefinition
  | TechniqueDefinition;

export interface ExpressCard extends AbilityCopy {
  art?: BaseDefinition["illustration"];
  actions?: number;
  reactions?: number;
  fatigue?: number;
  range?: string;
  area?: string;
  usage?: string;
  base?: number | "Base";
  extra?: { type: "effects" | "power"; count: number };
  related?: { name: string; source: string };
}

function costs(list: RuleCost[]) {
  const fatigue = list.find((c) => c.type === "fatigue")?.amount;
  return {
    actions: list.find((c) => c.type === "action-points")?.amount,
    reactions: list.find((c) => c.type === "reaction-points")?.amount,
    fatigue: fatigue?.type === "fixed" ? fatigue.value : undefined,
  };
}

function rangeText(range: AttackProfile["range"]) {
  switch (range.type) {
    case "cells":
      if (range.distance.type === "fixed")
        return (
          range.distance.value +
          (range.distance.value === 1 ? " case" : " cases")
        );
      return;
    case "contact":
      return "Contact";
    case "self":
      return "Soi";
    case "unlimited":
      return "Illimitée";
    case "hacking-link":
      return "Liaison";
    case "unspecified":
      return;
  }
}

function areaText(target?: Targeting) {
  if (target?.type !== "area") return;
  const s = target.shape;
  switch (s.type) {
    case "square":
      return s.width + "×" + s.height;
    case "line":
      return "Ligne " + s.length + "×" + s.width;
    case "radius":
      return "Rayon " + s.cells;
    case "adjacent":
      return "Cases adjacentes";
  }
}

function damageText(damage: AttackProfile["damage"]) {
  if (damage.type === "none") return;
  const unit = damage.resourceId === "fatigue" ? " de fatigue" : "";
  if (damage.type === "fixed") {
    if (damage.amount.type === "fixed")
      return (
        damage.amount.value +
        (damage.amount.value > 1 ? " dégâts" : " dégât") +
        unit
      );
    return;
  }
  const bonus = damage.bonus.type === "fixed" ? damage.bonus.value : 0;
  return (
    "1 dégât" +
    unit +
    " par réussite" +
    (bonus
      ? " (" + (bonus > 0 ? "+" : "−") + Math.abs(bonus) + " au total)"
      : "")
  );
}

// Le texte de carte conserve les conditions et les choix du créateur.
// Seules les mentions entièrement représentées par les pictogrammes disparaissent.
function effectLines(text: string, card: ExpressCard) {
  return text.split(/\s*;\s*/).filter((line) => {
    if (!line || line === "—") return false;
    const power = /^attaque, (\d+) dés? de pouvoir$/i.exec(line);
    if (
      power &&
      card.extra?.type === "power" &&
      card.extra.count === Number(power[1])
    )
      return false;
    if (
      card.area &&
      line.replace(/\s/g, "").toLowerCase() === "zone" + card.area.toLowerCase()
    )
      return false;
    if (
      card.area === "Cases adjacentes" &&
      line.toLowerCase() === "zone : toutes les cases adjacentes"
    )
      return false;
    if (/^\d+ fatigue$/.test(line) && Number.parseInt(line) === card.fatigue)
      return false;
    if (line === card.actions + " actions, " + card.fatigue + " fatigue")
      return false;
    return true;
  });
}

export function profileExpress(
  profile: AttackProfile,
  text = profile.rulesText,
): ExpressCard {
  const card: ExpressCard = {
    ...costs(profile.costs),
    range: rangeText(profile.range),
    area: areaText(profile.targeting),
    base: profile.pool.type === "fixed" ? profile.pool.dice : "Base",
    extra: profile.dice.type === "none" ? undefined : profile.dice,
    lines: [],
  };
  if (
    profile.range.type === "contact" &&
    profile.keywords.some((k) => k.keywordId === "reach")
  )
    card.range = "2 cases";
  const damage = damageText(profile.damage);
  if (damage) card.lines.push(damage);
  const bonus = profile.damage.type === "successes" && profile.damage.bonus;
  const shownBonus =
    bonus && bonus.type === "fixed" && bonus.value > 0
      ? "+" + bonus.value + (bonus.value === 1 ? " dégât" : " dégâts")
      : undefined;
  card.lines.push(
    ...effectLines(text, card).filter((line) => line !== shownBonus),
  );
  return card;
}

export function catalogExpress(def: Definition): ExpressCard | undefined {
  if ("type" in def) {
    if (def.type !== "weapon" && def.type !== "mounted-weapon") return;
    const card = profileExpress(def.attack);
    if (
      "keywords" in def &&
      def.attack.range.type === "contact" &&
      def.keywords.some((k) => k.keywordId === "reach")
    )
      card.range = "2 cases";
    return { ...card, art: def.illustration };
  }
  const primary = def.abilities[0];
  const activation = costs(primary?.costs ?? []);
  if ("kind" in def) {
    const profile = def.attacks[0];
    const card: ExpressCard = profile
      ? profileExpress(profile, def.rulesText)
      : {
          lines: [],
          range: rangeText(def.range),
          area: areaText(primary?.targeting),
          base: def.tests.some((t) => t.subject === "caster")
            ? "Base"
            : undefined,
        };
    if (!profile) {
      Object.assign(card, spellCopy(def));
      if (def.powerful) card.usage = "Sort puissant";
    }
    if (def.kind === "invocation") {
      const creature = def.references.find(
        (ref) => ref.catalogType === "bestiary",
      );
      if (creature)
        card.related = {
          name: "Fiche du bestiaire",
          source: "/regles/bestiaire#" + creature.definitionId,
        };
    }
    if (def.duration?.type === "turns")
      card.duration =
        def.duration.count + (def.duration.count === 1 ? " tour" : " tours");
    return {
      ...card,
      ...activation,
      fatigue: def.fatigue,
      art: def.illustration,
    };
  }
  const usage = primary?.activation.type;
  return {
    ...activation,
    art: def.illustration,
    usage:
      usage === "reaction" && !activation.reactions
        ? "Réaction"
        : usage === "passive"
          ? "Passive"
          : usage === "triggered"
            ? "Déclenchée"
            : usage === "free"
              ? "Gratuite"
              : undefined,
    ...(usage === "action" && !def.attacks.length && primary
      ? {
          range:
            primary.targeting?.type === "selected"
              ? rangeText(primary.targeting.range)
              : undefined,
          area: areaText(primary.targeting),
          base: primary.effects.some(
            (effect) => effect.operation.type === "perform-test",
          )
            ? ("Base" as const)
            : undefined,
        }
      : {}),
    ...techniqueCopy(def),
  };
}

export function optionExpress(
  o: Option,
  catalogs: Pick<
    CombatPreviewCatalogs,
    "equipment" | "spells" | "techniques" | "cyberware"
  >,
): ExpressCard {
  const def = o.source ? catalogs[o.source.family][o.source.id] : undefined;
  const fromCard = def && catalogExpress(def);
  let card: ExpressCard;
  if (o.kind === "attack") {
    card = profileExpress(
      o.profile,
      o.source?.family === "spells" && def
        ? def.rulesText
        : o.profile.rulesText,
    );
    if (o.source?.family === "techniques" && fromCard) {
      // La technique modifie les capacités propres à l’arme équipée.
      const weapon = o.weapon && catalogs.equipment[o.weapon];
      const origin = weapon ? weapon.name + " · " : "";
      card.lines = [
        ...fromCard.lines,
        ...card.lines.map((line, i) => (i === 0 ? origin + line : line)),
      ];
    }
    if (o.bonus?.effectDice)
      card.extra = {
        type: card.extra?.type ?? "effects",
        count: (card.extra?.count ?? 0) + o.bonus.effectDice,
      };
  } else {
    card = fromCard ?? { lines: [] };
    if (o.kind === "summon")
      card.duration = o.turns + (o.turns === 1 ? " tour" : " tours");
  }
  const art =
    def?.illustration ??
    catalogs.equipment[o.id]?.illustration ??
    catalogs.spells[o.id]?.illustration ??
    (o.kind === "attack" && o.weapon
      ? catalogs.cyberware[o.weapon]?.illustration
      : undefined) ??
    (o.kind === "attack" && o.unarmed
      ? basicActionArt("Mains nues")
      : undefined);
  return {
    ...card,
    art,
    actions: o.actions,
    fatigue: o.fatigue || card.fatigue,
    base: o.kind === "summon" ? undefined : o.dice,
  };
}
