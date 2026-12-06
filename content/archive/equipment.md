# Équipements

**Statut : premières cartes proposées, à valider.** Voir les [règles d’équipement](rules.md#9-équipement-et-inventaire), de [combat](rules.md#7-combat) et les [tiers](rules.md#tiers).

Notation : ⚡ = un éclair dépensé (DDF : éclair sur 4 ou 5, 2 éclairs sur un 6). Chaque réussite d’attaque inflige 1 dégât ; la puissance d’une arme vient de ses DDF et de ses effets (« ⚡ +1 dégât », « ⚡ +3 dégâts »…). Portée en cases de 2 m ; « contact » = case adjacente. Les armes n’ont pas de seuil propre : le seuil de base (4+) est modifié par la [précision](rules.md#précision). Coût dans la monnaie du jeu (nom à définir) ; voir la [grille d’argent de départ](rules.md#argent-de-départ).

## Mots-clés

| Mot-clé         | Effet                                                                                                                                                                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Perforant N     | Ignore N points d’armure pour cette attaque                                                                                                                                                                                                  |
| Lourde          | Une seule attaque par tour avec cette arme                                                                                                                                                                                                   |
| Dissimulable    | Passe une fouille sommaire                                                                                                                                                                                                                   |
| Silencieuse     | Le tir n’alerte pas au-delà de quelques cases                                                                                                                                                                                                |
| Allonge         | Attaque au corps à corps jusqu’à 2 cases                                                                                                                                                                                                     |
| Rafale          | Voir [armes automatiques](rules.md#armes-automatiques) : +2 dés ; −1 précision cumulatif par rafale supplémentaire dans le tour                                                                                                              |
| Tir automatique | Voir [armes automatiques](rules.md#armes-automatiques) : 2 actions, zone de 3 × 3 cases                                                                                                                                                      |
| Désarmement     | L’attaque n’inflige aucun dégât ; la cible devient [Désarmée](rules.md#autres-états) (arme subtilisée jusqu’à la fin du combat), sauf si elle réussit un test de Muscle + Finesse dont la difficulté est le nombre de réussites de l’attaque |
| Deux mains      | Occupe tout un [set d’armes](rules.md#sets-darmes)                                                                                                                                                                                           |
| Parade          | Voir [boucliers](rules.md#boucliers) : réaction, −1 précision à l’attaque parée                                                                                                                                                              |
| Encombrante     | −1 déplacement                                                                                                                                                                                                                               |

## Armes

**Statut : proposition.** Dés d’attaque = Attribut + compétence + spécialisation indiquée − esquive adverse. La spécialisation des pistolets mitrailleurs (Pistols ou une spécialisation dédiée) est à définir.

| Identifiant           | Tier | Nom                              | Spécialisation | Portée  | DDF | Coût   | Mots-clés et effets                                                                                             |
| --------------------- | ---- | -------------------------------- | -------------- | ------- | --- | ------ | --------------------------------------------------------------------------------------------------------------- |
| `combat-knife`        | 1    | Couteau de combat                | Blades         | contact | 1   | 100    | Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1                                                                    |
| `stun-baton`          | 1    | Matraque électrique              | Impact         | contact | 1   | 300    | ⚡ +1 dégât ; ⚡⚡ Sonné                                                                                        |
| `light-pistol`        | 1    | Pistolet léger                   | Pistols        | 10      | 1   | 400    | Dissimulable ; ⚡ +1 dégât                                                                                      |
| `compact-smg`         | 1    | Pistolet mitrailleur compact     | Pistols        | 8       | 1   | 900    | Dissimulable ; Rafale                                                                                           |
| `brass-knuckles`      | 1    | Poing américain                  | Unarmed        | contact | 1   | 100    | Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Sonné                                                                         |
| `telescopic-baton`    | 1    | Matraque télescopique            | Impact         | contact | 1   | 200    | Dissimulable ; ⚡ +1 dégât ; ⚡⚡ À terre                                                                       |
| `weighted-chain`      | 1    | Chaîne lestée                    | Whips          | contact | 1   | 400    | Allonge ; ⚡ +1 dégât ; ⚡⚡ Entravé                                                                            |
| `hand-crossbow`       | 1    | Arbalète de poing                | Crossbows      | 8       | 1   | 500    | Dissimulable ; Silencieuse ; ⚡ Saignement 1                                                                    |
| `scrap-smg`           | 1    | Pistolet mitrailleur artisanal   | Pistols        | 6       | 1   | 600    | Rafale                                                                                                          |
| `dart-pistol`         | 1    | Pistolet à fléchettes            | Pistols        | 6       | 1   | 800    | Dissimulable ; Silencieuse ; ⚡⚡ Empoisonné                                                                    |
| `surplus-carbine`     | 1    | Carabine de surplus              | Assault Rifles | 15      | 1   | 1 400  | Deux mains ; Rafale                                                                                             |
| `hunting-rifle`       | 1    | Carabine de chasse               | Snipers        | 25      | 1   | 1 500  | Deux mains ; Perforant 1 ; ⚡ +1 dégât                                                                          |
| `katana`              | 2    | Katana                           | Blades         | contact | 3   | 3 000  | ⚡ +1 dégât ; ⚡ Saignement 1                                                                                   |
| `filament-whip`       | 2    | Fouet à filament                 | Whips          | contact | 2   | 4 000  | Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement                                                       |
| `heavy-pistol`        | 2    | Pistolet lourd                   | Pistols        | 10      | 2   | 2 500  | Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre                                                                        |
| `tactical-xbow`       | 2    | Arbalète tactique                | Crossbows      | 15      | 2   | 2 000  | Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1                                     |
| `smg`                 | 2    | Pistolet mitrailleur             | Pistols        | 10      | 1   | 3 500  | Rafale ; ⚡ +1 dégât                                                                                            |
| `assault-rifle`       | 2    | Fusil d’assaut                   | Assault Rifles | 20      | 1   | 6 000  | Deux mains ; Rafale ; Tir automatique ; ⚡ +1 dégât                                                             |
| `combat-staff`        | 2    | Bâton de combat                  | Impact         | contact | 3   | 2 000  | Deux mains ; Allonge ; ⚡ +1 dégât ; ⚡⚡ À terre                                                               |
| `shock-gloves`        | 2    | Gants à décharge                 | Unarmed        | contact | 3   | 2 500  | Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Court-circuité                                                                |
| `shock-whip`          | 2    | Fouet électrique                 | Whips          | contact | 2   | 3 500  | Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné                                                                 |
| `burst-pistol`        | 2    | Pistolet à rafales               | Pistols        | 10      | 1   | 4 500  | Dissimulable ; Rafale ; ⚡ +1 dégât                                                                             |
| `thermal-blade`       | 2    | Lame thermique                   | Blades         | contact | 3   | 5 000  | Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ En feu 1                                                                       |
| `suppressed-smg`      | 2    | Pistolet mitrailleur silencieux  | Pistols        | 10      | 1   | 5 000  | Silencieuse ; Rafale ; ⚡ +1 dégât                                                                              |
| `battle-rifle`        | 2    | Fusil de combat                  | Assault Rifles | 25      | 1   | 7 500  | Deux mains ; Perforant 1 ; Rafale ; ⚡ +1 dégât                                                                 |
| `marksman-rifle`      | 2    | Fusil de tireur d’appui          | Snipers        | 30      | 2   | 8 000  | Deux mains ; Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Marqué                                                            |
| `piston-hammer`       | 3    | Marteau à piston                 | Impact         | contact | 6   | 20 000 | Deux mains ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases                          |
| `tactical-smg`        | 3    | Pistolet mitrailleur tactique    | Pistols        | 12      | 3   | 15 000 | Silencieuse ; Rafale ; Tir automatique ; ⚡ +1 dégât                                                            |
| `military-rifle`      | 3    | Fusil d’assaut militaire         | Assault Rifles | 25      | 3   | 30 000 | Deux mains ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ Marqué                                 |
| `sniper-rifle`        | 3    | Fusil de précision               | Snipers        | 40      | 5   | 25 000 | Deux mains ; Lourde ; Perforant 2 ; ne tire pas après un déplacement ce tour ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1 |
| `rail-crossbow`       | 3    | Arbalète à rail                  | Crossbows      | 20      | 4   | 15 000 | Deux mains ; Lourde ; Silencieuse ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Entravé                                   |
| `monofilament-katana` | 3    | Katana monofilament              | Blades         | contact | 6   | 18 000 | Perforant 2 ; ⚡ +1 dégât ; ⚡ Saignement 1                                                                     |
| `smart-smg`           | 3    | Pistolet mitrailleur intelligent | Pistols        | 12      | 3   | 22 000 | Dissimulable ; Perforant 1 ; Rafale ; ⚡ +1 dégât ; ⚡⚡ Marqué                                                 |
| `light-machine-gun`   | 3    | Mitrailleuse légère              | Assault Rifles | 25      | 3   | 35 000 | Deux mains ; Encombrante ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre                  |

## Armures

**Statut : proposition.** Une seule armure portée à la fois. Seul l’implant derme tressé (+1) s’y ajoute ; voir les [sources d’armure](rules.md#dégâts).

| Identifiant         | Tier | Nom                                | Armure | Coût   | Effets                                                                    |
| ------------------- | ---- | ---------------------------------- | ------ | ------ | ------------------------------------------------------------------------- |
| `reinforced-jacket` | 1    | Veste renforcée                    | 1      | 500    | Dissimulable                                                              |
| `stealth-suit`      | 1    | Combinaison furtive                | 1      | 1 500  | +1 dé aux tests de Stealth                                                |
| `fireproof-suit`    | 1    | Combinaison ignifugée              | 1      | 1 000  | En feu baisse de 2 niveaux par tour au lieu de 1                          |
| `courier-leathers`  | 1    | Cuir de coursier                   | 1      | 1 200  | Sprint : +2 points de déplacement                                         |
| `ballistic-vest`    | 2    | Gilet pare-balles                  | 2      | 3 000  | Visible                                                                   |
| `armored-coat`      | 2    | Manteau blindé                     | 2      | 5 000  | Dissimulable                                                              |
| `chameleon-suit`    | 2    | Combinaison caméléon               | 1      | 6 000  | +2 dés aux tests de Stealth                                               |
| `shielded-vest`     | 2    | Gilet à blindage électromagnétique | 2      | 7 000  | Visible ; le porteur ne peut pas être Court-circuité                      |
| `tactical-armor`    | 3    | Armure tactique                    | 3      | 20 000 | Encombrante ; Muscle 3 requis                                             |
| `phantom-armor`     | 3    | Armure fantôme                     | 2      | 35 000 | +1 dé aux tests de Stealth ; réduit de 1 le Perforant des attaques subies |

## Boucliers

**Statut : proposition.** Un bouclier occupe la seconde main d’un [set d’armes](rules.md#sets-darmes).

| Identifiant        | Tier | Nom                  | Coût   | Effets                                                                                              |
| ------------------ | ---- | -------------------- | ------ | --------------------------------------------------------------------------------------------------- |
| `light-shield`     | 1    | Bouclier léger       | 400    | Parade contre le corps à corps                                                                      |
| `riot-shield`      | 2    | Bouclier anti-émeute | 3 000  | Parade contre toute attaque ; si l’attaque parée rate, l’attaquant au contact est repoussé d’1 case |
| `ballistic-shield` | 3    | Bouclier balistique  | 12 000 | Parade contre toute attaque ; compte comme un couvert à distance ; Encombrante                      |

## Anneaux

**Statut : proposition.** Un anneau se porte au doigt et agit sans occuper de main. Un personnage porte au plus **2 anneaux**.

| Identifiant      | Tier | Nom                       | Coût   | Effets                                                                                                                                                                                                                   |
| ---------------- | ---- | ------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `grounding-ring` | 1    | Anneau de mise à la terre | 600    | Une fois par combat, 1 action : retire Court-circuité du porteur                                                                                                                                                         |
| `pulse-ring`     | 1    | Anneau cardiaque          | 400    | Quand le porteur Souffle : retire aussi 1 niveau de Saignement                                                                                                                                                           |
| `ember-signet`   | 1    | Chevalière de braise      | 800    | Une fois par combat, Déclenchée : une attaque au corps à corps qui inflige des dégâts applique aussi En feu 1                                                                                                            |
| `focus-ring`     | 2    | Anneau de focalisation    | 4 000  | Une fois par tour : le porteur ignore la fatigue d’un 1 obtenu sur un dé de pouvoir                                                                                                                                      |
| `smartlink-ring` | 2    | Anneau de visée liée      | 5 000  | Une attaque qui bénéficie de l’action Visée gagne +1 DDF                                                                                                                                                                 |
| `sting-ring`     | 2    | Bague à aiguillon         | 3 000  | Dissimulable ; une fois par combat, Déclenchée : une attaque à mains nues qui inflige des dégâts applique aussi Empoisonné                                                                                               |
| `oath-rings`     | 3    | Anneaux du serment        | 30 000 | Vendus par paire, portés par deux personnages ; 1 action, 2 fatigue : le porteur échange sa place avec celui de l’autre anneau, en ligne de vue à 10 cases ou moins ; aucun des deux ne provoque d’attaque d’opportunité |
| `phase-ring`     | 3    | Anneau de déphasage       | 25 000 | 1 action, 3 fatigue : le porteur traverse un mur, une porte ou un obstacle d’1 case d’épaisseur au plus et ressort sur la case libre opposée                                                                             |
| `mirror-signet`  | 3    | Chevalière miroir         | 40 000 | Une fois par combat, Réaction : quand un sort ne vise que le porteur, son lanceur en devient la cible à sa place                                                                                                         |

## Colliers

**Statut : proposition.** Un collier se porte autour du cou. Un personnage porte au plus **2 colliers**.

| Identifiant            | Tier | Nom                        | Coût   | Effets                                                                                                                                                                                                                                                                     |
| ---------------------- | ---- | -------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `translator-choker`    | 1    | Tour de cou traducteur     | 800    | Traduit à la voix les langues courantes, dans les deux sens ; ne traduit pas l’écrit                                                                                                                                                                                       |
| `throat-mic`           | 1    | Laryngophone               | 300    | Dissimulable ; le porteur parle sans bruit aux alliés équipés d’un laryngophone, dans la même scène                                                                                                                                                                        |
| `ward-pendant`         | 1    | Pendentif de garde         | 1 000  | Une fois par combat, Réaction : quand le porteur est visé par un sort, l’attaque subit −1 en précision                                                                                                                                                                     |
| `adrenal-collar`       | 2    | Collier à adrénaline       | 5 000  | Une fois par combat, au début de son tour : le porteur ignore ses malus de blessure jusqu’à la fin de ce tour                                                                                                                                                              |
| `voice-modulator`      | 2    | Modulateur vocal           | 3 000  | Imite toute voix dont le porteur possède un enregistrement ; reconnaître l’imitation demande un test de Perception difficile (3 réussites)                                                                                                                                 |
| `binding-amulet`       | 2    | Amulette de lien           | 6 000  | Les invocations du porteur durent 1 tour de plus                                                                                                                                                                                                                           |
| `dead-voices-torc`     | 3    | Torque des voix mortes     | 30 000 | Une fois par scène : en touchant le corps d’un mort, le porteur pose trois questions à son esprit, qui répond par oui ou par non selon ce qu’il savait de son vivant, sans pouvoir mentir                                                                                  |
| `null-collar`          | 3    | Collier du silence astral  | 35 000 | 1 action, 2 fatigue : jusqu’au début du prochain tour du porteur, aucun sort ne peut être lancé depuis la zone 3×3 centrée sur lui ni la prendre pour cible, les siens compris ; les invocations n’y entrent pas                                                           |
| `borrowed-face-collar` | 3    | Collier à visage d’emprunt | 20 000 | 1 action : scanne une personne à 2 cases ou moins ; le porteur prend ensuite son apparence et sa voix pour une scène ; le démasquer demande un test de Perception très difficile (4 réussites) ; l’illusion tombe s’il attaque, subit des dégâts ou devient Court-circuité |

## Casques

**Statut : proposition.** Un casque, un masque ou une visière se porte sur la tête ; ce n’est pas une armure et il ne donne aucun point d’armure. Un personnage porte au plus **1 casque**.

| Identifiant         | Tier | Nom                         | Coût   | Effets                                                                                                                                                                                     |
| ------------------- | ---- | --------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `filter-mask`       | 1    | Masque filtrant             | 500    | Le porteur ignore les gaz et les fumées inhalés                                                                                                                                            |
| `low-light-visor`   | 1    | Visière à amplification     | 900    | Vision nocturne                                                                                                                                                                            |
| `flare-goggles`     | 1    | Lunettes anti-éblouissement | 700    | Une fois par combat, au début de son tour : retire Aveuglé du porteur                                                                                                                      |
| `thermal-visor`     | 2    | Visière thermique           | 4 000  | Vision thermique ; +1 dé aux tests de Perception pour repérer un être vivant Caché                                                                                                         |
| `tactical-hud`      | 2    | Casque à affichage tactique | 6 000  | +2 à l’Initiative                                                                                                                                                                          |
| `serenity-circlet`  | 2    | Diadème de sérénité         | 5 000  | Une fois par combat, Réaction : quand le porteur devient Effrayé, annule l’état                                                                                                            |
| `command-helm`      | 3    | Casque de commandement      | 30 000 | Une fois par tour, 1 action, 2 fatigue : un allié en ligne de vue effectue immédiatement un déplacement ou une attaque ordinaire, sans dépenser ses propres points d’action                |
| `familiar-eye-mask` | 3    | Masque de l’œil familier    | 28 000 | Tant qu’une de ses invocations est présente, le porteur peut payer 1 fatigue de plus pour lancer un sort à travers elle : la ligne de vue et la portée se mesurent depuis l’invocation     |
| `ghost-jack-helm`   | 3    | Casque de connexion fantôme | 22 000 | Avec un module de piratage à distance, le porteur se connecte à un réseau sans point de réseau, à travers tout appareil électronique relié à ce réseau, en ligne de vue à 6 cases ou moins |

## Ceintures

**Statut : proposition.** Une ceinture ou un harnais se porte à la taille. Un personnage porte au plus **1 ceinture**.

| Identifiant          | Tier | Nom                               | Coût   | Effets                                                                                                                                                                                                                          |
| -------------------- | ---- | --------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quick-draw-rig`     | 1    | Ceinturon à dégainage rapide      | 1 000  | Une fois par combat : changer de set d’armes sans dépenser d’action                                                                                                                                                             |
| `medic-pouch`        | 1    | Sacoche de premiers secours       | 400    | Quand le porteur dépense une action pour réduire un Saignement, il retire 2 niveaux au lieu de 1 ; il peut le faire pour un allié adjacent                                                                                      |
| `smuggler-belt`      | 1    | Ceinture à double fond            | 300    | Un objet Dissimulable rangé dedans passe aussi une fouille approfondie, mais pas un scanner                                                                                                                                     |
| `grapple-belt`       | 2    | Ceinture à grappin                | 3 000  | 1 action : le porteur monte ou descend de 6 cases au plus le long d’un point d’ancrage en ligne de vue                                                                                                                          |
| `stabilizer-harness` | 2    | Harnais stabilisateur             | 4 500  | Réaction : quand le porteur serait mis À terre ou repoussé, annule cet effet                                                                                                                                                    |
| `fetish-belt`        | 2    | Ceinture de fétiches              | 6 000  | Quand le porteur Souffle, il récupère 1 point de fatigue de plus                                                                                                                                                                |
| `kinetic-belt`       | 3    | Ceinture à accumulateur cinétique | 24 000 | Chaque attaque qui inflige des dégâts au porteur donne 1 charge (maximum 3, perdues à la fin du combat) ; Déclenchée : dépenser toutes les charges sur une attaque au corps à corps qui inflige des dégâts, +1 dégât par charge |
| `recall-belt`        | 3    | Ceinture de rappel                | 32 000 | 1 action : pose une balise sur sa case, une seule à la fois ; 1 action, 3 fatigue : le porteur revient instantanément sur la balise si elle est à 20 cases ou moins et que sa case est libre                                    |
| `shadow-pocket-sash` | 3    | Écharpe à poche d’ombre           | 18 000 | Contient un 3e set d’armes, indétectable à la fouille et au scanner ; y passer ou en revenir coûte 1 action, comme tout changement de set                                                                                       |

## Bottes

**Statut : proposition.** Une paire de bottes, de semelles ou de chevillères se porte aux pieds. Un personnage porte au plus **1 paire de bottes**.

| Identifiant       | Tier | Nom                        | Coût   | Effets                                                                                                                                                                                              |
| ----------------- | ---- | -------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `silent-soles`    | 1    | Semelles silencieuses      | 800    | +1 dé aux tests de Stealth pour se déplacer sans bruit                                                                                                                                              |
| `grip-boots`      | 1    | Bottes à crampons          | 500    | +1 dé aux tests pour grimper ; le porteur ignore les sols glissants                                                                                                                                 |
| `shock-absorbers` | 1    | Bottes à amortisseurs      | 1 000  | Le porteur ignore les dégâts d’une chute de 3 cases ou moins                                                                                                                                        |
| `assisted-boots`  | 2    | Bottes de course assistées | 5 000  | Déplacement +1                                                                                                                                                                                      |
| `mag-boots`       | 2    | Bottes magnétiques         | 3 000  | Le porteur se déplace sur les murs et les plafonds métalliques                                                                                                                                      |
| `fox-anklets`     | 2    | Chevillères du renard      | 6 000  | 1 fatigue : jusqu’à la fin du tour, les déplacements du porteur ne provoquent pas d’attaque d’opportunité                                                                                           |
| `skywalk-boots`   | 3    | Bottes marche-ciel         | 35 000 | Le porteur marche dans le vide comme sur un sol ; monter d’1 case de hauteur coûte 1 point de déplacement ; à la fin de chaque tour qu’il termine sans appui, il paie 1 fatigue ou tombe            |
| `blink-greaves`   | 3    | Jambières de saut éclair   | 28 000 | 1 action, 2 fatigue : le porteur se téléporte sur une case libre en ligne de vue à 5 cases ou moins, sans provoquer d’attaque d’opportunité                                                         |
| `tremor-boots`    | 3    | Bottes sismiques           | 16 000 | Une fois par combat, 1 action, 3 fatigue : chaque personnage adjacent, alliés compris, est À terre et repoussé d’1 case, sauf s’il réussit un test de Muscle + Finesse très difficile (4 réussites) |

## Consommables

**Statut : proposition.** Un consommable est détruit après usage : chaque exemplaire ne sert qu’une fois. La colonne Utilisation suit les [types de capacités](rules.md#types-de-capacités). Un personnage transporte au plus **3 consommables**.

| Identifiant       | Tier | Nom                  | Coût   | Utilisation | Effets                                                                                                                                                                                                   |
| ----------------- | ---- | -------------------- | ------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `med-patch`       | 1    | Nano-patch de soin   | 150    | 1 action    | Le porteur ou un allié adjacent récupère 3 PV et perd 1 niveau de Saignement                                                                                                                             |
| `stim-tab`        | 1    | Comprimé stimulant   | 100    | Déclenchée  | Quand le porteur Souffle : il récupère 3 points de fatigue de plus                                                                                                                                       |
| `spirit-candle`   | 1    | Bougie d’esprit      | 250    | 1 action    | Le porteur gagne la vision astrale jusqu’à la fin de la scène                                                                                                                                            |
| `fury-inhaler`    | 2    | Inhalateur de fureur | 1 500  | 1 action    | Pendant 3 tours, les attaques au corps à corps du porteur gagnent +1 dégât si elles infligent des dégâts ; à la fin du 3e tour, il subit 3 fatigue                                                       |
| `flash-charge`    | 2    | Charge aveuglante    | 800    | 1 action    | Zone 3×3 à 6 cases ou moins : chaque personnage de la zone, alliés compris, est Aveuglé, sauf s’il réussit un test de Perception difficile (3 réussites)                                                 |
| `warding-chalk`   | 2    | Craie de protection  | 1 200  | 1 action    | Trace un cercle sur la case du porteur : pendant 3 tours ou jusqu’à ce qu’il la quitte, les invocations ennemies ne peuvent entrer ni dans cette case ni dans les cases adjacentes                       |
| `lazarus-serum`   | 3    | Nano-sérum Lazare    | 12 000 | 1 action    | Un personnage adjacent, mort depuis la fin de son dernier tour au plus, revient à la vie à 0 PV, inconscient                                                                                             |
| `oblivion-dust`   | 3    | Poussière d’oubli    | 8 000  | 1 action    | Hors combat : une cible adjacente oublie les 10 dernières minutes, sauf si elle réussit un test de Will difficile (3 réussites)                                                                          |
| `blackout-charge` | 3    | Charge de black-out  | 6 000  | 1 action    | Zone 5×5 à 8 cases ou moins, pendant 2 tours : chaque personnage de la zone, alliés compris, est Court-circuité ; lumières, caméras, tourelles, portes électroniques et points de réseau y sont inactifs |

## Modèle d’entrée

Copier cette structure pour chaque équipement validé. Les champs non applicables seront supprimés après définition du système.

```markdown
### Nom de l’équipement

- Identifiant : à attribuer
- Statut : proposition / validé
- Description : à définir
- Catégorie et mots-clés : à définir
- Conditions d’utilisation : à définir
- Effets et valeurs : à définir selon les règles
- Limites, consommation et durée : à définir si applicable
- Acquisition et valeur : à définir si applicable
- Apparence / référence d’asset : à définir
- Règles liées et interactions : à définir
```

## Points à préciser

Armes, protections, consommables, objets narratifs ou autres catégories éventuelles ; équipement initial ; gestion des quantités et des échanges. Ces exemples de catégories ne sont pas encore des règles.
