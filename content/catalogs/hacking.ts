import type {
  HackingCatalog,
  HackingDefinition,
  HackingScript,
} from "../../packages/game/src/catalogs/hacking";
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
import atlases from "../rulebook/hacking-icons.json";

// Ce fichier ne lit aucun Markdown : les entrées finales sont des objets explicites.
const context = (key: string): NumericValue => ({
  type: "reference",
  source: { type: "context", key },
});
const formula = (base: number, terms: [string, number][]): NumericValue => ({
  type: "formula",
  base,
  terms: terms.map(([key, coefficient]) => ({
    source: { type: "context", key },
    coefficient,
  })),
});
const successes = context("hacking-successes");
const target: Targeting = { type: "event-target" };
const linked: Targeting = {
  type: "selected",
  relation: "any",
  count: 1,
  range: { type: "hacking-link" },
  lineOfSight: true,
  allowSelf: false,
};
const networkTarget: Targeting = {
  type: "selected",
  relation: "any",
  count: 1,
  range: { type: "unlimited" },
  allowSelf: false,
};
const nodeTarget: Targeting = {
  type: "bound-instance",
  bindingId: "target-node",
};
const nextTurn = (anchor = "self"): RuleDuration => ({
  type: "turns",
  count: 1,
  anchor,
  expiresAt: "turn-end",
});
const threshold = (value: NumericValue): RuleCondition[] => [
  { type: "comparison", left: successes, operator: ">=", right: value },
];
const passed: RuleCondition[] = [
  {
    type: "fact",
    factId: "hacking-test-passed",
    subject: "self",
    expected: true,
  },
];
const fact = (
  factId: string,
  subject = "target",
  expected = true,
): RuleCondition => ({ type: "fact", factId, subject, expected });
const rule = (
  id: string,
  ruleId: string,
  options: Partial<RuleEffect> = {},
  enabled = true,
): RuleEffect => effect(id, { type: "modify-rule", ruleId, enabled }, options);
const adjudicate = (
  id: string,
  instruction: string,
  parameters: Extract<RuleOperation, { type: "adjudicate" }>["parameters"],
  options: Partial<RuleEffect> = {},
): RuleEffect =>
  effect(
    id,
    {
      type: "adjudicate",
      handlerId: id,
      instruction,
      references: [],
      parameters,
    },
    options,
  );
const status = (
  id: string,
  statusId: string,
  minimum: NumericValue,
  options: Partial<RuleEffect> = {},
): RuleEffect =>
  effect(
    id,
    { type: "apply-status", statusId },
    {
      target,
      duration: { type: "status-default" },
      conditions: threshold(minimum),
      ...options,
    },
  );
const resolution = (
  armor = "wired-target-armor-except-network-duel",
  separateRollPerTarget = false,
) => ({
  successThreshold: 4,
  sixSuccesses: 2,
  minimumDice: 1,
  defense: "firewall",
  armor,
  ignoresDodge: true,
  ignoresCover: true,
  ignoresDefensiveMode: true,
  ignoresSprint: true,
  fatigueOverflowToHealth: true,
  separateRollPerTarget,
});
const hackingTest = (
  id: string,
  specializationId: string,
  difficulty: NumericValue,
  bonus = 0,
): RuleTest => ({
  id,
  subject: "self",
  attributeIds: ["mind"],
  attributeCombination: "sum",
  skillId: "hacking",
  specializationId,
  bonusDice: formula(bonus, [["module-mode-bonus", 1]]),
  difficulty,
  successThreshold: 4,
});
function attack(
  id: string,
  specializationId: string,
  options: {
    resource?: string;
    bonusDice?: number;
    dice?: number;
    precision?: number;
    abilities?: RuleAbility[];
    targeting?: Targeting;
    spectre?: boolean;
  } = {},
): AttackProfile {
  return {
    id,
    name: "Attaque de hacking",
    pool: {
      type: "calculated",
      attributeIds: ["mind"],
      attributeCombination: "sum",
      skillId: "hacking",
      specializationId,
      bonus: formula(options.bonusDice ?? 0, [
        ["module-mode-bonus", 1],
        ["target-firewall", -1],
      ]),
    },
    range: options.spectre ? { type: "unlimited" } : { type: "hacking-link" },
    targeting: options.targeting ?? (options.spectre ? networkTarget : linked),
    dice: options.dice
      ? { type: "effects", count: options.dice }
      : { type: "none" },
    damage: options.resource
      ? {
          type: "successes",
          resourceId: options.resource,
          bonus: fixed(0),
        }
      : { type: "none" },
    piercing: 0,
    precision: options.precision ?? 0,
    keywords: [],
    costs: [],
    abilities: options.abilities ?? [],
    rulesText:
      "Mind + Hacking + spécialisation + bonus du module − Pare-feu, minimum 1 dé ; seuil 4+, un 6 compte pour 2 réussites. La liaison avec une cible câblée fait partie de l’attaque. Une attaque par le réseau entre pirates ignore l’armure.",
  };
}
const lightning = (id: string, amount: number) =>
  ability(id, {
    activation: { type: "free" },
    targeting: target,
    costs: [{ type: "lightning", amount: 1 }],
    effects: [
      effect(
        "damage-bonus",
        {
          type: "modifier",
          statId: "damage",
          amount: fixed(amount),
          mode: "add",
          scope: "current-attack",
        },
        { target, duration: { type: "attack" } },
      ),
    ],
  });
interface ScriptInput {
  id: string;
  name: string;
  tier: number;
  specializationId: string;
  use: "Action" | "2 actions" | "Réaction" | "Déclenchée";
  fatigue: number;
  rulesText: string;
  eventId?: string;
  targetKind?: string;
  targeting?: Targeting;
  tests?: RuleTest[];
  attacks?: AttackProfile[];
  effects?: RuleEffect[];
  conditions?: RuleCondition[];
  unresolved?: string[];
}
function script(input: ScriptInput): HackingScript {
  const atlas = atlases.find((a) => a.ids.includes(input.id));
  return {
    ...definition(
      input.id,
      input.name,
      { chapter: "hacking", section: input.specializationId },
      {
        tier: input.tier,
        rulesText: input.rulesText,
        ...(atlas
          ? {
              illustration: {
                type: "atlas",
                file: atlas.file,
                columns: atlas.columns,
                rows: atlas.rows,
                index: atlas.ids.indexOf(input.id),
              },
            }
          : {}),
        requirements: [
          {
            type: "specialization",
            specializationId: input.specializationId,
            minimum: input.tier,
          },
          { type: "condition", conditionId: "hacking-module-equipped" },
        ],
        abilities: [
          ability("use-script", {
            rulesText: input.rulesText,
            activation:
              input.use === "Réaction"
                ? { type: "reaction", eventId: input.eventId! }
                : input.use === "Déclenchée"
                  ? {
                      type: "triggered",
                      eventId: input.eventId!,
                      choice: "optional",
                    }
                  : { type: "action" },
            costs: [
              ...(input.use === "Action" || input.use === "2 actions"
                ? [
                    {
                      type: "action-points" as const,
                      amount: input.use === "2 actions" ? 2 : 1,
                    },
                  ]
                : input.use === "Réaction"
                  ? [{ type: "reaction-points" as const, amount: 1 }]
                  : []),
              {
                type: "fatigue",
                amount: fixed(input.fatigue),
                overflow: "forbidden",
              },
            ],
            targeting: input.targeting ?? linked,
            activationConditions: [
              ...(input.targetKind ? [fact(input.targetKind)] : []),
              ...(input.conditions ?? []),
            ],
            effects: [
              ...(input.tests ?? []).map((test) =>
                effect(test.id + "-roll", { type: "perform-test", test }),
              ),
              ...(input.effects ?? []),
            ],
          }),
        ],
        state: [
          ...(input.id === "implant-lockout"
            ? [
                {
                  type: "instance-binding" as const,
                  id: "target-implant",
                  purpose: "Implant choisi pour cette attaque",
                },
              ]
            : []),
          ...([
            "node-ping",
            "side-channel",
            "false-credentials",
            "service-tunnel",
          ].includes(input.id)
            ? [
                {
                  type: "instance-binding" as const,
                  id: "target-node",
                  purpose: "Nœud visé par ce script",
                },
              ]
            : []),
          ...(["side-channel", "service-tunnel"].includes(input.id)
            ? [
                {
                  type: "position" as const,
                  id: "network-position",
                  maximum: 1,
                },
              ]
            : []),
        ],
        unresolved: input.unresolved ?? [],
      },
    ),
    kind: "script",
    specializationId: input.specializationId,
    tests: input.tests ?? [],
    attacks: input.attacks ?? [],
    ...(input.attacks?.length
      ? {
          attackResolution: resolution(
            input.id === "exorcism" || input.id === "backlash-trace"
              ? "ignored"
              : undefined,
            input.id === "iron-chorus",
          ),
        }
      : {}),
  };
}

const mechanics: Record<string, Partial<ScriptInput>> = {
  "node-ping": {
    targeting: nodeTarget,
    tests: [
      hackingTest(
        "probe",
        "backdoor",
        context("target-node-discovery-difficulty"),
        2,
      ),
    ],
    effects: [
      adjudicate(
        "reveal-linked-nodes",
        "Sonder avec +2 dés ; révèle aussi la difficulté, le Spectre et le Trap de chaque nœud lié au vôtre",
        {
          scope: { type: "text", value: "every-linked-node" },
          fields: { type: "texts", values: ["difficulty", "spectre", "trap"] },
          hiddenNodeTest: {
            type: "text",
            value: "one-roll-compared-to-each-discovery-difficulty",
          },
        },
        { target: nodeTarget },
      ),
    ],
  },
  "quiet-knock": {
    eventId: "node-test-failed",
    targeting: { type: "self" },
    effects: [
      rule(
        "prevent-alert",
        "failed-test-adds-alert",
        { duration: { type: "attack" } },
        false,
      ),
      rule(
        "prevent-wake",
        "failed-test-wakes-node-spectre",
        { duration: { type: "attack" } },
        false,
      ),
    ],
  },
  "door-jam": {
    targetKind: "electronic-door-lock-or-airlock",
    tests: [
      hackingTest(
        "door-check",
        "backdoor",
        formula(1, [["target-difficulty", 1]]),
      ),
    ],
    effects: [
      adjudicate(
        "choose-door-state",
        "Réussi : ouvert ou verrouillé, au choix",
        {
          states: { type: "texts", values: ["open", "locked"] },
          viaNetwork: { type: "boolean", value: false },
        },
        { target, conditions: passed },
      ),
    ],
  },
  "implant-scan": {
    targetKind: "wired-target",
    tests: [
      hackingTest(
        "scan-check",
        "backdoor",
        formula(1, [["target-firewall", 1]]),
      ),
    ],
    effects: [
      adjudicate(
        "reveal-implants",
        "Réussi : révèle son Métal, son Pare-feu et ses implants",
        {
          fields: {
            type: "texts",
            values: ["metal", "firewall", "implants"],
          },
        },
        { target, conditions: passed },
      ),
    ],
  },
  "side-channel": {
    targeting: nodeTarget,
    tests: [
      hackingTest(
        "bypass-check",
        "backdoor",
        context("target-node-difficulty"),
      ),
    ],
    effects: [
      effect(
        "move-linked-node",
        {
          type: "set-position",
          stateId: "network-position",
          position: "selected-linked-node",
        },
        { conditions: passed },
      ),
      rule("bypass-guard", "bypass-closed-lock-or-active-spectre", {
        conditions: passed,
      }),
      rule(
        "prevent-riposte",
        "spectre-riposte",
        {
          target: nodeTarget,
          conditions: passed,
          duration: { type: "until", eventId: "turn-end", subject: "self" },
        },
        false,
      ),
    ],
  },
  "borrowed-eyes": {
    targetKind: "camera-drone-or-cyborg-with-eye-implant",
    attacks: [attack("borrow-vision-attack", "backdoor")],
    effects: [
      effect(
        "borrow-vision",
        { type: "vision", mode: "target-vision" },
        { target, conditions: threshold(fixed(2)), duration: nextTurn() },
      ),
      rule("borrow-line-of-sight", "line-of-sight-originates-at-target", {
        target,
        conditions: threshold(fixed(2)),
        duration: nextTurn(),
      }),
    ],
  },
  "false-credentials": {
    targeting: nodeTarget,
    targetKind: "control-node",
    tests: [
      hackingTest(
        "credentials-check",
        "backdoor",
        context("target-node-difficulty"),
      ),
    ],
    effects: [
      adjudicate(
        "mask-team",
        "Les caméras, drones et tourelles reliés à ce nœud ne signalent ni n’attaquent vous et vos alliés",
        {
          devices: { type: "texts", values: ["camera", "drone", "turret"] },
          protected: { type: "texts", values: ["self", "allies"] },
          scope: { type: "text", value: "devices-linked-to-control-node" },
        },
        { target: nodeTarget, conditions: passed, duration: nextTurn() },
      ),
    ],
  },
  "blind-spot": {
    targeting: { type: "self" },
    tests: [
      hackingTest("cloak-check", "backdoor", {
        type: "unspecified",
        reason:
          "Le nombre de réussites détermine la durée ; aucun minimum n’est indiqué.",
      }),
    ],
    effects: [
      // La durée dépend des réussites : le schéma des durées ne porte qu’un nombre fixe de tours.
      adjudicate(
        "hide-self",
        "Vous êtes Caché pendant autant de tours que de réussites, ou jusqu’à ce que vous attaquiez",
        {
          statusId: { type: "text", value: "hidden" },
          turnsPerSuccess: { type: "number", value: 1 },
        },
        {
          target: { type: "self" },
          // Comme le sort Invisibilité : attaquer met fin à l’état.
          endsOn: [{ eventId: "attack", subject: "self" }],
        },
      ),
    ],
  },
  "service-tunnel": {
    targeting: nodeTarget,
    targetKind: "discovered-or-glimpsed-node-in-current-network",
    tests: [
      hackingTest(
        "tunnel-check",
        "backdoor",
        context("network-default-difficulty"),
      ),
    ],
    effects: [
      effect(
        "move-network-node",
        {
          type: "set-position",
          stateId: "network-position",
          position: "selected-discovered-or-glimpsed-node",
        },
        { conditions: passed },
      ),
      rule("bypass-route", "ignore-route-locks-spectres-traps", {
        conditions: passed,
      }),
    ],
  },
  "static-jolt": {
    targetKind: "wired-target",
    attacks: [
      attack("fatigue-attack", "cyber-attack", { resource: "fatigue" }),
    ],
  },
  exorcism: {
    targetKind: "spectre",
    targeting: networkTarget,
    conditions: [fact("on-current-network-node")],
    attacks: [
      attack("exorcism-attack", "cyber-attack", {
        resource: "integrity",
        bonusDice: 2,
        spectre: true,
      }),
    ],
  },
  "servo-lock": {
    targetKind: "wired-target",
    attacks: [attack("servo-attack", "cyber-attack")],
    effects: [
      status("slow-servos", "slowed", fixed(2), {
        conditions: [
          ...threshold(fixed(2)),
          {
            type: "comparison",
            left: successes,
            operator: "<",
            right: fixed(4),
          },
        ],
      }),
      status("restrain-servos", "restrained", fixed(4)),
    ],
  },
  "feedback-surge": {
    targetKind: "wired-target",
    attacks: [
      attack("feedback-attack", "cyber-attack", {
        resource: "health",
        dice: 2,
        abilities: [lightning("lightning-damage", 1)],
      }),
    ],
  },
  "induced-short": {
    targetKind: "wired-target",
    attacks: [attack("short-attack", "cyber-attack")],
    effects: [status("short-circuit", "short-circuited", fixed(5))],
  },
  "implant-lockout": {
    targetKind: "cyborg",
    attacks: [attack("lockout-attack", "cyber-attack")],
    effects: [
      effect("select-implant", {
        type: "bind-instance",
        bindingId: "target-implant",
        selection: "visible-or-revealed-implant-otherwise-game-master-choice",
      }),
      rule(
        "disable-implant",
        "implant-active",
        {
          target: { type: "bound-instance", bindingId: "target-implant" },
          conditions: threshold(formula(1, [["target-implant-tier", 1]])),
          duration: nextTurn("target"),
        },
        false,
      ),
    ],
  },
  "puppet-strings": {
    targetKind: "armed-machine",
    attacks: [attack("puppet-attack", "cyber-attack")],
    effects: [
      effect(
        "force-ordinary-attack",
        {
          type: "grant-action",
          actionIds: ["ordinary-attack-against-hacker-chosen-target"],
          immediate: true,
          spendsTargetActions: false,
        },
        { target, conditions: threshold(fixed(3)) },
      ),
    ],
  },
  "cascade-burn": {
    targetKind: "cyborg",
    attacks: [
      attack("cascade-attack", "cyber-attack", {
        resource: "health",
        dice: 4,
        precision: 1,
        abilities: [lightning("lightning-damage", 2)],
      }),
    ],
    effects: [
      adjudicate(
        "break-chosen-implant",
        "Un implant de votre choix, même sain, tombe en panne",
        {
          selection: {
            type: "text",
            value: "attacker-chooses-any-implant-even-healthy",
          },
          state: { type: "text", value: "broken" },
        },
        {
          target,
          conditions: threshold(fixed(5)),
          duration: { type: "permanent" },
        },
      ),
    ],
  },
  "iron-chorus": {
    targetKind: "armed-machine",
    targeting: { type: "scene", relation: "enemy" },
    attacks: [
      attack("chorus-attack", "cyber-attack", {
        targeting: { type: "scene", relation: "enemy" },
      }),
    ],
    conditions: [fact("within-hacking-link-range")],
    effects: [
      effect(
        "force-ordinary-attack",
        {
          type: "grant-action",
          actionIds: ["ordinary-attack-against-hacker-chosen-target"],
          immediate: true,
          spendsTargetActions: false,
        },
        { target, conditions: threshold(fixed(3)) },
      ),
    ],
  },
  "hardened-shell": {
    eventId: "targeted-by-spectre-trap-or-hacking-attack",
    targeting: { type: "self" },
    effects: [
      effect(
        "harden-firewall",
        {
          type: "modifier",
          statId: "firewall",
          amount: fixed(2),
          mode: "add",
          scope: "incoming-attack",
        },
        { duration: { type: "attack" } },
      ),
    ],
  },
  "ground-loop": {
    targeting: {
      type: "selected",
      relation: "ally",
      count: 1,
      range: { type: "contact" },
      allowSelf: false,
    },
    tests: [hackingTest("ground-check", "cyber-defense", fixed(2))],
    effects: [
      effect(
        "remove-short-circuit",
        { type: "remove-status", statusId: "short-circuited" },
        { target, conditions: passed },
      ),
    ],
  },
  "clean-exit": {
    eventId: "would-be-disconnected",
    targeting: { type: "self" },
    effects: [
      rule(
        "voluntary-disconnect",
        "replace-forced-disconnection-with-voluntary-disconnection",
      ),
      effect("prevent-disconnected", {
        type: "prevent-status",
        statusId: "disconnected",
      }),
    ],
  },
  "trigger-lock": {
    eventId: "machine-or-integrated-weapon-attacks",
    targetKind: "machine-or-integrated-weapon",
    attacks: [attack("trigger-lock-attack", "cyber-defense")],
    effects: [
      effect(
        "reduce-attack-pool",
        {
          type: "modifier",
          statId: "attack-dice",
          amount: formula(0, [["hacking-successes", -1]]),
          mode: "add",
          scope: "triggering-attack-minimum-one-die",
        },
        { target, duration: { type: "attack" } },
      ),
    ],
  },
  "shared-firewall": {
    eventId: "ally-targeted-by-hacking-attack",
    targeting: {
      type: "selected",
      relation: "ally",
      count: 1,
      range: { type: "hacking-link" },
    },
    effects: [
      effect(
        "share-firewall",
        {
          type: "modifier",
          statId: "firewall",
          amount: {
            type: "formula",
            base: 1,
            terms: [
              {
                source: { type: "stat", statId: "firewall", subject: "self" },
                coefficient: 1,
              },
            ],
          },
          mode: "replace",
          scope: "incoming-attack",
        },
        { target, duration: { type: "attack" } },
      ),
    ],
  },
  "backlash-trace": {
    eventId: "spectre-inflicts-fatigue-damage-or-status",
    targeting: { type: "event-source" },
    targetKind: "spectre",
    attacks: [
      attack("backlash-attack", "cyber-attack", {
        resource: "integrity",
        bonusDice: 2,
        targeting: { type: "event-source" },
        spectre: true,
      }),
    ],
  },
  "dead-zone": {
    targeting: {
      type: "area",
      shape: { type: "square", width: 5, height: 5 },
      origin: "self",
      relation: "any",
      includesSelf: true,
    },
    effects: [
      rule(
        "block-wireless",
        "wireless-links-and-hacking-attacks-enter-or-leave-zone",
        {
          target: {
            type: "area",
            shape: { type: "square", width: 5, height: 5 },
            origin: "self",
            relation: "any",
            includesSelf: true,
          },
          duration: {
            type: "turns",
            count: 1,
            anchor: "self",
            expiresAt: "turn-start",
          },
        },
        false,
      ),
      rule("allow-cable", "cabled-connection-allowed", {
        duration: {
          type: "turns",
          count: 1,
          anchor: "self",
          expiresAt: "turn-start",
        },
      }),
    ],
    unresolved: [
      "Le texte ne précise pas si la zone suit le pirate après son activation.",
    ],
  },
};

function security(
  id: string,
  level: number,
  dice: number,
  integrity: number,
  firewall: number,
): HackingDefinition {
  return {
    ...definition(id, `Niveau de sécurité ${level}`, {
      chapter: "hacking",
      section: "niveau-de-securite",
    }),
    kind: "security",
    level,
    dice,
    integrity,
    firewall,
    defaultDifficulty: level + 1,
    coreDifficulty: level + 2,
  };
}
function node(
  id: string,
  name: string,
  rulesText: string,
  role: string,
  blocksPassage = false,
  difficultyBonus = 0,
): HackingDefinition {
  return {
    ...definition(
      id,
      name,
      { chapter: "hacking", section: "reseaux" },
      { rulesText },
    ),
    kind: "node",
    role,
    blocksPassage,
    difficultyBonus,
  };
}
function defender(
  id: string,
  name: string,
  archetype: "warden" | "stalker" | "reaper" | "snare",
  securityLevel: number,
  dice: number,
  integrity: number,
  firewall: number,
  responseText: string,
): HackingDefinition {
  const trap = archetype === "snare";
  const effects: RuleEffect[] =
    archetype === "warden"
      ? [
          effect(
            "health-damage",
            {
              type: "damage",
              amount: successes,
              resourceId: "health",
              ignoresArmor: true,
            },
            { target },
          ),
        ]
      : archetype === "stalker"
        ? [
            status("mark-intruder", "marked", fixed(2)),
            effect(
              "bind-tracked-hacker",
              {
                type: "bind-instance",
                bindingId: "tracked-hacker",
                selection: "event-target",
              },
              { conditions: threshold(fixed(2)) },
            ),
            rule("reveal-cell", "reveal-target-cell-to-defenders", {
              target,
              conditions: threshold(fixed(2)),
              duration: {
                type: "while",
                conditionId: "target-marked",
                subject: "target",
              },
            }),
            effect(
              "track-intruder",
              {
                type: "movement",
                kind: "network-node",
                distance: fixed(1),
                direction: "toward-target",
              },
              {
                trigger: {
                  eventId: "tracked-hacker-turn-end",
                  subject: "target",
                  conditions: [],
                },
                conditions: [fact("tracking-target", "self")],
                duration: {
                  type: "while",
                  conditionId: "tracking-target",
                  subject: "self",
                },
              },
            ),
          ]
        : [
            effect(
              "fatigue-damage",
              {
                type: "inflict-fatigue",
                amount: successes,
                overflowToHealth: true,
              },
              { target },
            ),
            ...(archetype === "reaper"
              ? [status("disconnect-intruder", "disconnected", fixed(3))]
              : []),
          ];
  const profile: AttackProfile = {
    id: trap ? "trap-attack" : "riposte",
    name: trap ? "Déclenchement" : "Riposte",
    pool: { type: "fixed", dice },
    range: { type: "unlimited" },
    targeting: target,
    dice: { type: "none" },
    damage: { type: "none" },
    piercing: 0,
    precision: 0,
    keywords: [],
    costs: [],
    abilities: [],
    rulesText:
      "Dés − Pare-feu du pirate (minimum 1 dé), seuil 4+. L’armure ne s’applique pas.",
  };
  const base = definition(
    id,
    name,
    { chapter: "hacking", section: trap ? "traps" : "spectres" },
    {
      rulesText: responseText,
      references: [
        {
          catalogType: "hacking",
          definitionId: `security-level-${securityLevel}`,
          revision: 1,
        },
      ],
      state: trap
        ? [
            {
              type: "counter",
              id: "trap-uses",
              initial: 1,
              maximum: 1,
              resetsOn: ["scene-end"],
            },
          ]
        : [
            {
              type: "instance-binding",
              id: "guarded-node",
              purpose: "Nœud gardé par ce Spectre",
            },
            {
              type: "instance-binding",
              id: "network-owner",
              purpose: "Pirate défenseur, jamais attaqué par ses Spectres",
            },
            ...(archetype === "stalker"
              ? [
                  {
                    type: "instance-binding" as const,
                    id: "tracked-hacker",
                    purpose: "Pirate marqué et traqué",
                  },
                ]
              : []),
          ],
      abilities: [
        ability(trap ? "trigger-trap" : "riposte", {
          activation: {
            type: "triggered",
            eventId: trap
              ? "intruder-enters-node-or-fails-disarm"
              : "hacker-turn-end-on-guarded-node",
            choice: "automatic",
          },
          targeting: target,
          activationConditions: [
            fact("network-intruder"),
            ...(trap ? [] : [fact("active-spectre", "self")]),
          ],
          costs: trap
            ? [
                {
                  type: "counter",
                  counterId: "trap-uses",
                  amount: fixed(1),
                  consumeAll: false,
                },
              ]
            : [],
          limits: trap
            ? [{ id: "one-trigger-per-scene", uses: 1, resetsOn: "scene-end" }]
            : [],
          effects,
        }),
      ],
    },
  );
  const common = {
    ...base,
    securityLevel,
    firewall,
    archetype,
    responseText,
    attacks: [profile],
    tests: [],
    attackResolution: resolution("ignored"),
  };
  return trap
    ? { ...common, kind: "trap" }
    : { ...common, kind: "spectre", integrity };
}

const networkProtocol: HackingDefinition = {
  ...definition(
    "network-protocol",
    "Règles de réseau",
    { chapter: "hacking", section: "connexion" },
    {
      rulesText:
        "Un réseau est une carte parallèle de nœuds et de liens bidirectionnels. Un personnage n’est connecté qu’à un réseau à la fois. Le corps reste sur la carte tactique. Le réseau utilise l’initiative et les points d’action de la carte tactique.",
      references: [
        { catalogType: "equipment", definitionId: "tap-clamp", revision: 1 },
        {
          catalogType: "equipment",
          definitionId: "signal-sniffer",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "ghost-jack-helm",
          revision: 1,
        },
      ],
      requirements: [
        { type: "condition", conditionId: "hacking-module-equipped" },
      ],
      state: [
        {
          type: "counter",
          id: "network-alert",
          initial: 0,
          resetsOn: ["scene-end"],
        },
        {
          type: "instance-binding",
          id: "connected-network",
          purpose: "Un seul réseau à la fois",
        },
        { type: "position", id: "network-position", maximum: 1 },
        {
          type: "instance-binding",
          id: "target-node",
          purpose: "Nœud ciblé par une action réseau",
        },
        {
          type: "instance-binding",
          id: "network-owner",
          purpose: "Pirate défendant le réseau",
        },
        {
          type: "instance-binding",
          id: "controlled-machine",
          purpose: "Machine contrôlée tant que la connexion au réseau tient",
        },
      ],
      abilities: [
        ability("connect-local", {
          activation: { type: "action" },
          costs: [{ type: "action-points", amount: 1 }],
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: { type: "contact" },
          },
          activationConditions: [
            fact("local-module", "self"),
            fact("adjacent-network-point-or-wired-target"),
          ],
          effects: [
            effect("bind-local-network", {
              type: "bind-instance",
              bindingId: "connected-network",
              selection: "network-point-access-node",
            }),
            rule(
              "local-connection",
              "connection-lasts-while-adjacent-to-network-point",
              {
                duration: {
                  type: "while",
                  conditionId: "adjacent-to-network-point",
                  subject: "self",
                },
              },
            ),
          ],
        }),
        ability("connect-remote", {
          activation: { type: "action" },
          costs: [{ type: "action-points", amount: 1 }],
          targeting: linked,
          activationConditions: [
            fact("remote-module", "self"),
            fact("network-point-or-wired-target"),
          ],
          effects: [
            effect("bind-remote-network", {
              type: "bind-instance",
              bindingId: "connected-network",
              selection: "network-point-access-node",
            }),
          ],
        }),
        ability("voluntary-disconnect", {
          activation: { type: "free" },
          targeting: { type: "self" },
          activationConditions: [
            fact("own-turn", "self"),
            fact("active-spectre-guards-current-node", "self", false),
          ],
          effects: [rule("disconnect-free", "voluntary-disconnect")],
        }),
        ability("guarded-disconnect", {
          activation: { type: "action" },
          costs: [{ type: "action-points", amount: 1 }],
          targeting: { type: "self" },
          activationConditions: [
            fact("active-spectre-guards-current-node", "self"),
          ],
          effects: [rule("disconnect-guarded", "voluntary-disconnect")],
        }),
        ability("forced-disconnect", {
          activation: {
            type: "triggered",
            eventId: "hacking-link-broken",
            choice: "automatic",
          },
          targeting: { type: "self" },
          effects: [
            effect(
              "apply-disconnected",
              { type: "apply-status", statusId: "disconnected" },
              { duration: { type: "status-default" } },
            ),
          ],
        }),
        ability("disconnected-consequences", {
          activation: {
            type: "triggered",
            eventId: "becomes-disconnected",
            choice: "automatic",
          },
          targeting: { type: "self" },
          effects: [
            effect("disconnection-fatigue", {
              type: "inflict-fatigue",
              amount: formula(1, [["network-security-level", 1]]),
              overflowToHealth: true,
            }),
            effect(
              "lost-next-action",
              {
                type: "modifier",
                statId: "action-points",
                amount: fixed(-1),
                mode: "add",
                scope: "next-turn",
              },
              {
                duration: {
                  type: "until",
                  eventId: "next-turn-end",
                  subject: "self",
                },
              },
            ),
            rule("eject-network", "eject-to-network-outside"),
          ],
        }),
        ability("network-action", {
          activation: { type: "action" },
          costs: [{ type: "action-points", amount: 1 }],
          targeting: nodeTarget,
          effects: [
            adjudicate(
              "choose-network-action",
              "Se déplacer vers un nœud lié, agir sur un nœud, sonder, désamorcer un Trap ou attaquer un Spectre",
              {
                choices: {
                  type: "texts",
                  values: [
                    "move-linked-node",
                    "act-on-node",
                    "probe",
                    "disarm-revealed-trap",
                    "attack-spectre",
                  ],
                },
              },
              { target: nodeTarget },
            ),
          ],
        }),
        ability("failed-node-test", {
          activation: {
            type: "triggered",
            eventId: "node-test-failed",
            choice: "automatic",
          },
          targeting: nodeTarget,
          activationConditions: [fact("spectre-attack", "self", false)],
          effects: [
            effect("increase-alert", {
              type: "counter-change",
              counterId: "network-alert",
              amount: fixed(1),
              mode: "add",
            }),
            rule("wake-node-spectre", "wake-target-node-dormant-spectre", {
              target: nodeTarget,
            }),
          ],
        }),
        ability("alert-threshold", {
          activation: {
            type: "triggered",
            eventId: "network-alert-changed",
            choice: "automatic",
          },
          targeting: { type: "self" },
          activationConditions: [
            {
              type: "comparison",
              left: {
                type: "reference",
                source: {
                  type: "counter",
                  counterId: "network-alert",
                  subject: "self",
                },
              },
              operator: ">=",
              right: fixed(3),
            },
          ],
          effects: [
            rule("wake-all-spectres", "wake-all-network-dormant-spectres"),
            adjudicate(
              "physical-alarm",
              "Le MJ peut déclencher une alarme dans le monde réel",
              { optional: { type: "boolean", value: true } },
            ),
          ],
        }),
        ability("command-machine", {
          activation: { type: "action" },
          costs: [{ type: "action-points", amount: 1 }],
          targeting: {
            type: "bound-instance",
            bindingId: "controlled-machine",
          },
          activationConditions: [
            fact("connected-to-controlling-network", "self"),
          ],
          effects: [
            effect(
              "machine-action",
              {
                type: "grant-action",
                actionIds: ["one-machine-action"],
                immediate: true,
                spendsTargetActions: false,
              },
              {
                target: {
                  type: "bound-instance",
                  bindingId: "controlled-machine",
                },
              },
            ),
          ],
        }),
      ],
    },
  ),
  kind: "protocol",
  attacks: [
    attack("brute-attack", "cyber-attack", {
      resource: "integrity",
      spectre: true,
    }),
  ],
  attackResolution: resolution("ignored"),
  tests: [
    hackingTest("node-backdoor", "backdoor", context("target-node-difficulty")),
    hackingTest(
      "hostile-machine-control",
      "cyber-attack",
      context("target-node-difficulty"),
    ),
    hackingTest(
      "probe-hidden-node",
      "backdoor",
      context("target-node-discovery-difficulty"),
    ),
    hackingTest("disarm-trap", "backdoor", context("target-node-difficulty")),
    hackingTest(
      "retake-machine",
      "cyber-attack",
      formula(2, [["controlling-hacker-firewall", 1]]),
    ),
  ],
  values: [
    {
      id: "default-difficulty",
      value: formula(1, [["network-security-level", 1]]),
    },
    {
      id: "core-difficulty",
      value: formula(2, [["network-security-level", 1]]),
    },
    {
      id: "hacker-firewall-base",
      value: {
        type: "formula",
        base: 0,
        terms: [
          {
            source: { type: "skill", skillId: "hacking", subject: "self" },
            coefficient: 1,
          },
          {
            source: {
              type: "specialization",
              specializationId: "cyber-defense",
              subject: "self",
            },
            coefficient: 1,
          },
          {
            source: { type: "stat", statId: "metal", subject: "self" },
            coefficient: -1,
          },
        ],
        divisor: 3,
        // Négatif, il s’arrondit vers zéro et ajoute des dés à l’attaquant.
        rounding: "truncate",
      },
    },
    {
      id: "hacker-firewall",
      value: formula(0, [
        ["hacker-firewall-base", 1],
        ["equipment-firewall-bonus", 1],
      ]),
    },
    { id: "default-minimum-successes", value: fixed(1) },
    { id: "default-maximum-successes", value: fixed(5) },
  ],
  rules: [
    rule(
      "node-difficulty-override",
      "game-master-node-difficulty-overrides-network-default",
    ),
    rule(
      "brute-attack-target",
      "brute-attack-only-against-spectre-on-current-node",
    ),
    adjudicate(
      "progressive-discovery",
      "À la connexion : accès découvert, voisins aperçus (existence et type). Entrer découvre nom, description visible, difficulté, Spectre et voisins ; les Traps restent cachés. Contenu seulement sur test réussi, notes MJ seulement si révélées.",
      {
        glimpse: { type: "texts", values: ["existence", "type"] },
        discover: {
          type: "texts",
          values: [
            "name",
            "visible-description",
            "difficulty",
            "spectre",
            "linked-nodes",
          ],
        },
        sharing: { type: "text", value: "whole-team" },
        trapHidden: { type: "boolean", value: true },
      },
    ),
    adjudicate(
      "probe-linked-nodes",
      "Un seul test de Sonder vaut pour tous les nœuds liés : aperçoit les nœuds cachés et révèle les Traps dont la difficulté est atteinte",
      {
        rolls: { type: "number", value: 1 },
        scope: { type: "text", value: "all-linked-nodes" },
        comparison: {
          type: "text",
          value: "successes-at-least-each-discovery-or-trap-difficulty",
        },
      },
    ),
    rule(
      "active-spectre-blocks-passage",
      "active-spectre-allows-only-backtrack-disconnect-or-destroy",
    ),
    adjudicate(
      "forced-disconnection-causes",
      "Déplacement forcé hors de portée, fin de tour hors de portée, Court-circuité, inconscience, point détruit ou inactif, effet d’un Spectre",
      {
        causes: {
          type: "texts",
          values: [
            "forced-movement-out-of-range",
            "turn-end-out-of-range",
            "short-circuited",
            "unconscious",
            "network-point-destroyed",
            "network-point-inactive",
            "spectre-effect",
          ],
        },
      },
    ),
    adjudicate(
      "node-success",
      "Réussi : lire les données, ouvrir un Verrou, actionner un appareil ; une machine armée devient contrôlée et n’agit plus seule tant que le pirate reste connecté",
      {
        results: {
          type: "texts",
          values: [
            "read-data",
            "open-lock",
            "toggle-inert-device",
            "control-armed-machine",
          ],
        },
      },
      { target: nodeTarget, conditions: passed },
    ),
    rule(
      "core-control",
      "reveal-network-sleep-spectres-disarm-traps-access-all-control-nodes",
      { target: nodeTarget, conditions: [fact("controlled-core")] },
    ),
    adjudicate(
      "trap-disarm",
      "Depuis un nœud lié, Trap révélé : 1 action et Backdoor contre difficulté du nœud. Réussi : désarmé. Raté : attaque le pirate resté sur son nœud",
      {
        requiresRevealed: { type: "boolean", value: true },
        fromLinkedNode: { type: "boolean", value: true },
        actions: { type: "number", value: 1 },
        failureMovesHacker: { type: "boolean", value: false },
      },
    ),
    rule("spectre-destruction", "zero-integrity-destroys-until-scene-end"),
    rule(
      "defenders-ignore-owner",
      "spectres-and-traps-attack-intruders-not-defending-hacker",
    ),
  ],
};

const wiredProtocol: HackingDefinition = {
  ...definition(
    "wired-target-protocol",
    "Cibles câblées et duels de pirates",
    { chapter: "hacking", section: "scripts" },
    {
      rulesText:
        "Cible câblée : cyborg porteur d’au moins un implant ou machine. Un personnage sans implant ne peut pas être attaqué ainsi. Une attaque exige un script ; jamais d’attaque brute.",
      references: [
        {
          catalogType: "equipment",
          definitionId: "shielded-vest",
          revision: 1,
        },
      ],
      state: [
        {
          type: "instance-binding",
          id: "target-implant",
          purpose:
            "Implant visible ou révélé choisi par le pirate, sinon par le MJ",
        },
      ],
    },
  ),
  kind: "protocol",
  attacks: [],
  tests: [],
  attackResolution: resolution(),
  values: [
    {
      id: "disable-implant-successes",
      value: formula(1, [["target-implant-tier", 1]]),
    },
  ],
  rules: [
    rule(
      "no-separate-connection",
      "wired-attack-includes-link-without-changing-network-connection",
    ),
    rule("fatigue-overflow", "fatigue-overflow-costs-health"),
    rule(
      "network-control-range",
      "network-control-node-can-hack-linked-machine-without-range-limit",
    ),
    rule(
      "network-duel-target",
      "connected-hacker-is-wired-target-from-same-or-linked-node-regardless-physical-distance",
    ),
    rule("network-duel-script", "network-duel-requires-cyber-attack-script"),
    rule(
      "network-duel-armor",
      "network-duel-ignores-armor-but-direct-tactical-attack-uses-armor",
    ),
    rule(
      "hacker-visibility",
      "enemy-hacker-visible-on-team-discovered-or-glimpsed-node-always-visible-on-same-node",
    ),
    rule("cyborg-local-link", "local-module-can-hack-cyborg-at-contact"),
    rule("short-circuited-machine", "short-circuited-machine-inactive"),
    rule(
      "short-circuited-hacker",
      "short-circuited-hacker-immediately-disconnected",
    ),
    adjudicate(
      "dependent-cyborg",
      "Un cyborg Dépendant subit en plus les effets prévus par ses implants",
      { source: { type: "text", value: "cyberware-metal" } },
      {
        target,
        conditions: [
          fact("dependent-cyborg"),
          {
            type: "status",
            statusId: "short-circuited",
            subject: "target",
            present: true,
          },
        ],
      },
    ),
  ],
};

export const hackingCatalog: HackingCatalog = {
  catalogType: "hacking",
  schemaVersion: 1,
  catalogId: "base-hacking",
  contentRevision: 3,
  definitions: {
    "network-protocol": networkProtocol,
    "wired-target-protocol": wiredProtocol,
    "node-ping": script({
      ...{
        id: "node-ping",
        tier: 1,
        name: "Écho",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 1,
        rulesText:
          "Sonder avec +2 dés ; révèle aussi la difficulté, le Spectre et le Trap de chaque nœud lié au vôtre",
      },
      ...mechanics["node-ping"],
    }),
    "quiet-knock": script({
      ...{
        id: "quiet-knock",
        tier: 1,
        name: "Toc discret",
        specializationId: "backdoor",
        use: "Déclenchée",
        fatigue: 1,
        rulesText:
          "Quand vous ratez un test sur un nœud : cet échec n’ajoute pas d’Alerte et ne réveille pas le Spectre du nœud",
      },
      ...mechanics["quiet-knock"],
    }),
    "door-jam": script({
      ...{
        id: "door-jam",
        tier: 1,
        name: "Porte capricieuse",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 1,
        rulesText:
          "Porte, serrure ou sas électronique à portée de liaison, sans passer par le réseau : test de Backdoor contre sa difficulté + 1 ; réussi : ouvert ou verrouillé, au choix",
      },
      ...mechanics["door-jam"],
    }),
    "implant-scan": script({
      ...{
        id: "implant-scan",
        tier: 1,
        name: "Radiographie",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 1,
        rulesText:
          "Cible câblée à portée de liaison : test de Backdoor de difficulté 1 + son Pare-feu ; réussi : révèle son Métal, son Pare-feu et ses implants",
      },
      ...mechanics["implant-scan"],
    }),
    "side-channel": script({
      ...{
        id: "side-channel",
        tier: 2,
        name: "Passage dérobé",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Test de Backdoor contre la difficulté du nœud : vous vous déplacez vers un nœud lié en franchissant un Verrou fermé ou un Spectre actif ; il ne riposte pas ce tour",
      },
      ...mechanics["side-channel"],
    }),
    "borrowed-eyes": script({
      ...{
        id: "borrowed-eyes",
        tier: 2,
        name: "Regard emprunté",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Attaque de hacking sans dégâts contre une caméra, un drone ou un cyborg porteur d’un implant d’Yeux ; 2 réussites : jusqu’à la fin de votre prochain tour, vous voyez ce que voit la cible et mesurez vos lignes de vue depuis elle",
      },
      ...mechanics["borrowed-eyes"],
    }),
    "false-credentials": script({
      ...{
        id: "false-credentials",
        tier: 2,
        name: "Faux identifiants",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Sur un nœud de contrôle : test de Backdoor contre sa difficulté ; réussi : jusqu’à la fin de votre prochain tour, les caméras, drones et tourelles reliés à ce nœud ne signalent ni n’attaquent vous et vos alliés",
      },
      ...mechanics["false-credentials"],
    }),
    "blind-spot": script({
      ...{
        id: "blind-spot",
        tier: 2,
        name: "Angle mort",
        specializationId: "backdoor",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Test de Backdoor : vous êtes Caché pendant autant de tours que de réussites, ou jusqu’à ce que vous attaquiez",
      },
      ...mechanics["blind-spot"],
    }),
    "service-tunnel": script({
      ...{
        id: "service-tunnel",
        tier: 3,
        name: "Tunnel de service",
        specializationId: "backdoor",
        use: "2 actions",
        fatigue: 3,
        rulesText:
          "Test de Backdoor contre la difficulté par défaut du réseau : vous vous déplacez directement sur un nœud découvert ou aperçu de ce réseau, sans franchir les Verrous ni les Spectres du trajet, ni déclencher ses Traps",
      },
      ...mechanics["service-tunnel"],
    }),
    "static-jolt": script({
      ...{
        id: "static-jolt",
        tier: 1,
        name: "Décharge parasite",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 1,
        rulesText:
          "Attaque de hacking contre une cible câblée, sans dés d’effets ; dégâts de fatigue",
      },
      ...mechanics["static-jolt"],
    }),
    exorcism: script({
      ...{
        id: "exorcism",
        tier: 1,
        name: "Exorcisme",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 1,
        rulesText: "Attaque contre un Spectre : +2 dés",
      },
      ...mechanics["exorcism"],
    }),
    "servo-lock": script({
      ...{
        id: "servo-lock",
        tier: 1,
        name: "Blocage des servos",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 1,
        rulesText:
          "Attaque de hacking sans dégâts contre une cible câblée ; 2 réussites : Ralenti ; 4 réussites : Entravé à la place",
      },
      ...mechanics["servo-lock"],
    }),
    "feedback-surge": script({
      ...{
        id: "feedback-surge",
        tier: 2,
        name: "Surtension",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Attaque de hacking contre une cible câblée, dégâts de PV : 2 dés d’effets ; ⚡ +1 dégât",
      },
      ...mechanics["feedback-surge"],
    }),
    "induced-short": script({
      ...{
        id: "induced-short",
        tier: 2,
        name: "Court-circuit provoqué",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Attaque de hacking sans dégâts contre une cible câblée ; 5 réussites : Court-circuité",
      },
      ...mechanics["induced-short"],
    }),
    "implant-lockout": script({
      ...{
        id: "implant-lockout",
        tier: 2,
        name: "Verrouillage d’implant",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Attaque de hacking sans dégâts contre un cyborg : vous visez un implant visible ou révélé, sinon le MJ le désigne ; 1 + tier de l’implant en réussites : cet implant seul est inactif jusqu’à la fin du prochain tour de la cible",
      },
      ...mechanics["implant-lockout"],
    }),
    "puppet-strings": script({
      ...{
        id: "puppet-strings",
        tier: 2,
        name: "Fils de marionnette",
        specializationId: "cyber-attack",
        use: "Action",
        fatigue: 2,
        rulesText:
          "Attaque de hacking sans dégâts contre une machine armée (tourelle, drone, robot) ; 3 réussites : elle fait immédiatement une attaque ordinaire contre la cible de votre choix",
      },
      ...mechanics["puppet-strings"],
    }),
    "cascade-burn": script({
      ...{
        id: "cascade-burn",
        tier: 3,
        name: "Embrasement en cascade",
        specializationId: "cyber-attack",
        use: "2 actions",
        fatigue: 3,
        rulesText:
          "Attaque de hacking contre un cyborg, dégâts de PV : +1 précision, 4 dés d’effets ; ⚡ +2 dégâts ; 5 réussites : un implant de votre choix, même sain, tombe en [panne](cyberware#vulnerabilite)",
      },
      ...mechanics["cascade-burn"],
    }),
    "iron-chorus": script({
      ...{
        id: "iron-chorus",
        tier: 3,
        name: "Chœur de ferraille",
        specializationId: "cyber-attack",
        use: "2 actions",
        fatigue: 3,
        rulesText:
          "Attaque de hacking sans dégâts, avec un jet séparé, contre chaque machine armée ennemie à portée de liaison ; 3 réussites : elle fait immédiatement une attaque ordinaire contre la cible de votre choix",
      },
      ...mechanics["iron-chorus"],
    }),
    "hardened-shell": script({
      ...{
        id: "hardened-shell",
        tier: 1,
        name: "Carapace",
        specializationId: "cyber-defense",
        use: "Réaction",
        fatigue: 1,
        rulesText:
          "Quand un Spectre, un Trap ou une attaque de hacking vous vise : Pare-feu +2 contre cette attaque",
      },
      ...mechanics["hardened-shell"],
    }),
    "ground-loop": script({
      ...{
        id: "ground-loop",
        tier: 1,
        name: "Mise à la masse",
        specializationId: "cyber-defense",
        use: "Action",
        fatigue: 1,
        rulesText:
          "Test de Cyber Defense moyen (2 réussites) : retire Court-circuité d’un allié adjacent ou d’une machine alliée adjacente",
      },
      ...mechanics["ground-loop"],
    }),
    "clean-exit": script({
      ...{
        id: "clean-exit",
        tier: 1,
        name: "Sortie propre",
        specializationId: "cyber-defense",
        use: "Réaction",
        fatigue: 1,
        rulesText:
          "Quand vous devriez être Déconnecté : vous vous déconnectez volontairement à la place, sans action perdue ni fatigue de Déconnecté",
      },
      ...mechanics["clean-exit"],
    }),
    "trigger-lock": script({
      ...{
        id: "trigger-lock",
        tier: 2,
        name: "Gâchette verrouillée",
        specializationId: "cyber-defense",
        use: "Réaction",
        fatigue: 2,
        rulesText:
          "Quand une machine ou une arme intégrée à portée de liaison attaque : attaque de hacking sans dégâts contre elle ; son attaque perd 1 dé par réussite (minimum 1 dé)",
      },
      ...mechanics["trigger-lock"],
    }),
    "shared-firewall": script({
      ...{
        id: "shared-firewall",
        tier: 2,
        name: "Pare-feu partagé",
        specializationId: "cyber-defense",
        use: "Réaction",
        fatigue: 2,
        rulesText:
          "Quand un allié à portée de liaison est visé par une attaque de hacking : elle subit votre Pare-feu + 1 au lieu du sien",
      },
      ...mechanics["shared-firewall"],
    }),
    "backlash-trace": script({
      ...{
        id: "backlash-trace",
        tier: 2,
        name: "Retour de flamme",
        specializationId: "cyber-defense",
        use: "Réaction",
        fatigue: 2,
        rulesText:
          "Quand un Spectre vous inflige de la fatigue, des dégâts ou un état : attaque immédiate contre lui, +2 dés",
      },
      ...mechanics["backlash-trace"],
    }),
    "dead-zone": script({
      ...{
        id: "dead-zone",
        tier: 3,
        name: "Zone blanche",
        specializationId: "cyber-defense",
        use: "2 actions",
        fatigue: 3,
        rulesText:
          "Jusqu’au début de votre prochain tour, zone 5×5 centrée sur vous : aucune liaison sans fil ni attaque de hacking n’y entre ni n’en sort, les vôtres comprises ; une connexion par câble reste possible",
      },
      ...mechanics["dead-zone"],
    }),
    "node-access": node(
      "node-access",
      "Accès",
      "Entrée du réseau, liée à un point de réseau de la carte tactique",
      "access",
      false,
      0,
    ),
    "node-relay": node(
      "node-relay",
      "Relais",
      "Simple passage",
      "relay",
      false,
      0,
    ),
    "node-data": node(
      "node-data",
      "Données",
      "Fichiers, mots de passe, plans, enregistrements",
      "data",
      false,
      0,
    ),
    "node-control": node(
      "node-control",
      "Contrôle",
      "Commande des appareils du monde réel : porte, tourelle, caméras, éclairage, ascenseur",
      "control",
      false,
      0,
    ),
    "node-lock": node(
      "node-lock",
      "Verrou",
      "Bloque le passage tant qu’il n’est pas ouvert, par un test ou par un mot de passe trouvé ailleurs",
      "lock",
      true,
      0,
    ),
    "node-defense": node(
      "node-defense",
      "Défense",
      "Abrite un Spectre actif dès l’arrivée du pirate",
      "defense",
      false,
      0,
    ),
    "node-core": node(
      "node-core",
      "Cœur",
      "Nœud maître : le contrôler révèle tout le réseau, endort ses Spectres, désarme ses Traps et donne accès à tous ses nœuds de contrôle",
      "core",
      false,
      1,
    ),
    "security-level-1": security("security-level-1", 1, 4, 6, 0),
    "security-level-2": security("security-level-2", 2, 6, 10, 1),
    "security-level-3": security("security-level-3", 3, 8, 14, 2),
    "warden-level-1": defender(
      "warden-level-1",
      "Warden — niveau 1",
      "warden",
      1,
      4,
      6,
      0,
      "1 dégât par réussite",
    ),
    "warden-level-2": defender(
      "warden-level-2",
      "Warden — niveau 2",
      "warden",
      2,
      6,
      10,
      1,
      "1 dégât par réussite",
    ),
    "warden-level-3": defender(
      "warden-level-3",
      "Warden — niveau 3",
      "warden",
      3,
      8,
      14,
      2,
      "1 dégât par réussite",
    ),
    "stalker-level-1": defender(
      "stalker-level-1",
      "Stalker — niveau 1",
      "stalker",
      1,
      4,
      6,
      0,
      "2 réussites : le pirate est Marqué et sa case est connue des défenseurs ; à la fin du tour du pirate traqué, avance d’un nœud vers lui",
    ),
    "stalker-level-2": defender(
      "stalker-level-2",
      "Stalker — niveau 2",
      "stalker",
      2,
      6,
      10,
      1,
      "2 réussites : le pirate est Marqué et sa case est connue des défenseurs ; à la fin du tour du pirate traqué, avance d’un nœud vers lui",
    ),
    "stalker-level-3": defender(
      "stalker-level-3",
      "Stalker — niveau 3",
      "stalker",
      3,
      8,
      14,
      2,
      "2 réussites : le pirate est Marqué et sa case est connue des défenseurs ; à la fin du tour du pirate traqué, avance d’un nœud vers lui",
    ),
    "reaper-level-1": defender(
      "reaper-level-1",
      "Reaper — niveau 1",
      "reaper",
      1,
      4,
      6,
      0,
      "1 point de fatigue par réussite ; 3 réussites : le pirate est Déconnecté",
    ),
    "reaper-level-2": defender(
      "reaper-level-2",
      "Reaper — niveau 2",
      "reaper",
      2,
      6,
      10,
      1,
      "1 point de fatigue par réussite ; 3 réussites : le pirate est Déconnecté",
    ),
    "reaper-level-3": defender(
      "reaper-level-3",
      "Reaper — niveau 3",
      "reaper",
      3,
      8,
      14,
      2,
      "1 point de fatigue par réussite ; 3 réussites : le pirate est Déconnecté",
    ),
    "snare-level-1": defender(
      "snare-level-1",
      "Snare — niveau 1",
      "snare",
      1,
      4,
      6,
      0,
      "1 point de fatigue par réussite",
    ),
    "snare-level-2": defender(
      "snare-level-2",
      "Snare — niveau 2",
      "snare",
      2,
      6,
      10,
      1,
      "1 point de fatigue par réussite",
    ),
    "snare-level-3": defender(
      "snare-level-3",
      "Snare — niveau 3",
      "snare",
      3,
      8,
      14,
      2,
      "1 point de fatigue par réussite",
    ),
  },
};
