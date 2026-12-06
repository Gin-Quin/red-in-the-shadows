import {
  creatureTypes as typeLabels,
  creatureVariants as variantLabels,
  type BestiaryCatalog,
  type BestiaryDefinition,
} from "../../packages/game/src/catalogs/bestiary";
import {
  attributes,
  skills,
  specializations,
  markdownTable,
} from "../../packages/game/src/shared";
import { bestiaryCatalog } from "./bestiary";

const template =
  "# Bestiaire\n\nPersonnes, créatures, esprits et machines que les personnages peuvent croiser.\n\n## Lire une fiche\n\nUne fiche se joue sans calcul : toutes les valeurs sont déjà calculées.\n\n- **En-tête** : type, métatype éventuel, tier de menace. Tier 1 = menace ordinaire, 2 = professionnel, 3 = élite ou boss.\n- **Attributs** : Muscle, Finesse, Grit, Mind, Will, Cool. **Magic** n’apparaît que s’il est supérieur à 0. Une machine n’a pas de Will (« — »).\n- **Profil** : PV, Armure, Esquive, Déplacement, bonus d’Initiative (à ajouter aux 2d6), Fatigue maximale. Pour un cyborg ou une machine : Métal et Pare-feu.\n- **Compétences** : uniquement les rangs non nuls ; spécialisations entre parenthèses.\n- **Attaques** : la colonne **Dés** donne les dés de base, puis les [dés d’effets](combat#des-d-effets-et-eclairs) ou, pour un sort, les [dés de pouvoir](magie#des-de-pouvoir). Chaque sorte de dé a sa couleur : **blanc** pour les dés de base, **ambre** pour les dés d’effets, **violet** pour les dés de pouvoir. Sans dé coloré, seuls les dés de base sont lancés. La réserve d’attaque est déjà calculée, **avant** l’esquive ou le Pare-feu de la cible et les malus ; ceux-ci ne retirent pas de dés d’effets ni de dés de pouvoir. Seuil de base 4+, modifié par la [précision](combat#precision).\n- **Capacités** : techniques, sorts, invocations ou scripts, avec leur coût en fatigue.\n- **Spécial** : règles propres à l’entrée.\n\nUne compétence, Magic, le Métal ou un Pare-feu **absent de la fiche vaut 0**.\n\n### Conventions de calcul\n\n- **Personnes** (métatypes jouables, y compris infectés et possédés) : les statistiques dérivées suivent les [formules des personnages](attributs#statistiques-derivees) et les effets du [métatype](creation#metatype). Leur armure vient de leur équipement.\n- **Créatures, esprits, démons et machines** : PV, armure, esquive et déplacement sont **fixés par la fiche**. Les attributs servent aux tests, à l’Initiative et aux réserves de dés.\n- **Melee** : la réserve utilise le plus élevé entre Muscle et Finesse.\n- **Machines** : pas de fatigue ; leurs capacités ne coûtent rien. Insensibles à Effrayé, Empoisonné, Saignement et aux sorts d’Illusion. Leur Métal vaut 10 et leur Pare-feu est fixé par la fiche. Court-circuitée, une machine est inactive.\n- **Invocations** : la même fiche sert aux alliés et aux ennemis qui invoquent cette créature. Le coût, la durée et la contrepartie éventuelle figurent dans la description de l’[invocation](magie#invocations).\n\n## Index\n\n| Nom                                             | Type        | Tier |\n| ----------------------------------------------- | ----------- | ---- |\n| [Passant](#civilian)                            | Personne    | 1    |\n| [Intermédiaire](#fixer)                         | Personne    | 1    |\n| [Charcudoc](#street-doc)                        | Personne    | 1    |\n| [Cadre corporatiste](#corp-executive)           | Personne    | 1    |\n| [Ganger](#ganger)                               | Personne    | 1    |\n| [Cogneur ork](#street-bruiser)                  | Personne    | 1    |\n| [Ferrailleur nain](#scavenger)                  | Personne    | 1    |\n| [Chef de gang](#gang-boss)                      | Personne    | 2    |\n| [Chasseur de primes](#bounty-hunter)            | Personne    | 2    |\n| [Exécuteur troll](#enforcer)                    | Personne    | 3    |\n| [Vigile](#rent-a-cop)                           | Personne    | 1    |\n| [Patrouilleur](#patrol-officer)                 | Personne    | 1    |\n| [Garde corporatiste](#corp-guard)               | Personne    | 2    |\n| [Agent anti-émeute](#riot-trooper)              | Personne    | 2    |\n| [Tireuse d’élite](#corp-sniper)                 | Personne    | 2    |\n| [Opérateur d’intervention](#tactical-operator)  | Personne    | 3    |\n| [Garde du corps cyborg](#cyber-bodyguard)       | Personne    | 3    |\n| [Pirate de rue](#street-hacker)                 | Personne    | 1    |\n| [Pirate de sécurité](#security-decker)          | Personne    | 3    |\n| [Mage de rue](#street-mage)                     | Personne    | 1    |\n| [Chamane des ruelles](#street-shaman)           | Personne    | 2    |\n| [Mage de combat corporatiste](#corp-battlemage) | Personne    | 3    |\n| [Lame de l’ombre](#assassin)                    | Personne    | 3    |\n| [Fidèle de la ruche](#hive-cultist)             | Personne    | 1    |\n| [Drone de surveillance](#surveillance-drone)    | Machine     | 1    |\n| [Drone de combat](#combat-drone)                | Machine     | 2    |\n| [Tourelle automatique](#sentry-turret)          | Machine     | 2    |\n| [Marcheur blindé](#security-mech)               | Machine     | 3    |\n| [Nuée de rats](#sewer-rats)                     | Créature    | 1    |\n| [Nuée de corbeaux éveillés](#crow-murder)       | Créature    | 1    |\n| [Chien de garde](#guard-dog)                    | Créature    | 1    |\n| [Goule](#ghoul)                                 | Personne    | 1    |\n| [Chien de braise](#ember-hound)                 | Créature    | 2    |\n| [Serpent des égouts](#sewer-wyrm)               | Créature    | 2    |\n| [Gargouille](#gargoyle)                         | Créature    | 2    |\n| [Buveur de sang](#blood-drinker)                | Personne    | 3    |\n| [Esprit errant](#wandering-shade)               | Esprit      | 2    |\n| [Guerrier de la ruche](#insect-warrior)         | Esprit      | 2    |\n| [Reine de la ruche](#hive-queen)                | Esprit      | 3    |\n| [Démon affranchi](#unbound-demon)               | Démon       | 3    |\n| [Escarbille](#cinder-wisp)                      | Élémentaire | 1    |\n| [Fournaise errante](#furnace-elemental)         | Élémentaire | 2    |\n| [Tyran des cendres](#ember-tyrant)              | Élémentaire | 3    |\n| [Courant d’air](#draft-sprite)                  | Élémentaire | 1    |\n| [Bourrasque](#gale-elemental)                   | Élémentaire | 2    |\n| [Souverain des tempêtes](#storm-sovereign)      | Élémentaire | 3    |\n| [Ruissellement](#gutter-trickle)                | Élémentaire | 1    |\n| [Lame de fond](#undertow-elemental)             | Élémentaire | 2    |\n| [Matriarche des crues](#flood-matriarch)        | Élémentaire | 3    |\n| [Limaille](#scrap-filings)                      | Élémentaire | 1    |\n| [Carcasse d’armatures](#rebar-elemental)        | Élémentaire | 2    |\n| [Colosse de poutrelles](#girder-colossus)       | Élémentaire | 3    |\n| [Tas de gravats](#rubble-heap)                  | Élémentaire | 1    |\n| [Dalle marcheuse](#slab-walker)                 | Élémentaire | 2    |\n| [Titan de l’échangeur](#overpass-titan)         | Élémentaire | 3    |\n| [Créancier](#debt-collector)                    | Démon       | 1    |\n| [Rancune](#spite-shade)                         | Démon       | 1    |\n| [Sangsue d’ombre](#shadow-leech)                | Démon       | 1    |\n| [Brute du pacte](#pact-brute)                   | Démon       | 2    |\n| [Chuchoteur](#whisperer)                        | Démon       | 2    |\n| [Limier de suie](#soot-hound)                   | Démon       | 2    |\n| [Mange-serment](#oath-eater)                    | Démon       | 3    |\n| [Écorcheur](#flayer)                            | Démon       | 3    |\n| [Héraut de l’effroi](#dread-herald)             | Démon       | 3    |\n| [Esprit rat des ruelles](#rat-spirit)           | Esprit      | 1    |\n| [Esprit corneille](#crow-spirit)                | Esprit      | 1    |\n| [Essaim grouillant](#swarm-spirit)              | Esprit      | 1    |\n| [Esprit loup des friches](#wolf-spirit)         | Esprit      | 2    |\n| [Esprit chouette des toits](#owl-spirit)        | Esprit      | 2    |\n| [Mante des néons](#mantis-spirit)               | Esprit      | 2    |\n| [Grand ours de rouille](#bear-spirit)           | Esprit      | 3    |\n| [Tisseuse des câbles](#spider-spirit)           | Esprit      | 3    |\n| [Ruche mère](#hive-spirit)                      | Esprit      | 3    |\n\n## Civils et contacts\n\n### <!-- bestiary:civilian:name -->\n\n<!-- bestiary:civilian:header -->\n\n<!-- bestiary:civilian:description -->\n\n<!-- bestiary:civilian:Attributs -->\n<!-- bestiary:civilian:Profil -->\n<!-- bestiary:civilian:Compétences -->\n<!-- bestiary:civilian:Spécial -->\n\n### <!-- bestiary:fixer:name -->\n\n<!-- bestiary:fixer:header -->\n\n<!-- bestiary:fixer:description -->\n\n<!-- bestiary:fixer:Attributs -->\n<!-- bestiary:fixer:Profil -->\n<!-- bestiary:fixer:Compétences -->\n<!-- bestiary:fixer:Équipement -->\n\n<!-- bestiary:fixer:attacks -->\n\n<!-- bestiary:fixer:Spécial -->\n\n### <!-- bestiary:street-doc:name -->\n\n<!-- bestiary:street-doc:header -->\n\n<!-- bestiary:street-doc:description -->\n\n<!-- bestiary:street-doc:Attributs -->\n<!-- bestiary:street-doc:Profil -->\n<!-- bestiary:street-doc:Compétences -->\n<!-- bestiary:street-doc:Équipement -->\n\n<!-- bestiary:street-doc:attacks -->\n\n<!-- bestiary:street-doc:Spécial -->\n\n### <!-- bestiary:corp-executive:name -->\n\n<!-- bestiary:corp-executive:header -->\n\n<!-- bestiary:corp-executive:description -->\n\n<!-- bestiary:corp-executive:Attributs -->\n<!-- bestiary:corp-executive:Profil -->\n<!-- bestiary:corp-executive:Compétences -->\n<!-- bestiary:corp-executive:Équipement -->\n\n<!-- bestiary:corp-executive:attacks -->\n\n<!-- bestiary:corp-executive:Spécial -->\n\n## Rue et gangs\n\n### <!-- bestiary:ganger:name -->\n\n<!-- bestiary:ganger:header -->\n\n<!-- bestiary:ganger:description -->\n\n<!-- bestiary:ganger:Attributs -->\n<!-- bestiary:ganger:Profil -->\n<!-- bestiary:ganger:Compétences -->\n<!-- bestiary:ganger:Équipement -->\n\n<!-- bestiary:ganger:attacks -->\n\n<!-- bestiary:ganger:Spécial -->\n\n### <!-- bestiary:street-bruiser:name -->\n\n<!-- bestiary:street-bruiser:header -->\n\n<!-- bestiary:street-bruiser:description -->\n\n<!-- bestiary:street-bruiser:Attributs -->\n<!-- bestiary:street-bruiser:Profil -->\n<!-- bestiary:street-bruiser:Compétences -->\n<!-- bestiary:street-bruiser:Équipement -->\n\n<!-- bestiary:street-bruiser:attacks -->\n\n<!-- bestiary:street-bruiser:Capacités -->\n<!-- bestiary:street-bruiser:Spécial -->\n\n### <!-- bestiary:scavenger:name -->\n\n<!-- bestiary:scavenger:header -->\n\n<!-- bestiary:scavenger:description -->\n\n<!-- bestiary:scavenger:Attributs -->\n<!-- bestiary:scavenger:Profil -->\n<!-- bestiary:scavenger:Compétences -->\n<!-- bestiary:scavenger:Équipement -->\n\n<!-- bestiary:scavenger:attacks -->\n\n<!-- bestiary:scavenger:Spécial -->\n\n### <!-- bestiary:gang-boss:name -->\n\n<!-- bestiary:gang-boss:header -->\n\n<!-- bestiary:gang-boss:description -->\n\n<!-- bestiary:gang-boss:Attributs -->\n<!-- bestiary:gang-boss:Profil -->\n<!-- bestiary:gang-boss:Compétences -->\n<!-- bestiary:gang-boss:Équipement -->\n\n<!-- bestiary:gang-boss:attacks -->\n\n<!-- bestiary:gang-boss:Capacités -->\n<!-- bestiary:gang-boss:Spécial -->\n\n### <!-- bestiary:bounty-hunter:name -->\n\n<!-- bestiary:bounty-hunter:header -->\n\n<!-- bestiary:bounty-hunter:description -->\n\n<!-- bestiary:bounty-hunter:Attributs -->\n<!-- bestiary:bounty-hunter:Profil -->\n<!-- bestiary:bounty-hunter:Compétences -->\n<!-- bestiary:bounty-hunter:Équipement -->\n\n<!-- bestiary:bounty-hunter:attacks -->\n\n<!-- bestiary:bounty-hunter:Capacités -->\n<!-- bestiary:bounty-hunter:Spécial -->\n\n### <!-- bestiary:enforcer:name -->\n\n<!-- bestiary:enforcer:header -->\n\n<!-- bestiary:enforcer:description -->\n\n<!-- bestiary:enforcer:Attributs -->\n<!-- bestiary:enforcer:Profil -->\n<!-- bestiary:enforcer:Compétences -->\n<!-- bestiary:enforcer:Équipement -->\n\n<!-- bestiary:enforcer:attacks -->\n\n<!-- bestiary:enforcer:Capacités -->\n<!-- bestiary:enforcer:Spécial -->\n\n## Ordre et sécurité\n\n### <!-- bestiary:rent-a-cop:name -->\n\n<!-- bestiary:rent-a-cop:header -->\n\n<!-- bestiary:rent-a-cop:description -->\n\n<!-- bestiary:rent-a-cop:Attributs -->\n<!-- bestiary:rent-a-cop:Profil -->\n<!-- bestiary:rent-a-cop:Compétences -->\n<!-- bestiary:rent-a-cop:Équipement -->\n\n<!-- bestiary:rent-a-cop:attacks -->\n\n<!-- bestiary:rent-a-cop:Spécial -->\n\n### <!-- bestiary:patrol-officer:name -->\n\n<!-- bestiary:patrol-officer:header -->\n\n<!-- bestiary:patrol-officer:description -->\n\n<!-- bestiary:patrol-officer:Attributs -->\n<!-- bestiary:patrol-officer:Profil -->\n<!-- bestiary:patrol-officer:Compétences -->\n<!-- bestiary:patrol-officer:Équipement -->\n\n<!-- bestiary:patrol-officer:attacks -->\n\n<!-- bestiary:patrol-officer:Capacités -->\n<!-- bestiary:patrol-officer:Spécial -->\n\n### <!-- bestiary:corp-guard:name -->\n\n<!-- bestiary:corp-guard:header -->\n\n<!-- bestiary:corp-guard:description -->\n\n<!-- bestiary:corp-guard:Attributs -->\n<!-- bestiary:corp-guard:Profil -->\n<!-- bestiary:corp-guard:Compétences -->\n<!-- bestiary:corp-guard:Équipement -->\n\n<!-- bestiary:corp-guard:attacks -->\n\n<!-- bestiary:corp-guard:Capacités -->\n<!-- bestiary:corp-guard:Spécial -->\n\n### <!-- bestiary:riot-trooper:name -->\n\n<!-- bestiary:riot-trooper:header -->\n\n<!-- bestiary:riot-trooper:description -->\n\n<!-- bestiary:riot-trooper:Attributs -->\n<!-- bestiary:riot-trooper:Profil -->\n<!-- bestiary:riot-trooper:Compétences -->\n<!-- bestiary:riot-trooper:Équipement -->\n\n<!-- bestiary:riot-trooper:attacks -->\n\n<!-- bestiary:riot-trooper:Capacités -->\n<!-- bestiary:riot-trooper:Spécial -->\n\n### <!-- bestiary:corp-sniper:name -->\n\n<!-- bestiary:corp-sniper:header -->\n\n<!-- bestiary:corp-sniper:description -->\n\n<!-- bestiary:corp-sniper:Attributs -->\n<!-- bestiary:corp-sniper:Profil -->\n<!-- bestiary:corp-sniper:Compétences -->\n<!-- bestiary:corp-sniper:Équipement -->\n\n<!-- bestiary:corp-sniper:attacks -->\n\n<!-- bestiary:corp-sniper:Capacités -->\n<!-- bestiary:corp-sniper:Spécial -->\n\n### <!-- bestiary:tactical-operator:name -->\n\n<!-- bestiary:tactical-operator:header -->\n\n<!-- bestiary:tactical-operator:description -->\n\n<!-- bestiary:tactical-operator:Attributs -->\n<!-- bestiary:tactical-operator:Profil -->\n<!-- bestiary:tactical-operator:Compétences -->\n<!-- bestiary:tactical-operator:Équipement -->\n\n<!-- bestiary:tactical-operator:attacks -->\n\n<!-- bestiary:tactical-operator:Capacités -->\n<!-- bestiary:tactical-operator:Spécial -->\n\n### <!-- bestiary:cyber-bodyguard:name -->\n\n<!-- bestiary:cyber-bodyguard:header -->\n\n<!-- bestiary:cyber-bodyguard:description -->\n\n<!-- bestiary:cyber-bodyguard:Attributs -->\n<!-- bestiary:cyber-bodyguard:Profil -->\n<!-- bestiary:cyber-bodyguard:Compétences -->\n<!-- bestiary:cyber-bodyguard:Équipement -->\n\n<!-- bestiary:cyber-bodyguard:attacks -->\n\n<!-- bestiary:cyber-bodyguard:Capacités -->\n<!-- bestiary:cyber-bodyguard:Spécial -->\n\n## Spécialistes de l’ombre\n\n### <!-- bestiary:street-hacker:name -->\n\n<!-- bestiary:street-hacker:header -->\n\n<!-- bestiary:street-hacker:description -->\n\n<!-- bestiary:street-hacker:Attributs -->\n<!-- bestiary:street-hacker:Profil -->\n<!-- bestiary:street-hacker:Compétences -->\n<!-- bestiary:street-hacker:Équipement -->\n\n<!-- bestiary:street-hacker:attacks -->\n\n<!-- bestiary:street-hacker:Capacités -->\n<!-- bestiary:street-hacker:Spécial -->\n\n### <!-- bestiary:security-decker:name -->\n\n<!-- bestiary:security-decker:header -->\n\n<!-- bestiary:security-decker:description -->\n\n<!-- bestiary:security-decker:Attributs -->\n<!-- bestiary:security-decker:Profil -->\n<!-- bestiary:security-decker:Compétences -->\n<!-- bestiary:security-decker:Équipement -->\n\n<!-- bestiary:security-decker:attacks -->\n\n<!-- bestiary:security-decker:Capacités -->\n<!-- bestiary:security-decker:Spécial -->\n\n### <!-- bestiary:street-mage:name -->\n\n<!-- bestiary:street-mage:header -->\n\n<!-- bestiary:street-mage:description -->\n\n<!-- bestiary:street-mage:Attributs -->\n<!-- bestiary:street-mage:Profil -->\n<!-- bestiary:street-mage:Compétences -->\n<!-- bestiary:street-mage:Équipement -->\n\n<!-- bestiary:street-mage:attacks -->\n\n<!-- bestiary:street-mage:Spécial -->\n\n### <!-- bestiary:street-shaman:name -->\n\n<!-- bestiary:street-shaman:header -->\n\n<!-- bestiary:street-shaman:description -->\n\n<!-- bestiary:street-shaman:Attributs -->\n<!-- bestiary:street-shaman:Profil -->\n<!-- bestiary:street-shaman:Compétences -->\n<!-- bestiary:street-shaman:Équipement -->\n\n<!-- bestiary:street-shaman:attacks -->\n\n<!-- bestiary:street-shaman:Capacités -->\n<!-- bestiary:street-shaman:Spécial -->\n\n### <!-- bestiary:corp-battlemage:name -->\n\n<!-- bestiary:corp-battlemage:header -->\n\n<!-- bestiary:corp-battlemage:description -->\n\n<!-- bestiary:corp-battlemage:Attributs -->\n<!-- bestiary:corp-battlemage:Profil -->\n<!-- bestiary:corp-battlemage:Compétences -->\n<!-- bestiary:corp-battlemage:Équipement -->\n\n<!-- bestiary:corp-battlemage:attacks -->\n\n<!-- bestiary:corp-battlemage:Capacités -->\n<!-- bestiary:corp-battlemage:Spécial -->\n\n### <!-- bestiary:assassin:name -->\n\n<!-- bestiary:assassin:header -->\n\n<!-- bestiary:assassin:description -->\n\n<!-- bestiary:assassin:Attributs -->\n<!-- bestiary:assassin:Profil -->\n<!-- bestiary:assassin:Compétences -->\n<!-- bestiary:assassin:Équipement -->\n\n<!-- bestiary:assassin:attacks -->\n\n<!-- bestiary:assassin:Capacités -->\n<!-- bestiary:assassin:Spécial -->\n\n### <!-- bestiary:hive-cultist:name -->\n\n<!-- bestiary:hive-cultist:header -->\n\n<!-- bestiary:hive-cultist:description -->\n\n<!-- bestiary:hive-cultist:Attributs -->\n<!-- bestiary:hive-cultist:Profil -->\n<!-- bestiary:hive-cultist:Compétences -->\n<!-- bestiary:hive-cultist:Équipement -->\n\n<!-- bestiary:hive-cultist:attacks -->\n\n<!-- bestiary:hive-cultist:Spécial -->\n\n## Machines\n\n### <!-- bestiary:surveillance-drone:name -->\n\n<!-- bestiary:surveillance-drone:header -->\n\n<!-- bestiary:surveillance-drone:description -->\n\n<!-- bestiary:surveillance-drone:Attributs -->\n<!-- bestiary:surveillance-drone:Profil -->\n<!-- bestiary:surveillance-drone:Compétences -->\n<!-- bestiary:surveillance-drone:Capacités -->\n<!-- bestiary:surveillance-drone:Spécial -->\n\n### <!-- bestiary:combat-drone:name -->\n\n<!-- bestiary:combat-drone:header -->\n\n<!-- bestiary:combat-drone:description -->\n\n<!-- bestiary:combat-drone:Attributs -->\n<!-- bestiary:combat-drone:Profil -->\n<!-- bestiary:combat-drone:Compétences -->\n\n<!-- bestiary:combat-drone:attacks -->\n\n<!-- bestiary:combat-drone:Spécial -->\n\n### <!-- bestiary:sentry-turret:name -->\n\n<!-- bestiary:sentry-turret:header -->\n\n<!-- bestiary:sentry-turret:description -->\n\n<!-- bestiary:sentry-turret:Attributs -->\n<!-- bestiary:sentry-turret:Profil -->\n<!-- bestiary:sentry-turret:Compétences -->\n\n<!-- bestiary:sentry-turret:attacks -->\n\n<!-- bestiary:sentry-turret:Spécial -->\n\n### <!-- bestiary:security-mech:name -->\n\n<!-- bestiary:security-mech:header -->\n\n<!-- bestiary:security-mech:description -->\n\n<!-- bestiary:security-mech:Attributs -->\n<!-- bestiary:security-mech:Profil -->\n<!-- bestiary:security-mech:Compétences -->\n\n<!-- bestiary:security-mech:attacks -->\n\n<!-- bestiary:security-mech:Spécial -->\n\n## Créatures\n\n### <!-- bestiary:sewer-rats:name -->\n\n<!-- bestiary:sewer-rats:header -->\n\n<!-- bestiary:sewer-rats:description -->\n\n<!-- bestiary:sewer-rats:Attributs -->\n<!-- bestiary:sewer-rats:Profil -->\n<!-- bestiary:sewer-rats:Compétences -->\n\n<!-- bestiary:sewer-rats:attacks -->\n\n<!-- bestiary:sewer-rats:Spécial -->\n\n### <!-- bestiary:crow-murder:name -->\n\n<!-- bestiary:crow-murder:header -->\n\n<!-- bestiary:crow-murder:description -->\n\n<!-- bestiary:crow-murder:Attributs -->\n<!-- bestiary:crow-murder:Profil -->\n<!-- bestiary:crow-murder:Compétences -->\n\n<!-- bestiary:crow-murder:attacks -->\n\n<!-- bestiary:crow-murder:Spécial -->\n\n### <!-- bestiary:guard-dog:name -->\n\n<!-- bestiary:guard-dog:header -->\n\n<!-- bestiary:guard-dog:description -->\n\n<!-- bestiary:guard-dog:Attributs -->\n<!-- bestiary:guard-dog:Profil -->\n<!-- bestiary:guard-dog:Compétences -->\n\n<!-- bestiary:guard-dog:attacks -->\n\n<!-- bestiary:guard-dog:Spécial -->\n\n### <!-- bestiary:ghoul:name -->\n\n<!-- bestiary:ghoul:header -->\n\n<!-- bestiary:ghoul:description -->\n\n<!-- bestiary:ghoul:Attributs -->\n<!-- bestiary:ghoul:Profil -->\n<!-- bestiary:ghoul:Compétences -->\n\n<!-- bestiary:ghoul:attacks -->\n\n<!-- bestiary:ghoul:Spécial -->\n\n### <!-- bestiary:ember-hound:name -->\n\n<!-- bestiary:ember-hound:header -->\n\n<!-- bestiary:ember-hound:description -->\n\n<!-- bestiary:ember-hound:Attributs -->\n<!-- bestiary:ember-hound:Profil -->\n<!-- bestiary:ember-hound:Compétences -->\n\n<!-- bestiary:ember-hound:attacks -->\n\n<!-- bestiary:ember-hound:Spécial -->\n\n### <!-- bestiary:sewer-wyrm:name -->\n\n<!-- bestiary:sewer-wyrm:header -->\n\n<!-- bestiary:sewer-wyrm:description -->\n\n<!-- bestiary:sewer-wyrm:Attributs -->\n<!-- bestiary:sewer-wyrm:Profil -->\n<!-- bestiary:sewer-wyrm:Compétences -->\n\n<!-- bestiary:sewer-wyrm:attacks -->\n\n<!-- bestiary:sewer-wyrm:Capacités -->\n<!-- bestiary:sewer-wyrm:Spécial -->\n\n### <!-- bestiary:gargoyle:name -->\n\n<!-- bestiary:gargoyle:header -->\n\n<!-- bestiary:gargoyle:description -->\n\n<!-- bestiary:gargoyle:Attributs -->\n<!-- bestiary:gargoyle:Profil -->\n<!-- bestiary:gargoyle:Compétences -->\n\n<!-- bestiary:gargoyle:attacks -->\n\n<!-- bestiary:gargoyle:Spécial -->\n\n### <!-- bestiary:blood-drinker:name -->\n\n<!-- bestiary:blood-drinker:header -->\n\n<!-- bestiary:blood-drinker:description -->\n\n<!-- bestiary:blood-drinker:Attributs -->\n<!-- bestiary:blood-drinker:Profil -->\n<!-- bestiary:blood-drinker:Compétences -->\n<!-- bestiary:blood-drinker:Équipement -->\n\n<!-- bestiary:blood-drinker:attacks -->\n\n<!-- bestiary:blood-drinker:Capacités -->\n<!-- bestiary:blood-drinker:Spécial -->\n\n## Esprits et démons\n\n### <!-- bestiary:wandering-shade:name -->\n\n<!-- bestiary:wandering-shade:header -->\n\n<!-- bestiary:wandering-shade:description -->\n\n<!-- bestiary:wandering-shade:Attributs -->\n<!-- bestiary:wandering-shade:Profil -->\n<!-- bestiary:wandering-shade:Compétences -->\n\n<!-- bestiary:wandering-shade:attacks -->\n\n<!-- bestiary:wandering-shade:Capacités -->\n<!-- bestiary:wandering-shade:Spécial -->\n\n### <!-- bestiary:insect-warrior:name -->\n\n<!-- bestiary:insect-warrior:header -->\n\n<!-- bestiary:insect-warrior:description -->\n\n<!-- bestiary:insect-warrior:Attributs -->\n<!-- bestiary:insect-warrior:Profil -->\n<!-- bestiary:insect-warrior:Compétences -->\n\n<!-- bestiary:insect-warrior:attacks -->\n\n<!-- bestiary:insect-warrior:Spécial -->\n\n### <!-- bestiary:hive-queen:name -->\n\n<!-- bestiary:hive-queen:header -->\n\n<!-- bestiary:hive-queen:description -->\n\n<!-- bestiary:hive-queen:Attributs -->\n<!-- bestiary:hive-queen:Profil -->\n<!-- bestiary:hive-queen:Compétences -->\n\n<!-- bestiary:hive-queen:attacks -->\n\n<!-- bestiary:hive-queen:Capacités -->\n<!-- bestiary:hive-queen:Spécial -->\n\n### <!-- bestiary:unbound-demon:name -->\n\n<!-- bestiary:unbound-demon:header -->\n\n<!-- bestiary:unbound-demon:description -->\n\n<!-- bestiary:unbound-demon:Attributs -->\n<!-- bestiary:unbound-demon:Profil -->\n<!-- bestiary:unbound-demon:Compétences -->\n\n<!-- bestiary:unbound-demon:attacks -->\n\n<!-- bestiary:unbound-demon:Spécial -->\n\n## Invocations\n\nUtilisez ces fiches pour jouer les créatures invoquées, quel que soit leur invocateur. Le chapitre [Magie](magie#invocations) détaille le coût de chaque invocation, sa durée et sa contrepartie éventuelle.\n\n- **Profil** : PV, armure, esquive et déplacement fixés par la fiche ; Initiative = Finesse + Cool ; Fatigue = 2 × Will + Grit.\n- **Attaque à distance naturelle** : Finesse + Ranged, sans spécialisation. Le corps à corps suit la [convention Melee](#conventions-de-calcul).\n\n### Élémentaires\n\n#### <!-- bestiary:cinder-wisp:name -->\n\n<!-- bestiary:cinder-wisp:header -->\n\n<!-- bestiary:cinder-wisp:description -->\n\n<!-- bestiary:cinder-wisp:Attributs -->\n<!-- bestiary:cinder-wisp:Profil -->\n<!-- bestiary:cinder-wisp:Compétences -->\n\n<!-- bestiary:cinder-wisp:attacks -->\n\n<!-- bestiary:cinder-wisp:Spécial -->\n\n#### <!-- bestiary:furnace-elemental:name -->\n\n<!-- bestiary:furnace-elemental:header -->\n\n<!-- bestiary:furnace-elemental:description -->\n\n<!-- bestiary:furnace-elemental:Attributs -->\n<!-- bestiary:furnace-elemental:Profil -->\n<!-- bestiary:furnace-elemental:Compétences -->\n\n<!-- bestiary:furnace-elemental:attacks -->\n\n<!-- bestiary:furnace-elemental:Spécial -->\n\n#### <!-- bestiary:ember-tyrant:name -->\n\n<!-- bestiary:ember-tyrant:header -->\n\n<!-- bestiary:ember-tyrant:description -->\n\n<!-- bestiary:ember-tyrant:Attributs -->\n<!-- bestiary:ember-tyrant:Profil -->\n<!-- bestiary:ember-tyrant:Compétences -->\n\n<!-- bestiary:ember-tyrant:attacks -->\n\n<!-- bestiary:ember-tyrant:Spécial -->\n\n#### <!-- bestiary:draft-sprite:name -->\n\n<!-- bestiary:draft-sprite:header -->\n\n<!-- bestiary:draft-sprite:description -->\n\n<!-- bestiary:draft-sprite:Attributs -->\n<!-- bestiary:draft-sprite:Profil -->\n<!-- bestiary:draft-sprite:Compétences -->\n\n<!-- bestiary:draft-sprite:attacks -->\n\n<!-- bestiary:draft-sprite:Spécial -->\n\n#### <!-- bestiary:gale-elemental:name -->\n\n<!-- bestiary:gale-elemental:header -->\n\n<!-- bestiary:gale-elemental:description -->\n\n<!-- bestiary:gale-elemental:Attributs -->\n<!-- bestiary:gale-elemental:Profil -->\n<!-- bestiary:gale-elemental:Compétences -->\n\n<!-- bestiary:gale-elemental:attacks -->\n\n<!-- bestiary:gale-elemental:Spécial -->\n\n#### <!-- bestiary:storm-sovereign:name -->\n\n<!-- bestiary:storm-sovereign:header -->\n\n<!-- bestiary:storm-sovereign:description -->\n\n<!-- bestiary:storm-sovereign:Attributs -->\n<!-- bestiary:storm-sovereign:Profil -->\n<!-- bestiary:storm-sovereign:Compétences -->\n\n<!-- bestiary:storm-sovereign:attacks -->\n\n<!-- bestiary:storm-sovereign:Spécial -->\n\n#### <!-- bestiary:gutter-trickle:name -->\n\n<!-- bestiary:gutter-trickle:header -->\n\n<!-- bestiary:gutter-trickle:description -->\n\n<!-- bestiary:gutter-trickle:Attributs -->\n<!-- bestiary:gutter-trickle:Profil -->\n<!-- bestiary:gutter-trickle:Compétences -->\n\n<!-- bestiary:gutter-trickle:attacks -->\n\n<!-- bestiary:gutter-trickle:Spécial -->\n\n#### <!-- bestiary:undertow-elemental:name -->\n\n<!-- bestiary:undertow-elemental:header -->\n\n<!-- bestiary:undertow-elemental:description -->\n\n<!-- bestiary:undertow-elemental:Attributs -->\n<!-- bestiary:undertow-elemental:Profil -->\n<!-- bestiary:undertow-elemental:Compétences -->\n\n<!-- bestiary:undertow-elemental:attacks -->\n\n<!-- bestiary:undertow-elemental:Spécial -->\n\n#### <!-- bestiary:flood-matriarch:name -->\n\n<!-- bestiary:flood-matriarch:header -->\n\n<!-- bestiary:flood-matriarch:description -->\n\n<!-- bestiary:flood-matriarch:Attributs -->\n<!-- bestiary:flood-matriarch:Profil -->\n<!-- bestiary:flood-matriarch:Compétences -->\n\n<!-- bestiary:flood-matriarch:attacks -->\n\n<!-- bestiary:flood-matriarch:Spécial -->\n\n#### <!-- bestiary:scrap-filings:name -->\n\n<!-- bestiary:scrap-filings:header -->\n\n<!-- bestiary:scrap-filings:description -->\n\n<!-- bestiary:scrap-filings:Attributs -->\n<!-- bestiary:scrap-filings:Profil -->\n<!-- bestiary:scrap-filings:Compétences -->\n\n<!-- bestiary:scrap-filings:attacks -->\n\n<!-- bestiary:scrap-filings:Spécial -->\n\n#### <!-- bestiary:rebar-elemental:name -->\n\n<!-- bestiary:rebar-elemental:header -->\n\n<!-- bestiary:rebar-elemental:description -->\n\n<!-- bestiary:rebar-elemental:Attributs -->\n<!-- bestiary:rebar-elemental:Profil -->\n<!-- bestiary:rebar-elemental:Compétences -->\n\n<!-- bestiary:rebar-elemental:attacks -->\n\n<!-- bestiary:rebar-elemental:Spécial -->\n\n#### <!-- bestiary:girder-colossus:name -->\n\n<!-- bestiary:girder-colossus:header -->\n\n<!-- bestiary:girder-colossus:description -->\n\n<!-- bestiary:girder-colossus:Attributs -->\n<!-- bestiary:girder-colossus:Profil -->\n<!-- bestiary:girder-colossus:Compétences -->\n\n<!-- bestiary:girder-colossus:attacks -->\n\n<!-- bestiary:girder-colossus:Spécial -->\n\n#### <!-- bestiary:rubble-heap:name -->\n\n<!-- bestiary:rubble-heap:header -->\n\n<!-- bestiary:rubble-heap:description -->\n\n<!-- bestiary:rubble-heap:Attributs -->\n<!-- bestiary:rubble-heap:Profil -->\n<!-- bestiary:rubble-heap:Compétences -->\n\n<!-- bestiary:rubble-heap:attacks -->\n\n<!-- bestiary:rubble-heap:Spécial -->\n\n#### <!-- bestiary:slab-walker:name -->\n\n<!-- bestiary:slab-walker:header -->\n\n<!-- bestiary:slab-walker:description -->\n\n<!-- bestiary:slab-walker:Attributs -->\n<!-- bestiary:slab-walker:Profil -->\n<!-- bestiary:slab-walker:Compétences -->\n\n<!-- bestiary:slab-walker:attacks -->\n\n<!-- bestiary:slab-walker:Spécial -->\n\n#### <!-- bestiary:overpass-titan:name -->\n\n<!-- bestiary:overpass-titan:header -->\n\n<!-- bestiary:overpass-titan:description -->\n\n<!-- bestiary:overpass-titan:Attributs -->\n<!-- bestiary:overpass-titan:Profil -->\n<!-- bestiary:overpass-titan:Compétences -->\n\n<!-- bestiary:overpass-titan:attacks -->\n\n<!-- bestiary:overpass-titan:Spécial -->\n\n### Démons\n\n#### <!-- bestiary:debt-collector:name -->\n\n<!-- bestiary:debt-collector:header -->\n\n<!-- bestiary:debt-collector:description -->\n\n<!-- bestiary:debt-collector:Attributs -->\n<!-- bestiary:debt-collector:Profil -->\n<!-- bestiary:debt-collector:Compétences -->\n\n<!-- bestiary:debt-collector:attacks -->\n\n#### <!-- bestiary:spite-shade:name -->\n\n<!-- bestiary:spite-shade:header -->\n\n<!-- bestiary:spite-shade:description -->\n\n<!-- bestiary:spite-shade:Attributs -->\n<!-- bestiary:spite-shade:Profil -->\n<!-- bestiary:spite-shade:Compétences -->\n\n<!-- bestiary:spite-shade:attacks -->\n\n#### <!-- bestiary:shadow-leech:name -->\n\n<!-- bestiary:shadow-leech:header -->\n\n<!-- bestiary:shadow-leech:description -->\n\n<!-- bestiary:shadow-leech:Attributs -->\n<!-- bestiary:shadow-leech:Profil -->\n<!-- bestiary:shadow-leech:Compétences -->\n\n<!-- bestiary:shadow-leech:attacks -->\n\n<!-- bestiary:shadow-leech:Spécial -->\n\n#### <!-- bestiary:pact-brute:name -->\n\n<!-- bestiary:pact-brute:header -->\n\n<!-- bestiary:pact-brute:description -->\n\n<!-- bestiary:pact-brute:Attributs -->\n<!-- bestiary:pact-brute:Profil -->\n<!-- bestiary:pact-brute:Compétences -->\n\n<!-- bestiary:pact-brute:attacks -->\n\n#### <!-- bestiary:whisperer:name -->\n\n<!-- bestiary:whisperer:header -->\n\n<!-- bestiary:whisperer:description -->\n\n<!-- bestiary:whisperer:Attributs -->\n<!-- bestiary:whisperer:Profil -->\n<!-- bestiary:whisperer:Compétences -->\n\n<!-- bestiary:whisperer:attacks -->\n\n#### <!-- bestiary:soot-hound:name -->\n\n<!-- bestiary:soot-hound:header -->\n\n<!-- bestiary:soot-hound:description -->\n\n<!-- bestiary:soot-hound:Attributs -->\n<!-- bestiary:soot-hound:Profil -->\n<!-- bestiary:soot-hound:Compétences -->\n\n<!-- bestiary:soot-hound:attacks -->\n\n<!-- bestiary:soot-hound:Spécial -->\n\n#### <!-- bestiary:oath-eater:name -->\n\n<!-- bestiary:oath-eater:header -->\n\n<!-- bestiary:oath-eater:description -->\n\n<!-- bestiary:oath-eater:Attributs -->\n<!-- bestiary:oath-eater:Profil -->\n<!-- bestiary:oath-eater:Compétences -->\n\n<!-- bestiary:oath-eater:attacks -->\n\n#### <!-- bestiary:flayer:name -->\n\n<!-- bestiary:flayer:header -->\n\n<!-- bestiary:flayer:description -->\n\n<!-- bestiary:flayer:Attributs -->\n<!-- bestiary:flayer:Profil -->\n<!-- bestiary:flayer:Compétences -->\n\n<!-- bestiary:flayer:attacks -->\n\n#### <!-- bestiary:dread-herald:name -->\n\n<!-- bestiary:dread-herald:header -->\n\n<!-- bestiary:dread-herald:description -->\n\n<!-- bestiary:dread-herald:Attributs -->\n<!-- bestiary:dread-herald:Profil -->\n<!-- bestiary:dread-herald:Compétences -->\n\n<!-- bestiary:dread-herald:attacks -->\n\n<!-- bestiary:dread-herald:Spécial -->\n\n### Esprits animaux\n\n#### <!-- bestiary:rat-spirit:name -->\n\n<!-- bestiary:rat-spirit:header -->\n\n<!-- bestiary:rat-spirit:description -->\n\n<!-- bestiary:rat-spirit:Attributs -->\n<!-- bestiary:rat-spirit:Profil -->\n<!-- bestiary:rat-spirit:Compétences -->\n\n<!-- bestiary:rat-spirit:attacks -->\n\n#### <!-- bestiary:crow-spirit:name -->\n\n<!-- bestiary:crow-spirit:header -->\n\n<!-- bestiary:crow-spirit:description -->\n\n<!-- bestiary:crow-spirit:Attributs -->\n<!-- bestiary:crow-spirit:Profil -->\n<!-- bestiary:crow-spirit:Compétences -->\n\n<!-- bestiary:crow-spirit:attacks -->\n\n<!-- bestiary:crow-spirit:Spécial -->\n\n#### <!-- bestiary:swarm-spirit:name -->\n\n<!-- bestiary:swarm-spirit:header -->\n\n<!-- bestiary:swarm-spirit:description -->\n\n<!-- bestiary:swarm-spirit:Attributs -->\n<!-- bestiary:swarm-spirit:Profil -->\n<!-- bestiary:swarm-spirit:Compétences -->\n\n<!-- bestiary:swarm-spirit:attacks -->\n\n<!-- bestiary:swarm-spirit:Spécial -->\n\n#### <!-- bestiary:wolf-spirit:name -->\n\n<!-- bestiary:wolf-spirit:header -->\n\n<!-- bestiary:wolf-spirit:description -->\n\n<!-- bestiary:wolf-spirit:Attributs -->\n<!-- bestiary:wolf-spirit:Profil -->\n<!-- bestiary:wolf-spirit:Compétences -->\n\n<!-- bestiary:wolf-spirit:attacks -->\n\n<!-- bestiary:wolf-spirit:Spécial -->\n\n#### <!-- bestiary:owl-spirit:name -->\n\n<!-- bestiary:owl-spirit:header -->\n\n<!-- bestiary:owl-spirit:description -->\n\n<!-- bestiary:owl-spirit:Attributs -->\n<!-- bestiary:owl-spirit:Profil -->\n<!-- bestiary:owl-spirit:Compétences -->\n\n<!-- bestiary:owl-spirit:attacks -->\n\n<!-- bestiary:owl-spirit:Spécial -->\n\n#### <!-- bestiary:mantis-spirit:name -->\n\n<!-- bestiary:mantis-spirit:header -->\n\n<!-- bestiary:mantis-spirit:description -->\n\n<!-- bestiary:mantis-spirit:Attributs -->\n<!-- bestiary:mantis-spirit:Profil -->\n<!-- bestiary:mantis-spirit:Compétences -->\n\n<!-- bestiary:mantis-spirit:attacks -->\n\n<!-- bestiary:mantis-spirit:Spécial -->\n\n#### <!-- bestiary:bear-spirit:name -->\n\n<!-- bestiary:bear-spirit:header -->\n\n<!-- bestiary:bear-spirit:description -->\n\n<!-- bestiary:bear-spirit:Attributs -->\n<!-- bestiary:bear-spirit:Profil -->\n<!-- bestiary:bear-spirit:Compétences -->\n\n<!-- bestiary:bear-spirit:attacks -->\n\n<!-- bestiary:bear-spirit:Spécial -->\n\n#### <!-- bestiary:spider-spirit:name -->\n\n<!-- bestiary:spider-spirit:header -->\n\n<!-- bestiary:spider-spirit:description -->\n\n<!-- bestiary:spider-spirit:Attributs -->\n<!-- bestiary:spider-spirit:Profil -->\n<!-- bestiary:spider-spirit:Compétences -->\n\n<!-- bestiary:spider-spirit:attacks -->\n\n<!-- bestiary:spider-spirit:Spécial -->\n\n#### <!-- bestiary:hive-spirit:name -->\n\n<!-- bestiary:hive-spirit:header -->\n\n<!-- bestiary:hive-spirit:description -->\n\n<!-- bestiary:hive-spirit:Attributs -->\n<!-- bestiary:hive-spirit:Profil -->\n<!-- bestiary:hive-spirit:Compétences -->\n\n<!-- bestiary:hive-spirit:attacks -->\n\n<!-- bestiary:hive-spirit:Spécial -->\n";
const layout: Record<
  string,
  {
    attributeOrder: string[];
    profileOrder: string[];
    skillOrder: string[];
    capabilityTemplate: string;
    attackRangeText: Record<string, string>;
  }
> = {
  "hive-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "sting-swarm": "#",
    },
  },
  "spider-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "silk-jet": "#",
    },
  },
  "bear-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "paw-strike": "contact",
    },
  },
  "mantis-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "scythe-legs": "contact",
    },
  },
  "owl-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      talons: "contact",
    },
  },
  "wolf-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      bite: "contact",
    },
  },
  "swarm-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      stings: "zone : toutes les cases adjacentes",
    },
  },
  "crow-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "beak-strike": "contact",
    },
  },
  "rat-spirit": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      bite: "contact",
    },
  },
  "dread-herald": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "dread-cry": "#",
    },
  },
  flayer: {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      hooks: "contact",
    },
  },
  "oath-eater": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      jaws: "contact",
    },
  },
  "soot-hound": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      bite: "contact",
    },
  },
  whisperer: {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      whisper: "#",
    },
  },
  "pact-brute": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      fists: "contact",
    },
  },
  "shadow-leech": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      suction: "contact",
    },
  },
  "spite-shade": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "spite-bolt": "#",
    },
  },
  "debt-collector": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      claws: "contact",
    },
  },
  "overpass-titan": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      crush: "contact",
    },
  },
  "slab-walker": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "slab-strike": "contact",
    },
  },
  "rubble-heap": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "rubble-strike": "contact",
    },
  },
  "girder-colossus": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      girder: "contact",
    },
  },
  "rebar-elemental": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "steel-rods": "contact",
    },
  },
  "scrap-filings": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      laceration: "contact",
    },
  },
  "flood-matriarch": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      wave: "#",
    },
  },
  "undertow-elemental": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      surf: "#",
    },
  },
  "gutter-trickle": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      "water-slap": "contact",
    },
  },
  "storm-sovereign": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      lightning: "#",
    },
  },
  "gale-elemental": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "wind-blast": "#",
    },
  },
  "draft-sprite": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      gust: "#",
    },
  },
  "ember-tyrant": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "ash-torrent": "#",
    },
  },
  "furnace-elemental": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "flame-jet": "#",
    },
  },
  "cinder-wisp": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee"],
    capabilityTemplate: "",
    attackRangeText: {
      burn: "contact",
    },
  },
  "unbound-demon": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "sorcery", "influence", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      claws: "contact",
      fireball: "#",
      terror: "# (zone #×#)",
    },
  },
  "hive-queen": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "summoning", "sorcery"],
    capabilityTemplate:
      "invocations <!-- capability:swarm-spirit -->, <!-- capability:mantis-spirit -->",
    attackRangeText: {
      sting: "contact",
      terror: "# (zone #×#)",
    },
  },
  "insect-warrior": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "scythe-legs": "contact",
    },
  },
  "wandering-shade": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["sorcery"],
    capabilityTemplate: "<!-- capability:phantom-noise -->",
    attackRangeText: {
      "chilling-touch": "contact",
      terror: "# (zone #×#)",
    },
  },
  "blood-drinker": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "sorcery", "influence", "stealth", "perception"],
    capabilityTemplate:
      "<!-- capability:terror -->, <!-- capability:invisibility -->",
    attackRangeText: {
      bite: "contact",
      "phantom-pain": "#",
    },
  },
  gargoyle: {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "stealth", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "stone-claws": "contact",
    },
  },
  "sewer-wyrm": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "stealth", "perception"],
    capabilityTemplate: "<!-- capability:grapple -->",
    attackRangeText: {
      bite: "contact",
    },
  },
  "ember-hound": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "sorcery", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "burning-bite": "contact",
      "ember-breath": "zone #×# adjacente",
    },
  },
  ghoul: {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "stealth", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "claws-and-fangs": "contact",
    },
  },
  "guard-dog": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      bite: "contact",
    },
  },
  "crow-murder": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "beak-strikes": "contact",
    },
  },
  "sewer-rats": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "stealth", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      bites: "contact",
    },
  },
  "security-mech": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "metal",
      "firewall",
    ],
    skillOrder: ["ranged", "melee", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "light-machine-gun": "#",
      "hydraulic-clamp": "contact",
    },
  },
  "sentry-turret": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "metal",
      "firewall",
    ],
    skillOrder: ["ranged", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "turret-machine-gun": "#",
    },
  },
  "combat-drone": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "metal",
      "firewall",
    ],
    skillOrder: ["ranged", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "mounted-smg": "#",
    },
  },
  "surveillance-drone": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "metal",
    ],
    skillOrder: ["perception"],
    capabilityTemplate: "<!-- capability:spot-target -->",
    attackRangeText: {},
  },
  "hive-cultist": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "stealth"],
    capabilityTemplate: "",
    attackRangeText: {
      "chitin-claws": "contact",
    },
  },
  assassin: {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "ranged", "stealth", "perception"],
    capabilityTemplate:
      "<!-- capability:silent-takedown -->, <!-- capability:vanish -->, <!-- capability:deep-cut -->",
    attackRangeText: {
      "monofilament-katana": "contact",
      "hand-crossbow": "#",
    },
  },
  "corp-battlemage": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["sorcery", "perception"],
    capabilityTemplate: "<!-- capability:iron-skin -->",
    attackRangeText: {
      "force-bolt": "#",
      "lightning-bolt": "#",
      fireball: "#",
      "chain-lightning": "#",
    },
  },
  "street-shaman": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["summoning", "sorcery", "melee"],
    capabilityTemplate:
      "invocations <!-- capability:rat-spirit -->, <!-- capability:crow-spirit -->, <!-- capability:wolf-spirit --> ; sort <!-- capability:minor-heal -->",
    attackRangeText: {
      "combat-staff": "contact",
      "distant-heal": "#",
    },
  },
  "street-mage": {
    attributeOrder: [
      "muscle",
      "finesse",
      "grit",
      "mind",
      "will",
      "cool",
      "magic",
    ],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["sorcery", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "force-bolt": "#",
      spark: "#",
      dazzle: "#",
    },
  },
  "security-decker": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
    ],
    skillOrder: ["hacking"],
    capabilityTemplate:
      "<!-- capability:induced-short -->, <!-- capability:hardened-shell -->, <!-- capability:trigger-lock -->",
    attackRangeText: {
      "feedback-surge": "liaison #",
      "cascade-burn": "liaison #",
      "light-pistol": "#",
    },
  },
  "street-hacker": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
    ],
    skillOrder: ["hacking", "ranged"],
    capabilityTemplate:
      "<!-- capability:servo-lock -->, <!-- capability:door-jam -->, <!-- capability:node-ping -->",
    attackRangeText: {
      "static-jolt": "liaison #",
      "compact-smg": "#",
    },
  },
  "cyber-bodyguard": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
      "firewall",
    ],
    skillOrder: ["melee", "ranged", "perception"],
    capabilityTemplate:
      "<!-- capability:flurry -->, <!-- capability:danger-sense -->",
    attackRangeText: {
      "shock-gloves": "contact",
      "forearm-gun": "#",
    },
  },
  "tactical-operator": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
    ],
    skillOrder: ["ranged", "melee", "perception", "stealth"],
    capabilityTemplate:
      "<!-- capability:controlled-burst -->, <!-- capability:suppressive-fire -->, <!-- capability:snap-shot -->",
    attackRangeText: {
      "military-rifle": "#",
      "combat-knife": "contact",
    },
  },
  "corp-sniper": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged", "stealth", "perception"],
    capabilityTemplate:
      "<!-- capability:braced-shot -->, <!-- capability:piercing-shot -->, <!-- capability:spot-target -->",
    attackRangeText: {
      "marksman-rifle": "#",
      "light-pistol": "#",
    },
  },
  "riot-trooper": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "perception"],
    capabilityTemplate:
      "<!-- capability:shield-bash -->, <!-- capability:interpose -->, <!-- capability:shielded-advance -->",
    attackRangeText: {
      "stun-baton": "contact",
    },
  },
  "corp-guard": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
    ],
    skillOrder: ["ranged", "melee", "perception"],
    capabilityTemplate: "<!-- capability:controlled-burst -->",
    attackRangeText: {
      "assault-rifle": "#",
      "stun-baton": "contact",
    },
  },
  "patrol-officer": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged", "melee", "perception", "influence"],
    capabilityTemplate: "<!-- capability:point-blank-shot -->",
    attackRangeText: {
      "heavy-pistol": "#",
      "stun-baton": "contact",
    },
  },
  "rent-a-cop": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "ranged", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "stun-baton": "contact",
      "light-pistol": "#",
    },
  },
  enforcer: {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "athletics", "influence"],
    capabilityTemplate: "<!-- capability:shoulder-charge -->",
    attackRangeText: {
      "piston-hammer": "contact",
    },
  },
  "bounty-hunter": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
    ],
    skillOrder: ["ranged", "melee", "perception", "stealth"],
    capabilityTemplate:
      "<!-- capability:pinning-bolt -->, <!-- capability:lash-pull -->, <!-- capability:spot-target -->",
    attackRangeText: {
      "tactical-xbow": "#",
      "shock-whip": "contact",
    },
  },
  "gang-boss": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "ranged", "influence", "perception"],
    capabilityTemplate:
      "<!-- capability:deep-cut -->, <!-- capability:shoulder-charge -->",
    attackRangeText: {
      katana: "contact",
      "heavy-pistol": "#",
    },
  },
  scavenger: {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["ranged", "melee", "hacking", "perception"],
    capabilityTemplate: "",
    attackRangeText: {
      "hand-crossbow": "#",
      "weighted-chain": "contact",
    },
  },
  "street-bruiser": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "athletics"],
    capabilityTemplate:
      "<!-- capability:grapple -->, <!-- capability:low-blow -->",
    attackRangeText: {
      "brass-knuckles": "contact",
    },
  },
  ganger: {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["melee", "ranged", "stealth"],
    capabilityTemplate: "",
    attackRangeText: {
      "scrap-smg": "#",
      "telescopic-baton": "contact",
    },
  },
  "corp-executive": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
      "metal",
    ],
    skillOrder: ["influence", "perception", "ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "light-pistol": "#",
    },
  },
  "street-doc": {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["hacking", "perception", "melee"],
    capabilityTemplate: "",
    attackRangeText: {
      scalpel: "contact",
    },
  },
  fixer: {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["influence", "perception", "ranged"],
    capabilityTemplate: "",
    attackRangeText: {
      "light-pistol": "#",
    },
  },
  civilian: {
    attributeOrder: ["muscle", "finesse", "grit", "mind", "will", "cool"],
    profileOrder: [
      "health",
      "armor",
      "dodge",
      "movement",
      "initiative",
      "fatigue",
    ],
    skillOrder: ["perception"],
    capabilityTemplate: "",
    attackRangeText: {},
  },
};

const profileLabels: Record<string, string> = {
  health: "PV",
  armor: "Armure",
  dodge: "Esquive",
  movement: "Déplacement",
  initiative: "Initiative",
  fatigue: "Fatigue",
  metal: "Métal",
  firewall: "Pare-feu",
};
function attributeLine(
  d: BestiaryDefinition,
  order: readonly string[],
): string {
  return order
    .map(
      (id) =>
        `${attributes[id as keyof typeof attributes]} ${d.attributes[id as keyof typeof d.attributes] ?? "—"}`,
    )
    .join(" · ");
}
function profileLine(d: BestiaryDefinition, order: readonly string[]): string {
  return order
    .map((id) => {
      const value = d.profile[id as keyof typeof d.profile];
      const printed =
        id === "initiative" && typeof value === "number" && value >= 0
          ? `+${value}`
          : String(value).replace("-", "−");
      return `${profileLabels[id]} ${printed}${id === "movement" && d.profile.movementMode === "flight" ? " (vol)" : ""}`;
    })
    .join(" · ");
}
function skillsLine(d: BestiaryDefinition, order: readonly string[]): string {
  return order
    .map((id) => {
      const skill = d.skills.find((s) => s.skillId === id);
      if (!skill) throw new Error(`Compétence absente : ${d.id}/${id}`);
      const specs = d.specializations.filter(
        (s) =>
          specializations[s.specializationId as keyof typeof specializations]
            .skillId === id,
      );
      return `${skills[id as keyof typeof skills].name} ${skill.rank}${specs.length ? ` (${specs.map((s) => `${specializations[s.specializationId as keyof typeof specializations].name} ${s.rank}`).join(", ")})` : ""}`;
    })
    .join(" · ");
}
function attackRows(d: BestiaryDefinition): string[][] {
  return d.attacks.map((a) => {
    if (a.pool.type !== "fixed")
      throw new Error(`Réserve calculée dans le bestiaire : ${d.id}/${a.id}`);
    const context = d.attackContexts.find((c) => c.id === a.id);
    const dice = `${a.dice.type === "none" ? "" : ` + ${a.dice.count}`}`;
    const suffix =
      a.dice.type === "power"
        ? ` dé${a.dice.count > 1 ? "s" : ""} de pouvoir`
        : "";
    const pool = `${a.pool.dice}${dice}${suffix}${context?.remotePool === undefined ? "" : ` (${context.remotePool}${dice} à distance)`}`;
    let range =
      a.range.type === "contact"
        ? "contact"
        : a.range.type === "hacking-link"
          ? `liaison ${context?.linkDistance}`
          : a.range.type === "cells" && a.range.distance.type === "fixed"
            ? String(a.range.distance.value)
            : "À définir";
    if (a.targeting.type === "area") {
      if (a.targeting.shape.type === "adjacent")
        range = "zone : toutes les cases adjacentes";
      if (a.targeting.shape.type === "square") {
        const shape = `${a.targeting.shape.width}×${a.targeting.shape.height}`;
        if (a.targeting.origin === "adjacent-cell")
          range = `zone ${shape} adjacente`;
        else if (layout[d.id]?.attackRangeText[a.id]?.includes("(zone"))
          range += ` (zone ${shape})`;
      }
    }
    return [a.name, pool, range, a.rulesText];
  });
}
/**
 * `sheets: "embed"` remplace chaque fiche par un emplacement
 * `<article class="npc">` que l’application remplit depuis le fichier Codec.
 */
export function renderBestiaryChapter(
  catalog: BestiaryCatalog = bestiaryCatalog,
  { sheets = "markdown" }: { sheets?: "markdown" | "embed" } = {},
): string {
  let result = template;
  for (const [id, l] of Object.entries(layout)) {
    const d = catalog.definitions[id];
    if (!d) throw new Error(`Fiche manquante : ${id}`);
    if (sheets === "embed")
      result = result.replace(
        new RegExp(
          `^(#+) <!-- bestiary:${id}:name -->[\\s\\S]*<!-- bestiary:${id}:[^>]+ -->$`,
          "m",
        ),
        (_match, level: string) =>
          `<article class="npc" id="${id}" data-level="${level.length}"></article>`,
      );
    const typeLabel = `${typeLabels[d.creatureType]}${d.variant ? (variantLabels[d.variant] ?? "") : ""}`;
    const values: Record<string, string> = {
      name: d.name,
      description: d.description,
      header: `\`${id}\` · ${typeLabel}${d.metatype ? ` · ${d.metatype}` : ""} · Tier ${d.tier}`,
      Attributs: `- **Attributs** : ${attributeLine(d, l.attributeOrder)}`,
      Profil: `- **Profil** : ${profileLine(d, l.profileOrder)}`,
      Compétences: `- **Compétences** : ${skillsLine(d, l.skillOrder)}`,
      Équipement: `- **Équipement** : ${d.equipment.map((e) => `\`${e.reference.definitionId}\`${e.count === 1 ? "" : ` × ${e.count}`}${e.annotation ? ` ${e.annotation}` : ""}`).join(", ")}`,
      Capacités: `- **Capacités** : ${l.capabilityTemplate.replace(
        /<!-- capability:([a-z0-9-]+) -->/g,
        (_match, cid: string) => {
          const c = d.capabilities.find(
            (c) => c.reference.definitionId === cid,
          );
          if (!c) throw new Error(`Capacité manquante : ${id}/${cid}`);
          const machineCost = d.creatureType === "machine" && c.fatigue === 0;
          return `\`${cid}\` (${machineCost ? "sans fatigue" : c.fatigue}${c.pool === undefined ? "" : `, ${c.pool} dés`})`;
        },
      )}`,
      Spécial: `- **Spécial** : ${d.rulesText}`,
      attacks: markdownTable(
        ["Attaque", "Dés", "Portée", "Effets"],
        attackRows(d),
      ).trimEnd(),
    };
    for (const [field, value] of Object.entries(values))
      result = result.replace(`<!-- bestiary:${id}:${field} -->`, value);
    // The index is generated from the same definitions as the cards.
    result = result.replace(
      new RegExp(`^\\| \\[.*?\\]\\(#${id}\\)\\s*\\|[^\\n]*$`, "m"),
      `| [${d.name}](#${id}) | ${typeLabels[d.creatureType]} | ${d.tier} |`,
    );
  }
  if (result.includes("<!-- bestiary:") || result.includes("<!-- capability:"))
    throw new Error("Marqueur éditorial non rendu");
  return result;
}
