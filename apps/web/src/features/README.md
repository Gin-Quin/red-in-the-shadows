# Fonctionnalités

- `home/` : accueil sans session (connexion, inscription) et onglets connectés « Mes campagnes » (`/`) et « Mes scénarios » (`/scenarios`).
- `scenarios/` : édition d’un scénario, liste ordonnée de ses scènes et formulaire de la scène choisie. `fake-players.ts` fournit les quatre faux joueurs affichés à la place des joueurs pendant l’édition.
- `rulebook/` : lecture du livre des règles, sommaire et navigation entre chapitres.
- `characters/` : fiche de personnage vierge, à relier aux données d’un personnage, et `NpcSheet`, micro-fiche d’un PNJ du bestiaire décodée du fichier Codec.
- `table/` : campagne ouverte, présence et scène active partagée.
- `tactical/` : carte, tiles, tokens, caméra et interactions.
- `cinematics/` : lecture et transitions des scènes cinématographiques.
- `game-master/` : commandes et préparation privées du MJ.

`table/`, `tactical/`, `cinematics/` et `game-master/` réservent les emplacements du futur code et n’implémentent rien. L’onglet « Mes campagnes » n’affiche encore aucune campagne : leurs tables D1 et leur API n’existent pas. L’autorisation reste vérifiée par le backend et les grants Pulsify.
