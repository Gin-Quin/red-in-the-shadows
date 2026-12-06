# Cyberware

Les implants cybernétiques s’achètent avec de l’argent et se greffent à un emplacement précis du corps. Les XP ne permettent pas d’en acheter.

## Emplacements

Un implant occupe un **emplacement** du corps. Un emplacement plein n’accepte un nouvel implant qu’après un retrait.

| Emplacement       | Implants                  | Domaine                                                     |
| ----------------- | ------------------------- | ----------------------------------------------------------- |
| Tête              | 1, ou un casque           | Interface, calcul, hacking ; système nerveux, réflexes      |
| Yeux              | 1                         | Vision                                                      |
| Torse             | 1                         | Organes, survie ; peau, protection, apparence, infiltration |
| Bras              | 1                         | Force, armes intégrées                                      |
| Jambes            | 1, ou une paire de bottes | Déplacement                                                 |
| Module de hacking | 1 (Charge 1)              | Connexion aux réseaux et aux cibles câblées                 |

Les emplacements disponibles et l’Essence déterminent combien d’implants un personnage peut porter.

## Charge et Essence

- Chaque implant a une **Charge** (1 à 3). La Charge du personnage est la somme des Charges de ses implants.
- **Essence = 6** pour tout personnage. **Essence restante = 6 − Charge.**
- L’Essence restante n’est jamais négative : à 0, le personnage meurt ou sombre dans un état végétatif. Aucune pose ne peut donc porter la Charge au-delà de **5**.
- **Dépendant** (Charge 4 ou 5) : quand le personnage est Court-circuité, il est aussi Ralenti.

## Implants et magie

- **Magic ne dépasse jamais l’Essence restante.** Un mage avec Magic 4 et 3 points de Charge n’utilise que Magic 3.
- Chaque point de Charge au-delà de 6 − Magic coûte donc un point de Magic utilisable, et l’accès aux sorts quand il passe sous 3 ou 2.
- Le Magic acheté n’est pas perdu : il redevient utilisable si un implant est retiré.

## Installation et retrait

- **Clinique** : la pose coûte 20 % du prix de l’implant et réussit toujours.
- **Charcudoc** : la pose coûte 5 % du prix. Le patient fait un test de Grit dont la difficulté est le tier de l’implant. Raté : l’implant devient défectueux et la convalescence double.
- **Convalescence** : autant de jours que le tier de l’implant. Pendant ce délai, l’implant est inactif et le personnage subit −1 dé.
- **Retrait** : en clinique, pour 10 % du prix, avec la même convalescence. La Charge est libérée à la fin de la convalescence.
- **Seconde main** : prix divisé par 2, Charge +1 (sauf le module de hacking, toujours de Charge 1).
- **Défectueux** : prix divisé par 4 ; l’implant est sujet aux [pannes](#vulnerabilite). Une clinique le remet en état pour la moitié de son prix.
- Ces deux remises ne se cumulent pas. Les frais de pose, de retrait et de remise en état se calculent toujours sur le prix catalogue.
- À la création, un implant payé avec l’argent de départ est déjà posé, sans frais de pose ni convalescence.

## Vulnérabilité

- **Court-circuité** : tous les implants sont inactifs, bonus d’attribut et armes intégrées compris. Le personnage recalcule ses statistiques dérivées pendant l’état ; ses PV et sa fatigue actuels ne changent pas.
- **Hacking** : un pirate peut attaquer un cyborg avec ses scripts. Plus la Charge est élevée, plus la cible est exposée : **Exposition = Charge / 3**. Voir [Cibles câblées](hacking#cibles-cablees).
- **Panne** : seuls les implants défectueux tombent en panne, sauf effet contraire (`cascade-burn`). Un implant défectueux tombe en panne :
  - quand son porteur obtient un 1 sur un dé d’effet d’une attaque qui l’utilise ;
  - quand il obtient un 1 sur 1d6, lancé à chaque activation d’un implant sans dés d’effets ;
  - quand il devient Court-circuité.
- Un implant toujours actif (bonus d’attribut, vision…) lance ce 1d6 au début de chaque combat.
- Une panne pendant une attaque n’annule pas l’attaque en cours : l’implant est inactif ensuite.
- Un implant en panne reste inactif jusqu’à sa réparation, hors combat : chez un spécialiste, ou par le porteur ou un allié avec un test d’électronique et du temps.

## Armes intégrées

- Une arme intégrée occupe une place d’arme à une main dans un [set d’armes](equipement#sets-d-armes). Elle suit les règles des armes et des styles de combat.
- Elle ne peut pas être Désarmée.
- Comme tout implant, elle est inactive tant que son porteur est Court-circuité.

## Attributs et armure

- Un implant qui donne +1 à un attribut s’ajoute sans limite : les attributs n’ont pas de plafond.
- Trois implants donnent +1 à un attribut : `logic-coprocessor` (Mind), `synaptic-tuning` (Finesse) et `reinforced-arms` (Muscle).
- `dermal-weave` est le seul implant qui donne de l’armure.

## Module de hacking

Sans module, aucun [hacking](hacking). Un personnage n’a qu’un module, toujours de **Charge 1**, quel que soit son tier. Le module indique ses modes de [connexion](hacking#connexion) ; le bonus à distance est toujours inférieur d’au moins 1 au bonus local.

| Identifiant         | Tier | Nom                   | Coût   | Charge | Effets                                                                                                                                                                                     |
| ------------------- | ---- | --------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `data-jack`         | 1    | Port de données       | 1 500  | 1      | Local : +1 dé ; pas de connexion à distance                                                                                                                                                |
| `subdermal-antenna` | 1    | Antenne sous-cutanée  | 2 500  | 1      | Local : +0 dé ; à distance : portée 3, −1 dé                                                                                                                                               |
| `neural-interface`  | 2    | Interface neurale     | 8 000  | 1      | Local : +1 dé ; à distance : portée 6, +0 dé                                                                                                                                               |
| `integrated-deck`   | 2    | Console intégrée      | 12 000 | 1      | Local : +2 dés ; se connecter en local ne coûte aucune action ; pas de connexion à distance                                                                                                |
| `longwave-core`     | 3    | Noyau à ondes longues | 35 000 | 1      | Local : +2 dés ; à distance : portée 15, +1 dé ; ligne de vue non requise contre une cible Marquée                                                                                         |
| `mirror-core`       | 3    | Noyau miroir          | 45 000 | 1      | Local : +1 dé ; à distance : portée 8, +0 dé ; une fois par combat, Réaction : quand vous devriez être Déconnecté, vous restez connecté sur le nœud d’accès, sans action perdue ni fatigue |

## Catalogue

### Tête

Y compris les implants du système nerveux.

| Identifiant          | Tier | Nom                  | Coût   | Charge | Effets                                                                                                                                                  |
| -------------------- | ---- | -------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logic-coprocessor`  | 2    | Coprocesseur logique | 15 000 | 3      | Mind +1                                                                                                                                                 |
| `split-mind`         | 3    | Double conscience    | 60 000 | 3      | Une fois par tour, 2 fatigue : le porteur gagne 1 point d’action utilisable uniquement sur le réseau, pour se déplacer vers un nœud ou agir sur un nœud |
| `reflex-trigger`     | 1    | Déclencheur réflexe  | 2 500  | 1      | +1 à l’Initiative                                                                                                                                       |
| `wired-reflexes`     | 2    | Réflexes câblés      | 10 000 | 2      | Une fois par tour, 1 fatigue : le porteur récupère son point de réaction dépensé                                                                        |
| `synaptic-tuning`    | 2    | Affinage synaptique  | 15 000 | 3      | Finesse +1                                                                                                                                              |
| `borrowed-time-node` | 3    | Nœud d’anticipation  | 70 000 | 3      | Au début de son tour, 2 fatigue : le porteur gagne 1 point d’action ce tour et devient Sonné ; inutilisable tant qu’il est Sonné                        |

### Yeux

| Identifiant           | Tier | Nom                     | Coût   | Charge | Effets                                                                                                                                                                                                                                                 |
| --------------------- | ---- | ----------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `zoom-optics`         | 1    | Optiques à zoom         | 1 000  | 1      | +1 dé aux tests de Perception visuels au-delà de 10 cases                                                                                                                                                                                              |
| `recorder-eye`        | 1    | Œil enregistreur        | 2 000  | 1      | Enregistre ce que voit le porteur et peut le transmettre en direct à un allié connecté                                                                                                                                                                 |
| `broad-spectrum-eyes` | 2    | Yeux à spectre large    | 9 000  | 2      | Vision nocturne et vision thermique                                                                                                                                                                                                                    |
| `deep-scan-eyes`      | 3    | Yeux à balayage profond | 45 000 | 3      | 1 action, 2 fatigue : jusqu’à la fin de son tour, le porteur voit à travers les murs et les portes d’1 case d’épaisseur au plus, à 10 cases ou moins ; les personnages vus ainsi ne sont pas Cachés pour lui ; les murs bloquent toujours les attaques |

### Torse

Y compris les implants de la peau.

| Identifiant        | Tier | Nom                  | Coût   | Charge | Effets                                                                                                                                                                                                                       |
| ------------------ | ---- | -------------------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `toxin-filter`     | 1    | Filtre à toxines     | 1 200  | 1      | Empoisonné prend fin à la fin du prochain tour du porteur, sans soin                                                                                                                                                         |
| `clot-pump`        | 1    | Pompe à coagulant    | 1 000  | 1      | Saignement baisse de 2 niveaux par tour au lieu de 1                                                                                                                                                                         |
| `auxiliary-heart`  | 2    | Cœur auxiliaire      | 12 000 | 2      | Une fois par combat : quand le porteur devrait tomber inconscient, il reste conscient jusqu’à la fin de son prochain tour ; s’il n’a pas été soigné d’ici là, il s’effondre                                                  |
| `stasis-core`      | 3    | Noyau de stase       | 50 000 | 3      | Quand le porteur devrait mourir, il entre en stase à la place : inconscient, il ne subit plus aucun dégât et ne peut être ranimé qu’en clinique ; la stase tient 24 heures, puis il meurt ; le noyau est détruit après usage |
| `chroma-skin`      | 1    | Peau chromatique     | 2 000  | 1      | 1 action : change de teinte, de motifs et de tatouages ; reconnaître le porteur à sa seule apparence demande un test de Perception moyen (2 réussites)                                                                       |
| `dermal-weave`     | 2    | Derme tressé         | 15 000 | 3      | Armure 1, cumulée avec l’armure portée (seul bonus d’armure du jeu) ; Encombrante ; visible                                                                                                                                  |
| `pheromone-glands` | 2    | Glandes à phéromones | 8 000  | 2      | +1 dé aux tests d’Influence face à un interlocuteur à 2 cases ou moins                                                                                                                                                       |
| `null-skin`        | 3    | Derme d’effacement   | 55 000 | 3      | Caméras, capteurs, drones, tourelles et scanners ne détectent ni le porteur ni ce qu’il porte ; les êtres vivants le voient normalement                                                                                      |

### Bras

| Identifiant         | Tier | Nom                   | Coût   | Charge | Effets                                                                                                                                                                                                                                                                               |
| ------------------- | ---- | --------------------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `retractable-blade` | 1    | Lame rétractable      | 1 500  | 1      | Arme intégrée : Blades, contact, 1 dé d’effet ; Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1                                                                                                                                                                                         |
| `grip-servo`        | 1    | Poigne asservie       | 800    | 1      | +2 dés au test pour résister à un Désarmement                                                                                                                                                                                                                                        |
| `forearm-gun`       | 2    | Pistolet d’avant-bras | 7 000  | 2      | Arme intégrée : Pistols, portée 8, 2 dés d’effets ; Dissimulable ; ⚡ +1 dégât                                                                                                                                                                                                       |
| `reinforced-arms`   | 2    | Bras renforcés        | 14 000 | 3      | Muscle +1                                                                                                                                                                                                                                                                            |
| `cable-arm`         | 3    | Bras à câble          | 30 000 | 3      | 1 action, 2 fatigue, au choix : le porteur se hisse jusqu’à un point d’ancrage en ligne de vue à 8 cases ou moins, sans provoquer d’attaque d’opportunité ; ou il fait une attaque sans dégâts (Whips, portée 8) : 2 réussites, la cible est tirée sur une case adjacente au porteur |
| `ram-fist`          | 3    | Poing-bélier          | 35 000 | 3      | Arme intégrée : Unarmed, contact, 5 dés d’effets ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre ; 1 action, 2 fatigue : défonce une porte, une cloison ou une serrure non blindée adjacente, sans test                                                                         |

### Jambes

| Identifiant      | Tier | Nom                | Coût   | Charge | Effets                                                                                                                                                                               |
| ---------------- | ---- | ------------------ | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `spring-heels`   | 1    | Talons à ressort   | 1 800  | 1      | Pendant un déplacement, le porteur franchit sans test un obstacle ou un vide de 2 cases au plus                                                                                      |
| `sprint-pistons` | 2    | Pistons de course  | 6 000  | 2      | 1 fatigue : une action de déplacement donne +2 points de déplacement                                                                                                                 |
| `blur-legs`      | 3    | Jambes fulgurantes | 40 000 | 3      | 2 fatigue : ce tour, une seule action de déplacement suffit pour bénéficier du Sprint (−1 en précision pour les attaques qui visent le porteur, jusqu’au début de son prochain tour) |
