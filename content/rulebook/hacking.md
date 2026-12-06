# Hacking

<!-- Généré depuis content/catalogs/hacking.ts ; ne pas éditer ce fichier. -->

Un pirate entre dans les réseaux, détourne les machines et s’en prend aux implants de ses adversaires. Le hacking repose sur **Mind** et sur la compétence **Hacking**, avec ses spécialisations Backdoor, Cyber Attack et Cyber Defense.

Le pirate agit de deux façons :

- il se connecte à un **réseau** et l’explore pour ouvrir une porte, lire des données ou prendre le contrôle d’une tourelle ;
- il lance un **script** : un programme qui attaque une cible câblée, le protège ou l’aide dans un réseau.

Dans les deux cas, il lui faut un [module de hacking](cyberware#module-de-hacking).

## Vocabulaire

| Terme              | Sens                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Module de hacking  | Implant obligatoire pour pirater ; il permet la connexion locale, à distance, ou les deux                                      |
| Point de réseau    | Borne, prise ou terminal placé sur la carte tactique ; il mène au nœud d’accès d’un réseau                                     |
| Portée de liaison  | Portée à distance du module, en cases ; un module local n’atteint que le contact                                               |
| Cible câblée       | Cyborg (personnage porteur d’au moins un implant) ou machine : robot, drone, tourelle, véhicule, porte ou serrure électronique |
| Pare-feu           | Défense passive contre le hacking ; il retire des dés à l’attaquant, comme l’esquive                                           |
| Script             | Programme que le pirate achète avec de l’argent ou écrit avec des XP                                                           |
| Métal              | Part mécanique du corps ; il réduit le Pare-feu                                                                                |
| Niveau de sécurité | 1 à 3 ; fixe les valeurs par défaut d’un réseau                                                                                |
| Spectre            | Hacker IA d’un réseau : programme autonome qui garde un nœud, riposte et peut traquer le pirate. Rien à voir avec la magie     |
| Trap               | Piège caché dans un nœud : il se déclenche une fois contre l’intrus                                                            |

## Test de hacking

Le pirate lance toujours la même réserve de dés, quelle que soit son action.

- **Test de hacking** : Mind + Hacking + spécialisation + bonus du module (local ou à distance), seuil 4+, un 6 compte pour 2 réussites.
- **Spécialisation** : Backdoor pour ouvrir, trouver, contourner et sonder ; Cyber Attack pour combattre et prendre le contrôle d’une machine hostile ; Cyber Defense pour résister, protéger et réparer.
- La difficulté d’un test est le nombre de réussites à obtenir, de 1 à 5.
- **Pare-feu** : (Hacking + Cyber Defense − Métal) / 3, arrondi vers zéro, plus le matériel. Une attaque de hacking perd autant de dés que le Pare-feu de sa cible, sans descendre sous 1 dé.
- Un Pare-feu négatif ajoute des dés à l’attaquant : plus un personnage est implanté, plus il est vulnérable. Avec Hacking 0 et Métal 5, le Pare-feu vaut −1 et l’attaquant lance 1 dé de plus.
- Le Pare-feu d’une machine ou d’un Spectre ne se calcule pas : il est fixé par le MJ (0 à 3).

## Pirater en combat

Le réseau n’a pas de tour à part : il suit l’ordre d’initiative de la carte tactique.

- Le corps du pirate reste sur sa case de la carte tactique. Il voit les deux cartes, garde son esquive et sa réaction, et peut être attaqué normalement.
- Ses 2 points d’action servent indifféremment sur le réseau et sur la carte tactique : il peut tirer puis pirater dans le même tour.
- Sur le réseau, chacune de ces actions coûte 1 action : se connecter, se déplacer vers un nœud lié, agir sur un nœud, sonder, désamorcer un Trap, attaquer un Spectre. Un script coûte ce qu’indique son type.
- Un Spectre agit à la fin du tour du pirate qu’il affronte ; un Trap, dès qu’il se déclenche.

## Connexion

Pour entrer dans un réseau, le pirate se connecte à l’un de ses points de réseau. Cela coûte **1 action**. Il arrive sur le nœud d’accès lié à ce point.

- **Module de hacking** : sans [module](cyberware#module-de-hacking), aucun hacking. Chaque module indique s’il permet la connexion **locale**, **à distance** ou les deux, avec un bonus de dés pour chaque mode et une portée à distance. On est toujours plus fort en local qu’à distance : le bonus à distance est inférieur d’au moins 1 au bonus local.
- **Local** : le pirate est adjacent au point de réseau. Il reste connecté tant qu’il reste adjacent au point.
- **À distance** : le point de réseau est en ligne de vue et à **portée de liaison**.
- Un personnage n’est connecté qu’à un réseau à la fois.
- Le casque `ghost-jack-helm` permet en plus, avec un module à distance, de se connecter à un réseau à travers tout appareil relié en ligne de vue à 6 cases ou moins.

Le pirate quitte le réseau de lui-même, ou il en est expulsé.

- **Déconnexion volontaire** : gratuite, pendant son tour. Si un Spectre actif garde son nœud, elle coûte 1 action.
- **Déconnexion forcée** : le pirate devient Déconnecté s’il est déplacé de force hors de portée, s’il finit son tour hors de portée, s’il devient Court-circuité ou inconscient, si le point de réseau est détruit ou inactif, ou par l’effet d’un Spectre.
- **Déconnecté** : expulsé du réseau, il perd 1 action à son prochain tour et subit **1 + niveau de sécurité** points de fatigue. Se reconnecter coûte de nouveau 1 action et le ramène au nœud d’accès.

## Réseaux

Un réseau est une carte de **nœuds** reliés par des liens. Il a un nom et un niveau de sécurité. Un lien relie deux nœuds et se parcourt dans les deux sens. Une même scène peut contenir plusieurs réseaux, chacun avec sa propre carte.

| Type de nœud | Rôle                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Accès        | Entrée du réseau, liée à un point de réseau de la carte tactique                                                                     |
| Relais       | Simple passage                                                                                                                       |
| Données      | Fichiers, mots de passe, plans, enregistrements                                                                                      |
| Contrôle     | Commande des appareils du monde réel : porte, tourelle, caméras, éclairage, ascenseur                                                |
| Verrou       | Bloque le passage tant qu’il n’est pas ouvert, par un test ou par un mot de passe trouvé ailleurs                                    |
| Défense      | Abrite un Spectre actif dès l’arrivée du pirate                                                                                      |
| Cœur         | Nœud maître : le contrôler révèle tout le réseau, endort ses Spectres, désarme ses Traps et donne accès à tous ses nœuds de contrôle |

Tout nœud peut abriter un [Spectre](#spectres), dormant ou actif, et cacher un [Trap](#traps).

### Niveau de sécurité

Le niveau de sécurité d’un réseau, de 1 à 3, fixe ses valeurs par défaut.

| Niveau | Difficulté | Dés | Intégrité | Pare-feu |
| ------ | ---------- | --- | --------- | -------- |
| 1      | 2          | 4   | 6         | 0        |
| 2      | 3          | 6   | 10        | 1        |
| 3      | 4          | 8   | 14        | 2        |

- **Difficulté par défaut** : niveau de sécurité + 1 ; le Cœur ajoute 1. Le MJ peut fixer une difficulté propre à chaque nœud.
- Les dés sont ceux des Spectres et des Traps. L’Intégrité et le Pare-feu sont ceux des Spectres.

### Exploration

Le pirate avance de nœud en nœud : passer sur un nœud lié au sien coûte 1 action. Il ne découvre le réseau qu’au fur et à mesure.

- **Nœud aperçu** : le pirate connaît son existence et son type, rien d’autre. À la connexion, il découvre le nœud d’accès et aperçoit les nœuds qui lui sont liés.
- **Nœud découvert** : entrer sur un nœud le découvre. Le pirate apprend son nom, sa description visible, sa difficulté et son Spectre, et il aperçoit les nœuds suivants. Un Trap reste caché.
- Le contenu d’un nœud (données, appareils) n’est révélé que par un test réussi, et les notes du MJ seulement s’il les révèle.
- **Découverte partagée** : ce qu’un pirate découvre ou aperçoit, toute son équipe le connaît.
- **Nœud caché** : il n’est aperçu qu’après une action **Sonder** réussie depuis un nœud lié, contre sa difficulté de découverte.
- **Sonder** : 1 action et un test de Backdoor. Un seul test vaut pour tous les nœuds liés à celui du pirate : il fait apercevoir chaque nœud caché et révèle chaque Trap dont la difficulté est atteinte.

### Agir sur un nœud

- **Agir sur un nœud** : 1 action et un test contre la difficulté du nœud. Le test utilise Backdoor, ou Cyber Attack pour prendre le contrôle d’une machine hostile. Réussi : le pirate lit les données, ouvre le Verrou ou actionne un appareil relié.
- Un appareil inerte (porte, éclairage) change d’état ; une machine armée devient **contrôlée**.
- **Machine contrôlée** : tant que le pirate reste connecté à ce réseau, elle n’agit plus seule. Pendant son tour, le pirate peut dépenser 1 action pour lui faire faire une action.

### Alerte

- **Alerte** : chaque test de nœud raté ajoute 1 Alerte au réseau et réveille le Spectre dormant du nœud visé. Un test de nœud est raté quand il obtient moins de réussites que la difficulté : agir, Sonder, désamorcer, script de Backdoor. Les attaques contre un Spectre ne comptent pas.
- À 3 Alertes, tous les Spectres dormants se réveillent et le MJ peut déclencher une alarme dans le monde réel.
- L’Alerte revient à 0 à la fin de la scène.

## Spectres

Un Spectre garde un nœud. **Dormant**, il laisse passer ; l’[Alerte](#alerte) le réveille. **Actif**, il bloque le passage : le pirate ne peut que revenir sur ses pas, se déconnecter ou le détruire.

Ses dés, son Intégrité et son Pare-feu dépendent du [niveau de sécurité](#niveau-de-securite) du réseau.

- **Attaquer un Spectre** : 1 action. Dés = Mind + Hacking + Cyber Attack + bonus du module − Pare-feu du Spectre (minimum 1 dé). Chaque réussite inflige 1 dégât, qui réduit l’Intégrité du Spectre ; à 0, il est détruit jusqu’à la fin de la scène.
- **Attaque brute** : l’attaque sans script. Elle ne coûte aucune fatigue, n’a pas de dés d’effets et ne vise que les Spectres ; les scripts font mieux.
- **Riposte** : à la fin du tour de chaque pirate présent sur son nœud, un Spectre actif l’attaque avec ses dés − Pare-feu du pirate (minimum 1 dé), seuil 4+. L’armure ne s’applique pas.

L’effet de la riposte dépend du Spectre :

| Spectre | Effet de sa riposte                                                                                                                    |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Warden  | 1 dégât par réussite                                                                                                                   |
| Stalker | 2 réussites : le pirate est Marqué et sa case est connue des défenseurs ; à la fin du tour du pirate traqué, avance d’un nœud vers lui |
| Reaper  | 1 point de fatigue par réussite ; 3 réussites : le pirate est Déconnecté                                                               |

## Traps

Un Trap est un piège caché dans un nœud. Il n’a pas d’Intégrité et ne se combat pas : il se déclenche une fois, puis reste épuisé jusqu’à la fin de la scène.

- **Déclenchement** : quand un intrus entre sur son nœud, le Trap l’attaque une fois avec les dés du [niveau de sécurité](#niveau-de-securite) − Pare-feu du pirate (minimum 1 dé), seuil 4+. Chaque réussite inflige **1 point de fatigue**. L’armure ne s’applique pas.
- **Repérage** : un Trap reste caché, même sur un nœud découvert. Une action **Sonder** réussie depuis un nœud lié, contre la difficulté du nœud visé, le révèle.
- **Désamorçage** : 1 action, depuis un nœud lié, sur un Trap révélé : test de Backdoor contre la difficulté du nœud. Réussi : le Trap est désarmé. Raté : il se déclenche contre le pirate, qui reste sur son nœud.

## Pirates adverses

Deux pirates connectés au même réseau peuvent s’affronter à travers lui. L’objectif est de neutraliser l’autre : l’épuiser, le blesser ou le Court-circuiter.

- **Visibilité** : un pirate adverse apparaît sur la carte du réseau dès qu’il est sur un nœud découvert ou aperçu par l’équipe. Deux pirates sur le même nœud se voient toujours.
- **Cible** : un pirate connecté est une cible câblée pour tout pirate présent sur son nœud ou sur un nœud lié, quelle que soit la distance réelle entre leurs corps. Il faut un script de Cyber Attack ; aucune attaque brute.
- **Attaque** : Mind + Hacking + Cyber Attack + bonus du module − Pare-feu adverse, seuil 4+. Ni esquive, ni couvert, ni armure : le coup passe par la liaison neurale. Attaqué directement depuis la carte tactique, un pirate est une cible câblée ordinaire, armure comprise.
- **Dégâts selon le script** : chaque script d’attaque indique si ses dégâts retirent des PV ou de la fatigue ; l’attaquant ne choisit pas. La fatigue au-delà du maximum coûte des PV, comme d’habitude.
- **États** : les scripts qui Court-circuitent fonctionnent normalement ; un pirate Court-circuité est aussitôt Déconnecté.
- **Propriétaire** : les Spectres et les Traps d’un réseau n’attaquent pas le pirate qui le défend ; ils attaquent les intrus.
- **Reprise d’une machine** : 1 action sur son nœud de contrôle, test de Cyber Attack de difficulté égale au Pare-feu du pirate qui la contrôle + 2. Réussi : la machine change de maître.

## Scripts

Un script est un programme prêt à l’emploi. Le pirate l’**achète** avec de l’argent ou le **programme** avec des XP.

- Chaque script demande un rang dans sa spécialisation. Sa fatigue se paie à chaque utilisation.
- Le type suit les [types d’utilisation](techniques#types-d-utilisation). « Déclenchée » s’applique aussi à un test de hacking.
- Les scripts de Cyber Attack sont les scripts d’attaque ; ceux de Cyber Defense, les scripts de défense.

Beaucoup de scripts sont des attaques de hacking contre une cible câblée.

- **Attaque de hacking** : un test de hacking avec la spécialisation du script, moins le Pare-feu de la cible (minimum 1 dé). L’esquive, le couvert, le mode défensif et le sprint ne s’appliquent pas.
- **Portée** : la cible est en ligne de vue et à portée de liaison. Une machine reliée à un réseau se pirate aussi, sans portée, depuis son nœud de contrôle.
- **Dégâts** : réussites + bonus des éclairs − armure. Le script indique s’ils retirent des **PV** ou de la **fatigue** ; l’attaquant ne choisit pas.
- Aucune connexion n’est nécessaire : la liaison fait partie de l’attaque et ne change rien à une connexion réseau en cours.

### Backdoor

| Identifiant         | Tier | Nom               | Prérequis  | Type       | Fatigue | Effet                                                                                                                                                                                                                               |
| ------------------- | ---- | ----------------- | ---------- | ---------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node-ping`         | 1    | Écho              | Backdoor 1 | Action     | 1       | Sonder avec +2 dés ; révèle aussi la difficulté, le Spectre et le Trap de chaque nœud lié au vôtre                                                                                                                                  |
| `quiet-knock`       | 1    | Toc discret       | Backdoor 1 | Déclenchée | 1       | Quand vous ratez un test sur un nœud : cet échec n’ajoute pas d’Alerte et ne réveille pas le Spectre du nœud                                                                                                                        |
| `door-jam`          | 1    | Porte capricieuse | Backdoor 1 | Action     | 1       | Porte, serrure ou sas électronique à portée de liaison, sans passer par le réseau : test de Backdoor contre sa difficulté + 1 ; réussi : ouvert ou verrouillé, au choix                                                             |
| `implant-scan`      | 1    | Radiographie      | Backdoor 1 | Action     | 1       | Cible câblée à portée de liaison : test de Backdoor de difficulté 1 + son Pare-feu ; réussi : révèle son Métal, son Pare-feu et ses implants                                                                                        |
| `side-channel`      | 2    | Passage dérobé    | Backdoor 2 | Action     | 2       | Test de Backdoor contre la difficulté du nœud : vous vous déplacez vers un nœud lié en franchissant un Verrou fermé ou un Spectre actif ; il ne riposte pas ce tour                                                                 |
| `borrowed-eyes`     | 2    | Regard emprunté   | Backdoor 2 | Action     | 2       | Attaque de hacking sans dégâts contre une caméra, un drone ou un cyborg porteur d’un implant d’Yeux ; 2 réussites : jusqu’à la fin de votre prochain tour, vous voyez ce que voit la cible et mesurez vos lignes de vue depuis elle |
| `false-credentials` | 2    | Faux identifiants | Backdoor 2 | Action     | 2       | Sur un nœud de contrôle : test de Backdoor contre sa difficulté ; réussi : jusqu’à la fin de votre prochain tour, les caméras, drones et tourelles reliés à ce nœud ne signalent ni n’attaquent vous et vos alliés                  |
| `blind-spot`        | 2    | Angle mort        | Backdoor 2 | Action     | 2       | Test de Backdoor : vous êtes Caché pendant autant de tours que de réussites, ou jusqu’à ce que vous attaquiez                                                                                                                       |
| `service-tunnel`    | 3    | Tunnel de service | Backdoor 3 | 2 actions  | 3       | Test de Backdoor contre la difficulté par défaut du réseau : vous vous déplacez directement sur un nœud découvert ou aperçu de ce réseau, sans franchir les Verrous ni les Spectres du trajet, ni déclencher ses Traps              |

### Cyber Attack

| Identifiant       | Tier | Nom                    | Prérequis      | Type      | Fatigue | Effet                                                                                                                                                                                                                             |
| ----------------- | ---- | ---------------------- | -------------- | --------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `static-jolt`     | 1    | Décharge parasite      | Cyber Attack 1 | Action    | 1       | Attaque de hacking contre une cible câblée, sans dés d’effets ; dégâts de fatigue                                                                                                                                                 |
| `exorcism`        | 1    | Exorcisme              | Cyber Attack 1 | Action    | 1       | Attaque contre un Spectre : +2 dés                                                                                                                                                                                                |
| `servo-lock`      | 1    | Blocage des servos     | Cyber Attack 1 | Action    | 1       | Attaque de hacking sans dégâts contre une cible câblée ; 2 réussites : Ralenti ; 4 réussites : Entravé à la place                                                                                                                 |
| `feedback-surge`  | 2    | Surtension             | Cyber Attack 2 | Action    | 2       | Attaque de hacking contre une cible câblée, dégâts de PV : 2 dés d’effets ; ⚡ +1 dégât                                                                                                                                           |
| `induced-short`   | 2    | Court-circuit provoqué | Cyber Attack 2 | Action    | 2       | Attaque de hacking sans dégâts contre une cible câblée ; 5 réussites : Court-circuité                                                                                                                                             |
| `implant-lockout` | 2    | Verrouillage d’implant | Cyber Attack 2 | Action    | 2       | Attaque de hacking sans dégâts contre un cyborg : vous visez un implant visible ou révélé, sinon le MJ le désigne ; 1 + tier de l’implant en réussites : cet implant seul est inactif jusqu’à la fin du prochain tour de la cible |
| `puppet-strings`  | 2    | Fils de marionnette    | Cyber Attack 2 | Action    | 2       | Attaque de hacking sans dégâts contre une machine armée (tourelle, drone, robot) ; 3 réussites : elle fait immédiatement une attaque ordinaire contre la cible de votre choix                                                     |
| `cascade-burn`    | 3    | Embrasement en cascade | Cyber Attack 3 | 2 actions | 3       | Attaque de hacking contre un cyborg, dégâts de PV : +1 précision, 4 dés d’effets ; ⚡ +2 dégâts ; 5 réussites : un implant de votre choix, même sain, tombe en [panne](cyberware#vulnerabilite)                                   |
| `iron-chorus`     | 3    | Chœur de ferraille     | Cyber Attack 3 | 2 actions | 3       | Attaque de hacking sans dégâts, avec un jet séparé, contre chaque machine armée ennemie à portée de liaison ; 3 réussites : elle fait immédiatement une attaque ordinaire contre la cible de votre choix                          |

### Cyber Defense

| Identifiant       | Tier | Nom                  | Prérequis       | Type      | Fatigue | Effet                                                                                                                                                                                                  |
| ----------------- | ---- | -------------------- | --------------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `hardened-shell`  | 1    | Carapace             | Cyber Defense 1 | Réaction  | 1       | Quand un Spectre, un Trap ou une attaque de hacking vous vise : Pare-feu +2 contre cette attaque                                                                                                       |
| `ground-loop`     | 1    | Mise à la masse      | Cyber Defense 1 | Action    | 1       | Test de Cyber Defense moyen (2 réussites) : retire Court-circuité d’un allié adjacent ou d’une machine alliée adjacente                                                                                |
| `clean-exit`      | 1    | Sortie propre        | Cyber Defense 1 | Réaction  | 1       | Quand vous devriez être Déconnecté : vous vous déconnectez volontairement à la place, sans action perdue ni fatigue de Déconnecté                                                                      |
| `trigger-lock`    | 2    | Gâchette verrouillée | Cyber Defense 2 | Réaction  | 2       | Quand une machine ou une arme intégrée à portée de liaison attaque : attaque de hacking sans dégâts contre elle ; son attaque perd 1 dé par réussite (minimum 1 dé)                                    |
| `shared-firewall` | 2    | Pare-feu partagé     | Cyber Defense 2 | Réaction  | 2       | Quand un allié à portée de liaison est visé par une attaque de hacking : elle subit votre Pare-feu + 1 au lieu du sien                                                                                 |
| `backlash-trace`  | 2    | Retour de flamme     | Cyber Defense 2 | Réaction  | 2       | Quand un Spectre vous inflige de la fatigue, des dégâts ou un état : attaque immédiate contre lui, +2 dés                                                                                              |
| `dead-zone`       | 3    | Zone blanche         | Cyber Defense 3 | 2 actions | 3       | Jusqu’au début de votre prochain tour, zone 5×5 centrée sur vous : aucune liaison sans fil ni attaque de hacking n’y entre ni n’en sort, les vôtres comprises ; une connexion par câble reste possible |

## Matériel

Le [module de hacking](cyberware#module-de-hacking) est un implant : il est décrit avec le cyberware. Deux gadgets aident le pirate à trouver un accès, ou à en créer un.

- Le renifleur de signal montre où se trouvent les points de réseau et les cibles câblées des environs, même derrière un mur. Il indique où se brancher, pas ce que contient le réseau.
- La pince de dérivation sert quand aucun point de réseau n’est accessible. Posée sur un câble ou un appareil relié à un réseau, elle devient un point de réseau : le pirate s’y connecte comme à une borne.

<!-- equipment-catalog:hacking-material -->

## Exemple de réseau

Les noms et les valeurs de cet exemple ne servent qu’à l’illustration.

### Réseau « Dépôt Halden »

Niveau de sécurité 2 : difficulté par défaut 3, Cœur 4. Carte complète, telle que le MJ la voit :

```text
Accès ── Relais ──┬── Données
                  ├── Défense ──┬── Contrôle (porte) ──┐
                  │             └── Contrôle (tourelle) ┴── Cœur
                  └╌╌ Caché ╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌ Cœur
```

La porte et la tourelle sont aussi reliées entre elles. Le lien en pointillés est caché.

| Nœud | Type     | Contenu                                                                     |
| ---- | -------- | --------------------------------------------------------------------------- |
| A    | Accès    | Borne du quai de chargement, sur la carte tactique                          |
| R    | Relais   | Rien                                                                        |
| D    | Données  | Registre des livraisons ; note du MJ : la caisse recherchée est au sous-sol |
| G    | Défense  | Warden de niveau 2 : 6 dés, Intégrité 10, Pare-feu 1                        |
| P    | Contrôle | Porte blindée entre le quai et le hall, difficulté 3                        |
| T    | Contrôle | Tourelle du hall : 8 dés, Perforant 1, 2 dés d’effets, ⚡ +1 dégât          |
| K    | Cœur     | Régie, difficulté 4                                                         |
| H    | Caché    | Canal de maintenance, difficulté de découverte 3 ; mène au Cœur             |

### Déroulé

**Moineau**, pirate : Mind 4, Hacking 2, Backdoor 2, Cyber Attack 2, Cyber Defense 2. Elle lance 8 dés en Backdoor et en Cyber Attack, 9 en local ; fatigue maximale 10. Scripts : `exorcism`, `feedback-surge`, `induced-short`. Module : `neural-interface` (local +1 dé ; à distance, portée 6, +0 dé), soit Métal 1. Pare-feu : (2 + 2 − 1) / 3 = 1.

Ses alliés **Brique** (corps à corps) et **Sel** (mage) affrontent deux gardes sur le quai. Derrière la porte blindée, le hall abrite la tourelle et un garde cyborg : Métal 5, donc Dépendant ; aucun rang en Hacking, donc Pare-feu −1 ; armure 2.

1. **Tour 1.** Moineau est adjacente à la borne. Action 1 : elle se connecte par câble et découvre A ; elle aperçoit R. Action 2 : elle se déplace vers R, le découvre et aperçoit D et G. Le nœud caché H n’apparaît pas. Sur le quai, Brique charge un garde et Sel en blesse un autre.
2. **Tour 2.** Action 1 : elle se déplace vers G. Le Warden est actif et bloque le passage ; elle aperçoit P et T. Action 2 : Exorcisme (1 fatigue), 9 + 2 − 1 = 10 dés : 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, soit 6 réussites et 6 dégâts ; Intégrité 10 → 4. Fin du tour : le Warden riposte avec 6 − 1 = 5 dés : 6, 4, 3, 2, 1, soit 3 réussites ; Moineau subit 3 dégâts. Brique encaisse un tir ; les gardes se replient vers la porte.
3. **Tour 3.** Action 1 : attaque brute, gratuite, 9 − 1 = 8 dés : 6, 5, 5, 4, 3, 3, 2, 1, soit 5 réussites ; le Warden est détruit. Action 2 : elle se déplace vers P et le découvre. Un garde franchit la porte blindée et la referme ; Sel met l’autre hors de combat.
4. **Tour 4.** Action 1 : test de Backdoor sur P, difficulté 3 : 6, 5, 4, 3, 3, 2, 2, 1, 1, soit 4 réussites ; la porte blindée s’ouvre. Action 2 : elle se déplace vers T, le découvre et aperçoit K. Brique et Sel entrent dans le hall ; la tourelle tire sur Brique, le garde cyborg vient au contact.
5. **Tour 5.** Action 1 : test de Cyber Attack sur T, difficulté 3 : 6, 5, 4, 4, 3, 2, 2, 1, 1, soit 5 réussites ; la tourelle est contrôlée. Action 2 : Moineau la fait tirer sur le garde replié (esquive 1, armure 2) : 8 − 1 = 7 dés : 6, 5, 4, 4, 3, 2, 1, soit 5 réussites ; dés d’effets : 5, 2, soit 1 éclair ; 5 + 1 − 1 d’armure restante = 5 dégâts. Déjà blessé, le garde s’effondre.
6. **Tour 6.** Le garde cyborg est à 5 cases de Moineau, en ligne de vue par la porte ouverte. Action 1 : Surtension (2 fatigue), à distance donc 8 dés, plus 1 pour le Pare-feu −1 du garde : 6, 5, 4, 4, 3, 3, 2, 2, 1, soit 5 réussites ; dés d’effets : 6, 3, soit 2 éclairs ; 5 + 2 − 2 d’armure = 5 dégâts. Action 2 : Court-circuit provoqué (2 fatigue), il faut 5 réussites, 9 dés : 6, 5, 5, 4, 3, 2, 2, 1, 1, soit 5 réussites. Le garde est Court-circuité et, parce qu’il est Dépendant, Ralenti : ses bras renforcés et sa lame rétractable sont inactifs. Brique l’achève. Moineau finit à 5 fatigue sur 10.

À la fin, les joueurs voient A, R, G, P et T découverts, D et K aperçus. Ils ignorent l’existence de H et le contenu de D.

### Improviser un réseau

Les joueurs décident de pirater la barrière d’un parking que le scénario ne prévoyait pas. Le MJ improvise un petit réseau :

- Réseau « Parking Orme », niveau de sécurité 1 : difficulté 2, valeurs par défaut.
- Nœud 1 : Accès, « Borne de paiement », lié à la borne de la carte tactique.
- Nœud 2 : Contrôle, « Barrière et caméras », lié au nœud 1.
- Nœud 3 : Données, « Journal des plaques », lié au nœud 1. Note du MJ : le fourgon est sorti à 2 h 14.

À la connexion, les joueurs voient le nœud « Borne de paiement » et deux nœuds aperçus, de type Contrôle et Données, sans nom ni contenu. En entrant sur le nœud 3, ils voient son nom et sa difficulté. La note du MJ ne leur parvient que si le test réussit, et seulement si le MJ la révèle.

Le MJ peut enrichir un réseau en cours d’intrusion : il ajoute un Stalker de niveau 1, dormant, sur le nœud 3, puis un nœud 4 caché, lié au nœud 2. Les joueurs ne voient ni l’un ni l’autre tant qu’ils ne les ont pas découverts.
