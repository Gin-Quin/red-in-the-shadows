# Modèle de données et permissions

Ce document décrit les responsabilités de stockage. Les tables Better Auth, les catalogues Codec et les tables `scenario` et `asset` (médias des scénarios) sont présents ; les campagnes, leurs permissions et l’état live de jeu restent à développer.

## Objets

| Objet             | Contenu envisagé                                                                          | Stockage prévu                                                        |
| ----------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Compte et session | Identifiant stable, pseudo unique, sessions                                               | D1 / Better Auth                                                      |
| Campagne          | Identité, propriétaire MJ, métadonnées                                                    | D1 pour l’autorité, documents Pulsify pour le jeu                     |
| Scénario          | Propriétaire, titre, bannière (média image), scènes ordonnées (type, titre, notes du MJ)  | D1 : objet JS sérialisé en Codec, lisible par son seul propriétaire   |
| Asset             | Identifiant, nom, type, taille ; rattaché à un scénario (campagne : à venir)              | Catalogue D1 `asset` ; fichier dans R2 ; références dans les scènes   |
| Affiliation       | Identifiant utilisateur, campagne, rôle                                                   | D1, vérification backend                                              |
| Présence          | Joueurs connectés, sélection, pointeur éventuel                                           | Présence Pulsify, éphémère                                            |
| Table             | Scène active, état de la séance                                                           | Pulsify, écrit par le MJ/backend                                      |
| Scène tactique    | Carte, tiles, tokens, état public                                                         | Pulsify, découpage selon permissions                                  |
| Scène cinématique | Plans (image + caméra, vidéo), musique : dans le scénario ; plan montré, lecture partagée | Préparation : D1 + R2 ; en partie : Pulsify                           |
| Personnage        | Propriétaire, identité, valeurs de règles à définir                                       | Pulsify, parties publiques/privées séparées                           |
| Notes MJ          | Préparation, informations non révélées                                                    | Document MJ distinct                                                  |
| Catalogue         | Identifiants et définitions instanciables ; distinct de leurs instances de jeu            | Neuf catalogues TS + Codec, fichiers R2 prévus ; mise en page séparée |

## Autorisations visées

| Action                                       | Joueur                                          | MJ de la campagne             |
| -------------------------------------------- | ----------------------------------------------- | ----------------------------- |
| Consulter la scène révélée                   | Oui                                             | Oui                           |
| Changer la scène active                      | Non                                             | Oui                           |
| Lire les notes secrètes                      | Non                                             | Oui                           |
| Consulter sa fiche complète                  | Oui                                             | Oui                           |
| Consulter la fiche privée d’un autre joueur  | Non par défaut                                  | Oui                           |
| Déplacer son token                           | Selon la scène et les règles                    | Oui                           |
| Modifier une valeur gouvernée par les règles | Via une action autorisée                        | Oui, avec correction possible |
| Modifier les rôles et les accès              | Non                                             | Oui via le backend            |
| Agir dans une autre campagne                 | Selon ses affiliations                          | Selon ses affiliations        |
| Créer, importer ou modifier un asset         | Selon les droits sur la campagne ou le scénario | Oui dans le contexte autorisé |
| Lire un média non révélé                     | Non                                             | Oui dans le contexte autorisé |

Les droits sur les fichiers R2 devront être contrôlés côté backend, indépendamment des grants Pulsify. Voir [les assets par campagne et scénario](assets.md). Le catalogue d’assets est distinct des [catalogues de données du jeu](../content/catalogs/README.md), désormais définis dans des objets TypeScript avec des schémas Codec communs et testés localement. Chaque modèle porte un ID stable et une révision ; capacités, attaques, effets et états déclarés ont leurs propres IDs locaux. Un catalogue de campagne restera un fichier indépendant, modifiable et sauvegardable ; seules ses instances vivantes seront collaboratives dans Pulsify. Ni ces parcours ni la publication R2 ne sont implémentés par cette migration.

## Organisation Pulsify envisagée

Prévoir une root par campagne, avec des préfixes distincts pour l’état public, les données du MJ et les documents personnels. Le nommage exact et les règles d’ownership doivent être vérifiés avec le projet Pulsify avant de créer les premières campagnes. Un identifiant difficile à deviner ne remplace pas un grant.

Ne jamais accorder `editor` sur toute la root aux joueurs pour ensuite essayer de protéger certains champs en JavaScript. Les changements qui touchent plusieurs documents doivent prévoir leurs états intermédiaires et leur reprise : ne pas supposer une transaction atomique globale entre D1 et le CRDT.

## Règles automatiques

Les actions importantes devront porter un identifiant unique pour éviter une application double après un retry. Le résultat d’un jet, les ressources consommées et la correction du MJ seront des faits partagés, pas des valeurs recalculées indépendamment sur chaque écran.

Les tirages aléatoires, les coûts et les formules ne seront implémentés qu’après validation du système dans le livre des règles (`content/rulebook/`).
