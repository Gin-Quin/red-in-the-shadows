# Création de personnage

Il n’y a pas de classe. Un personnage se construit librement avec **100 points de création**.

## Étapes

1. Choisir un [métatype](metahumains) : humain (gratuit) ou elfe, nain, ork, troll (10 points).
2. Dépenser les points de création en [attributs](attributs), [compétences](competences), spécialisations, magie, [techniques](techniques) et argent.
3. Acheter l’[équipement](equipement) et les [implants](cyberware) de tier 1 ou 2 avec l’argent de départ.
4. Calculer les [statistiques dérivées](attributs#statistiques-derivees).
5. Remplir la [fiche de personnage](fiche).

Le compte du joueur et son personnage sont deux choses distinctes.

## Points de création

- Chaque personnage reçoit **100 points de création**.
- Tous les attributs partent de **1** gratuitement. **Magic** part de **0**.
- Le rang acheté d’un attribut est limité à **6**, aussi bien avec les points de création qu’avec les points d’expérience. Pour atteindre 7, il faut un bonus, par exemple celui d’un métatype ou d’un implant. Un elfe qui achète Finesse 6 affiche ainsi Finesse 7.
- Les points de création suivent les mêmes coûts que les points d’expérience.

## Coûts

Chaque rang s’achète séparément. Son coût dépend du **rang visé**.

| Élément        | Coût d’un rang | Exemple                              |
| -------------- | -------------- | ------------------------------------ |
| Compétence     | rang visé × 1  | 0 → 1 coûte 1 ; 2 → 3 coûte 3        |
| Spécialisation | rang visé × 2  | 1 → 2 coûte 4 ; 2 → 3 coûte 6        |
| Attribut       | rang visé × 2  | Muscle 1 → 2 coûte 4 ; 3 → 4 coûte 8 |

Monter de plusieurs rangs coûte la somme des rangs intermédiaires : Muscle 1 → 4 coûte 4 + 6 + 8 = **18 points**.

- Une compétence **peut dépasser** son attribut.
- Une spécialisation **ne dépasse pas** sa compétence.
- Exceptions : le premier point de Magic coûte **6** ; un métatype coûte **10**, à la création uniquement.

## Métatype

Un métatype coûte **10 points de création**. Il modifie deux attributs et donne des effets spéciaux. Le coût d’un attribut suit toujours le rang **acheté**, pas le rang affiché.

## Magie

Un non-mage a **Magic 0**. Le premier point de Magic coûte **6 points** ; les suivants suivent le coût normal des attributs (1 → 2 coûte 4, 2 → 3 coûte 6…). Magic 2 donne accès aux sorts mineurs, Magic 3 à tous les sorts. Un mage peut aussi apprendre des [techniques magiques](magie#techniques-magiques) et se battre en [adepte](magie#adeptes). Voir [Magie](magie#acces-a-la-magie).

## Techniques

Un personnage commence avec **2 [techniques](techniques) de tier 1 gratuites**.

- Une technique coûte **tier × 6** points de création : 6 pour une technique de tier 1 supplémentaire, 12 pour une technique de tier 2.
- Une technique de tier 3 ne s’obtient pas à la création.

## Argent de départ

Les points de création convertis en argent rapportent de plus en plus.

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

L’argent de départ n’achète que des objets de **tier 1 ou 2**, jamais de tier 3.

Un implant payé avec l’argent de départ est déjà posé, sans frais de pose ni [convalescence](cyberware#installation-et-retrait).

## Progression

En jeu, le personnage gagne des **points d’expérience** (XP).

- Les XP augmentent les attributs, les compétences et les spécialisations, aux coûts ci-dessus.
- Les XP débloquent des [techniques](techniques), techniques magiques comprises, pour **tier × 6** XP : 6 au tier 1, 12 au tier 2, 18 au tier 3.
- Un [script](hacking#scripts) s’achète avec de l’argent ou se programme avec des XP.
- L’équipement et les implants s’achètent avec de l’argent. Un implant ne s’achète jamais avec des XP.
