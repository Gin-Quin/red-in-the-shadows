# Contrat commun des catalogues

Les objets en mémoire sont la source de vérité ; Codec est uniquement le format de stockage. Aucun accès R2 dans ces modules. Aucun parcours de scénario/campagne ni objet Pulsify n’est créé ici.

## Organisation et identifiants

- Chaque famille possède son fichier : `equipment`, `spells`, `techniques`, `bestiary`, `cyberware`, `hacking`, `metatypes`, `vehicles`, `core`.
- Importer les schémas/helpers depuis `packages/game/src/shared/index.ts` ou `@red/game/shared`.
- Créer le codec avec `createCatalogCodec("spells", spellDefinitionSchema)`. Le schéma de définition utilise `...definitionFields` (métadonnées communes) et ses champs propres.
- Un catalogue contient `{ catalogType, schemaVersion: 1, catalogId: "base-spells", contentRevision: 1, definitions: { [id]: definition } }`.
- Chaque définition contient `id` (égal à la clé), `revision` positive, `name`, `source: {chapter,section}`, `rulesText`, `references`, `requirements`, `abilities`, `state`, `unresolved`, et éventuellement `tier`/`illustration`. Utiliser `definition(id,name,source,options)` pour les valeurs métadonnées par défaut. Ne pas inventer de tier absent.
- Conserver les identifiants existants du livre. Ne pas dériver un ID d’un libellé traduit ou de la position d’un élément. Les capacités, profils d’attaque, effets, limites et états déclarés ont aussi des IDs explicites stables. Un ID local comme `ordinary-attack`, `lightning-bleeding`, `kinetic-charges` est relatif à sa définition, jamais un index.
- Une référence externe est `{catalogType,definitionId,revision}`. Les ID d’invocation peuvent être identiques dans `spells` et `bestiary` : ce sont des références de familles différentes. La révision initiale des définitions migrées est 1. `reviseDefinition` conserve l’ID et incrémente sa révision.
- Les registres `attributes`, `skills`, `specializations`, `statuses`, `stats`, `keywords` sont complets d’après les règles. Les valeurs sont encodées comme chaînes d’ID : pas d’énumération binaire par index. `idFromLabel` aide uniquement à convertir les anciens libellés, pas à inventer des IDs. Les IDs sont en anglais, minuscules, avec tirets. Les états incluent `disarmed` et `disconnected`.

## Primitives mécaniques

- Les montants utilisent `numericValueSchema` : `fixed(n)`, référence à une valeur du contexte, ou formule affine avec sources explicites, coefficients, diviseur et arrondi. Pas d’expression JavaScript à évaluer.
- `requirementSchema` distingue attribut, compétence, spécialisation, mot-clé et condition. Aucun prérequis connu ne doit rester uniquement dans un texte.
- `testSchema` indique ID, sujet, attributs et combinaison (`sum`, `maximum`, `unresolved`), compétence/spécialisation éventuelle, bonus, difficulté et seuil éventuel. Une difficulté dépendant des réussites de l’attaque est une valeur de contexte, pas un nombre inventé.
- `rangeSchema` distingue soi, contact, distance en cases, liaison de hacking et information manquante. Les géométries sont partagées dans `areaSchema`.
- `targetingSchema` sépare soi, source/cible de l’événement, sélection, zone et instance liée. `relation` utilise `any`, `ally`, `enemy` ; les restrictions plus précises sont des conditions. Une zone indique explicitement si elle inclut la source. Une sélection précise sa portée et la ligne de vue lorsque le texte le permet.
- Les rôles `subject`/`origin` sont explicites : `self` (instance qui possède la capacité), `source`, `target`, `event-source`, `event-target`, `caster`, `summoner`, `owner` selon le contexte. Un déplacement forcé précise la direction (`away-from-source`, `toward-source`, etc.).
- `durationSchema` distingue immédiat, cette attaque, durée par défaut de l’état, tours ancrés sur un participant et un moment de fin, événement de fin, scène/combat/permanent. Ne pas interpréter une zone persistante comme un simple état si le texte ne tranche pas : conserver une note `unresolved`.
- `conditionSchema` contient des faits nommés, comparaisons ou présence d’un état. Les IDs de faits/événements sont explicites et réutilisables (`attack-hit`, `damaging-melee-hit`, `breathe`, `turn-start`, etc.). Les conditions d’activation restent dans `ability.activationConditions`. Les conditions de modification des attaques futures restent sur l’effet, PAS sur l’activation.

## Capacités et effets

`ability(id, options)` crée une capacité avec ID stable. Par défaut, activation et cible sont non précisées : renseigner les champs connus. L’activation (`action`, `reaction`, `passive`, `triggered`, `timing`, `free`) ne porte aucun coût : tous les coûts vont dans `costs`.

- Coûts : points d’action, réaction, fatigue avec politique de dépassement (`forbidden`, `health`, `unspecified`), éclairs, compteur nommé. Aucune valeur manquante n’est remplacée arbitrairement par zéro.
- Un déclenchement indique si le choix est `automatic`, `optional` ou `unspecified`. Le texte « Déclenchée » ne doit pas être confondu avec tout effet automatiquement déclenché.
- Une limite a un ID, un nombre d’usages et son événement de réinitialisation (`combat-end`, `turn-start`, `scene-end`). Les compteurs, positions et appairages nécessaires sont déclarés dans `definition.state`, pas stockés comme état live dans le catalogue.
- Chaque effet a un ID stable, sa cible, sa durée, ses conditions, une opération, éventuellement un déclencheur et des opérations d’expiration. `effect(id, operation, options)` donne par défaut une cible soi et une durée immédiate : les adapter explicitement.
- Une capacité qui pose un bonus pendant trois tours est une action immédiate avec un effet de modificateur durant trois tours et filtrant les attaques concernées. Ce filtre n’interdit pas de boire l’objet hors d’une attaque.
- Fatigue subie : opération `inflict-fatigue` et politique de débordement ; fatigue payée : coût `fatigue`. Ne pas les confondre.
- Les opérations communes couvrent dégâts, soins, états, modificateurs, déplacement, téléportation, mots-clés, règles nommées, vision, compteurs, positions, liaisons, invocations et actions accordées. Une règle narrative ou non résolue peut utiliser `adjudicate` avec un `handlerId` stable, le texte exact et ses références. Ce marqueur annonce honnêtement l’arbitrage ; ne pas y cacher une mécanique simple explicitement définie.
- `attackProfileSchema` est commun aux armes, armes intégrées, créatures et sorts. Il porte un ID, une réserve calculée ou fixe, portée/ciblage, dés d’effets/de pouvoir, résolution des dégâts, Perforant, précision, mots-clés, coûts et capacités payées en éclairs. Une attaque sans nombre de dégâts explicite ne reçoit pas une valeur inventée.

## Éditorial et génération

Le catalogue binaire ne contient pas la mise en page des chapitres. Utiliser `EditorialDocument` et `renderEditorial` dans un module source séparé, ou un renderer propre à la famille. `markdownTable` produit les tableaux depuis les valeurs des définitions. Ne pas relire/parcourir le Markdown au runtime : la conversion initiale peut le lire, mais la source finale doit être constituée de valeurs explicites en TypeScript.

Chaque catégorie fournit :

1. `packages/game/src/catalogs/<family>.ts` : schéma, codec, types inférés ;
2. `content/catalogs/<family>.ts` : catalogue et définitions explicites ;
3. `content/catalogs/<family>-editorial.ts` : rendu du chapitre, sans donnée de jeu autonome divergente ;
4. `scripts/build-<family>-catalog.ts` : fonction exportée `build<Family>Catalog()` appelant `writeCatalogArtifact(catalog, codec)` et exécution sous `if (import.meta.main)` ;
5. tests ciblés : couverture des IDs, restitution complète, copies indépendantes, champs propres aux cas complexes et absence de valeurs inventées.

Le helper local est `scripts/catalog-artifact.ts`. Il écrit le `.codec` et le manifeste sous `output/catalogs/<family>/` (ignoré par Git), avec vérification du round-trip, octets stables et SHA-256. Aucune publication distante.

## Garde-fous

`validateSchema` vérifie la forme complète et rejette propriétés inconnues, valeurs négatives dans `uint`, décimales dans un entier, NaN et dépassements. `createCatalogCodec` ajoute une enveloppe identifiant la famille avant de décoder la charge utile, une union `schemaVersion`, les vérifications d’IDs, de révisions et des références aux registres communs. Les références entre catalogues seront vérifiées à l’assemblage global, lorsque toutes les familles existent.

`validateCatalogSet` vérifie maintenant les références de famille, définition et révision sur l’assemblage des neuf catalogues. Les états locaux référencés (compteurs, balises et appairages) doivent être déclarés. `characters.ts` fournit les blocs d’attributs, rangs et profils partagés entre les templates du bestiaire et les futures fiches de joueur, sans instancier de personnage ni de document Pulsify.

Ne pas modifier un schéma publié. Le fichier local d’équipement antérieur à l’enveloppe commune reste lisible par le module `equipment-legacy.ts`, uniquement historique ; les nouvelles données utilisent l’enveloppe commune et sa charge utile V1. Aucune première publication R2 n’est encore autorisée.
