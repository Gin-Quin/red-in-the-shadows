# Règles de Red in the Shadows

**Statut : squelette validé par le créateur.** Les mécaniques ci-dessous sont la base retenue. Restent à trancher : la grille d’argent, les métatypes, les cartes proposées et les limites de cartes. Les éléments **en discussion** ne sont pas encore validés. Une valeur absente ne signifie pas zéro, gratuit ou sans limite.

## 1. Principes de la partie

- Le MJ décrit le monde, interprète les personnages non joueurs et arbitre.
- Les joueurs incarnent leurs personnages et annoncent leurs intentions.
- L’application représente une scène commune et automatise les mécaniques définies.
- Le MJ peut modifier tout état de jeu dans sa campagne et corriger une résolution.
- Les actions de jeu nécessitent une connexion active et une synchronisation valide.

## 2. Création de personnage

**Aucune classe rigide.** Un personnage se définit par ses [attributs](#3-caractéristiques-et-ressources), ses [compétences et spécialisations](#10-compétences) et ses [cartes](#12-progression-et-récompenses). Le compte du joueur et son personnage sont deux objets distincts.

À la création, le joueur reçoit **100 points de création**. Ils suivent les mêmes [coûts](#coûts-de-progression) que les points d’expérience et se dépensent librement dans :

- les attributs ;
- les compétences et spécialisations ;
- de l’argent ;
- un métatype (elfe, nain, etc.) ;
- la [magie](#magie).

Tous les attributs partent de **1** gratuitement, sauf [Magic](#magie) qui part de 0. Un **métatype** coûte **10 points de création**.

### Métatypes

Un métatype modifie des attributs et donne des effets spéciaux. Un bonus de +1 fait partir l’attribut de 2 ; un malus de −1 s’applique à la valeur achetée, sans descendre sous 1. Les coûts suivent toujours le rang **acheté**, pas le rang affiché : un elfe qui veut Grit 3 achète Grit 4.

**Proposition** :

| Métatype | Coût | Attributs           | Effets spéciaux                                                                            |
| -------- | ---- | ------------------- | ------------------------------------------------------------------------------------------ |
| Humain   | 0    | Aucun               | Aucun                                                                                      |
| Elfe     | 10   | +1 Finesse, −1 Grit | Vision nocturne ; longévité (plusieurs siècles)                                            |
| Nain     | 10   | +1 Grit, −1 Finesse | +2 PV maximum ; vision thermique ; Empoisonné prend fin au bout de 3 tours, même sans soin |
| Ork      | 10   | +1 Muscle, −1 Mind  | Vision nocturne ; l’action Souffler rend aussi 1 PV                                        |
| Troll    | 10   | +1 Grit, −1 Mind    | +3 PV maximum ; vision thermique ; grande taille                                           |

### Argent de départ

Les points de création convertis en argent rapportent de plus en plus : chaque point supplémentaire vaut davantage que le précédent.

**Proposition** (montants à recaler sur les prix des cartes) :

| Points dépensés | Argent total |
| --------------- | ------------ |
| 1               | 1 000        |
| 2               | 2 500        |
| 3               | 5 000        |
| 4               | 10 000       |
| 5               | 20 000       |
| 6               | 40 000       |
| 7               | 75 000       |
| 8               | 150 000      |
| 9               | 300 000      |
| 10              | 500 000      |

À définir : nom de la monnaie, plafond de points convertis en argent, rang maximal à la création, cartes de départ.

## 3. Caractéristiques et ressources

### Attributs

Sept attributs. Un attribut part de **1** et n’a **pas de plafond**. Pour un humain, l’échelle habituelle va de 1 à 7 ; un humain moyen possède 3 à 4. Les métatypes et les implants peuvent porter un attribut au-delà de 7 : les fiches de personnage affichent l’échelle de 1 à 7 sans bloquer les valeurs supérieures. **Magic** fait exception : il vaut 0 chez les non-mages (voir [Magie](#magie)).

| Identifiant | Attribut    | Fonction                                 |
| ----------- | ----------- | ---------------------------------------- |
| `muscle`    | **Muscle**  | Force physique                           |
| `finesse`   | **Finesse** | Agilité, précision, dextérité            |
| `grit`      | **Grit**    | Résistance physique                      |
| `mind`      | **Mind**    | Intelligence, technologie                |
| `will`      | **Will**    | Volonté, résistance mentale              |
| `cool`      | **Cool**    | Charisme, perception                     |
| `magic`     | **Magic**   | Puissance magique (0 chez les non-mages) |

### Statistiques dérivées

| Statistique       | Formule                    |
| ----------------- | -------------------------- |
| Vie maximale (PV) | 12 + 2 × Grit + Will       |
| Fatigue maximale  | 2 × Will + Grit            |
| Esquive           | Finesse / 3                |
| Déplacement       | 3 + (Muscle + Finesse) / 6 |
| Armure            | Selon l’équipement         |

Toute statistique calculée à partir d’autres statistiques est **arrondie à l’inférieur**.

### Fatigue

Réserve commune aux efforts physiques, mentaux et magiques. **Aucun mana.**

- Les actions ordinaires sont gratuites.
- Les capacités spéciales consomment généralement 1 à 3 points de fatigue.
- L’action [Souffler](#actions) récupère des points de fatigue.
- Une capacité physique (capacité de combat, technique, script…) ne s’utilise que si le personnage a encore assez de fatigue. Seuls les **sorts** peuvent se lancer au-delà : chaque point manquant coûte alors **1 PV**.
- Quand un personnage subit de la fatigue qu’il n’a plus (Déconnecté, dégâts de fatigue, 1 sur un dé de pouvoir…), chaque point manquant coûte **1 PV**. Il ne garde aucune dette de fatigue.

À définir : récupération hors combat.

## 4. Résolution d’une action

Les jets utilisent des **d6**. La réserve de dés se construit selon la progression **Attribut → Compétence → Spécialisation** :

**Dés = Attribut + Compétence + Spécialisation − modificateurs.**

Les malus en dés (blessures, états, esquive…) se cumulent entre eux et ne retirent que des dés de la réserve, jamais des dés d’effet ni des dés de pouvoir. Une réserve compte toujours **au moins 1 dé**.

Chaque dé qui atteint le **seuil de réussite** (3+, 4+, 5+…) compte comme une réussite. Le seuil de base est **4+** ; la [précision](#précision) le modifie selon la situation. Il ne dépasse jamais **6+**.

**Six double :** un 6 compte pour **2 réussites**. La règle vaut aussi pour les [dés d’effet](#dés-deffet-et-éclairs) et les [dés de pouvoir](#dés-de-pouvoir) : un 6 donne 2 éclairs. Aucun dé n’est relancé.

### Tests hors combat

Le seuil est le seuil de base, **4+**. La difficulté fixe le **nombre de réussites** nécessaires :

| Difficulté     | Réussites |
| -------------- | --------- |
| Facile         | 1         |
| Moyenne        | 2         |
| Difficile      | 3         |
| Très difficile | 4         |
| Extrême        | 5         |

À définir : jets opposés.

## 5. Temps et ordre de jeu

Au début de chacun de ses tours, un personnage dispose de **2 points d’action** et de **1 point de réaction**. Il commence aussi le combat avec son point de réaction : il peut réagir avant son premier tour.

Une durée en tours se compte en tours de celui qui crée l’effet : un tour dure jusqu’au début de son prochain tour.

### Actions

Se déplacer, attaquer, lancer un sort, invoquer, pirater, souffler, changer de set d’armes, utiliser un objet, etc. Chaque attaque coûte 1 action : un personnage attaque autant de fois qu’il a de points d’action, sauf limite de l’arme (Lourde) ou du sort (puissant). Une action ne peut **pas être gardée** pour plus tard.

Actions de base, accessibles à tout personnage :

- **Visée** : dépenser 1 action donne **+1 en précision** à la prochaine attaque du tour.
- **Souffler** : dépenser 1 action récupère un nombre de points de fatigue égal au **plus élevé entre Will et Grit**.
- **Changer de set d’armes** : dépenser 1 action pour passer d’un [set d’armes](#sets-darmes) à l’autre.

Actions défensives :

- **Mode défensif** : le personnage dépense sa dernière action ; les attaques qui le visent subissent −1 en précision.
- **Sprint** : le personnage dépense 2 actions à se déplacer ; les attaques qui le visent subissent −1 en précision.

### Réaction

Quand un ennemi sort de la zone qu’il menace, un personnage armé d’une arme de corps à corps peut dépenser son point de réaction pour une **attaque d’opportunité**. Une arme menace les cases adjacentes (diagonales comprises), ou jusqu’à 2 cases avec Allonge. Se déplacer sans quitter cette zone ne provoque rien.

### Initiative

**Initiative = 2d6 + Finesse + Cool.**

Le mode défensif et le sprint prennent fin au début du prochain tour du personnage.

À définir : moment du jet (une fois par combat ?), égalités, interruption par le MJ.

## 6. Déplacements et carte tactique

La carte tactique est une **grille de cases carrées de 2 m**. Une action de déplacement donne autant de **points de déplacement** que la statistique **Déplacement** du personnage. Une blessure grave réduit le déplacement de 1.

| Pas                              | Coût |
| -------------------------------- | ---- |
| Case orthogonale                 | 1    |
| Diagonale impaire (1re, 3e, 5e…) | 1    |
| Diagonale paire (2e, 4e, 6e…)    | 2    |

Les portées et les distances (« à 3 cases ou moins ») se mesurent comme un déplacement : la 2e, la 4e… diagonale compte pour 2 cases.

Les diagonales se comptent sur **tout le tour**, sans remise à zéro entre deux actions de déplacement. Exemple : avec Déplacement 3 et 2 actions de déplacement, le personnage dispose de 6 points ; ses 2e et 4e diagonales coûtent 2.

### Hauteur et chutes

La hauteur se compte en cases de 2 m, comme au sol.

- **Monter ou descendre** par un escalier, une échelle ou une rampe : 2 points de déplacement par case de hauteur. Grimper sur une paroi coûte autant, après un test de Muscle + Athletics dont la difficulté dépend de la paroi (fixée par le MJ) ; raté, le personnage reste en bas et perd ses points de déplacement.
- **Sauter vers le bas** : descendre volontairement d’une case de hauteur ne coûte rien de plus qu’un pas et n’inflige aucun dégât. Au-delà, c’est une chute.
- **Chute** : 2 dégâts par case de hauteur au-delà de la première, sans armure, et le personnage est À terre. Un personnage repoussé hors d’un rebord tombe.
- **Portée** : quand la différence de hauteur dépasse la distance au sol, la portée se mesure sur la hauteur.
- **Corps à corps** : une cible est adjacente si elle est au plus à 1 case de hauteur d’écart.
- **Surplomb** : une attaque à distance contre une cible située au moins 2 cases plus bas gagne **+1 en précision**.

À définir : points non dépensés, obstacles, terrain difficile, cases occupées.

## 7. Combat

### Attaque

**Dés d’attaque (d6) = Attribut + Compétence + Spécialisation − Esquive adverse.** La même esquive s’applique au corps à corps et à distance. Après l’esquive et les malus, l’attaquant lance toujours **au moins 1 dé**.

Le seuil est le seuil de base (**4+**), modifié par la [précision](#précision) : l’arme ne fixe pas de seuil. L’arme ou le sort définit :

- la portée ;
- le nombre de dés d’effet (DDF) ou de [dés de pouvoir](#dés-de-pouvoir) ;
- les effets spéciaux disponibles.

Une attaque à distance exige une **ligne de vue**.

**Attaque à mains nues** (sans arme Unarmed) : corps à corps, contact, aucun DDF et **−1 dégât**. Un expert en arts martiaux ignore ce malus. À définir : ce qui fait un expert en arts martiaux.

### Précision

La précision modifie le seuil de réussite. +1 en précision abaisse le seuil d’un cran (4+ devient 3+) ; −1 en précision le relève (4+ devient 5+). La [visée](#actions) et certaines cartes, par exemple une lunette, améliorent la précision.

| Situation de la cible | Précision des attaquants |
| --------------------- | ------------------------ |
| Derrière un couvert   | −1                       |
| En mode défensif      | −1                       |
| En sprint             | −1                       |

Les modificateurs de précision se cumulent, sauf la [Parade](#boucliers) et le sprint. Le seuil ne dépasse jamais **6+**.

À définir : seuil minimal.

### Dés d’effet et éclairs

Les dés d’effet se lancent **à part** des dés d’attaque. Ils génèrent un **éclair** sur **4 ou 5**, et **2 éclairs** sur un 6. Les éclairs se dépensent pour déclencher les effets spéciaux des cartes (arme, compétences, etc.) ; la conversion est indiquée sur chaque carte. Une attaque **ratée** (0 réussite) perd ses éclairs. Avec au moins 1 réussite, les éclairs s’appliquent, même si l’armure ramène les dégâts à 0. Un même effet peut être payé **plusieurs fois** sur une attaque (3 éclairs sur « ⚡ +1 dégât » donnent +3 dégâts ; 2 sur « ⚡ Perforant 1 » donnent Perforant 2), Un état **cumulable** (En feu, Saignement) gagne 1 niveau par paiement ; payer plusieurs fois un état non cumulable ne sert à rien.

### Armes automatiques

**Proposition.**

- **Rafale** (mot-clé) : l’attaque gagne **+2 dés**. Recul : chaque rafale après la première dans le même tour subit −1 en précision, cumulatif.
- **Tir automatique** (mot-clé) : 2 actions. L’arme arrose une zone de 3 × 3 cases à portée, selon la règle des [attaques de zone](#dégâts), avec les DDF de l’arme.

À définir : munitions et rechargement.

### Dégâts

**Dégâts = Réussites + Bonus des éclairs − Armure.** Chaque réussite inflige 1 dégât. La puissance d’une arme ou d’un sort vient de ses DDF (ou DDP) et des effets qu’il permet de payer en éclairs : « ⚡ +1 dégât » pour une arme de base, « ⚡ +2 dégâts » ou « ⚡ +3 dégâts » pour les plus puissantes.

L’esquive et l’armure sont **passives** : elles ne demandent aucune action du défenseur. Si l’armure absorbe tout, l’attaque n’inflige aucun dégât.

**Sources d’armure** : l’armure portée (une seule, 3 au maximum, avec une seule armure à 3 : l’[armure tactique](equipment.md#armures) de tier 3) et un seul bonus cybernétique de +1 (le [derme tressé](cyberware.md)). Aucune autre carte, aucun sort ni aucun métatype n’augmente l’armure d’un personnage. Une armure de 4 est donc possible mais exceptionnelle : un personnage aussi blindé ne craint plus les petites armes.

**Attaques de zone** (sorts, Tir automatique, cartes d’arme ou de capacité) : l’attaque est effectuée **une fois par défenseur** dans la zone, avec un jet séparé ; chaque défenseur applique sa propre esquive et sa propre armure. Les dés d’effet ou [de pouvoir](#dés-de-pouvoir) ne sont lancés **qu’une fois** : leurs éclairs s’appliquent en entier à chaque défenseur qui subit au moins 1 réussite. Sauf mention contraire, une zone touche tous les personnages qui s’y trouvent, alliés et lanceur compris.

## 8. États et conséquences

### Blessures

Les seuils sont exprimés en fraction de PV perdus par rapport à la vie maximale, arrondie à l’inférieur. Les malus ne se cumulent pas : seul le palier atteint s’applique. Les PV ne reviennent pas seuls : hors des soins, seul le repos les rend (durée à définir).

| PV perdus | Conséquence                                         |
| --------- | --------------------------------------------------- |
| ⅓         | Blessure légère : −1 dé                             |
| ⅔         | Blessure grave : −2 dés, −1 esquive, −1 déplacement |
| 3/3       | Inconscient                                         |
| 4/3       | Mort                                                |

### Soins

Les soins dépendent des cartes (compétences, consommables, sorts). Stabiliser un personnage inconscient consiste à utiliser une compétence de soin :

- si ses PV redeviennent positifs, il reprend conscience et ne dispose que de **1 point d’action** à son prochain tour ;
- sinon, il reste inconscient.

### Autres états

Sauf mention contraire, un état dure jusqu’à la fin du prochain tour du personnage affecté.

| État           | Effet                                                                                                                                                                                                                |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sonné          | −1 point d’action au prochain tour                                                                                                                                                                                   |
| À terre        | Dure jusqu’à ce qu’il se relève (1 action) ; +1 précision au corps à corps contre lui, −1 à distance                                                                                                                 |
| En feu         | Au début de son tour : 2 dégâts par niveau, ignorant l’armure                                                                                                                                                        |
| Saignement     | Au début de son tour : −1 PV par niveau                                                                                                                                                                              |
| Aveuglé        | −1 précision ; n’attaque que les cases adjacentes                                                                                                                                                                    |
| Entravé        | Déplacement 0 ; dure jusqu’à ce qu’il se libère : 1 action, test de Muscle + Finesse dont la difficulté est la force de l’entrave (nombre de réussites de l’attaque qui l’a Entravé, ou valeur indiquée par l’effet) |
| Ralenti        | Déplacement divisé par 2                                                                                                                                                                                             |
| Empoisonné     | −1 dé, jusqu’à un soin                                                                                                                                                                                               |
| Effrayé        | Ne peut pas finir son déplacement plus près de la source ; −1 dé contre elle                                                                                                                                         |
| Court-circuité | Implants et armes électroniques inactifs ; ne peut pas pirater                                                                                                                                                       |
| Déconnecté     | Expulsé du réseau ; perd 1 action et subit de la fatigue                                                                                                                                                             |
| Désarmé        | L’arme est subtilisée : inutilisable jusqu’à la fin du combat                                                                                                                                                        |
| Marqué         | +1 précision pour les attaquants                                                                                                                                                                                     |
| Caché          | Ne peut être ciblé qu’après un test de Perception réussi                                                                                                                                                             |

**En feu** et **Saignement** se cumulent en niveaux. Chaque paiement en éclairs ajoute 1 niveau ; les autres états ne se cumulent pas. Ils se déclenchent au début du tour du personnage affecté : on ne peut pas empêcher le premier effet. Ensuite :

- le niveau baisse naturellement de 1 à chaque tour, après l’effet ;
- dépenser une action (éteindre les flammes, compresser la plaie) ou recevoir un soin retire 1 niveau supplémentaire, en plus des niveaux retirés par la carte utilisée.

Au début du tour, les dégâts d’En feu et de Saignement s’appliquent avant les soins périodiques (Régénération…).

Un feu ou un saignement intense est donc d’autant plus long à réduire.

À définir : fatigue subie par Déconnecté, interactions entre états.

## 9. Équipement et inventaire

Armes, armures, équipements, consommables et implants cybernétiques sont des [cartes](#12-progression-et-récompenses). Une carte d’arme définit portée, dés d’effet et effets spéciaux. L’armure provient de l’équipement. Les entrées sont dans [equipment.md](equipment.md). Chaque type de carte (compétences, équipement, implants…) a une **limite** de cartes.

### Sets d’armes

Chaque personnage peut avoir **2 sets d’armes**. Passer d’un set à l’autre coûte **1 point d’action**. Un set contient exactement :

- une arme à deux mains ;
- ou deux armes à une main ;
- ou une arme à une main et un bouclier ;
- ou une seule arme à une main.

Une arme à deux mains porte le mot-clé **Deux mains** ; les autres se tiennent à une main.

### Styles de combat

Le set d’armes actif détermine le **style de combat** du personnage :

| Style      | Set actif                                     |
| ---------- | --------------------------------------------- |
| Deux armes | Deux armes à une main                         |
| Arme seule | Une seule arme, sans bouclier ni seconde arme |
| Bouclier   | Une arme à une main et un bouclier            |

Un style ne donne **aucun effet par défaut**. Ses effets viennent de **techniques de combat**, des cartes de capacité à débloquer pour chaque style (voir [skills.md](skills.md)). Une technique ne s’utilise que si le set actif correspond à son style.

### Boucliers

Un bouclier est une carte. Il permet la **Parade** : quand le personnage est visé, il dépense son point de réaction ; l’attaquant subit **−1 en précision** pour cette attaque. La Parade ne se cumule pas avec le sprint, et le point de réaction dépensé n’est plus disponible pour une attaque d’opportunité. Chaque bouclier précise les attaques qu’il peut parer.

### Emplacements

| Emplacement  | Maximum porté  |
| ------------ | -------------- |
| Armure       | 1              |
| Anneaux      | 2              |
| Colliers     | 2              |
| Casque       | 1              |
| Ceinture     | 1              |
| Bottes       | 1 paire        |
| Armes        | 2 sets d’armes |
| Consommables | 3 transportés  |

Un personnage ne porte pas deux exemplaires de la même carte d’équipement, hors consommables.

Les implants cybernétiques ont leurs propres emplacements et limites, **proposés** dans [cyberware.md](cyberware.md).

À définir : limites des autres types de cartes (compétences, implants), échanges.

## 10. Compétences

Progression : **Attribut → Compétence → Spécialisation.** Les spécialisations sont des cartes. Le catalogue est dans [skills.md](skills.md).

Les rangs s’achètent avec des [points d’expérience](#points-dexpérience).

Une compétence représente l’apprentissage, un attribut le talent naturel : une compétence **peut dépasser** son attribut. Une spécialisation ne dépasse pas sa compétence.

## 11. Sorts

La magie repose sur l’attribut **Magic** et les compétences **Sorcery** et **Summoning**. Les sorts et invocations sont des cartes ; leur coût se paie en [fatigue](#fatigue). Lancer un sort coûte **1 action**. Un sort sans attaque ni nombre de réussites requis (Célérité, Adhérence…) réussit automatiquement : on paie sa fatigue sans lancer de dés. Les entrées sont dans [spells.md](spells.md).

### Magie

Un non-mage a **Magic 0**. Le Magic utilisable ne dépasse jamais l’**Essence restante** (6 − Charge des [implants](cyberware.md#implants-et-magie)) ; les points achetés au-delà restent inactifs. L’Essence restante n’est jamais négative : à 0, le personnage meurt ou sombre dans un état végétatif. Le premier point coûte **6 points** ; les suivants suivent le coût normal des attributs (1 → 2 coûte 4, 2 → 3 coûte 6…).

| Magic | Accès                                    |
| ----- | ---------------------------------------- |
| 1     | Vision astrale                           |
| 2     | Sorts mineurs                            |
| 3+    | Magicien à part entière : tous les sorts |

À définir : liste des sorts mineurs, règles de la vision astrale.

### Dés de pouvoir

Un sort lance des **dés de pouvoir** à la place des dés d’effet. Ils suivent les mêmes règles (éclair sur 4 ou 5, 2 éclairs sur un 6), mais chaque **1** coûte **1 point de fatigue supplémentaire** au lanceur.

### Sorts puissants

Un **sort puissant** coûte 1 action, mais le lanceur ne fait aucune autre action offensive dans le même tour : ni attaque, ni autre sort offensif, ni invocation.

### Invocations

Les invocations sont toujours **temporaires** : quand l’invocation se termine, l’esprit retourne dans son monde. Le personnage peut invoquer de nouveau quand il le souhaite. Chaque invocation est une **carte** (coût, durée, contrepartie) qui renvoie à une fiche complète du [bestiaire](bestiary.md#invocations) : attributs, compétences, profil et attaques.

- Invoquer coûte 1 action et compte toujours comme un [sort puissant](#sorts-puissants).
- La créature joue **en même temps que son propriétaire**, pendant son tour.
- Elle dispose de tous ses points d’action (**2**) dès son arrivée.

À définir : point de réaction de la créature, test d’invocation éventuel, nombre de créatures simultanées. Les cartes d’invocation sont dans [summons.md](summons.md).

### Piratage

Le piratage repose sur **Mind** et la compétence **Hacking**. Les scripts de piratage sont des cartes : les techniques du pirate (scripts d’attaque, de défense…). Un script s’**achète** avec de l’argent ou se **programme** avec des XP. Ses dégâts retirent des PV ou de la fatigue selon le script, jamais au choix de l’attaquant.

Chaque réseau est une **carte parallèle** composée de nœuds. Un personnage connecté peut ouvrir le réseau à tout moment, pendant le combat. Il y voit les nœuds suivants et peut se déplacer vers l’un d’eux pour **1 point d’action**. Sur un nœud, il peut :

- engager un combat ;
- tenter une **backdoor** : trouver un mot de passe, déverrouiller une porte de sécurité ;
- agir sur le monde réel : prendre le contrôle d’une tourelle, désactiver un système électronique.

Pour se connecter, le pirate utilise un **point de réseau** présent sur la carte tactique. Certains équipements permettent aussi de se connecter **à distance** à certains matériels.

Les règles détaillées (connexion sans fil, contre-mesures, piratage des cyborgs et des machines, cartes de réseau du MJ) sont **proposées** dans [hacking.md](hacking.md).

## 12. Progression et récompenses

Tout est représenté par des **cartes** :

- armes, armures, équipements, consommables ;
- implants cybernétiques ;
- capacités actives et passives ;
- sorts et invocations ;
- scripts de piratage ;
- spécialisations.

**Aucune classe rigide. Aucune pioche.** Les cartes acquises sont librement utilisables selon leurs coûts et prérequis.

### Tiers

Chaque carte appartient à un **tier** :

| Tier | Cartes                                                                 |
| ---- | ---------------------------------------------------------------------- |
| 1    | Petites armes, sorts faibles, capacités faciles à apprendre            |
| 2    | Équipement professionnel, sorts courants, capacités entraînées         |
| 3    | Armes très difficiles à obtenir, sorts très puissants, capacités rares |

**Dégâts visés par tour** pour une arme d’attaque : 6 dés, seuil 4+, 2 attaques, ou 1 attaque visée (3+) pour une arme Lourde ou un sort puissant, contre une cible sans armure.

| Tier | Dégâts par tour | Remarques                                                      |
| ---- | --------------- | -------------------------------------------------------------- |
| 1    | 8 à 10          | Moins si l’arme a des effets de contrôle très forts            |
| 2    | 10 à 13         |                                                                |
| 3    | 13 à 17         | Le haut de la fourchette est réservé aux armes les plus fortes |

Les armes de corps à corps font plus de dégâts que les armes à distance du même tier, car il faut d’abord aller au contact. Les sorts de zone se mesurent par cible.

Les sorts puissants et les capacités de combat coûtent de la [fatigue](#fatigue) : combattre est fatigant. Les attaques ordinaires restent gratuites.

**Proposition** de coût en fatigue : tier 1 → 0 à 1 (au moins 1 pour une capacité de combat), tier 2 → 2, tier 3 → 3.

À définir : coût d’acquisition d’une carte selon son tier, prérequis de tier.

### Types de capacités

| Type       | Utilisation                                                                  |
| ---------- | ---------------------------------------------------------------------------- |
| Action     | Coûte 1 point d’action                                                       |
| 2 actions  | Coûte 2 points d’action                                                      |
| Réaction   | Coûte le point de réaction                                                   |
| Déclenchée | Sans action : s’ajoute à une attaque ou à une Parade au moment où on la fait |

Une capacité coûte sa fatigue **à chaque utilisation**. Aucune capacité ne se paie une fois pour donner un bonus jusqu’à la fin du combat. Une capacité de type Action ou 2 actions **est** une action : deux d’entre elles ne se combinent pas sur la même attaque (Entaille profonde puis Frappe précise font deux attaques). Les capacités Déclenchées s’ajoutent librement à une attaque : les combos sont encouragés.

### Points d’expérience

Les **points d’expérience** (XP) se dépensent pour augmenter attributs, compétences et spécialisations. Les [points de création](#2-création-de-personnage) suivent les mêmes coûts.

### Coûts de progression

Chaque rang s’achète séparément ; son coût dépend du **rang visé** :

| Élément        | Coût d’un rang | Exemple                              |
| -------------- | -------------- | ------------------------------------ |
| Compétence     | rang visé × 1  | 0 → 1 coûte 1 ; 2 → 3 coûte 3        |
| Spécialisation | rang visé × 2  | 1 → 2 coûte 4 ; 2 → 3 coûte 6        |
| Attribut       | rang visé × 2  | Muscle 1 → 2 coûte 4 ; 3 → 4 coûte 8 |

Passer d’un rang à un autre plus élevé coûte la somme des rangs intermédiaires : Muscle 1 → 4 coûte 4 + 6 + 8 = 18 points.

Exceptions : le premier point de [Magic](#magie) coûte 6 ; un métatype coûte 10 (création uniquement).

À définir : XP gagnés et rythme des récompenses, acquisition des cartes autres que les spécialisations.

## 13. Scènes cinématographiques

Le MJ dirige la scène pendant sa narration. À définir : actions possibles pour les joueurs, choix, interruptions, transitions et reprise de l’état tactique.

## 14. Autorité du MJ et exceptions

Le MJ peut outrepasser une règle automatisée pour les besoins de la partie.

**Création à la volée** : pendant une partie, le MJ peut créer n’importe quel élément à la volée (personnage non joueur, créature, scène, carte tactique, carte de réseau, objet narratif…), en plus de ce qu’il a préparé dans son scénario. Exception : les cartes de compétence et d’équipement qui demanderaient d’inventer de nouvelles règles. L’interface devra rendre la correction explicite et la partager avec les personnes concernées. À définir : événements à historiser, visibilité des corrections et éventuel retour arrière.

## 15. Cas limites

À préciser avec chaque mécanique : joueur absent, déconnexion pendant une action, commande reçue deux fois, action devenue invalide, cible supprimée, concurrence entre actions et reprise d’une séance.

## 16. Historique du système

| Version            | Statut    | Changements                                                             |
| ------------------ | --------- | ----------------------------------------------------------------------- |
| 0 — structure      | Remplacée | Organisation initiale, aucune mécanique chiffrée                        |
| 1 — squelette      | Validée   | Attributs, dérivées, d6, 2 actions, combat, blessures, fatigue, cartes  |
| 2 — progression    | Validée   | Coûts de progression en XP, attributs de 1 à 7 pour les humains         |
| 3 — grille         | Validée   | Grille carrée, coût des cases orthogonales et diagonales                |
| 4 — tour           | Validée   | Réaction, précision, dé explosif, soins, création, magie, piratage      |
| 5 — états          | Validée   | Esquive (min. 1 dé), états, invocations temporaires, connexion réseau   |
| 6 — initiative     | Validée   | Initiative, seuil 4+ hors combat, difficultés, seuil plafonné à 6+      |
| 7 — création       | Validée   | 100 points de création, XP, plafonds de compétence, PV et fatigue       |
| 8 — cartes         | Validée   | Métatype à 10 points, compétences sans plafond d’attribut, tiers        |
| 9 — éclairs        | Remplacée | Éclair sur 4+, dés d’effet explosifs                                    |
| 10 — six double    | Validée   | 6 = 2 réussites, seuil unique 4+, visée, dés de pouvoir, feu/saignement |
| 11 — sets          | Validée   | Désarmé, 2 sets d’armes, action Souffler                                |
| 12 — boucliers     | Validée   | Composition des sets, combat à deux armes, Parade au bouclier           |
| 13 — styles        | Validée   | Styles de combat sans effet par défaut, techniques à débloquer          |
| 14 — équilibre     | Validée   | Sorts puissants, un état par attaque, cibles de dégâts par tier         |
| 15 — invocations   | Validée   | Invocation = action offensive lourde                                    |
| 16 — capacités     | Validée   | Types de capacités, fatigue à chaque utilisation, combos cumulables     |
| 17 — emplacements  | Validée   | Anneaux, colliers, casque, ceinture, bottes, consommables               |
| 18 — essence       | Validée   | Essence 6, Magic ≤ Essence restante, attributs sans plafond             |
| 19 — armure        | Validée   | Seules sources : armure portée (3 max) et derme tressé (+1)             |
| 20 — sans létalité | Validée   | Létalité supprimée : 1 dégât par réussite, puissance par DDF et éclairs |
| 21 — arbitrages    | Validée   | Zones, portées, éclairs, cumuls, fatigue, mains nues, Essence, durées   |
| 22 — états         | Validée   | États cumulables, Entravé, malus cumulés, « 2 actions » = 2 points      |
| 23 — hauteur       | Validée   | Hauteur, escalade, chutes, portée en hauteur, surplomb                  |
