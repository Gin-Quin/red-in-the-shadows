# Piratage

**Statut : règles et cartes proposées, à valider par le créateur.** Voir le [piratage](rules.md#piratage), les [états](rules.md#autres-états), les [tiers](rules.md#tiers), les [types de capacités](rules.md#types-de-capacités), les [implants](cyberware.md) et les [équipements](equipment.md).

Déjà validé : le piratage repose sur Mind et Hacking (spécialisations Backdoor, Cyber Defense, Cyber Attack) ; un réseau est une carte parallèle de nœuds ; se déplacer vers un nœud coûte 1 point d’action ; les scripts sont des cartes. Demandé par le créateur : liaison sans fil payante pour pirater à distance, attaques contre les cyborgs et les machines, découverte nœud par nœud, cartes de réseau créées à la volée par le MJ.

Notation : identique à celle des [équipements](equipment.md). ⚡ = un éclair dépensé ; portée en cases de 2 m.

## Règles proposées

**Statut : proposition.** Aucune de ces règles n’est validée. Les états sont ceux de [rules.md](rules.md#autres-états), les mots-clés ceux de [equipment.md](equipment.md#mots-clés).

### Vocabulaire

| Terme              | Sens                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Point de réseau    | Borne, prise ou terminal placé sur la carte tactique ; il mène au nœud d’accès d’un réseau                                     |
| Module de piratage | Implant obligatoire pour pirater, dans un emplacement dédié ; il permet la connexion locale, à distance, ou les deux (validé)  |
| Cible câblée       | Cyborg (personnage porteur d’au moins un implant) ou machine : robot, drone, tourelle, véhicule, porte ou serrure électronique |
| Pare-feu           | Défense passive contre le piratage ; il retire des dés à l’attaquant, comme l’esquive                                          |
| Script             | Technique de pirate : carte de capacité de Hacking, achetée avec de l’argent ou programmée avec des XP (validé)                |
| Exposition         | Charge / 3, arrondie à l’inférieur (0 ou 1) ; mesure la vulnérabilité d’un cyborg                                              |
| Spectre            | Hacker IA d’un réseau : programme autonome qui garde un nœud, riposte et peut traquer le pirate. Rien à voir avec la magie     |
| Trap               | Piège caché dans un nœud : il se déclenche une fois contre l’intrus                                                            |
| Niveau de sécurité | 1 à 3 ; fixe les valeurs par défaut d’un réseau                                                                                |

### Connexion

- **Module de piratage** (validé) : sans [module](cyberware.md#module-de-piratage), aucun piratage. Chaque module indique s’il permet la connexion **locale**, **à distance** ou les deux, avec un bonus de dés pour chaque mode et une portée à distance. On est toujours plus fort en local qu’à distance : le bonus à distance est inférieur d’au moins 1 au bonus local.
- **Local** : 1 action, adjacent à un point de réseau (ou au contact d’une cible câblée). Le pirate reste connecté tant qu’il reste adjacent au point.
- **À distance** : 1 action, point de réseau ou cible câblée en ligne de vue et à la **portée de liaison** du module.
- Le pirate arrive sur le nœud d’accès lié à ce point. Un personnage n’est connecté qu’à un réseau à la fois.
- Le casque `ghost-jack-helm` permet en plus, avec un module à distance, de se connecter à un réseau à travers tout appareil relié en ligne de vue à 6 cases ou moins.
- **Déconnexion volontaire** : gratuite, pendant son tour. Si un Spectre actif garde son nœud, elle coûte 1 action.
- **Déconnexion forcée** : le pirate devient [Déconnecté](rules.md#autres-états) s’il est déplacé de force hors de portée, s’il finit son tour hors de portée, s’il devient Court-circuité ou inconscient, si le point de réseau est détruit ou inactif, ou par l’effet d’un Spectre.
- **Déconnecté** : expulsé du réseau, il perd 1 action à son prochain tour et subit **1 + niveau de sécurité** points de fatigue. Se reconnecter coûte de nouveau 1 action et le ramène au nœud d’accès.

### Corps et tour de combat

- Le corps du pirate reste sur sa case de la carte tactique. Il voit les deux cartes, garde son esquive et sa réaction, et peut être attaqué normalement.
- Ses 2 points d’action servent indifféremment sur le réseau et sur la carte tactique : il peut tirer puis pirater dans le même tour.
- Actions sur le réseau, 1 action chacune : se connecter, se déplacer vers un nœud lié, agir sur un nœud, sonder, désamorcer un Trap, attaquer un Spectre. Un script coûte ce qu’indique son type.
- Le réseau suit l’ordre d’initiative de la carte tactique : il n’a pas de tour à part. Un Spectre agit à la fin du tour du pirate qu’il affronte ; un Trap, dès qu’il se déclenche.

### Structure d’un réseau

Un réseau a un nom, un niveau de sécurité, des nœuds et des liens. Un lien relie deux nœuds et se parcourt dans les deux sens.

| Type de nœud | Rôle                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Accès        | Entrée du réseau, liée à un point de réseau de la carte tactique                                                                     |
| Relais       | Simple passage                                                                                                                       |
| Données      | Fichiers, mots de passe, plans, enregistrements                                                                                      |
| Contrôle     | Commande des appareils du monde réel : porte, tourelle, caméras, éclairage, ascenseur                                                |
| Verrou       | Bloque le passage tant qu’il n’est pas ouvert, par un test ou par un mot de passe trouvé ailleurs                                    |
| Défense      | Abrite un Spectre actif dès l’arrivée du pirate                                                                                      |
| Cœur         | Nœud maître : le contrôler révèle tout le réseau, endort ses Spectres, désarme ses Traps et donne accès à tous ses nœuds de contrôle |

- **Découverte progressive** : à la connexion, le pirate découvre le nœud d’accès et **aperçoit** les nœuds qui lui sont liés (existence et type, rien d’autre). Entrer sur un nœud le **découvre** : nom, description visible, difficulté, Spectre, et nœuds suivants aperçus ; un Trap reste caché. Son contenu (données, appareils) n’est révélé que par un test réussi, et les notes du MJ seulement s’il les révèle.
- **Découverte partagée** (validé) : les nœuds découverts et aperçus le sont pour toute l’équipe. Chaque équipier peut ouvrir la carte d’un réseau et y suivre ses pirates. Une même scène peut contenir **plusieurs réseaux**, chacun avec sa propre carte.
- **Nœud caché** : il n’est aperçu qu’après une action **Sonder** réussie depuis un nœud lié (test de Backdoor contre sa difficulté de découverte). Un seul test de Sonder vaut pour tous les nœuds liés : il fait apercevoir chaque nœud caché et révèle chaque Trap dont la difficulté est atteinte.
- **Spectre** : tout nœud peut en abriter un, **dormant** ou **actif**. Un Spectre actif bloque le passage : le pirate ne peut que revenir sur ses pas, se déconnecter ou le détruire.
- **Trap** : tout nœud peut aussi en cacher un. Voir [Traps](#traps).
- **Alerte** : chaque test de nœud raté (agir, Sonder, désamorcer, script de Backdoor : moins de réussites que la difficulté) ajoute 1 Alerte au réseau et réveille le Spectre dormant du nœud visé. Les attaques contre un Spectre ne comptent pas. À 3 Alertes, tous les Spectres dormants se réveillent et le MJ peut déclencher une alarme dans le monde réel. L’Alerte revient à 0 à la fin de la scène.

### Résolution

- **Test de piratage** : Mind + Hacking + spécialisation + bonus du module (local ou à distance), seuil 4+, un 6 compte pour 2 réussites. La difficulté est un nombre de réussites, de 1 à 5.
- **Spécialisation** : Backdoor pour ouvrir, trouver, contourner et sonder ; Cyber Attack pour combattre et prendre le contrôle d’une machine hostile ; Cyber Defense pour résister, protéger et réparer.
- **Difficulté par défaut** : niveau de sécurité + 1 (2 à 4) ; le Cœur ajoute 1. Le MJ peut fixer une difficulté propre à chaque nœud.
- **Agir sur un nœud** : 1 action et un test. Réussi : le pirate lit les données, ouvre le Verrou ou actionne un appareil relié. Un appareil inerte (porte, éclairage) change d’état ; une machine armée devient **contrôlée**.
- **Machine contrôlée** : tant que le pirate reste connecté à ce réseau, elle n’agit plus seule. Pendant son tour, le pirate peut dépenser 1 action pour lui faire faire une action.
- **Pare-feu** : (Hacking + Cyber Defense) / 3, arrondi à l’inférieur, plus le matériel. Celui d’une machine ou d’un Spectre est fixé par le MJ (0 à 3).
- **Combat réseau** : attaquer un Spectre coûte 1 action. Dés = Mind + Hacking + Cyber Attack + bonus du module − Pare-feu du Spectre (minimum 1 dé). L’**attaque brute** ne coûte aucune fatigue et n’a pas de DDF ; les scripts font mieux. Chaque réussite inflige 1 dégât, qui réduit l’Intégrité du Spectre ; à 0, il est détruit jusqu’à la fin de la scène.
- **Riposte** : à la fin du tour de chaque pirate présent sur son nœud, un Spectre actif l’attaque avec ses dés − Pare-feu du pirate (minimum 1 dé), seuil 4+. L’armure ne s’applique pas.

Valeurs par niveau, communes aux Spectres et aux Traps (un Trap n’a pas d’Intégrité) :

| Niveau | Dés | Intégrité | Pare-feu |
| ------ | --- | --------- | -------- |
| 1      | 4   | 6         | 0        |
| 2      | 6   | 10        | 1        |
| 3      | 8   | 14        | 2        |

| Spectre | Effet de sa riposte                                                                                                                    |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Warden  | 1 dégât par réussite                                                                                                                   |
| Stalker | 2 réussites : le pirate est Marqué et sa case est connue des défenseurs ; à la fin du tour du pirate traqué, avance d’un nœud vers lui |
| Reaper  | 1 point de fatigue par réussite ; 3 réussites : le pirate est Déconnecté                                                               |

### Traps

**Proposition.** Un Trap n’a pas d’Intégrité et ne se combat pas : il se déclenche une fois, puis reste épuisé jusqu’à la fin de la scène.

- **Déclenchement** : quand un intrus entre sur son nœud, le Trap l’attaque une fois avec ses dés − Pare-feu du pirate (minimum 1 dé), seuil 4+. L’armure ne s’applique pas.
- **Repérage** : un Trap reste caché, même sur un nœud découvert. Une action **Sonder** réussie depuis un nœud lié, contre la difficulté du nœud visé, le révèle.
- **Désamorçage** : 1 action, depuis un nœud lié, sur un Trap révélé : test de Backdoor contre la difficulté du nœud. Réussi : le Trap est désarmé. Raté : il se déclenche contre le pirate, qui reste sur son nœud.

| Trap  | Effet                           |
| ----- | ------------------------------- |
| Snare | 1 point de fatigue par réussite |

### Cibles câblées

- **Portée** : la cible est en ligne de vue et à portée de liaison. Une machine reliée à un réseau se pirate aussi, sans portée, depuis son nœud de contrôle. Un cyborg se pirate à distance, à la portée de liaison du module, ou au contact avec un module local.
- **Attaque de piratage** : 1 script, jamais d’attaque brute. La liaison avec la cible fait partie de l’attaque : aucune action de connexion séparée, et elle ne change rien à une connexion réseau en cours. Dés = Mind + Hacking + spécialisation du script (Cyber Attack en général) + bonus du module − Pare-feu de la cible (minimum 1 dé), seuil 4+. L’esquive, le couvert, le mode défensif et le sprint ne s’appliquent pas (validé).
- **Dégâts** : réussites + bonus des éclairs − armure. Le script indique s’ils retirent des **PV** ou de la **fatigue** (validé) ; l’attaquant ne choisit pas. L’attaque gagne **Perforant égal à l’Exposition** de la cible : plus un cyborg est implanté, moins son armure le protège.
- **Exposition** : Charge 0 à 2 → 0 ; 3 à 5 → 1. Une machine a une Exposition de 2 (1 si elle est durcie).
- **Court-circuité par piratage** : il faut **5 − Exposition** réussites. Un cyborg Dépendant subit en plus les effets prévus par ses [implants](cyberware.md#charge-et-essence). Une machine Court-circuitée est inactive.
- **Couper un implant** : il faut 1 + tier de l’implant en réussites. Le pirate choisit un implant visible ou révélé ; sinon, le MJ le désigne.
- Un personnage sans implant n’est pas une cible câblée. Le `shielded-vest` protège aussi du Court-circuité par piratage.

### Pirates adverses

**Proposition.** L’objectif d’un duel de pirates est de neutraliser l’autre à travers le réseau : l’épuiser, le blesser ou le Court-circuiter.

- **Visibilité** : un pirate adverse apparaît sur la carte du réseau dès qu’il est sur un nœud découvert ou aperçu par l’équipe. Deux pirates sur le même nœud se voient toujours.
- **Cible** : un pirate connecté est une cible câblée pour tout pirate présent sur son nœud ou sur un nœud lié, quelle que soit la distance réelle entre leurs corps. Il faut un script de Cyber Attack ; aucune attaque brute.
- **Attaque** : Mind + Hacking + Cyber Attack + bonus du module − Pare-feu adverse, seuil 4+. Ni esquive, ni couvert, ni armure : le coup passe par la liaison neurale. Attaqué directement depuis la carte tactique, un pirate est une cible câblée ordinaire, armure comprise.
- **Dégâts selon le script** (validé) : chaque script d’attaque indique si ses dégâts retirent des PV ou de la fatigue ; l’attaquant ne choisit pas. La fatigue au-delà du maximum coûte des PV, comme d’habitude.
- **États** : les scripts qui Court-circuitent fonctionnent normalement ; un pirate Court-circuité est aussitôt Déconnecté.
- **Propriétaire** : les Spectres et les Traps d’un réseau n’attaquent pas le pirate qui le défend ; ils attaquent les intrus.
- **Reprise d’une machine** : 1 action sur son nœud de contrôle, test de Cyber Attack de difficulté égale au Pare-feu du pirate qui la contrôle + 2. Réussi : la machine change de maître.

### Équilibre

Mesure : 6 dés, seuil 4+, 2 attaques, cible sans armure et sans Pare-feu, comme pour les [armes](rules.md#tiers).

| Tier | Script de référence            | Dégâts par tour | Arme de corps à corps du tier |
| ---- | ------------------------------ | --------------- | ----------------------------- |
| 1    | `static-jolt` × 2              | 8               | 9,3 (`combat-knife`)          |
| 2    | `feedback-surge` × 2           | 10,7            | 12 (`katana`)                 |
| 3    | `cascade-burn` (2 actions, 3+) | 12 à 14         | 16 (`monofilament-katana`)    |

- Chaque attaque de piratage coûte de la fatigue, ne touche que les cibles câblées et ne dépasse pas la portée de liaison ; en échange, elle ignore l’esquive et le couvert.
- Court-circuité coûte 2 fatigue, n’inflige aucun dégât et demande 4 réussites contre un cyborg peu implanté (Exposition 1), soit environ 6 chances sur 10 avec 6 dés.
- `static-jolt` inflige de la fatigue, pas des PV : il use la cible plus qu’il ne la blesse.
- Aucun script ne donne de bonus durable : chaque effet se repaie à chaque utilisation.

### Côté application

Description seulement ; rien n’est implémenté.

- **Carte de réseau** : nom, niveau de sécurité, seuil et niveau d’Alerte ; points de réseau liés à des cases de la carte tactique.
- **Nœud** : identifiant, nom, type, description visible, notes du MJ, difficulté, caché ou non et difficulté de découverte, appareils reliés (porte, tourelle, caméra de la carte tactique), état (ouvert, verrouillé, contrôlé), Spectre éventuel (type, niveau, Intégrité, dormant, actif ou détruit), Trap éventuel (type, niveau, caché, révélé, épuisé ou désarmé).
- **Lien** : deux nœuds. **Suivi** : position de chaque pirate, nœuds découverts et nœuds aperçus, partagés par toute l’équipe ; plusieurs réseaux par scène.
- **Préparation** : le MJ dessine la carte dans son scénario ; elle est copiée avec lui au lancement de la campagne. **À la volée** : pendant la partie, le MJ crée un réseau, ajoute, modifie ou supprime des nœuds, des liens, des Spectres et des Traps ; le niveau de sécurité remplit les valeurs par défaut.
- **Secrets du MJ** : la carte complète, les notes, les nœuds et les liens non découverts restent dans les données du MJ. Les joueurs ne reçoivent qu’une vue faite des nœuds découverts et aperçus.
- **Filtrage côté serveur** : une découverte est une commande validée par le serveur, qui écrit alors le nœud dans l’état partagé. Un nœud non découvert n’est jamais envoyé au client, même masqué.

### Points à préciser

- Valeurs à valider : bonus des modules, coût de la connexion, fatigue de Déconnecté, tables des Spectres et des Traps, Exposition, seuil de 3 Alertes.
- Une cible Court-circuitée peut-elle encore subir une attaque de piratage ? Une cible peut-elle se rendre volontairement injoignable (implants coupés) ?
- Pare-feu, PV, armure et Exposition des machines : valeurs par carte de machine, encore à écrire.
- Piratage hors combat : durée d’une intrusion, traces laissées, effacement des journaux.
- Prérequis de tier, prix en argent et coût en XP de chaque script.
- Effet d’un script de dégâts de fatigue contre une machine, qui n’a pas de fatigue.
- Sens exact d’« arme électronique » dans l’état Court-circuité.

## Scripts et techniques de piratage

**Statut : proposition.** Les scripts sont les techniques du pirate, entre l’équipement et la compétence : cartes de capacité, acquises en plus des rangs de compétence, soit **achetées** avec de l’argent, soit **programmées** avec des XP (validé). Les scripts de Cyber Attack sont les scripts d’attaque, ceux de Cyber Defense les scripts de défense. La fatigue se paie à chaque utilisation. La nature des dégâts (PV ou fatigue) est celle indiquée par le script. « Attaque de piratage » et « portée de liaison » : voir [Cibles câblées](#cibles-câblées). « Déclenchée » s’applique ici aussi à un test de piratage.

| Identifiant         | Tier | Nom                    | Spécialisation | Prérequis       | Type       | Fatigue | Effet                                                                                                                                                                                                                                |
| ------------------- | ---- | ---------------------- | -------------- | --------------- | ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `node-ping`         | 1    | Écho                   | Backdoor       | Backdoor 1      | Action     | 1       | Sonder avec +2 dés ; révèle aussi la difficulté, le Spectre et le Trap de chaque nœud lié au vôtre                                                                                                                                   |
| `quiet-knock`       | 1    | Toc discret            | Backdoor       | Backdoor 1      | Déclenchée | 1       | Quand vous ratez un test sur un nœud : cet échec n’ajoute pas d’Alerte et ne réveille pas le Spectre du nœud                                                                                                                         |
| `door-jam`          | 1    | Porte capricieuse      | Backdoor       | Backdoor 1      | Action     | 1       | Porte, serrure ou sas électronique à portée de liaison, sans passer par le réseau : test de Backdoor contre sa difficulté + 1 ; réussi : ouvert ou verrouillé, au choix                                                              |
| `implant-scan`      | 1    | Radiographie           | Backdoor       | Backdoor 1      | Action     | 1       | Cible câblée à portée de liaison : test de Backdoor de difficulté 1 + son Pare-feu ; réussi : révèle sa Charge, son Exposition, son Pare-feu et ses implants                                                                         |
| `side-channel`      | 2    | Passage dérobé         | Backdoor       | Backdoor 2      | Action     | 2       | Test de Backdoor contre la difficulté du nœud : vous vous déplacez vers un nœud lié en franchissant un Verrou fermé ou un Spectre actif ; il ne riposte pas ce tour                                                                  |
| `borrowed-eyes`     | 2    | Regard emprunté        | Backdoor       | Backdoor 2      | Action     | 2       | Attaque de piratage sans dégâts contre une caméra, un drone ou un cyborg porteur d’un implant d’Yeux ; 2 réussites : jusqu’à la fin de votre prochain tour, vous voyez ce que voit la cible et mesurez vos lignes de vue depuis elle |
| `false-credentials` | 2    | Faux identifiants      | Backdoor       | Backdoor 2      | Action     | 2       | Sur un nœud de contrôle : test de Backdoor contre sa difficulté ; réussi : jusqu’à la fin de votre prochain tour, les caméras, drones et tourelles reliés à ce nœud ne signalent ni n’attaquent vous et vos alliés                   |
| `service-tunnel`    | 3    | Tunnel de service      | Backdoor       | Backdoor 3      | 2 actions  | 3       | Test de Backdoor contre la difficulté par défaut du réseau : vous vous déplacez directement sur un nœud découvert ou aperçu de ce réseau, sans franchir les Verrous ni les Spectres du trajet, ni déclencher ses Traps               |
| `static-jolt`       | 1    | Décharge parasite      | Cyber Attack   | Cyber Attack 1  | Action     | 1       | Attaque de piratage contre une cible câblée, sans DDF ; dégâts de fatigue                                                                                                                                                            |
| `exorcism`          | 1    | Exorcisme              | Cyber Attack   | Cyber Attack 1  | Action     | 1       | Attaque contre un Spectre : +2 dés                                                                                                                                                                                                   |
| `servo-lock`        | 1    | Blocage des servos     | Cyber Attack   | Cyber Attack 1  | Action     | 1       | Attaque de piratage sans dégâts contre une cible câblée ; 2 réussites : Ralenti ; 4 réussites : Entravé à la place                                                                                                                   |
| `feedback-surge`    | 2    | Surtension             | Cyber Attack   | Cyber Attack 2  | Action     | 2       | Attaque de piratage contre une cible câblée, dégâts de PV : 2 DDF ; ⚡ +1 dégât                                                                                                                                                      |
| `induced-short`     | 2    | Court-circuit provoqué | Cyber Attack   | Cyber Attack 2  | Action     | 2       | Attaque de piratage sans dégâts contre une cible câblée ; 5 − Exposition réussites : Court-circuité                                                                                                                                  |
| `implant-lockout`   | 2    | Verrouillage d’implant | Cyber Attack   | Cyber Attack 2  | Action     | 2       | Attaque de piratage sans dégâts contre un cyborg ; 1 + tier de l’implant visé en réussites : cet implant seul est inactif jusqu’à la fin du prochain tour de la cible                                                                |
| `puppet-strings`    | 2    | Fils de marionnette    | Cyber Attack   | Cyber Attack 2  | Action     | 2       | Attaque de piratage sans dégâts contre une machine armée (tourelle, drone, robot) ; 3 réussites : elle fait immédiatement une attaque ordinaire contre la cible de votre choix                                                       |
| `cascade-burn`      | 3    | Embrasement en cascade | Cyber Attack   | Cyber Attack 3  | 2 actions  | 3       | Attaque de piratage contre un cyborg, dégâts de PV : +1 précision, 4 DDF ; ⚡ +2 dégâts ; +2 dégâts par point d’Exposition ; 5 réussites : un implant de votre choix, même sain, tombe en [panne](cyberware.md#vulnérabilité)        |
| `iron-chorus`       | 3    | Chœur de ferraille     | Cyber Attack   | Cyber Attack 3  | 2 actions  | 3       | Attaque de piratage sans dégâts, avec un jet séparé, contre chaque machine armée ennemie à portée de liaison ; 3 réussites : elle fait immédiatement une attaque ordinaire contre la cible de votre choix                            |
| `hardened-shell`    | 1    | Carapace               | Cyber Defense  | Cyber Defense 1 | Réaction   | 1       | Quand un Spectre, un Trap ou une attaque de piratage vous vise : Pare-feu +2 contre cette attaque                                                                                                                                    |
| `ground-loop`       | 1    | Mise à la masse        | Cyber Defense  | Cyber Defense 1 | Action     | 1       | Test de Cyber Defense moyen (2 réussites) : retire Court-circuité d’un allié adjacent ou d’une machine alliée adjacente                                                                                                              |
| `clean-exit`        | 1    | Sortie propre          | Cyber Defense  | Cyber Defense 1 | Réaction   | 1       | Quand vous devriez être Déconnecté : vous vous déconnectez volontairement à la place, sans action perdue ni fatigue de Déconnecté                                                                                                    |
| `trigger-lock`      | 2    | Gâchette verrouillée   | Cyber Defense  | Cyber Defense 2 | Réaction   | 2       | Quand une machine ou une arme intégrée à portée de liaison attaque : attaque de piratage sans dégâts contre elle ; son attaque perd 1 dé par réussite (minimum 1 dé)                                                                 |
| `shared-firewall`   | 2    | Pare-feu partagé       | Cyber Defense  | Cyber Defense 2 | Réaction   | 2       | Quand un allié à portée de liaison est visé par une attaque de piratage : elle subit votre Pare-feu + 1 au lieu du sien                                                                                                              |
| `backlash-trace`    | 2    | Retour de flamme       | Cyber Defense  | Cyber Defense 2 | Réaction   | 2       | Quand un Spectre vous inflige de la fatigue, des dégâts ou un état : attaque immédiate contre lui, +2 dés                                                                                                                            |
| `dead-zone`         | 3    | Zone blanche           | Cyber Defense  | Cyber Defense 3 | 2 actions  | 3       | Jusqu’au début de votre prochain tour, zone 5×5 centrée sur vous : aucune liaison sans fil ni attaque de piratage n’y entre ni n’en sort, les vôtres comprises ; une connexion par câble reste possible                              |

## Matériel de piratage

**Statut : proposition.** Le matériel de connexion est un implant : le [module de piratage](cyberware.md#module-de-piratage), dans son emplacement dédié. Les gadgets ci-dessous complètent le module ; `tap-clamp` est un [consommable](equipment.md#consommables).

| Identifiant      | Tier | Nom                 | Coût  | Effets                                                                                                                                          |
| ---------------- | ---- | ------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `tap-clamp`      | 1    | Pince de dérivation | 600   | Consommable, 1 action : fixée sur un câble ou un appareil adjacent relié à un réseau, elle y crée un point de réseau jusqu’à la fin de la scène |
| `signal-sniffer` | 1    | Renifleur de signal | 1 500 | 1 action : révèle les points de réseau et les cibles câblées à 6 cases ou moins, même derrière un mur ; ne révèle rien du réseau lui-même       |

## Exemple de réseau et scénario

**Statut : exemple, sans valeur de règle.** Les noms et les valeurs des personnages non joueurs sont inventés pour l’illustration.

### Réseau « Dépôt Halden »

Niveau de sécurité 2 : difficulté par défaut 3, Cœur 4. Carte complète, telle que le MJ la voit :

```mermaid
graph LR
  A["Accès : borne du quai"] --- R["Relais : répartiteur"]
  R --- D["Données : registre des livraisons"]
  R --- G["Défense : poste de veille (Warden 2)"]
  G --- P["Contrôle : porte blindée"]
  G --- T["Contrôle : tourelle du hall"]
  P --- T
  T --- K["Cœur : régie"]
  R -.- H["Caché : canal de maintenance"]
  H -.- K
```

| Nœud | Type     | Contenu                                                                     |
| ---- | -------- | --------------------------------------------------------------------------- |
| A    | Accès    | Borne du quai de chargement, sur la carte tactique                          |
| R    | Relais   | Rien                                                                        |
| D    | Données  | Registre des livraisons ; note du MJ : la caisse recherchée est au sous-sol |
| G    | Défense  | Warden de niveau 2 : 6 dés, Intégrité 10, Pare-feu 1                        |
| P    | Contrôle | Porte blindée entre le quai et le hall, difficulté 3                        |
| T    | Contrôle | Tourelle du hall : 8 dés, Perforant 1, 2 DDF, ⚡ +1 dégât                   |
| K    | Cœur     | Régie, difficulté 4                                                         |
| H    | Caché    | Canal de maintenance, difficulté de découverte 3 ; mène au Cœur             |

### Déroulé

**Moineau**, pirate : Mind 4, Hacking 2, Backdoor 2, Cyber Attack 2, Cyber Defense 1. Elle lance 8 dés en Backdoor et en Cyber Attack, 9 en local ; Pare-feu 1 ; fatigue maximale 10. Cartes : `exorcism`, `feedback-surge`, `induced-short`. Module : `neural-interface` (local +1 dé ; à distance, portée 6, +0 dé).

Ses alliés **Brique** (corps à corps) et **Sel** (mage) affrontent deux gardes sur le quai. Derrière la porte blindée, le hall abrite la tourelle et un garde cyborg : Charge 5, donc Exposition 1 et Dépendant ; Pare-feu 0 ; armure 2.

1. **Tour 1.** Moineau est adjacente à la borne. Action 1 : elle se connecte par câble et découvre A ; elle aperçoit R. Action 2 : elle se déplace vers R, le découvre et aperçoit D et G. Le nœud caché H n’apparaît pas. Sur le quai, Brique charge un garde et Sel en blesse un autre.
2. **Tour 2.** Action 1 : elle se déplace vers G. Le Warden est actif et bloque le passage ; elle aperçoit P et T. Action 2 : `exorcism` (1 fatigue), 9 + 2 − 1 = 10 dés : 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, soit 6 réussites et 6 dégâts ; Intégrité 10 → 4. Fin du tour : le Warden riposte avec 6 − 1 = 5 dés : 6, 4, 3, 2, 1, soit 3 réussites ; Moineau subit 3 dégâts. Brique encaisse un tir ; les gardes se replient vers la porte.
3. **Tour 3.** Action 1 : attaque brute, gratuite, 9 − 1 = 8 dés : 6, 5, 5, 4, 3, 3, 2, 1, soit 5 réussites ; le Warden est détruit. Action 2 : elle se déplace vers P et le découvre. Un garde franchit la porte blindée et la referme ; Sel met l’autre hors de combat.
4. **Tour 4.** Action 1 : test de Backdoor sur P, difficulté 3 : 6, 5, 4, 3, 3, 2, 2, 1, 1, soit 4 réussites ; la porte blindée s’ouvre. Action 2 : elle se déplace vers T, le découvre et aperçoit K. Brique et Sel entrent dans le hall ; la tourelle tire sur Brique, le garde cyborg vient au contact.
5. **Tour 5.** Action 1 : test de Cyber Attack sur T, difficulté 3 : 6, 5, 4, 4, 3, 2, 2, 1, 1, soit 5 réussites ; la tourelle est contrôlée. Action 2 : Moineau la fait tirer sur le garde replié (esquive 1, armure 2) : 8 − 1 = 7 dés : 6, 5, 4, 4, 3, 2, 1, soit 5 réussites ; DDF : 5, 2, soit 1 éclair ; 5 + 1 − 1 d’armure restante = 5 dégâts. Déjà blessé, le garde s’effondre.
6. **Tour 6.** Le garde cyborg est à 5 cases de Moineau, en ligne de vue par la porte ouverte. Action 1 : `feedback-surge` (2 fatigue), à distance donc 8 dés : 6, 5, 4, 4, 3, 3, 2, 2, soit 5 réussites ; DDF : 6, 3, soit 2 éclairs ; Perforant 1 par l’Exposition ; 5 + 2 − 1 = 6 dégâts. Action 2 : `induced-short` (2 fatigue), il faut 5 − 1 = 4 réussites, 8 dés : 6, 5, 5, 4, 3, 2, 2, 1, soit 5 réussites. Le garde est Court-circuité et, parce qu’il est Dépendant, Ralenti : ses bras renforcés et sa lame rétractable sont inactifs. Brique l’achève. Moineau finit à 5 fatigue sur 10.

À la fin, les joueurs voient A, R, G, P et T découverts, D et K aperçus. Ils ignorent l’existence de H et le contenu de D : ces données ne leur ont jamais été envoyées.

### Réseau créé à la volée

Les joueurs décident de pirater la barrière d’un parking que le scénario ne prévoyait pas. Le MJ saisit en quelques secondes :

| Champ  | Saisie du MJ                                                                           |
| ------ | -------------------------------------------------------------------------------------- |
| Réseau | « Parking Orme », niveau de sécurité 1 (difficulté 2, valeurs par défaut)              |
| Nœud 1 | Accès, « Borne de paiement », lié à la borne de la carte tactique                      |
| Nœud 2 | Contrôle, « Barrière et caméras », lié à 1                                             |
| Nœud 3 | Données, « Journal des plaques », lié à 1 ; note du MJ : le fourgon est sorti à 2 h 14 |

- **À la connexion**, les joueurs voient le nœud « Borne de paiement » et deux nœuds aperçus, de type Contrôle et Données, sans nom ni contenu.
- **En entrant sur le nœud 3**, ils voient son nom et sa difficulté. La note du MJ ne leur parvient que si le test réussit, et seulement si le MJ la révèle.
- **En cours d’intrusion**, le MJ ajoute un Stalker de niveau 1, dormant, sur le nœud 3, puis un nœud 4 caché, lié à 2. Les joueurs ne voient ni l’un ni l’autre tant qu’ils ne les ont pas découverts.
