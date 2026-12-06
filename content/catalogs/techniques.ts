import {
  ability,
  definition,
  effect,
  fixed,
  type BaseDefinition,
  type RuleAbility,
  type RuleCondition,
  type RuleEffect,
  type Targeting,
  type NumericValue,
} from "../../packages/game/src/shared";
import {
  type TechniqueDefinition,
  type TechniqueAttackPlan,
  type TechniquesCatalog,
} from "../../packages/game/src/catalogs/techniques";
import techniqueAtlases from "../rulebook/technique-icons.json";

// Explicit migration metadata. No Markdown is read at runtime.
const entries = [
  {
    id: "low-blow",
    tier: 1,
    name: "Coup bas",
    usage: "Action",
    fatigue: 1,
    text: "Attaque à mains nues ; 2 réussites : la cible est À terre",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "unarmed",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "shoulder-charge",
    tier: 1,
    name: "Charge",
    usage: "Action",
    fatigue: 1,
    text: "Se déplacer d’au plus la moitié de son Déplacement en ligne droite, puis attaquer au corps à corps",
    section: "corps-a-corps",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "deep-cut",
    tier: 1,
    name: "Entaille profonde",
    usage: "Action",
    fatigue: 1,
    text: "Attaque à la lame ; si elle inflige des dégâts : Saignement 2",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "blades",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "lash-pull",
    tier: 1,
    name: "Traction",
    usage: "Action",
    fatigue: 1,
    text: "Attaque au fouet sans dégâts ; 2 réussites : la cible est tirée de 2 cases vers vous",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "whips",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "grapple",
    tier: 1,
    name: "Saisie",
    usage: "Action",
    fatigue: 1,
    text: "Attaque à mains nues sans dégâts ; 2 réussites : la cible est Entravée",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "unarmed",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "riposte",
    tier: 2,
    name: "Riposte",
    usage: "Réaction",
    fatigue: 2,
    text: "Quand une attaque au corps à corps vous rate : contre-attaque immédiate",
    section: "corps-a-corps",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "precise-strike",
    tier: 2,
    name: "Frappe précise",
    usage: "Action",
    fatigue: 2,
    text: "L’attaque gagne Perforant 2",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "blades",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "feint",
    tier: 2,
    name: "Feinte",
    usage: "Action",
    fatigue: 2,
    text: "La cible perd son esquive contre votre prochaine attaque de ce tour",
    section: "corps-a-corps",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "disarming-strike",
    tier: 2,
    name: "Frappe désarmante",
    usage: "Action",
    fatigue: 2,
    text: "L’attaque au corps à corps gagne Désarmement",
    section: "corps-a-corps",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "sweeping-blow",
    tier: 2,
    name: "Balayage",
    usage: "Action",
    fatigue: 2,
    text: "Un seul jet d’attaque contre 2 ennemis adjacents ; 3 réussites : ils sont aussi À terre",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "impact",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "flurry",
    tier: 2,
    name: "Enchaînement",
    usage: "Action",
    fatigue: 2,
    text: "Deux attaques à mains nues contre la même cible",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "unarmed",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "blade-dance",
    tier: 3,
    name: "Danse des lames",
    usage: "2 actions",
    fatigue: 3,
    text: "Une attaque contre chaque ennemi adjacent",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "blades",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "crushing-blow",
    tier: 3,
    name: "Coup dévastateur",
    usage: "2 actions",
    fatigue: 3,
    text: "+3 dés d’effets, Perforant 2 ; si l’attaque inflige des dégâts : À terre",
    section: "corps-a-corps",
    requirements: [
      {
        type: "specialization",
        specializationId: "impact",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "point-blank-shot",
    tier: 1,
    name: "Tir à bout portant",
    usage: "Action",
    fatigue: 1,
    text: "Attaque au pistolet contre une cible adjacente : +2 dés",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "pistols",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "pinning-bolt",
    tier: 1,
    name: "Carreau cloueur",
    usage: "Action",
    fatigue: 1,
    text: "Attaque à l’arbalète ; 2 réussites : la cible est aussi Ralentie",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "crossbows",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "controlled-burst",
    tier: 1,
    name: "Rafale contrôlée",
    usage: "Action",
    fatigue: 1,
    text: "Attaque en Rafale : elle ne subit pas le recul et ne compte pas pour celui des rafales suivantes",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "assault-rifles",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "suppressive-fire",
    tier: 2,
    name: "Tir de suppression",
    usage: "2 actions",
    fatigue: 2,
    text: "Zone 3×3 jusqu’à votre prochain tour : tout ennemi qui s’y déplace subit une attaque, une fois par ennemi",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "assault-rifles",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "called-shot",
    tier: 2,
    name: "Tir ciblé",
    usage: "Action",
    fatigue: 2,
    text: "−1 précision ; si l’attaque inflige des dégâts : Ralenti ou Saignement 2, au choix",
    section: "tir",
    requirements: [
      {
        type: "skill",
        skillId: "ranged",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "snap-shot",
    tier: 2,
    name: "Tir réflexe",
    usage: "Réaction",
    fatigue: 2,
    text: "Quand un ennemi entre dans votre ligne de vue ou s’y déplace : attaque à distance avec −2 dés",
    section: "tir",
    requirements: [
      {
        type: "skill",
        skillId: "ranged",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "piercing-shot",
    tier: 2,
    name: "Tir traversant",
    usage: "Action",
    fatigue: 2,
    text: "La cible ne bénéficie pas de son couvert contre cette attaque",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "snipers",
        minimum: 2,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "deadly-shot",
    tier: 3,
    name: "Tir mortel",
    usage: "2 actions",
    fatigue: 3,
    text: "+1 précision, +3 dés d’effets, Perforant 2",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "snipers",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "fan-fire",
    tier: 3,
    name: "Tir en éventail",
    usage: "2 actions",
    fatigue: 3,
    text: "Une attaque au pistolet contre chaque ennemi situé à 3 cases ou moins",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "pistols",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "bullet-storm",
    tier: 3,
    name: "Déluge de plomb",
    usage: "2 actions",
    fatigue: 3,
    text: "Tir automatique sur une zone de 5×5 cases au lieu de 3×3",
    section: "tir",
    requirements: [
      {
        type: "specialization",
        specializationId: "assault-rifles",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "dive",
    tier: 1,
    name: "Plongeon",
    usage: "Réaction",
    fatigue: 1,
    text: "Quand on est visé : se déplacer d’1 case ; si on atteint un couvert, −1 précision à l’attaque",
    section: "ruse-et-reflexes",
    requirements: [
      {
        type: "attribute",
        attributeId: "finesse",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "spot-target",
    tier: 1,
    name: "Repérage",
    usage: "Action",
    fatigue: 1,
    text: "Test de Perception contre une cible en vue ; 2 réussites : la cible est Marquée",
    section: "ruse-et-reflexes",
    requirements: [
      {
        type: "skill",
        skillId: "perception",
        minimum: 1,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "silent-takedown",
    tier: 2,
    name: "Neutralisation silencieuse",
    usage: "Action",
    fatigue: 2,
    text: "Attaque au corps à corps en étant Caché : +1 précision, +2 dégâts",
    section: "ruse-et-reflexes",
    requirements: [
      {
        type: "skill",
        skillId: "stealth",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "danger-sense",
    tier: 2,
    name: "Sens du danger",
    usage: "Réaction",
    fatigue: 2,
    text: "Quand une attaque vous vise : +1 esquive contre cette attaque",
    section: "ruse-et-reflexes",
    requirements: [
      {
        type: "skill",
        skillId: "perception",
        minimum: 3,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "vanish",
    tier: 3,
    name: "Disparition",
    usage: "Réaction",
    fatigue: 3,
    text: "Après avoir attaqué ou subi une attaque : se déplacer de 2 cases et devenir Caché, même à découvert",
    section: "ruse-et-reflexes",
    requirements: [
      {
        type: "skill",
        skillId: "stealth",
        minimum: 4,
      },
    ],
    requirementAlternatives: [],
  },
  {
    id: "off-hand-strike",
    tier: 1,
    name: "Seconde main",
    usage: "Déclenchée",
    fatigue: 1,
    text: "Quand votre 2e attaque du tour est portée avec l’autre arme que la 1re : +2 dés d’effets pour cette attaque",
    section: "deux-armes",
    requirements: [
      {
        type: "condition",
        conditionId: "active-style-dual-wield",
      },
    ],
    requirementAlternatives: [
      [
        {
          type: "skill",
          skillId: "melee",
          minimum: 1,
        },
      ],
      [
        {
          type: "skill",
          skillId: "ranged",
          minimum: 1,
        },
      ],
    ],
    style: "dual-wield",
  },
  {
    id: "opening-strike",
    tier: 1,
    name: "Ouverture",
    usage: "Action",
    fatigue: 1,
    text: "Attaque au corps à corps ; si elle inflige des dégâts, votre prochaine attaque de ce tour avec l’autre arme gagne +2 dés",
    section: "deux-armes",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-dual-wield",
      },
    ],
    requirementAlternatives: [],
    style: "dual-wield",
  },
  {
    id: "crossfire",
    tier: 1,
    name: "Tir croisé",
    usage: "Action",
    fatigue: 1,
    text: "Attaque au pistolet ; si vous avez déjà attaqué cette cible ce tour avec l’autre arme : +1 précision",
    section: "deux-armes",
    requirements: [
      {
        type: "specialization",
        specializationId: "pistols",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-dual-wield",
      },
    ],
    requirementAlternatives: [],
    style: "dual-wield",
  },
  {
    id: "twin-strike",
    tier: 2,
    name: "Double frappe",
    usage: "Action",
    fatigue: 2,
    text: "Une fois par tour : une attaque au corps à corps avec chaque arme, chacune avec −2 dés",
    section: "deux-armes",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 2,
      },
      {
        type: "condition",
        conditionId: "active-style-dual-wield",
      },
    ],
    requirementAlternatives: [],
    style: "dual-wield",
  },
  {
    id: "twin-barrage",
    tier: 2,
    name: "Feu jumelé",
    usage: "2 actions",
    fatigue: 2,
    text: "Un seul jet d’attaque au pistolet avec +2 dés ; lancez les dés d’effets des deux armes et utilisez les effets de l’une ou de l’autre",
    section: "deux-armes",
    requirements: [
      {
        type: "specialization",
        specializationId: "pistols",
        minimum: 2,
      },
      {
        type: "condition",
        conditionId: "active-style-dual-wield",
      },
    ],
    requirementAlternatives: [],
    style: "dual-wield",
  },
  {
    id: "relentless-assault",
    tier: 3,
    name: "Déchaînement",
    usage: "2 actions",
    fatigue: 3,
    text: "Trois attaques en alternant vos deux armes ; la 3e subit −2 dés",
    section: "deux-armes",
    requirements: [
      {
        type: "condition",
        conditionId: "active-style-dual-wield",
      },
    ],
    requirementAlternatives: [
      [
        {
          type: "skill",
          skillId: "melee",
          minimum: 3,
        },
      ],
      [
        {
          type: "specialization",
          specializationId: "pistols",
          minimum: 3,
        },
      ],
    ],
    style: "dual-wield",
  },
  {
    id: "duelist-stance",
    tier: 1,
    name: "Garde de duelliste",
    usage: "Déclenchée",
    fatigue: 1,
    text: "Une attaque au corps à corps contre une cible adjacente à aucun de vos alliés gagne +2 dés",
    section: "arme-seule",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-single-weapon",
      },
    ],
    requirementAlternatives: [],
    style: "single-weapon",
  },
  {
    id: "free-hand-shove",
    tier: 1,
    name: "Bourrade",
    usage: "Action",
    fatigue: 1,
    text: "Avec une arme à une main : attaque à mains nues sans dégâts, de la main libre ; 2 réussites : la cible est repoussée de 2 cases",
    section: "arme-seule",
    requirements: [
      {
        type: "specialization",
        specializationId: "unarmed",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-single-weapon",
      },
    ],
    requirementAlternatives: [],
    style: "single-weapon",
  },
  {
    id: "heavy-swing",
    tier: 1,
    name: "Frappe appuyée",
    usage: "Action",
    fatigue: 1,
    text: "Attaque au corps à corps avec une arme à Deux mains, ou une arme à une main tenue à deux mains ; si elle inflige des dégâts : +1 dégât",
    section: "arme-seule",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-single-weapon",
      },
    ],
    requirementAlternatives: [],
    style: "single-weapon",
  },
  {
    id: "lunge",
    tier: 2,
    name: "Fente",
    usage: "Action",
    fatigue: 2,
    text: "L’attaque au corps à corps gagne Allonge ; si elle inflige des dégâts, vous pouvez reculer d’1 case sans provoquer d’attaque d’opportunité",
    section: "arme-seule",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 2,
      },
      {
        type: "condition",
        conditionId: "active-style-single-weapon",
      },
    ],
    requirementAlternatives: [],
    style: "single-weapon",
  },
  {
    id: "braced-shot",
    tier: 2,
    name: "Tir posé",
    usage: "Action",
    fatigue: 2,
    text: "Attaque à distance avec une arme à Deux mains, si vous ne vous êtes pas déplacé ce tour : +1 précision",
    section: "arme-seule",
    requirements: [
      {
        type: "skill",
        skillId: "ranged",
        minimum: 2,
      },
      {
        type: "condition",
        conditionId: "active-style-single-weapon",
      },
    ],
    requirementAlternatives: [],
    style: "single-weapon",
  },
  {
    id: "weapon-mastery",
    tier: 3,
    name: "Maîtrise d’arme",
    usage: "Déclenchée",
    fatigue: 3,
    text: "Une attaque gagne +1 précision, +2 dés d’effets et Perforant 1",
    section: "arme-seule",
    requirements: [
      {
        type: "condition",
        conditionId: "active-style-single-weapon",
      },
    ],
    requirementAlternatives: [
      [
        {
          type: "skill",
          skillId: "melee",
          minimum: 4,
        },
      ],
      [
        {
          type: "skill",
          skillId: "ranged",
          minimum: 4,
        },
      ],
    ],
    style: "single-weapon",
  },
  {
    id: "shield-bash",
    tier: 1,
    name: "Coup de bouclier",
    usage: "Action",
    fatigue: 1,
    text: "Attaque au corps à corps avec le bouclier, sans dés d’effets ; 2 réussites : la cible est aussi repoussée d’1 case",
    section: "bouclier",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-shield",
      },
    ],
    requirementAlternatives: [],
    style: "shield",
  },
  {
    id: "high-guard",
    tier: 1,
    name: "Garde haute",
    usage: "Déclenchée",
    fatigue: 1,
    text: "Quand une attaque que vous parez inflige quand même des dégâts, réduisez-les de 2",
    section: "bouclier",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-shield",
      },
    ],
    requirementAlternatives: [],
    style: "shield",
  },
  {
    id: "interpose",
    tier: 1,
    name: "Interposition",
    usage: "Réaction",
    fatigue: 1,
    text: "Quand un allié adjacent est visé par une attaque que votre bouclier peut parer : Parade à sa place, avec les mêmes limites de cumul",
    section: "bouclier",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 1,
      },
      {
        type: "condition",
        conditionId: "active-style-shield",
      },
    ],
    requirementAlternatives: [],
    style: "shield",
  },
  {
    id: "shielded-advance",
    tier: 2,
    name: "Avancée à couvert",
    usage: "Action",
    fatigue: 2,
    text: "Se déplacer ; jusqu’au début de votre prochain tour, votre bouclier compte comme un couvert contre les attaques à distance",
    section: "bouclier",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 2,
      },
      {
        type: "condition",
        conditionId: "active-style-shield",
      },
    ],
    requirementAlternatives: [],
    style: "shield",
  },
  {
    id: "double-parry",
    tier: 2,
    name: "Double parade",
    usage: "Réaction",
    fatigue: 2,
    text: "Quand vous êtes visé alors que votre point de réaction est déjà dépensé : Parade sans point de réaction, une fois par tour",
    section: "bouclier",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 2,
      },
      {
        type: "condition",
        conditionId: "active-style-shield",
      },
    ],
    requirementAlternatives: [],
    style: "shield",
  },
  {
    id: "shield-charge",
    tier: 3,
    name: "Charge au bouclier",
    usage: "2 actions",
    fatigue: 3,
    text: "Se déplacer en ligne droite d’au plus son Déplacement, puis attaquer au corps à corps avec +1 précision ; si l’attaque inflige des dégâts : la cible est repoussée de 2 cases et À terre",
    section: "bouclier",
    requirements: [
      {
        type: "skill",
        skillId: "melee",
        minimum: 3,
      },
      {
        type: "condition",
        conditionId: "active-style-shield",
      },
    ],
    requirementAlternatives: [],
    style: "shield",
  },
  // Techniques passives : toujours actives, sans action ni fatigue.
  passive(
    "martial-arts",
    1,
    "Arts martiaux",
    "corps-a-corps",
    "Vous êtes expert en arts martiaux : vos attaques à mains nues ignorent le malus de −1 dégât",
    [spec("unarmed", 2)],
  ),
  passive(
    "opportunist",
    1,
    "Opportuniste",
    "corps-a-corps",
    "Vos attaques d’opportunité gagnent +2 dés",
    [skill("melee", 2)],
  ),
  passive(
    "keen-edge",
    2,
    "Fil du rasoir",
    "corps-a-corps",
    "Attaque à la lame, 4 réussites : la cible subit aussi Saignement 1",
    [spec("blades", 3)],
  ),
  passive(
    "staggering-blows",
    2,
    "Coups ébranlants",
    "corps-a-corps",
    "Attaque avec une arme contondante, 4 réussites : la cible est aussi repoussée d’1 case",
    [spec("impact", 3)],
  ),
  passive(
    "constant-guard",
    3,
    "Garde constante",
    "corps-a-corps",
    "Une fois par tour, une attaque d’opportunité ne coûte pas votre point de réaction",
    [skill("melee", 4)],
  ),
  passive(
    "steady-aim",
    1,
    "Visée stable",
    "tir",
    "Une attaque à distance qui bénéficie de l’action Viser gagne aussi +2 dés",
    [skill("ranged", 2)],
  ),
  passive(
    "patient-hunter",
    2,
    "Chasseur patient",
    "tir",
    "Une attaque au fusil de précision qui bénéficie de l’action Viser gagne aussi Perforant 1",
    [spec("snipers", 3)],
  ),
  passive(
    "in-the-crosshairs",
    3,
    "Dans le viseur",
    "tir",
    "Vos attaques à distance contre une cible Marquée gagnent +2 dés d’effets",
    [skill("ranged", 4)],
  ),
  passive(
    "keen-senses",
    1,
    "Sens aiguisés",
    "ruse-et-reflexes",
    "+2 dés aux tests de Perception pour cibler un personnage Caché",
    [skill("perception", 2)],
  ),
  passive(
    "ambusher",
    2,
    "Embuscade",
    "ruse-et-reflexes",
    "Une attaque portée en étant Caché gagne +2 dés",
    [skill("stealth", 3)],
  ),
  passive(
    "kip-up",
    2,
    "Rétablissement",
    "ruse-et-reflexes",
    "Une fois par tour, se relever ne coûte aucune action",
    [attr("finesse", 4)],
  ),
  passive(
    "climber",
    1,
    "Grimpeur",
    "endurance-et-volonte",
    "Monter ou descendre ne coûte qu’1 point de déplacement par case de hauteur ; +2 dés aux tests pour grimper",
    [skill("athletics", 2)],
  ),
  passive("sturdy", 1, "Robuste", "endurance-et-volonte", "+2 PV maximum", [
    attr("grit", 3),
  ]),
  {
    ...passive(
      "deep-breath",
      2,
      "Souffle long",
      "endurance-et-volonte",
      "L’action Souffler rend 1 point de fatigue de plus",
      [],
    ),
    requirementAlternatives: [[attr("grit", 4)], [attr("will", 4)]],
  },
  passive(
    "hard-boiled",
    2,
    "Dur à cuire",
    "endurance-et-volonte",
    "Une blessure légère ne vous inflige aucun malus",
    [attr("grit", 4)],
  ),
  passive(
    "iron-will",
    2,
    "Volonté de fer",
    "endurance-et-volonte",
    "Les sorts d’Illusion qui vous visent perdent 1 dé de plus ; vous ne pouvez pas être Effrayé",
    [attr("will", 4)],
  ),
  passive(
    "unbreakable",
    3,
    "Increvable",
    "endurance-et-volonte",
    "Une blessure grave ne vous inflige que −1 dé, sans malus d’esquive ni de déplacement",
    [attr("grit", 5)],
  ),
  {
    ...passive(
      "ambidexterity",
      2,
      "Ambidextrie",
      "deux-armes",
      "Votre 2e attaque du tour gagne +1 dé si elle est portée avec l’autre arme que la 1re",
      [{ type: "condition", conditionId: "active-style-dual-wield" }],
    ),
    requirementAlternatives: [[skill("melee", 3)], [skill("ranged", 3)]],
    style: "dual-wield",
  },
  {
    ...passive(
      "footwork",
      2,
      "Jeu de jambes",
      "arme-seule",
      "Un ennemi que vous avez attaqué au corps à corps ce tour ne peut pas vous porter d’attaque d’opportunité",
      [
        skill("melee", 3),
        { type: "condition", conditionId: "active-style-single-weapon" },
      ],
    ),
    style: "single-weapon",
  },
  {
    ...passive(
      "sustained-guard",
      2,
      "Garde tenace",
      "bouclier",
      "Votre Parade s’applique à toutes les attaques du même attaquant jusqu’à la fin de son tour",
      [
        skill("melee", 3),
        { type: "condition", conditionId: "active-style-shield" },
      ],
    ),
    style: "shield",
  },
  // Techniques magiques, présentées dans le chapitre Magie.
  magical({
    id: "extended-reach",
    tier: 1,
    name: "Portée étendue",
    usage: "Déclenchée",
    fatigue: 1,
    text: "Un sort dont la portée se compte en cases gagne +4 cases de portée",
    section: "sorcellerie-et-invocation",
    requirements: [skill("sorcery", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "soothing-touch",
    tier: 1,
    name: "Toucher apaisant",
    usage: "Déclenchée",
    fatigue: 1,
    text: "Un sort qui rend des PV en rend 2 de plus à chaque cible, une seule fois",
    section: "sorcellerie-et-invocation",
    requirements: [spec("restoration", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "lingering-spell",
    tier: 1,
    name: "Sort persistant",
    usage: "Déclenchée",
    fatigue: 1,
    text: "Un sort dont la durée se compte en tours dure 1 tour de plus",
    section: "sorcellerie-et-invocation",
    requirements: [skill("sorcery", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "shaped-spell",
    tier: 2,
    name: "Sort façonné",
    usage: "Déclenchée",
    fatigue: 2,
    text: "Un sort de zone ne touche ni vous ni vos alliés",
    section: "sorcellerie-et-invocation",
    requirements: [spec("destruction", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "mind-grip",
    tier: 2,
    name: "Emprise",
    usage: "Déclenchée",
    fatigue: 2,
    text: "Les cibles d’un sort d’Illusion ne retirent aucun dé grâce à leur Will",
    section: "sorcellerie-et-invocation",
    requirements: [spec("illusion", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "vital-link",
    tier: 2,
    name: "Lien vital",
    usage: "Déclenchée",
    fatigue: 2,
    text: "Une invocation apparaît avec 4 PV de plus",
    section: "sorcellerie-et-invocation",
    requirements: [skill("summoning", 3)],
    requirementAlternatives: [],
  }),
  magical(
    passive(
      "mastered-flow",
      3,
      "Flux maîtrisé",
      "sorcellerie-et-invocation",
      "Dans le tour où vous lancez un sort puissant, vous pouvez encore lancer un sort de tier 1",
      [skill("sorcery", 4)],
    ),
  ),
  magical(
    passive(
      "living-weapon",
      1,
      "Arme vivante",
      "techniques-d-adepte",
      "Vos attaques à mains nues ignorent le malus de −1 dégât et peuvent lancer autant de dés de pouvoir que votre Magic utilisable − 1 ; ⚡ +1 dégât",
      [spec("unarmed", 2)],
    ),
  ),
  magical(
    passive(
      "quick-blood",
      1,
      "Sang vif",
      "techniques-d-adepte",
      "+1 à l’Initiative",
      [attr("finesse", 3)],
    ),
  ),
  magical({
    id: "snake-molt",
    tier: 1,
    name: "Mue du serpent",
    usage: "Action",
    fatigue: 1,
    text: "Votre corps glisse hors de ses liens. Retirez votre état Entravé sans test.",
    section: "techniques-d-adepte",
    requirements: [attr("finesse", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "deflecting-palm",
    tier: 1,
    name: "Paume déviante",
    usage: "Réaction",
    fatigue: 1,
    text: "Quand une attaque au corps à corps vous vise : Parade sans bouclier",
    section: "techniques-d-adepte",
    requirements: [spec("unarmed", 1)],
    requirementAlternatives: [],
  }),
  magical(
    passive(
      "awakened-weapon",
      2,
      "Arme éveillée",
      "techniques-d-adepte",
      "Vos attaques avec une arme de corps à corps peuvent lancer 1 dé de pouvoir en plus de leurs dés d’effets",
      [skill("melee", 3)],
    ),
  ),
  magical(
    passive(
      "breaking-fists",
      2,
      "Poings briseurs",
      "techniques-d-adepte",
      "Vos attaques à mains nues gagnent Perforant 1 et l’effet ⚡⚡ Sonné",
      [spec("unarmed", 3)],
    ),
  ),
  magical(
    passive(
      "rooted-stance",
      2,
      "Posture enracinée",
      "techniques-d-adepte",
      "Une fois par tour, annulez un effet qui devrait vous mettre À terre ou vous repousser",
      [attr("grit", 3)],
    ),
  ),
  magical(
    passive(
      "fluid-stride",
      2,
      "Foulée fluide",
      "techniques-d-adepte",
      "Déplacement +1",
      [skill("athletics", 2)],
    ),
  ),
  magical({
    id: "surging-strike",
    tier: 2,
    name: "Frappe chargée",
    usage: "Déclenchée",
    fatigue: 2,
    text: "Une attaque au corps à corps lance 3 dés de pouvoir de plus",
    section: "techniques-d-adepte",
    requirements: [skill("melee", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "afterimage-step",
    tier: 2,
    name: "Pas rémanent",
    usage: "Action",
    fatigue: 2,
    text: "Vous laissez une silhouette à votre place le temps d’un pas. Déplacez-vous jusqu’à votre Déplacement sans provoquer d’attaque d’opportunité.",
    section: "techniques-d-adepte",
    requirements: [skill("athletics", 2)],
    requirementAlternatives: [],
  }),
  magical({
    id: "iron-breath",
    tier: 2,
    name: "Souffle de fer",
    usage: "Réaction",
    fatigue: 2,
    text: "Quand une attaque vous inflige des dégâts : réduisez-les de 3",
    section: "techniques-d-adepte",
    requirements: [attr("grit", 3)],
    requirementAlternatives: [],
  }),
  magical(
    passive(
      "storm-reflexes",
      3,
      "Réflexes d’orage",
      "techniques-d-adepte",
      "Vous disposez de 2 points de réaction par tour",
      [attr("finesse", 4)],
    ),
  ),
  magical({
    id: "thunder-heel",
    tier: 3,
    name: "Talon du tonnerre",
    usage: "Action",
    fatigue: 3,
    text: "Frappez le sol du talon. Chaque ennemi adjacent est repoussé de 2 cases et tombe À terre.",
    section: "techniques-d-adepte",
    requirements: [attr("muscle", 4)],
    requirementAlternatives: [],
  }),
  magical({
    id: "soul-strike",
    tier: 3,
    name: "Frappe d’âme",
    usage: "2 actions",
    fatigue: 3,
    text: "Attaque au corps à corps qui ignore l’armure ; +3 dés de pouvoir ; si elle inflige des dégâts : Sonné",
    section: "techniques-d-adepte",
    requirements: [skill("melee", 4)],
    requirementAlternatives: [],
  }),
] satisfies readonly TechniqueEntry[];

type Requirement = BaseDefinition["requirements"][number];
type TechniqueEntry = {
  id: string;
  tier: number;
  name: string;
  usage: "Action" | "2 actions" | "Réaction" | "Déclenchée" | "Passive";
  /** Ignorée pour une technique passive. */
  fatigue: number;
  text: string;
  section: string;
  /** Chapitre du livre qui présente la carte ; « techniques » par défaut. */
  chapter?: "magie";
  requirements: BaseDefinition["requirements"];
  requirementAlternatives: TechniqueDefinition["requirementAlternatives"];
  style?: string;
};
function attr(attributeId: string, minimum: number): Requirement {
  return { type: "attribute", attributeId, minimum };
}
function skill(skillId: string, minimum: number): Requirement {
  return { type: "skill", skillId, minimum };
}
function spec(specializationId: string, minimum: number): Requirement {
  return { type: "specialization", specializationId, minimum };
}
function passive(
  id: string,
  tier: number,
  name: string,
  section: string,
  text: string,
  requirements: Requirement[],
): TechniqueEntry {
  return {
    id,
    tier,
    name,
    usage: "Passive",
    fatigue: 0,
    text,
    section,
    requirements,
    requirementAlternatives: [],
  };
}
/** Même seuil de Magic que les sorts : 2 au tier 1, 3 aux tiers 2 et 3. */
function magical(entry: TechniqueEntry): TechniqueEntry {
  return {
    ...entry,
    chapter: "magie",
    requirements: [
      attr("magic", entry.tier === 1 ? 2 : 3),
      ...entry.requirements,
    ],
  };
}

type Mechanics = {
  attacks?: TechniqueAttackPlan[];
  effects?: RuleEffect[];
  activation?: RuleAbility["activation"];
  conditions?: RuleCondition[];
  targeting?: Targeting;
  limits?: RuleAbility["limits"];
  state?: BaseDefinition["state"];
  unresolved?: string[];
  /** Double parade explicitly works after the reaction point has been spent. */
  spendsReaction?: boolean;
  /** Capacités ajoutées à « use-technique » : options d’éclairs, contrecoup. */
  abilities?: RuleAbility[];
};
const eventTarget: Targeting = { type: "event-target" };
const eventSource: Targeting = { type: "event-source" };
const self: Targeting = { type: "self" };
const fact = (
  factId: string,
  subject = "self",
  expected = true,
): RuleCondition => ({ type: "fact", factId, subject, expected });
const context = (key: string): NumericValue => ({
  type: "reference",
  source: { type: "context", key },
});
const successes = (minimum: number): RuleCondition => ({
  type: "comparison",
  left: context("attack-successes"),
  operator: ">=",
  right: fixed(minimum),
});
const damaged = fact("attack-dealt-damage", "source");
const attackDuration = { type: "attack" } as const;
const endOfTurn = {
  type: "until",
  eventId: "turn-start",
  subject: "self",
} as const;
const selection = (
  range: "contact" | number = "contact",
  count = 1,
): Targeting => ({
  type: "selected",
  relation: "any",
  count,
  range:
    typeof range === "number"
      ? { type: "cells", distance: fixed(range) }
      : { type: "contact" },
  allowSelf: false,
});
const inheritedTarget: Targeting = {
  type: "unspecified",
  reason: "Cible dans la portée et selon le profil de l’arme utilisée",
};
const enemiesAdjacent: Targeting = {
  type: "area",
  shape: { type: "adjacent" },
  origin: "self",
  relation: "enemy",
  includesSelf: false,
};
const square = (width: number, relation = "any"): Targeting => ({
  type: "area",
  shape: { type: "square", width, height: width },
  origin: "selected-cell",
  relation,
  includesSelf: relation === "any",
  range: { type: "unspecified", reason: "Portée héritée de l’arme utilisée" },
});
const mod = (
  id: string,
  statId: string,
  value: number,
  conditions: RuleCondition[] = [],
  target: Targeting = self,
): RuleEffect =>
  effect(
    id,
    {
      type: "modifier",
      statId,
      amount: fixed(value),
      mode: "add",
      scope:
        statId === "dodge"
          ? "entity"
          : target.type === "event-source"
            ? "incoming-attack"
            : "outgoing-attack",
    },
    { target, duration: attackDuration, conditions },
  );
const rule = (
  id: string,
  ruleId: string,
  enabled: boolean,
  conditions: RuleCondition[] = [],
  target: Targeting = self,
): RuleEffect =>
  effect(
    id,
    { type: "modify-rule", ruleId, enabled },
    { target, duration: attackDuration, conditions },
  );
const keyword = (id: string, keywordId: string, amount?: number): RuleEffect =>
  effect(
    id,
    {
      type: "keyword",
      keywordId,
      ...(amount === undefined ? {} : { amount: fixed(amount) }),
    },
    { duration: attackDuration },
  );
const status = (
  id: string,
  statusId: string,
  conditions: RuleCondition[],
  levels?: number,
): RuleEffect =>
  effect(
    id,
    {
      type: "apply-status",
      statusId,
      ...(levels === undefined ? {} : { levels: fixed(levels) }),
      ...(statusId === "restrained"
        ? { strength: context("attack-successes") }
        : {}),
    },
    { target: eventTarget, duration: { type: "status-default" }, conditions },
  );
const move = (
  id: string,
  distance: NumericValue,
  options: {
    target?: Targeting;
    direction?: string;
    conditions?: RuleCondition[];
    optional?: boolean;
    safe?: boolean;
  } = {},
): RuleEffect =>
  effect(
    id,
    {
      type: "movement",
      kind: options.optional ? "optional" : "up-to",
      distance,
      direction: options.direction ?? "chosen",
      ...(options.safe === undefined
        ? {}
        : { preventsOpportunityAttacks: options.safe }),
    },
    { target: options.target ?? self, conditions: options.conditions ?? [] },
  );
const fractionMovement: NumericValue = {
  type: "formula",
  base: 0,
  terms: [
    {
      source: { type: "stat", statId: "movement", subject: "self" },
      coefficient: 1,
    },
  ],
  divisor: 2,
  rounding: "floor",
};
const fullMovement: NumericValue = {
  type: "reference",
  source: { type: "stat", statId: "movement", subject: "self" },
};

/** Complete bare-hands fallback only; equipped Unarmed weapons keep their profile. */
const bareHands: NonNullable<TechniqueAttackPlan["fallbackProfile"]> = {
  id: "bare-hands",
  name: "Attaque à mains nues",
  pool: {
    type: "calculated",
    attributeIds: ["muscle", "finesse"],
    attributeCombination: "maximum",
    skillId: "melee",
    specializationId: "unarmed",
  },
  range: { type: "contact" },
  targeting: selection(),
  dice: { type: "none" },
  damage: { type: "successes", resourceId: "health", bonus: fixed(-1) },
  piercing: 0,
  precision: 0,
  keywords: [],
  costs: [],
  abilities: [
    ability("martial-arts-expert", {
      activation: { type: "passive" },
      targeting: self,
      effects: [
        mod("ignore-unarmed-penalty", "damage", 1, [
          fact("martial-arts-expert"),
        ]),
      ],
    }),
  ],
  rulesText:
    "Attaque à mains nues (sans arme Unarmed) : corps à corps, contact, aucun dé d’effet et −1 dégât. Un expert en arts martiaux ignore ce malus.",
};
const attack = (
  id: string,
  skillId: "melee" | "ranged" | undefined,
  options: Partial<Omit<TechniqueAttackPlan, "id" | "skillId">> = {},
): TechniqueAttackPlan => ({
  id,
  base: "active-weapon",
  ...(skillId ? { skillId } : {}),
  weaponSelection: "active",
  count: fixed(1),
  targeting: inheritedTarget,
  rollMode: "separate-per-target",
  damageMode: "inherited",
  effectDiceMode: "inherited",
  lightningAbilitiesMode: "inherited",
  requiredConditions: [],
  effects: [],
  oncePerTargetPerActivation: false,
  ...options,
});
const unarmedAttack = (
  id: string,
  options: Partial<Omit<TechniqueAttackPlan, "id" | "skillId">> = {},
): TechniqueAttackPlan =>
  attack(id, "melee", {
    base: "unarmed-weapon-or-bare-hands",
    specializationId: "unarmed",
    weaponSelection: "unarmed",
    fallbackProfile: bareHands,
    ...options,
  });
const grant = (
  id: string,
  actionIds: string[],
  options: Partial<Omit<RuleEffect, "id" | "operation">> = {},
): RuleEffect =>
  effect(
    id,
    {
      type: "grant-action",
      actionIds,
      immediate: true,
      spendsTargetActions: false,
    },
    options,
  );
const trigger = (eventId: string): RuleAbility["activation"] => ({
  type: "triggered",
  eventId,
  choice: "optional",
});
const reaction = (eventId: string): RuleAbility["activation"] => ({
  type: "reaction",
  eventId,
});

const permanent = { type: "permanent" } as const;
const oncePerTurn = (id: string): RuleAbility["limits"] => [
  { id: `${id}-per-turn`, uses: 1, resetsOn: "turn-start" },
];
/** Effet permanent d’une technique passive, filtré par ses conditions. */
const always = (
  id: string,
  operation: RuleEffect["operation"],
  conditions: RuleCondition[] = [],
  options: Partial<Omit<RuleEffect, "id" | "operation" | "conditions">> = {},
): RuleEffect =>
  effect(id, operation, { duration: permanent, conditions, ...options });
const bonus = (
  id: string,
  statId: string,
  value: number | NumericValue,
  conditions: RuleCondition[] = [],
): RuleEffect =>
  always(
    id,
    {
      type: "modifier",
      statId,
      amount: typeof value === "number" ? fixed(value) : value,
      mode: "add",
      scope: [
        "attack-dice",
        "effect-dice",
        "power-dice",
        "damage",
        "piercing",
        "precision",
      ].includes(statId)
        ? "outgoing-attack"
        : "entity",
    },
    conditions,
  );
const setRule = (
  id: string,
  ruleId: string,
  value: boolean | number,
  conditions: RuleCondition[] = [],
): RuleEffect =>
  always(
    id,
    {
      type: "modify-rule",
      ruleId,
      ...(typeof value === "boolean"
        ? { enabled: value }
        : { amount: fixed(value) }),
    },
    conditions,
  );
/** Renfort d’un seul sort : dure jusqu’à sa résolution, effets durables compris. */
const spellBoost = (
  id: string,
  ruleId: string,
  value: boolean | number,
): RuleEffect =>
  effect(
    id,
    {
      type: "modify-rule",
      ruleId,
      ...(typeof value === "boolean"
        ? { enabled: value }
        : { amount: fixed(value) }),
    },
    { duration: { type: "until", eventId: "spell-resolved", subject: "self" } },
  );
const hasStatus = (statusId: string, subject: string): RuleCondition => ({
  type: "status",
  statusId,
  subject,
  present: true,
});
/** Se déclenche après une attaque résolue qui remplit les conditions. */
const afterAttack = (
  id: string,
  operation: RuleEffect["operation"],
  conditions: RuleCondition[],
): RuleEffect =>
  always(id, operation, [], {
    target: eventTarget,
    duration:
      operation.type === "apply-status"
        ? { type: "status-default" }
        : { type: "immediate" },
    trigger: { eventId: "attack-resolved", subject: "self", conditions },
  });
/** Option payée en éclairs, ajoutée au profil d’une attaque existante. */
const lightningOption = (
  id: string,
  cost: number,
  rulesText: string,
  operation: RuleEffect["operation"],
  conditions: RuleCondition[],
): RuleAbility =>
  ability(id, {
    rulesText,
    activation: { type: "free" },
    costs: [{ type: "lightning", amount: cost }],
    targeting: eventTarget,
    activationConditions: [fact("attack-hit", "target"), ...conditions],
    effects: [
      effect(`${id}-effect`, operation, {
        target: eventTarget,
        duration:
          operation.type === "apply-status"
            ? { type: "status-default" }
            : attackDuration,
      }),
    ],
  });
/** Même contrecoup que les sorts : la règle des dés de pouvoir ne change pas. */
const powerBacklash = ability("power-backlash", {
  rulesText:
    "Chaque 1 sur un dé de pouvoir coûte 1 fatigue supplémentaire au personnage.",
  activation: {
    type: "triggered",
    eventId: "power-die-one",
    choice: "automatic",
  },
  targeting: self,
  effects: [
    effect("power-die-fatigue", {
      type: "inflict-fatigue",
      amount: fixed(1),
      overflowToHealth: true,
    }),
  ],
});
const bareHandsAttack = fact("attack-is-bare-hands");
const aimed = fact("attack-benefits-from-aim");
const ranged = fact("attack-is-ranged");
const otherWeaponSecondAttack = [
  fact("second-attack-of-turn"),
  fact("weapon-differs-from-first-attack"),
];

const mechanics: Record<string, Mechanics> = {
  "low-blow": {
    attacks: [
      unarmedAttack("low-blow-attack", {
        effects: [status("knock-down", "prone", [successes(2)])],
      }),
    ],
  },
  "shoulder-charge": {
    effects: [
      move("straight-charge", fractionMovement, { direction: "straight-line" }),
    ],
    attacks: [attack("charge-attack", "melee")],
  },
  "deep-cut": {
    attacks: [
      attack("deep-cut-attack", "melee", {
        specializationId: "blades",
        effects: [status("deep-bleeding", "bleeding", [damaged], 2)],
      }),
    ],
  },
  "lash-pull": {
    attacks: [
      attack("pull-attack", "melee", {
        specializationId: "whips",
        damageMode: "none",
        effects: [
          move("pull-target", fixed(2), {
            target: eventTarget,
            direction: "toward-source",
            conditions: [successes(2)],
          }),
        ],
      }),
    ],
  },
  grapple: {
    attacks: [
      unarmedAttack("grapple-attack", {
        damageMode: "none",
        effects: [status("restrain-target", "restrained", [successes(2)])],
      }),
    ],
  },
  riposte: {
    activation: reaction("melee-attack-missed-self"),
    attacks: [attack("riposte-attack", "melee", { targeting: eventSource })],
  },
  "precise-strike": {
    attacks: [
      attack("precise-strike-attack", "melee", {
        effects: [keyword("piercing-strike", "piercing", 2)],
      }),
    ],
  },
  feint: {
    targeting: {
      type: "selected",
      relation: "any",
      count: 1,
      range: { type: "unspecified", reason: "Portée de Feinte non précisée" },
      allowSelf: false,
    },
    effects: [
      effect("bind-feinted-target", {
        type: "bind-instance",
        bindingId: "feinted-target",
        selection: "ability-target",
      }),
      effect(
        "ignore-next-dodge",
        { type: "modify-rule", ruleId: "target-dodge-applies", enabled: false },
        {
          target: { type: "bound-instance", bindingId: "feinted-target" },
          duration: {
            type: "until",
            eventId: "next-attack-resolved",
            subject: "self",
          },
          conditions: [fact("attack-target-is-bound-feinted-target")],
          endsOn: [{ eventId: "turn-start", subject: "self" }],
        },
      ),
    ],
    state: [
      {
        type: "instance-binding",
        id: "feinted-target",
        purpose: "Cible de la Feinte pour la prochaine attaque de ce tour",
      },
    ],
    unresolved: [
      "La portée de Feinte n’est pas donnée explicitement ; le classement Corps à corps suggère le contact sans le confirmer.",
    ],
  },
  "disarming-strike": {
    attacks: [
      attack("disarming-attack", "melee", {
        effects: [keyword("disarm-strike", "disarm")],
      }),
    ],
  },
  "sweeping-blow": {
    attacks: [
      attack("sweeping-attack", "melee", {
        specializationId: "impact",
        targeting: {
          ...(selection("contact", 2) as Extract<
            Targeting,
            { type: "selected" }
          >),
          relation: "enemy",
        },
        rollMode: "single-shared-attack-roll",
        requiredConditions: [fact("targets-adjacent-to-attacker")],
        effects: [status("sweep-knock-down", "prone", [successes(3)])],
      }),
    ],
    unresolved: [
      "« 2 ennemis adjacents » ne précise pas s’ils doivent aussi être adjacents entre eux.",
    ],
  },
  flurry: {
    attacks: [
      unarmedAttack("flurry-attacks", {
        count: fixed(2),
        requiredConditions: [fact("same-target-for-all-attacks")],
      }),
    ],
  },
  "blade-dance": {
    attacks: [
      attack("blade-dance-attacks", "melee", { targeting: enemiesAdjacent }),
    ],
  },
  "crushing-blow": {
    attacks: [
      attack("crushing-attack", "melee", {
        effects: [
          mod("crushing-effect-dice", "effect-dice", 3),
          keyword("crushing-piercing", "piercing", 2),
          status("crushing-knock-down", "prone", [damaged]),
        ],
      }),
    ],
  },
  "point-blank-shot": {
    attacks: [
      attack("point-blank-attack", "ranged", {
        specializationId: "pistols",
        targeting: selection(),
        effects: [mod("point-blank-dice", "attack-dice", 2)],
      }),
    ],
  },
  "pinning-bolt": {
    attacks: [
      attack("pinning-attack", "ranged", {
        specializationId: "crossbows",
        effects: [status("pinning-slow", "slowed", [successes(2)])],
      }),
    ],
  },
  "controlled-burst": {
    attacks: [
      attack("controlled-burst-attack", "ranged", {
        effects: [
          keyword("burst-mode", "burst"),
          rule("ignore-burst-recoil", "burst-recoil-applies", false),
          rule(
            "exclude-burst-from-recoil",
            "counts-toward-burst-recoil",
            false,
          ),
        ],
      }),
    ],
  },
  "suppressive-fire": {
    targeting: square(3, "enemy"),
    effects: [
      grant("suppressive-zone", ["suppression-attack"], {
        target: square(3, "enemy"),
        duration: endOfTurn,
        trigger: {
          eventId: "movement-in-area",
          subject: "event-source",
          conditions: [
            fact("is-enemy", "event-source"),
            fact("not-yet-attacked-by-this-suppression", "event-source"),
          ],
        },
      }),
    ],
    attacks: [
      attack("suppression-attack", "ranged", {
        targeting: eventSource,
        oncePerTargetPerActivation: true,
      }),
    ],
    state: [
      {
        type: "instance-binding",
        id: "suppression-affected-enemies",
        purpose:
          "Ennemis déjà attaqués par cette zone ; une attaque par ennemi et par activation",
      },
    ],
    unresolved: [
      "Le choix du placement de la zone, sa ligne de vue et la possibilité de plusieurs zones simultanées ne sont pas explicités.",
    ],
  },
  "called-shot": {
    attacks: [
      attack("called-shot-attack", "ranged", {
        effects: [
          mod("called-shot-precision", "precision", -1),
          status("chosen-slow", "slowed", [
            damaged,
            fact("called-shot-choice-slowed"),
          ]),
          status(
            "chosen-bleeding",
            "bleeding",
            [damaged, fact("called-shot-choice-bleeding")],
            2,
          ),
        ],
      }),
    ],
  },
  "snap-shot": {
    activation: reaction("enemy-enters-or-moves-in-line-of-sight"),
    attacks: [
      attack("snap-shot-attack", "ranged", {
        targeting: eventSource,
        effects: [mod("snap-shot-penalty", "attack-dice", -2)],
      }),
    ],
  },
  "piercing-shot": {
    attacks: [
      attack("piercing-shot-attack", "ranged", {
        effects: [rule("ignore-cover", "target-cover-applies", false)],
      }),
    ],
  },
  "deadly-shot": {
    attacks: [
      attack("deadly-shot-attack", "ranged", {
        effects: [
          mod("deadly-precision", "precision", 1),
          mod("deadly-effect-dice", "effect-dice", 3),
          keyword("deadly-piercing", "piercing", 2),
        ],
      }),
    ],
  },
  "fan-fire": {
    attacks: [
      attack("fan-fire-attacks", "ranged", {
        specializationId: "pistols",
        targeting: {
          type: "area",
          shape: { type: "radius", cells: 3 },
          origin: "self",
          relation: "enemy",
          includesSelf: false,
        },
      }),
    ],
  },
  "bullet-storm": {
    attacks: [
      attack("bullet-storm-attacks", "ranged", {
        targeting: square(5),
        effectDiceMode: "once-shared-across-area",
        effects: [keyword("automatic-fire-mode", "automatic-fire")],
      }),
    ],
  },
  dive: {
    activation: reaction("attack-targets-self"),
    effects: [
      move("dive-movement", fixed(1)),
      mod(
        "dive-cover-precision",
        "precision",
        -1,
        [fact("dive-reached-cover")],
        eventSource,
      ),
    ],
    unresolved: [
      "Le texte ne dit pas si le −1 précision de Plongeon s’ajoute à celui du couvert lui-même.",
    ],
  },
  "spot-target": {
    targeting: {
      type: "selected",
      relation: "any",
      count: 1,
      range: { type: "unlimited" },
      lineOfSight: true,
      allowSelf: false,
    },
    effects: [
      effect("perception-test", {
        type: "perform-test",
        test: {
          id: "spot-target-test",
          subject: "self",
          attributeIds: ["cool"],
          attributeCombination: "sum",
          skillId: "perception",
          difficulty: fixed(2),
          successThreshold: 4,
        },
      }),
      status("mark-target", "marked", [
        {
          type: "comparison",
          left: context("spot-target-test-successes"),
          operator: ">=",
          right: fixed(2),
        },
      ]),
    ],
  },
  "silent-takedown": {
    conditions: [
      { type: "status", statusId: "hidden", subject: "self", present: true },
    ],
    attacks: [
      attack("silent-takedown-attack", "melee", {
        effects: [
          mod("takedown-precision", "precision", 1),
          mod("takedown-damage", "damage", 2),
        ],
      }),
    ],
  },
  "danger-sense": {
    activation: reaction("attack-targets-self"),
    effects: [mod("danger-dodge", "dodge", 1)],
  },
  vanish: {
    activation: reaction("after-attack-made-or-received"),
    effects: [
      move("vanish-movement", fixed(2)),
      effect(
        "vanish-hidden",
        { type: "apply-status", statusId: "hidden" },
        { duration: { type: "status-default" } },
      ),
      effect("hide-in-open", {
        type: "modify-rule",
        ruleId: "hiding-requires-cover",
        enabled: false,
      }),
    ],
  },
  "off-hand-strike": {
    activation: trigger("attack-declared"),
    conditions: [
      fact("second-attack-of-turn"),
      fact("weapon-differs-from-first-attack"),
    ],
    effects: [mod("off-hand-effect-dice", "effect-dice", 2)],
  },
  "opening-strike": {
    effects: [
      effect("remember-opening-weapon", {
        type: "bind-instance",
        bindingId: "opening-weapon",
        selection: "attack-weapon",
      }),
    ],
    attacks: [
      attack("opening-attack", "melee", {
        effects: [
          effect(
            "opening-bonus",
            {
              type: "modifier",
              statId: "attack-dice",
              amount: fixed(2),
              mode: "add",
              scope: "outgoing-attack",
            },
            {
              duration: {
                type: "until",
                eventId: "next-attack-resolved",
                subject: "self",
              },
              trigger: {
                eventId: "attack-resolved",
                subject: "self",
                conditions: [damaged],
              },
              conditions: [fact("attack-uses-other-weapon-than-opening")],
              endsOn: [{ eventId: "turn-start", subject: "self" }],
            },
          ),
        ],
      }),
    ],
    state: [
      {
        type: "instance-binding",
        id: "opening-weapon",
        purpose:
          "Arme de l’attaque d’Ouverture ; le bonus ne concerne que l’autre arme",
      },
    ],
  },
  crossfire: {
    attacks: [
      attack("crossfire-attack", "ranged", {
        specializationId: "pistols",
        effects: [
          mod("crossfire-precision", "precision", 1, [
            fact("same-target-already-attacked-this-turn-with-other-weapon"),
          ]),
        ],
      }),
    ],
  },
  "twin-strike": {
    attacks: [
      attack("first-weapon-strike", "melee", {
        weaponSelection: "first",
        effects: [mod("first-strike-penalty", "attack-dice", -2)],
      }),
      attack("second-weapon-strike", "melee", {
        weaponSelection: "second",
        effects: [mod("second-strike-penalty", "attack-dice", -2)],
      }),
    ],
    limits: [{ id: "twin-strike-per-turn", uses: 1, resetsOn: "turn-start" }],
  },
  "twin-barrage": {
    attacks: [
      attack("twin-barrage-attack", "ranged", {
        specializationId: "pistols",
        weaponSelection: "both",
        rollMode: "single-shared-attack-roll",
        effectDiceMode: "sum-both-weapons",
        lightningAbilitiesMode: "either-weapon",
        effects: [mod("twin-barrage-dice", "attack-dice", 2)],
      }),
    ],
    unresolved: [
      "Si les deux armes ont des profils incompatibles (portée, mots-clés ou précision), le texte ne précise pas lequel gouverne le jet commun.",
    ],
  },
  "relentless-assault": {
    attacks: [
      attack("relentless-first", undefined, {
        weaponSelection: "chosen-first",
      }),
      attack("relentless-second", undefined, {
        weaponSelection: "other-than-first",
      }),
      attack("relentless-third", undefined, {
        weaponSelection: "same-as-first",
        effects: [mod("third-attack-penalty", "attack-dice", -2)],
      }),
    ],
    unresolved: [
      "Melee 3 ou Pistols 3 est un prérequis alternatif, pas une restriction explicite du type d’attaque : chaque attaque hérite de la compétence de son arme.",
    ],
  },
  "duelist-stance": {
    activation: trigger("melee-attack-declared"),
    conditions: [fact("target-adjacent-to-no-self-allies")],
    effects: [mod("duelist-attack-dice", "attack-dice", 2)],
  },
  "free-hand-shove": {
    conditions: [fact("active-weapon-is-one-handed")],
    attacks: [
      unarmedAttack("free-hand-shove-attack", {
        base: "bare-hands",
        weaponSelection: "free-hand",
        damageMode: "none",
        effectDiceMode: "none",
        lightningAbilitiesMode: "none",
        effects: [
          move("shove-target", fixed(2), {
            target: eventTarget,
            direction: "away-from-source",
            conditions: [successes(2)],
          }),
        ],
      }),
    ],
  },
  "heavy-swing": {
    conditions: [fact("weapon-two-handed-or-one-handed-held-with-two-hands")],
    attacks: [
      attack("heavy-swing-attack", "melee", {
        effects: [mod("heavy-swing-damage", "damage", 1, [damaged])],
      }),
    ],
  },
  lunge: {
    attacks: [
      attack("lunge-attack", "melee", {
        effects: [
          keyword("lunge-reach", "reach"),
          move("lunge-retreat", fixed(1), {
            direction: "away-from-target",
            conditions: [damaged],
            optional: true,
            safe: true,
          }),
        ],
      }),
    ],
  },
  "braced-shot": {
    conditions: [
      fact("has-not-moved-this-turn"),
      fact("active-weapon-is-two-handed"),
    ],
    attacks: [
      attack("braced-shot-attack", "ranged", {
        effects: [mod("braced-precision", "precision", 1)],
      }),
    ],
  },
  "weapon-mastery": {
    activation: trigger("attack-declared"),
    effects: [
      mod("mastery-precision", "precision", 1),
      mod("mastery-effect-dice", "effect-dice", 2),
      keyword("mastery-piercing", "piercing", 1),
    ],
  },
  "shield-bash": {
    attacks: [
      attack("shield-bash-attack", "melee", {
        base: "shield",
        weaponSelection: "shield",
        effectDiceMode: "none",
        lightningAbilitiesMode: "none",
        effects: [
          move("shield-bash-push", fixed(1), {
            target: eventTarget,
            direction: "away-from-source",
            conditions: [successes(2)],
          }),
        ],
      }),
    ],
  },
  "high-guard": {
    activation: trigger("parried-attack-deals-damage"),
    effects: [
      mod("high-guard-damage-reduction", "damage", -2, [], eventSource),
    ],
  },
  interpose: {
    activation: reaction("attack-targets-adjacent-ally"),
    conditions: [fact("shield-can-parry-event-attack")],
    targeting: {
      ...(selection() as Extract<Targeting, { type: "selected" }>),
      relation: "ally",
    },
    effects: [
      mod("interpose-parry-precision", "precision", -1, [], eventSource),
      rule("retain-parry-stacking-limits", "parry-stacking-limits-apply", true),
    ],
  },
  "shielded-advance": {
    effects: [
      move("shielded-movement", fullMovement),
      effect(
        "shield-cover",
        {
          type: "modify-rule",
          ruleId: "shield-counts-as-cover",
          enabled: true,
        },
        {
          duration: endOfTurn,
          conditions: [fact("incoming-attack-is-ranged")],
        },
      ),
    ],
  },
  "double-parry": {
    activation: reaction("attack-targets-self"),
    conditions: [
      fact("reaction-point-already-spent"),
      fact("shield-can-parry-event-attack"),
    ],
    spendsReaction: false,
    limits: [{ id: "double-parry-per-turn", uses: 1, resetsOn: "turn-start" }],
    effects: [
      mod("extra-parry-precision", "precision", -1, [], eventSource),
      rule("retain-parry-stacking-limits", "parry-stacking-limits-apply", true),
    ],
  },
  "shield-charge": {
    effects: [
      move("straight-shield-charge", fullMovement, {
        direction: "straight-line",
      }),
    ],
    attacks: [
      attack("shield-charge-attack", "melee", {
        effects: [
          mod("shield-charge-precision", "precision", 1),
          move("shield-charge-push", fixed(2), {
            target: eventTarget,
            direction: "away-from-source",
            conditions: [damaged],
          }),
          status("shield-charge-knock-down", "prone", [damaged]),
        ],
      }),
    ],
  },
  // Techniques passives.
  "martial-arts": {
    effects: [
      // Fait attendu par le profil « bare-hands » pour lever son malus.
      setRule("martial-arts-expert", "martial-arts-expert", true),
    ],
  },
  opportunist: {
    effects: [
      bonus("opportunity-attack-dice", "attack-dice", 2, [
        fact("attack-is-opportunity-attack"),
      ]),
    ],
  },
  "keen-edge": {
    effects: [
      afterAttack(
        "keen-edge-bleeding",
        { type: "apply-status", statusId: "bleeding", levels: fixed(1) },
        [fact("attack-uses-blade"), successes(4)],
      ),
    ],
  },
  "staggering-blows": {
    effects: [
      afterAttack(
        "staggering-push",
        {
          type: "movement",
          kind: "up-to",
          distance: fixed(1),
          direction: "away-from-source",
        },
        [fact("attack-uses-impact-weapon"), successes(4)],
      ),
    ],
  },
  "constant-guard": {
    limits: oncePerTurn("constant-guard"),
    effects: [
      setRule(
        "free-opportunity-attack",
        "opportunity-attack-spends-reaction",
        false,
      ),
    ],
  },
  "steady-aim": {
    effects: [bonus("aimed-attack-dice", "attack-dice", 2, [aimed, ranged])],
  },
  "patient-hunter": {
    effects: [
      always(
        "aimed-piercing",
        { type: "keyword", keywordId: "piercing", amount: fixed(1) },
        [aimed, fact("attack-uses-sniper-rifle")],
      ),
    ],
  },
  "in-the-crosshairs": {
    effects: [
      bonus("marked-target-effect-dice", "effect-dice", 2, [
        ranged,
        hasStatus("marked", "target"),
      ]),
    ],
  },
  "keen-senses": {
    effects: [
      always(
        "spot-hidden-dice",
        { type: "skill-modifier", skillId: "perception", amount: fixed(2) },
        [fact("test-targets-hidden-character")],
      ),
    ],
  },
  ambusher: {
    effects: [
      bonus("ambush-dice", "attack-dice", 2, [hasStatus("hidden", "self")]),
    ],
  },
  "kip-up": {
    limits: oncePerTurn("kip-up"),
    effects: [setRule("free-stand-up", "stand-up-costs-action", false)],
  },
  climber: {
    effects: [
      setRule("height-cost", "height-movement-cost-per-cell", 1),
      always(
        "climbing-dice",
        { type: "skill-modifier", skillId: "athletics", amount: fixed(2) },
        [fact("test-is-climbing")],
      ),
    ],
  },
  sturdy: { effects: [bonus("sturdy-health", "max-health", 2)] },
  "deep-breath": {
    effects: [setRule("catch-breath-bonus", "catch-breath-fatigue-bonus", 1)],
  },
  "hard-boiled": {
    effects: [
      setRule("ignore-light-wound", "light-wound-penalty-applies", false),
    ],
  },
  "iron-will": {
    effects: [
      setRule("illusion-resistance", "illusion-resistance-bonus-dice", 1),
      always("fearless", { type: "prevent-status", statusId: "frightened" }),
    ],
  },
  unbreakable: {
    effects: [
      setRule("serious-wound-dice", "serious-wound-dice-penalty", -1),
      setRule(
        "serious-wound-dodge",
        "serious-wound-dodge-penalty-applies",
        false,
      ),
      setRule(
        "serious-wound-movement",
        "serious-wound-movement-penalty-applies",
        false,
      ),
    ],
  },
  ambidexterity: {
    effects: [
      bonus("ambidexterity-dice", "attack-dice", 1, otherWeaponSecondAttack),
    ],
  },
  footwork: {
    effects: [
      setRule(
        "no-opportunity-from-attacked-enemy",
        "provokes-opportunity-attacks",
        false,
        [fact("opportunity-attacker-was-attacked-in-melee-by-self-this-turn")],
      ),
    ],
  },
  "sustained-guard": {
    effects: [
      setRule(
        "parry-covers-attacker-turn",
        "parry-applies-to-all-attacks-of-same-attacker-this-turn",
        true,
      ),
    ],
  },
  // Techniques magiques : sorcellerie et invocation.
  // Renforts déclenchés au lancement : ils ne valent que pour ce sort.
  "extended-reach": {
    activation: trigger("spell-cast"),
    conditions: [fact("spell-range-is-in-cells")],
    effects: [spellBoost("spell-range-bonus", "spell-range-bonus-cells", 4)],
  },
  "soothing-touch": {
    activation: trigger("spell-cast"),
    conditions: [fact("spell-restores-health")],
    effects: [
      spellBoost("healing-bonus", "spell-healing-bonus-once-per-target", 2),
    ],
  },
  "shaped-spell": {
    activation: trigger("spell-cast"),
    conditions: [fact("spell-targets-area")],
    effects: [
      spellBoost("spare-self", "area-spell-affects-self", false),
      spellBoost("spare-allies", "area-spell-affects-allies", false),
    ],
  },
  "mind-grip": {
    activation: trigger("spell-cast"),
    conditions: [fact("spell-is-illusion")],
    effects: [
      spellBoost(
        "ignore-mental-resistance",
        "illusion-target-will-resistance-applies",
        false,
      ),
    ],
  },
  "lingering-spell": {
    activation: trigger("spell-cast"),
    conditions: [fact("spell-duration-is-in-turns")],
    effects: [
      spellBoost("spell-duration-bonus", "spell-turn-duration-bonus", 1),
    ],
  },
  "vital-link": {
    activation: trigger("invocation-cast"),
    effects: [spellBoost("summon-health-bonus", "summon-health-bonus", 4)],
  },
  "mastered-flow": {
    effects: [
      setRule("allow-minor-spell", "powerful-spell-allows-tier-1-spell", true),
    ],
  },
  // Techniques d’adepte.
  "living-weapon": {
    effects: [
      setRule("ignore-bare-hands-penalty", "martial-arts-expert", true),
      bonus(
        "living-weapon-power-dice",
        "power-dice",
        {
          type: "formula",
          base: -1,
          terms: [
            {
              // Valeur utilisable : l’attribut déjà plafonné par le Métal.
              source: {
                type: "attribute",
                attributeId: "magic",
                subject: "self",
              },
              coefficient: 1,
            },
          ],
        },
        [bareHandsAttack],
      ),
      setRule("optional-power-dice", "power-dice-count-is-chosen", true),
    ],
    abilities: [
      lightningOption(
        "lightning-damage",
        1,
        "⚡ +1 dégât",
        {
          type: "modifier",
          statId: "damage",
          amount: fixed(1),
          mode: "add",
          scope: "incoming-attack",
        },
        [bareHandsAttack],
      ),
      powerBacklash,
    ],
  },
  "quick-blood": {
    effects: [bonus("quick-blood-initiative", "initiative", 1)],
  },
  "snake-molt": {
    conditions: [hasStatus("restrained", "self")],
    effects: [
      effect("shed-restraint", {
        type: "remove-status",
        statusId: "restrained",
      }),
    ],
  },
  "deflecting-palm": {
    activation: reaction("melee-attack-targets-self"),
    effects: [
      mod("deflect-precision", "precision", -1, [], eventSource),
      rule("retain-parry-stacking-limits", "parry-stacking-limits-apply", true),
    ],
  },
  "awakened-weapon": {
    effects: [
      bonus("awakened-power-die", "power-dice", 1, [
        fact("attack-uses-melee-weapon"),
      ]),
      setRule("optional-power-dice", "power-dice-count-is-chosen", true),
    ],
    abilities: [powerBacklash],
  },
  "breaking-fists": {
    effects: [
      always(
        "breaking-piercing",
        { type: "keyword", keywordId: "piercing", amount: fixed(1) },
        [bareHandsAttack],
      ),
    ],
    abilities: [
      lightningOption(
        "lightning-stun",
        2,
        "⚡⚡ Sonné",
        { type: "apply-status", statusId: "stunned" },
        [bareHandsAttack],
      ),
    ],
  },
  "rooted-stance": {
    limits: oncePerTurn("rooted-stance"),
    effects: [
      always("stay-standing", { type: "prevent-status", statusId: "prone" }),
      setRule("stay-in-place", "forced-movement-applies", false),
    ],
  },
  "fluid-stride": { effects: [bonus("fluid-stride-movement", "movement", 1)] },
  "surging-strike": {
    activation: trigger("melee-attack-declared"),
    effects: [mod("surging-power-dice", "power-dice", 3)],
    abilities: [powerBacklash],
  },
  "afterimage-step": {
    effects: [move("afterimage-move", fullMovement, { safe: true })],
  },
  "iron-breath": {
    activation: reaction("attack-deals-damage-to-self"),
    effects: [mod("iron-breath-reduction", "damage", -3, [], eventSource)],
  },
  "storm-reflexes": {
    effects: [bonus("second-reaction-point", "reaction-points", 1)],
  },
  "thunder-heel": {
    targeting: enemiesAdjacent,
    effects: [
      effect(
        "thunder-push",
        {
          type: "movement",
          kind: "forced",
          distance: fixed(2),
          direction: "away-from-source",
        },
        { target: eventTarget },
      ),
      status("thunder-knockdown", "prone", []),
    ],
  },
  "soul-strike": {
    attacks: [
      attack("soul-strike-attack", "melee", {
        effects: [
          rule("ignore-armor", "target-armor-applies", false),
          mod("soul-strike-power-dice", "power-dice", 3),
          status("soul-strike-stun", "stunned", [damaged]),
        ],
      }),
    ],
    abilities: [powerBacklash],
  },
};

function createTechnique(entry: TechniqueEntry): TechniqueDefinition {
  const data = mechanics[entry.id];
  if (!data) throw new Error(`Mécanique de technique absente : ${entry.id}`);
  const attacks = data.attacks ?? [];
  const isPassive = entry.usage === "Passive";
  const costs: RuleAbility["costs"] = isPassive
    ? []
    : [
        {
          type: "fatigue",
          amount: fixed(entry.fatigue),
          overflow: "forbidden",
        },
      ];
  if (entry.usage === "Action" || entry.usage === "2 actions")
    costs.push({
      type: "action-points",
      amount: entry.usage === "Action" ? 1 : 2,
    });
  if (entry.usage === "Réaction" && data.spendsReaction !== false)
    costs.push({ type: "reaction-points", amount: 1 });
  const atlas = techniqueAtlases.find((atlas) => atlas.ids.includes(entry.id));
  return {
    ...definition(
      entry.id,
      entry.name,
      { chapter: entry.chapter ?? "techniques", section: entry.section },
      {
        tier: entry.tier,
        rulesText: entry.text,
        requirements: entry.requirements,
        state: data.state ?? [],
        unresolved: data.unresolved ?? [],
        ...(atlas
          ? {
              illustration: {
                type: "atlas",
                file: atlas.file,
                columns: atlas.columns,
                rows: atlas.rows,
                index: atlas.ids.indexOf(entry.id),
              },
            }
          : {}),
      },
    ),
    requirementAlternatives: entry.requirementAlternatives,
    ...(entry.style ? { style: entry.style } : {}),
    attacks,
    abilities: [
      ability("use-technique", {
        rulesText: entry.text,
        activation: isPassive
          ? { type: "passive" }
          : (data.activation ?? { type: "action" }),
        costs,
        targeting: data.targeting ?? attacks[0]?.targeting ?? self,
        activationConditions: data.conditions ?? [],
        limits: data.limits ?? [],
        effects: [
          ...(data.effects ?? []),
          ...(entry.id === "suppressive-fire" || attacks.length === 0
            ? []
            : [
                grant(
                  "perform-technique-attacks",
                  attacks.map((attack) => attack.id),
                ),
              ]),
        ],
      }),
      ...(data.abilities ?? []),
    ],
  };
}

export const techniquesCatalog: TechniquesCatalog = {
  catalogType: "techniques",
  schemaVersion: 1,
  catalogId: "base-techniques",
  contentRevision: 3,
  definitions: Object.fromEntries(
    entries.map((entry) => [entry.id, createTechnique(entry)]),
  ),
};
