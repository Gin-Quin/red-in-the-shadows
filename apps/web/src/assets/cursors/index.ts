// Petites cibles de la carte de combat, 24 × 24 px, visant leur centre : une simple
// par défaut, une par métatype, une par archétype (mage des rues, samouraï des
// rues, sniper, adepte, invocateur, decker, rigger, face, médecin de rue,
// infiltrateur, gros bras). Le choix d’un vrai joueur viendra avec les
// campagnes ; les faux joueurs en ont un fixe.
import adept from "./adept.svg";
import decker from "./decker.svg";
import simple from "./default.svg";
import dwarf from "./dwarf.svg";
import elf from "./elf.svg";
import face from "./face.svg";
import heavy from "./heavy.svg";
import human from "./human.svg";
import infiltrator from "./infiltrator.svg";
import medic from "./medic.svg";
import ork from "./ork.svg";
import rigger from "./rigger.svg";
import sniper from "./sniper.svg";
import streetMage from "./street-mage.svg";
import streetSamurai from "./street-samurai.svg";
import summoner from "./summoner.svg";
import troll from "./troll.svg";

export const cursors = {
  adept,
  decker,
  default: simple,
  dwarf,
  elf,
  face,
  heavy,
  human,
  infiltrator,
  medic,
  ork,
  rigger,
  sniper,
  "street-mage": streetMage,
  "street-samurai": streetSamurai,
  summoner,
  troll,
};
export type CursorName = Exclude<keyof typeof cursors, "default">;

/** Valeur CSS `cursor` ; repli sur la flèche du système. */
export const cursorCss = (name: keyof typeof cursors = "default") =>
  `url("${cursors[name]}") 12 12, default`;
