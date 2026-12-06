# Contenu du jeu

Les objets TypeScript de [catalogs/](catalogs/README.md) sont la source de vérité des équipements, sorts/invocations, techniques, bestiaire, implants, hacking, métatypes et véhicules. Neuf fichiers Codec distincts sont générés localement, avec le catalogue des identifiants et constantes partagés. Voir [le contrat commun](../packages/game/src/shared/README.md).

L’application affiche le livre sur `/regles`, sans connexion. Ces huit chapitres sont rendus depuis les objets, sans relire leurs tableaux Markdown. Les chapitres généraux encore non migrés restent rédigés dans [rulebook/](rulebook/).

| Chapitre | Fichier                                     | Contenu                                               |
| -------- | ------------------------------------------- | ----------------------------------------------------- |
| 1        | [introduction.md](rulebook/introduction.md) | Univers, jeu en bref, équipement, capacités et tiers  |
| 2        | [creation.md](rulebook/creation.md)         | Création de personnage et progression                 |
| 3        | [fiche.md](rulebook/fiche.md)               | Fiche de personnage expliquée                         |
| 4        | [attributs.md](rulebook/attributs.md)       | Attributs, statistiques dérivées, fatigue, Métal      |
| 5        | [competences.md](rulebook/competences.md)   | Tests, compétences et spécialisations                 |
| 6        | [metahumains.md](rulebook/metahumains.md)   | Métatypes                                             |
| 7        | [combat.md](rulebook/combat.md)             | Tour, actions, attaque, dégâts, blessures, états      |
| 8        | [techniques.md](rulebook/techniques.md)     | Techniques actives et passives à débloquer            |
| 9        | [equipement.md](rulebook/equipement.md)     | Emplacements, sac à dos, armes, armures, consommables |
| 10       | [cyberware.md](rulebook/cyberware.md)       | Implants cybernétiques                                |
| 11       | [magie.md](rulebook/magie.md)               | Sorts, invocations, techniques magiques et adeptes    |
| 12       | [hacking.md](rulebook/hacking.md)           | Hacking, réseaux et scripts                           |
| 13       | [vehicules.md](rulebook/vehicules.md)       | Conduite, armes montées, vol, poursuites, véhicules   |
| 14       | [bestiaire.md](rulebook/bestiaire.md)       | Personnes, créatures, esprits et machines             |

L’ordre des chapitres est celui de `CHAPTERS` dans [apps/web/src/rulebook.ts](../apps/web/src/rulebook.ts). [world/](world/README.md) accueille l’univers et les éléments narratifs communs. Les fichiers `equipement.md`, `techniques.md`, `magie.md`, `bestiaire.md`, `cyberware.md`, `hacking.md`, `metahumains.md` et `vehicules.md` sont des vues générées : ne pas les éditer. Le marqueur `equipment-catalog:hacking-material` du hacking est remplacé par les deux gadgets du catalogue equipment à l’affichage.

## Écrire dans le livre

- Aller à l’essentiel : phrases courtes, pas de fioriture. Les valeurs de jeu viennent du créateur ; une valeur inconnue s’écrit « À définir », jamais un chiffre inventé.
- La première ligne d’un fichier est son titre (`# Titre`). Chaque `##` devient une entrée du sommaire.
- **Liens** : relatifs, de la forme `combat#precision` (chapitre + ancre) ou `#ancre` dans le même chapitre. L’ancre est le titre en minuscules, sans accent, avec des tirets : « Dés d’effets et éclairs » → `des-d-effets-et-eclairs`.
- Un lien vers un chapitre entier ouvre ce chapitre. Pour proposer une infobulle, lier le terme à la section qui l’explique, au passage où le lecteur en a besoin. Laisser en texte simple les répétitions et les notions déjà expliquées sur place.
- **Cartes** (équipement, implants, techniques, sorts, scripts, véhicules) : un tableau dont la première colonne s’appelle `Identifiant` devient une grille de cartes, chacune avec un emplacement d’image. Les colonnes `Nom` et `Tier` forment l’en-tête de la carte ; la dernière colonne en est le texte.
- **Fiches du bestiaire** : rendues dans l’application par le composant `NpcSheet` depuis le fichier Codec du bestiaire ; `bestiaire.md` n’en est qu’une projection lisible. La présentation d’une fiche est le champ `description` de sa définition.
- **Identifiants** : stables, en anglais, en minuscules avec des tirets. Écrire `` `identifiant` `` dans un texte crée un lien vers la carte ou la fiche.
- **Images** : dans `rulebook/images/`, en WebP. La couverture d’un chapitre porte le nom de son fichier (`combat.webp`). Les techniques, l’équipement, le cyberware, les sorts, le hacking et les véhicules utilisent des atlas d’icônes ; le bestiaire utilise des planches de grands portraits. Les manifestes `*-icons.json` et `bestiary-portraits.json` associent les identifiants aux cases, de gauche à droite puis de haut en bas. Voir [les planches, les prompts et les conventions](../docs/art/README.md). Les [images en attente](rulebook/pending-art.json) gardent leur emplacement réservé.

`bun test` vérifie que chaque lien, ancre et identifiant du livre existe.

## Archive

[archive/](archive/) conserve les anciens documents de travail (`rules.md`, `equipment.md`, etc.) dont le livre est issu. Ils ne sont plus tenus à jour. Ils gardent les statuts « proposition / validé / à définir » et les listes de questions ouvertes que le livre ne reprend pas ; le dossier peut être supprimé une fois ces questions tranchées.
