# Catalogues des données du jeu

La source de vérité des familles migrées est constituée d’objets JavaScript écrits en TypeScript. Le client et le futur moteur pourront ouvrir les données entièrement en mémoire, les modifier, puis sérialiser une copie complète avec `@gin-quin/codec`. Aucun catalogue entier n’est transformé en document Pulsify : seules les futures instances vivantes seront collaboratives.

| Famille                                                    | Source                         | Définitions |
| ---------------------------------------------------------- | ------------------------------ | ----------: |
| Registres et constantes communs                            | [core.ts](core.ts)             |          90 |
| Équipements, dont les deux gadgets du hacking              | [equipment.ts](equipment.ts)   |         103 |
| Sorts et invocations                                       | [spells.ts](spells.ts)         |          63 |
| Techniques, dont les techniques magiques                   | [techniques.ts](techniques.ts) |          87 |
| Personnes, créatures, machines et invocations du bestiaire | [bestiary.ts](bestiary.ts)     |          73 |
| Implants et modules de hacking                             | [cyberware.ts](cyberware.ts)   |          33 |
| Scripts, réseau, Spectres, Traps et protocoles             | [hacking.ts](hacking.ts)       |          49 |
| Métatypes                                                  | [metatypes.ts](metatypes.ts)   |           5 |
| Véhicules et armes montées                                 | [vehicles.ts](vehicles.ts)     |          15 |

Les 21 techniques magiques (sorcellerie, invocation, adeptes) appartiennent au catalogue des techniques et sont présentées dans le chapitre Magie, avec les sorts. Les 33 cartes d’invocation référencent les fiches du bestiaire ; les gadgets restent dans equipment et les modules dans cyberware. Les noms et valeurs des exemples pédagogiques du hacking ne deviennent pas des règles par défaut.

## Modules communs

Voir [le contrat complet](../../packages/game/src/shared/README.md) et les schémas de famille dans [packages/game/src/catalogs/](../../packages/game/src/catalogs/).

- IDs explicites stables pour modèles, capacités, attaques, effets, limites et états déclarés ; aucun index de tableau ne sert d’identité.
- Révision par définition, révision du contenu par catalogue et version du schéma distinctes.
- Références externes `{catalogType, definitionId, revision}` validées lorsque les familles sont assemblées.
- Coûts, tests, valeurs/formules, ciblage, durée, effets, profils d’attaque et profils de personnages partagés. Une attaque du bestiaire conserve ses valeurs précalculées ; une arme peut utiliser une réserve calculée.
- Enveloppe commune identifiant la famille avant la charge utile dont `schemaVersion` est le discriminant. Les identifiants de registres sont stockés comme chaînes, sans dépendance à l’ordre d’une liste.
- Validation stricte avant écriture : entiers, bornes, propriétés inconnues, références et IDs répétés. Le codec n’est pas utilisé comme validateur métier.

Les états nécessaires à une instance sont seulement déclarés : charge, position d’une balise, liaison entre deux anneaux, compteur d’usage. Aucune valeur live de campagne n’est enregistrée dans le catalogue. `definitionInstanceReferenceSchema` distingue explicitement l’ID d’instance de l’ID/révision du modèle.

## Éditorial et règles incomplètes

Les fichiers `*-editorial.ts` contiennent la mise en page et les paragraphes du livre. Pour les véhicules, seuls les 12 véhicules et les 3 armes montées sont des définitions : la conduite, les avaries, les poursuites et l’effet des particularités restent du texte éditorial. Les tableaux et fiches sont rendus depuis les définitions ; les textes et exemples pédagogiques sont préservés. Ni chapitres Markdown ni mise en page ne sont placés dans les binaires du moteur. Les définitions gardent leur texte de carte et leurs références d’illustrations, sans incorporer les fichiers images.

Les huit chapitres migrés sont générés lors du build et rendus directement depuis les objets par l’application. Ne pas modifier leurs projections Markdown. Les chapitres généraux restent rédigés en Markdown ; les registres et constantes du core sont issus de ces règles.

Les valeurs manquantes ne sont pas inventées : elles sont conservées dans `unresolved`, une durée/activation `unspecified` ou une opération `adjudicate`. Cette dernière conserve des paramètres typés lorsque la règle n’est pas encore normalisée pour le moteur. Notamment : ceintures, certaines activations d’équipement, déplacement de certaines zones, ancrages de durées et arrondis non spécifiés. Le moteur devra encore exécuter les primitives ; la migration n’implémente pas le combat.

## Génération locale

```sh
bun run catalog:build
```

Chaque famille produit sous `output/catalogs/<family>/` :

- `v<version>-revision-<révision>.codec` : fichier complet, sans compression ;
- `manifest.json` : famille, version, nombre de définitions, taille et empreinte SHA-256.

`output/catalogs/manifest.json` récapitule les neuf fichiers et les références vérifiées. Ce répertoire est ignoré par Git. Le build de l’application exécute la génération et actualise les projections Markdown. Les commandes `catalog:build:spells`, `catalog:build:techniques`, etc., permettent aussi une génération isolée.

Le bestiaire et le cyberware utilisent le schéma V2 depuis l’introduction du Métal. Pour migrer les fichiers locaux du catalogue de base, `bun run catalog:build` les régénère depuis les sources TypeScript et actualise les manifestes.

Les tests couvrent sauvegarde/relecture complète, octets stables, copie indépendante, toutes les lignes initiales des familles, références, coûts et plusieurs mécaniques complexes. Les fixtures Markdown sont des témoins historiques de migration, jamais une source chargée par le moteur.

## Ancien fichier local d’équipements

Le premier prototype local utilisait un format sans enveloppe commune. [equipment-v1.ts](../../packages/game/src/catalogs/equipment-v1.ts), [equipment-legacy.ts](../../packages/game/src/catalogs/equipment-legacy.ts) et son fichier témoin sont conservés pour relire et vérifier les valeurs historiques. Le format courant est celui de [equipment.ts](../../packages/game/src/catalogs/equipment.ts), avec la même enveloppe que les autres familles. La source actuelle d’équipement est à la révision de contenu 2. Aucun ancien fichier publié n’est concerné : rien n’a été envoyé sur R2.

Ne pas modifier un schéma publié. Toute évolution incompatible devra ajouter une version et une migration explicite. Les règles détaillées de composition des scénarios, l’instanciation de campagne et les migrations de copies utilisateur ne sont pas développées ici.

## Publication

Tous les manifestes restent `not-published`. L’utilisateur donnera son feu vert pour R2. Aucun bucket, accès ou objet distant n’est créé par les builds.

Le script historique `catalog:publish` prépare uniquement l’équipement en local ; son drapeau `--remote` ne doit pas être utilisé sans autorisation explicite. Le compte identifié est Pulsify, et les ressources du jeu doivent rester dédiées et préfixées `red-in-the-shadows-`. La publication des autres familles n’est pas encore mise en place.
