# Fonctionnalités

- `home/` : accueil sans session (connexion, inscription) et accueil connecté (campagnes en cours, mes scénarios).
- `rulebook/` : lecture du livre des règles, sommaire et navigation entre chapitres.
- `characters/` : fiche de personnage vierge, à relier aux données d’un personnage, et `NpcSheet`, micro-fiche d’un PNJ du bestiaire décodée du fichier Codec.
- `table/` : campagne ouverte, présence et scène active partagée.
- `tactical/` : carte, tiles, tokens, caméra et interactions.
- `cinematics/` : lecture et transitions des scènes cinématographiques.
- `game-master/` : commandes et préparation privées du MJ.

`table/`, `tactical/`, `cinematics/` et `game-master/` réservent les emplacements du futur code et n’implémentent rien. L’accueil connecté n’affiche encore aucune campagne ni aucun scénario : les tables D1 et l’API n’existent pas. L’autorisation reste vérifiée par le backend et les grants Pulsify.
