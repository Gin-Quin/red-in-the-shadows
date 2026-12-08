# Fonctionnalités

- `home/` : accueil sans session (connexion, inscription) et onglets connectés « Mes campagnes » (`/`) et « Mes scénarios » (`/scenarios`).
- `scenarios/` : édition d’un scénario, liste ordonnée de ses scènes et formulaire de la scène choisie ; `combat-map.ts` donne la géométrie, le schéma et les consignes de rendu des niveaux de combat. `fake-players.ts` fournit les quatre faux joueurs affichés à la place des joueurs pendant l’édition, avec leurs fiches de combat.
- `rulebook/` : lecture du livre des règles, sommaire et navigation entre chapitres.
- `characters/` : fiche de personnage, vierge ou en consultation d’un personnage (`showSheet`, depuis la table de combat), à relier aux données d’un vrai personnage, et `NpcSheet`, micro-fiche d’un PNJ du bestiaire décodée du fichier Codec.
- `table/` : campagne ouverte, présence et scène active partagée.
- `tactical/` : table de combat ([CombatTable](tactical/CombatTable.tsx)) sur le moteur `packages/game/src/combat.ts` : plateau et sa légende, jetons, initiative (aussi la liste à placer avant le combat), analyse, journal visible de tous, HUD (tuiles d’action à icône, nom et infobulle, bouton « Fiche »), réticule de visée, animations d’attaque, bruitages synthétisés ([sounds.ts](tactical/sounds.ts)) et pouvoirs du MJ. Utilisée par l’aperçu d’une scène de combat, jouée localement.
- `cinematics/` : lecture et transitions des scènes cinématographiques.
- `game-master/` : commandes et préparation privées du MJ.

`table/`, `cinematics/` et `game-master/` réservent les emplacements du futur code et n’implémentent rien. L’onglet « Mes campagnes » n’affiche encore aucune campagne : leurs tables D1 et leur API n’existent pas. L’autorisation reste vérifiée par le backend et les grants Pulsify.
