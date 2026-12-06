/** Mise en page historique, exclue du catalogue binaire. */
export const equipmentChapterBlocks = {
  equipement: [
    {
      type: "prose",
      markdown:
        "# Équipement\n\nLes armes, les armures, les accessoires et les consommables s’achètent avec de l’argent.\n\n## Emplacements\n\n| Emplacement  | Maximum porté  |\n| ------------ | -------------- |\n| Armes        | 2 sets d’armes |\n| Armure       | 1              |\n| Casque       | 1              |\n| Bottes       | 1 paire        |\n| Anneau       | 1              |\n| Collier      | 1              |\n| Consommables | 3              |\n| Sac à dos    | 9 objets       |\n\n- Un personnage ne porte pas deux exemplaires du même équipement, hors consommables.\n- Les implants ont leurs propres [emplacements](cyberware#emplacements).\n- **Tête** : un casque ou un implant de tête, pas les deux. **Jambes** : des bottes ou un implant de jambes, pas les deux.\n\n## Sac à dos\n\nLe sac à dos contient jusqu’à **9 objets**. Ce qui s’y trouve ne s’utilise pas en combat.\n\n## Sets d’armes\n\nChaque personnage a **2 sets d’armes**. Passer de l’un à l’autre coûte **1 point d’action**. Un set contient exactement :\n\n- une arme à deux mains ;\n- ou deux armes à une main ;\n- ou une arme à une main et un bouclier ;\n- ou une seule arme à une main.\n\nUne arme à deux mains porte le mot-clé **Deux mains**. Les autres se tiennent à une main.\n\n## Styles de combat\n\nLe set d’armes actif fixe le style de combat du personnage.\n\n| Style      | Set actif                                     |\n| ---------- | --------------------------------------------- |\n| Deux armes | Deux armes à une main                         |\n| Arme seule | Une seule arme, sans bouclier ni seconde arme |\n| Bouclier   | Une arme à une main et un bouclier            |\n\nUn style ne donne **aucun effet par défaut**. Ses effets viennent des [techniques de style](techniques#styles-de-combat).\n\n## Caractéristiques des armes\n\n- **Portée** : en cases de 2 m. « Contact » = case adjacente.\n- **Dés d’effets** : nombre de [dés d’effets](combat#des-d-effets-et-eclairs) lancés avec l’attaque.\n- **⚡** : un éclair dépensé. « ⚡ +1 dégât » coûte 1 éclair ; « ⚡⚡ Sonné » en coûte 2.\n- **Spécialisation** : celle qui s’ajoute aux dés d’attaque. Dés d’attaque = Attribut + Compétence + Spécialisation − Esquive adverse.\n- Une arme n’a pas de seuil propre : le seuil de base (4+) est modifié par la [précision](combat#precision).\n\n## Mots-clés\n\n| Mot-clé         | Effet                                                                                                                                                                                                                               |\n| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| Perforant N     | Ignore N points d’armure pour cette attaque                                                                                                                                                                                         |\n| Lourde          | Une seule attaque par tour avec cette arme                                                                                                                                                                                          |\n| Dissimulable    | Passe une fouille sommaire                                                                                                                                                                                                          |\n| Silencieuse     | Le tir n’alerte pas au-delà de quelques cases                                                                                                                                                                                       |\n| Allonge         | Attaque au corps à corps jusqu’à 2 cases                                                                                                                                                                                            |\n| Rafale          | Voir [armes automatiques](combat#armes-automatiques) : +2 dés ; −1 précision cumulatif par rafale supplémentaire dans le tour                                                                                                       |\n| Tir automatique | Voir [armes automatiques](combat#armes-automatiques) : 2 actions, zone de 3 × 3 cases                                                                                                                                               |\n| Désarmement     | L’attaque n’inflige aucun dégât ; la cible devient [Désarmée](combat#etats) (arme subtilisée jusqu’à la fin du combat), sauf si elle réussit un test de Muscle + Finesse dont la difficulté est le nombre de réussites de l’attaque |\n| Deux mains      | Occupe tout un set d’armes                                                                                                                                                                                                          |\n| Parade          | Voir [boucliers](equipement#boucliers) : réaction, −1 précision à l’attaque parée                                                                                                                                                   |\n| Encombrante     | −1 déplacement                                                                                                                                                                                                                      |\n\n## Armes\n\n### Lames\n\n",
    },
    {
      type: "table",
      id: "lames",
      equipmentIds: [
        "combat-knife",
        "katana",
        "thermal-blade",
        "monofilament-katana",
      ],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Armes contondantes\n\n",
    },
    {
      type: "table",
      id: "armes-contondantes",
      equipmentIds: [
        "stun-baton",
        "telescopic-baton",
        "combat-staff",
        "piston-hammer",
      ],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Fouets\n\n",
    },
    {
      type: "table",
      id: "fouets",
      equipmentIds: ["weighted-chain", "filament-whip", "shock-whip"],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Mains nues\n\n",
    },
    {
      type: "table",
      id: "mains-nues",
      equipmentIds: ["brass-knuckles", "shock-gloves"],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Pistolets et pistolets mitrailleurs\n\n",
    },
    {
      type: "table",
      id: "pistolets-et-pistolets-mitrailleurs",
      equipmentIds: [
        "light-pistol",
        "compact-smg",
        "scrap-smg",
        "dart-pistol",
        "heavy-pistol",
        "smg",
        "burst-pistol",
        "suppressed-smg",
        "tactical-smg",
        "smart-smg",
      ],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Arbalètes\n\n",
    },
    {
      type: "table",
      id: "arbaletes",
      equipmentIds: ["hand-crossbow", "tactical-xbow", "rail-crossbow"],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Fusils d’assaut\n\n",
    },
    {
      type: "table",
      id: "fusils-d-assaut",
      equipmentIds: [
        "surplus-carbine",
        "assault-rifle",
        "battle-rifle",
        "military-rifle",
        "light-machine-gun",
      ],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown: "\n### Fusils de précision\n\n",
    },
    {
      type: "table",
      id: "fusils-de-precision",
      equipmentIds: ["hunting-rifle", "marksman-rifle", "sniper-rifle"],
      layout: "weapon",
    },
    {
      type: "prose",
      markdown:
        "\nCertains [implants](cyberware#armes-integrees) sont des armes intégrées.\n\n## Armures\n\nUne seule armure portée à la fois. Seul l’implant `dermal-weave` (+1) s’y ajoute. Voir [Armure](combat#armure).\n\n",
    },
    {
      type: "table",
      id: "armures",
      equipmentIds: [
        "reinforced-jacket",
        "stealth-suit",
        "fireproof-suit",
        "courier-leathers",
        "ballistic-vest",
        "armored-coat",
        "chameleon-suit",
        "shielded-vest",
        "tactical-armor",
        "phantom-armor",
      ],
      layout: "armor",
    },
    {
      type: "prose",
      markdown:
        "\n## Boucliers\n\nUn bouclier occupe la seconde main d’un [set d’armes](#sets-d-armes). Il permet la **Parade** :\n\n- quand le personnage est visé, il dépense son [point de réaction](combat#reaction) ; l’attaquant subit **−1 en précision** pour cette attaque ;\n- la Parade ne se cumule pas avec le sprint ;\n- le point de réaction dépensé n’est plus disponible pour une attaque d’opportunité ;\n- chaque bouclier précise les attaques qu’il peut parer.\n\n",
    },
    {
      type: "table",
      id: "boucliers",
      equipmentIds: ["light-shield", "riot-shield", "ballistic-shield"],
      layout: "standard",
    },
    {
      type: "prose",
      markdown:
        "\n## Anneaux\n\nUn anneau se porte au doigt et agit sans occuper de main. Un personnage porte au plus **1 anneau**.\n\n",
    },
    {
      type: "table",
      id: "anneaux",
      equipmentIds: [
        "grounding-ring",
        "pulse-ring",
        "ember-signet",
        "focus-ring",
        "smartlink-ring",
        "sting-ring",
        "oath-rings",
        "phase-ring",
        "mirror-signet",
      ],
      layout: "standard",
    },
    {
      type: "prose",
      markdown:
        "\n## Colliers\n\nUn collier se porte autour du cou. Un personnage porte au plus **1 collier**.\n\n",
    },
    {
      type: "table",
      id: "colliers",
      equipmentIds: [
        "translator-choker",
        "throat-mic",
        "ward-pendant",
        "adrenal-collar",
        "voice-modulator",
        "binding-amulet",
        "dead-voices-torc",
        "null-collar",
        "borrowed-face-collar",
      ],
      layout: "standard",
    },
    {
      type: "prose",
      markdown:
        "\n## Casques\n\nUn casque, un masque ou une visière se porte sur la tête. Ce n’est pas une armure : il ne donne aucun point d’armure. Un personnage porte au plus **1 casque**.\n\n",
    },
    {
      type: "table",
      id: "casques",
      equipmentIds: [
        "filter-mask",
        "low-light-visor",
        "flare-goggles",
        "thermal-visor",
        "tactical-hud",
        "serenity-circlet",
        "command-helm",
        "familiar-eye-mask",
        "ghost-jack-helm",
      ],
      layout: "standard",
    },
    {
      type: "prose",
      markdown:
        "\n## Ceintures\n\nUne ceinture ou un harnais se porte à la taille. La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste **à définir**.\n\n",
    },
    {
      type: "table",
      id: "ceintures",
      equipmentIds: [
        "quick-draw-rig",
        "medic-pouch",
        "smuggler-belt",
        "grapple-belt",
        "stabilizer-harness",
        "fetish-belt",
        "kinetic-belt",
        "recall-belt",
        "shadow-pocket-sash",
      ],
      layout: "standard",
    },
    {
      type: "prose",
      markdown:
        "\n## Bottes\n\nUne paire de bottes, de semelles ou de chevillères se porte aux pieds. Un personnage porte au plus **1 paire de bottes**.\n\n",
    },
    {
      type: "table",
      id: "bottes",
      equipmentIds: [
        "silent-soles",
        "grip-boots",
        "shock-absorbers",
        "assisted-boots",
        "mag-boots",
        "fox-anklets",
        "skywalk-boots",
        "blink-greaves",
        "tremor-boots",
      ],
      layout: "standard",
    },
    {
      type: "prose",
      markdown:
        "\n## Consommables\n\nUn consommable est détruit après usage : chaque exemplaire ne sert qu’une fois. La colonne Utilisation suit les [types d’utilisation](techniques#types-d-utilisation). Un personnage transporte au plus **3 consommables**.\n\n",
    },
    {
      type: "table",
      id: "consommables",
      equipmentIds: [
        "med-patch",
        "stim-tab",
        "spirit-candle",
        "fury-inhaler",
        "flash-charge",
        "warding-chalk",
        "lazarus-serum",
        "oblivion-dust",
        "blackout-charge",
      ],
      layout: "consumable",
    },
    {
      type: "prose",
      markdown:
        "\nLe [matériel de hacking](hacking#materiel) est décrit avec le hacking.\n",
    },
  ],
  hacking: [
    {
      type: "table",
      id: "materiel",
      equipmentIds: ["tap-clamp", "signal-sniffer"],
      layout: "standard",
    },
  ],
} as const;
