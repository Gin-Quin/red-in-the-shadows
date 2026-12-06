import type {
  SpellDefinition,
  SpellsCatalog,
} from "../../packages/game/src/catalogs/spells";
import {
  renderEditorial,
  specializations,
  type EditorialDocument,
} from "../../packages/game/src/shared";
import type { TechniquesCatalog } from "../../packages/game/src/catalogs/techniques";
import { spellsCatalog } from "./spells";
import { techniquesCatalog } from "./techniques";
import { techniqueRow } from "./techniques-editorial";

/** Prose normative et ordre de lecture ; les cartes sont rendues depuis les objets. */
export const spellsEditorial: EditorialDocument = {
  chapterId: "magie",
  template:
    "# Magie\n\nUn mage lance des sorts, invoque des créatures ou renforce son propre corps. Le coût des sorts, des invocations et des techniques magiques se mesure en points de [fatigue](attributs#fatigue).\n\n## Accès à la magie\n\nLa magie repose sur l’attribut **Magic** et sur les compétences **Sorcery** (sorts) et **Summoning** (invocations). Les [adeptes](#adeptes) y associent leurs compétences de combat.\n\n- Un non-mage a **Magic 0**. Le premier point coûte **6 points** ; les suivants suivent le [coût](creation#couts) normal des attributs.\n- Le Magic utilisable ne dépasse jamais **6 − [Métal](cyberware#implants-et-magie)**, avec un minimum de 0. Les points achetés au-delà restent inactifs.\n\n| Magic | Accès                                                   |\n| ----- | ------------------------------------------------------- |\n| 1     | Vision astrale                                          |\n| 2     | Sorts mineurs : sorts, invocations et techniques magiques de tier 1 |\n| 3+    | Magicien à part entière : tous les sorts, invocations et techniques magiques (tiers 2 et 3) |\n\n## Lancer un sort\n\n- Lancer un sort coûte **1 action** et sa fatigue.\n- Un sort peut se lancer sans assez de fatigue : chaque point manquant coûte **1 PV**.\n- **Dés de sort = Magic + Sorcery + spécialisation indiquée.**\n- Un sort offensif suit les règles d’[attaque](combat#attaque) : esquive adverse, seuil 4+, 1 dégât par réussite.\n- Un sort sans attaque ni nombre de réussites requis réussit automatiquement : on paie sa fatigue sans lancer de dés.\n- Une [zone](combat#attaques-de-zone) touche aussi les alliés et le lanceur, sauf mention contraire (« chaque ennemi », « chaque allié »).\n- **Sorts mentaux** : contre un sort d’Illusion, la cible retire **Will / 3** dés (arrondi à l’inférieur), comme une esquive.\n- Portée en cases de 2 m. « Contact » = case adjacente.\n\n## Dés de pouvoir\n\nUn sort lance des **dés de pouvoir** à la place des [dés d’effets](combat#des-d-effets-et-eclairs). Ils suivent les mêmes règles : 1 éclair sur 4 ou 5, 2 éclairs sur un 6. Mais chaque **1** coûte **1 point de fatigue de plus** au lanceur.\n\n## Sorts puissants\n\nUn **sort puissant** coûte 1 action, mais le lanceur ne fait aucune autre action offensive dans le même tour : ni attaque, ni autre sort offensif, ni invocation.\n\n## Destruction\n\n<!-- catalog-table:destruction -->\n\n## Illusion\n\n<!-- catalog-table:illusion -->\n\n## Restoration\n\n<!-- catalog-table:restoration -->\n\n## Alteration\n\n<!-- catalog-table:alteration -->\n\n## Invocations\n\n![Une invocatrice appelle un élémentaire de béton](images/invocation.webp)\n\nUne invocation appelle une créature qui se bat aux côtés de l’invocateur. Compétence : **Summoning**, avec les spécialisations Elementals, Demons et Spirits.\n\n- Invoquer coûte **1 action** et compte toujours comme un [sort puissant](#sorts-puissants). Aucun jet n’est demandé.\n- **Fatigue** : 2, 3 ou 4 selon le tier.\n- **Durée** : 3, 4 ou 5 tours de l’invocateur selon le tier, tour d’arrivée compris. La créature disparaît à la fin du dernier tour, ou dès que ses PV tombent à 0.\n- Une invocation est toujours **temporaire**. L’invocateur peut invoquer de nouveau quand il le souhaite.\n- La créature joue **pendant le tour de son propriétaire** et dispose de ses **2 points d’action** dès son arrivée.\n- Elle joue avec sa fiche du [bestiaire](bestiaire#invocations). La description de l’invocation précise son coût, sa durée et sa contrepartie éventuelle.\n- Une créature « retournée » contre son invocateur est contrôlée par le MJ jusqu’à la fin de sa durée.\n- Tier 1 : accessible avec Magic 2. Tiers 2 et 3 : Magic 3.\n\n### Élémentaires\n\nSpécialisation **Elementals**. Le métal et le béton naissent de la ville : ferraille, armatures, dalles.\n\n<!-- catalog-table:elementaires -->\n\n### Démons\n\nSpécialisation **Demons**. Un démon frappe plus fort que les autres invocations de son tier, mais son invocateur doit en accepter la **contrepartie**.\n\n<!-- catalog-table:demons -->\n\n### Esprits animaux\n\nSpécialisation **Spirits**. Les esprits des bêtes de la ville sont des alliés loyaux. Les esprits insectes sont malveillants et portent leur propre contrepartie.\n\n<!-- catalog-table:esprits-animaux -->\n\n## Techniques magiques\n\nUne technique magique s’apprend comme une [technique](techniques) : avec des points d’expérience, à condition d’en remplir le prérequis. Elle est **active** ou **passive**.\n\n- Le prérequis comprend toujours un rang de Magic : **Magic 2** au tier 1, **Magic 3** aux tiers 2 et 3. Il se lit sur le Magic utilisable.\n- Une technique magique passive agit en permanence, sans action ni fatigue.\n- Un mage garde actives **autant de techniques magiques passives que son Magic utilisable**. Il choisit lesquelles hors combat.\n- Quand le [Métal](cyberware#implants-et-magie) fait baisser le Magic utilisable, les techniques passives en trop deviennent inactives, comme toute technique magique dont le prérequis n’est plus rempli.\n- Une technique magique active suit les [types d’utilisation](techniques#types-d-utilisation) des techniques et coûte sa fatigue à chaque utilisation.\n- Une technique Déclenchée peut renforcer un sort ou une invocation au moment où on le lance : le mage dépense plus de fatigue pour ce sort seulement. Plusieurs techniques peuvent renforcer le même sort.\n- Sans assez de fatigue, une technique magique est inutilisable, même pour renforcer un sort payé en PV.\n\n### Sorcellerie et invocation\n\nPrérequis en Sorcery, en Summoning ou dans leurs spécialisations. Les techniques Déclenchées renforcent le sort ou l’invocation qu’on lance.\n\n<!-- catalog-table:sorcellerie-et-invocation -->\n\n## Adeptes\n\nUn **adepte** est un mage de corps à corps. Au lieu de lancer des sorts, il tourne sa magie vers son propre corps, comme un samouraï des rues se renforce avec ses [implants](cyberware).\n\n- Il n’y a pas de classe : est adepte tout personnage qui apprend des techniques d’adepte. Rien ne lui interdit d’apprendre aussi des sorts.\n- Les techniques d’adepte sont des [techniques magiques](#techniques-magiques). Leur prérequis associe Magic à Melee, à Unarmed, à Athletics ou à un attribut physique.\n- Une technique d’adepte ne s’achète pas avec de l’argent, n’occupe aucun emplacement, ne tombe pas en panne et ne se pirate pas. Elle reste active quand l’adepte est Court-circuité.\n- En contrepartie, chaque point de Métal réduit le Magic utilisable, donc le nombre de techniques passives actives. Un adepte choisit entre sa magie et le chrome.\n- Certaines techniques ajoutent des [dés de pouvoir](#des-de-pouvoir) à une attaque au corps à corps. Ils se lancent avec les dés d’effets de l’arme et leurs éclairs s’additionnent. Chaque **1** coûte 1 point de fatigue à l’adepte, qui peut toujours choisir d’en lancer moins.\n- Une attaque à mains nues renforcée reste une attaque à mains nues : elle ne demande aucune arme et ne peut pas être Désarmée.\n\n### Techniques d’adepte\n\n<!-- catalog-table:techniques-d-adepte -->\n",
  tables: [
    {
      id: "destruction",
      definitionIds: [
        "force-bolt",
        "spark",
        "frost-shard",
        "fireball",
        "lightning-bolt",
        "shockwave",
        "chain-lightning",
        "inferno",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Fatigue",
        "Portée",
        "Résolution et effets",
      ],
    },
    {
      id: "illusion",
      definitionIds: [
        "dazzle",
        "phantom-noise",
        "telltale-aura",
        "invisibility",
        "mirror-images",
        "phantom-pain",
        "terror",
        "mass-veil",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Fatigue",
        "Portée",
        "Résolution et effets",
      ],
    },
    {
      id: "restoration",
      definitionIds: [
        "minor-heal",
        "purify",
        "second-wind",
        "heal",
        "regeneration",
        "distant-heal",
        "healing-wave",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Fatigue",
        "Portée",
        "Résolution et effets",
      ],
    },
    {
      id: "alteration",
      definitionIds: [
        "light-step",
        "night-eyes",
        "wall-walk",
        "iron-skin",
        "haste",
        "gravity-well",
        "stone-prison",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Fatigue",
        "Portée",
        "Résolution et effets",
      ],
    },
    {
      id: "elementaires",
      definitionIds: [
        "cinder-wisp",
        "furnace-elemental",
        "ember-tyrant",
        "draft-sprite",
        "gale-elemental",
        "storm-sovereign",
        "gutter-trickle",
        "undertow-elemental",
        "flood-matriarch",
        "scrap-filings",
        "rebar-elemental",
        "girder-colossus",
        "rubble-heap",
        "slab-walker",
        "overpass-titan",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Prérequis",
        "Fatigue",
        "Durée",
        "Contrepartie",
      ],
    },
    {
      id: "demons",
      definitionIds: [
        "debt-collector",
        "spite-shade",
        "shadow-leech",
        "pact-brute",
        "whisperer",
        "soot-hound",
        "oath-eater",
        "flayer",
        "dread-herald",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Prérequis",
        "Fatigue",
        "Durée",
        "Contrepartie",
      ],
    },
    {
      id: "esprits-animaux",
      definitionIds: [
        "rat-spirit",
        "crow-spirit",
        "swarm-spirit",
        "wolf-spirit",
        "owl-spirit",
        "mantis-spirit",
        "bear-spirit",
        "spider-spirit",
        "hive-spirit",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Prérequis",
        "Fatigue",
        "Durée",
        "Contrepartie",
      ],
    },
    {
      id: "sorcellerie-et-invocation",
      definitionIds: [
        "extended-reach",
        "soothing-touch",
        "lingering-spell",
        "shaped-spell",
        "mind-grip",
        "vital-link",
        "mastered-flow",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Prérequis",
        "Type",
        "Fatigue",
        "Effet",
      ],
    },
    {
      id: "techniques-d-adepte",
      definitionIds: [
        "living-weapon",
        "quick-blood",
        "snake-molt",
        "deflecting-palm",
        "awakened-weapon",
        "breaking-fists",
        "rooted-stance",
        "fluid-stride",
        "surging-strike",
        "afterimage-step",
        "iron-breath",
        "storm-reflexes",
        "thunder-heel",
        "soul-strike",
      ],
      headers: [
        "Identifiant",
        "Tier",
        "Nom",
        "Prérequis",
        "Type",
        "Fatigue",
        "Effet",
      ],
    },
  ],
};
/** Tables dont les cartes viennent du catalogue des techniques. */
const techniqueTables = ["sorcellerie-et-invocation", "techniques-d-adepte"];

function rangeLabel(definition: SpellDefinition): string {
  const range = definition.range;
  const label =
    range.type === "self"
      ? "soi"
      : range.type === "contact"
        ? "contact"
        : range.type === "cells" && range.distance.type === "fixed"
          ? String(range.distance.value)
          : "À définir";
  const targeting = definition.abilities.find(
    (ability) => ability.id === "cast",
  )?.targeting;
  // Ces trois cartes placent la géométrie dans la colonne Portée du livre.
  const centered = ["mass-veil", "healing-wave"].includes(definition.id);
  if (
    (centered || definition.id === "terror") &&
    targeting?.type === "area" &&
    targeting.shape.type === "square"
  ) {
    return (
      label +
      ", zone " +
      targeting.shape.width +
      "×" +
      targeting.shape.height +
      (centered ? " centrée" : "")
    );
  }
  return label;
}
function invocationRequirements(definition: SpellDefinition): string {
  return definition.requirements
    .filter((requirement) => requirement.type !== "attribute")
    .map((requirement) => {
      if (requirement.type === "skill")
        return "Summoning " + requirement.minimum;
      if (requirement.type === "specialization")
        return (
          specializations[
            requirement.specializationId as keyof typeof specializations
          ].name +
          " " +
          requirement.minimum
        );
      throw new Error(
        "Prérequis d’invocation non pris en charge : " + definition.id,
      );
    })
    .join(", ");
}
export function renderSpellsChapter(
  catalog: SpellsCatalog = spellsCatalog,
  techniques: TechniquesCatalog = techniquesCatalog,
): string {
  return renderEditorial(spellsEditorial, (id, table) => {
    if (techniqueTables.includes(table.id)) return techniqueRow(techniques, id);
    const definition = catalog.definitions[id];
    if (!definition) throw new Error("Carte de sort manquante : " + id);
    const common = [
      "`" + definition.id + "`",
      String(definition.tier),
      definition.name,
    ];
    if (definition.kind === "invocation") {
      if (definition.duration?.type !== "turns")
        throw new Error("Durée d’invocation invalide : " + id);
      return [
        ...common,
        invocationRequirements(definition),
        String(definition.fatigue),
        definition.duration.count + " tours",
        definition.counterpartText ?? "—",
      ];
    }
    return [
      ...common,
      String(definition.fatigue),
      rangeLabel(definition),
      definition.rulesText,
    ];
  });
}
