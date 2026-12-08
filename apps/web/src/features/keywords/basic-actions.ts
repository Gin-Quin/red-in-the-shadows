import {
  otherSet,
  speed,
  escapePool,
  type Combatant,
} from "../../../../../packages/game/src/combat";
import type { ExpressCard } from "./express";

const points = (count: number) => count + (count > 1 ? " points" : " point");

const actions = {
  "Se déplacer": (x) => ({
    lines: [
      x
        ? "Gagnez " + points(speed(x)) + " de déplacement."
        : "Gagnez autant de points de déplacement que votre Déplacement.",
    ],
    notes: x
      ? [{ label: "Déjà disponibles", text: points(x.moves) }]
      : undefined,
  }),
  "Changer de set d’armes": (x) => ({
    lines: x?.loadout
      ? [
          "Équipez " +
            otherSet(x)
              .map((o) => o.name)
              .join(" et ") +
            ".",
          "Set " + (x.loadout.active + 1) + " → set " + (2 - x.loadout.active),
        ]
      : ["Équipez les armes de votre autre set."],
  }),
  "Lancer un sort": () => ({
    lines: ["Dépensez la fatigue indiquée sur le sort et appliquez son effet."],
  }),
  Invoquer: () => ({
    usage: "Sort puissant",
    lines: ["Appelez la créature indiquée sur le sort d’invocation."],
  }),
  Pirater: () => ({
    lines: [
      "Connectez-vous au réseau, déplacez-vous vers un nœud ou agissez sur un nœud.",
    ],
  }),
  "Utiliser un objet": () => ({
    lines: ["Appliquez l’effet indiqué dans la description de l’objet."],
  }),
  "Éteindre, compresser": () => ({
    lines: [
      "Retirez 1 niveau d’En feu ou de Saignement.",
      "Cet effet s’ajoute à la baisse naturelle.",
    ],
  }),
  Viser: () => ({
    lines: ["+1 en précision"],
    notes: [{ label: "Pour", text: "Votre prochaine attaque de ce tour." }],
  }),
  Souffler: (x) => {
    if (!x || x.maxFatigue === undefined)
      return {
        lines: [
          "Récupérez le plus élevé de Will et Grit en points de fatigue.",
        ],
      };
    const gain = Math.min(x.breath, x.maxFatigue - x.fatigue);
    return {
      lines: [
        gain
          ? "Récupérez " + points(gain) + " de fatigue."
          : "Votre fatigue est déjà au maximum.",
      ],
      notes:
        gain < x.breath
          ? [
              {
                label: "Récupération habituelle",
                text: points(x.breath) + " de fatigue",
              },
            ]
          : undefined,
    };
  },
  "Mode défensif": () => ({
    lines: ["−1 en précision pour les attaques qui vous visent."],
    notes: [
      { label: "Durée", text: "Jusqu’au début de votre prochain tour." },
      { label: "Quand", text: "En dernière action du tour." },
    ],
  }),
  Sprint: () => ({
    actions: 2,
    condition: "Si vous consacrez vos deux actions au déplacement",
    lines: ["−1 en précision pour les attaques qui vous visent."],
    notes: [{ label: "Durée", text: "Jusqu’au début de votre prochain tour." }],
  }),
  "Se relever": () => ({ lines: ["Retirez votre état À terre."] }),
  "Se libérer": (x) => {
    const restraint = x?.statuses.find((s) => s.id === "restrained");
    return {
      base: x ? escapePool(x) : "Base",
      lines: ["Test de Muscle + Finesse."],
      outcomes: restraint
        ? [
            {
              required: restraint.strength ?? 1,
              effect: "Retirez votre état Entravé.",
            },
          ]
        : undefined,
      notes: restraint
        ? undefined
        : [
            {
              label: "Réussites requises",
              text: "Atteignez la force de l’entrave pour retirer votre état Entravé.",
            },
          ],
    };
  },
  Éteindre: () => ({
    lines: [
      "Retirez 1 niveau d’En feu.",
      "Cet effet s’ajoute à la baisse naturelle.",
    ],
  }),
  Compresser: () => ({
    lines: [
      "Retirez 1 niveau de Saignement.",
      "Cet effet s’ajoute à la baisse naturelle.",
    ],
  }),
  Parade: () => ({
    actions: undefined,
    reactions: 1,
    condition:
      "Quand vous êtes visé par une attaque que votre bouclier peut parer",
    lines: ["−1 en précision pour cette attaque."],
    notes: [
      { label: "Limite", text: "La Parade ne se cumule pas avec le sprint." },
    ],
  }),
} satisfies Record<string, (actor?: Combatant) => ExpressCard>;

export type BasicAction = keyof typeof actions;
const iconCells = {
  "Se déplacer": 0,
  "Changer de set d’armes": 1,
  Viser: 2,
  Souffler: 3,
  "Mode défensif": 4,
  "Se relever": 5,
  "Se libérer": 6,
  Éteindre: 7,
  Compresser: 8,
  "Éteindre, compresser": 8,
  Sprint: 9,
  Parade: 10,
  "Mains nues": 11,
  "Lancer un sort": 12,
  Invoquer: 13,
  Pirater: 14,
  "Utiliser un objet": 15,
} satisfies Record<BasicAction | "Mains nues", number>;

export function basicActionArt(name: keyof typeof iconCells) {
  return {
    type: "atlas" as const,
    file: "basic-actions.webp",
    columns: 4,
    rows: 4,
    index: iconCells[name],
  };
}

export function isBasicAction(name: string): name is BasicAction {
  return Object.hasOwn(actions, name);
}
export function basicAction(name: BasicAction, actor?: Combatant): ExpressCard {
  return { actions: 1, art: basicActionArt(name), ...actions[name](actor) };
}
