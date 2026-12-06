# Compétences

**Statut : liste validée, entrées détaillées à compléter.** Progression : Attribut → Compétence → Spécialisation. Voir [les règles de compétences](rules.md#10-compétences).

## Index

| Identifiant   | Compétence  | Attribut         | Spécialisations                                | Statut      |
| ------------- | ----------- | ---------------- | ---------------------------------------------- | ----------- |
| `melee`       | Melee       | Muscle / Finesse | Blades, Whips, Impact, Unarmed                 | Validée     |
| `ranged`      | Ranged      | Finesse          | Pistols, Crossbows, Snipers, Assault Rifles    | Validée     |
| `stealth`     | Stealth     | Finesse          |                                                | Validée     |
| `perception`  | Perception  | Cool             |                                                | Validée     |
| `hacking`     | Hacking     | Mind             | Backdoor, Cyber Defense, Cyber Attack          | Validée     |
| `sorcery`     | Sorcery     | Magic            | Destruction, Illusion, Restoration, Alteration | Validée     |
| `summoning`   | Summoning   | Magic            | Spirits, Elementals, Demons                    | Validée     |
| `athletics`   | Athletics   | Muscle           | À définir                                      | Validée     |
| `influence`   | Influence   | À définir        | À définir                                      | Validée     |
| `engineering` | Engineering | À définir        | À définir                                      | Proposition |

## Capacités de combat

**Statut : proposition.** Cartes de capacité, acquises en plus des rangs de compétence. Toutes coûtent de la fatigue : combattre est fatigant. Voir les [tiers](rules.md#tiers).

| Identifiant        | Tier | Nom                        | Prérequis        | Type      | Fatigue | Effet                                                                                                     |
| ------------------ | ---- | -------------------------- | ---------------- | --------- | ------- | --------------------------------------------------------------------------------------------------------- |
| `low-blow`         | 1    | Coup bas                   | Unarmed 1        | Action    | 1       | Attaque à mains nues ; 2 réussites : la cible est À terre                                                 |
| `dive`             | 1    | Plongeon                   | Finesse 3        | Réaction  | 1       | Quand on est visé : se déplacer d’1 case ; si on atteint un couvert, −1 précision à l’attaque             |
| `shoulder-charge`  | 1    | Charge                     | Melee 1          | Action    | 1       | Se déplacer d’au plus la moitié de son Déplacement en ligne droite, puis attaquer au corps à corps        |
| `deep-cut`         | 1    | Entaille profonde          | Blades 1         | Action    | 1       | Attaque à la lame ; si elle inflige des dégâts : Saignement 2                                             |
| `lash-pull`        | 1    | Traction                   | Whips 1          | Action    | 1       | Attaque au fouet sans dégâts ; 2 réussites : la cible est tirée de 2 cases vers vous                      |
| `grapple`          | 1    | Saisie                     | Unarmed 1        | Action    | 1       | Attaque à mains nues sans dégâts ; 2 réussites : la cible est Entravée                                    |
| `point-blank-shot` | 1    | Tir à bout portant         | Pistols 1        | Action    | 1       | Attaque au pistolet contre une cible adjacente : +2 dés                                                   |
| `pinning-bolt`     | 1    | Carreau cloueur            | Crossbows 1      | Action    | 1       | Attaque à l’arbalète ; 2 réussites : la cible est aussi Ralentie                                          |
| `controlled-burst` | 1    | Rafale contrôlée           | Assault Rifles 1 | Action    | 1       | Attaque en Rafale : elle ne subit pas le recul et ne compte pas pour celui des rafales suivantes          |
| `spot-target`      | 1    | Repérage                   | Perception 1     | Action    | 1       | Test de Perception contre une cible en vue ; 2 réussites : la cible est Marquée                           |
| `riposte`          | 2    | Riposte                    | Melee 3          | Réaction  | 2       | Quand une attaque au corps à corps vous rate : contre-attaque immédiate                                   |
| `precise-strike`   | 2    | Frappe précise             | Blades 2         | Action    | 2       | L’attaque gagne Perforant 2                                                                               |
| `suppressive-fire` | 2    | Tir de suppression         | Assault Rifles 2 | 2 actions | 2       | Zone 3×3 jusqu’à votre prochain tour : tout ennemi qui s’y déplace subit une attaque, une fois par ennemi |
| `feint`            | 2    | Feinte                     | Melee 2          | Action    | 2       | La cible perd son esquive contre votre prochaine attaque de ce tour                                       |
| `disarming-strike` | 2    | Frappe désarmante          | Melee 2          | Action    | 2       | L’attaque au corps à corps gagne Désarmement                                                              |
| `sweeping-blow`    | 2    | Balayage                   | Impact 2         | Action    | 2       | Un seul jet d’attaque contre 2 ennemis adjacents ; 3 réussites : ils sont aussi À terre                   |
| `flurry`           | 2    | Enchaînement               | Unarmed 2        | Action    | 2       | Deux attaques à mains nues contre la même cible                                                           |
| `called-shot`      | 2    | Tir ciblé                  | Ranged 2         | Action    | 2       | −1 précision ; si l’attaque inflige des dégâts : Ralenti ou Saignement 2, au choix                        |
| `snap-shot`        | 2    | Tir réflexe                | Ranged 3         | Réaction  | 2       | Quand un ennemi entre dans votre ligne de vue ou s’y déplace : attaque à distance avec −2 dés             |
| `piercing-shot`    | 2    | Tir traversant             | Snipers 2        | Action    | 2       | La cible ne bénéficie pas de son couvert contre cette attaque                                             |
| `silent-takedown`  | 2    | Neutralisation silencieuse | Stealth 3        | Action    | 2       | Attaque au corps à corps en étant Caché : +1 précision, +2 dégâts                                         |
| `danger-sense`     | 2    | Sens du danger             | Perception 3     | Réaction  | 2       | Quand une attaque vous vise : +1 esquive contre cette attaque                                             |
| `blade-dance`      | 3    | Danse des lames            | Blades 3         | 2 actions | 3       | Une attaque contre chaque ennemi adjacent                                                                 |
| `deadly-shot`      | 3    | Tir mortel                 | Snipers 3        | 2 actions | 3       | +1 précision, +3 DDF, Perforant 2                                                                         |
| `crushing-blow`    | 3    | Coup dévastateur           | Impact 3         | 2 actions | 3       | +3 DDF, Perforant 2 ; si l’attaque inflige des dégâts : À terre                                           |
| `fan-fire`         | 3    | Tir en éventail            | Pistols 3        | 2 actions | 3       | Une attaque au pistolet contre chaque ennemi situé à 3 cases ou moins                                     |
| `bullet-storm`     | 3    | Déluge de plomb            | Assault Rifles 3 | 2 actions | 3       | Tir automatique sur une zone de 5×5 cases au lieu de 3×3                                                  |
| `vanish`           | 3    | Disparition                | Stealth 4        | Réaction  | 3       | Après avoir attaqué ou subi une attaque : se déplacer de 2 cases et devenir Caché, même à découvert       |

## Techniques de combat

**Statut : proposition.** Cartes de capacité propres à un [style de combat](rules.md#styles-de-combat) : une technique ne s’utilise que si le set d’armes actif correspond à son style. Toutes coûtent de la fatigue à chaque utilisation. Les techniques Déclenchées se cumulent sur une même attaque ; deux techniques de type Action ne se combinent pas (voir les [types de capacités](rules.md#types-de-capacités)). Type « Déclenchée » : voir les [types de capacités](rules.md#types-de-capacités).

| Identifiant          | Tier | Nom                | Style      | Prérequis            | Type       | Fatigue | Effet                                                                                                                                                                                    |
| -------------------- | ---- | ------------------ | ---------- | -------------------- | ---------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `off-hand-strike`    | 1    | Seconde main       | Deux armes | Melee 1 ou Ranged 1  | Déclenchée | 1       | Quand votre 2e attaque du tour est portée avec l’autre arme que la 1re : +2 DDF pour cette attaque                                                                                       |
| `opening-strike`     | 1    | Ouverture          | Deux armes | Melee 1              | Action     | 1       | Attaque au corps à corps ; si elle inflige des dégâts, votre prochaine attaque de ce tour avec l’autre arme gagne +2 dés                                                                 |
| `crossfire`          | 1    | Tir croisé         | Deux armes | Pistols 1            | Action     | 1       | Attaque au pistolet ; si vous avez déjà attaqué cette cible ce tour avec l’autre arme : +1 précision                                                                                     |
| `twin-strike`        | 2    | Double frappe      | Deux armes | Melee 2              | Action     | 2       | Une fois par tour : une attaque au corps à corps avec chaque arme, chacune avec −2 dés                                                                                                   |
| `twin-barrage`       | 2    | Feu jumelé         | Deux armes | Pistols 2            | 2 actions  | 2       | Un seul jet d’attaque au pistolet avec +2 dés ; lancez les DDF des deux armes et utilisez les effets de l’une ou de l’autre                                                              |
| `relentless-assault` | 3    | Déchaînement       | Deux armes | Melee 3 ou Pistols 3 | 2 actions  | 3       | Trois attaques en alternant vos deux armes ; la 3e subit −2 dés                                                                                                                          |
| `duelist-stance`     | 1    | Garde de duelliste | Arme seule | Melee 1              | Déclenchée | 1       | Une attaque au corps à corps contre une cible adjacente à aucun de vos alliés gagne +2 dés                                                                                               |
| `free-hand-shove`    | 1    | Bourrade           | Arme seule | Unarmed 1            | Action     | 1       | Avec une arme à une main : attaque à mains nues sans dégâts, de la main libre ; 2 réussites : la cible est repoussée de 2 cases                                                          |
| `heavy-swing`        | 1    | Frappe appuyée     | Arme seule | Melee 1              | Action     | 1       | Attaque au corps à corps avec une arme à Deux mains, ou une arme à une main tenue à deux mains ; si elle inflige des dégâts : +1 dégât                                                   |
| `lunge`              | 2    | Fente              | Arme seule | Melee 2              | Action     | 2       | L’attaque au corps à corps gagne Allonge ; si elle inflige des dégâts, vous pouvez reculer d’1 case sans provoquer d’attaque d’opportunité                                               |
| `braced-shot`        | 2    | Tir posé           | Arme seule | Ranged 2             | Action     | 2       | Attaque à distance avec une arme à Deux mains, si vous ne vous êtes pas déplacé ce tour : +1 précision                                                                                   |
| `weapon-mastery`     | 3    | Maîtrise d’arme    | Arme seule | Melee 4 ou Ranged 4  | Déclenchée | 3       | Une attaque gagne +1 précision, +2 DDF et Perforant 1                                                                                                                                    |
| `shield-bash`        | 1    | Coup de bouclier   | Bouclier   | Melee 1              | Action     | 1       | Attaque au corps à corps avec le bouclier, sans DDF ; 2 réussites : la cible est aussi repoussée d’1 case                                                                                |
| `high-guard`         | 1    | Garde haute        | Bouclier   | Melee 1              | Déclenchée | 1       | Quand une attaque que vous parez inflige quand même des dégâts, réduisez-les de 2                                                                                                        |
| `interpose`          | 1    | Interposition      | Bouclier   | Melee 1              | Réaction   | 1       | Quand un allié adjacent est visé par une attaque que votre bouclier peut parer : Parade à sa place, avec les mêmes limites de cumul                                                      |
| `shielded-advance`   | 2    | Avancée à couvert  | Bouclier   | Melee 2              | Action     | 2       | Se déplacer ; jusqu’au début de votre prochain tour, votre bouclier compte comme un couvert contre les attaques à distance                                                               |
| `double-parry`       | 2    | Double parade      | Bouclier   | Melee 2              | Réaction   | 2       | Quand vous êtes visé alors que votre point de réaction est déjà dépensé : Parade sans point de réaction, une fois par tour                                                               |
| `shield-charge`      | 3    | Charge au bouclier | Bouclier   | Melee 3              | 2 actions  | 3       | Se déplacer en ligne droite d’au plus son Déplacement, puis attaquer au corps à corps avec +1 précision ; si l’attaque inflige des dégâts : la cible est repoussée de 2 cases et À terre |

## Modèle d’entrée

```markdown
### Nom de la compétence

- Identifiant : à attribuer
- Statut : proposition / validé
- Description : à définir
- Type : à définir (actif, passif ou autre si le système le prévoit)
- Acquisition et prérequis : à définir
- Déclenchement : à définir
- Cibles et portée : à définir si applicable
- Coût, limites et récupération : à définir si applicable
- Résolution et effets : à définir selon les règles
- Durée et cumul : à définir si applicable
- Interactions et arbitrage du MJ : à définir
```

## Points à préciser

Choix de l’attribut pour Melee (Muscle ou Finesse), distinction entre capacité narrative et action automatisée, progression, apprentissage et usages hors combat.
