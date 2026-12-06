# Techniques

<!-- Généré depuis content/catalogs/techniques.ts ; ne pas éditer ce fichier. -->

Le personnage dépense des **points d’expérience** pour apprendre une technique, par exemple un coup, un tir, une parade, une ruse ou un entraînement.

- Chaque technique a un **prérequis** : un rang de compétence, de spécialisation ou d’attribut.
- Une technique **active** coûte sa **fatigue à chaque utilisation**. Aucune technique ne se paie une fois pour donner un bonus jusqu’à la fin du combat.
- Sans assez de [fatigue](attributs#fatigue), une technique active est inutilisable.
- Une technique **passive** s’applique en permanence, sans action ni fatigue, tant que son prérequis est rempli.

Les [sorts](magie), les invocations et les [scripts](hacking#scripts) sont les techniques des mages et des pirates. Ils ont leur propre chapitre, comme les [techniques magiques](magie#techniques-magiques).

## Types d’utilisation

Ces types d’utilisation s’appliquent aussi aux scripts, aux consommables et aux accessoires qui demandent une activation.

| Type       | Utilisation                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------- |
| Action     | Coûte 1 point d’action                                                                                          |
| 2 actions  | Coûte 2 points d’action                                                                                         |
| Réaction   | Coûte le point de réaction                                                                                      |
| Déclenchée | Sans action : s’ajoute à une attaque, à une [Parade](equipement#boucliers) ou à un sort au moment où on le fait |
| Passive    | Toujours active : ni action, ni fatigue                                                                         |

- Une technique de type Action ou 2 actions **est** une action. Deux d’entre elles ne se combinent pas sur la même attaque : Entaille profonde puis Frappe précise font deux attaques.
- Les techniques Déclenchées s’ajoutent librement à une attaque. Les combos sont encouragés.
- Une technique Passive s’applique à toute action qui remplit ses conditions, y compris une autre technique.

## Corps à corps

Prérequis en Melee ou dans ses spécialisations : Blades, Whips, Impact, Unarmed.

| Identifiant        | Tier | Nom               | Prérequis | Type      | Fatigue | Effet                                                                                              |
| ------------------ | ---- | ----------------- | --------- | --------- | ------- | -------------------------------------------------------------------------------------------------- |
| `low-blow`         | 1    | Coup bas          | Unarmed 1 | Action    | 1       | Attaque à mains nues ; 2 réussites : la cible est À terre                                          |
| `shoulder-charge`  | 1    | Charge            | Melee 1   | Action    | 1       | Se déplacer d’au plus la moitié de son Déplacement en ligne droite, puis attaquer au corps à corps |
| `deep-cut`         | 1    | Entaille profonde | Blades 1  | Action    | 1       | Attaque à la lame ; si elle inflige des dégâts : Saignement 2                                      |
| `lash-pull`        | 1    | Traction          | Whips 1   | Action    | 1       | Attaque au fouet sans dégâts ; 2 réussites : la cible est tirée de 2 cases vers vous               |
| `grapple`          | 1    | Saisie            | Unarmed 1 | Action    | 1       | Attaque à mains nues sans dégâts ; 2 réussites : la cible est Entravée                             |
| `martial-arts`     | 1    | Arts martiaux     | Unarmed 2 | Passive   | —       | Vous êtes expert en arts martiaux : vos attaques à mains nues ignorent le malus de −1 dégât        |
| `opportunist`      | 1    | Opportuniste      | Melee 2   | Passive   | —       | Vos attaques d’opportunité gagnent +2 dés                                                          |
| `riposte`          | 2    | Riposte           | Melee 3   | Réaction  | 2       | Quand une attaque au corps à corps vous rate : contre-attaque immédiate                            |
| `precise-strike`   | 2    | Frappe précise    | Blades 2  | Action    | 2       | L’attaque gagne Perforant 2                                                                        |
| `feint`            | 2    | Feinte            | Melee 2   | Action    | 2       | La cible perd son esquive contre votre prochaine attaque de ce tour                                |
| `disarming-strike` | 2    | Frappe désarmante | Melee 2   | Action    | 2       | L’attaque au corps à corps gagne Désarmement                                                       |
| `sweeping-blow`    | 2    | Balayage          | Impact 2  | Action    | 2       | Un seul jet d’attaque contre 2 ennemis adjacents ; 3 réussites : ils sont aussi À terre            |
| `flurry`           | 2    | Enchaînement      | Unarmed 2 | Action    | 2       | Deux attaques à mains nues contre la même cible                                                    |
| `keen-edge`        | 2    | Fil du rasoir     | Blades 3  | Passive   | —       | Attaque à la lame, 4 réussites : la cible subit aussi Saignement 1                                 |
| `staggering-blows` | 2    | Coups ébranlants  | Impact 3  | Passive   | —       | Attaque avec une arme contondante, 4 réussites : la cible est aussi repoussée d’1 case             |
| `blade-dance`      | 3    | Danse des lames   | Blades 3  | 2 actions | 3       | Une attaque contre chaque ennemi adjacent                                                          |
| `crushing-blow`    | 3    | Coup dévastateur  | Impact 3  | 2 actions | 3       | +3 dés d’effets, Perforant 2 ; si l’attaque inflige des dégâts : À terre                           |
| `constant-guard`   | 3    | Garde constante   | Melee 4   | Passive   | —       | Une fois par tour, une attaque d’opportunité ne coûte pas votre point de réaction                  |

## Tir

Prérequis en Ranged ou dans ses spécialisations : Pistols, Crossbows, Snipers, Assault Rifles.

| Identifiant         | Tier | Nom                | Prérequis        | Type      | Fatigue | Effet                                                                                                     |
| ------------------- | ---- | ------------------ | ---------------- | --------- | ------- | --------------------------------------------------------------------------------------------------------- |
| `point-blank-shot`  | 1    | Tir à bout portant | Pistols 1        | Action    | 1       | Attaque au pistolet contre une cible adjacente : +2 dés                                                   |
| `pinning-bolt`      | 1    | Carreau cloueur    | Crossbows 1      | Action    | 1       | Attaque à l’arbalète ; 2 réussites : la cible est aussi Ralentie                                          |
| `controlled-burst`  | 1    | Rafale contrôlée   | Assault Rifles 1 | Action    | 1       | Attaque en Rafale : elle ne subit pas le recul et ne compte pas pour celui des rafales suivantes          |
| `steady-aim`        | 1    | Visée stable       | Ranged 2         | Passive   | —       | Une attaque à distance qui bénéficie de l’action Viser gagne aussi +2 dés                                 |
| `suppressive-fire`  | 2    | Tir de suppression | Assault Rifles 2 | 2 actions | 2       | Zone 3×3 jusqu’à votre prochain tour : tout ennemi qui s’y déplace subit une attaque, une fois par ennemi |
| `called-shot`       | 2    | Tir ciblé          | Ranged 2         | Action    | 2       | −1 précision ; si l’attaque inflige des dégâts : Ralenti ou Saignement 2, au choix                        |
| `snap-shot`         | 2    | Tir réflexe        | Ranged 3         | Réaction  | 2       | Quand un ennemi entre dans votre ligne de vue ou s’y déplace : attaque à distance avec −2 dés             |
| `piercing-shot`     | 2    | Tir traversant     | Snipers 2        | Action    | 2       | La cible ne bénéficie pas de son couvert contre cette attaque                                             |
| `patient-hunter`    | 2    | Chasseur patient   | Snipers 3        | Passive   | —       | Une attaque au fusil de précision qui bénéficie de l’action Viser gagne aussi Perforant 1                 |
| `deadly-shot`       | 3    | Tir mortel         | Snipers 3        | 2 actions | 3       | +1 précision, +3 dés d’effets, Perforant 2                                                                |
| `fan-fire`          | 3    | Tir en éventail    | Pistols 3        | 2 actions | 3       | Une attaque au pistolet contre chaque ennemi situé à 3 cases ou moins                                     |
| `bullet-storm`      | 3    | Déluge de plomb    | Assault Rifles 3 | 2 actions | 3       | Tir automatique sur une zone de 5×5 cases au lieu de 3×3                                                  |
| `in-the-crosshairs` | 3    | Dans le viseur     | Ranged 4         | Passive   | —       | Vos attaques à distance contre une cible Marquée gagnent +2 dés d’effets                                  |

## Ruse et réflexes

Prérequis en Stealth, en Perception ou en Finesse.

| Identifiant       | Tier | Nom                        | Prérequis    | Type     | Fatigue | Effet                                                                                               |
| ----------------- | ---- | -------------------------- | ------------ | -------- | ------- | --------------------------------------------------------------------------------------------------- |
| `dive`            | 1    | Plongeon                   | Finesse 3    | Réaction | 1       | Quand on est visé : se déplacer d’1 case ; si on atteint un couvert, −1 précision à l’attaque       |
| `spot-target`     | 1    | Repérage                   | Perception 1 | Action   | 1       | Test de Perception contre une cible en vue ; 2 réussites : la cible est Marquée                     |
| `keen-senses`     | 1    | Sens aiguisés              | Perception 2 | Passive  | —       | +2 dés aux tests de Perception pour cibler un personnage Caché                                      |
| `silent-takedown` | 2    | Neutralisation silencieuse | Stealth 3    | Action   | 2       | Attaque au corps à corps en étant Caché : +1 précision, +2 dégâts                                   |
| `danger-sense`    | 2    | Sens du danger             | Perception 3 | Réaction | 2       | Quand une attaque vous vise : +1 esquive contre cette attaque                                       |
| `ambusher`        | 2    | Embuscade                  | Stealth 3    | Passive  | —       | Une attaque portée en étant Caché gagne +2 dés                                                      |
| `kip-up`          | 2    | Rétablissement             | Finesse 4    | Passive  | —       | Une fois par tour, se relever ne coûte aucune action                                                |
| `vanish`          | 3    | Disparition                | Stealth 4    | Réaction | 3       | Après avoir attaqué ou subi une attaque : se déplacer de 2 cases et devenir Caché, même à découvert |

## Endurance et volonté

Prérequis en Grit, en Will ou en Athletics.

| Identifiant   | Tier | Nom            | Prérequis        | Type    | Fatigue | Effet                                                                                                      |
| ------------- | ---- | -------------- | ---------------- | ------- | ------- | ---------------------------------------------------------------------------------------------------------- |
| `climber`     | 1    | Grimpeur       | Athletics 2      | Passive | —       | Monter ou descendre ne coûte qu’1 point de déplacement par case de hauteur ; +2 dés aux tests pour grimper |
| `sturdy`      | 1    | Robuste        | Grit 3           | Passive | —       | +2 PV maximum                                                                                              |
| `deep-breath` | 2    | Souffle long   | Grit 4 ou Will 4 | Passive | —       | L’action Souffler rend 1 point de fatigue de plus                                                          |
| `hard-boiled` | 2    | Dur à cuire    | Grit 4           | Passive | —       | Une blessure légère ne vous inflige aucun malus                                                            |
| `iron-will`   | 2    | Volonté de fer | Will 4           | Passive | —       | Les sorts d’Illusion qui vous visent perdent 1 dé de plus ; vous ne pouvez pas être Effrayé                |
| `unbreakable` | 3    | Increvable     | Grit 5           | Passive | —       | Une blessure grave ne vous inflige que −1 dé, sans malus d’esquive ni de déplacement                       |

## Styles de combat

Le set d’armes actif fixe le [style de combat](equipement#styles-de-combat) du personnage. Une technique de style ne s’utilise que si le set actif correspond à son style.

### Deux armes

Set actif : deux armes à une main.

| Identifiant          | Tier | Nom           | Prérequis            | Type       | Fatigue | Effet                                                                                                                                |
| -------------------- | ---- | ------------- | -------------------- | ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `off-hand-strike`    | 1    | Seconde main  | Melee 1 ou Ranged 1  | Déclenchée | 1       | Quand votre 2e attaque du tour est portée avec l’autre arme que la 1re : +2 dés d’effets pour cette attaque                          |
| `opening-strike`     | 1    | Ouverture     | Melee 1              | Action     | 1       | Attaque au corps à corps ; si elle inflige des dégâts, votre prochaine attaque de ce tour avec l’autre arme gagne +2 dés             |
| `crossfire`          | 1    | Tir croisé    | Pistols 1            | Action     | 1       | Attaque au pistolet ; si vous avez déjà attaqué cette cible ce tour avec l’autre arme : +1 précision                                 |
| `twin-strike`        | 2    | Double frappe | Melee 2              | Action     | 2       | Une fois par tour : une attaque au corps à corps avec chaque arme, chacune avec −2 dés                                               |
| `twin-barrage`       | 2    | Feu jumelé    | Pistols 2            | 2 actions  | 2       | Un seul jet d’attaque au pistolet avec +2 dés ; lancez les dés d’effets des deux armes et utilisez les effets de l’une ou de l’autre |
| `ambidexterity`      | 2    | Ambidextrie   | Melee 3 ou Ranged 3  | Passive    | —       | Votre 2e attaque du tour gagne +1 dé si elle est portée avec l’autre arme que la 1re                                                 |
| `relentless-assault` | 3    | Déchaînement  | Melee 3 ou Pistols 3 | 2 actions  | 3       | Trois attaques en alternant vos deux armes ; la 3e subit −2 dés                                                                      |

### Arme seule

Set actif : une seule arme, sans bouclier ni seconde arme.

| Identifiant       | Tier | Nom                | Prérequis           | Type       | Fatigue | Effet                                                                                                                                      |
| ----------------- | ---- | ------------------ | ------------------- | ---------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `duelist-stance`  | 1    | Garde de duelliste | Melee 1             | Déclenchée | 1       | Une attaque au corps à corps contre une cible adjacente à aucun de vos alliés gagne +2 dés                                                 |
| `free-hand-shove` | 1    | Bourrade           | Unarmed 1           | Action     | 1       | Avec une arme à une main : attaque à mains nues sans dégâts, de la main libre ; 2 réussites : la cible est repoussée de 2 cases            |
| `heavy-swing`     | 1    | Frappe appuyée     | Melee 1             | Action     | 1       | Attaque au corps à corps avec une arme à Deux mains, ou une arme à une main tenue à deux mains ; si elle inflige des dégâts : +1 dégât     |
| `lunge`           | 2    | Fente              | Melee 2             | Action     | 2       | L’attaque au corps à corps gagne Allonge ; si elle inflige des dégâts, vous pouvez reculer d’1 case sans provoquer d’attaque d’opportunité |
| `braced-shot`     | 2    | Tir posé           | Ranged 2            | Action     | 2       | Attaque à distance avec une arme à Deux mains, si vous ne vous êtes pas déplacé ce tour : +1 précision                                     |
| `footwork`        | 2    | Jeu de jambes      | Melee 3             | Passive    | —       | Un ennemi que vous avez attaqué au corps à corps ce tour ne peut pas vous porter d’attaque d’opportunité                                   |
| `weapon-mastery`  | 3    | Maîtrise d’arme    | Melee 4 ou Ranged 4 | Déclenchée | 3       | Une attaque gagne +1 précision, +2 dés d’effets et Perforant 1                                                                             |

### Bouclier

Set actif : une arme à une main et un bouclier.

| Identifiant        | Tier | Nom                | Prérequis | Type       | Fatigue | Effet                                                                                                                                                                                    |
| ------------------ | ---- | ------------------ | --------- | ---------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shield-bash`      | 1    | Coup de bouclier   | Melee 1   | Action     | 1       | Attaque au corps à corps avec le bouclier, sans dés d’effets ; 2 réussites : la cible est aussi repoussée d’1 case                                                                       |
| `high-guard`       | 1    | Garde haute        | Melee 1   | Déclenchée | 1       | Quand une attaque que vous parez inflige quand même des dégâts, réduisez-les de 2                                                                                                        |
| `interpose`        | 1    | Interposition      | Melee 1   | Réaction   | 1       | Quand un allié adjacent est visé par une attaque que votre bouclier peut parer : Parade à sa place, avec les mêmes limites de cumul                                                      |
| `shielded-advance` | 2    | Avancée à couvert  | Melee 2   | Action     | 2       | Se déplacer ; jusqu’au début de votre prochain tour, votre bouclier compte comme un couvert contre les attaques à distance                                                               |
| `double-parry`     | 2    | Double parade      | Melee 2   | Réaction   | 2       | Quand vous êtes visé alors que votre point de réaction est déjà dépensé : Parade sans point de réaction, une fois par tour                                                               |
| `sustained-guard`  | 2    | Garde tenace       | Melee 3   | Passive    | —       | Votre Parade s’applique à toutes les attaques du même attaquant jusqu’à la fin de son tour                                                                                               |
| `shield-charge`    | 3    | Charge au bouclier | Melee 3   | 2 actions  | 3       | Se déplacer en ligne droite d’au plus son Déplacement, puis attaquer au corps à corps avec +1 précision ; si l’attaque inflige des dégâts : la cible est repoussée de 2 cases et À terre |
