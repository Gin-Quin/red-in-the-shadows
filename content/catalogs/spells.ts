import type {
  SpellDefinition,
  SpellsCatalog,
} from "../../packages/game/src/catalogs/spells";
import {
  ability,
  definition,
  effect,
  fixed,
  type AttackProfile,
  type NumericValue,
  type RuleAbility,
  type RuleCondition,
  type RuleDuration,
  type RuleEffect,
  type RuleOperation,
  type RuleTest,
  type Targeting,
} from "../../packages/game/src/shared";
import atlases from "../rulebook/spell-icons.json";

// Les aides construisent uniquement des objets typés ; aucun Markdown n’est lu ici.
const successes: NumericValue = {
  type: "reference",
  source: { type: "context", key: "spell-successes" },
};
const target: Targeting = { type: "event-target" };
const selected = (
  range: SpellDefinition["range"],
  allowSelf = true,
  lineOfSight?: boolean,
): Targeting => ({
  type: "selected",
  relation: "any",
  count: 1,
  range,
  allowSelf,
  ...(lineOfSight === undefined ? {} : { lineOfSight }),
});
const turns = (
  count: number,
  anchor = "caster",
  expiresAt = "turn-start",
): RuleDuration => ({ type: "turns", count, anchor, expiresAt });
const threshold = (value: number): RuleCondition[] => [
  { type: "comparison", left: successes, operator: ">=", right: fixed(value) },
];
const fact = (
  factId: string,
  subject: string,
  expected = true,
): RuleCondition => ({ type: "fact", factId, subject, expected });
const status = (
  id: string,
  statusId: string,
  options: Partial<RuleEffect> = {},
): RuleEffect =>
  effect(
    id,
    {
      type: "apply-status",
      statusId,
      ...(["burning", "bleeding"].includes(statusId)
        ? { levels: fixed(1) }
        : {}),
    },
    { target, duration: { type: "status-default" }, ...options },
  );
const removeStatus = (
  id: string,
  statusId: string,
  levels?: number,
): RuleEffect =>
  effect(
    id,
    {
      type: "remove-status",
      statusId,
      ...(levels === undefined ? {} : { levels: fixed(levels) }),
    },
    { target },
  );
const rule = (
  id: string,
  ruleId: string,
  options: Partial<RuleEffect> = {},
): RuleEffect =>
  effect(id, { type: "modify-rule", ruleId, enabled: true }, options);
const adjudicate = (
  id: string,
  instruction: string,
  options: Partial<RuleEffect> = {},
  parameters?: Extract<RuleOperation, { type: "adjudicate" }>["parameters"],
): RuleEffect =>
  effect(
    id,
    {
      type: "adjudicate",
      handlerId: id,
      instruction,
      references: [],
      ...(parameters ? { parameters } : {}),
    },
    options,
  );
const heal = (id: string, perSuccess: number): RuleEffect =>
  effect(
    id,
    {
      type: "heal",
      resourceId: "health",
      amount: {
        type: "formula",
        base: 0,
        terms: [
          {
            source: { type: "context", key: "spell-successes" },
            coefficient: perSuccess,
          },
        ],
      },
    },
    { target },
  );
const lightning = (
  id: string,
  cost: number,
  rulesText: string,
  operation: RuleOperation,
): RuleAbility =>
  ability(id, {
    rulesText,
    activation: { type: "free" },
    costs: [{ type: "lightning", amount: cost }],
    targeting: target,
    activationConditions: [fact("attack-hit", "target")],
    effects: [
      effect(`${id}-effect`, operation, {
        target,
        duration:
          operation.type === "apply-status"
            ? { type: "status-default" }
            : { type: "attack" },
      }),
    ],
  });
const damageLightning = (id: string, amount: number): RuleAbility =>
  lightning(id, 1, `⚡ +${amount} dégât${amount > 1 ? "s" : ""}`, {
    type: "modifier",
    statId: "damage",
    amount: fixed(amount),
    mode: "add",
    scope: "incoming-attack",
  });
const statusLightning = (id: string, statusId: string, cost = 1): RuleAbility =>
  lightning(id, cost, `${"⚡".repeat(cost)} ${statusId}`, {
    type: "apply-status",
    statusId,
    ...(statusId === "burning" ? { levels: fixed(1) } : {}),
  });
const area = (
  width: number,
  origin: string,
  range: SpellDefinition["range"],
  relation = "any",
  includesSelf = true,
): Targeting => ({
  type: "area",
  shape: { type: "square", width, height: width },
  origin,
  range,
  relation,
  includesSelf,
});
const cellRange = (distance: number): SpellDefinition["range"] => ({
  type: "cells",
  distance: fixed(distance),
});
const selfRange: SpellDefinition["range"] = { type: "self" };
const contact: SpellDefinition["range"] = { type: "contact" };
const illustration = (id: string): SpellDefinition["illustration"] => {
  const atlas = atlases.find((entry) => entry.ids.includes(id));
  return atlas
    ? {
        type: "atlas",
        file: atlas.file,
        columns: atlas.columns,
        rows: atlas.rows,
        index: atlas.ids.indexOf(id),
      }
    : undefined;
};
const castingTest = (
  specializationId: string,
  minimum?: number,
  mentalTarget = true,
): RuleTest => ({
  id: "casting-test",
  subject: "caster",
  attributeIds: ["magic"],
  attributeCombination: "sum",
  skillId: "sorcery",
  specializationId,
  difficulty:
    minimum === undefined
      ? {
          type: "unspecified",
          reason:
            "Le nombre de réussites détermine l’effet ; aucun minimum supplémentaire n’est indiqué.",
        }
      : fixed(minimum),
  successThreshold: 4,
  ...(specializationId === "illusion" && mentalTarget
    ? {
        bonusDice: {
          type: "formula" as const,
          base: 0,
          terms: [
            {
              source: {
                type: "attribute" as const,
                attributeId: "will",
                subject: "target",
              },
              coefficient: -1,
            },
          ],
          divisor: 3,
          rounding: "ceiling",
        },
      }
    : {}),
});
type SpellInput = {
  id: string;
  name: string;
  tier: number;
  specializationId: string;
  fatigue: number;
  range: SpellDefinition["range"];
  rulesText: string;
  powerful?: boolean;
  targeting?: Targeting;
  effects?: RuleEffect[];
  attacks?: AttackProfile[];
  tests?: RuleTest[];
  unresolved?: string[];
};
function spell(input: SpellInput): SpellDefinition {
  const targeting =
    input.targeting ??
    (input.range.type === "self" ? { type: "self" } : selected(input.range));
  const powerful = input.powerful ?? false;
  return {
    ...definition(
      input.id,
      input.name,
      { chapter: "magie", section: input.specializationId },
      {
        tier: input.tier,
        rulesText: input.rulesText,
        illustration: illustration(input.id),
        requirements: [
          {
            type: "attribute",
            attributeId: "magic",
            minimum: input.tier === 1 ? 2 : 3,
          },
        ],
        abilities: [
          ability("cast", {
            rulesText: input.rulesText,
            activation: { type: "action" },
            activationConditions: powerful
              ? [fact("other-offensive-action-this-turn", "caster", false)]
              : [],
            targeting,
            costs: [
              { type: "action-points", amount: 1 },
              {
                type: "fatigue",
                amount: fixed(input.fatigue),
                overflow: "health",
              },
            ],
            effects: [
              ...(input.effects ?? []),
              ...(powerful
                ? [
                    rule(
                      "powerful-turn-restriction",
                      "no-other-offensive-action-this-turn",
                      {
                        duration: {
                          type: "until",
                          eventId: "turn-end",
                          subject: "caster",
                        },
                      },
                    ),
                  ]
                : []),
            ],
          }),
          ...(input.attacks?.some((attack) => attack.dice.type === "power")
            ? [
                ability("power-backlash", {
                  rulesText:
                    "Chaque 1 sur un dé de pouvoir coûte 1 fatigue supplémentaire au lanceur.",
                  activation: {
                    type: "triggered",
                    eventId: "power-die-one",
                    choice: "automatic",
                  },
                  targeting: { type: "self" },
                  effects: [
                    effect("power-die-fatigue", {
                      type: "inflict-fatigue",
                      amount: fixed(1),
                      overflowToHealth: true,
                    }),
                  ],
                }),
              ]
            : []),
        ],
        unresolved: input.unresolved ?? [],
      },
    ),
    kind: "spell",
    specializationId: input.specializationId,
    fatigue: input.fatigue,
    range: input.range,
    powerful,
    resolution: input.attacks?.length
      ? "attack"
      : input.tests?.length
        ? "test"
        : "automatic",
    attacks: input.attacks ?? [],
    tests: input.tests ?? [],
  };
}
const attack = (
  id: string,
  name: string,
  specializationId: string,
  range: SpellDefinition["range"],
  powerDice: number,
  abilities: RuleAbility[],
  options: {
    targeting?: Targeting;
    piercing?: number;
    damage?: boolean;
    powerful?: boolean;
    rulesText?: string;
  } = {},
): AttackProfile => ({
  id,
  name,
  pool: {
    type: "calculated",
    attributeIds: ["magic"],
    attributeCombination: "sum",
    skillId: "sorcery",
    specializationId,
  },
  range,
  targeting:
    options.targeting ??
    selected(range, true, range.type === "cells" ? true : undefined),
  dice: powerDice ? { type: "power", count: powerDice } : { type: "none" },
  damage:
    options.damage === false
      ? { type: "none" }
      : { type: "successes", resourceId: "health", bonus: fixed(0) },
  piercing: options.piercing ?? 0,
  precision: 0,
  keywords: options.powerful ? [{ keywordId: "powerful" }] : [],
  costs: [],
  abilities,
  rulesText:
    options.rulesText ??
    "Attaque : esquive adverse, seuil 4+, 1 dégât par réussite. En zone : un jet par défenseur, un seul jet de dés de pouvoir commun.",
});
const summonTarget: Targeting = {
  type: "bound-instance",
  bindingId: "summoned-creature",
};
type InvocationInput = {
  id: string;
  name: string;
  tier: number;
  specializationId: string;
  fatigue: number;
  duration: number;
  counterpartText: string;
  abilities?: RuleAbility[];
  unresolved?: string[];
  references?: SpellDefinition["references"];
};
function invocation(input: InvocationInput): SpellDefinition {
  const creature = {
    catalogType: "bestiary",
    definitionId: input.id,
    revision: 1,
  };
  const duration: RuleDuration = turns(
    input.duration,
    "summoner",
    "turn-end-including-arrival",
  );
  return {
    ...definition(
      input.id,
      input.name,
      {
        chapter: "magie",
        section:
          input.specializationId === "elementals"
            ? "elementaires"
            : input.specializationId === "spirits"
              ? "esprits-animaux"
              : "demons",
      },
      {
        tier: input.tier,
        rulesText: input.counterpartText,
        references: [creature, ...(input.references ?? [])],
        illustration: illustration(input.id),
        requirements: [
          {
            type: "attribute",
            attributeId: "magic",
            minimum: input.tier === 1 ? 2 : 3,
          },
          { type: "skill", skillId: "summoning", minimum: input.tier },
          ...(input.tier > 1
            ? [
                {
                  type: "specialization" as const,
                  specializationId: input.specializationId,
                  minimum: input.tier - 1,
                },
              ]
            : []),
        ],
        state: [
          {
            type: "instance-binding",
            id: "summoned-creature",
            purpose:
              "Créature temporaire invoquée, jouant pendant le tour de son propriétaire.",
          },
        ],
        abilities: [
          ability("summon", {
            rulesText:
              "Invoquer coûte 1 action, compte comme un sort puissant et ne demande aucun jet. La créature dispose de 2 points d’action dès son arrivée ; le tour d’arrivée compte dans sa durée. Elle disparaît à la fin de sa durée ou dès que ses PV tombent à 0.",
            activation: { type: "action" },
            activationConditions: [
              fact("other-offensive-action-this-turn", "summoner", false),
            ],
            costs: [
              { type: "action-points", amount: 1 },
              {
                type: "fatigue",
                amount: fixed(input.fatigue),
                overflow: "health",
              },
            ],
            targeting: {
              type: "unspecified",
              reason:
                "La case d’apparition et sa portée ne sont pas précisées.",
            },
            effects: [
              effect(
                "summon-creature",
                { type: "summon", creature, count: 1 },
                {
                  duration,
                  endsOn: [
                    { eventId: "health-zero", subject: "summoned-creature" },
                  ],
                },
              ),
              effect("bind-summon", {
                type: "bind-instance",
                bindingId: "summoned-creature",
                selection: "creature-created-by-summon",
              }),
              effect(
                "arrival-action-points",
                {
                  type: "modifier",
                  statId: "action-points",
                  amount: fixed(2),
                  mode: "set",
                },
                { target: summonTarget },
              ),
              rule("owner-turn", "acts-during-owner-turn", {
                target: summonTarget,
                duration,
              }),
              rule(
                "powerful-turn-restriction",
                "no-other-offensive-action-this-turn",
                {
                  duration: {
                    type: "until",
                    eventId: "turn-end",
                    subject: "summoner",
                  },
                },
              ),
            ],
          }),
          ...(input.abilities ?? []),
        ],
        unresolved: [
          "La portée et le placement de l’invocation ne sont pas précisés.",
          ...(input.unresolved ?? []),
        ],
      },
    ),
    kind: "invocation",
    specializationId: input.specializationId,
    fatigue: input.fatigue,
    range: { type: "unspecified", reason: "Portée d’invocation non précisée" },
    powerful: true,
    resolution: "automatic",
    duration,
    counterpartText: input.counterpartText,
    attacks: [],
    tests: [],
  };
}
const counterpart = (
  id: string,
  text: string,
  eventId: string,
  effects: RuleEffect[],
  activationConditions: RuleCondition[] = [],
): RuleAbility =>
  ability(id, {
    rulesText: text,
    activation: { type: "triggered", eventId, choice: "automatic" },
    targeting: summonTarget,
    activationConditions,
    effects,
  });

export const spellsCatalog: SpellsCatalog = {
  catalogType: "spells",
  schemaVersion: 1,
  catalogId: "base-spells",
  contentRevision: 2,
  definitions: {
    "force-bolt": spell({
      id: "force-bolt",
      name: "Trait de force",
      tier: 1,
      specializationId: "destruction",
      fatigue: 0,
      range: cellRange(8),
      rulesText: "Attaque, 1 dé de pouvoir ; ⚡ +1 dégât",
      attacks: [
        attack(
          "force-bolt-attack",
          "Trait de force",
          "destruction",
          cellRange(8),
          1,
          [damageLightning("lightning-damage", 1)],
        ),
      ],
    }),
    spark: spell({
      id: "spark",
      name: "Étincelle",
      tier: 1,
      specializationId: "destruction",
      fatigue: 1,
      range: cellRange(6),
      rulesText: "Attaque, 1 dé de pouvoir ; ⚡ En feu 1",
      attacks: [
        attack("spark-attack", "Étincelle", "destruction", cellRange(6), 1, [
          statusLightning("lightning-burning", "burning"),
        ]),
      ],
    }),
    "frost-shard": spell({
      id: "frost-shard",
      name: "Éclat de givre",
      tier: 1,
      specializationId: "destruction",
      fatigue: 1,
      range: cellRange(8),
      rulesText: "Attaque, 1 dé de pouvoir ; ⚡ Ralenti",
      attacks: [
        attack(
          "frost-shard-attack",
          "Éclat de givre",
          "destruction",
          cellRange(8),
          1,
          [statusLightning("lightning-slowed", "slowed")],
        ),
      ],
    }),
    fireball: spell({
      id: "fireball",
      name: "Boule de feu",
      tier: 2,
      specializationId: "destruction",
      fatigue: 2,
      range: cellRange(10),
      rulesText:
        "Sort puissant ; zone 3×3 ; attaque, 3 dés de pouvoir ; ⚡ +1 dégât ; ⚡ En feu 1",
      powerful: true,
      targeting: area(3, "selected-cell", cellRange(10)),
      attacks: [
        attack(
          "fireball-attack",
          "Boule de feu",
          "destruction",
          cellRange(10),
          3,
          [
            damageLightning("lightning-damage", 1),
            statusLightning("lightning-burning", "burning"),
          ],
          {
            targeting: area(3, "selected-cell", cellRange(10)),
            powerful: true,
          },
        ),
      ],
    }),
    "lightning-bolt": spell({
      id: "lightning-bolt",
      name: "Foudre",
      tier: 2,
      specializationId: "destruction",
      fatigue: 2,
      range: cellRange(12),
      rulesText:
        "Attaque, 3 dés de pouvoir ; Perforant 2 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
      attacks: [
        attack(
          "lightning-bolt-attack",
          "Foudre",
          "destruction",
          cellRange(12),
          3,
          [
            damageLightning("lightning-damage", 1),
            statusLightning("lightning-short-circuit", "short-circuited", 2),
          ],
          { piercing: 2 },
        ),
      ],
    }),
    shockwave: spell({
      id: "shockwave",
      name: "Onde de choc",
      tier: 2,
      specializationId: "destruction",
      fatigue: 2,
      range: selfRange,
      rulesText:
        "Zone : toutes les cases adjacentes ; attaque, 2 dés de pouvoir ; ⚡ repoussé de 1 case ; ⚡⚡ À terre",
      targeting: {
        type: "area",
        shape: { type: "adjacent" },
        origin: "caster",
        relation: "any",
        includesSelf: false,
      },
      attacks: [
        attack(
          "shockwave-attack",
          "Onde de choc",
          "destruction",
          selfRange,
          2,
          [
            lightning("lightning-push", 1, "⚡ repoussé de 1 case", {
              type: "movement",
              kind: "forced",
              distance: fixed(1),
              direction: "away-from-source",
            }),
            statusLightning("lightning-prone", "prone", 2),
          ],
          {
            targeting: {
              type: "area",
              shape: { type: "adjacent" },
              origin: "caster",
              relation: "any",
              includesSelf: false,
            },
          },
        ),
      ],
    }),
    "chain-lightning": spell({
      id: "chain-lightning",
      name: "Éclair en chaîne",
      tier: 3,
      specializationId: "destruction",
      fatigue: 3,
      range: cellRange(12),
      rulesText:
        "Sort puissant ; attaque, 4 dés de pouvoir ; ⚡ +3 dégâts ; ⚡ Court-circuité ; ⚡⚡ rebond : mêmes réussites et éclairs sur une nouvelle cible à 3 cases de la précédente, qui applique sa propre armure",
      powerful: true,
      attacks: [
        attack(
          "chain-lightning-attack",
          "Éclair en chaîne",
          "destruction",
          cellRange(12),
          4,
          [
            damageLightning("lightning-damage", 3),
            statusLightning("lightning-short-circuit", "short-circuited"),
            ability("lightning-bounce", {
              rulesText:
                "⚡⚡ rebond : mêmes réussites et éclairs sur une nouvelle cible à 3 cases de la précédente, qui applique sa propre armure",
              activation: { type: "free" },
              costs: [{ type: "lightning", amount: 2 }],
              activationConditions: [fact("attack-hit", "target")],
              targeting: {
                type: "selected",
                relation: "any",
                count: 1,
                range: cellRange(3),
              },
              effects: [
                rule("bounce-successes", "reuse-attack-successes", { target }),
                rule("bounce-lightning", "reuse-attack-lightning", { target }),
                rule("bounce-armor", "apply-new-target-armor", { target }),
                adjudicate(
                  "resolve-chain-bounce",
                  "Choisir une nouvelle cible à 3 cases de la précédente et lui appliquer les mêmes réussites et éclairs, avec sa propre armure.",
                  { target },
                  {
                    distance: { type: "number", value: 3 },
                    origin: { type: "text", value: "previous-target" },
                    reuseSuccesses: { type: "boolean", value: true },
                    reuseLightning: { type: "boolean", value: true },
                    ownArmor: { type: "boolean", value: true },
                  },
                ),
              ],
              unresolved: [
                "L’ordre des paiements de rebond et la réutilisation des éclairs ne sont pas explicités.",
              ],
            }),
          ],
          { powerful: true },
        ),
      ],
      unresolved: [
        "Le rebond réutilise réussites et éclairs : l’ordre des paiements et les cibles déjà visées ne sont pas précisés.",
      ],
    }),
    inferno: spell({
      id: "inferno",
      name: "Brasier",
      tier: 3,
      specializationId: "destruction",
      fatigue: 3,
      range: cellRange(12),
      rulesText:
        "Sort puissant ; zone 5×5 ; attaque, 4 dés de pouvoir ; ⚡ +2 dégâts ; ⚡ En feu 1",
      powerful: true,
      targeting: area(5, "selected-cell", cellRange(12)),
      attacks: [
        attack(
          "inferno-attack",
          "Brasier",
          "destruction",
          cellRange(12),
          4,
          [
            damageLightning("lightning-damage", 2),
            statusLightning("lightning-burning", "burning"),
          ],
          {
            targeting: area(5, "selected-cell", cellRange(12)),
            powerful: true,
          },
        ),
      ],
    }),
    dazzle: spell({
      id: "dazzle",
      name: "Éblouissement",
      tier: 1,
      specializationId: "illusion",
      fatigue: 1,
      range: cellRange(6),
      rulesText: "2 réussites : Aveuglé",
      tests: [castingTest("illusion", 2)],
      effects: [
        status("blind-target", "blinded", { conditions: threshold(2) }),
      ],
    }),
    "phantom-noise": spell({
      id: "phantom-noise",
      name: "Bruit fantôme",
      tier: 1,
      specializationId: "illusion",
      fatigue: 0,
      range: cellRange(10),
      rulesText:
        "Un son illusoire retentit sur une case à portée ; le reconnaître comme faux demande un test de Perception dont la difficulté est le nombre de réussites",
      tests: [castingTest("illusion", undefined, false)],
      targeting: {
        type: "unspecified",
        reason:
          "Une case à portée : aucun personnage n’est désigné comme cible mentale.",
      },
      effects: [
        adjudicate(
          "illusory-sound",
          "Un son illusoire retentit sur une case à portée.",
          {
            target: {
              type: "unspecified",
              reason: "Case choisie à portée de 10 cases",
            },
          },
        ),
        effect(
          "recognize-illusion",
          {
            type: "perform-test",
            test: {
              id: "perception-test",
              subject: "observer",
              attributeIds: ["cool"],
              attributeCombination: "sum",
              skillId: "perception",
              difficulty: successes,
              successThreshold: 4,
            },
          },
          {
            target: {
              type: "unspecified",
              reason: "Personnage tentant de reconnaître le son comme faux",
            },
          },
        ),
      ],
      unresolved: [
        "La cible d’un son sur une case et l’application du retrait mental de Will à ce sort ne sont pas définies.",
      ],
    }),
    "telltale-aura": spell({
      id: "telltale-aura",
      name: "Aura révélatrice",
      tier: 1,
      specializationId: "illusion",
      fatigue: 1,
      range: cellRange(8),
      rulesText: "2 réussites : Marqué",
      tests: [castingTest("illusion", 2)],
      effects: [status("mark-target", "marked", { conditions: threshold(2) })],
    }),
    invisibility: spell({
      id: "invisibility",
      name: "Invisibilité",
      tier: 2,
      specializationId: "illusion",
      fatigue: 2,
      range: contact,
      rulesText:
        "La cible est Cachée jusqu’à la fin de son prochain tour ou jusqu’à ce qu’elle attaque",
      effects: [
        status("hide-target", "hidden", {
          duration: turns(1, "target", "turn-end"),
          endsOn: [{ eventId: "attack", subject: "target" }],
        }),
      ],
    }),
    "mirror-images": spell({
      id: "mirror-images",
      name: "Images miroir",
      tier: 2,
      specializationId: "illusion",
      fatigue: 2,
      range: selfRange,
      rulesText:
        "Pendant 3 tours ou jusqu’à ce qu’une attaque vous inflige des dégâts : −1 précision pour les attaques qui vous visent",
      effects: [
        effect(
          "mirror-precision",
          {
            type: "modifier",
            statId: "precision",
            amount: fixed(-1),
            mode: "add",
            scope: "incoming-attack",
          },
          {
            target: { type: "self" },
            duration: turns(3),
            conditions: [fact("attack-targets-caster", "event-source")],
            endsOn: [{ eventId: "damaging-attack-hit", subject: "caster" }],
          },
        ),
      ],
    }),
    "phantom-pain": spell({
      id: "phantom-pain",
      name: "Douleur fantôme",
      tier: 2,
      specializationId: "illusion",
      fatigue: 2,
      range: cellRange(8),
      rulesText: "2 réussites : Sonné ; 4 réussites : Sonné et À terre",
      tests: [castingTest("illusion", 2)],
      effects: [
        status("stun-target", "stunned", { conditions: threshold(2) }),
        status("knock-target-prone", "prone", { conditions: threshold(4) }),
      ],
    }),
    terror: spell({
      id: "terror",
      name: "Terreur",
      tier: 3,
      specializationId: "illusion",
      fatigue: 3,
      range: cellRange(8),
      rulesText:
        "2 réussites : chaque ennemi de la zone est Effrayé pendant 2 tours",
      targeting: area(5, "selected-cell", cellRange(8), "enemy", false),
      tests: [castingTest("illusion", 2)],
      effects: [
        status("frighten-enemies", "frightened", {
          conditions: threshold(2),
          duration: turns(2),
          target: area(5, "selected-cell", cellRange(8), "enemy", false),
        }),
      ],
    }),
    "mass-veil": spell({
      id: "mass-veil",
      name: "Voile collectif",
      tier: 3,
      specializationId: "illusion",
      fatigue: 3,
      range: selfRange,
      rulesText:
        "Chaque allié de la zone est Caché jusqu’à la fin de son prochain tour ou jusqu’à ce qu’il attaque",
      targeting: area(3, "caster", selfRange, "ally", false),
      effects: [
        status("hide-allies", "hidden", {
          target: area(3, "caster", selfRange, "ally", false),
          duration: turns(1, "target", "turn-end"),
          endsOn: [{ eventId: "attack", subject: "target" }],
        }),
      ],
    }),
    "minor-heal": spell({
      id: "minor-heal",
      name: "Soins mineurs",
      tier: 1,
      specializationId: "restoration",
      fatigue: 1,
      range: contact,
      rulesText: "Rend 1 PV par réussite ; retire 1 niveau de Saignement",
      tests: [castingTest("restoration")],
      effects: [
        heal("heal-health", 1),
        removeStatus("remove-bleeding", "bleeding", 1),
      ],
    }),
    purify: spell({
      id: "purify",
      name: "Purification",
      tier: 1,
      specializationId: "restoration",
      fatigue: 1,
      range: contact,
      rulesText: "2 réussites : retire Empoisonné ou Aveuglé",
      tests: [castingTest("restoration", 2)],
      effects: [
        effect(
          "purify-status",
          {
            type: "remove-status-choice",
            statusIds: ["poisoned", "blinded"],
            count: 1,
          },
          { target, conditions: threshold(2) },
        ),
      ],
    }),
    "second-wind": spell({
      id: "second-wind",
      name: "Second souffle",
      tier: 1,
      specializationId: "restoration",
      fatigue: 1,
      range: contact,
      rulesText:
        "Une autre cible que le lanceur récupère 1 fatigue par réussite (maximum 3)",
      targeting: selected(contact, false),
      tests: [castingTest("restoration")],
      effects: [
        effect(
          "restore-fatigue",
          {
            type: "heal",
            resourceId: "fatigue",
            amount: successes,
            maximum: fixed(3),
          },
          { target },
        ),
      ],
    }),
    heal: spell({
      id: "heal",
      name: "Soins",
      tier: 2,
      specializationId: "restoration",
      fatigue: 2,
      range: contact,
      rulesText:
        "Rend 2 PV par réussite ; peut réveiller un personnage inconscient",
      tests: [castingTest("restoration")],
      effects: [
        heal("heal-health", 2),
        rule("wake-unconscious", "healing-can-restore-consciousness", {
          target,
        }),
      ],
    }),
    regeneration: spell({
      id: "regeneration",
      name: "Régénération",
      tier: 2,
      specializationId: "restoration",
      fatigue: 2,
      range: contact,
      rulesText: "Pendant 3 tours, la cible récupère 2 PV au début de son tour",
      effects: [
        effect(
          "periodic-heal",
          { type: "heal", resourceId: "health", amount: fixed(2) },
          {
            target,
            duration: turns(3),
            trigger: {
              eventId: "turn-start",
              subject: "target",
              conditions: [],
            },
          },
        ),
      ],
    }),
    "distant-heal": spell({
      id: "distant-heal",
      name: "Soins à distance",
      tier: 2,
      specializationId: "restoration",
      fatigue: 2,
      range: cellRange(8),
      rulesText:
        "Rend 1 PV par réussite ; retire 1 niveau de Saignement et d’En feu",
      tests: [castingTest("restoration")],
      effects: [
        heal("heal-health", 1),
        removeStatus("remove-bleeding", "bleeding", 1),
        removeStatus("remove-burning", "burning", 1),
      ],
    }),
    "healing-wave": spell({
      id: "healing-wave",
      name: "Vague de soins",
      tier: 3,
      specializationId: "restoration",
      fatigue: 3,
      range: selfRange,
      rulesText:
        "Rend 1 PV par réussite à chaque allié de la zone ; retire tous leurs niveaux de Saignement",
      targeting: area(5, "caster", selfRange, "ally", false),
      tests: [castingTest("restoration")],
      effects: [
        {
          ...heal("heal-allies", 1),
          target: area(5, "caster", selfRange, "ally", false),
        },
        {
          ...removeStatus("remove-all-bleeding", "bleeding"),
          target: area(5, "caster", selfRange, "ally", false),
        },
      ],
    }),
    "light-step": spell({
      id: "light-step",
      name: "Pas léger",
      tier: 1,
      specializationId: "alteration",
      fatigue: 1,
      range: selfRange,
      rulesText: "+2 déplacement ce tour ; ignore le terrain difficile",
      effects: [
        effect(
          "increase-movement",
          {
            type: "modifier",
            statId: "movement",
            amount: fixed(2),
            mode: "add",
          },
          {
            duration: { type: "until", eventId: "turn-end", subject: "caster" },
          },
        ),
        rule("ignore-difficult-terrain", "ignore-difficult-terrain", {
          duration: {
            type: "unspecified",
            reason:
              "La durée du terrain difficile ignoré n’est pas séparément indiquée.",
          },
        }),
      ],
      unresolved: [
        "Le texte précise ce tour pour le déplacement mais ne répète pas la durée pour le terrain difficile.",
      ],
    }),
    "night-eyes": spell({
      id: "night-eyes",
      name: "Yeux de nuit",
      tier: 1,
      specializationId: "alteration",
      fatigue: 1,
      range: contact,
      rulesText: "La cible gagne la vision nocturne jusqu’à la fin de la scène",
      effects: [
        effect(
          "night-vision",
          { type: "vision", mode: "night" },
          { target, duration: { type: "scene" } },
        ),
      ],
    }),
    "wall-walk": spell({
      id: "wall-walk",
      name: "Adhérence",
      tier: 1,
      specializationId: "alteration",
      fatigue: 1,
      range: selfRange,
      rulesText: "Pendant 3 tours, se déplace sur les murs et les plafonds",
      effects: [
        rule("wall-ceiling-movement", "move-on-walls-and-ceilings", {
          duration: turns(3),
        }),
      ],
    }),
    "iron-skin": spell({
      id: "iron-skin",
      name: "Peau de fer",
      tier: 2,
      specializationId: "alteration",
      fatigue: 2,
      range: contact,
      rulesText:
        "Pendant 3 tours, la cible ne peut être ni mise À terre, ni repoussée, ni Entravée",
      effects: [
        effect(
          "prevent-prone",
          { type: "prevent-status", statusId: "prone" },
          { target, duration: turns(3) },
        ),
        effect(
          "prevent-restrained",
          { type: "prevent-status", statusId: "restrained" },
          { target, duration: turns(3) },
        ),
        rule("prevent-push", "cannot-be-pushed", {
          target,
          duration: turns(3),
        }),
      ],
    }),
    haste: spell({
      id: "haste",
      name: "Célérité",
      tier: 2,
      specializationId: "alteration",
      fatigue: 2,
      range: contact,
      rulesText: "La cible gagne 1 point d’action à son prochain tour",
      effects: [
        effect(
          "next-turn-action-point",
          {
            type: "modifier",
            statId: "action-points",
            amount: fixed(1),
            mode: "add",
          },
          {
            target,
            duration: turns(1, "target", "turn-end"),
            trigger: {
              eventId: "next-turn-start",
              subject: "target",
              conditions: [],
            },
          },
        ),
      ],
    }),
    "gravity-well": spell({
      id: "gravity-well",
      name: "Pesanteur",
      tier: 2,
      specializationId: "alteration",
      fatigue: 2,
      range: cellRange(8),
      rulesText:
        "Zone 3×3 ; attaque sans dégâts ; 2 réussites : Ralenti pendant 2 tours",
      targeting: area(3, "selected-cell", cellRange(8)),
      attacks: [
        attack(
          "gravity-well-attack",
          "Pesanteur",
          "alteration",
          cellRange(8),
          0,
          [],
          {
            damage: false,
            targeting: area(3, "selected-cell", cellRange(8)),
            rulesText:
              "Zone 3×3 ; attaque sans dégâts ; 2 réussites : Ralenti pendant 2 tours",
          },
        ),
      ],
      effects: [
        status("slow-targets", "slowed", {
          conditions: threshold(2),
          duration: turns(2),
        }),
      ],
    }),
    "stone-prison": spell({
      id: "stone-prison",
      name: "Prison de pierre",
      tier: 3,
      specializationId: "alteration",
      fatigue: 3,
      range: cellRange(10),
      rulesText:
        "Attaque sans dégâts ; 3 réussites : Entravé et Sonné pendant 2 tours",
      attacks: [
        attack(
          "stone-prison-attack",
          "Prison de pierre",
          "alteration",
          cellRange(10),
          0,
          [],
          {
            damage: false,
            rulesText:
              "Attaque sans dégâts ; 3 réussites : Entravé et Sonné pendant 2 tours",
          },
        ),
      ],
      effects: [
        status("restrain-target", "restrained", {
          conditions: threshold(3),
          duration: turns(2),
          operation: {
            type: "apply-status",
            statusId: "restrained",
            strength: successes,
          },
        }),
        status("stun-target", "stunned", {
          conditions: threshold(3),
          duration: turns(2),
        }),
      ],
    }),
    "cinder-wisp": invocation({
      id: "cinder-wisp",
      name: "Escarbille",
      tier: 1,
      specializationId: "elementals",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "furnace-elemental": invocation({
      id: "furnace-elemental",
      name: "Fournaise errante",
      tier: 2,
      specializationId: "elementals",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "ember-tyrant": invocation({
      id: "ember-tyrant",
      name: "Tyran des cendres",
      tier: 3,
      specializationId: "elementals",
      fatigue: 4,
      duration: 5,
      counterpartText: "—",
    }),
    "draft-sprite": invocation({
      id: "draft-sprite",
      name: "Courant d’air",
      tier: 1,
      specializationId: "elementals",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "gale-elemental": invocation({
      id: "gale-elemental",
      name: "Bourrasque",
      tier: 2,
      specializationId: "elementals",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "storm-sovereign": invocation({
      id: "storm-sovereign",
      name: "Souverain des tempêtes",
      tier: 3,
      specializationId: "elementals",
      fatigue: 4,
      duration: 5,
      counterpartText: "—",
    }),
    "gutter-trickle": invocation({
      id: "gutter-trickle",
      name: "Ruissellement",
      tier: 1,
      specializationId: "elementals",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "undertow-elemental": invocation({
      id: "undertow-elemental",
      name: "Lame de fond",
      tier: 2,
      specializationId: "elementals",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "flood-matriarch": invocation({
      id: "flood-matriarch",
      name: "Matriarche des crues",
      tier: 3,
      specializationId: "elementals",
      fatigue: 4,
      duration: 5,
      counterpartText: "—",
    }),
    "scrap-filings": invocation({
      id: "scrap-filings",
      name: "Limaille",
      tier: 1,
      specializationId: "elementals",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "rebar-elemental": invocation({
      id: "rebar-elemental",
      name: "Carcasse d’armatures",
      tier: 2,
      specializationId: "elementals",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "girder-colossus": invocation({
      id: "girder-colossus",
      name: "Colosse de poutrelles",
      tier: 3,
      specializationId: "elementals",
      fatigue: 4,
      duration: 5,
      counterpartText: "—",
    }),
    "rubble-heap": invocation({
      id: "rubble-heap",
      name: "Tas de gravats",
      tier: 1,
      specializationId: "elementals",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "slab-walker": invocation({
      id: "slab-walker",
      name: "Dalle marcheuse",
      tier: 2,
      specializationId: "elementals",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "overpass-titan": invocation({
      id: "overpass-titan",
      name: "Titan de l’échangeur",
      tier: 3,
      specializationId: "elementals",
      fatigue: 4,
      duration: 5,
      counterpartText: "—",
    }),
    "debt-collector": invocation({
      id: "debt-collector",
      name: "Créancier",
      tier: 1,
      specializationId: "demons",
      fatigue: 2,
      duration: 3,
      counterpartText:
        "Au début de chaque tour de l’invocateur après celui d’arrivée, celui-ci paie 1 fatigue ou le démon disparaît",
      abilities: [
        ability("upkeep-fatigue", {
          rulesText:
            "L’invocateur peut payer 1 fatigue au début de chaque tour après celui d’arrivée.",
          activation: {
            type: "timing",
            eventId: "summoner-turn-start-after-arrival",
            choice: "optional",
          },
          targeting: { type: "self" },
          costs: [
            { type: "fatigue", amount: fixed(1), overflow: "unspecified" },
          ],
          unresolved: [
            "La politique de dépassement de fatigue pour la contrepartie n’est pas précisée.",
          ],
        }),
        counterpart(
          "unpaid-upkeep",
          "Le démon disparaît si la fatigue n’est pas payée.",
          "summoner-turn-start-after-arrival",
          [
            rule("dismiss-if-unpaid", "dismiss-summon", {
              target: summonTarget,
            }),
          ],
          [fact("upkeep-paid", "summoner", false)],
        ),
      ],
    }),
    "spite-shade": invocation({
      id: "spite-shade",
      name: "Rancune",
      tier: 1,
      specializationId: "demons",
      fatigue: 2,
      duration: 3,
      counterpartText:
        "Chaque attaque qui inflige des dégâts au démon coûte 1 fatigue à l’invocateur",
      abilities: [
        ability("damage-fatigue-cost", {
          rulesText:
            "Chaque attaque qui inflige des dégâts au démon coûte 1 fatigue à l’invocateur",
          activation: {
            type: "triggered",
            eventId: "damaging-attack-on-summon",
            choice: "automatic",
          },
          targeting: { type: "self" },
          costs: [
            { type: "fatigue", amount: fixed(1), overflow: "unspecified" },
          ],
          unresolved: [
            "Le coût de fatigue de la contrepartie n’indique pas de politique de dépassement.",
          ],
        }),
      ],
    }),
    "shadow-leech": invocation({
      id: "shadow-leech",
      name: "Sangsue d’ombre",
      tier: 1,
      specializationId: "demons",
      fatigue: 2,
      duration: 3,
      counterpartText:
        "À la fin d’un tour où elle n’a infligé aucun dégât, l’invocateur subit Saignement 1",
      abilities: [
        counterpart(
          "no-damage-bleeding",
          "À la fin d’un tour où elle n’a infligé aucun dégât, l’invocateur subit Saignement 1",
          "summon-turn-end",
          [
            status("summoner-bleeding", "bleeding", {
              target: { type: "self" },
            }),
          ],
          [fact("dealt-damage-this-turn", "summoned-creature", false)],
        ),
      ],
    }),
    "pact-brute": invocation({
      id: "pact-brute",
      name: "Brute du pacte",
      tier: 2,
      specializationId: "demons",
      fatigue: 3,
      duration: 4,
      counterpartText:
        "Attaque toujours le personnage le plus proche qu’elle peut atteindre ce tour, alliés et invocateur compris",
      abilities: [
        counterpart(
          "nearest-character-attack",
          "Attaque toujours le personnage le plus proche qu’elle peut atteindre ce tour, alliés et invocateur compris",
          "summon-attack-selection",
          [
            adjudicate(
              "attack-nearest-reachable-character",
              "Attaque toujours le personnage le plus proche qu’elle peut atteindre ce tour, alliés et invocateur compris",
              { target: summonTarget },
              {
                selection: {
                  type: "text",
                  value: "nearest-character-reachable-this-turn",
                },
                relation: { type: "text", value: "any" },
                includesSummoner: { type: "boolean", value: true },
              },
            ),
          ],
        ),
      ],
    }),
    whisperer: invocation({
      id: "whisperer",
      name: "Chuchoteur",
      tier: 2,
      specializationId: "demons",
      fatigue: 3,
      duration: 4,
      counterpartText: "L’invocateur est Marqué tant que le démon est présent",
      abilities: [
        ability("summoner-marked", {
          rulesText: "L’invocateur est Marqué tant que le démon est présent",
          activation: { type: "passive" },
          targeting: { type: "self" },
          effects: [
            status("mark-summoner", "marked", {
              target: { type: "self" },
              duration: {
                type: "while",
                conditionId: "summon-present",
                subject: "summoned-creature",
              },
            }),
          ],
        }),
      ],
    }),
    "soot-hound": invocation({
      id: "soot-hound",
      name: "Limier de suie",
      tier: 2,
      specializationId: "demons",
      fatigue: 3,
      duration: 4,
      counterpartText:
        "Au début de chaque tour de l’invocateur, celui-ci fait un test de Will de difficulté 2 ; en cas d’échec, le limier se retourne contre lui jusqu’à la fin de sa durée",
      abilities: [
        counterpart(
          "will-control-test",
          "Au début de chaque tour de l’invocateur, celui-ci fait un test de Will de difficulté 2 ; en cas d’échec, le limier se retourne contre lui jusqu’à la fin de sa durée",
          "summoner-turn-start",
          [
            effect(
              "will-test",
              {
                type: "perform-test",
                test: {
                  id: "will-control-test",
                  subject: "summoner",
                  attributeIds: ["will"],
                  attributeCombination: "sum",
                  difficulty: fixed(2),
                  successThreshold: 4,
                },
              },
              { target: { type: "self" } },
            ),
            adjudicate(
              "turn-against-summoner",
              "Au début de chaque tour de l’invocateur, celui-ci fait un test de Will de difficulté 2 ; en cas d’échec, le limier se retourne contre lui jusqu’à la fin de sa durée",
              {
                target: summonTarget,
                conditions: [fact("will-control-test-failed", "summoner")],
              },
              {
                controller: { type: "text", value: "game-master" },
                hostileTo: { type: "text", value: "summoner" },
                until: { type: "text", value: "summon-duration-end" },
              },
            ),
          ],
        ),
      ],
    }),
    "oath-eater": invocation({
      id: "oath-eater",
      name: "Mange-serment",
      tier: 3,
      specializationId: "demons",
      fatigue: 4,
      duration: 5,
      counterpartText:
        "Au début de chaque tour de l’invocateur après celui d’arrivée, celui-ci paie 1 fatigue ; sinon le démon se retourne contre lui",
      abilities: [
        ability("loyalty-upkeep", {
          rulesText:
            "L’invocateur peut payer 1 fatigue au début de chaque tour après celui d’arrivée.",
          activation: {
            type: "timing",
            eventId: "summoner-turn-start-after-arrival",
            choice: "optional",
          },
          targeting: { type: "self" },
          costs: [
            { type: "fatigue", amount: fixed(1), overflow: "unspecified" },
          ],
          unresolved: [
            "La politique de dépassement de fatigue pour la contrepartie n’est pas précisée.",
          ],
        }),
        counterpart(
          "unpaid-loyalty",
          "Le démon se retourne contre l’invocateur si la fatigue n’est pas payée.",
          "summoner-turn-start-after-arrival",
          [
            adjudicate(
              "turn-if-unpaid",
              "Le démon se retourne contre son invocateur ; le MJ le contrôle jusqu’à la fin de sa durée.",
              { target: summonTarget },
              {
                controller: { type: "text", value: "game-master" },
                hostileTo: { type: "text", value: "summoner" },
                until: { type: "text", value: "summon-duration-end" },
              },
            ),
          ],
          [fact("upkeep-paid", "summoner", false)],
        ),
      ],
    }),
    flayer: invocation({
      id: "flayer",
      name: "Écorcheur",
      tier: 3,
      specializationId: "demons",
      fatigue: 4,
      duration: 5,
      counterpartText:
        "Si l’invocateur subit une blessure grave ou en a déjà une, le démon se retourne contre lui",
      abilities: [
        counterpart(
          "severe-wound-turn",
          "Si l’invocateur subit une blessure grave ou en a déjà une, le démon se retourne contre lui",
          "summon-arrival-or-summoner-severe-wound",
          [
            adjudicate(
              "turn-on-severe-wound",
              "Si l’invocateur subit une blessure grave ou en a déjà une, le démon se retourne contre lui",
              { target: summonTarget },
              {
                controller: { type: "text", value: "game-master" },
                hostileTo: { type: "text", value: "summoner" },
                until: { type: "text", value: "summon-duration-end" },
                appliesToExistingWound: { type: "boolean", value: true },
                appliesToNewWound: { type: "boolean", value: true },
              },
            ),
          ],
          [fact("has-severe-wound", "summoner")],
        ),
      ],
    }),
    "dread-herald": invocation({
      id: "dread-herald",
      name: "Héraut de l’effroi",
      tier: 3,
      specializationId: "demons",
      fatigue: 4,
      duration: 5,
      counterpartText:
        "Tant qu’il est présent, l’invocateur ne peut pas Souffler",
      abilities: [
        ability("prevent-breathe", {
          rulesText:
            "Tant qu’il est présent, l’invocateur ne peut pas Souffler",
          activation: { type: "passive" },
          targeting: { type: "self" },
          effects: [
            effect(
              "cannot-breathe",
              { type: "modify-rule", ruleId: "breathe", enabled: false },
              {
                duration: {
                  type: "while",
                  conditionId: "summon-present",
                  subject: "summoned-creature",
                },
              },
            ),
          ],
        }),
      ],
    }),
    "rat-spirit": invocation({
      id: "rat-spirit",
      name: "Esprit rat des ruelles",
      tier: 1,
      specializationId: "spirits",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "crow-spirit": invocation({
      id: "crow-spirit",
      name: "Esprit corneille",
      tier: 1,
      specializationId: "spirits",
      fatigue: 2,
      duration: 3,
      counterpartText: "—",
    }),
    "swarm-spirit": invocation({
      id: "swarm-spirit",
      name: "Essaim grouillant",
      tier: 1,
      specializationId: "spirits",
      fatigue: 2,
      duration: 3,
      counterpartText:
        "Sa zone touche aussi les alliés et l’invocateur ; à la fin d’un tour où il n’a attaqué personne, il se déplace vers le personnage le plus proche, quel qu’il soit, et l’attaque",
      abilities: [
        ability("zone-hits-everyone", {
          rulesText:
            "Sa zone touche aussi les alliés et l’invocateur ; à la fin d’un tour où il n’a attaqué personne, il se déplace vers le personnage le plus proche, quel qu’il soit, et l’attaque",
          activation: { type: "passive" },
          targeting: summonTarget,
          effects: [
            rule(
              "zone-includes-allies",
              "summon-area-hits-allies-and-summoner",
              {
                target: summonTarget,
                duration: {
                  type: "while",
                  conditionId: "summon-present",
                  subject: "summoned-creature",
                },
              },
            ),
          ],
        }),
        counterpart(
          "idle-swarm-attack",
          "Sa zone touche aussi les alliés et l’invocateur ; à la fin d’un tour où il n’a attaqué personne, il se déplace vers le personnage le plus proche, quel qu’il soit, et l’attaque",
          "summon-turn-end",
          [
            adjudicate(
              "move-and-attack-nearest",
              "Sa zone touche aussi les alliés et l’invocateur ; à la fin d’un tour où il n’a attaqué personne, il se déplace vers le personnage le plus proche, quel qu’il soit, et l’attaque",
              { target: summonTarget },
              {
                selection: { type: "text", value: "nearest-character" },
                relation: { type: "text", value: "any" },
                moveFirst: { type: "boolean", value: true },
                attack: { type: "boolean", value: true },
              },
            ),
          ],
          [fact("attacked-this-turn", "summoned-creature", false)],
        ),
      ],
    }),
    "wolf-spirit": invocation({
      id: "wolf-spirit",
      name: "Esprit loup des friches",
      tier: 2,
      specializationId: "spirits",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "owl-spirit": invocation({
      id: "owl-spirit",
      name: "Esprit chouette des toits",
      tier: 2,
      specializationId: "spirits",
      fatigue: 3,
      duration: 4,
      counterpartText: "—",
    }),
    "mantis-spirit": invocation({
      id: "mantis-spirit",
      name: "Mante des néons",
      tier: 2,
      specializationId: "spirits",
      fatigue: 3,
      duration: 4,
      counterpartText:
        "Si un personnage atteint d’une blessure grave se trouve à portée de son déplacement, alliés et invocateur compris, elle attaque le plus proche d’entre eux",
      abilities: [
        counterpart(
          "wounded-character-priority",
          "Si un personnage atteint d’une blessure grave se trouve à portée de son déplacement, alliés et invocateur compris, elle attaque le plus proche d’entre eux",
          "summon-attack-selection",
          [
            adjudicate(
              "attack-nearest-severely-wounded",
              "Si un personnage atteint d’une blessure grave se trouve à portée de son déplacement, alliés et invocateur compris, elle attaque le plus proche d’entre eux",
              { target: summonTarget },
              {
                selection: {
                  type: "text",
                  value: "nearest-severely-wounded-character-within-movement",
                },
                relation: { type: "text", value: "any" },
                includesSummoner: { type: "boolean", value: true },
              },
            ),
          ],
          [
            fact(
              "severely-wounded-character-within-movement",
              "summoned-creature",
            ),
          ],
        ),
      ],
    }),
    "bear-spirit": invocation({
      id: "bear-spirit",
      name: "Grand ours de rouille",
      tier: 3,
      specializationId: "spirits",
      fatigue: 4,
      duration: 5,
      counterpartText: "—",
    }),
    "spider-spirit": invocation({
      id: "spider-spirit",
      name: "Tisseuse des câbles",
      tier: 3,
      specializationId: "spirits",
      fatigue: 4,
      duration: 5,
      counterpartText:
        "Si elle n’a mis aucun ennemi inconscient à la fin de sa durée, elle attaque une fois l’invocateur avant de disparaître",
      abilities: [
        counterpart(
          "expiry-summoner-attack",
          "Si elle n’a mis aucun ennemi inconscient à la fin de sa durée, elle attaque une fois l’invocateur avant de disparaître",
          "summon-duration-end",
          [
            effect(
              "attack-summoner-once",
              {
                type: "grant-action",
                actionIds: ["attack-summoner"],
                immediate: true,
                spendsTargetActions: false,
              },
              { target: summonTarget },
            ),
          ],
          [
            fact(
              "made-enemy-unconscious-during-summon",
              "summoned-creature",
              false,
            ),
          ],
        ),
      ],
    }),
    "hive-spirit": invocation({
      references: [
        { catalogType: "bestiary", definitionId: "swarm-spirit", revision: 1 },
      ],
      id: "hive-spirit",
      name: "Ruche mère",
      tier: 3,
      specializationId: "spirits",
      fatigue: 4,
      duration: 5,
      counterpartText:
        "Quand elle est détruite ou que sa durée expire, un `swarm-spirit` apparaît sur sa case pour 3 tours, hostile à tous et contrôlé par le MJ",
      abilities: [
        counterpart(
          "spawn-hostile-swarm",
          "Quand elle est détruite ou que sa durée expire, un `swarm-spirit` apparaît sur sa case pour 3 tours, hostile à tous et contrôlé par le MJ",
          "summon-destroyed-or-duration-expired",
          [
            effect(
              "summon-hostile-swarm",
              {
                type: "summon",
                creature: {
                  catalogType: "bestiary",
                  definitionId: "swarm-spirit",
                  revision: 1,
                },
                count: 1,
              },
              {
                target: summonTarget,
                duration: turns(3, "unresolved", "unspecified"),
              },
            ),
            adjudicate(
              "hostile-swarm-control",
              "Quand elle est détruite ou que sa durée expire, un `swarm-spirit` apparaît sur sa case pour 3 tours, hostile à tous et contrôlé par le MJ",
              { target: summonTarget },
              {
                position: {
                  type: "text",
                  value: "expired-or-destroyed-summon-cell",
                },
                controller: { type: "text", value: "game-master" },
                relation: { type: "text", value: "hostile-to-all" },
                durationTurns: { type: "number", value: 3 },
              },
            ),
          ],
        ),
      ],
      unresolved: [
        "Le propriétaire et l’ancrage des trois tours de l’essaim hostile ne sont pas explicités.",
      ],
    }),
  },
};
