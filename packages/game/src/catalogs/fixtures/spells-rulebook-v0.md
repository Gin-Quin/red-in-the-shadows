# Sorts

Le coût des sorts et des invocations se mesure en points de [fatigue](attributs#fatigue).

## Magie

La magie repose sur l’attribut **Magic** et sur les compétences **Sorcery** (sorts) et **Summoning** (invocations).

- Un non-mage a **Magic 0**. Le premier point coûte **6 points** ; les suivants suivent le [coût](creation#couts) normal des attributs.
- Le Magic utilisable ne dépasse jamais l’**Essence restante** (6 − Charge des [implants](cyberware#implants-et-magie)). Les points achetés au-delà restent inactifs.

| Magic | Accès                                                   |
| ----- | ------------------------------------------------------- |
| 1     | Vision astrale                                          |
| 2     | Sorts mineurs : sorts et invocations de tier 1          |
| 3+    | Magicien à part entière : tous les sorts (tiers 2 et 3) |

## Lancer un sort

- Lancer un sort coûte **1 action** et sa fatigue.
- Un sort peut se lancer sans assez de fatigue : chaque point manquant coûte **1 PV**.
- **Dés de sort = Magic + Sorcery + spécialisation indiquée.**
- Un sort offensif suit les règles d’[attaque](combat#attaque) : esquive adverse, seuil 4+, 1 dégât par réussite.
- Un sort sans attaque ni nombre de réussites requis réussit automatiquement : on paie sa fatigue sans lancer de dés.
- Une zone touche aussi les alliés et le lanceur, sauf mention contraire (« chaque ennemi », « chaque allié »).
- **Sorts mentaux** : contre un sort d’Illusion, la cible retire **Will / 3** dés (arrondi à l’inférieur), comme une esquive.
- Portée en cases de 2 m. « Contact » = case adjacente.

## Dés de pouvoir

Un sort lance des **dés de pouvoir** à la place des [dés d’effets](combat#des-d-effets-et-eclairs). Ils suivent les mêmes règles : 1 éclair sur 4 ou 5, 2 éclairs sur un 6. Mais chaque **1** coûte **1 point de fatigue de plus** au lanceur.

## Sorts puissants

Un **sort puissant** coûte 1 action, mais le lanceur ne fait aucune autre action offensive dans le même tour : ni attaque, ni autre sort offensif, ni invocation.

## Destruction

| Identifiant       | Tier | Nom              | Fatigue | Portée | Résolution et effets                                                                                                                                                                                     |
| ----------------- | ---- | ---------------- | ------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `force-bolt`      | 1    | Trait de force   | 0       | 8      | Attaque, 1 dé de pouvoir ; ⚡ +1 dégât                                                                                                                                                                   |
| `spark`           | 1    | Étincelle        | 1       | 6      | Attaque, 1 dé de pouvoir ; ⚡ En feu 1                                                                                                                                                                   |
| `frost-shard`     | 1    | Éclat de givre   | 1       | 8      | Attaque, 1 dé de pouvoir ; ⚡ Ralenti                                                                                                                                                                    |
| `fireball`        | 2    | Boule de feu     | 2       | 10     | Sort puissant ; zone 3×3 ; attaque, 3 dés de pouvoir ; ⚡ +1 dégât ; ⚡ En feu 1                                                                                                                         |
| `lightning-bolt`  | 2    | Foudre           | 2       | 12     | Attaque, 3 dés de pouvoir ; Perforant 2 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité                                                                                                                              |
| `shockwave`       | 2    | Onde de choc     | 2       | soi    | Zone : toutes les cases adjacentes ; attaque, 2 dés de pouvoir ; ⚡ repoussé de 1 case ; ⚡⚡ À terre                                                                                                    |
| `chain-lightning` | 3    | Éclair en chaîne | 3       | 12     | Sort puissant ; attaque, 4 dés de pouvoir ; ⚡ +3 dégâts ; ⚡ Court-circuité ; ⚡⚡ rebond : mêmes réussites et éclairs sur une nouvelle cible à 3 cases de la précédente, qui applique sa propre armure |
| `inferno`         | 3    | Brasier          | 3       | 12     | Sort puissant ; zone 5×5 ; attaque, 4 dés de pouvoir ; ⚡ +2 dégâts ; ⚡ En feu 1                                                                                                                        |

## Illusion

| Identifiant     | Tier | Nom              | Fatigue | Portée                | Résolution et effets                                                                                                                                    |
| --------------- | ---- | ---------------- | ------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dazzle`        | 1    | Éblouissement    | 1       | 6                     | 2 réussites : Aveuglé                                                                                                                                   |
| `phantom-noise` | 1    | Bruit fantôme    | 0       | 10                    | Un son illusoire retentit sur une case à portée ; le reconnaître comme faux demande un test de Perception dont la difficulté est le nombre de réussites |
| `telltale-aura` | 1    | Aura révélatrice | 1       | 8                     | 2 réussites : Marqué                                                                                                                                    |
| `invisibility`  | 2    | Invisibilité     | 2       | contact               | La cible est Cachée jusqu’à la fin de son prochain tour ou jusqu’à ce qu’elle attaque                                                                   |
| `mirror-images` | 2    | Images miroir    | 2       | soi                   | Pendant 3 tours ou jusqu’à ce qu’une attaque vous inflige des dégâts : −1 précision pour les attaques qui vous visent                                   |
| `phantom-pain`  | 2    | Douleur fantôme  | 2       | 8                     | 2 réussites : Sonné ; 4 réussites : Sonné et À terre                                                                                                    |
| `terror`        | 3    | Terreur          | 3       | 8, zone 5×5           | 2 réussites : chaque ennemi de la zone est Effrayé pendant 2 tours                                                                                      |
| `mass-veil`     | 3    | Voile collectif  | 3       | soi, zone 3×3 centrée | Chaque allié de la zone est Caché jusqu’à la fin de son prochain tour ou jusqu’à ce qu’il attaque                                                       |

## Restoration

| Identifiant    | Tier | Nom              | Fatigue | Portée                | Résolution et effets                                                                       |
| -------------- | ---- | ---------------- | ------- | --------------------- | ------------------------------------------------------------------------------------------ |
| `minor-heal`   | 1    | Soins mineurs    | 1       | contact               | Rend 1 PV par réussite ; retire 1 niveau de Saignement                                     |
| `purify`       | 1    | Purification     | 1       | contact               | 2 réussites : retire Empoisonné ou Aveuglé                                                 |
| `second-wind`  | 1    | Second souffle   | 1       | contact               | Une autre cible que le lanceur récupère 1 fatigue par réussite (maximum 3)                 |
| `heal`         | 2    | Soins            | 2       | contact               | Rend 2 PV par réussite ; peut réveiller un personnage inconscient                          |
| `regeneration` | 2    | Régénération     | 2       | contact               | Pendant 3 tours, la cible récupère 2 PV au début de son tour                               |
| `distant-heal` | 2    | Soins à distance | 2       | 8                     | Rend 1 PV par réussite ; retire 1 niveau de Saignement et d’En feu                         |
| `healing-wave` | 3    | Vague de soins   | 3       | soi, zone 5×5 centrée | Rend 1 PV par réussite à chaque allié de la zone ; retire tous leurs niveaux de Saignement |

## Alteration

| Identifiant    | Tier | Nom              | Fatigue | Portée  | Résolution et effets                                                              |
| -------------- | ---- | ---------------- | ------- | ------- | --------------------------------------------------------------------------------- |
| `light-step`   | 1    | Pas léger        | 1       | soi     | +2 déplacement ce tour ; ignore le terrain difficile                              |
| `night-eyes`   | 1    | Yeux de nuit     | 1       | contact | La cible gagne la vision nocturne jusqu’à la fin de la scène                      |
| `wall-walk`    | 1    | Adhérence        | 1       | soi     | Pendant 3 tours, se déplace sur les murs et les plafonds                          |
| `iron-skin`    | 2    | Peau de fer      | 2       | contact | Pendant 3 tours, la cible ne peut être ni mise À terre, ni repoussée, ni Entravée |
| `haste`        | 2    | Célérité         | 2       | contact | La cible gagne 1 point d’action à son prochain tour                               |
| `gravity-well` | 2    | Pesanteur        | 2       | 8       | Zone 3×3 ; attaque sans dégâts ; 2 réussites : Ralenti pendant 2 tours            |
| `stone-prison` | 3    | Prison de pierre | 3       | 10      | Attaque sans dégâts ; 3 réussites : Entravé et Sonné pendant 2 tours              |

## Invocations

![Une invocatrice appelle un élémentaire de béton](images/invocation.webp)

Une invocation appelle une créature qui se bat aux côtés de l’invocateur. Compétence : **Summoning**, avec les spécialisations Elementals, Demons et Spirits.

- Invoquer coûte **1 action** et compte toujours comme un [sort puissant](#sorts-puissants). Aucun jet n’est demandé.
- **Fatigue** : 2, 3 ou 4 selon le tier.
- **Durée** : 3, 4 ou 5 tours de l’invocateur selon le tier, tour d’arrivée compris. La créature disparaît à la fin du dernier tour, ou dès que ses PV tombent à 0.
- Une invocation est toujours **temporaire**. L’invocateur peut invoquer de nouveau quand il le souhaite.
- La créature joue **pendant le tour de son propriétaire** et dispose de ses **2 points d’action** dès son arrivée.
- Elle joue avec sa fiche du [bestiaire](bestiaire#invocations). La description de l’invocation précise son coût, sa durée et sa contrepartie éventuelle.
- Une créature « retournée » contre son invocateur est contrôlée par le MJ jusqu’à la fin de sa durée.
- Tier 1 : accessible avec Magic 2. Tiers 2 et 3 : Magic 3.

### Élémentaires

Spécialisation **Elementals**. Le métal et le béton naissent de la ville : ferraille, armatures, dalles.

| Identifiant          | Tier | Nom                    | Prérequis                 | Fatigue | Durée   | Contrepartie |
| -------------------- | ---- | ---------------------- | ------------------------- | ------- | ------- | ------------ |
| `cinder-wisp`        | 1    | Escarbille             | Summoning 1               | 2       | 3 tours | —            |
| `furnace-elemental`  | 2    | Fournaise errante      | Summoning 2, Elementals 1 | 3       | 4 tours | —            |
| `ember-tyrant`       | 3    | Tyran des cendres      | Summoning 3, Elementals 2 | 4       | 5 tours | —            |
| `draft-sprite`       | 1    | Courant d’air          | Summoning 1               | 2       | 3 tours | —            |
| `gale-elemental`     | 2    | Bourrasque             | Summoning 2, Elementals 1 | 3       | 4 tours | —            |
| `storm-sovereign`    | 3    | Souverain des tempêtes | Summoning 3, Elementals 2 | 4       | 5 tours | —            |
| `gutter-trickle`     | 1    | Ruissellement          | Summoning 1               | 2       | 3 tours | —            |
| `undertow-elemental` | 2    | Lame de fond           | Summoning 2, Elementals 1 | 3       | 4 tours | —            |
| `flood-matriarch`    | 3    | Matriarche des crues   | Summoning 3, Elementals 2 | 4       | 5 tours | —            |
| `scrap-filings`      | 1    | Limaille               | Summoning 1               | 2       | 3 tours | —            |
| `rebar-elemental`    | 2    | Carcasse d’armatures   | Summoning 2, Elementals 1 | 3       | 4 tours | —            |
| `girder-colossus`    | 3    | Colosse de poutrelles  | Summoning 3, Elementals 2 | 4       | 5 tours | —            |
| `rubble-heap`        | 1    | Tas de gravats         | Summoning 1               | 2       | 3 tours | —            |
| `slab-walker`        | 2    | Dalle marcheuse        | Summoning 2, Elementals 1 | 3       | 4 tours | —            |
| `overpass-titan`     | 3    | Titan de l’échangeur   | Summoning 3, Elementals 2 | 4       | 5 tours | —            |

### Démons

Spécialisation **Demons**. Un démon frappe plus fort que les autres invocations de son tier, mais son invocateur doit en accepter la **contrepartie**.

| Identifiant      | Tier | Nom                | Prérequis             | Fatigue | Durée   | Contrepartie                                                                                                                                                         |
| ---------------- | ---- | ------------------ | --------------------- | ------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `debt-collector` | 1    | Créancier          | Summoning 1           | 2       | 3 tours | Au début de chaque tour de l’invocateur après celui d’arrivée, celui-ci paie 1 fatigue ou le démon disparaît                                                         |
| `spite-shade`    | 1    | Rancune            | Summoning 1           | 2       | 3 tours | Chaque attaque qui inflige des dégâts au démon coûte 1 fatigue à l’invocateur                                                                                        |
| `shadow-leech`   | 1    | Sangsue d’ombre    | Summoning 1           | 2       | 3 tours | À la fin d’un tour où elle n’a infligé aucun dégât, l’invocateur subit Saignement 1                                                                                  |
| `pact-brute`     | 2    | Brute du pacte     | Summoning 2, Demons 1 | 3       | 4 tours | Attaque toujours le personnage le plus proche qu’elle peut atteindre ce tour, alliés et invocateur compris                                                           |
| `whisperer`      | 2    | Chuchoteur         | Summoning 2, Demons 1 | 3       | 4 tours | L’invocateur est Marqué tant que le démon est présent                                                                                                                |
| `soot-hound`     | 2    | Limier de suie     | Summoning 2, Demons 1 | 3       | 4 tours | Au début de chaque tour de l’invocateur, celui-ci fait un test de Will de difficulté 2 ; en cas d’échec, le limier se retourne contre lui jusqu’à la fin de sa durée |
| `oath-eater`     | 3    | Mange-serment      | Summoning 3, Demons 2 | 4       | 5 tours | Au début de chaque tour de l’invocateur après celui d’arrivée, celui-ci paie 1 fatigue ; sinon le démon se retourne contre lui                                       |
| `flayer`         | 3    | Écorcheur          | Summoning 3, Demons 2 | 4       | 5 tours | Si l’invocateur subit une blessure grave ou en a déjà une, le démon se retourne contre lui                                                                           |
| `dread-herald`   | 3    | Héraut de l’effroi | Summoning 3, Demons 2 | 4       | 5 tours | Tant qu’il est présent, l’invocateur ne peut pas Souffler                                                                                                            |

### Esprits animaux

Spécialisation **Spirits**. Les esprits des bêtes de la ville sont des alliés loyaux. Les esprits insectes sont malveillants et portent leur propre contrepartie.

| Identifiant     | Tier | Nom                       | Prérequis              | Fatigue | Durée   | Contrepartie                                                                                                                                                                    |
| --------------- | ---- | ------------------------- | ---------------------- | ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rat-spirit`    | 1    | Esprit rat des ruelles    | Summoning 1            | 2       | 3 tours | —                                                                                                                                                                               |
| `crow-spirit`   | 1    | Esprit corneille          | Summoning 1            | 2       | 3 tours | —                                                                                                                                                                               |
| `swarm-spirit`  | 1    | Essaim grouillant         | Summoning 1            | 2       | 3 tours | Sa zone touche aussi les alliés et l’invocateur ; à la fin d’un tour où il n’a attaqué personne, il se déplace vers le personnage le plus proche, quel qu’il soit, et l’attaque |
| `wolf-spirit`   | 2    | Esprit loup des friches   | Summoning 2, Spirits 1 | 3       | 4 tours | —                                                                                                                                                                               |
| `owl-spirit`    | 2    | Esprit chouette des toits | Summoning 2, Spirits 1 | 3       | 4 tours | —                                                                                                                                                                               |
| `mantis-spirit` | 2    | Mante des néons           | Summoning 2, Spirits 1 | 3       | 4 tours | Si un personnage atteint d’une blessure grave se trouve à portée de son déplacement, alliés et invocateur compris, elle attaque le plus proche d’entre eux                      |
| `bear-spirit`   | 3    | Grand ours de rouille     | Summoning 3, Spirits 2 | 4       | 5 tours | —                                                                                                                                                                               |
| `spider-spirit` | 3    | Tisseuse des câbles       | Summoning 3, Spirits 2 | 4       | 5 tours | Si elle n’a mis aucun ennemi inconscient à la fin de sa durée, elle attaque une fois l’invocateur avant de disparaître                                                          |
| `hive-spirit`   | 3    | Ruche mère                | Summoning 3, Spirits 2 | 4       | 5 tours | Quand elle est détruite ou que sa durée expire, un `swarm-spirit` apparaît sur sa case pour 3 tours, hostile à tous et contrôlé par le MJ                                       |
