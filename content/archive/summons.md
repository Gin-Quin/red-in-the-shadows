# Invocations

**Statut : premières cartes proposées, à valider.** Voir [les règles d’invocation](rules.md#invocations) et les [tiers](rules.md#tiers).

Rappel des règles validées : invoquer coûte **1 action** et compte toujours comme un [sort puissant](rules.md#sorts-puissants) : dans le même tour, l’invocateur ne fait aucune autre action offensive (ni attaque, ni sort offensif, ni autre invocation). La créature joue pendant le tour de son propriétaire et dispose de **tous ses points d’action (2)** dès son arrivée. Une invocation est toujours **temporaire**. Compétence : Summoning, spécialisations Elementals, Demons et Spirits (esprits animaux). Tier 1 accessible avec Magic 2 ; tiers 2 et 3 avec Magic 3.

Notation : chaque carte donne le coût, la durée et la contrepartie de l’invocation ; la créature joue avec sa **fiche** du [bestiaire](bestiary.md#invocations) (attributs, compétences, profil, attaques et pouvoirs). Ses réserves sont calculées comme celles d’un personnage (attribut + compétence + spécialisation), moins l’esquive adverse (minimum 1 dé). ⚡ = un éclair dépensé (DDF : éclair sur 4 ou 5, 2 éclairs sur un 6) ; chaque effet payé en éclairs peut l’être plusieurs fois ; seuls les états cumulables (En feu, Saignement) en profitent. Portée en cases de 2 m ; « contact » = case adjacente. Les mots-clés sont ceux d’[equipment.md](equipment.md#mots-clés), les états ceux des [règles](rules.md#autres-états).

**Proposition** : la fatigue est le coût d’invocation (2 / 3 / 4 selon le tier). La durée se compte en tours de l’invocateur, tour d’arrivée compris (3 / 4 / 5 selon le tier) ; la créature disparaît à la fin du dernier tour, ou dès que ses PV tombent à 0. Une créature « retournée » contre son invocateur est contrôlée par le MJ jusqu’à la fin de sa durée.

## Élémentaires

**Statut : proposition.** Spécialisation Elementals. Le métal et le béton naissent de la ville : ferraille, armatures, dalles.

| Identifiant          | Tier | Nom                    | Prérequis                 | Fatigue | Durée   | Contrepartie | Fiche                                       |
| -------------------- | ---- | ---------------------- | ------------------------- | ------- | ------- | ------------ | ------------------------------------------- |
| `cinder-wisp`        | 1    | Escarbille             | Summoning 1               | 2       | 3 tours | —            | [fiche](bestiary.md#escarbille)             |
| `furnace-elemental`  | 2    | Fournaise errante      | Summoning 2, Elementals 1 | 3       | 4 tours | —            | [fiche](bestiary.md#fournaise-errante)      |
| `ember-tyrant`       | 3    | Tyran des cendres      | Summoning 3, Elementals 2 | 4       | 5 tours | —            | [fiche](bestiary.md#tyran-des-cendres)      |
| `draft-sprite`       | 1    | Courant d’air          | Summoning 1               | 2       | 3 tours | —            | [fiche](bestiary.md#courant-dair)           |
| `gale-elemental`     | 2    | Bourrasque             | Summoning 2, Elementals 1 | 3       | 4 tours | —            | [fiche](bestiary.md#bourrasque)             |
| `storm-sovereign`    | 3    | Souverain des tempêtes | Summoning 3, Elementals 2 | 4       | 5 tours | —            | [fiche](bestiary.md#souverain-des-tempêtes) |
| `gutter-trickle`     | 1    | Ruissellement          | Summoning 1               | 2       | 3 tours | —            | [fiche](bestiary.md#ruissellement)          |
| `undertow-elemental` | 2    | Lame de fond           | Summoning 2, Elementals 1 | 3       | 4 tours | —            | [fiche](bestiary.md#lame-de-fond)           |
| `flood-matriarch`    | 3    | Matriarche des crues   | Summoning 3, Elementals 2 | 4       | 5 tours | —            | [fiche](bestiary.md#matriarche-des-crues)   |
| `scrap-filings`      | 1    | Limaille               | Summoning 1               | 2       | 3 tours | —            | [fiche](bestiary.md#limaille)               |
| `rebar-elemental`    | 2    | Carcasse d’armatures   | Summoning 2, Elementals 1 | 3       | 4 tours | —            | [fiche](bestiary.md#carcasse-darmatures)    |
| `girder-colossus`    | 3    | Colosse de poutrelles  | Summoning 3, Elementals 2 | 4       | 5 tours | —            | [fiche](bestiary.md#colosse-de-poutrelles)  |
| `rubble-heap`        | 1    | Tas de gravats         | Summoning 1               | 2       | 3 tours | —            | [fiche](bestiary.md#tas-de-gravats)         |
| `slab-walker`        | 2    | Dalle marcheuse        | Summoning 2, Elementals 1 | 3       | 4 tours | —            | [fiche](bestiary.md#dalle-marcheuse)        |
| `overpass-titan`     | 3    | Titan de l’échangeur   | Summoning 3, Elementals 2 | 4       | 5 tours | —            | [fiche](bestiary.md#titan-de-léchangeur)    |

## Démons

**Statut : proposition.** Spécialisation Demons. Un démon frappe plus fort que les autres invocations de son tier, mais chaque carte porte une **contrepartie**.

| Identifiant      | Tier | Nom                | Prérequis             | Fatigue | Durée   | Contrepartie                                                                                                                                                         | Fiche                                  |
| ---------------- | ---- | ------------------ | --------------------- | ------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `debt-collector` | 1    | Créancier          | Summoning 1           | 2       | 3 tours | Au début de chaque tour de l’invocateur après celui d’arrivée, celui-ci paie 1 fatigue ou le démon disparaît                                                         | [fiche](bestiary.md#créancier)         |
| `spite-shade`    | 1    | Rancune            | Summoning 1           | 2       | 3 tours | Chaque attaque qui inflige des dégâts au démon coûte 1 fatigue à l’invocateur                                                                                        | [fiche](bestiary.md#rancune)           |
| `shadow-leech`   | 1    | Sangsue d’ombre    | Summoning 1           | 2       | 3 tours | À la fin d’un tour où elle n’a infligé aucun dégât, l’invocateur subit Saignement 1                                                                                  | [fiche](bestiary.md#sangsue-dombre)    |
| `pact-brute`     | 2    | Brute du pacte     | Summoning 2, Demons 1 | 3       | 4 tours | Attaque toujours le personnage le plus proche qu’elle peut atteindre ce tour, alliés et invocateur compris                                                           | [fiche](bestiary.md#brute-du-pacte)    |
| `whisperer`      | 2    | Chuchoteur         | Summoning 2, Demons 1 | 3       | 4 tours | L’invocateur est Marqué tant que le démon est présent                                                                                                                | [fiche](bestiary.md#chuchoteur)        |
| `soot-hound`     | 2    | Limier de suie     | Summoning 2, Demons 1 | 3       | 4 tours | Au début de chaque tour de l’invocateur, celui-ci fait un test de Will de difficulté 2 ; en cas d’échec, le limier se retourne contre lui jusqu’à la fin de sa durée | [fiche](bestiary.md#limier-de-suie)    |
| `oath-eater`     | 3    | Mange-serment      | Summoning 3, Demons 2 | 4       | 5 tours | Au début de chaque tour de l’invocateur après celui d’arrivée, celui-ci paie 1 fatigue ; sinon le démon se retourne contre lui                                       | [fiche](bestiary.md#mange-serment)     |
| `flayer`         | 3    | Écorcheur          | Summoning 3, Demons 2 | 4       | 5 tours | Si l’invocateur subit une blessure grave ou en a déjà une, le démon se retourne contre lui                                                                           | [fiche](bestiary.md#écorcheur)         |
| `dread-herald`   | 3    | Héraut de l’effroi | Summoning 3, Demons 2 | 4       | 5 tours | Tant qu’il est présent, l’invocateur ne peut pas Souffler                                                                                                            | [fiche](bestiary.md#héraut-de-leffroi) |

## Esprits animaux

**Statut : proposition.** Spécialisation Spirits. Les esprits des bêtes de la ville sont des alliés loyaux ; les esprits insectes sont malveillants et portent leur propre contrepartie.

| Identifiant     | Tier | Nom                       | Prérequis              | Fatigue | Durée   | Contrepartie                                                                                                                                                                    | Fiche                                          |
| --------------- | ---- | ------------------------- | ---------------------- | ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `rat-spirit`    | 1    | Esprit rat des ruelles    | Summoning 1            | 2       | 3 tours | —                                                                                                                                                                               | [fiche](bestiary.md#esprit-rat-des-ruelles)    |
| `crow-spirit`   | 1    | Esprit corneille          | Summoning 1            | 2       | 3 tours | —                                                                                                                                                                               | [fiche](bestiary.md#esprit-corneille)          |
| `swarm-spirit`  | 1    | Essaim grouillant         | Summoning 1            | 2       | 3 tours | Sa zone touche aussi les alliés et l’invocateur ; à la fin d’un tour où il n’a attaqué personne, il se déplace vers le personnage le plus proche, quel qu’il soit, et l’attaque | [fiche](bestiary.md#essaim-grouillant)         |
| `wolf-spirit`   | 2    | Esprit loup des friches   | Summoning 2, Spirits 1 | 3       | 4 tours | —                                                                                                                                                                               | [fiche](bestiary.md#esprit-loup-des-friches)   |
| `owl-spirit`    | 2    | Esprit chouette des toits | Summoning 2, Spirits 1 | 3       | 4 tours | —                                                                                                                                                                               | [fiche](bestiary.md#esprit-chouette-des-toits) |
| `mantis-spirit` | 2    | Mante des néons           | Summoning 2, Spirits 1 | 3       | 4 tours | Si un personnage atteint d’une blessure grave se trouve à portée de son déplacement, alliés et invocateur compris, elle attaque le plus proche d’entre eux                      | [fiche](bestiary.md#mante-des-néons)           |
| `bear-spirit`   | 3    | Grand ours de rouille     | Summoning 3, Spirits 2 | 4       | 5 tours | —                                                                                                                                                                               | [fiche](bestiary.md#grand-ours-de-rouille)     |
| `spider-spirit` | 3    | Tisseuse des câbles       | Summoning 3, Spirits 2 | 4       | 5 tours | Si elle n’a mis aucun ennemi inconscient à la fin de sa durée, elle attaque une fois l’invocateur avant de disparaître                                                          | [fiche](bestiary.md#tisseuse-des-câbles)       |
| `hive-spirit`   | 3    | Ruche mère                | Summoning 3, Spirits 2 | 4       | 5 tours | Quand elle est détruite ou que sa durée expire, un `swarm-spirit` apparaît sur sa case pour 3 tours, hostile à tous et contrôlé par le MJ                                       | [fiche](bestiary.md#ruche-mère)                |

## Points à préciser

- **Actions des créatures** : réaction et attaque d’opportunité, Visée, Mode défensif et Sprint pour une créature.
- **Test d’invocation éventuel** : les cartes ne supposent aucun jet. Un test de Magic + Summoning + spécialisation pourrait conditionner l’arrivée, la durée ou le contrôle de la créature.
- **Nombre de créatures simultanées** : non fixé. Les contreparties des démons et des esprits insectes supposent une seule créature par invocateur.
- **Contrôle des créatures** : par le joueur ou par le MJ. Les cartes supposent que le joueur contrôle sa créature, et le MJ une créature retournée ou hostile.
- **Blessures des créatures** : les paliers de [blessures](rules.md#blessures) s’appliquent-ils, ou la créature agit-elle à pleine puissance jusqu’à 0 PV ?
- **Fin de l’invocation** : renvoi volontaire par l’invocateur, et sort de la créature si l’invocateur tombe inconscient.
- **Coût et durée** : fatigue 2 / 3 / 4 et durée 3 / 4 / 5 tours sont des propositions, plus chères que les sorts du même tier (0 à 1 / 2 / 3).
- **Termes non définis** : vol, terrain difficile et « repoussé » sont repris des sorts mais n’ont pas encore de règle.
