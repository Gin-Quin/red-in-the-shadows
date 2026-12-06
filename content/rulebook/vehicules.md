# Véhicules

<!-- Généré depuis content/catalogs/vehicles.ts ; ne pas éditer ce fichier. -->

Motos, voitures, blindés et appareils volants. Conduire repose sur **Finesse** et sur la compétence **Piloting**.

## Profil d’un véhicule

| Caractéristique | Rôle                                                              |
| --------------- | ----------------------------------------------------------------- |
| Taille          | Cases occupées sur la carte : largeur × longueur                  |
| Vitesse         | Points de déplacement donnés par une action [Conduire](#conduire) |
| Maniabilité     | Dés ajoutés ou retirés aux [tests de pilotage](#test-de-pilotage) |
| Armure          | Se retire des dégâts subis par le véhicule                        |
| PV              | Points de vie du véhicule. Voir [Avaries](#avaries)               |
| Passagers       | Places à bord, en plus du pilote                                  |
| Prix            | « — » : le véhicule ne s’achète pas                               |

Un véhicule est une machine : [cible câblée](hacking#vocabulaire), Métal 10, **Pare-feu = Tier − 1**. Voir [Pirater un véhicule](#pirater-un-vehicule).

## Conduire

- **Monter ou descendre** : 1 action, depuis ou vers une case adjacente au véhicule. Changer de place à bord coûte aussi 1 action.
- **Conduire** : 1 action du pilote. Le véhicule reçoit autant de points de déplacement que sa Vitesse et les dépense comme un personnage, [diagonales](combat#deplacement) comprises. Il se déplace pendant le tour de son pilote.
- **En mouvement** : un véhicule est en mouvement si son pilote a utilisé Conduire à son dernier tour. Sinon, il est à l’arrêt.
- **Pleine vitesse** : 2 actions Conduire dans le même tour. Jusqu’au début du prochain tour du pilote, les attaques qui visent le véhicule ou ses occupants subissent −1 en précision, comme contre un [sprint](combat#actions-defensives).
- Un véhicule ne traverse ni un obstacle, ni un autre véhicule, ni un personnage : il s’arrête ou il [percute](#percuter-et-accidents).
- Les passagers jouent à leur propre tour, avec leurs 2 actions.

### Test de pilotage

**Dés = Finesse + Piloting + Maniabilité − malus.**

Conduire normalement ne demande aucun test. Une manœuvre risquée demande un [test](competences#faire-un-test) dont le MJ fixe la difficulté.

| Manœuvre                                                                            | Difficulté                   |
| ----------------------------------------------------------------------------------- | ---------------------------- |
| Virage serré, freinage d’urgence, chaussée glissante                                | Moyenne (2 réussites)        |
| Passer entre deux obstacles, sauter un tremplin, rouler hors route à pleine vitesse | Difficile (3 réussites)      |
| Dévaler un escalier, voler entre deux immeubles                                     | Très difficile (4 réussites) |

- **Réussi** : la manœuvre passe.
- **Raté** : le véhicule s’arrête sur place et perd le reste de ses points de déplacement.
- **Aucune réussite** : [accident](#percuter-et-accidents).

## Attaquer un véhicule

Un véhicule se vise comme un personnage, avec une esquive de 0. **Dégâts = Réussites + Bonus des éclairs − Armure du véhicule.**

Un véhicule ignore les [états](combat#etats), sauf **En feu**, **Ralenti** (Vitesse divisée par 2), **Marqué** et **Court-circuité**.

### Avaries

Les seuils se calculent comme les [blessures](combat#blessures) : sur les PV maximum, arrondis à l’inférieur, sans cumul.

| PV perdus | Conséquence                                                        |
| --------- | ------------------------------------------------------------------ |
| ⅓         | Avarie légère : −1 dé aux tests de pilotage                        |
| ⅔         | Avarie grave : −2 dés aux tests de pilotage, Vitesse divisée par 2 |
| 3/3       | Épave                                                              |

- **Épave** : le véhicule ne roule plus et ses armes montées sont hors d’usage. S’il était en mouvement, ses occupants subissent les dégâts d’un [accident](#percuter-et-accidents) ; en vol, il [s’écrase](#appareils-volants).
- **Réparation** : les PV d’un véhicule ne reviennent pas seuls. Il se répare hors combat, en atelier. Coût et durée : à définir.

### Occupants

- **Véhicule fermé** : cas général. Ses occupants sont à couvert : −1 en précision pour les viser. Une [attaque de zone](combat#attaques-de-zone) touche le véhicule, pas ses occupants.
- **Tirer depuis un véhicule** : un occupant attaque avec ses propres armes ; le pilote, avec une arme à une main seulement. Si le véhicule est en mouvement : −1 en précision.
- **Sauter en marche** : descendre d’un véhicule en mouvement demande un test de Muscle + Athletics moyen (2 réussites). Raté : 2 dégâts, sans armure, et À terre.
- Les particularités [Découvert et Blindé](#particularites) changent ces règles.

## Percuter et accidents

**Percuter** : le pilote termine une action Conduire au contact d’un personnage ou d’un véhicule et l’attaque avec son véhicule.

- **Dés d’attaque = Finesse + Piloting + Maniabilité − Esquive adverse.**
- **Dégâts = Réussites + 2 + 2 × Armure du véhicule − Armure de la cible.**
- Un personnage qui subit au moins 1 dégât est À terre.
- Contre un autre véhicule, celui qui percute subit en retour 2 + 2 × Armure de sa cible, moins sa propre Armure.

**Accident** : le véhicule s’arrête contre l’obstacle le plus proche, choisi par le MJ.

- Le véhicule subit autant de dégâts que sa **Vitesse**, sans armure.
- Chaque occupant subit la **moitié** de ces dégâts, arrondie à l’inférieur, sans armure.

## Armes montées

Une arme montée est fixée au véhicule. Elle ne compte pas dans les [sets d’armes](equipement#sets-d-armes).

- **Poste de tir** : chaque arme montée a son poste. Un passager l’occupe et attaque avec ses propres actions. Le pilote ne tire pas avec une arme montée.
- L’attaque suit les règles normales : Finesse + Ranged + spécialisation de l’arme.
- Une arme montée est stabilisée : elle ignore le malus de tir depuis un véhicule en mouvement.
- Elle est hors d’usage si le véhicule est une épave ou Court-circuité.

| Arme montée         | Spécialisation | Portée | Dés d’effets | Effets                                                              |
| ------------------- | -------------- | ------ | ------------ | ------------------------------------------------------------------- |
| Mitrailleuse montée | Assault Rifles | 25     | 3            | Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre |
| Canon automatique   | Assault Rifles | 30     | 5            | Lourde ; Perforant 3 ; ⚡ +3 dégâts ; ⚡⚡ En feu 1                 |
| Canon de char       | Aucune         | 40     | 4            | Voir [Canon de char](#canon-de-char)                                |

### Canon de char

Le canon d’un char ne s’utilise pas comme une arme ordinaire.

- **Tir** : 2 actions du tireur. Le canon ne tire donc qu’une fois par tour.
- **Obus** : l’attaque est une [attaque de zone](combat#attaques-de-zone) de 3 × 3 cases. Elle a **Perforant 8** et inflige **+8 dégâts** à chaque cible qui subit au moins 1 réussite.
- **Éclairs** : ⚡ +2 dégâts ; ⚡⚡ À terre.
- **Portée minimale** : le centre de la zone se trouve à 5 cases ou plus du char.
- **Tir en mouvement** : −1 en précision si le char est en mouvement.
- **Abri** : un véhicule fermé ou Blindé protège ses occupants de l’obus, comme de toute attaque de zone.

## Appareils volants

Un hélicoptère ou un avion suit les règles des véhicules, avec ces ajouts.

- **Altitude** : elle se compte en cases de [hauteur](combat#hauteur-et-chutes). Monter ou descendre d’une case coûte 1 point de déplacement. Décoller comme atterrir demande une action Conduire.
- **En vol**, l’appareil passe au-dessus du terrain, des obstacles et des personnages plus bas que lui.
- **Tenir l’air** : en vol, le pilote utilise Conduire au moins une fois par tour, même pour rester sur place. Sinon, l’appareil s’écrase à la fin de ce tour.
- **S’écraser** : l’appareil tombe au sol et devient une épave. Chaque occupant subit les dégâts d’un [accident](#percuter-et-accidents), plus ceux d’une [chute](combat#hauteur-et-chutes) depuis l’altitude de l’appareil.
- Le [surplomb](combat#hauteur-et-chutes) s’applique aux tirs faits depuis l’appareil.

## Pirater un véhicule

Un véhicule est une [cible câblée](hacking#vocabulaire) : Métal 10, Pare-feu égal à son Tier − 1.

- **Court-circuité** : le moteur est coupé. Le pilote ne peut plus Conduire et les armes montées sont inactives. En vol, l’appareil ne peut plus tenir l’air.
- **Ralenti** : Vitesse divisée par 2.
- Un véhicule doté d’une arme montée est une **machine armée** : `puppet-strings` peut la faire tirer.
- **Véhicule contrôlé** : un véhicule relié à un réseau se contrôle depuis son nœud de contrôle, comme toute [machine](hacking#agir-sur-un-n-ud). 1 action du pirate lui fait faire une action Conduire ou un tir d’arme montée. Le test de pilotage utilise alors Mind + Hacking + Maniabilité.

## Poursuites

Une poursuite se joue hors de la carte tactique. L’écart entre les deux véhicules se compte en crans.

| Écart      | Ce qui est possible                                                            |
| ---------- | ------------------------------------------------------------------------------ |
| Au contact | Corps à corps, [percuter](#percuter-et-accidents), toutes les armes à distance |
| Proche     | Armes à distance                                                               |
| Loin       | Armes de portée 25 ou plus, avec −1 en précision                               |
| Semé       | La poursuite est finie                                                         |

- À chaque tour, les deux pilotes dépensent 1 action et font un test de pilotage.
- Le véhicule le plus rapide ajoute **1 dé**, ou **2 dés** si sa Vitesse est au moins le double.
- Celui qui obtient le plus de réussites déplace l’écart d’un cran, dans le sens de son choix. Égalité : l’écart ne change pas.
- Un pilote qui n’obtient aucune réussite a un accident.

## Particularités

| Particularité    | Effet                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Découvert        | Les occupants ne sont pas à couvert. Une attaque de zone les touche en même temps que le véhicule. En cas d’accident, ils subissent la totalité des dégâts et sont À terre |
| Blindé           | Les occupants ne peuvent pas être visés de l’extérieur ; ils n’attaquent qu’avec les armes montées. Le Perforant des attaques subies par le véhicule est réduit de 1       |
| Vol stationnaire | L’appareil décolle et atterrit à la verticale et peut rester sur place en l’air                                                                                            |
| Piste N          | L’appareil décolle et atterrit en ligne droite, sur N cases dégagées. En vol, il quitte la carte tactique en un tour et n’y revient que pour atterrir                      |
| Arme montée      | Le véhicule porte l’[arme montée](#armes-montees) indiquée, avec son poste de tir                                                                                          |

## Motos

| Identifiant   | Tier | Nom           | Taille | Vitesse | Maniabilité | Armure | PV  | Passagers | Prix     | Particularités |
| ------------- | ---- | ------------- | ------ | ------- | ----------- | ------ | --- | --------- | -------- | -------------- |
| `street-bike` | 1    | Moto de rue   | 1 × 1  | 12      | +1          | 0      | 12  | 1         | 3 000 ¥  | Découvert      |
| `racing-bike` | 2    | Moto sportive | 1 × 1  | 16      | +2          | 0      | 12  | 1         | 12 000 ¥ | Découvert      |

## Voitures

| Identifiant    | Tier | Nom               | Taille | Vitesse | Maniabilité | Armure | PV  | Passagers | Prix     | Particularités |
| -------------- | ---- | ----------------- | ------ | ------- | ----------- | ------ | --- | --------- | -------- | -------------- |
| `sedan`        | 1    | Berline           | 1 × 2  | 10      | 0           | 1      | 24  | 4         | 5 000 ¥  | Aucune         |
| `sports-car`   | 2    | Voiture de sport  | 1 × 2  | 14      | +1          | 1      | 20  | 1         | 30 000 ¥ | Aucune         |
| `van`          | 1    | Fourgon           | 1 × 3  | 8       | −1          | 1      | 30  | 7         | 8 000 ¥  | Aucune         |
| `armored-limo` | 3    | Limousine blindée | 1 × 3  | 9       | −1          | 3      | 36  | 5         | 60 000 ¥ | Blindé         |

## Véhicules de combat

| Identifiant     | Tier | Nom                         | Taille | Vitesse | Maniabilité | Armure | PV  | Passagers | Prix | Particularités                                              |
| --------------- | ---- | --------------------------- | ------ | ------- | ----------- | ------ | --- | --------- | ---- | ----------------------------------------------------------- |
| `armored-truck` | 2    | Fourgon d’intervention      | 1 × 3  | 8       | −1          | 3      | 40  | 9         | —    | Blindé                                                      |
| `troop-carrier` | 3    | Transport de troupes blindé | 2 × 4  | 7       | −2          | 5      | 50  | 9         | —    | Blindé ; Arme montée : mitrailleuse montée                  |
| `battle-tank`   | 3    | Char d’assaut               | 2 × 4  | 6       | −2          | 8      | 70  | 2         | —    | Blindé ; Armes montées : canon de char, mitrailleuse montée |

## Hélicoptères et avions

| Identifiant        | Tier | Nom                   | Taille | Vitesse | Maniabilité | Armure | PV  | Passagers | Prix     | Particularités                                              |
| ------------------ | ---- | --------------------- | ------ | ------- | ----------- | ------ | --- | --------- | -------- | ----------------------------------------------------------- |
| `light-helicopter` | 2    | Hélicoptère léger     | 2 × 4  | 14      | 0           | 1      | 24  | 3         | 80 000 ¥ | Vol stationnaire                                            |
| `gunship`          | 3    | Hélicoptère de combat | 2 × 5  | 16      | +1          | 4      | 45  | 1         | —        | Blindé ; Vol stationnaire ; Arme montée : canon automatique |
| `private-jet`      | 3    | Jet privé             | 4 × 8  | 30      | −1          | 1      | 36  | 8         | —        | Piste 15                                                    |
