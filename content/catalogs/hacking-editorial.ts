import type { HackingCatalog } from "../../packages/game/src/catalogs/hacking";
import {
  renderEditorial,
  specializations,
  type EditorialDocument,
} from "../../packages/game/src/shared";
import { hackingCatalog } from "./hacking";

/** Le matériel reste un marqueur remplacé par le renderer équipement. L’effet du Trap, unique, est écrit dans le texte. */
export const hackingEditorial: EditorialDocument = {
  chapterId: "hacking",
  template:
    "# Hacking\n\nUn pirate entre dans les réseaux, détourne les machines et s’en prend aux implants de ses adversaires. Le hacking repose sur **Mind** et sur la compétence **Hacking**, avec ses spécialisations Backdoor, Cyber Attack et Cyber Defense.\n\nLe pirate agit de deux façons :\n\n- il se connecte à un **réseau** et l’explore pour ouvrir une porte, lire des données ou prendre le contrôle d’une tourelle ;\n- il lance un **script** : un programme qui attaque une cible câblée, le protège ou l’aide dans un réseau.\n\nDans les deux cas, il lui faut un [module de hacking](cyberware#module-de-hacking).\n\n## Vocabulaire\n\n| Terme              | Sens                                                                                                                           |\n| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |\n| Module de hacking  | Implant obligatoire pour pirater ; il permet la connexion locale, à distance, ou les deux                                      |\n| Point de réseau    | Borne, prise ou terminal placé sur la carte tactique ; il mène au nœud d’accès d’un réseau                                     |\n| Portée de liaison  | Portée à distance du module, en cases ; un module local n’atteint que le contact                                               |\n| Cible câblée       | Cyborg (personnage porteur d’au moins un implant) ou machine : robot, drone, tourelle, véhicule, porte ou serrure électronique |\n| Pare-feu           | Défense passive contre le hacking ; il retire des dés à l’attaquant, comme l’esquive                                           |\n| Script             | Programme que le pirate achète avec de l’argent ou écrit avec des XP                                                           |\n| Métal              | Part mécanique du corps ; il réduit le Pare-feu                                                                                |\n| Niveau de sécurité | 1 à 3 ; fixe les valeurs par défaut d’un réseau                                                                                |\n| Spectre            | Hacker IA d’un réseau : programme autonome qui garde un nœud, riposte et peut traquer le pirate. Rien à voir avec la magie     |\n| Trap               | Piège caché dans un nœud : il se déclenche une fois contre l’intrus                                                            |\n\n## Test de hacking\n\nLe pirate lance toujours la même réserve de dés, quelle que soit son action.\n\n- **Test de hacking** : Mind + Hacking + spécialisation + bonus du module (local ou à distance), seuil 4+, un 6 compte pour 2 réussites.\n- **Spécialisation** : Backdoor pour ouvrir, trouver, contourner et sonder ; Cyber Attack pour combattre et prendre le contrôle d’une machine hostile ; Cyber Defense pour résister, protéger et réparer.\n- La difficulté d’un test est le nombre de réussites à obtenir, de 1 à 5.\n- **Pare-feu** : (Hacking + Cyber Defense − Métal) / 3, arrondi vers zéro, plus le matériel. Une attaque de hacking perd autant de dés que le Pare-feu de sa cible, sans descendre sous 1 dé.\n- Un Pare-feu négatif ajoute des dés à l’attaquant : plus un personnage est implanté, plus il est vulnérable. Avec Hacking 0 et Métal 5, le Pare-feu vaut −1 et l’attaquant lance 1 dé de plus.\n- Le Pare-feu d’une machine ou d’un Spectre ne se calcule pas : il est fixé par le MJ (0 à 3).\n\n## Pirater en combat\n\nLe réseau n’a pas de tour à part : il suit l’ordre d’initiative de la carte tactique.\n\n- Le corps du pirate reste sur sa case de la carte tactique. Il voit les deux cartes, garde son esquive et sa réaction, et peut être attaqué normalement.\n- Ses 2 points d’action servent indifféremment sur le réseau et sur la carte tactique : il peut tirer puis pirater dans le même tour.\n- Sur le réseau, chacune de ces actions coûte 1 action : se connecter, se déplacer vers un nœud lié, agir sur un nœud, sonder, désamorcer un Trap, attaquer un Spectre. Un script coûte ce qu’indique son type.\n- Un Spectre agit à la fin du tour du pirate qu’il affronte ; un Trap, dès qu’il se déclenche.\n\n## Connexion\n\nPour entrer dans un réseau, le pirate se connecte à l’un de ses points de réseau. Cela coûte **1 action**. Il arrive sur le nœud d’accès lié à ce point.\n\n- **Module de hacking** : sans [module](cyberware#module-de-hacking), aucun hacking. Chaque module indique s’il permet la connexion **locale**, **à distance** ou les deux, avec un bonus de dés pour chaque mode et une portée à distance. On est toujours plus fort en local qu’à distance : le bonus à distance est inférieur d’au moins 1 au bonus local.\n- **Local** : le pirate est adjacent au point de réseau. Il reste connecté tant qu’il reste adjacent au point.\n- **À distance** : le point de réseau est en ligne de vue et à **portée de liaison**.\n- Un personnage n’est connecté qu’à un réseau à la fois.\n- Le casque `ghost-jack-helm` permet en plus, avec un module à distance, de se connecter à un réseau à travers tout appareil relié en ligne de vue à 6 cases ou moins.\n\nLe pirate quitte le réseau de lui-même, ou il en est expulsé.\n\n- **Déconnexion volontaire** : gratuite, pendant son tour. Si un Spectre actif garde son nœud, elle coûte 1 action.\n- **Déconnexion forcée** : le pirate devient Déconnecté s’il est déplacé de force hors de portée, s’il finit son tour hors de portée, s’il devient Court-circuité ou inconscient, si le point de réseau est détruit ou inactif, ou par l’effet d’un Spectre.\n- **Déconnecté** : expulsé du réseau, il perd 1 action à son prochain tour et subit **1 + niveau de sécurité** points de fatigue. Se reconnecter coûte de nouveau 1 action et le ramène au nœud d’accès.\n\n## Réseaux\n\nUn réseau est une carte de **nœuds** reliés par des liens. Il a un nom et un niveau de sécurité. Un lien relie deux nœuds et se parcourt dans les deux sens. Une même scène peut contenir plusieurs réseaux, chacun avec sa propre carte.\n\n<!-- catalog-table:nodes -->\n\nTout nœud peut abriter un [Spectre](#spectres), dormant ou actif, et cacher un [Trap](#traps).\n\n### Niveau de sécurité\n\nLe niveau de sécurité d’un réseau, de 1 à 3, fixe ses valeurs par défaut.\n\n<!-- catalog-table:security -->\n\n- **Difficulté par défaut** : niveau de sécurité + 1 ; le Cœur ajoute 1. Le MJ peut fixer une difficulté propre à chaque nœud.\n- Les dés sont ceux des Spectres et des Traps. L’Intégrité et le Pare-feu sont ceux des Spectres.\n\n### Exploration\n\nLe pirate avance de nœud en nœud : passer sur un nœud lié au sien coûte 1 action. Il ne découvre le réseau qu’au fur et à mesure.\n\n- **Nœud aperçu** : le pirate connaît son existence et son type, rien d’autre. À la connexion, il découvre le nœud d’accès et aperçoit les nœuds qui lui sont liés.\n- **Nœud découvert** : entrer sur un nœud le découvre. Le pirate apprend son nom, sa description visible, sa difficulté et son Spectre, et il aperçoit les nœuds suivants. Un Trap reste caché.\n- Le contenu d’un nœud (données, appareils) n’est révélé que par un test réussi, et les notes du MJ seulement s’il les révèle.\n- **Découverte partagée** : ce qu’un pirate découvre ou aperçoit, toute son équipe le connaît.\n- **Nœud caché** : il n’est aperçu qu’après une action **Sonder** réussie depuis un nœud lié, contre sa difficulté de découverte.\n- **Sonder** : 1 action et un test de Backdoor. Un seul test vaut pour tous les nœuds liés à celui du pirate : il fait apercevoir chaque nœud caché et révèle chaque Trap dont la difficulté est atteinte.\n\n### Agir sur un nœud\n\n- **Agir sur un nœud** : 1 action et un test contre la difficulté du nœud. Le test utilise Backdoor, ou Cyber Attack pour prendre le contrôle d’une machine hostile. Réussi : le pirate lit les données, ouvre le Verrou ou actionne un appareil relié.\n- Un appareil inerte (porte, éclairage) change d’état ; une machine armée devient **contrôlée**.\n- **Machine contrôlée** : tant que le pirate reste connecté à ce réseau, elle n’agit plus seule. Pendant son tour, le pirate peut dépenser 1 action pour lui faire faire une action.\n\n### Alerte\n\n- **Alerte** : chaque test de nœud raté ajoute 1 Alerte au réseau et réveille le Spectre dormant du nœud visé. Un test de nœud est raté quand il obtient moins de réussites que la difficulté : agir, Sonder, désamorcer, script de Backdoor. Les attaques contre un Spectre ne comptent pas.\n- À 3 Alertes, tous les Spectres dormants se réveillent et le MJ peut déclencher une alarme dans le monde réel.\n- L’Alerte revient à 0 à la fin de la scène.\n\n## Spectres\n\nUn Spectre garde un nœud. **Dormant**, il laisse passer ; l’[Alerte](#alerte) le réveille. **Actif**, il bloque le passage : le pirate ne peut que revenir sur ses pas, se déconnecter ou le détruire.\n\nSes dés, son Intégrité et son Pare-feu dépendent du [niveau de sécurité](#niveau-de-securite) du réseau.\n\n- **Attaquer un Spectre** : 1 action. Dés = Mind + Hacking + Cyber Attack + bonus du module − Pare-feu du Spectre (minimum 1 dé). Chaque réussite inflige 1 dégât, qui réduit l’Intégrité du Spectre ; à 0, il est détruit jusqu’à la fin de la scène.\n- **Attaque brute** : l’attaque sans script. Elle ne coûte aucune fatigue, n’a pas de dés d’effets et ne vise que les Spectres ; les scripts font mieux.\n- **Riposte** : à la fin du tour de chaque pirate présent sur son nœud, un Spectre actif l’attaque avec ses dés − Pare-feu du pirate (minimum 1 dé), seuil 4+. L’armure ne s’applique pas.\n\nL’effet de la riposte dépend du Spectre :\n\n<!-- catalog-table:spectres -->\n\n## Traps\n\nUn Trap est un piège caché dans un nœud. Il n’a pas d’Intégrité et ne se combat pas : il se déclenche une fois, puis reste épuisé jusqu’à la fin de la scène.\n\n- **Déclenchement** : quand un intrus entre sur son nœud, le Trap l’attaque une fois avec les dés du [niveau de sécurité](#niveau-de-securite) − Pare-feu du pirate (minimum 1 dé), seuil 4+. Chaque réussite inflige **1 point de fatigue**. L’armure ne s’applique pas.\n- **Repérage** : un Trap reste caché, même sur un nœud découvert. Une action **Sonder** réussie depuis un nœud lié, contre la difficulté du nœud visé, le révèle.\n- **Désamorçage** : 1 action, depuis un nœud lié, sur un Trap révélé : test de Backdoor contre la difficulté du nœud. Réussi : le Trap est désarmé. Raté : il se déclenche contre le pirate, qui reste sur son nœud.\n\n## Pirates adverses\n\nDeux pirates connectés au même réseau peuvent s’affronter à travers lui. L’objectif est de neutraliser l’autre : l’épuiser, le blesser ou le Court-circuiter.\n\n- **Visibilité** : un pirate adverse apparaît sur la carte du réseau dès qu’il est sur un nœud découvert ou aperçu par l’équipe. Deux pirates sur le même nœud se voient toujours.\n- **Cible** : un pirate connecté est une cible câblée pour tout pirate présent sur son nœud ou sur un nœud lié, quelle que soit la distance réelle entre leurs corps. Il faut un script de Cyber Attack ; aucune attaque brute.\n- **Attaque** : Mind + Hacking + Cyber Attack + bonus du module − Pare-feu adverse, seuil 4+. Ni esquive, ni couvert, ni armure : le coup passe par la liaison neurale. Attaqué directement depuis la carte tactique, un pirate est une cible câblée ordinaire, armure comprise.\n- **Dégâts selon le script** : chaque script d’attaque indique si ses dégâts retirent des PV ou de la fatigue ; l’attaquant ne choisit pas. La fatigue au-delà du maximum coûte des PV, comme d’habitude.\n- **États** : les scripts qui Court-circuitent fonctionnent normalement ; un pirate Court-circuité est aussitôt Déconnecté.\n- **Propriétaire** : les Spectres et les Traps d’un réseau n’attaquent pas le pirate qui le défend ; ils attaquent les intrus.\n- **Reprise d’une machine** : 1 action sur son nœud de contrôle, test de Cyber Attack de difficulté égale au Pare-feu du pirate qui la contrôle + 2. Réussi : la machine change de maître.\n\n## Scripts\n\nUn script est un programme prêt à l’emploi. Le pirate l’**achète** avec de l’argent ou le **programme** avec des XP.\n\n- Chaque script demande un rang dans sa spécialisation. Sa fatigue se paie à chaque utilisation.\n- Le type suit les [types d’utilisation](techniques#types-d-utilisation). « Déclenchée » s’applique aussi à un test de hacking.\n- Les scripts de Cyber Attack sont les scripts d’attaque ; ceux de Cyber Defense, les scripts de défense.\n\nBeaucoup de scripts sont des attaques de hacking contre une cible câblée.\n\n- **Attaque de hacking** : un test de hacking avec la spécialisation du script, moins le Pare-feu de la cible (minimum 1 dé). L’esquive, le couvert, le mode défensif et le sprint ne s’appliquent pas.\n- **Portée** : la cible est en ligne de vue et à portée de liaison. Une machine reliée à un réseau se pirate aussi, sans portée, depuis son nœud de contrôle.\n- **Dégâts** : réussites + bonus des éclairs − armure. Le script indique s’ils retirent des **PV** ou de la **fatigue** ; l’attaquant ne choisit pas.\n- Aucune connexion n’est nécessaire : la liaison fait partie de l’attaque et ne change rien à une connexion réseau en cours.\n\n### Backdoor\n\n<!-- catalog-table:backdoor -->\n\n### Cyber Attack\n\n<!-- catalog-table:cyber-attack -->\n\n### Cyber Defense\n\n<!-- catalog-table:cyber-defense -->\n\n## Matériel\n\nLe [module de hacking](cyberware#module-de-hacking) est un implant : il est décrit avec le cyberware. Deux gadgets aident le pirate à trouver un accès, ou à en créer un.\n\n- Le renifleur de signal montre où se trouvent les points de réseau et les cibles câblées des environs, même derrière un mur. Il indique où se brancher, pas ce que contient le réseau.\n- La pince de dérivation sert quand aucun point de réseau n’est accessible. Posée sur un câble ou un appareil relié à un réseau, elle devient un point de réseau : le pirate s’y connecte comme à une borne.\n\n<!-- equipment-catalog:hacking-material -->\n\n## Exemple de réseau\n\nLes noms et les valeurs de cet exemple ne servent qu’à l’illustration.\n\n### Réseau « Dépôt Halden »\n\nNiveau de sécurité 2 : difficulté par défaut 3, Cœur 4. Carte complète, telle que le MJ la voit :\n\n```text\nAccès ── Relais ──┬── Données\n                  ├── Défense ──┬── Contrôle (porte) ──┐\n                  │             └── Contrôle (tourelle) ┴── Cœur\n                  └╌╌ Caché ╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌ Cœur\n```\n\nLa porte et la tourelle sont aussi reliées entre elles. Le lien en pointillés est caché.\n\n| Nœud | Type     | Contenu                                                                     |\n| ---- | -------- | --------------------------------------------------------------------------- |\n| A    | Accès    | Borne du quai de chargement, sur la carte tactique                          |\n| R    | Relais   | Rien                                                                        |\n| D    | Données  | Registre des livraisons ; note du MJ : la caisse recherchée est au sous-sol |\n| G    | Défense  | Warden de niveau 2 : 6 dés, Intégrité 10, Pare-feu 1                        |\n| P    | Contrôle | Porte blindée entre le quai et le hall, difficulté 3                        |\n| T    | Contrôle | Tourelle du hall : 8 dés, Perforant 1, 2 dés d’effets, ⚡ +1 dégât          |\n| K    | Cœur     | Régie, difficulté 4                                                         |\n| H    | Caché    | Canal de maintenance, difficulté de découverte 3 ; mène au Cœur             |\n\n### Déroulé\n\n**Moineau**, pirate : Mind 4, Hacking 2, Backdoor 2, Cyber Attack 2, Cyber Defense 2. Elle lance 8 dés en Backdoor et en Cyber Attack, 9 en local ; fatigue maximale 10. Scripts : `exorcism`, `feedback-surge`, `induced-short`. Module : `neural-interface` (local +1 dé ; à distance, portée 6, +0 dé), soit Métal 1. Pare-feu : (2 + 2 − 1) / 3 = 1.\n\nSes alliés **Brique** (corps à corps) et **Sel** (mage) affrontent deux gardes sur le quai. Derrière la porte blindée, le hall abrite la tourelle et un garde cyborg : Métal 5, donc Dépendant ; aucun rang en Hacking, donc Pare-feu −1 ; armure 2.\n\n1. **Tour 1.** Moineau est adjacente à la borne. Action 1 : elle se connecte par câble et découvre A ; elle aperçoit R. Action 2 : elle se déplace vers R, le découvre et aperçoit D et G. Le nœud caché H n’apparaît pas. Sur le quai, Brique charge un garde et Sel en blesse un autre.\n2. **Tour 2.** Action 1 : elle se déplace vers G. Le Warden est actif et bloque le passage ; elle aperçoit P et T. Action 2 : <!-- script-name:exorcism --> (1 fatigue), 9 + 2 − 1 = 10 dés : 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, soit 6 réussites et 6 dégâts ; Intégrité 10 → 4. Fin du tour : le Warden riposte avec 6 − 1 = 5 dés : 6, 4, 3, 2, 1, soit 3 réussites ; Moineau subit 3 dégâts. Brique encaisse un tir ; les gardes se replient vers la porte.\n3. **Tour 3.** Action 1 : attaque brute, gratuite, 9 − 1 = 8 dés : 6, 5, 5, 4, 3, 3, 2, 1, soit 5 réussites ; le Warden est détruit. Action 2 : elle se déplace vers P et le découvre. Un garde franchit la porte blindée et la referme ; Sel met l’autre hors de combat.\n4. **Tour 4.** Action 1 : test de Backdoor sur P, difficulté 3 : 6, 5, 4, 3, 3, 2, 2, 1, 1, soit 4 réussites ; la porte blindée s’ouvre. Action 2 : elle se déplace vers T, le découvre et aperçoit K. Brique et Sel entrent dans le hall ; la tourelle tire sur Brique, le garde cyborg vient au contact.\n5. **Tour 5.** Action 1 : test de Cyber Attack sur T, difficulté 3 : 6, 5, 4, 4, 3, 2, 2, 1, 1, soit 5 réussites ; la tourelle est contrôlée. Action 2 : Moineau la fait tirer sur le garde replié (esquive 1, armure 2) : 8 − 1 = 7 dés : 6, 5, 4, 4, 3, 2, 1, soit 5 réussites ; dés d’effets : 5, 2, soit 1 éclair ; 5 + 1 − 1 d’armure restante = 5 dégâts. Déjà blessé, le garde s’effondre.\n6. **Tour 6.** Le garde cyborg est à 5 cases de Moineau, en ligne de vue par la porte ouverte. Action 1 : <!-- script-name:feedback-surge --> (2 fatigue), à distance donc 8 dés, plus 1 pour le Pare-feu −1 du garde : 6, 5, 4, 4, 3, 3, 2, 2, 1, soit 5 réussites ; dés d’effets : 6, 3, soit 2 éclairs ; 5 + 2 − 2 d’armure = 5 dégâts. Action 2 : <!-- script-name:induced-short --> (2 fatigue), il faut 5 réussites, 9 dés : 6, 5, 5, 4, 3, 2, 2, 1, 1, soit 5 réussites. Le garde est Court-circuité et, parce qu’il est Dépendant, Ralenti : ses bras renforcés et sa lame rétractable sont inactifs. Brique l’achève. Moineau finit à 5 fatigue sur 10.\n\nÀ la fin, les joueurs voient A, R, G, P et T découverts, D et K aperçus. Ils ignorent l’existence de H et le contenu de D.\n\n### Improviser un réseau\n\nLes joueurs décident de pirater la barrière d’un parking que le scénario ne prévoyait pas. Le MJ improvise un petit réseau :\n\n- Réseau « Parking Orme », niveau de sécurité 1 : difficulté 2, valeurs par défaut.\n- Nœud 1 : Accès, « Borne de paiement », lié à la borne de la carte tactique.\n- Nœud 2 : Contrôle, « Barrière et caméras », lié au nœud 1.\n- Nœud 3 : Données, « Journal des plaques », lié au nœud 1. Note du MJ : le fourgon est sorti à 2 h 14.\n\nÀ la connexion, les joueurs voient le nœud « Borne de paiement » et deux nœuds aperçus, de type Contrôle et Données, sans nom ni contenu. En entrant sur le nœud 3, ils voient son nom et sa difficulté. La note du MJ ne leur parvient que si le test réussit, et seulement si le MJ la révèle.\n\nLe MJ peut enrichir un réseau en cours d’intrusion : il ajoute un Stalker de niveau 1, dormant, sur le nœud 3, puis un nœud 4 caché, lié au nœud 2. Les joueurs ne voient ni l’un ni l’autre tant qu’ils ne les ont pas découverts.\n",
  tables: [
    {
      id: "nodes",
      definitionIds: [
        "node-access",
        "node-relay",
        "node-data",
        "node-control",
        "node-lock",
        "node-defense",
        "node-core",
      ],
      headers: ["Type de nœud", "Rôle"],
    },
    {
      id: "security",
      definitionIds: [
        "security-level-1",
        "security-level-2",
        "security-level-3",
      ],
      headers: ["Niveau", "Difficulté", "Dés", "Intégrité", "Pare-feu"],
    },
    {
      id: "spectres",
      definitionIds: ["warden-level-1", "stalker-level-1", "reaper-level-1"],
      headers: ["Spectre", "Effet de sa riposte"],
    },
    {
      id: "backdoor",
      definitionIds: [
        "node-ping",
        "quiet-knock",
        "door-jam",
        "implant-scan",
        "side-channel",
        "borrowed-eyes",
        "false-credentials",
        "blind-spot",
        "service-tunnel",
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
      id: "cyber-attack",
      definitionIds: [
        "static-jolt",
        "exorcism",
        "servo-lock",
        "feedback-surge",
        "induced-short",
        "implant-lockout",
        "puppet-strings",
        "cascade-burn",
        "iron-chorus",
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
      id: "cyber-defense",
      definitionIds: [
        "hardened-shell",
        "ground-loop",
        "clean-exit",
        "trigger-lock",
        "shared-firewall",
        "backlash-trace",
        "dead-zone",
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

export function renderHackingChapter(
  catalog: HackingCatalog = hackingCatalog,
): string {
  const chapter = renderEditorial(hackingEditorial, (id) => {
    const d = catalog.definitions[id];
    if (!d) throw new Error("Définition hacking absente : " + id);
    if (d.kind === "node") return [d.name, d.rulesText];
    if (d.kind === "security")
      return [
        String(d.level),
        String(d.defaultDifficulty),
        String(d.dice),
        String(d.integrity),
        String(d.firewall),
      ];
    if (d.kind === "spectre")
      return [
        d.archetype.charAt(0).toUpperCase() + d.archetype.slice(1),
        d.responseText,
      ];
    if (d.kind !== "script") throw new Error("Script attendu : " + id);
    const a = d.abilities.find((a) => a.id === "use-script")!;
    const fatigue = a.costs.find((c) => c.type === "fatigue");
    const ap = a.costs.find((c) => c.type === "action-points");
    const use =
      a.activation.type === "reaction"
        ? "Réaction"
        : a.activation.type === "triggered"
          ? "Déclenchée"
          : ap?.type === "action-points" && ap.amount === 2
            ? "2 actions"
            : "Action";
    const requirement = d.requirements.find((r) => r.type === "specialization");
    const spec =
      specializations[d.specializationId as keyof typeof specializations].name;
    return [
      "`" + d.id + "`",
      String(d.tier),
      d.name,
      spec +
        " " +
        (requirement?.type === "specialization" ? requirement.minimum : ""),
      use,
      fatigue?.type === "fatigue" && fatigue.amount.type === "fixed"
        ? String(fatigue.amount.value)
        : "À définir",
      d.rulesText,
    ];
  });
  // Dans l’exemple, les scripts déjà présentés gardent leur nom sans nouveau renvoi.
  return chapter.replace(
    /<!-- script-name:([a-z0-9-]+) -->/g,
    (_, id: string) => {
      const script = catalog.definitions[id];
      if (script?.kind !== "script") throw new Error("Script attendu : " + id);
      return script.name;
    },
  );
}
