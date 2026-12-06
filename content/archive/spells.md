# Sorts

**Statut : premières cartes proposées, à valider.** Voir [les règles de magie](rules.md#magie) et les [tiers](rules.md#tiers).

Dés de sort = Magic + Sorcery + spécialisation indiquée. Un sort offensif suit les règles d’[attaque](rules.md#7-combat) (esquive, seuil de base 4+ ; chaque réussite inflige 1 dégât). Les sorts lancent des [dés de pouvoir](rules.md#dés-de-pouvoir) (DDP) : éclair ⚡ sur 4 ou 5, 2 sur un 6, et chaque 1 coûte 1 fatigue supplémentaire. Tier 1 = sort mineur (Magic 2) ; tiers 2 et 3 = Magic 3. Portée en cases de 2 m.

Lancer un sort coûte 1 action. Un sort sans attaque ni nombre de réussites requis réussit automatiquement : on paie sa fatigue sans lancer de dés. Une zone touche aussi les alliés et le lanceur, sauf mention contraire (« chaque ennemi », « chaque allié »).

**Sort puissant** : voir [les règles](rules.md#sorts-puissants) ; aucune autre action offensive dans le même tour.

**Proposition — sorts mentaux** : contre un sort d’Illusion, la cible retire **Will / 3** dés (arrondi inférieur), comme l’esquive.

## Index

**Statut : proposition.**

| Identifiant       | Tier | Nom              | Spécialisation | Fatigue | Portée                | Résolution et effets                                                                                                                                                                          |
| ----------------- | ---- | ---------------- | -------------- | ------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `force-bolt`      | 1    | Trait de force   | Destruction    | 0       | 8                     | Attaque, 1 DDP ; ⚡ +1 dégât                                                                                                                                                                  |
| `dazzle`          | 1    | Éblouissement    | Illusion       | 1       | 6                     | 2 réussites : Aveuglé                                                                                                                                                                         |
| `minor-heal`      | 1    | Soins mineurs    | Restoration    | 1       | contact               | Rend 1 PV par réussite ; retire 1 niveau de Saignement                                                                                                                                        |
| `light-step`      | 1    | Pas léger        | Alteration     | 1       | soi                   | +2 déplacement ce tour ; ignore le terrain difficile                                                                                                                                          |
| `spark`           | 1    | Étincelle        | Destruction    | 1       | 6                     | Attaque, 1 DDP ; ⚡ En feu 1                                                                                                                                                                  |
| `frost-shard`     | 1    | Éclat de givre   | Destruction    | 1       | 8                     | Attaque, 1 DDP ; ⚡ Ralenti                                                                                                                                                                   |
| `phantom-noise`   | 1    | Bruit fantôme    | Illusion       | 0       | 10                    | Un son illusoire retentit sur une case à portée ; le reconnaître comme faux demande un test de Perception dont la difficulté est le nombre de réussites                                       |
| `telltale-aura`   | 1    | Aura révélatrice | Illusion       | 1       | 8                     | 2 réussites : Marqué                                                                                                                                                                          |
| `purify`          | 1    | Purification     | Restoration    | 1       | contact               | 2 réussites : retire Empoisonné ou Aveuglé                                                                                                                                                    |
| `second-wind`     | 1    | Second souffle   | Restoration    | 1       | contact               | Une autre cible que le lanceur récupère 1 fatigue par réussite (maximum 3)                                                                                                                    |
| `night-eyes`      | 1    | Yeux de nuit     | Alteration     | 1       | contact               | La cible gagne la vision nocturne jusqu’à la fin de la scène                                                                                                                                  |
| `wall-walk`       | 1    | Adhérence        | Alteration     | 1       | soi                   | Pendant 3 tours, se déplace sur les murs et les plafonds                                                                                                                                      |
| `fireball`        | 2    | Boule de feu     | Destruction    | 2       | 10                    | Sort puissant ; zone 3×3 ; attaque, 3 DDP ; ⚡ +1 dégât ; ⚡ En feu 1                                                                                                                         |
| `invisibility`    | 2    | Invisibilité     | Illusion       | 2       | contact               | La cible est Cachée jusqu’à la fin de son prochain tour ou jusqu’à ce qu’elle attaque                                                                                                         |
| `heal`            | 2    | Soins            | Restoration    | 2       | contact               | Rend 2 PV par réussite ; peut réveiller un personnage inconscient                                                                                                                             |
| `iron-skin`       | 2    | Peau de fer      | Alteration     | 2       | contact               | Pendant 3 tours, la cible ne peut être ni mise À terre, ni repoussée, ni Entravée                                                                                                             |
| `lightning-bolt`  | 2    | Foudre           | Destruction    | 2       | 12                    | Attaque, 3 DDP ; Perforant 2 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité                                                                                                                              |
| `shockwave`       | 2    | Onde de choc     | Destruction    | 2       | soi                   | Zone : toutes les cases adjacentes ; attaque, 2 DDP ; ⚡ repoussé de 1 case ; ⚡⚡ À terre                                                                                                    |
| `mirror-images`   | 2    | Images miroir    | Illusion       | 2       | soi                   | Pendant 3 tours ou jusqu’à ce qu’une attaque vous inflige des dégâts : −1 précision pour les attaques qui vous visent                                                                         |
| `phantom-pain`    | 2    | Douleur fantôme  | Illusion       | 2       | 8                     | 2 réussites : Sonné ; 4 réussites : Sonné et À terre                                                                                                                                          |
| `regeneration`    | 2    | Régénération     | Restoration    | 2       | contact               | Pendant 3 tours, la cible récupère 2 PV au début de son tour                                                                                                                                  |
| `distant-heal`    | 2    | Soins à distance | Restoration    | 2       | 8                     | Rend 1 PV par réussite ; retire 1 niveau de Saignement et d’En feu                                                                                                                            |
| `haste`           | 2    | Célérité         | Alteration     | 2       | contact               | La cible gagne 1 point d’action à son prochain tour                                                                                                                                           |
| `gravity-well`    | 2    | Pesanteur        | Alteration     | 2       | 8                     | Zone 3×3 ; attaque sans dégâts ; 2 réussites : Ralenti pendant 2 tours                                                                                                                        |
| `chain-lightning` | 3    | Éclair en chaîne | Destruction    | 3       | 12                    | Sort puissant ; attaque, 4 DDP ; ⚡ +3 dégâts ; ⚡ Court-circuité ; ⚡⚡ rebond : mêmes réussites et éclairs sur une nouvelle cible à 3 cases de la précédente, qui applique sa propre armure |
| `terror`          | 3    | Terreur          | Illusion       | 3       | 8, zone 5×5           | 2 réussites : chaque ennemi de la zone est Effrayé pendant 2 tours                                                                                                                            |
| `inferno`         | 3    | Brasier          | Destruction    | 3       | 12                    | Sort puissant ; zone 5×5 ; attaque, 4 DDP ; ⚡ +2 dégâts ; ⚡ En feu 1                                                                                                                        |
| `mass-veil`       | 3    | Voile collectif  | Illusion       | 3       | soi, zone 3×3 centrée | Chaque allié de la zone est Caché jusqu’à la fin de son prochain tour ou jusqu’à ce qu’il attaque                                                                                             |
| `healing-wave`    | 3    | Vague de soins   | Restoration    | 3       | soi, zone 5×5 centrée | Rend 1 PV par réussite à chaque allié de la zone ; retire tous leurs niveaux de Saignement                                                                                                    |
| `stone-prison`    | 3    | Prison de pierre | Alteration     | 3       | 10                    | Attaque sans dégâts ; 3 réussites : Entravé et Sonné pendant 2 tours                                                                                                                          |

## Modèle d’entrée

```markdown
### Nom du sort

- Identifiant : à attribuer
- Statut : proposition / validé
- Description et manifestation : à définir
- Famille et mots-clés : à définir si applicable
- Acquisition et prérequis : à définir
- Conditions et temps de lancement : à définir
- Cibles, zone et portée : à définir
- Coût et récupération : à définir si applicable
- Résolution et effets : à définir selon les règles
- Durée, maintien et interruption : à définir si applicable
- Cumul, résistances et interactions : à définir si applicable
- Référence d’animation / son : à définir
- Arbitrage du MJ : à définir
```

## Points à préciser

Accès à la magie, effets narratifs, lancement en scène tactique ou cinématique, limites et règles de visibilité des informations.
