import type { PlayerAttributeBlock } from "../../../../../packages/game/src/shared/characters";

/**
 * Joueur simulé pendant l’édition d’un scénario, partout où l’on doit montrer
 * la place des joueurs. Ce ne sont ni des comptes ni des personnages réels.
 */
export interface FakePlayer {
  id: string;
  /** Nom du joueur, distinct de son personnage. */
  player: string;
  /** Nom ou alias du personnage. */
  name: string;
  /** ID du catalogue `base-metatypes`. */
  metatype: "human" | "elf" | "dwarf" | "ork" | "troll";
  /** Illustration du livre de règles et point du visage (`object-position`). */
  portrait: { src: string; focus: string };
  /** Valeurs affichées sur la fiche, bonus de métatype et d’implants compris. */
  attributes: PlayerAttributeBlock;
  metal: number;
  /** Vie et fatigue maximales (statistiques dérivées). */
  health: number;
  fatigue: number;
}

const portrait = (file: string, focus: string) => ({
  src: `/regles/images/${file}.webp`,
  focus,
});

// ponytail: valeurs calculées à la main (100 points de création, formules
// d’attributs.md) ; les dériver quand le modèle de personnage existera.
export const fakePlayers: readonly FakePlayer[] = [
  {
    id: "fake-lys",
    player: "Camille",
    name: "Lys",
    metatype: "elf",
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
  },
  {
    id: "fake-brindille",
    player: "Inès",
    name: "Brindille",
    metatype: "dwarf",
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
  },
  {
    id: "fake-croc",
    player: "Théo",
    name: "Croc",
    metatype: "ork",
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
  },
  {
    // Bras renforcés (cyberware) : Muscle +1, Métal 3.
    id: "fake-wok",
    player: "Samir",
    name: "Wok",
    metatype: "human",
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
  },
];
