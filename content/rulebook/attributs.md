# Attributs

Les attributs mesurent le talent naturel du personnage. Ils forment la base de tous les jets de dés.

## Les sept attributs

| Attribut    | Fonction                                 |
| ----------- | ---------------------------------------- |
| **Muscle**  | Force physique                           |
| **Finesse** | Agilité, précision, dextérité            |
| **Grit**    | Résistance physique                      |
| **Mind**    | Intelligence, technologie                |
| **Will**    | Volonté, résistance mentale              |
| **Cool**    | Charisme, perception                     |
| **Magic**   | Puissance magique (0 chez les non-mages) |

- Un attribut part de **1**, sauf **Magic**, qui part de **0**. Chez un humain, un attribut moyen vaut 3 ou 4.
- Le rang acheté est limité à **6**. Les bonus de [métatype](creation#metatype) ou d’[implant](cyberware#attributs-et-armure) s’ajoutent ensuite et peuvent porter la valeur au-delà de 6. La fiche affiche jusqu’à 7 points.
- Le Métal limite le Magic utilisable. Voir [Magie](magie#acces-a-la-magie).

Augmenter un attribut coûte **rang visé × 2** points. Voir les [coûts](creation#couts).

## Statistiques dérivées

| Statistique       | Formule                                  |
| ----------------- | ---------------------------------------- |
| Vie maximale (PV) | 12 + 2 × Grit + Will                     |
| Fatigue maximale  | 2 × Will + Grit                          |
| Esquive           | Finesse / 3                              |
| Déplacement       | 3 + (Muscle + Finesse) / 6               |
| Initiative        | 2d6 + Finesse + Cool                     |
| Armure            | Selon l’[équipement](equipement#armures) |
| Pare-feu          | (Hacking + Cyber Defense − Métal) / 3    |

Toute statistique calculée est **arrondie à l’inférieur**. Seul le Pare-feu peut être négatif : il s’arrondit alors vers zéro (−5 / 3 donne −1).

## Fatigue

La fatigue est la réserve commune aux efforts physiques, mentaux et magiques. Il n’y a pas de mana.

- Les actions ordinaires sont gratuites.
- Les techniques actives, les sorts et les scripts coûtent en général 1 à 3 points de fatigue, à chaque utilisation. Une technique passive ne coûte rien.
- L’action [Souffler](combat#actions) rend des points de fatigue.
- Une technique ou un script ne s’utilise que si le personnage a assez de fatigue. Seuls les **sorts** peuvent se lancer au-delà : chaque point manquant coûte **1 PV**.
- Quand un personnage subit de la fatigue qu’il n’a plus (Déconnecté, dégâts de fatigue, 1 sur un dé de pouvoir…), chaque point manquant coûte **1 PV**. Il ne garde aucune dette de fatigue.

## Métal

Le **Métal** mesure la part mécanique du corps. Un humain sans implant a **0** en Métal. Chaque [implant](cyberware#metal) ajoute sa valeur au total. Un humain dépasse difficilement **6 ou 7**, tandis qu’un robot a **10** en Métal.

Plus le Métal est élevé, plus le personnage est vulnérable au hacking : le Métal réduit son [Pare-feu](hacking#test-de-hacking). Son Magic utilisable est limité à **6 − Métal**, avec un minimum de 0.
