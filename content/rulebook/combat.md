# Combat

Le combat se joue au tour par tour, sur une carte tactique en cases de 2 m.

## Le tour

Au début de chacun de ses tours, un personnage dispose de **2 points d’action** et de **1 point de réaction**.

- Il commence le combat avec son point de réaction : il peut réagir avant son premier tour.
- Une action ne peut **pas être gardée** pour plus tard.
- Une durée en tours se compte en tours de celui qui crée l’effet. Un tour dure jusqu’au début de son prochain tour.

## Initiative

**Initiative = 2d6 + Finesse + Cool.** Le plus haut résultat joue en premier.

## Actions

Chaque ligne coûte **1 point d’action**, sauf mention contraire.

| Action                 | Effet                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Se déplacer            | Donne autant de points de déplacement que la statistique Déplacement. Voir [Déplacement](#deplacement)                                                     |
| Attaquer               | Une attaque. Un personnage attaque autant de fois qu’il a de points d’action, sauf limite de l’arme ([Lourde](equipement#mots-cles)) ou du sort (puissant) |
| Viser                  | **+1 en précision** à la prochaine attaque du tour                                                                                                         |
| Souffler               | Rend un nombre de points de fatigue égal au **plus élevé entre Will et Grit**                                                                              |
| Changer de set d’armes | Passe d’un [set d’armes](equipement#sets-d-armes) à l’autre                                                                                                |
| Lancer un sort         | Voir [Magie](magie#lancer-un-sort)                                                                                                                         |
| Invoquer               | Compte comme un [sort puissant](magie#sorts-puissants)                                                                                                     |
| Pirater                | Se connecter, se déplacer vers un nœud, agir sur un nœud. Voir [Hacking](hacking)                                                                          |
| Utiliser un objet      | Applique l’effet indiqué dans la description de l’objet                                                                                                    |
| Se relever             | Met fin à l’état À terre                                                                                                                                   |
| Se libérer             | Test contre l’état [Entravé](#etats)                                                                                                                       |
| Éteindre, compresser   | Retire 1 niveau d’En feu ou de Saignement, en plus de la baisse naturelle                                                                                  |

Les techniques, les sorts et les scripts indiquent leur propre coût : 1 action, 2 actions, la réaction, ou aucune.

### Actions défensives

| Action        | Coût                                  | Effet                                                |
| ------------- | ------------------------------------- | ---------------------------------------------------- |
| Mode défensif | La dernière action du tour            | Les attaques qui le visent subissent −1 en précision |
| Sprint        | 2 actions, toutes deux en déplacement | Les attaques qui le visent subissent −1 en précision |

Le mode défensif et le sprint prennent fin au début du prochain tour du personnage.

## Réaction

Le point de réaction sert à l’un de ces usages :

- **Attaque d’opportunité** : quand un ennemi sort de la zone qu’il menace, un personnage armé d’une arme de corps à corps peut l’attaquer. Une arme menace les cases adjacentes, diagonales comprises, ou jusqu’à 2 cases avec Allonge. Se déplacer sans quitter cette zone ne provoque rien.
- **Parade** : avec un [bouclier](equipement#boucliers), quand le personnage est visé.
- Une [technique](techniques) de type Réaction.

## Déplacement

Une action de déplacement donne autant de **points de déplacement** que la statistique Déplacement. Une blessure grave réduit le Déplacement de 1.

| Pas                              | Coût |
| -------------------------------- | ---- |
| Case orthogonale                 | 1    |
| Diagonale impaire (1re, 3e, 5e…) | 1    |
| Diagonale paire (2e, 4e, 6e…)    | 2    |

- Les diagonales se comptent sur **tout le tour**, sans remise à zéro entre deux actions de déplacement. Exemple : avec Déplacement 3 et 2 actions de déplacement, le personnage dispose de 6 points ; ses 2e et 4e diagonales coûtent 2.
- Les **portées** et les distances (« à 3 cases ou moins ») se mesurent comme un déplacement : la 2e, la 4e… diagonale compte pour 2 cases.

### Hauteur et chutes

La hauteur se compte en cases de 2 m, comme au sol.

- **Monter ou descendre** par un escalier, une échelle ou une rampe : 2 points de déplacement par case de hauteur.
- **Grimper** sur une paroi coûte autant, après un test de Muscle + Athletics dont le MJ fixe la difficulté. Raté : le personnage reste en bas et perd ses points de déplacement.
- **Sauter vers le bas** : descendre volontairement d’une case de hauteur ne coûte rien de plus qu’un pas et n’inflige aucun dégât. Au-delà, c’est une chute.
- **Chute** : 2 dégâts par case de hauteur au-delà de la première, sans armure, et le personnage est À terre. Un personnage repoussé hors d’un rebord tombe.
- **Portée** : quand la différence de hauteur dépasse la distance au sol, la portée se mesure sur la hauteur.
- **Corps à corps** : une cible est adjacente si elle est au plus à 1 case de hauteur d’écart.
- **Surplomb** : une attaque à distance contre une cible située au moins 2 cases plus bas gagne **+1 en précision**.

## Attaque

**Dés d’attaque = Attribut + Compétence + Spécialisation − Esquive adverse.**

- La même esquive s’applique au corps à corps et à distance.
- Après l’esquive et les malus, l’attaquant lance toujours **au moins 1 dé**.
- Le seuil est le seuil de base, **4+**, modifié par la précision. L’arme ne fixe pas de seuil.
- Une attaque à distance exige une **ligne de vue**.

L’arme ou le sort définit la portée, le nombre de [dés d’effets](#des-d-effets-et-eclairs) ou de [dés de pouvoir](magie#des-de-pouvoir), et les effets spéciaux disponibles.

**Attaque à mains nues** (sans arme Unarmed) : corps à corps, contact, aucun dé d’effet et **−1 dégât**. Un expert en arts martiaux ignore ce malus : voir `martial-arts`.

## Précision

La précision modifie le seuil de réussite.

- **+1 en précision** abaisse le seuil d’un cran : 4+ devient 3+.
- **−1 en précision** le relève : 4+ devient 5+.
- Le seuil ne dépasse jamais **6+**.

| Situation                         | Précision de l’attaquant |
| --------------------------------- | ------------------------ |
| L’attaquant a visé                | +1                       |
| Cible marquée                     | +1                       |
| Surplomb (cible 2 cases plus bas) | +1                       |
| Cible derrière un couvert         | −1                       |
| Cible en mode défensif            | −1                       |
| Cible en sprint                   | −1                       |
| Cible qui pare avec un bouclier   | −1                       |
| Attaquant aveuglé                 | −1                       |

Les modificateurs de précision se cumulent, sauf la Parade et le sprint. Certains équipements et certaines capacités modifient aussi la précision.

## Dés d’effets et éclairs

Les dés d’effets se lancent **à part** des dés d’attaque.

- Un dé d’effet donne **1 éclair** (⚡) sur 4 ou 5, et **2 éclairs** sur un 6.
- Les éclairs permettent de déclencher les effets de l’attaque. Chaque symbole ⚡ indique un éclair à dépenser. « ⚡ +1 dégât » en coûte un et « ⚡⚡ Sonné » en coûte deux.
- Les éclairs sont dépensés automatiquement, en commençant par l’effet applicable le plus coûteux que le jet peut payer. À coût égal, on suit l’ordre des effets sur la fiche. On continue avec les éclairs restants tant qu’un effet peut être payé.
- Une attaque **ratée** (0 réussite) perd ses éclairs.
- Avec au moins 1 réussite, les éclairs s’appliquent, même si l’armure ramène les dégâts à 0.
- Un même effet peut être payé **plusieurs fois** : 3 éclairs sur « ⚡ +1 dégât » donnent +3 dégâts ; 2 éclairs sur « ⚡ Perforant 1 » donnent Perforant 2.
- Un état **cumulable** (En feu, Saignement) gagne 1 niveau par paiement. Payer plusieurs fois un état non cumulable ne sert à rien.

## Dégâts

**Dégâts = Réussites + Bonus des éclairs − Armure.**

- Chaque réussite inflige 1 dégât.
- L’esquive et l’armure sont **passives** : elles ne demandent aucune action du défenseur.
- Si l’armure absorbe tout, l’attaque n’inflige aucun dégât.

### Armure

Il n’existe que deux sources d’armure :

- l’[armure portée](equipement#armures) : une seule, 3 au maximum ;
- l’implant `dermal-weave` : +1.

Une armure de 4 est donc possible, mais exceptionnelle.

### Attaques de zone

Le Tir automatique est une attaque de zone. Certaines armes, techniques et certains sorts permettent aussi d’attaquer une zone.

- L’attaque est faite **une fois par défenseur** dans la zone, avec un jet séparé. Chaque défenseur applique sa propre esquive et sa propre armure.
- Les dés d’effets ou de pouvoir ne sont lancés **qu’une fois**. Leurs éclairs s’appliquent en entier à chaque défenseur qui subit au moins 1 réussite.
- Sauf mention contraire, une zone touche tous les personnages qui s’y trouvent, alliés et lanceur compris.

## Armes automatiques

- **Rafale** : l’attaque gagne **+2 dés**. Recul : chaque rafale après la première dans le même tour subit −1 en précision, cumulatif.
- **Tir automatique** : 2 actions. L’arme arrose une zone de 3 × 3 cases à portée, selon la règle des attaques de zone, avec les dés d’effets de l’arme.

## Blessures

Les seuils se calculent sur la vie maximale, arrondie à l’inférieur. Les malus ne se cumulent pas : seul le palier atteint s’applique.

| PV perdus | Conséquence                                         |
| --------- | --------------------------------------------------- |
| ⅓         | Blessure légère : −1 dé                             |
| ⅔         | Blessure grave : −2 dés, −1 esquive, −1 déplacement |
| 3/3       | Inconscient                                         |
| 4/3       | Mort                                                |

Les PV ne reviennent pas seuls : hors des soins, seul le repos les rend.

## Soins

![Un soin sous le feu ennemi](images/soins.webp)

Certaines techniques, certains consommables et certains sorts permettent de soigner. Pour stabiliser un personnage inconscient, il faut lui administrer l’un de ces soins.

- Si ses PV redeviennent positifs, il reprend conscience et ne dispose que de **1 point d’action** à son prochain tour.
- Sinon, il reste inconscient.

## États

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
| Déconnecté     | Expulsé du réseau ; perd 1 action et subit de la fatigue. Voir [Connexion](hacking#connexion)                                                                                                                        |
| Désarmé        | L’arme est subtilisée : inutilisable jusqu’à la fin du combat                                                                                                                                                        |
| Marqué         | +1 précision pour les attaquants                                                                                                                                                                                     |
| Caché          | Ne peut être ciblé qu’après un test de Perception réussi                                                                                                                                                             |

### En feu et Saignement

Ces deux états se cumulent en **niveaux**. Chaque paiement en éclairs ajoute 1 niveau. Les autres états ne se cumulent pas.

- Ils se déclenchent au début du tour du personnage affecté : on ne peut pas empêcher le premier effet.
- Le niveau baisse ensuite de 1 à chaque tour, après l’effet.
- Dépenser une action (éteindre les flammes, compresser la plaie) ou recevoir un soin retire 1 niveau supplémentaire. Cette réduction s’ajoute à celle que prévoit l’effet utilisé.
- Au début du tour, leurs dégâts s’appliquent avant les soins périodiques (Régénération…).
