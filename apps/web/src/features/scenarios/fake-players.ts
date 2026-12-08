import type { CharacterSheet } from "../../../../../packages/game/src/combat";
import type { CursorName } from "../../assets/cursors";

/**
 * Joueur simulé pendant l’édition d’un scénario, partout où l’on doit montrer
 * la place des joueurs. Ce ne sont ni des comptes ni des personnages réels.
 * `attributes` : valeurs affichées sur la fiche, bonus de métatype et
 * d’implants compris ; `health` et `fatigue` : maximums dérivés.
 */
export interface FakePlayer extends CharacterSheet {
  /** Nom du joueur, distinct de son personnage. */
  player: string;
  /** ID du catalogue `base-metatypes`. */
  metatype: "human" | "elf" | "dwarf" | "ork" | "troll";
  /** Illustration du livre de règles et point du visage (`object-position`). */
  portrait: { src: string; focus: string };
  /** Pointeur sur la carte de combat : son archétype, sinon son métatype. */
  cursor: CursorName;
}

const portrait = (file: string, focus: string) => ({
  src: `/regles/images/${file}.webp`,
  focus,
});

// ponytail: attributs calculés à la main (100 points de création, formules
// d’attributs.md) ; compétences et équipement (IDs des catalogues) choisis pour l’aperçu du combat, sans recompter le budget.
// Tout dériver quand le modèle de personnage existera.
export const fakePlayers: readonly FakePlayer[] = [
  {
    id: "fake-lys",
    player: "Camille",
    name: "Lys",
    metatype: "elf",
    cursor: "street-mage",
    portrait: portrait("metatype-elfe", "50% 22%"),
    attributes: {
      muscle: 1,
      finesse: 4,
      grit: 1,
      mind: 3,
      will: 4,
      cool: 2,
      magic: 4,
    },
    metal: 0,
    health: 18,
    fatigue: 9,
    skills: { sorcery: 3, summoning: 2, ranged: 1 },
    specializations: { destruction: 2, restoration: 1, spirits: 1 },
    equipment: ["light-pistol", "reinforced-jacket"],
    spells: ["force-bolt", "spark", "minor-heal", "rat-spirit"],
    techniques: [],
  },
  {
    id: "fake-brindille",
    player: "Inès",
    name: "Brindille",
    metatype: "dwarf",
    cursor: "dwarf",
    portrait: portrait("metatype-nain", "53% 20%"),
    attributes: {
      muscle: 2,
      finesse: 2,
      grit: 4,
      mind: 5,
      will: 3,
      cool: 1,
      magic: 0,
    },
    metal: 0,
    health: 25,
    fatigue: 10,
    skills: { ranged: 3, melee: 1, hacking: 3 },
    specializations: { pistols: 2, impact: 1 },
    equipment: ["heavy-pistol", "telescopic-baton", "ballistic-vest"],
    weaponSets: [["heavy-pistol"], ["telescopic-baton"]],
    spells: [],
    techniques: [],
  },
  {
    id: "fake-croc",
    player: "Théo",
    name: "Croc",
    metatype: "ork",
    cursor: "street-samurai",
    portrait: portrait("metatype-ork", "49% 47%"),
    attributes: {
      muscle: 6,
      finesse: 2,
      grit: 4,
      mind: 1,
      will: 2,
      cool: 3,
      magic: 0,
    },
    metal: 0,
    health: 22,
    fatigue: 8,
    skills: { melee: 4, athletics: 2 },
    specializations: { blades: 2 },
    equipment: ["katana", "armored-coat"],
    spells: [],
    techniques: ["precise-strike"],
  },
  {
    // Bras renforcés (cyberware) : Muscle +1, Métal 3.
    id: "fake-wok",
    player: "Samir",
    name: "Wok",
    metatype: "human",
    cursor: "sniper",
    portrait: portrait("metatype-humain", "47% 25%"),
    attributes: {
      muscle: 4,
      finesse: 3,
      grit: 4,
      mind: 2,
      will: 3,
      cool: 4,
      magic: 0,
    },
    metal: 3,
    health: 23,
    fatigue: 10,
    skills: { ranged: 4, perception: 2 },
    specializations: { snipers: 3 },
    equipment: ["marksman-rifle", "ballistic-vest"],
    spells: [],
    techniques: ["deadly-shot"],
  },
];
