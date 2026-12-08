# Bruitages de la table tactique

`combat.mp3` est un montage stéréo destiné à Web Audio. Les points de coupe en secondes sont dans [sound-clips.ts](../../features/tactical/sound-clips.ts). Le navigateur décode le fichier à l’ouverture du combat. La rafale enchaîne trois départs d’AK-74. Les pas sur sol sec alternent entre huit prises.

| Sons                                 | Enregistrements sources                                                                                                                               | Montage                                                                       |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Pistolet                             | OpenSoldat, `shared/sfx/colt1911-fire.wav`                                                                                                            | Coupe du silence final, réglage du grave et du niveau, fondu et encodage MP3. |
| Rafale                               | OpenSoldat, `shared/sfx/ak74-fire.wav`                                                                                                                | Même traitement. Le moteur audio cadence les trois coups.                     |
| Précision                            | OpenSoldat, `shared/sfx/barretm82-fire.wav`                                                                                                           | Même traitement, avec une traîne ramenée à 2,45 s.                            |
| Lame, fouet, coups, carreau, contact | Kenney Vleugels, _RPG Audio_. knifeSlice, knifeSlice2, drawKnife2, cloth2, cloth3, clothBelt, beltHandle2, bookClose, dropLeather, metalLatch et chop | Prises de bruitage découpées, filtrées et superposées.                        |

Les tirs, les pas, les gestes, les voix et les impacts sont adaptés des assets d’OpenSoldat v0.4, par les contributeurs d’OpenSoldat, sous licence Creative Commons Attribution 4.0 International. Les crédits et les modifications figurent également dans les métadonnées du MP3. [Fichiers sources](https://github.com/opensoldat/base/tree/5f880cdee5b50168d9d4d79026623b5624af9e40/shared/sfx) · [Licence du dépôt](https://github.com/opensoldat/base/blob/v0.4/LICENSE.txt) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr).

Les bruitages de mêlée, de carreau et de contact corporel proviennent de _RPG Audio_ de Kenney Vleugels, sous CC0 1.0. [Banque originale](https://kenney.nl/assets/rpg-audio) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

Les déplacements utilisent les pas d’OpenSoldat, l’appui dans l’eau, la réception et l’arrêt. Le changement de set, la lunette, le désarmement, les douilles et le geste pour se relever accompagnent les actions correspondantes. Les passages de balle comptent cinq prises et les ricochets sept. Les impacts distinguent gilet, métal et corps. Les voix de douleur et de mort sont réservées aux personnages et aux personnes du bestiaire. Ces prises ont été coupées, ajustées en niveau et encodées dans le montage.

Le dossier `ambience/` contient les boucles de pluie, de neige et de vent proposées dans l’éditeur de scène. Elles proviennent d’OpenSoldat, sous la même licence CC BY 4.0. Chaque MP3 porte ses crédits et sa provenance.

[Inventaire des 164 bruitages originaux d’OpenSoldat, avec durées et fichiers WAV](opensoldat/README.md).

## Sorts et invocations

Les pistes proviennent des versions publiées de **Flare: Empyrean Campaign 1.14**, **FreedroidRPG 1.0** et **The Battle for Wesnoth 1.18.6**. Chaque sort d’attaque a son propre départ. Quand le sort possède un bruitage de contact, un coup réussi le joue sur la case touchée après 275 ms, une seule fois pour une zone. [Écouter le feu, la pierre, le soin et les trois invocations de Flare](../../../../../output/apercus/sorts-sur-la-table.mp3).

### Flare

La banque `spells.mp3` et son aperçu sont distribués sous CC BY-SA 3.0. Les modifications portent sur les coupes, les niveaux, les fondus, le filtrage, la hauteur, les échos et le séquençage. [Fichiers du jeu, version 1.14](https://github.com/flareteam/flare-game/tree/v1.14/mods/fantasycore/soundfx) · [Crédits des créateurs](https://github.com/flareteam/flare-game/wiki/Credits) · [Licence de l’adaptation](https://creativecommons.org/licenses/by-sa/3.0/).

| Sources dans le jeu                | Auteur crédité                                              | Utilisation                         |
| ---------------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| `fireball`                         | artisticdude                                                | Boule de feu                        |
| `burn`                             | [Bart K, OpenGameArt](https://opengameart.org/)             | Étincelle et brasier                |
| `quake`, `shield`, `minotaur_phys` | Brandon Morris (Augmentality)                               | Onde de choc, amorce du soin, démon |
| `thunder`                          | Blender Foundation                                          | Chocs de feu et de pierre           |
| `timestop`, `heal`                 | remaxim                                                     | Pesanteur et guérison               |
| `teleporter`                       | spookymodem                                                 | Arrivée d’un élémentaire            |
| `skeleton_phys`, `skeleton_die`    | Iwan « qubodup » Gabovitch (souffle), Ljudbank (craquement) | Esprit et prison de pierre          |

### FreedroidRPG

Ces deux OGG sont copiés à l’identique. Web Audio leur applique le niveau et la position sur la table à la lecture. L’original distribué dans le jeu est aussi le fichier fourni ici. [Dépôt de la version 1.0](https://gitlab.com/freedroid/freedroid-src/-/tree/1.0/data/sound/effects) · [Notice du jeu](https://gitlab.com/freedroid/freedroid-src/-/blob/1.0/README) · [Crédits et licence distribués avec les sons](sorts-credits.txt).

| Son original                                                                 | Utilisation         |
| ---------------------------------------------------------------------------- | ------------------- |
| [Spell_ForceToEnergy_Sound_0.ogg](freedroid/Spell_ForceToEnergy_Sound_0.ogg) | Départ de la Foudre |
| [Single_Pulse.ogg](freedroid/Single_Pulse.ogg)                               | Contact électrique  |

### The Battle for Wesnoth

Les trois fichiers OGG de Lari Nieminen (zookeeper) sont redistribués à l’identique sous GNU GPL v2 ou ultérieure. Chaque extrait joue une fois au lancement du sort. [Sons du jeu](https://github.com/wesnoth/wesnoth/tree/1.18.6/data/core/sounds) · [Registre des auteurs et licences](https://github.com/wesnoth/wesnoth/blob/1.18.6/copyrights.csv).

| Sort             | Enregistrement                                                                      |
| ---------------- | ----------------------------------------------------------------------------------- |
| Éclat de givre   | [magic-dark.ogg](wesnoth/magic-dark.ogg), la vague de froid de l’adepte             |
| Éclair en chaîne | [lightning.ogg](wesnoth/lightning.ogg)                                              |
| Trait de force   | [magic-missile-2-miss.ogg](wesnoth/magic-missile-2-miss.ogg), passage du projectile |
