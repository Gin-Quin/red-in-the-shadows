import {
  attributes,
  skills,
  specializations,
  renderEditorial,
  type EditorialDocument,
} from "../../packages/game/src/shared";
import type { TechniquesCatalog } from "../../packages/game/src/catalogs/techniques";
import { techniquesCatalog } from "./techniques";

export const techniquesEditorial: EditorialDocument = {
  chapterId: "techniques",
  template:
    "# Techniques\n\nLe personnage dépense des **points d’expérience** pour apprendre une technique, par exemple un coup, un tir, une parade, une ruse ou un entraînement.\n\n- Chaque technique a un **prérequis** : un rang de compétence, de spécialisation ou d’attribut.\n- Une technique **active** coûte sa **fatigue à chaque utilisation**. Aucune technique ne se paie une fois pour donner un bonus jusqu’à la fin du combat.\n- Sans assez de [fatigue](attributs#fatigue), une technique active est inutilisable.\n- Une technique **passive** s’applique en permanence, sans action ni fatigue, tant que son prérequis est rempli.\n\nLes [sorts](magie), les invocations et les [scripts](hacking#scripts) sont les techniques des mages et des pirates. Ils ont leur propre chapitre, comme les [techniques magiques](magie#techniques-magiques).\n\n## Types d’utilisation\n\nCes types d’utilisation s’appliquent aussi aux scripts, aux consommables et aux accessoires qui demandent une activation.\n\n| Type       | Utilisation                                                                  |\n| ---------- | ---------------------------------------------------------------------------- |\n| Action     | Coûte 1 point d’action                                                       |\n| 2 actions  | Coûte 2 points d’action                                                      |\n| Réaction   | Coûte le point de réaction                                                   |\n| Déclenchée | Sans action : s’ajoute à une attaque, à une [Parade](equipement#boucliers) ou à un sort au moment où on le fait |\n| Passive    | Toujours active : ni action, ni fatigue |\n\n- Une technique de type Action ou 2 actions **est** une action. Deux d’entre elles ne se combinent pas sur la même attaque : Entaille profonde puis Frappe précise font deux attaques.\n- Les techniques Déclenchées s’ajoutent librement à une attaque. Les combos sont encouragés.\n- Une technique Passive s’applique à toute action qui remplit ses conditions, y compris une autre technique.\n\n## Corps à corps\n\nPrérequis en Melee ou dans ses spécialisations : Blades, Whips, Impact, Unarmed.\n\n<!-- catalog-table:corps-a-corps -->\n\n## Tir\n\nPrérequis en Ranged ou dans ses spécialisations : Pistols, Crossbows, Snipers, Assault Rifles.\n\n<!-- catalog-table:tir -->\n\n## Ruse et réflexes\n\nPrérequis en Stealth, en Perception ou en Finesse.\n\n<!-- catalog-table:ruse-et-reflexes -->\n\n## Endurance et volonté\n\nPrérequis en Grit, en Will ou en Athletics.\n\n<!-- catalog-table:endurance-et-volonte -->\n\n## Styles de combat\n\nLe set d’armes actif fixe le [style de combat](equipement#styles-de-combat) du personnage. Une technique de style ne s’utilise que si le set actif correspond à son style.\n\n### Deux armes\n\nSet actif : deux armes à une main.\n\n<!-- catalog-table:deux-armes -->\n\n### Arme seule\n\nSet actif : une seule arme, sans bouclier ni seconde arme.\n\n<!-- catalog-table:arme-seule -->\n\n### Bouclier\n\nSet actif : une arme à une main et un bouclier.\n\n<!-- catalog-table:bouclier -->\n",
  tables: [
    {
      id: "corps-a-corps",
      definitionIds: [
        "low-blow",
        "shoulder-charge",
        "deep-cut",
        "lash-pull",
        "grapple",
        "martial-arts",
        "opportunist",
        "riposte",
        "precise-strike",
        "feint",
        "disarming-strike",
        "sweeping-blow",
        "flurry",
        "keen-edge",
        "staggering-blows",
        "blade-dance",
        "crushing-blow",
        "constant-guard",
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
      id: "tir",
      definitionIds: [
        "point-blank-shot",
        "pinning-bolt",
        "controlled-burst",
        "steady-aim",
        "suppressive-fire",
        "called-shot",
        "snap-shot",
        "piercing-shot",
        "patient-hunter",
        "deadly-shot",
        "fan-fire",
        "bullet-storm",
        "in-the-crosshairs",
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
      id: "ruse-et-reflexes",
      definitionIds: [
        "dive",
        "spot-target",
        "keen-senses",
        "silent-takedown",
        "danger-sense",
        "ambusher",
        "kip-up",
        "vanish",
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
      id: "endurance-et-volonte",
      definitionIds: [
        "climber",
        "sturdy",
        "deep-breath",
        "hard-boiled",
        "iron-will",
        "unbreakable",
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
      id: "deux-armes",
      definitionIds: [
        "off-hand-strike",
        "opening-strike",
        "crossfire",
        "twin-strike",
        "twin-barrage",
        "ambidexterity",
        "relentless-assault",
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
      id: "arme-seule",
      definitionIds: [
        "duelist-stance",
        "free-hand-shove",
        "heavy-swing",
        "lunge",
        "braced-shot",
        "footwork",
        "weapon-mastery",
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
      id: "bouclier",
      definitionIds: [
        "shield-bash",
        "high-guard",
        "interpose",
        "shielded-advance",
        "double-parry",
        "sustained-guard",
        "shield-charge",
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

function requirementLabel(
  requirement: TechniquesCatalog["definitions"][string]["requirements"][number],
): string {
  switch (requirement.type) {
    case "attribute":
      return `${attributes[requirement.attributeId as keyof typeof attributes]} ${requirement.minimum}`;
    case "skill":
      return `${skills[requirement.skillId as keyof typeof skills].name} ${requirement.minimum}`;
    case "specialization":
      return `${specializations[requirement.specializationId as keyof typeof specializations].name} ${requirement.minimum}`;
    case "condition":
      return ""; // The style requirement is explained immediately above its table.
    case "keyword":
      return requirement.keywordId;
    case "unspecified":
      return requirement.reason;
  }
}

/** Ligne d’une carte de technique ; sert aussi au chapitre Magie. */
export function techniqueRow(catalog: TechniquesCatalog, id: string): string[] {
  const definition = catalog.definitions[id];
  if (!definition) throw new Error(`Technique absente du chapitre : ${id}`);
  const use = definition.abilities.find(
    (ability) => ability.id === "use-technique",
  );
  if (!use) throw new Error(`Utilisation absente : ${id}`);
  const passive = use.activation.type === "passive";
  const fatigue = use.costs.find((cost) => cost.type === "fatigue");
  if (
    !passive &&
    (!fatigue || fatigue.type !== "fatigue" || fatigue.amount.type !== "fixed")
  )
    throw new Error(`Coût de fatigue non rendable : ${id}`);
  const action = use.costs.find((cost) => cost.type === "action-points");
  const usage = passive
    ? "Passive"
    : use.activation.type === "reaction"
      ? "Réaction"
      : use.activation.type === "triggered"
        ? "Déclenchée"
        : action?.type === "action-points" && action.amount === 2
          ? "2 actions"
          : "Action";
  const prerequisites = definition.requirements
    .map(requirementLabel)
    .filter(Boolean);
  if (definition.requirementAlternatives.length)
    prerequisites.push(
      definition.requirementAlternatives
        .map((group) =>
          group.map(requirementLabel).filter(Boolean).join(" et "),
        )
        .join(" ou "),
    );
  return [
    `\`${definition.id}\``,
    String(definition.tier),
    definition.name,
    prerequisites.join(" et "),
    usage,
    fatigue?.type === "fatigue" && fatigue.amount.type === "fixed"
      ? String(fatigue.amount.value)
      : "—",
    definition.rulesText,
  ];
}

export function renderTechniquesChapter(
  catalog: TechniquesCatalog = techniquesCatalog,
): string {
  return renderEditorial(techniquesEditorial, (id) =>
    techniqueRow(catalog, id),
  );
}
