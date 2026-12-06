# Implants cybernétiques

**Statut : règles et cartes proposées, à valider par le créateur.** Voir les [règles d’équipement](rules.md#9-équipement-et-inventaire), la [magie](rules.md#magie), le [piratage](rules.md#piratage), les [états](rules.md#autres-états) et les [tiers](rules.md#tiers).

Notation : identique à celle des [équipements](equipment.md). ⚡ = un éclair dépensé ; portée en cases de 2 m ; coût en argent dans la monnaie du jeu (nom à définir).

## Règles proposées

**Statut : proposition.** Aucune de ces règles n’est validée. Les mots-clés et les états sont ceux de [equipment.md](equipment.md#mots-clés) et de [rules.md](rules.md#autres-états).

### Emplacements

Un implant est une carte greffée dans un **emplacement** du corps. Un emplacement plein n’accepte un nouvel implant qu’après un retrait.

| Emplacement        | Implants        | Domaine                                     |
| ------------------ | --------------- | ------------------------------------------- |
| Tête               | 2               | Interface, calcul, piratage                 |
| Yeux               | 2               | Vision                                      |
| Oreilles           | 2               | Ouïe, équilibre                             |
| Système nerveux    | 1               | Réflexes, initiative                        |
| Torse              | 2               | Organes, survie                             |
| Bras               | 2 (1 par bras)  | Force, armes intégrées                      |
| Jambes             | 2 (1 par jambe) | Déplacement                                 |
| Peau               | 1               | Protection, apparence, infiltration         |
| Module de piratage | 1 (Charge 1)    | Connexion aux réseaux et aux cibles câblées |

### Charge et Essence

- Chaque implant a une **Charge** (1 à 3). La Charge du personnage est la somme des Charges de ses implants.
- **Essence = 6** pour tout personnage (validé). **Essence restante** = 6 − Charge.
- L’Essence restante n’est jamais négative : à 0, le personnage meurt ou sombre dans un état végétatif (validé). Aucune pose ne peut donc porter la Charge au-delà de **5**.
- **Dépendant** (Charge 4 ou 5, plus de la moitié de l’Essence) : quand le personnage est Court-circuité, il est aussi Ralenti.

### Implants et magie

- **Magic ne dépasse jamais l’Essence restante** (validé), c’est-à-dire Essence − Charge. Un mage avec Magic 4 et 3 points de Charge n’utilise que Magic 3.
- Un mage peut donc s’implanter, mais chaque point de Charge au-delà de 6 − Magic lui coûte un point de Magic effectif, et donc l’accès aux sorts quand il passe sous 3 ou 2. Le Magic acheté n’est pas perdu : il redevient utilisable si un implant est retiré.

### Installation et retrait

- **Clinique** : la pose coûte 20 % du prix de l’implant et réussit toujours.
- **Charcudoc** : la pose coûte 5 % du prix ; le patient fait un test de Grit dont la difficulté est le tier de l’implant. Raté : l’implant devient défectueux et la convalescence double.
- **Convalescence** : autant de jours que le tier de l’implant. Pendant ce délai, l’implant est inactif et le personnage subit −1 dé.
- **Retrait** : en clinique, pour 10 % du prix, avec la même convalescence. La Charge est libérée à la fin de la convalescence.
- **Seconde main** : prix divisé par 2, Charge +1 (sauf le module de piratage, toujours de Charge 1).
- **Défectueux** : prix divisé par 4 ; l’implant est sujet aux pannes (voir ci-dessous). Une clinique le remet en état pour la moitié de son prix.
- Ces deux remises ne se cumulent pas. Les frais de pose, de retrait et de remise en état se calculent toujours sur le prix catalogue.

### Vulnérabilité

- **Court-circuité** : tous les implants sont inactifs, bonus d’attribut et armes intégrées compris. Le personnage recalcule ses statistiques dérivées pendant l’état ; ses PV et sa fatigue actuels ne changent pas.
- **Piratage d’un implant** : un pirate équipé d’un [module de piratage](#module-de-piratage) attaque avec ses scripts un cyborg en ligne de vue et à portée de liaison. Plus la Charge est élevée, plus la cible est exposée : Exposition = Charge / 3. Couper un implant seul (`implant-lockout`) demande 1 + tier de l’implant en réussites : il est inactif jusqu’à la fin du prochain tour de sa cible. Voir [hacking.md](hacking.md#cibles-câblées).
- **Panne** : seuls les implants défectueux tombent en panne, sauf effet contraire explicite (`cascade-burn`). Un implant défectueux tombe en panne quand son porteur obtient un 1 sur un DDF d’une attaque qui l’utilise, quand il obtient un 1 sur 1d6 lancé à chaque activation d’un implant sans DDF, ou quand il devient Court-circuité. Un implant toujours actif (bonus d’attribut, vision…) lance ce 1d6 au début de chaque combat. Une panne pendant une attaque n’annule pas l’attaque en cours : l’implant est inactif ensuite.
- Un implant en panne reste inactif jusqu’à sa réparation, hors combat : chez un spécialiste, ou par le porteur ou un allié avec un test d’électronique et du temps (validé ; compétence, difficulté et durée à définir).

### Armes intégrées

- Une arme intégrée occupe une place d’arme à une main dans un [set d’armes](rules.md#sets-darmes) ; elle suit les règles des armes et des styles de combat.
- Elle ne peut pas être Désarmée. Comme tout implant, elle est inactive tant que son porteur est Court-circuité.

### Cartes et progression

- Un implant est une carte, avec un tier et un prix. Sa limite de cartes est donnée par les emplacements et l’Essence, pas par une limite propre.
- Un implant s’achète avec de l’argent, jamais avec des XP.
- Un implant qui donne +1 à un attribut s’ajoute sans limite : les attributs n’ont pas de plafond (validé).
- À la création, un implant payé avec l’argent de départ est déjà posé, sans frais de pose ni convalescence.

### Points à préciser

- Valeurs à valider : Charges par tier, seuil Dépendant, taux de pose.
- Durée du jour de convalescence à l’échelle d’une campagne ; soins qui l’abrègent.
- Réparation d’un implant en panne : compétence du test d’électronique (Engineering est encore une proposition), difficulté, durée et coût chez un spécialiste.
- Revente d’un implant retiré ; implants illégaux et détection par scanner.
- Implants des personnages non joueurs et des invocations ; implants et métatypes.

## Module de piratage

**Statut : proposition** (l’emplacement est validé). Un personnage n’a qu’un module, toujours de **Charge 1**, quel que soit son tier. Sans module, il ne peut pas pirater. Le module indique ses modes de connexion ; le bonus à distance est toujours inférieur d’au moins 1 au bonus local. Voir le [piratage](hacking.md#connexion).

| Identifiant         | Tier | Nom                   | Emplacement        | Coût   | Charge | Effets                                                                                                                                                                                     |
| ------------------- | ---- | --------------------- | ------------------ | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `data-jack`         | 1    | Port de données       | Module de piratage | 1 500  | 1      | Local : +1 dé ; pas de connexion à distance                                                                                                                                                |
| `subdermal-antenna` | 1    | Antenne sous-cutanée  | Module de piratage | 2 500  | 1      | Local : +0 dé ; à distance : portée 3, −1 dé                                                                                                                                               |
| `neural-interface`  | 2    | Interface neurale     | Module de piratage | 8 000  | 1      | Local : +1 dé ; à distance : portée 6, +0 dé                                                                                                                                               |
| `integrated-deck`   | 2    | Console intégrée      | Module de piratage | 12 000 | 1      | Local : +2 dés ; se connecter en local ne coûte aucune action ; pas de connexion à distance                                                                                                |
| `longwave-core`     | 3    | Noyau à ondes longues | Module de piratage | 35 000 | 1      | Local : +2 dés ; à distance : portée 15, +1 dé ; ligne de vue non requise contre une cible Marquée                                                                                         |
| `mirror-core`       | 3    | Noyau miroir          | Module de piratage | 45 000 | 1      | Local : +1 dé ; à distance : portée 8, +0 dé ; une fois par combat, Réaction : quand vous devriez être Déconnecté, vous restez connecté sur le nœud d’accès, sans action perdue ni fatigue |

## Catalogue

**Statut : proposition.** Trois implants donnent +1 à un attribut : `logic-coprocessor` (Mind), `synaptic-tuning` (Finesse) et `reinforced-arms` (Muscle). Leur Charge est de 3, au lieu de 2 pour un implant de tier 2. `dermal-weave` est le seul implant qui donne de l’armure.

### Tête

| Identifiant         | Tier | Nom                  | Emplacement | Coût   | Charge | Effets                                                                                                                                                  |
| ------------------- | ---- | -------------------- | ----------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logic-coprocessor` | 2    | Coprocesseur logique | Tête        | 15 000 | 3      | Mind +1                                                                                                                                                 |
| `split-mind`        | 3    | Double conscience    | Tête        | 60 000 | 3      | Une fois par tour, 2 fatigue : le porteur gagne 1 point d’action utilisable uniquement sur le réseau, pour se déplacer vers un nœud ou agir sur un nœud |

### Yeux

| Identifiant           | Tier | Nom                     | Emplacement | Coût   | Charge | Effets                                                                                                                                                                                                                                                 |
| --------------------- | ---- | ----------------------- | ----------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `zoom-optics`         | 1    | Optiques à zoom         | Yeux        | 1 000  | 1      | +1 dé aux tests de Perception visuels au-delà de 10 cases                                                                                                                                                                                              |
| `recorder-eye`        | 1    | Œil enregistreur        | Yeux        | 2 000  | 1      | Enregistre ce que voit le porteur et peut le transmettre en direct à un allié connecté                                                                                                                                                                 |
| `broad-spectrum-eyes` | 2    | Yeux à spectre large    | Yeux        | 9 000  | 2      | Vision nocturne et vision thermique                                                                                                                                                                                                                    |
| `deep-scan-eyes`      | 3    | Yeux à balayage profond | Yeux        | 45 000 | 3      | 1 action, 2 fatigue : jusqu’à la fin de son tour, le porteur voit à travers les murs et les portes d’1 case d’épaisseur au plus, à 10 cases ou moins ; les personnages vus ainsi ne sont pas Cachés pour lui ; les murs bloquent toujours les attaques |

### Oreilles

| Identifiant             | Tier | Nom                         | Emplacement | Coût   | Charge | Effets                                                                                                                                                                       |
| ----------------------- | ---- | --------------------------- | ----------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `amplified-hearing`     | 1    | Ouïe amplifiée              | Oreilles    | 800    | 1      | +1 dé aux tests de Perception auditifs ; le porteur entend un chuchotement à 10 cases ou moins                                                                               |
| `balance-gyro`          | 2    | Gyroscope d’oreille interne | Oreilles    | 6 000  | 2      | Se relever quand on est À terre ne coûte aucune action                                                                                                                       |
| `voice-stress-analyzer` | 2    | Analyseur de stress vocal   | Oreilles    | 7 000  | 2      | +2 dés aux tests de Perception pour déceler un mensonge dans une voix entendue                                                                                               |
| `echo-mapper`           | 3    | Cartographe d’échos         | Oreilles    | 40 000 | 3      | Le porteur perçoit par l’ouïe tout ce qui se trouve à 6 cases ou moins : dans ce rayon, il ignore Aveuglé, l’obscurité et la fumée, et aucun personnage n’est Caché pour lui |

### Système nerveux

| Identifiant          | Tier | Nom                 | Emplacement     | Coût   | Charge | Effets                                                                                                                           |
| -------------------- | ---- | ------------------- | --------------- | ------ | ------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `reflex-trigger`     | 1    | Déclencheur réflexe | Système nerveux | 2 500  | 1      | +1 à l’Initiative                                                                                                                |
| `wired-reflexes`     | 2    | Réflexes câblés     | Système nerveux | 10 000 | 2      | Une fois par tour, 1 fatigue : le porteur récupère son point de réaction dépensé                                                 |
| `synaptic-tuning`    | 2    | Affinage synaptique | Système nerveux | 15 000 | 3      | Finesse +1                                                                                                                       |
| `borrowed-time-node` | 3    | Nœud d’anticipation | Système nerveux | 70 000 | 3      | Au début de son tour, 2 fatigue : le porteur gagne 1 point d’action ce tour et devient Sonné ; inutilisable tant qu’il est Sonné |

### Torse

| Identifiant       | Tier | Nom               | Emplacement | Coût   | Charge | Effets                                                                                                                                                                                                                       |
| ----------------- | ---- | ----------------- | ----------- | ------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `toxin-filter`    | 1    | Filtre à toxines  | Torse       | 1 200  | 1      | Empoisonné prend fin à la fin du prochain tour du porteur, sans soin                                                                                                                                                         |
| `clot-pump`       | 1    | Pompe à coagulant | Torse       | 1 000  | 1      | Saignement baisse de 2 niveaux par tour au lieu de 1                                                                                                                                                                         |
| `auxiliary-heart` | 2    | Cœur auxiliaire   | Torse       | 12 000 | 2      | Une fois par combat : quand le porteur devrait tomber inconscient, il reste conscient jusqu’à la fin de son prochain tour ; s’il n’a pas été soigné d’ici là, il s’effondre                                                  |
| `stasis-core`     | 3    | Noyau de stase    | Torse       | 50 000 | 3      | Quand le porteur devrait mourir, il entre en stase à la place : inconscient, il ne subit plus aucun dégât et ne peut être ranimé qu’en clinique ; la stase tient 24 heures, puis il meurt ; le noyau est détruit après usage |

### Bras

| Identifiant         | Tier | Nom                   | Emplacement | Coût   | Charge | Effets                                                                                                                                                                                                                                                                               |
| ------------------- | ---- | --------------------- | ----------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `retractable-blade` | 1    | Lame rétractable      | Bras        | 1 500  | 1      | Arme intégrée : Blades, contact, 1 DDF ; Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1                                                                                                                                                                                                |
| `grip-servo`        | 1    | Poigne asservie       | Bras        | 800    | 1      | +2 dés au test pour résister à un Désarmement                                                                                                                                                                                                                                        |
| `forearm-gun`       | 2    | Pistolet d’avant-bras | Bras        | 7 000  | 2      | Arme intégrée : Pistols, portée 8, 2 DDF ; Dissimulable ; ⚡ +1 dégât                                                                                                                                                                                                                |
| `reinforced-arms`   | 2    | Bras renforcés        | Bras        | 14 000 | 3      | Muscle +1                                                                                                                                                                                                                                                                            |
| `cable-arm`         | 3    | Bras à câble          | Bras        | 30 000 | 3      | 1 action, 2 fatigue, au choix : le porteur se hisse jusqu’à un point d’ancrage en ligne de vue à 8 cases ou moins, sans provoquer d’attaque d’opportunité ; ou il fait une attaque sans dégâts (Whips, portée 8) : 2 réussites, la cible est tirée sur une case adjacente au porteur |
| `ram-fist`          | 3    | Poing-bélier          | Bras        | 35 000 | 3      | Arme intégrée : Unarmed, contact, 5 DDF ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre ; 1 action, 2 fatigue : défonce une porte, une cloison ou une serrure non blindée adjacente, sans test                                                                                  |

### Jambes

| Identifiant      | Tier | Nom                | Emplacement | Coût   | Charge | Effets                                                                                                                                                                               |
| ---------------- | ---- | ------------------ | ----------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `spring-heels`   | 1    | Talons à ressort   | Jambes      | 1 800  | 1      | Pendant un déplacement, le porteur franchit sans test un obstacle ou un vide de 2 cases au plus                                                                                      |
| `sprint-pistons` | 2    | Pistons de course  | Jambes      | 6 000  | 2      | 1 fatigue : une action de déplacement donne +2 points de déplacement                                                                                                                 |
| `blur-legs`      | 3    | Jambes fulgurantes | Jambes      | 40 000 | 3      | 2 fatigue : ce tour, une seule action de déplacement suffit pour bénéficier du Sprint (−1 en précision pour les attaques qui visent le porteur, jusqu’au début de son prochain tour) |

### Peau

| Identifiant        | Tier | Nom                  | Emplacement | Coût   | Charge | Effets                                                                                                                                                 |
| ------------------ | ---- | -------------------- | ----------- | ------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `chroma-skin`      | 1    | Peau chromatique     | Peau        | 2 000  | 1      | 1 action : change de teinte, de motifs et de tatouages ; reconnaître le porteur à sa seule apparence demande un test de Perception moyen (2 réussites) |
| `dermal-weave`     | 2    | Derme tressé         | Peau        | 15 000 | 3      | Armure 1, cumulée avec l’armure portée (seul bonus d’armure du jeu) ; Encombrante ; visible                                                            |
| `pheromone-glands` | 2    | Glandes à phéromones | Peau        | 8 000  | 2      | +1 dé aux tests d’Influence face à un interlocuteur à 2 cases ou moins                                                                                 |
| `null-skin`        | 3    | Derme d’effacement   | Peau        | 55 000 | 3      | Caméras, capteurs, drones, tourelles et scanners ne détectent ni le porteur ni ce qu’il porte ; les êtres vivants le voient normalement                |
