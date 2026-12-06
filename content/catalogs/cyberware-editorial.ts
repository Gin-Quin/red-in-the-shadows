import { type CyberwareCatalog } from "../../packages/game/src/catalogs/cyberware";
import {
  renderEditorial,
  type EditorialDocument,
} from "../../packages/game/src/shared";
import { cyberwareCatalog } from "./cyberware";

/** Authored narrative/layout remains outside the binary catalogue. */
export const cyberwareEditorial: EditorialDocument = {
  chapterId: "cyberware",
  template:
    "# Cyberware\n\nLes implants cybernétiques s’achètent avec de l’argent et se greffent à un emplacement précis du corps. Les XP ne permettent pas d’en acheter.\n\n## Emplacements\n\nUn implant occupe un **emplacement** du corps. Un emplacement plein n’accepte un nouvel implant qu’après un retrait.\n\n| Emplacement       | Implants                  | Domaine                                                     |\n| ----------------- | ------------------------- | ----------------------------------------------------------- |\n| Tête              | 1, ou un casque           | Interface, calcul, hacking ; système nerveux, réflexes      |\n| Yeux              | 1                         | Vision                                                      |\n| Torse             | 1                         | Organes, survie ; peau, protection, apparence, infiltration |\n| Bras              | 1                         | Force, armes intégrées                                      |\n| Jambes            | 1, ou une paire de bottes | Déplacement                                                 |\n| Module de hacking | 1 (Métal 1)              | Connexion aux réseaux et aux cibles câblées                 |\n\n## Métal\n\n- Chaque implant neuf ajoute de **1 à 3 points de Métal**, selon sa carte. Additionnez ces points pour obtenir le [Métal](attributs#metal) du personnage.\n- À partir de **4 points de Métal**, un cyborg est **Dépendant**. Quand il est [Court-circuité](combat#etats), il est aussi Ralenti.\n\n## Implants et magie\n\n- Le Magic utilisable est limité à **6 − Métal**, avec un minimum de 0. Un mage qui a acheté Magic 4 et porte 3 points de Métal utilise Magic 3.\n- Si son Magic utilisable passe sous 3 ou 2, le mage perd l’accès aux sorts et aux techniques magiques correspondants. Il garde aussi moins de [techniques magiques](magie#techniques-magiques) passives actives. Les rangs achetés redeviennent utilisables quand son Métal diminue.\n\n## Installation et retrait\n\n- **Clinique** : la pose coûte 20 % du prix de l’implant et réussit toujours.\n- **Charcudoc** : la pose coûte 5 % du prix. Le patient fait un test de Grit dont la difficulté est le tier de l’implant. Raté : l’implant devient défectueux et la convalescence double.\n- **Convalescence** : autant de jours que le tier de l’implant. Pendant ce délai, l’implant est inactif et le personnage subit −1 dé.\n- **Retrait** : en clinique, pour 10 % du prix, avec la même convalescence. Le Métal de l’implant est soustrait du total à la fin de la convalescence.\n- **Seconde main** : prix divisé par 2, Métal +1 (sauf le module de hacking, toujours à 1 point de Métal).\n- **Défectueux** : prix divisé par 4 ; l’implant est sujet aux [pannes](#vulnerabilite). Une clinique le remet en état pour la moitié de son prix.\n- Ces deux remises ne se cumulent pas. Les frais de pose, de retrait et de remise en état se calculent toujours sur le prix catalogue.\n- À la création, un implant payé avec l’argent de départ est déjà posé, sans frais de pose ni convalescence.\n\n## Vulnérabilité\n\n- **Court-circuité** : tous les implants sont inactifs, bonus d’attribut et armes intégrées compris. Le personnage recalcule ses statistiques dérivées pendant l’état ; ses PV et sa fatigue actuels ne changent pas.\n- **Hacking** : un pirate peut attaquer un cyborg avec ses [scripts](hacking#scripts). Le Métal réduit le [Pare-feu](hacking#test-de-hacking) du porteur.\n- **Panne** : seuls les implants défectueux tombent en panne, sauf effet contraire (`cascade-burn`). Un implant défectueux tombe en panne :\n  - quand son porteur obtient un 1 sur un dé d’effet d’une attaque qui l’utilise ;\n  - quand il obtient un 1 sur 1d6, lancé à chaque activation d’un implant sans dés d’effets ;\n  - quand il devient Court-circuité.\n- Un implant toujours actif (bonus d’attribut, vision…) lance ce 1d6 au début de chaque combat.\n- Une panne pendant une attaque n’annule pas l’attaque en cours : l’implant est inactif ensuite.\n- Un implant en panne reste inactif jusqu’à sa réparation, hors combat : chez un spécialiste, ou par le porteur ou un allié avec un test d’électronique et du temps.\n\n## Armes intégrées\n\n- Une arme intégrée occupe une place d’arme à une main dans un [set d’armes](equipement#sets-d-armes). Elle suit les règles des armes et des styles de combat.\n- Elle ne peut pas être Désarmée.\n- Comme tout implant, elle est inactive tant que son porteur est Court-circuité.\n\n## Attributs et armure\n\n- Le bonus d’attribut d’un implant s’ajoute au rang acheté et peut le porter au-delà de 6.\n- Trois implants donnent +1 à un attribut : `logic-coprocessor` (Mind), `synaptic-tuning` (Finesse) et `reinforced-arms` (Muscle).\n- `dermal-weave` est le seul implant qui donne de l’armure.\n\n## Module de hacking\n\nSans module, aucun hacking. Un personnage n’a qu’un module, toujours à **1 point de Métal**, quel que soit son tier. Le module indique ses modes de [connexion](hacking#connexion) ; le bonus à distance est toujours inférieur d’au moins 1 au bonus local.\n\n<!-- catalog-table:modules -->\n\n## Catalogue\n\n### Tête\n\nY compris les implants du système nerveux.\n\n<!-- catalog-table:head -->\n\n### Yeux\n\n<!-- catalog-table:eyes -->\n\n### Torse\n\nY compris les implants de la peau.\n\n<!-- catalog-table:torso -->\n\n### Bras\n\n<!-- catalog-table:arms -->\n\n### Jambes\n\n<!-- catalog-table:legs -->\n",
  tables: [
    {
      id: "modules",
      definitionIds: [
        "data-jack",
        "subdermal-antenna",
        "neural-interface",
        "integrated-deck",
        "longwave-core",
        "mirror-core",
      ],
      headers: ["Identifiant", "Tier", "Nom", "Coût", "Métal", "Effets"],
    },
    {
      id: "head",
      definitionIds: [
        "logic-coprocessor",
        "split-mind",
        "reflex-trigger",
        "wired-reflexes",
        "synaptic-tuning",
        "borrowed-time-node",
      ],
      headers: ["Identifiant", "Tier", "Nom", "Coût", "Métal", "Effets"],
    },
    {
      id: "eyes",
      definitionIds: [
        "zoom-optics",
        "recorder-eye",
        "broad-spectrum-eyes",
        "deep-scan-eyes",
      ],
      headers: ["Identifiant", "Tier", "Nom", "Coût", "Métal", "Effets"],
    },
    {
      id: "torso",
      definitionIds: [
        "toxin-filter",
        "clot-pump",
        "auxiliary-heart",
        "stasis-core",
        "chroma-skin",
        "dermal-weave",
        "pheromone-glands",
        "null-skin",
      ],
      headers: ["Identifiant", "Tier", "Nom", "Coût", "Métal", "Effets"],
    },
    {
      id: "arms",
      definitionIds: [
        "retractable-blade",
        "grip-servo",
        "forearm-gun",
        "reinforced-arms",
        "cable-arm",
        "ram-fist",
      ],
      headers: ["Identifiant", "Tier", "Nom", "Coût", "Métal", "Effets"],
    },
    {
      id: "legs",
      definitionIds: ["spring-heels", "sprint-pistons", "blur-legs"],
      headers: ["Identifiant", "Tier", "Nom", "Coût", "Métal", "Effets"],
    },
  ],
};

export function renderCyberwareChapter(
  catalog: CyberwareCatalog = cyberwareCatalog,
): string {
  return renderEditorial(cyberwareEditorial, (id) => {
    const implant = catalog.definitions[id];
    if (!implant) throw new Error(`Implant absent du catalogue : ${id}`);
    return [
      `\`${implant.id}\``,
      String(implant.tier),
      implant.name,
      new Intl.NumberFormat("fr-FR")
        .format(implant.price)
        .replaceAll("\u202f", " "),
      String(implant.metal),
      implant.rulesText,
    ];
  });
}
