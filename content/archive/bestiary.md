# Bestiaire

**Statut : premières fiches proposées, à valider.** Personnes, personnages non joueurs, créatures, esprits et machines que les personnages peuvent croiser. Voir les [règles](rules.md), les [équipements](equipment.md), les [compétences](skills.md), les [sorts](spells.md), les [invocations](summons.md), les [implants](cyberware.md) et le [piratage](hacking.md).

## Lire une fiche

Une fiche tient sur un écran et se joue sans calcul : toutes les valeurs sont déjà calculées.

- **En-tête** : identifiant, type, métatype éventuel, tier de menace. Le tier suit celui des [cartes](rules.md#tiers) : 1 = menace ordinaire, 2 = professionnel, 3 = élite ou boss.
- **Attributs** : Muscle, Finesse, Grit, Mind, Will, Cool. **Magic** n’apparaît que s’il est supérieur à 0. Une machine n’a pas de Will (« — »).
- **Profil** : PV, Armure, Esquive, Déplacement, bonus d’Initiative (à ajouter aux 2d6), Fatigue maximale. Pour un cyborg ou une machine : Charge, Exposition et Pare-feu.
- **Compétences** : uniquement les rangs non nuls ; spécialisations entre parenthèses.
- **Attaques** : la colonne **Dés** donne la réserve déjà calculée (attribut + compétence + spécialisation, et bonus de module pour le piratage), **avant** l’esquive ou le Pare-feu de la cible et les malus. Seuil de base 4+, modifié par la [précision](rules.md#précision). La colonne **DDF** donne les dés d’effet, ou les dés de pouvoir (« DDP ») pour un sort. Les effets reprennent la carte de l’arme, du sort ou du script.
- **Capacités** : cartes de [compétence](skills.md), de [sort](spells.md), d’[invocation](summons.md) ou de [script](hacking.md#scripts-et-techniques-de-piratage), par identifiant, avec leur coût en fatigue.
- **Spécial** : règles propres à l’entrée.

Dans ce bestiaire, une compétence, Magic, une Charge ou un Pare-feu **absent de la fiche vaut 0**. Cette convention ne s’applique qu’ici.

### Conventions de calcul

- **Personnes** (métatypes jouables, y compris infectés et possédés) : les statistiques dérivées suivent les [formules des personnages](rules.md#statistiques-dérivées) et les effets du [métatype](rules.md#métatypes). Leur armure vient de leur équipement.
- **Créatures, esprits, démons et machines** : PV, armure, esquive et déplacement sont **fixés par la fiche**, comme pour les [invocations](#invocations). Les attributs servent aux tests, à l’Initiative et aux réserves de dés.
- **Melee** : en attendant le choix de l’attribut, la réserve utilise le plus élevé entre Muscle et Finesse.
- **Machines** : pas de fatigue ; leurs capacités ne coûtent rien. Insensibles à Effrayé, Empoisonné, Saignement et aux sorts d’Illusion. Exposition 2, ou 1 si elles sont durcies ; Court-circuitée, une machine est inactive (voir [cibles câblées](hacking.md#cibles-câblées)).
- **Invocations** : chaque créature des [cartes d’invocation](summons.md) a sa fiche dans la section [Invocations](#invocations). Un élémentaire, un démon ou un esprit invoqué par un ennemi utilise la même fiche ; sa carte donne le coût, la durée et la contrepartie.

### Modèle de fiche

```markdown
### Nom

`identifiant` · Type · Métatype · Tier N

Description en une ou deux phrases : qui c’est, où on le croise, comment il se bat.

- **Attributs** : Muscle 3 · Finesse 3 · Grit 3 · Mind 2 · Will 2 · Cool 3
- **Profil** : PV 20 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +6 · Fatigue 7
- **Compétences** : Melee 1 (Impact 1) · Ranged 1 (Pistols 1)
- **Équipement** : `reinforced-jacket`, `stun-baton`, `light-pistol`

| Attaque | Dés | Portée | DDF | Effets |
| ------- | --- | ------ | --- | ------ |

- **Capacités** : `identifiant` (fatigue)
- **Spécial** : effets propres
```

## Index

| Identifiant          | Nom                         | Type        | Tier |
| -------------------- | --------------------------- | ----------- | ---- |
| `civilian`           | Passant                     | Personne    | 1    |
| `fixer`              | Intermédiaire               | Personne    | 1    |
| `street-doc`         | Charcudoc                   | Personne    | 1    |
| `corp-executive`     | Cadre corporatiste          | Personne    | 1    |
| `ganger`             | Ganger                      | Personne    | 1    |
| `street-bruiser`     | Cogneur ork                 | Personne    | 1    |
| `scavenger`          | Ferrailleur nain            | Personne    | 1    |
| `gang-boss`          | Chef de gang                | Personne    | 2    |
| `bounty-hunter`      | Chasseur de primes          | Personne    | 2    |
| `enforcer`           | Exécuteur troll             | Personne    | 3    |
| `rent-a-cop`         | Vigile                      | Personne    | 1    |
| `patrol-officer`     | Patrouilleur                | Personne    | 1    |
| `corp-guard`         | Garde corporatiste          | Personne    | 2    |
| `riot-trooper`       | Agent anti-émeute           | Personne    | 2    |
| `corp-sniper`        | Tireuse d’élite             | Personne    | 2    |
| `tactical-operator`  | Opérateur d’intervention    | Personne    | 3    |
| `cyber-bodyguard`    | Garde du corps cyborg       | Personne    | 3    |
| `street-hacker`      | Pirate de rue               | Personne    | 1    |
| `security-decker`    | Pirate de sécurité          | Personne    | 3    |
| `street-mage`        | Mage de rue                 | Personne    | 1    |
| `street-shaman`      | Chamane des ruelles         | Personne    | 2    |
| `corp-battlemage`    | Mage de combat corporatiste | Personne    | 3    |
| `assassin`           | Lame de l’ombre             | Personne    | 3    |
| `hive-cultist`       | Fidèle de la ruche          | Personne    | 1    |
| `surveillance-drone` | Drone de surveillance       | Machine     | 1    |
| `combat-drone`       | Drone de combat             | Machine     | 2    |
| `sentry-turret`      | Tourelle automatique        | Machine     | 2    |
| `security-mech`      | Marcheur blindé             | Machine     | 3    |
| `sewer-rats`         | Nuée de rats                | Créature    | 1    |
| `crow-murder`        | Nuée de corbeaux éveillés   | Créature    | 1    |
| `guard-dog`          | Chien de garde              | Créature    | 1    |
| `ghoul`              | Goule                       | Personne    | 1    |
| `ember-hound`        | Chien de braise             | Créature    | 2    |
| `sewer-wyrm`         | Serpent des égouts          | Créature    | 2    |
| `gargoyle`           | Gargouille                  | Créature    | 2    |
| `blood-drinker`      | Buveur de sang              | Personne    | 3    |
| `wandering-shade`    | Esprit errant               | Esprit      | 2    |
| `insect-warrior`     | Guerrier de la ruche        | Esprit      | 2    |
| `hive-queen`         | Reine de la ruche           | Esprit      | 3    |
| `unbound-demon`      | Démon affranchi             | Démon       | 3    |
| `cinder-wisp`        | Escarbille                  | Élémentaire | 1    |
| `furnace-elemental`  | Fournaise errante           | Élémentaire | 2    |
| `ember-tyrant`       | Tyran des cendres           | Élémentaire | 3    |
| `draft-sprite`       | Courant d’air               | Élémentaire | 1    |
| `gale-elemental`     | Bourrasque                  | Élémentaire | 2    |
| `storm-sovereign`    | Souverain des tempêtes      | Élémentaire | 3    |
| `gutter-trickle`     | Ruissellement               | Élémentaire | 1    |
| `undertow-elemental` | Lame de fond                | Élémentaire | 2    |
| `flood-matriarch`    | Matriarche des crues        | Élémentaire | 3    |
| `scrap-filings`      | Limaille                    | Élémentaire | 1    |
| `rebar-elemental`    | Carcasse d’armatures        | Élémentaire | 2    |
| `girder-colossus`    | Colosse de poutrelles       | Élémentaire | 3    |
| `rubble-heap`        | Tas de gravats              | Élémentaire | 1    |
| `slab-walker`        | Dalle marcheuse             | Élémentaire | 2    |
| `overpass-titan`     | Titan de l’échangeur        | Élémentaire | 3    |
| `debt-collector`     | Créancier                   | Démon       | 1    |
| `spite-shade`        | Rancune                     | Démon       | 1    |
| `shadow-leech`       | Sangsue d’ombre             | Démon       | 1    |
| `pact-brute`         | Brute du pacte              | Démon       | 2    |
| `whisperer`          | Chuchoteur                  | Démon       | 2    |
| `soot-hound`         | Limier de suie              | Démon       | 2    |
| `oath-eater`         | Mange-serment               | Démon       | 3    |
| `flayer`             | Écorcheur                   | Démon       | 3    |
| `dread-herald`       | Héraut de l’effroi          | Démon       | 3    |
| `rat-spirit`         | Esprit rat des ruelles      | Esprit      | 1    |
| `crow-spirit`        | Esprit corneille            | Esprit      | 1    |
| `swarm-spirit`       | Essaim grouillant           | Esprit      | 1    |
| `wolf-spirit`        | Esprit loup des friches     | Esprit      | 2    |
| `owl-spirit`         | Esprit chouette des toits   | Esprit      | 2    |
| `mantis-spirit`      | Mante des néons             | Esprit      | 2    |
| `bear-spirit`        | Grand ours de rouille       | Esprit      | 3    |
| `spider-spirit`      | Tisseuse des câbles         | Esprit      | 3    |
| `hive-spirit`        | Ruche mère                  | Esprit      | 3    |

## Civils et contacts

### Passant

`civilian` · Personne · Humain · Tier 1

Témoin, employé, client de bar, habitant du quartier. Il fuit le danger et peut devenir un otage, un indic ou une gêne.

- **Attributs** : Muscle 2 · Finesse 2 · Grit 2 · Mind 2 · Will 2 · Cool 2
- **Profil** : PV 18 · Armure 0 · Esquive 0 · Déplacement 3 · Initiative +4 · Fatigue 6
- **Compétences** : Perception 1
- **Spécial** : au premier tour de combat, se met à couvert ou fuit. Pour un docker ou un videur, passer Muscle et Grit à 3.

### Intermédiaire

`fixer` · Personne · Elfe · Tier 1

Elle trouve les contrats, les acheteurs et les gens qui savent se taire. Elle ne se bat jamais elle-même.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 2 · Mind 3 · Will 3 · Cool 5
- **Profil** : PV 19 · Armure 2 · Esquive 1 · Déplacement 3 · Initiative +8 · Fatigue 8
- **Compétences** : Influence 4 · Perception 3 · Ranged 1 (Pistols 1)
- **Équipement** : `armored-coat`, `light-pistol`

| Attaque        | Dés | Portée | DDF | Effets                     |
| -------------- | --- | ------ | --- | -------------------------- |
| Pistolet léger | 5   | 10     | 1   | Dissimulable ; ⚡ +1 dégât |

- **Spécial** : vision nocturne. Toujours accompagnée de deux gardes (`corp-guard` ou `street-bruiser`) ; elle quitte les lieux dès le premier tour de combat.

### Charcudoc

`street-doc` · Personne · Nain · Tier 1

Chirurgien sans licence, installé dans une arrière-boutique. Il pose des implants à bas prix et soigne sans poser de questions.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 4 · Mind 4 · Will 3 · Cool 3
- **Profil** : PV 25 · Armure 0 · Esquive 1 · Déplacement 3 · Initiative +6 · Fatigue 10
- **Compétences** : Engineering 3 · Perception 2 · Melee 1 (Blades 1)
- **Équipement** : `combat-knife` (scalpel), `medic-pouch`, `med-patch` × 3

| Attaque | Dés | Portée  | DDF | Effets                        |
| ------- | --- | ------- | --- | ----------------------------- |
| Scalpel | 5   | contact | 1   | ⚡ +1 dégât ; ⚡ Saignement 1 |

- **Spécial** : vision thermique ; Empoisonné prend fin au bout de 3 tours, même sans soin. Pose et retire des implants aux conditions du [charcudoc](cyberware.md#installation-et-retrait).

### Cadre corporatiste

`corp-executive` · Personne · Humain · Tier 1

Costume impeccable, implants discrets, gardes du corps à proximité. Il négocie, ment et enregistre tout.

- **Attributs** : Muscle 2 · Finesse 2 · Grit 2 · Mind 4 · Will 4 · Cool 4
- **Profil** : PV 20 · Armure 2 · Esquive 0 · Déplacement 3 · Initiative +6 · Fatigue 10 · Charge 3 · Exposition 1
- **Compétences** : Influence 4 · Perception 2 · Ranged 1 (Pistols 1)
- **Équipement** : `armored-coat`, `light-pistol`, `voice-stress-analyzer`, `recorder-eye`

| Attaque        | Dés | Portée | DDF | Effets                     |
| -------------- | --- | ------ | --- | -------------------------- |
| Pistolet léger | 4   | 10     | 1   | Dissimulable ; ⚡ +1 dégât |

- **Spécial** : +2 dés en Perception pour déceler un mensonge dans une voix. Ce qu’il voit est enregistré et peut être transmis en direct. Souvent protégé par un `cyber-bodyguard`.

## Rue et gangs

### Ganger

`ganger` · Personne · Humain · Tier 1

Jeune membre d’un gang de quartier, armé de ce qu’il a pu voler ou bricoler. Courageux en groupe, beaucoup moins seul.

- **Attributs** : Muscle 3 · Finesse 3 · Grit 2 · Mind 1 · Will 2 · Cool 2
- **Profil** : PV 18 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 6
- **Compétences** : Melee 1 (Impact 1) · Ranged 1 (Pistols 1) · Stealth 1
- **Équipement** : `reinforced-jacket`, `scrap-smg`, `telescopic-baton`

| Attaque                        | Dés | Portée  | DDF | Effets                     |
| ------------------------------ | --- | ------- | --- | -------------------------- |
| Pistolet mitrailleur artisanal | 5   | 6       | 1   | Rafale                     |
| Matraque télescopique          | 5   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ À terre |

- **Spécial** : en blessure grave, il fuit si aucun `gang-boss` n’est en vue.

### Cogneur ork

`street-bruiser` · Personne · Ork · Tier 1

Videur, homme de main ou collecteur de dettes. Il préfère frapper au visage et plaquer au sol.

- **Attributs** : Muscle 4 · Finesse 2 · Grit 4 · Mind 1 · Will 2 · Cool 2
- **Profil** : PV 22 · Armure 1 · Esquive 0 · Déplacement 4 · Initiative +4 · Fatigue 8
- **Compétences** : Melee 2 (Unarmed 1) · Athletics 1
- **Équipement** : `reinforced-jacket`, `brass-knuckles`

| Attaque         | Dés | Portée  | DDF | Effets                                  |
| --------------- | --- | ------- | --- | --------------------------------------- |
| Poing américain | 7   | contact | 1   | Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Sonné |

- **Capacités** : `grapple` (1), `low-blow` (1)
- **Spécial** : vision nocturne ; l’action Souffler lui rend aussi 1 PV.

### Ferrailleur nain

`scavenger` · Personne · Nain · Tier 1

Récupérateur des friches industrielles. Il connaît les tunnels, les épaves et les pièges, et défend son butin à l’arbalète.

- **Attributs** : Muscle 3 · Finesse 2 · Grit 4 · Mind 3 · Will 2 · Cool 3
- **Profil** : PV 24 · Armure 1 · Esquive 0 · Déplacement 3 · Initiative +5 · Fatigue 8
- **Compétences** : Ranged 2 (Crossbows 1) · Melee 1 (Whips 1) · Engineering 2 · Perception 1
- **Équipement** : `fireproof-suit`, `hand-crossbow`, `weighted-chain`

| Attaque           | Dés | Portée  | DDF | Effets                                       |
| ----------------- | --- | ------- | --- | -------------------------------------------- |
| Arbalète de poing | 5   | 8       | 1   | Dissimulable ; Silencieuse ; ⚡ Saignement 1 |
| Chaîne lestée     | 5   | contact | 1   | Allonge ; ⚡ +1 dégât ; ⚡⚡ Entravé         |

- **Spécial** : vision thermique ; Empoisonné prend fin au bout de 3 tours, même sans soin.

### Chef de gang

`gang-boss` · Personne · Ork · Tier 2

Il a gagné sa place à la lame et la garde au pistolet. Ses gangers tiennent tant qu’il est debout.

- **Attributs** : Muscle 4 · Finesse 3 · Grit 4 · Mind 2 · Will 3 · Cool 4
- **Profil** : PV 23 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +7 · Fatigue 10
- **Compétences** : Melee 2 (Blades 1) · Ranged 2 (Pistols 2) · Influence 2 · Perception 1
- **Équipement** : `armored-coat`, `katana`, `heavy-pistol` (un seul set, style Deux armes)

| Attaque        | Dés | Portée  | DDF | Effets                                   |
| -------------- | --- | ------- | --- | ---------------------------------------- |
| Katana         | 7   | contact | 3   | ⚡ +1 dégât ; ⚡ Saignement 1            |
| Pistolet lourd | 7   | 10      | 2   | Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre |

- **Capacités** : `deep-cut` (1), `shoulder-charge` (1)
- **Spécial** : vision nocturne ; l’action Souffler lui rend aussi 1 PV. Tant qu’il est conscient, les `ganger` en vue ne fuient pas.

### Chasseur de primes

`bounty-hunter` · Personne · Humain · Tier 2

Il ramène les gens vivants, parce que c’est mieux payé. Il ralentit, entrave, puis traîne sa cible.

- **Attributs** : Muscle 3 · Finesse 4 · Grit 3 · Mind 3 · Will 3 · Cool 4
- **Profil** : PV 21 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +8 · Fatigue 9 · Charge 2
- **Compétences** : Ranged 2 (Crossbows 2) · Melee 2 (Whips 1) · Perception 2 · Stealth 1
- **Équipement** : `armored-coat`, `tactical-xbow` (set 1), `shock-whip` (set 2), `broad-spectrum-eyes`

| Attaque           | Dés | Portée  | DDF | Effets                                                                      |
| ----------------- | --- | ------- | --- | --------------------------------------------------------------------------- |
| Arbalète tactique | 8   | 15      | 2   | Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1 |
| Fouet électrique  | 7   | contact | 2   | Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné                             |

- **Capacités** : `pinning-bolt` (1), `lash-pull` (1), `spot-target` (1)
- **Spécial** : vision nocturne et vision thermique. Il n’attaque pas une cible inconsciente : il l’emporte.

### Exécuteur troll

`enforcer` · Personne · Troll · Tier 3

Montagne de muscles en armure lourde, armée d’un marteau à piston. Peu de technique, mais chaque coup peut finir un combat.

- **Attributs** : Muscle 6 · Finesse 3 · Grit 7 · Mind 1 · Will 3 · Cool 2
- **Profil** : PV 32 · Armure 3 · Esquive 1 · Déplacement 3 · Initiative +5 · Fatigue 13
- **Compétences** : Melee 1 (Impact 1) · Athletics 2 · Influence 1
- **Équipement** : `tactical-armor`, `piston-hammer`

| Attaque          | Dés | Portée  | DDF | Effets                                                                                 |
| ---------------- | --- | ------- | --- | -------------------------------------------------------------------------------------- |
| Marteau à piston | 8   | contact | 6   | Deux mains ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases |

- **Capacités** : `shoulder-charge` (1)
- **Spécial** : vision thermique ; grande taille. Son armure tactique lui retire 1 en déplacement (déjà compté).

## Ordre et sécurité

### Vigile

`rent-a-cop` · Personne · Humain · Tier 1

Agent de sécurité privé, mal payé, pas prêt à mourir pour son employeur.

- **Attributs** : Muscle 3 · Finesse 3 · Grit 3 · Mind 2 · Will 2 · Cool 3
- **Profil** : PV 20 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +6 · Fatigue 7
- **Compétences** : Melee 1 (Impact 1) · Ranged 1 (Pistols 1) · Perception 1
- **Équipement** : `reinforced-jacket`, `stun-baton`, `light-pistol`

| Attaque             | Dés | Portée  | DDF | Effets                     |
| ------------------- | --- | ------- | --- | -------------------------- |
| Matraque électrique | 5   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Sonné   |
| Pistolet léger      | 5   | 10      | 1   | Dissimulable ; ⚡ +1 dégât |

- **Spécial** : à son premier tour, il donne l’alerte par radio. En blessure grave, il se rend. Souvent accompagné d’un `guard-dog`.

### Patrouilleur

`patrol-officer` · Personne · Humain · Tier 1

Policier de rue, en binôme. Il veut rentrer chez lui ce soir, mais il a des renforts.

- **Attributs** : Muscle 3 · Finesse 3 · Grit 3 · Mind 2 · Will 3 · Cool 3
- **Profil** : PV 21 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +6 · Fatigue 9
- **Compétences** : Ranged 2 (Pistols 1) · Melee 1 (Impact 1) · Perception 2 · Influence 1
- **Équipement** : `ballistic-vest`, `heavy-pistol`, `stun-baton`

| Attaque             | Dés | Portée  | DDF | Effets                                   |
| ------------------- | --- | ------- | --- | ---------------------------------------- |
| Pistolet lourd      | 6   | 10      | 2   | Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre |
| Matraque électrique | 5   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Sonné                 |

- **Capacités** : `point-blank-shot` (1)
- **Spécial** : patrouille toujours à deux. Le délai d’arrivée des renforts est fixé par le MJ.

### Garde corporatiste

`corp-guard` · Personne · Humain · Tier 2

Sécurité professionnelle d’une corporation : entraîné, équipé, discipliné. Il tient sa position et arrose.

- **Attributs** : Muscle 3 · Finesse 4 · Grit 3 · Mind 2 · Will 3 · Cool 3
- **Profil** : PV 21 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +8 · Fatigue 9 · Charge 1
- **Compétences** : Ranged 2 (Assault Rifles 2) · Melee 1 (Impact 1) · Perception 2
- **Équipement** : `ballistic-vest`, `assault-rifle` (set 1), `stun-baton` (set 2), `reflex-trigger`

| Attaque             | Dés | Portée  | DDF | Effets                                              |
| ------------------- | --- | ------- | --- | --------------------------------------------------- |
| Fusil d’assaut      | 8   | 20      | 1   | Deux mains ; Rafale ; Tir automatique ; ⚡ +1 dégât |
| Matraque électrique | 6   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Sonné                            |

- **Capacités** : `controlled-burst` (1)
- **Spécial** : l’Initiative inclut le +1 du déclencheur réflexe.

### Agent anti-émeute

`riot-trooper` · Personne · Humain · Tier 2

Bouclier en avant, matraque prête. Il protège la ligne et avance à couvert.

- **Attributs** : Muscle 4 · Finesse 3 · Grit 4 · Mind 2 · Will 3 · Cool 2
- **Profil** : PV 23 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 10
- **Compétences** : Melee 2 (Impact 2) · Perception 1
- **Équipement** : `ballistic-vest`, `stun-baton`, `riot-shield`, `flash-charge`

| Attaque             | Dés | Portée  | DDF | Effets                   |
| ------------------- | --- | ------- | --- | ------------------------ |
| Matraque électrique | 8   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Sonné |

- **Capacités** : `shield-bash` (1), `interpose` (1), `shielded-advance` (2)
- **Spécial** : Parade contre toute attaque ; si l’attaque parée rate, l’attaquant au contact est repoussé d’1 case.

### Tireuse d’élite

`corp-sniper` · Personne · Elfe · Tier 2

Postée en hauteur, invisible, elle marque une cible et la cloue sur place.

- **Attributs** : Muscle 2 · Finesse 4 · Grit 2 · Mind 3 · Will 3 · Cool 4
- **Profil** : PV 19 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +8 · Fatigue 8
- **Compétences** : Ranged 2 (Snipers 2) · Stealth 2 · Perception 3
- **Équipement** : `chameleon-suit`, `marksman-rifle` (set 1), `light-pistol` (set 2)

| Attaque                 | Dés | Portée | DDF | Effets                                               |
| ----------------------- | --- | ------ | --- | ---------------------------------------------------- |
| Fusil de tireur d’appui | 8   | 30     | 2   | Deux mains ; Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Marqué |
| Pistolet léger          | 6   | 10     | 1   | Dissimulable ; ⚡ +1 dégât                           |

- **Capacités** : `braced-shot` (2), `piercing-shot` (2), `spot-target` (1)
- **Spécial** : vision nocturne. Commence le combat Cachée, derrière un couvert en hauteur. Stealth : 8 dés avec sa combinaison.

### Opérateur d’intervention

`tactical-operator` · Personne · Humain · Tier 3

Commando corporatiste ou militaire. Il entre en équipe, aveugle, supprime et nettoie.

- **Attributs** : Muscle 4 · Finesse 5 · Grit 4 · Mind 3 · Will 4 · Cool 4
- **Profil** : PV 24 · Armure 3 · Esquive 1 · Déplacement 3 · Initiative +11 · Fatigue 12 · Charge 2
- **Compétences** : Ranged 3 (Assault Rifles 2) · Melee 2 (Blades 1) · Perception 2 · Stealth 1
- **Équipement** : `tactical-armor`, `tactical-hud`, `military-rifle` (set 1), `combat-knife` (set 2), `wired-reflexes`, `flash-charge`, `med-patch`

| Attaque                  | Dés | Portée  | DDF | Effets                                                                          |
| ------------------------ | --- | ------- | --- | ------------------------------------------------------------------------------- |
| Fusil d’assaut militaire | 10  | 25      | 3   | Deux mains ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ Marqué |
| Couteau de combat        | 8   | contact | 1   | Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1                                    |

- **Capacités** : `controlled-burst` (1), `suppressive-fire` (2), `snap-shot` (2)
- **Spécial** : une fois par tour, 1 fatigue : récupère son point de réaction (réflexes câblés). Initiative avec le casque tactique (+2) ; déplacement avec l’armure Encombrante (−1).

### Garde du corps cyborg

`cyber-bodyguard` · Personne · Humain · Tier 3

Plus de métal que de chair : bras renforcés et pistolet dans l’avant-bras. Redoutable au contact, mais une proie pour les pirates.

- **Attributs** : Muscle 5 · Finesse 4 · Grit 4 · Mind 2 · Will 3 · Cool 3
- **Profil** : PV 23 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +7 · Fatigue 10 · Charge 5 · Exposition 1
- **Compétences** : Melee 3 (Unarmed 2) · Ranged 2 (Pistols 2) · Perception 3
- **Équipement** : `armored-coat`, `shock-gloves`, `reinforced-arms`, `forearm-gun`

| Attaque                               | Dés | Portée  | DDF | Effets                                           |
| ------------------------------------- | --- | ------- | --- | ------------------------------------------------ |
| Gants à décharge                      | 10  | contact | 3   | Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Court-circuité |
| Pistolet d’avant-bras (arme intégrée) | 8   | 8       | 2   | Dissimulable ; ⚡ +1 dégât                       |

- **Capacités** : `flurry` (2), `danger-sense` (2)
- **Spécial** : Dépendant (Charge 5, Essence restante 1). Court-circuité, il perd ses implants (Muscle 4, plus de pistolet d’avant-bras) et devient aussi Ralenti. Reste adjacent à la personne qu’il protège.

## Spécialistes de l’ombre

### Pirate de rue

`street-hacker` · Personne · Humain · Tier 1

Gamine des réseaux, antenne sous la peau. Elle ouvre des portes, bloque des servos et grille des implants à bas prix.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 2 · Mind 4 · Will 3 · Cool 2
- **Profil** : PV 19 · Armure 1 · Esquive 1 · Déplacement 3 · Initiative +5 · Fatigue 8 · Charge 1
- **Compétences** : Hacking 2 (Backdoor 1, Cyber Attack 1) · Ranged 1 (Pistols 1)
- **Équipement** : `reinforced-jacket`, `compact-smg`, `subdermal-antenna`

| Attaque                           | Dés              | Portée    | DDF | Effets                                                                        |
| --------------------------------- | ---------------- | --------- | --- | ----------------------------------------------------------------------------- |
| Décharge parasite (`static-jolt`) | 7 (6 à distance) | liaison 3 | —   | 1 fatigue ; cible câblée ; dégâts de fatigue ; ignore l’esquive et le couvert |
| Pistolet mitrailleur compact      | 5                | 8         | 1   | Dissimulable ; Rafale                                                         |

- **Capacités** : `servo-lock` (1), `door-jam` (1), `node-ping` (1)
- **Spécial** : sur un réseau, Backdoor : 7 dés en local, 6 à distance.

### Pirate de sécurité

`security-decker` · Personne · Humain · Tier 3

Gardien du réseau d’une corporation. Il chasse les intrus de nœud en nœud et brûle les implants de leurs alliés.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 3 · Mind 5 · Will 4 · Cool 3
- **Profil** : PV 22 · Armure 2 · Esquive 1 · Déplacement 3 · Initiative +6 · Fatigue 11 · Charge 4 · Exposition 1 · Pare-feu 1
- **Compétences** : Hacking 3 (Cyber Attack 3, Cyber Defense 2, Backdoor 1)
- **Équipement** : `shielded-vest`, `light-pistol`, `logic-coprocessor`, `neural-interface`

| Attaque                                 | Dés                | Portée    | DDF | Effets                                                                                                                             |
| --------------------------------------- | ------------------ | --------- | --- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Surtension (`feedback-surge`)           | 12 (11 à distance) | liaison 6 | 2   | 2 fatigue ; cible câblée ; ⚡ +1 dégât                                                                                             |
| Embrasement en cascade (`cascade-burn`) | 12 (11 à distance) | liaison 6 | 4   | 2 actions, 3 fatigue ; cyborg ; +1 précision ; ⚡ +2 dégâts ; +2 dégâts par point d’Exposition ; 5 réussites : un implant en panne |
| Pistolet léger                          | 3                  | 10        | 1   | Dissimulable ; ⚡ +1 dégât                                                                                                         |

- **Capacités** : `induced-short` (2), `hardened-shell` (1), `trigger-lock` (2)
- **Spécial** : Dépendant (Charge 4) ; son gilet l’empêche d’être Court-circuité. Les Spectres et les Traps du réseau qu’il défend ne l’attaquent pas. Cyber Defense : 11 dés en local.

### Mage de rue

`street-mage` · Personne · Humain · Tier 1

Talent brut, formation sur le tas. Elle lance des traits et des étincelles, et s’épuise vite.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 2 · Mind 3 · Will 4 · Cool 3 · Magic 2
- **Profil** : PV 20 · Armure 1 · Esquive 1 · Déplacement 3 · Initiative +6 · Fatigue 10
- **Compétences** : Sorcery 3 (Destruction 2, Illusion 1) · Perception 1
- **Équipement** : `reinforced-jacket`

| Attaque                       | Dés | Portée | DDF   | Effets                            |
| ----------------------------- | --- | ------ | ----- | --------------------------------- |
| Trait de force (`force-bolt`) | 7   | 8      | 1 DDP | 0 fatigue ; ⚡ +1 dégât           |
| Étincelle (`spark`)           | 7   | 6      | 1 DDP | 1 fatigue ; ⚡ En feu 1           |
| Éblouissement (`dazzle`)      | 6   | 6      | —     | 1 fatigue ; 2 réussites : Aveuglé |

- **Spécial** : vision astrale. Chaque 1 sur un dé de pouvoir lui coûte 1 fatigue.

### Chamane des ruelles

`street-shaman` · Personne · Humain · Tier 2

Elle parle aux esprits des rats, des corneilles et des chiens errants. Elle invoque d’abord, soigne ensuite et ne se bat qu’en dernier recours.

- **Attributs** : Muscle 2 · Finesse 2 · Grit 3 · Mind 3 · Will 4 · Cool 4 · Magic 4
- **Profil** : PV 22 · Armure 1 · Esquive 0 · Déplacement 3 · Initiative +6 · Fatigue 11
- **Compétences** : Summoning 3 (Spirits 2) · Sorcery 2 (Restoration 2) · Melee 1 (Impact 1)
- **Équipement** : `reinforced-jacket`, `combat-staff`, `binding-amulet`, `fetish-belt`

| Attaque                           | Dés | Portée  | DDF | Effets                                                                         |
| --------------------------------- | --- | ------- | --- | ------------------------------------------------------------------------------ |
| Bâton de combat                   | 4   | contact | 3   | Deux mains ; Allonge ; ⚡ +1 dégât ; ⚡⚡ À terre                              |
| Soins à distance (`distant-heal`) | 8   | 8       | —   | 2 fatigue ; rend 1 PV par réussite ; retire 1 niveau de Saignement et d’En feu |

- **Capacités** : invocations `rat-spirit` (2), `crow-spirit` (2), `wolf-spirit` (3) ; sort `minor-heal` (1, 8 dés)
- **Spécial** : vision astrale. Invoque dès son premier tour ; ses invocations durent 1 tour de plus. Souffler lui rend 1 fatigue de plus.

### Mage de combat corporatiste

`corp-battlemage` · Personne · Elfe · Tier 3

Formé dans une académie privée, payé pour transformer un couloir en brasier.

- **Attributs** : Muscle 2 · Finesse 4 · Grit 2 · Mind 4 · Will 5 · Cool 3 · Magic 4
- **Profil** : PV 21 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +7 · Fatigue 12
- **Compétences** : Sorcery 3 (Destruction 2, Alteration 1) · Perception 1
- **Équipement** : `armored-coat`, `focus-ring`, `ward-pendant`

| Attaque                              | Dés | Portée | DDF   | Effets                                                                                                         |
| ------------------------------------ | --- | ------ | ----- | -------------------------------------------------------------------------------------------------------------- |
| Trait de force (`force-bolt`)        | 9   | 8      | 1 DDP | 0 fatigue ; ⚡ +1 dégât                                                                                        |
| Foudre (`lightning-bolt`)            | 9   | 12     | 3 DDP | 2 fatigue ; Perforant 2 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité                                                    |
| Boule de feu (`fireball`)            | 9   | 10     | 3 DDP | 2 fatigue ; sort puissant ; zone 3×3 ; ⚡ +1 dégât ; ⚡ En feu 1                                               |
| Éclair en chaîne (`chain-lightning`) | 9   | 12     | 4 DDP | 3 fatigue ; sort puissant ; ⚡ +3 dégâts ; ⚡ Court-circuité ; ⚡⚡ mêmes réussites sur une 2e cible à 3 cases |

- **Capacités** : `iron-skin` (2, 8 dés)
- **Spécial** : vision nocturne et vision astrale. Une fois par tour, ignore la fatigue d’un 1 sur un dé de pouvoir. Une fois par combat, Réaction : −1 précision à un sort qui le vise.

### Lame de l’ombre

`assassin` · Personne · Elfe · Tier 3

On ne la voit qu’au moment où elle frappe. Elle disparaît avant la riposte.

- **Attributs** : Muscle 3 · Finesse 6 · Grit 3 · Mind 3 · Will 3 · Cool 4
- **Profil** : PV 21 · Armure 2 · Esquive 2 · Déplacement 4 · Initiative +10 · Fatigue 9
- **Compétences** : Melee 2 (Blades 2) · Ranged 1 (Crossbows 1) · Stealth 4 · Perception 2
- **Équipement** : `phantom-armor`, `monofilament-katana`, `hand-crossbow`

| Attaque             | Dés | Portée  | DDF | Effets                                       |
| ------------------- | --- | ------- | --- | -------------------------------------------- |
| Katana monofilament | 10  | contact | 6   | Perforant 2 ; ⚡ +1 dégât ; ⚡ Saignement 1  |
| Arbalète de poing   | 8   | 8       | 1   | Dissimulable ; Silencieuse ; ⚡ Saignement 1 |

- **Capacités** : `silent-takedown` (2), `vanish` (3), `deep-cut` (1)
- **Spécial** : vision nocturne. Commence le combat Cachée. Stealth : 11 dés avec son armure. Réduit de 1 le Perforant des attaques qu’elle subit.

### Fidèle de la ruche

`hive-cultist` · Personne (possédée) · Humain · Tier 1

Adorateur d’un esprit insecte. Sous sa peau poussent des plaques de chitine, et ses doigts se terminent en griffes.

- **Attributs** : Muscle 4 · Finesse 3 · Grit 4 · Mind 2 · Will 1 · Cool 2
- **Profil** : PV 21 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 6
- **Compétences** : Melee 2 (Blades 1) · Stealth 1
- **Équipement** : `reinforced-jacket`

| Attaque             | Dés | Portée  | DDF | Effets                        |
| ------------------- | --- | ------- | --- | ----------------------------- |
| Griffes chitineuses | 7   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Empoisonné |

- **Spécial** : ignore les malus de blessure ; insensible à Effrayé. Voir aussi `hive-queen`.

## Machines

### Drone de surveillance

`surveillance-drone` · Machine · Tier 1

Petit quadricoptère à caméra. Il ne tire pas : il repère et signale.

- **Attributs** : Muscle 1 · Finesse 4 · Grit 1 · Mind 2 · Will — · Cool 3
- **Profil** : PV 6 · Armure 0 · Esquive 1 · Déplacement 6 (vol) · Initiative +7 · Exposition 2
- **Compétences** : Perception 3
- **Capacités** : `spot-target` (sans fatigue, 6 dés)
- **Spécial** : vol ; transmet tout ce qu’il voit à son nœud de contrôle. Court-circuité, il tombe et se brise.

### Drone de combat

`combat-drone` · Machine · Tier 2

Drone armé d’un pistolet mitrailleur, qui harcèle les cibles à couvert par le dessus.

- **Attributs** : Muscle 2 · Finesse 4 · Grit 2 · Mind 2 · Will — · Cool 3
- **Profil** : PV 12 · Armure 1 · Esquive 1 · Déplacement 5 (vol) · Initiative +7 · Exposition 2 · Pare-feu 1
- **Compétences** : Ranged 2 (Pistols 2) · Perception 2

| Attaque                    | Dés | Portée | DDF | Effets               |
| -------------------------- | --- | ------ | --- | -------------------- |
| Pistolet mitrailleur monté | 8   | 10     | 1   | Rafale ; ⚡ +1 dégât |

- **Spécial** : vol.

### Tourelle automatique

`sentry-turret` · Machine · Tier 2

Tourelle fixée au plafond ou au mur d’un hall, reliée au réseau du bâtiment. C’est celle de l’[exemple de piratage](hacking.md).

- **Attributs** : Muscle 1 · Finesse 4 · Grit 3 · Mind 2 · Will — · Cool 3
- **Profil** : PV 16 · Armure 2 · Esquive 0 · Déplacement 0 · Initiative +7 · Exposition 2 · Pare-feu 1
- **Compétences** : Ranged 2 (Assault Rifles 2) · Perception 2

| Attaque                  | Dés | Portée | DDF | Effets                    |
| ------------------------ | --- | ------ | --- | ------------------------- |
| Mitrailleuse de tourelle | 8   | 20     | 2   | Perforant 1 ; ⚡ +1 dégât |

- **Spécial** : immobile ; ne peut être ni mise À terre ni repoussée. N’attaque que les cibles que son nœud de contrôle ne reconnaît pas (voir `false-credentials`).

### Marcheur blindé

`security-mech` · Machine · Tier 3

Robot de sécurité bipède de deux mètres cinquante, blindé et durci contre le piratage.

- **Attributs** : Muscle 8 · Finesse 3 · Grit 8 · Mind 2 · Will — · Cool 3
- **Profil** : PV 36 · Armure 3 · Esquive 0 · Déplacement 3 · Initiative +6 · Exposition 1 · Pare-feu 2
- **Compétences** : Ranged 3 (Assault Rifles 3) · Melee 1 · Perception 2

| Attaque             | Dés | Portée  | DDF | Effets                                                              |
| ------------------- | --- | ------- | --- | ------------------------------------------------------------------- |
| Mitrailleuse légère | 9   | 25      | 3   | Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre |
| Pince hydraulique   | 9   | contact | 3   | Lourde ; Perforant 1 ; ⚡ +2 dégâts ; ⚡⚡ Entravé                  |

- **Spécial** : durci ; grande taille ; ne peut être ni mis À terre, ni repoussé, ni Entravé.

## Créatures

### Nuée de rats

`sewer-rats` · Créature · Tier 1

Une masse grouillante de rats des égouts, affamés et porteurs de maladies.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 1 · Mind 1 · Will 1 · Cool 3
- **Profil** : PV 10 · Armure 0 · Esquive 1 · Déplacement 4 · Initiative +6 · Fatigue 3
- **Compétences** : Melee 1 · Stealth 2 · Perception 2

| Attaque  | Dés | Portée  | DDF | Effets          |
| -------- | --- | ------- | --- | --------------- |
| Morsures | 4   | contact | 1   | ⚡⚡ Empoisonné |

- **Spécial** : nuée : occupe une case ; ne peut être ni mise À terre, ni repoussée, ni Entravée ; une attaque de zone lui inflige +2 dégâts. Fuit en blessure grave.

### Nuée de corbeaux éveillés

`crow-murder` · Créature · Tier 1

Des corbeaux au regard trop intelligent, qui voient le monde astral et visent les yeux.

- **Attributs** : Muscle 1 · Finesse 4 · Grit 1 · Mind 2 · Will 2 · Cool 4 · Magic 1
- **Profil** : PV 10 · Armure 0 · Esquive 1 · Déplacement 6 (vol) · Initiative +8 · Fatigue 5
- **Compétences** : Melee 1 · Perception 3

| Attaque      | Dés | Portée  | DDF | Effets       |
| ------------ | --- | ------- | --- | ------------ |
| Coups de bec | 5   | contact | 1   | ⚡⚡ Aveuglé |

- **Spécial** : vol ; nuée (comme `sewer-rats`) ; vision astrale.

### Chien de garde

`guard-dog` · Créature · Tier 1

Molosse dressé pour mordre et plaquer au sol. Souvent mené par un `rent-a-cop`.

- **Attributs** : Muscle 3 · Finesse 4 · Grit 3 · Mind 1 · Will 2 · Cool 4
- **Profil** : PV 14 · Armure 0 · Esquive 1 · Déplacement 6 · Initiative +8 · Fatigue 7
- **Compétences** : Melee 2 · Perception 3

| Attaque | Dés | Portée  | DDF | Effets                     |
| ------- | --- | ------- | --- | -------------------------- |
| Morsure | 6   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ À terre |

- **Spécial** : +1 dé contre une cible adjacente à un autre chien. +2 dés en Perception pour repérer un être vivant Caché à 6 cases ou moins.

### Goule

`ghoul` · Personne (infectée) · Humain · Tier 1

Métahumain transformé par une infection magique : aveugle, affamé de chair, il chasse en meute dans les tunnels.

- **Attributs** : Muscle 4 · Finesse 3 · Grit 4 · Mind 2 · Will 3 · Cool 2 · Magic 1
- **Profil** : PV 23 · Armure 0 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 10
- **Compétences** : Melee 2 (Unarmed 1) · Stealth 2 · Perception 2

| Attaque          | Dés | Portée  | DDF | Effets                        |
| ---------------- | --- | ------- | --- | ----------------------------- |
| Griffes et crocs | 7   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Empoisonné |

- **Spécial** : aveugle, elle perçoit par l’odorat et la vision astrale : insensible à Aveuglé et à l’obscurité ; aucun être vivant n’est Caché pour elle à 3 cases ou moins.

### Chien de braise

`ember-hound` · Créature éveillée · Tier 2

Chien noir aux yeux de charbon, né d’une zone où la magie a brûlé. Il crache des braises.

- **Attributs** : Muscle 4 · Finesse 4 · Grit 4 · Mind 1 · Will 3 · Cool 3 · Magic 2
- **Profil** : PV 20 · Armure 1 · Esquive 1 · Déplacement 6 · Initiative +7 · Fatigue 10
- **Compétences** : Melee 2 · Sorcery 2 (Destruction 2) · Perception 2

| Attaque           | Dés | Portée             | DDF   | Effets                                           |
| ----------------- | --- | ------------------ | ----- | ------------------------------------------------ |
| Morsure brûlante  | 6   | contact            | 2     | ⚡ +1 dégât ; ⚡ En feu 1                        |
| Souffle de braise | 6   | zone 3×3 adjacente | 2 DDP | 2 actions, 2 fatigue ; ⚡ +1 dégât ; ⚡ En feu 1 |

- **Spécial** : insensible à En feu ; vision astrale.

### Serpent des égouts

`sewer-wyrm` · Créature éveillée · Tier 2

Serpent de six mètres qui vit dans les collecteurs inondés. Il mord, s’enroule et serre.

- **Attributs** : Muscle 5 · Finesse 3 · Grit 6 · Mind 1 · Will 3 · Cool 3
- **Profil** : PV 28 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +6 · Fatigue 12
- **Compétences** : Melee 2 (Unarmed 1) · Stealth 3 · Perception 2

| Attaque | Dés | Portée  | DDF | Effets                                  |
| ------- | --- | ------- | --- | --------------------------------------- |
| Morsure | 8   | contact | 2   | Allonge ; ⚡ +1 dégât ; ⚡⚡ Empoisonné |

- **Capacités** : `grapple` (1)
- **Spécial** : au début de son tour, la cible qu’il Entrave subit 3 dégâts, moins son armure ; il n’entrave qu’une cible à la fois. Dans l’eau, il est Caché.

### Gargouille

`gargoyle` · Créature éveillée · Tier 2

Créature de pierre vivante perchée sur les corniches. Immobile, on la prend pour une statue.

- **Attributs** : Muscle 5 · Finesse 3 · Grit 6 · Mind 1 · Will 4 · Cool 3 · Magic 1
- **Profil** : PV 26 · Armure 3 · Esquive 1 · Déplacement 5 (vol) · Initiative +6 · Fatigue 14
- **Compétences** : Melee 2 · Stealth 2 · Perception 2

| Attaque           | Dés | Portée  | DDF | Effets                     |
| ----------------- | --- | ------- | --- | -------------------------- |
| Griffes de pierre | 7   | contact | 2   | ⚡ +1 dégât ; ⚡⚡ À terre |

- **Spécial** : vol ; vision astrale ; insensible à Saignement et à Empoisonné. Tant qu’elle ne bouge pas, elle est Cachée.

### Buveur de sang

`blood-drinker` · Personne (infectée) · Humain · Tier 3

Infecté élégant et ancien, qui se nourrit de sang et manipule les esprits. Il se régénère tant qu’on ne le brûle pas.

- **Attributs** : Muscle 5 · Finesse 5 · Grit 4 · Mind 4 · Will 5 · Cool 5 · Magic 3
- **Profil** : PV 25 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +10 · Fatigue 14
- **Compétences** : Melee 2 (Unarmed 2) · Sorcery 2 (Illusion 2) · Influence 4 · Stealth 3 · Perception 2
- **Équipement** : `armored-coat`

| Attaque                          | Dés | Portée  | DDF | Effets                                                           |
| -------------------------------- | --- | ------- | --- | ---------------------------------------------------------------- |
| Morsure                          | 9   | contact | 2   | ⚡ +1 dégât ; ⚡ Saignement 1                                    |
| Douleur fantôme (`phantom-pain`) | 7   | 8       | —   | 2 fatigue ; 2 réussites : Sonné ; 4 réussites : Sonné et À terre |

- **Capacités** : `terror` (3, 7 dés), `invisibility` (2, 7 dés)
- **Spécial** : sa morsure lui rend la moitié des dégâts qu’elle inflige. Au début de son tour, il récupère 2 PV, sauf s’il est En feu. En plein soleil, −2 dés à toutes ses actions.

## Esprits et démons

### Esprit errant

`wandering-shade` · Esprit · Tier 2

Ce qui reste d’un mort attaché à un lieu. Il glace, terrifie et traverse les murs.

- **Attributs** : Muscle 1 · Finesse 4 · Grit 2 · Mind 2 · Will 5 · Cool 3 · Magic 3
- **Profil** : PV 16 · Armure 0 · Esquive 1 · Déplacement 5 (vol) · Initiative +7 · Fatigue 12
- **Compétences** : Sorcery 2 (Destruction 1, Illusion 2)

| Attaque            | Dés | Portée       | DDF   | Effets                                    |
| ------------------ | --- | ------------ | ----- | ----------------------------------------- |
| Toucher glacial    | 6   | contact      | 2 DDP | Perforant 3 ; ⚡ +1 dégât ; ⚡ Ralenti    |
| Terreur (`terror`) | 7   | 8 (zone 5×5) | —     | 3 fatigue ; 2 réussites : Effrayé 2 tours |

- **Capacités** : `phantom-noise` (0, 7 dés)
- **Spécial** : immatériel : traverse murs et portes ; les armes ordinaires ne lui infligent que la moitié des dégâts (arrondie à l’inférieur), les sorts et les invocations normalement. Insensible à Empoisonné, Saignement, À terre, Entravé et repoussé. Ne s’éloigne pas à plus de 20 cases de son lieu.

### Guerrier de la ruche

`insect-warrior` · Esprit insecte · Tier 2

Esprit insecte incarné dans un corps de chitine, de la taille d’un homme, aux pattes avant en faux.

- **Attributs** : Muscle 5 · Finesse 4 · Grit 4 · Mind 1 · Will 3 · Cool 2 · Magic 2
- **Profil** : PV 22 · Armure 2 · Esquive 1 · Déplacement 5 · Initiative +6 · Fatigue 10
- **Compétences** : Melee 2 (Blades 1) · Perception 1

| Attaque     | Dés | Portée  | DDF | Effets                                    |
| ----------- | --- | ------- | --- | ----------------------------------------- |
| Pattes-faux | 8   | contact | 2   | Allonge ; ⚡ +1 dégât ; ⚡⚡ Saignement 1 |

- **Spécial** : se déplace sur les murs et les plafonds ; ignore les malus de blessure ; insensible à Effrayé. +1 dé contre une cible adjacente à une autre créature de la ruche.

### Reine de la ruche

`hive-queen` · Esprit insecte · Tier 3

Cœur d’un nid d’esprits insectes, énorme et lente, entourée de ses enfants. Elle ne quitte jamais son nid.

- **Attributs** : Muscle 6 · Finesse 3 · Grit 7 · Mind 3 · Will 6 · Cool 4 · Magic 5
- **Profil** : PV 40 · Armure 2 · Esquive 1 · Déplacement 3 · Initiative +7 · Fatigue 19
- **Compétences** : Melee 2 (Blades 1) · Summoning 3 (Spirits 2) · Sorcery 2 (Illusion 1)

| Attaque            | Dés | Portée       | DDF | Effets                                            |
| ------------------ | --- | ------------ | --- | ------------------------------------------------- |
| Dard               | 9   | contact      | 3   | Allonge ; Lourde ; ⚡ +2 dégâts ; ⚡⚡ Empoisonné |
| Terreur (`terror`) | 8   | 8 (zone 5×5) | —   | 3 fatigue ; 2 réussites : Effrayé 2 tours         |

- **Capacités** : invocations `swarm-spirit` (2), `mantis-spirit` (3)
- **Spécial** : grande taille ; ignore les malus de blessure. À 0 PV, ses invocations disparaissent et chaque `hive-cultist` et `insect-warrior` présent devient Sonné.

### Démon affranchi

`unbound-demon` · Démon · Tier 3

Démon qui a survécu à son invocateur et ne retournera pas de lui-même dans son monde. Il propose des pactes avant de combattre.

- **Attributs** : Muscle 6 · Finesse 4 · Grit 6 · Mind 4 · Will 6 · Cool 5 · Magic 5
- **Profil** : PV 36 · Armure 2 · Esquive 1 · Déplacement 5 · Initiative +9 · Fatigue 18
- **Compétences** : Melee 2 (Blades 1) · Sorcery 2 (Destruction 2, Illusion 2) · Influence 4 · Perception 2

| Attaque                   | Dés | Portée       | DDF   | Effets                                                           |
| ------------------------- | --- | ------------ | ----- | ---------------------------------------------------------------- |
| Griffes                   | 9   | contact      | 3     | Allonge ; ⚡ +1 dégât ; ⚡ Saignement 1                          |
| Boule de feu (`fireball`) | 9   | 10           | 3 DDP | 2 fatigue ; sort puissant ; zone 3×3 ; ⚡ +1 dégât ; ⚡ En feu 1 |
| Terreur (`terror`)        | 9   | 8 (zone 5×5) | —     | 3 fatigue ; 2 réussites : Effrayé 2 tours                        |

- **Spécial** : insensible à En feu. Un personnage qui commence son tour adjacent au démon devient Effrayé, sauf s’il réussit un test de Will moyen (2 réussites). La `warding-chalk` l’arrête comme une invocation.

## Invocations

**Statut : proposition.** Fiches des créatures des [cartes d’invocation](summons.md). PV, armure, esquive, déplacement, attaques et pouvoirs sont repris des cartes ; attributs et compétences sont proposés pour retrouver leurs réserves. La carte garde le coût, la durée et la contrepartie de l’invocateur. Une créature invoquée par un ennemi utilise la même fiche.

- **Profil** : PV, armure, esquive et déplacement fixés par la fiche ; Initiative = Finesse + Cool ; Fatigue = 2 × Will + Grit.
- **Attaque à distance naturelle** : Finesse + Ranged, sans spécialisation. Le corps à corps suit la [convention Melee](#conventions-de-calcul).

### Élémentaires

#### Escarbille

`cinder-wisp` · Élémentaire · Tier 1

Braise volante née d’un feu de poubelle. Elle virevolte autour de sa cible et la brûle au contact.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 1 · Mind 1 · Will 2 · Cool 3 · Magic 1
- **Profil** : PV 8 · Armure 0 · Esquive 1 · Déplacement 5 · Initiative +6 · Fatigue 5
- **Compétences** : Melee 1

| Attaque | Dés | Portée  | DDF | Effets      |
| ------- | --- | ------- | --- | ----------- |
| Brûlure | 4   | contact | 1   | ⚡ En feu 1 |

- **Spécial** : insensible à En feu.

#### Fournaise errante

`furnace-elemental` · Élémentaire · Tier 2

Silhouette de flammes sorties d’une chaudière éventrée. Elle crache le feu à distance.

- **Attributs** : Muscle 3 · Finesse 4 · Grit 3 · Mind 1 · Will 3 · Cool 3 · Magic 2
- **Profil** : PV 14 · Armure 0 · Esquive 1 · Déplacement 5 · Initiative +7 · Fatigue 9
- **Compétences** : Ranged 2

| Attaque        | Dés | Portée | DDF | Effets                    |
| -------------- | --- | ------ | --- | ------------------------- |
| Jet de flammes | 6   | 6      | 2   | ⚡ +1 dégât ; ⚡ En feu 1 |

- **Spécial** : insensible à En feu.

#### Tyran des cendres

`ember-tyrant` · Élémentaire · Tier 3

Colonne de feu et de cendres haute comme un immeuble bas. Il noie un carrefour sous les flammes.

- **Attributs** : Muscle 5 · Finesse 5 · Grit 5 · Mind 2 · Will 4 · Cool 4 · Magic 3
- **Profil** : PV 22 · Armure 1 · Esquive 1 · Déplacement 5 · Initiative +9 · Fatigue 13
- **Compétences** : Ranged 3

| Attaque            | Dés | Portée | DDF | Effets                    |
| ------------------ | --- | ------ | --- | ------------------------- |
| Torrent de cendres | 8   | 8      | 2   | ⚡ +1 dégât ; ⚡ En feu 1 |

- **Spécial** : insensible à En feu. Une fois par invocation, pour 2 actions, son attaque couvre une zone 3×3 à portée.

#### Courant d’air

`draft-sprite` · Élémentaire · Tier 1

Tourbillon de papiers gras et de poussière qui siffle dans les ruelles.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 1 · Mind 1 · Will 2 · Cool 4 · Magic 1
- **Profil** : PV 8 · Armure 0 · Esquive 2 · Déplacement 6 (vol) · Initiative +7 · Fatigue 5
- **Compétences** : Ranged 1

| Attaque | Dés | Portée | DDF | Effets                              |
| ------- | --- | ------ | --- | ----------------------------------- |
| Souffle | 4   | 4      | 1   | ⚡ +1 dégât ; ⚡ repoussé de 1 case |

- **Spécial** : vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.

#### Bourrasque

`gale-elemental` · Élémentaire · Tier 2

Vent hurlant canalisé entre les tours, qui renverse les passants et arrache les enseignes.

- **Attributs** : Muscle 2 · Finesse 4 · Grit 2 · Mind 1 · Will 3 · Cool 4 · Magic 2
- **Profil** : PV 14 · Armure 0 · Esquive 2 · Déplacement 6 (vol) · Initiative +8 · Fatigue 8
- **Compétences** : Ranged 2

| Attaque      | Dés | Portée | DDF | Effets                                             |
| ------------ | --- | ------ | --- | -------------------------------------------------- |
| Coup de vent | 6   | 6      | 2   | ⚡ +1 dégât ; ⚡ repoussé de 1 case ; ⚡⚡ À terre |

- **Spécial** : vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.

#### Souverain des tempêtes

`storm-sovereign` · Élémentaire · Tier 3

Nuage d’orage chargé d’électricité, qui frappe de la foudre et grille les circuits.

- **Attributs** : Muscle 3 · Finesse 5 · Grit 3 · Mind 2 · Will 5 · Cool 5 · Magic 3
- **Profil** : PV 22 · Armure 0 · Esquive 2 · Déplacement 6 (vol) · Initiative +10 · Fatigue 13
- **Compétences** : Ranged 3

| Attaque | Dés | Portée | DDF | Effets                                          |
| ------- | --- | ------ | --- | ----------------------------------------------- |
| Foudre  | 8   | 10     | 2   | Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité |

- **Spécial** : vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.

#### Ruissellement

`gutter-trickle` · Élémentaire · Tier 1

Eau de caniveau animée, qui s’enroule autour des chevilles et éteint les flammes.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 3 · Mind 1 · Will 2 · Cool 2 · Magic 1
- **Profil** : PV 10 · Armure 0 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 7
- **Compétences** : Melee 2

| Attaque     | Dés | Portée  | DDF | Effets     |
| ----------- | --- | ------- | --- | ---------- |
| Gifle d’eau | 5   | contact | 1   | ⚡ Ralenti |

- **Spécial** : insensible à En feu. 1 action : retire 1 niveau d’En feu à un allié adjacent.

#### Lame de fond

`undertow-elemental` · Élémentaire · Tier 2

Masse d’eau trouble remontée des collecteurs, qui projette des vagues lourdes.

- **Attributs** : Muscle 4 · Finesse 4 · Grit 4 · Mind 1 · Will 3 · Cool 3 · Magic 2
- **Profil** : PV 18 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +7 · Fatigue 10
- **Compétences** : Ranged 2

| Attaque | Dés | Portée | DDF | Effets                                  |
| ------- | --- | ------ | --- | --------------------------------------- |
| Ressac  | 6   | 4      | 2   | ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ À terre |

- **Spécial** : insensible à En feu. 1 action : retire tous les niveaux d’En feu d’un allié adjacent.

#### Matriarche des crues

`flood-matriarch` · Élémentaire · Tier 3

Crue vivante qui envahit une rue entière, emporte et immobilise ceux qu’elle frappe.

- **Attributs** : Muscle 5 · Finesse 5 · Grit 5 · Mind 2 · Will 5 · Cool 4 · Magic 3
- **Profil** : PV 26 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +9 · Fatigue 15
- **Compétences** : Ranged 3

| Attaque | Dés | Portée | DDF | Effets                                  |
| ------- | --- | ------ | --- | --------------------------------------- |
| Vague   | 8   | 6      | 2   | ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Entravé |

- **Spécial** : insensible à En feu. 1 action : retire tous les niveaux d’En feu de chaque allié à 2 cases.

#### Limaille

`scrap-filings` · Élémentaire · Tier 1

Nuée de copeaux métalliques et de clous rouillés qui lacère tout ce qu’elle touche.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 3 · Mind 1 · Will 1 · Cool 2 · Magic 1
- **Profil** : PV 10 · Armure 1 · Esquive 0 · Déplacement 4 · Initiative +5 · Fatigue 5
- **Compétences** : Melee 1

| Attaque    | Dés | Portée  | DDF | Effets          |
| ---------- | --- | ------- | --- | --------------- |
| Lacération | 4   | contact | 1   | ⚡ Saignement 1 |

- **Spécial** : insensible à Saignement. Court-circuité : perd son armure tant que dure l’état.

#### Carcasse d’armatures

`rebar-elemental` · Élémentaire · Tier 2

Squelette de fers à béton tordus, qui frappe de loin avec ses tiges hérissées.

- **Attributs** : Muscle 4 · Finesse 2 · Grit 5 · Mind 1 · Will 2 · Cool 2 · Magic 2
- **Profil** : PV 16 · Armure 2 · Esquive 0 · Déplacement 4 · Initiative +4 · Fatigue 9
- **Compétences** : Melee 2

| Attaque       | Dés | Portée  | DDF | Effets                                  |
| ------------- | --- | ------- | --- | --------------------------------------- |
| Tiges d’acier | 6   | contact | 2   | Allonge ; ⚡ +1 dégât ; ⚡ Saignement 1 |

- **Spécial** : insensible à Saignement. Court-circuité : perd son armure tant que dure l’état.

#### Colosse de poutrelles

`girder-colossus` · Élémentaire · Tier 3

Assemblage de poutrelles d’acier arrachées à un chantier, qui balaie la rue d’un seul bras.

- **Attributs** : Muscle 7 · Finesse 2 · Grit 7 · Mind 1 · Will 3 · Cool 2 · Magic 3
- **Profil** : PV 26 · Armure 3 · Esquive 0 · Déplacement 3 · Initiative +4 · Fatigue 13
- **Compétences** : Melee 2

| Attaque   | Dés | Portée  | DDF | Effets                                                            |
| --------- | --- | ------- | --- | ----------------------------------------------------------------- |
| Poutrelle | 9   | contact | 3   | Lourde ; Allonge ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1 |

- **Spécial** : insensible à Saignement. Court-circuité : perd son armure tant que dure l’état et devient Sonné.

#### Tas de gravats

`rubble-heap` · Élémentaire · Tier 1

Amas de gravats qui se traîne lentement et sert de rempart à ceux qui le suivent.

- **Attributs** : Muscle 4 · Finesse 1 · Grit 4 · Mind 1 · Will 1 · Cool 1 · Magic 1
- **Profil** : PV 12 · Armure 1 · Esquive 0 · Déplacement 3 · Initiative +2 · Fatigue 6
- **Compétences** : Melee 1

| Attaque         | Dés | Portée  | DDF | Effets       |
| --------------- | --- | ------- | --- | ------------ |
| Coup de gravats | 5   | contact | 1   | ⚡⚡ À terre |

- **Spécial** : compte comme un couvert pour un allié placé derrière lui.

#### Dalle marcheuse

`slab-walker` · Élémentaire · Tier 2

Dalle de béton dressée sur des moignons de piliers, impossible à renverser.

- **Attributs** : Muscle 5 · Finesse 1 · Grit 6 · Mind 1 · Will 2 · Cool 1 · Magic 2
- **Profil** : PV 20 · Armure 2 · Esquive 0 · Déplacement 3 · Initiative +2 · Fatigue 10
- **Compétences** : Melee 1

| Attaque       | Dés | Portée  | DDF | Effets                     |
| ------------- | --- | ------- | --- | -------------------------- |
| Coup de dalle | 6   | contact | 2   | ⚡ +1 dégât ; ⚡⚡ À terre |

- **Spécial** : compte comme un couvert pour un allié placé derrière elle ; ne peut pas être repoussée ni mise À terre.

#### Titan de l’échangeur

`overpass-titan` · Élémentaire · Tier 3

Pile de pont arrachée à l’échangeur, qui écrase et projette tout ce qui se trouve devant elle.

- **Attributs** : Muscle 8 · Finesse 1 · Grit 8 · Mind 1 · Will 3 · Cool 1 · Magic 3
- **Profil** : PV 30 · Armure 2 · Esquive 0 · Déplacement 3 · Initiative +2 · Fatigue 14
- **Compétences** : Melee 1

| Attaque    | Dés | Portée  | DDF | Effets                                                      |
| ---------- | --- | ------- | --- | ----------------------------------------------------------- |
| Écrasement | 9   | contact | 3   | Lourde ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases |

- **Spécial** : compte comme un couvert pour un allié placé derrière lui ; ne peut pas être repoussé ni mis À terre.

### Démons

#### Créancier

`debt-collector` · Démon · Tier 1

Petit démon en costume râpé, qui vient toujours réclamer son dû.

- **Attributs** : Muscle 3 · Finesse 3 · Grit 3 · Mind 2 · Will 3 · Cool 3 · Magic 1
- **Profil** : PV 10 · Armure 0 · Esquive 1 · Déplacement 4 · Initiative +6 · Fatigue 9
- **Compétences** : Melee 2

| Attaque | Dés | Portée  | DDF | Effets      |
| ------- | --- | ------- | --- | ----------- |
| Griffes | 5   | contact | 1   | ⚡ +1 dégât |

#### Rancune

`spite-shade` · Démon · Tier 1

Ombre mauvaise qui frappe de loin et sème la peur.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 1 · Mind 2 · Will 3 · Cool 3 · Magic 1
- **Profil** : PV 8 · Armure 0 · Esquive 2 · Déplacement 5 · Initiative +6 · Fatigue 7
- **Compétences** : Ranged 1

| Attaque          | Dés | Portée | DDF | Effets                   |
| ---------------- | --- | ------ | --- | ------------------------ |
| Trait de rancune | 4   | 6      | 1   | ⚡ +1 dégât ; ⚡ Effrayé |

#### Sangsue d’ombre

`shadow-leech` · Démon · Tier 1

Ombre visqueuse qui se colle à sa proie et se nourrit de son sang.

- **Attributs** : Muscle 2 · Finesse 3 · Grit 3 · Mind 1 · Will 2 · Cool 2 · Magic 1
- **Profil** : PV 10 · Armure 0 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 7
- **Compétences** : Melee 1

| Attaque | Dés | Portée  | DDF | Effets          |
| ------- | --- | ------- | --- | --------------- |
| Succion | 4   | contact | 1   | ⚡ Saignement 1 |

- **Spécial** : récupère 1 PV quand son attaque inflige des dégâts.

#### Brute du pacte

`pact-brute` · Démon · Tier 2

Masse de muscles cornue, liée par un pacte qu’elle respecte mal : elle frappe ce qui est le plus près.

- **Attributs** : Muscle 5 · Finesse 2 · Grit 5 · Mind 1 · Will 3 · Cool 2 · Magic 2
- **Profil** : PV 18 · Armure 1 · Esquive 0 · Déplacement 4 · Initiative +4 · Fatigue 11
- **Compétences** : Melee 2

| Attaque | Dés | Portée  | DDF | Effets                     |
| ------- | --- | ------- | --- | -------------------------- |
| Poings  | 7   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ À terre |

#### Chuchoteur

`whisperer` · Démon · Tier 2

Démon sans visage qui murmure à distance des paroles qui blessent et terrifient.

- **Attributs** : Muscle 1 · Finesse 4 · Grit 2 · Mind 4 · Will 4 · Cool 4 · Magic 2
- **Profil** : PV 14 · Armure 0 · Esquive 2 · Déplacement 5 · Initiative +8 · Fatigue 10
- **Compétences** : Ranged 2

| Attaque | Dés | Portée | DDF | Effets                     |
| ------- | --- | ------ | --- | -------------------------- |
| Murmure | 6   | 8      | 2   | ⚡ +1 dégât ; ⚡⚡ Effrayé |

#### Limier de suie

`soot-hound` · Démon · Tier 2

Chien de fumée noire lancé sur une seule proie, qu’il ne lâche plus.

- **Attributs** : Muscle 4 · Finesse 4 · Grit 4 · Mind 1 · Will 3 · Cool 3 · Magic 2
- **Profil** : PV 16 · Armure 1 · Esquive 1 · Déplacement 6 · Initiative +7 · Fatigue 10
- **Compétences** : Melee 2

| Attaque | Dés | Portée  | DDF | Effets                        |
| ------- | --- | ------- | --- | ----------------------------- |
| Morsure | 6   | contact | 2   | ⚡ +1 dégât ; ⚡ Saignement 1 |

- **Spécial** : l’invocateur désigne une proie à l’arrivée : le limier n’attaque qu’elle.

#### Mange-serment

`oath-eater` · Démon · Tier 3

Démon massif qui se nourrit des promesses de son invocateur et perce les armures.

- **Attributs** : Muscle 6 · Finesse 3 · Grit 6 · Mind 3 · Will 5 · Cool 4 · Magic 3
- **Profil** : PV 24 · Armure 2 · Esquive 1 · Déplacement 4 · Initiative +7 · Fatigue 16
- **Compétences** : Melee 2 (Unarmed 1)

| Attaque   | Dés | Portée  | DDF | Effets                    |
| --------- | --- | ------- | --- | ------------------------- |
| Mâchoires | 9   | contact | 2   | Perforant 1 ; ⚡ +1 dégât |

#### Écorcheur

`flayer` · Démon · Tier 3

Démon aux bras terminés en crochets, rapide et cruel, attiré par le sang.

- **Attributs** : Muscle 5 · Finesse 6 · Grit 4 · Mind 2 · Will 4 · Cool 4 · Magic 3
- **Profil** : PV 22 · Armure 1 · Esquive 2 · Déplacement 5 · Initiative +10 · Fatigue 12
- **Compétences** : Melee 2 (Blades 1)

| Attaque  | Dés | Portée  | DDF | Effets                                              |
| -------- | --- | ------- | --- | --------------------------------------------------- |
| Crochets | 9   | contact | 3   | Lourde ; Allonge ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1 |

#### Héraut de l’effroi

`dread-herald` · Démon · Tier 3

Démon drapé d’ombre dont l’arrivée glace tous ceux qui l’entourent.

- **Attributs** : Muscle 3 · Finesse 5 · Grit 4 · Mind 4 · Will 6 · Cool 5 · Magic 3
- **Profil** : PV 22 · Armure 1 · Esquive 1 · Déplacement 4 · Initiative +10 · Fatigue 16
- **Compétences** : Ranged 3

| Attaque      | Dés | Portée | DDF | Effets                   |
| ------------ | --- | ------ | --- | ------------------------ |
| Cri d’effroi | 8   | 8      | 2   | ⚡ +1 dégât ; ⚡ Effrayé |

- **Spécial** : à son arrivée, chaque personnage à 2 cases de lui, alliés compris, est Effrayé.

### Esprits animaux

#### Esprit rat des ruelles

`rat-spirit` · Esprit · Tier 1

Rat spectral, rapide et vicieux, dont la morsure empoisonne.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 1 · Mind 1 · Will 2 · Cool 3 · Magic 1
- **Profil** : PV 8 · Armure 0 · Esquive 2 · Déplacement 5 · Initiative +6 · Fatigue 5
- **Compétences** : Melee 1

| Attaque | Dés | Portée  | DDF | Effets                        |
| ------- | --- | ------- | --- | ----------------------------- |
| Morsure | 4   | contact | 1   | ⚡ +1 dégât ; ⚡⚡ Empoisonné |

#### Esprit corneille

`crow-spirit` · Esprit · Tier 1

Corneille d’ombre qui fond sur sa cible et la désigne aux autres.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 1 · Mind 2 · Will 2 · Cool 4 · Magic 1
- **Profil** : PV 8 · Armure 0 · Esquive 2 · Déplacement 6 (vol) · Initiative +7 · Fatigue 5
- **Compétences** : Melee 1

| Attaque     | Dés | Portée  | DDF | Effets    |
| ----------- | --- | ------- | --- | --------- |
| Coup de bec | 4   | contact | 1   | ⚡ Marqué |

- **Spécial** : vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.

#### Essaim grouillant

`swarm-spirit` · Esprit · Tier 1

Nuage d’insectes spectraux qui pique tout ce qui l’entoure, sans distinction.

- **Attributs** : Muscle 1 · Finesse 3 · Grit 2 · Mind 1 · Will 1 · Cool 2 · Magic 1
- **Profil** : PV 10 · Armure 0 · Esquive 1 · Déplacement 4 · Initiative +5 · Fatigue 4
- **Compétences** : Melee 1

| Attaque | Dés | Portée                             | DDF | Effets          |
| ------- | --- | ---------------------------------- | --- | --------------- |
| Piqûres | 4   | zone : toutes les cases adjacentes | 1   | ⚡⚡ Empoisonné |

- **Spécial** : esprit insecte.

#### Esprit loup des friches

`wolf-spirit` · Esprit · Tier 2

Loup gris des terrains vagues, qui chasse en meute avec les alliés de son invocateur.

- **Attributs** : Muscle 4 · Finesse 4 · Grit 4 · Mind 2 · Will 3 · Cool 4 · Magic 2
- **Profil** : PV 16 · Armure 1 · Esquive 1 · Déplacement 6 · Initiative +8 · Fatigue 10
- **Compétences** : Melee 2

| Attaque | Dés | Portée  | DDF | Effets                     |
| ------- | --- | ------- | --- | -------------------------- |
| Morsure | 6   | contact | 2   | ⚡ +1 dégât ; ⚡⚡ À terre |

- **Spécial** : +1 dé contre une cible adjacente à un allié du loup.

#### Esprit chouette des toits

`owl-spirit` · Esprit · Tier 2

Chouette silencieuse des toits, qui voit ce qui se cache et frappe aux yeux.

- **Attributs** : Muscle 2 · Finesse 4 · Grit 2 · Mind 3 · Will 3 · Cool 4 · Magic 2
- **Profil** : PV 14 · Armure 0 · Esquive 2 · Déplacement 6 (vol) · Initiative +8 · Fatigue 8
- **Compétences** : Melee 2

| Attaque | Dés | Portée  | DDF | Effets                     |
| ------- | --- | ------- | --- | -------------------------- |
| Serres  | 6   | contact | 2   | ⚡ +1 dégât ; ⚡⚡ Aveuglé |

- **Spécial** : vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité. 1 action : un ennemi Caché en ligne de vue à 6 cases perd Caché.

#### Mante des néons

`mantis-spirit` · Esprit · Tier 2

Mante géante aux reflets de néon, attirée par les blessés.

- **Attributs** : Muscle 3 · Finesse 5 · Grit 3 · Mind 1 · Will 2 · Cool 3 · Magic 2
- **Profil** : PV 14 · Armure 1 · Esquive 2 · Déplacement 5 · Initiative +8 · Fatigue 7
- **Compétences** : Melee 1 (Blades 1)

| Attaque     | Dés | Portée  | DDF | Effets                                              |
| ----------- | --- | ------- | --- | --------------------------------------------------- |
| Pattes-faux | 7   | contact | 3   | Lourde ; Allonge ; ⚡ +2 dégâts ; ⚡⚡ Saignement 1 |

- **Spécial** : esprit insecte.

#### Grand ours de rouille

`bear-spirit` · Esprit · Tier 3

Ours immense au pelage de rouille, qui protège les siens de son corps.

- **Attributs** : Muscle 6 · Finesse 3 · Grit 7 · Mind 2 · Will 4 · Cool 3 · Magic 3
- **Profil** : PV 30 · Armure 2 · Esquive 0 · Déplacement 4 · Initiative +6 · Fatigue 15
- **Compétences** : Melee 2

| Attaque       | Dés | Portée  | DDF | Effets                     |
| ------------- | --- | ------- | --- | -------------------------- |
| Coup de patte | 8   | contact | 2   | ⚡ +1 dégât ; ⚡⚡ À terre |

- **Spécial** : compte comme un couvert pour un allié placé derrière lui.

#### Tisseuse des câbles

`spider-spirit` · Esprit · Tier 3

Araignée tissée de câbles électriques, qui chasse depuis les murs et les plafonds.

- **Attributs** : Muscle 3 · Finesse 5 · Grit 4 · Mind 2 · Will 4 · Cool 3 · Magic 3
- **Profil** : PV 22 · Armure 1 · Esquive 2 · Déplacement 5 · Initiative +8 · Fatigue 12
- **Compétences** : Ranged 3

| Attaque     | Dés | Portée | DDF | Effets                                     |
| ----------- | --- | ------ | --- | ------------------------------------------ |
| Jet de soie | 8   | 6      | 2   | ⚡ +1 dégât ; ⚡ Entravé ; ⚡⚡ Empoisonné |

- **Spécial** : se déplace sur les murs et les plafonds.

#### Ruche mère

`hive-spirit` · Esprit · Tier 3

Ruche spectrale lente et enflée, qui crache des dards et porte un essaim en elle.

- **Attributs** : Muscle 3 · Finesse 4 · Grit 6 · Mind 2 · Will 5 · Cool 3 · Magic 3
- **Profil** : PV 24 · Armure 1 · Esquive 0 · Déplacement 3 · Initiative +7 · Fatigue 16
- **Compétences** : Ranged 4

| Attaque       | Dés | Portée | DDF | Effets                        |
| ------------- | --- | ------ | --- | ----------------------------- |
| Nuée de dards | 8   | 6      | 2   | ⚡ +1 dégât ; ⚡⚡ Empoisonné |

- **Spécial** : esprit insecte.

## Points à préciser

- **Validation** : toutes les valeurs sont des propositions calibrées sur les [dégâts visés par tier](rules.md#tiers) et sur les cartes existantes ; le créateur les ajuste.
- **Melee** : attribut définitif (Muscle ou Finesse) ; les réserves seront recalculées.
- **Blessures** : les paliers s’appliquent-ils aux créatures, esprits et machines ? Les fiches le supposent, sauf mention « ignore les malus de blessure ».
- **Termes à définir** : vol, nuée, immatériel, grande taille, durci, terrain difficile et « repoussé ».
- **Attributs** d’Influence et d’Engineering ; tests opposés (Stealth contre Perception).
- **Récompenses** : XP et butin par tier de menace.
- **Nombre d’invocations** simultanées d’un PNJ invocateur.
- **Personnages uniques** : les PNJ nommés d’une campagne se dérivent de ces fiches et restent dans les données du scénario, pas ici.
