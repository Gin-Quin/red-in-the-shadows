# Architecture

## Flux général

```text
Navigateur Voby/TSX
  │
  ├─ HTTP même origine ─► Serveur full stack Bun
  │                         └─ /api/auth/* et /api/pulsify-token
  │                                      │
  │                                      ▼
  │                              Worker Better Auth ─► D1
  │                                      │
  │                                      └─ Jeton d’identité Pulsify
  │
  └─ WebSocket authentifié ─► Projet Pulsify Cloud ─► Documents CRDT
```

Pour les futurs assets de campagne et de scénario : le backend vérifiera les droits, conservera le catalogue dans D1 et donnera accès aux fichiers dans R2. Les documents Pulsify référenceront les assets par identifiant et version. Voir [le stockage des assets](assets.md).

## Découpage

| Élément          | Responsabilité                                          | État du socle                                                |
| ---------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `apps/web`       | Interface Voby, livre des règles, API de façade         | Livre, fiche vierge, connexion, accueil, scénarios           |
| `apps/auth`      | Comptes, sessions D1, jetons Pulsify, API des scénarios | Configuré pour développement local                           |
| `packages/game`  | Types métier ; futur moteur de règles pur               | Types structurels initiaux                                   |
| `packages/sync`  | Connecteur Cloud et scope par compte                    | Fabrique prête, pas de document de jeu connecté              |
| `content`        | Livre des règles, source de vérité du système           | 14 chapitres, valeurs à valider par le créateur              |
| `docs/templates` | Modèles de conception des campagnes et scénarios        | Documentation uniquement                                     |
| R2               | Fichiers des assets propres aux campagnes et scénarios  | Médias des scénarios, binding `ASSETS`, catalogue D1 `asset` |

Le backend collaboratif est Pulsify Cloud. D1 sert aux comptes, sessions et, à terme, aux affiliations de campagne et au catalogue d’assets faisant autorité. Les campagnes et scénarios seront éditables depuis l’application ; leurs contenus collaboratifs, états de scène et personnages seront des documents Pulsify. Les fichiers des assets seront stockés dans R2. Les tables d’affiliation et de catalogue n’existent pas encore.

## Bun et D1

`Bun.serve` importe le HTML et bundle le TSX sans Vite. Le build utilise `Bun.build`. Les routes backend d’authentification sont transmises au Worker afin de conserver une origine unique pour le navigateur et les cookies.

D1 est accessible dans le Worker via `env.AUTH_DB`, transmis directement à Better Auth. Bun ne reçoit pas de faux binding D1 et n’utilise pas l’API REST Cloudflare pour chaque requête SQL. Le Worker s’exécute sous `workerd` localement, puis sur Cloudflare en production ; Bun pilote l’outillage.

Les CLI `cf` et Wrangler ne supportent pas complètement le runtime Bun. La génération des types du runtime Cloudflare échoue avec Wrangler forcé sous Bun. Les commandes du projet passent donc par `bun x --no-install wrangler`, qui lance la version verrouillée du CLI avec son runtime Node requis. Cette exception concerne uniquement l’outillage Cloudflare ; le code applicatif, les scripts TS, le typechecker, le formateur et le bundler utilisent Bun. Aucun déploiement n’est réalisé par les commandes de démarrage ou de build.

## Interface et livre des règles

| Route                                  | Accès  | Contenu                                                          |
| -------------------------------------- | ------ | ---------------------------------------------------------------- |
| `/`                                    | Tous   | Sans session : connexion et inscription. Avec session : accueil  |
| `/regles/:slug`                        | Public | Un chapitre du livre des règles, en modale sur la page affichée  |
| `/fiche`                               | Public | Fiche de personnage vierge, en modale sur la page affichée       |
| `/scenarios/:id`                       | Compte | Édition d’un scénario du compte                                  |
| `/api/scenarios[/:id]`                 | Compte | Liste, création ; lecture, écriture (Codec) et suppression       |
| `/api/scenarios/:id/assets[/:assetId]` | Compte | Envoi et lecture des médias du scénario (R2)                     |
| `/api/scenarios/:id/render`            | Compte | Rendu d’un schéma de carte de combat (OpenAI), rangé en média    |
| `/api/rulebook`                        | Public | Tous les chapitres, en HTML, dans un seul JSON compressé         |
| `/regles/images`                       | Public | Illustrations de `content/rulebook/images/`                      |
| `/api/catalogs/:type`                  | Public | Codec du bestiaire, équipement, sorts ou techniques (navigateur) |

Le livre combine les chapitres généraux Markdown et les catalogues TypeScript de `content/catalogs/`. Équipements, sorts/invocations, techniques, bestiaire, cyberware, hacking, métatypes et véhicules sont rendus depuis les objets. Leurs huit fichiers Markdown sont des vues générées, pas des sources de données. Le catalogue `core` rassemble les registres et constantes partagés. Voir [les catalogues](../content/catalogs/README.md).

`apps/web/src/rulebook.ts` transforme le livre côté serveur : tableaux `Identifiant` en cartes, identifiants en liens, ancres des titres. Le navigateur reçoit du HTML prêt à afficher, avec l’index des cartes. Les fiches du bestiaire y sont de simples emplacements : le navigateur décode le fichier Codec du bestiaire et les remplit avec le composant `NpcSheet`, sans Markdown intermédiaire. En production, ce fichier est celui de `output/catalogs/`, copié dans `dist/catalogs` ; en développement, la source est réencodée à chaque requête. Le build vérifie et sérialise les huit catalogues locaux, vérifie les références croisées, bundle les objets dans le serveur et copie le livre et les images dans `dist/rulebook`. Aucun accès R2 n’est nécessaire au développement ou au build ; la publication attend le feu vert explicite de l’utilisateur.

`packages/game/src/shared/` définit identité/révision, références, attributs/compétences/états, valeurs et formules, coûts/tests, ciblage, durées, capacités/effets, profils d’attaque et profils de personnages. Les schémas de catégorie réutilisent ces modules. L’enveloppe binaire commune vérifie la famille avant le décodage du contenu versionné. Une validation stricte précède l’encodage : aucun entier tronqué ni champ inconnu supprimé silencieusement. La mise en page du livre reste hors des fichiers binaires. Le moteur de combat ([combat.ts](../packages/game/src/combat.ts)) lit ces définitions ; les campagnes restent à développer.

Le livre et la fiche vierge ne contiennent aucune donnée de partie : ils restent publics. Tout le reste exige une session. L’en-tête connecté propose deux onglets : « Mes campagnes » (`/`), vide tant que les campagnes n’existent pas, et « Mes scénarios » (`/scenarios`).

Un scénario est une collection ordonnée de scènes que le MJ lancera à volonté ; les joueurs ne verront que la scène lancée. Une scène est libre (narration et tests), de combat (carte tactique 3D en cases), cinématique ou de carte (grande image d’un lieu et ses points d’intérêt). Le scénario est un objet JS simple, sérialisé avec Codec par `packages/game/src/scenario.ts` : union `schemaVersion`, puis scènes taguées par `kind`. « Nouveau scénario » le crée côté Worker, puis ouvre `/scenarios/:id`. L’éditeur ([features/scenarios](../apps/web/src/features/scenarios/ScenarioEditor.tsx)) enregistre automatiquement le scénario entier peu après chaque modification ; en cas d’échec, il propose de réessayer et avertit avant de quitter la page. Le Worker (`apps/auth/src/scenarios.ts`) décode et valide le Codec avant d’écrire le BLOB dans D1, avec `title` copié pour la liste, et filtre chaque requête sur le propriétaire : un autre compte reçoit 404. Le dernier enregistrement gagne si deux onglets éditent le même scénario. La version 4 du schéma regroupe les informations générales de chaque scène : couverture paysage facultative, titre, notes du MJ et musique de fond facultative. La version 5 remplace cette musique par une **playlist** ordonnée de pistes, sans doublon, jouées à la suite et en boucle ; l’ancienne musique devient la première piste au chargement. La liste des scènes affiche la couverture en miniature. Les versions 1 à 4 sont migrées à la lecture, en conservant la bannière du scénario, les plans et la musique existants. Une cinématique contient ensuite une liste ordonnée de **plans**. Un plan est une image, avec un mouvement de caméra facultatif (cadrage de début et de fin : zoom de 100 à 400 %, position horizontale et verticale de 0 à 100 %, durée), ou une vidéo, marquée sonore ou non. Le MJ montre un plan en cliquant dessus ; la playlist boucle pendant toute la scène, se coupe pendant une vidéo sonore et reprend à sa fin ou au plan suivant. Le bouton « Prévisualiser » de chaque scène ([ScenePreview](../apps/web/src/features/scenarios/ScenePreview.tsx)) la lance en plein écran, avec un interrupteur de point de vue : MJ (scène, titre, notes, musique, plans) ou joueurs (seulement ce qui leur est montré : plan en cours, sinon couverture ou titre). Cet aperçu reste local : la diffusion aux joueurs attend la table de jeu. Les champs média ouvrent la médiathèque latérale sur les fichiers compatibles. Le bouton « Importer » y ajoute des fichiers locaux. La bannière et la couverture disposent aussi d’une commande pour retirer leur image. Toutes les tuiles acceptent un fichier ou un média du scénario glissé dessus. La version 6 ajoute à une scène de combat ses **niveaux** ([CombatEditor](../apps/web/src/features/scenarios/CombatEditor.tsx)) : nom, lieu et ambiance, grille de 1 à 40 colonnes et lignes, éléments (nom libre du MJ, 12 au plus, une couleur chacun) et cases rangées ligne par ligne (hauteur de 0 à 2 cases de 2 m, praticable ou non, élément ou sol nu). Le MJ peint les cases au pinceau ; un personnage ne se trouve que sur un niveau et ne voit que lui, le MJ les voit tous. [combat-map.ts](../apps/web/src/features/scenarios/combat-map.ts) dessine le **schéma** : vue de trois quarts orthogonale reprise de l’essai `output/cartes/essai-grille`, chaque case est un bloc à la couleur de son élément, face avant visible quand la case de devant est plus basse. Ses dimensions (bord long de 1 536 px, multiples de 16, rapport 1:3 à 3:1) ne dépendent que du nombre de cases ; la même géométrie place la grille par-dessus le rendu. « Lancer le rendu » envoie le schéma PNG et ses consignes (légende des couleurs, zones en pixels) au Worker, qui vérifie le propriétaire puis demande à l’API d’images d’OpenAI (`gpt-image-2.6-sunburst`, qualité haute, WebP) de repeindre le schéma à la même taille ; l’image rejoint les médias du scénario et devient le rendu du niveau. Une à deux minutes ; le serveur Bun relaie la requête sans délai d’inactivité. Redimensionner un niveau retire son rendu. La version 7 ajoute à chaque niveau ses **jetons** de placement initial, un par case praticable : départs des joueurs (numérotés, dans l’ordre des niveaux) et créatures du bestiaire (ID et révision) ; une scène de combat v6 se charge avec des niveaux sans jeton. Le contenu des scènes de carte et les scènes à code personnalisé restent à concevoir.

La version 8 ajoute une piste d’ambiance facultative à chaque scène. Le MJ peut choisir un média audio du scénario, importer un fichier ou activer une boucle prédéfinie de pluie, de neige ou de vent par son bouton. La première activation importe la boucle dans le catalogue du scénario ; un second appui retire l’ambiance. Dans l’aperçu, la playlist et l’ambiance ont chacune leur volume et leur commande de lecture. Une vidéo sonore suspend les deux pistes. À la fin du plan, seules les pistes qui jouaient reprennent. La version 12 donne à la playlist de chaque scène ses interrupteurs « Lecture auto » (elle démarre d’elle-même au lancement de la scène, sinon le MJ la lance) et « Boucle » (après la dernière piste, elle reprend à la première, sinon elle s’arrête) ; une scène plus ancienne se charge avec les deux activés, son comportement d’avant.

La version 9 ajoute à chaque plan ses fondus : entrée et sortie de 0 à 10 s (0 : coupe franche, 1 s par défaut, y compris pour les plans migrés). Par défaut, un plan s’efface vers le noir avant que le suivant apparaisse ; un plan « enchaîné » apparaît directement sur le précédent (fondu enchaîné, de la durée de son entrée), dont la sortie est alors ignorée. Dans l’aperçu, avancer après le dernier plan l’efface vers le noir. Dans l’éditeur, les plans s’empilent à la verticale ; plans, musiques et ambiance ont chacun leur tuile. La version 10 ajoute à chaque plan une **vignette** (bords assombris), active par défaut, y compris pour les plans migrés ; elle reste fixe pendant le mouvement de caméra et s’efface avec son plan. La version 11 donne au mouvement de caméra plusieurs **étapes** : il part du cadre Début, puis rejoint chaque étape dans l’ordre, chacune avec son zoom et sa durée (de 1 à 8 étapes ; la dernière est le cadre Fin, une étape ajoutée vient après elle). Une caméra v10 devient une étape unique. Une cinématique a aussi deux réglages, désactivés par défaut : **lecture auto** (une image passe au plan suivant après sa durée d’affichage, 5 s par défaut, ou après sa caméra ; une vidéo à sa fin) et **boucle** (après le dernier plan, au clic comme en lecture auto, la cinématique reprend au premier au lieu de finir au noir).

### Combat

L’aperçu d’une scène de combat ([CombatTable](../apps/web/src/features/tactical/CombatTable.tsx)) est la vraie table tactique, jouée localement : il charge les catalogues Codec (`/api/catalogs/:type`), pose les quatre faux joueurs sur les départs (ou sur les premières cases libres) et les créatures des jetons, puis applique le moteur pur de [combat.ts](../packages/game/src/combat.ts). Le moteur modifie un état JS simple et lève une erreur en français pour toute action refusée ; l’interface l’enveloppe dans un store Voby. Il gère l’initiative (2d6 + Finesse + Cool), 2 actions et 1 réaction par tour, le déplacement (diagonales alternées 1/2 sur le tour, hauteur, sprint), les attaques d’opportunité, la réserve moins l’esquive, le seuil de précision, le 6 qui compte double, les dés d’effets et de pouvoir, la dépense des éclairs selon les capacités du profil, l’armure et Perforant, les blessures, les états, les soins et les invocations, la fin du combat. Les fiches des joueurs donnent une option par arme, sort et technique d’action automatisable ; les créatures, une par attaque du bestiaire. Un joueur n’ouvre que son HUD et ceux de ses invocations ; le MJ ouvre n’importe lequel et dispose d’outils (ajouter, déplacer, dégâts, soins, retirer, effets animés) ; ce contrôle d’interface sera doublé par le serveur quand le combat sera synchronisé.

Un personnage qui dispose de deux sets peut en changer pour un point d’action. Seules les armes en main et leurs techniques sont proposées et peuvent menacer une case. La fiche de Brindille place son pistolet lourd dans le premier set et sa matraque dans le second.

Le HUD montre chaque action par une tuile : son icône et son coût (points d’action, fatigue). La barre présente les actions de base illustrées (dont Mains nues), les armes, les techniques, les sorts, les autres équipements activables et enfin les consommables. Chaque tuile reprend l’illustration de son infobulle. Les attaques, sorts et techniques utilisent la même infobulle « Fiche express » dans le HUD, sur les fiches et dans le livre. L’illustration et le nom précèdent une ligne de pictogrammes (coût en actions ou réaction, fatigue, portée, zone, durée et dés selon la carte). Un « + » relie les réserves lancées ensemble. Le HUD affiche la réserve du combattant avant esquive et malus. Dans le livre, « Base » désigne une réserve qui dépend du personnage. Sous le séparateur, chaque effet conserve son coût sous forme d’éclairs répétés. Les actions de base indiquent les valeurs du combattant. Les réactions et techniques conditionnelles annoncent leur déclencheur avant l’effet. Les tests présentent une ligne par palier de réussites. Les soins indiquent le gain par réussite et les invocations renvoient à leur fiche du bestiaire avec leur éventuelle contrepartie. Le clic droit épingle la fiche pour explorer ses termes. Quand une action vise la carte, quatre équerres encadrent la case pointée. Elles sont cyan sur une case jouable, rouges sur une cible, vertes pour un soin et grises hors d’atteinte. En déplacement, le cyan vif indique les cases accessibles avec au plus une action supplémentaire et le cyan atténué celles qui en demandent deux. Le trajet en pointillés suit le chemin du moteur jusqu’au cadre de destination, qui indique le coût en points d’action. Chaque jet d’attaque écrit au journal un `strike` (attaquant, option, case, touché ou non) ; la table en tire l’animation et le bruitage selon la spécialisation de l’arme : tir de pistolet, rafale, fusil de précision, carreau, lame, fouet, coup contondant, poing, sort. Une couche Canvas 2D dessine les attaques et les effets du MJ dans le repère du niveau. Web Audio joue les [échantillons de la banque de combat](../apps/web/src/assets/audio/README.md), avec un calendrier commun aux détonations, aux trajectoires et aux impacts. La barre d’initiative permet de couper les bruitages. Le bouton « Fiche » du HUD ouvre à tout moment la fiche du personnage (`showSheet`), en modale par-dessus la table et en consultation : identité, attributs, compétences, PV et fatigue du moment, statistiques dérivées par le moteur, et cartes posées (armes, armure, techniques et sorts) qui s’expliquent en infobulle. Sur une invocation, c’est la fiche de son joueur.

L’option « Dés 3D » de la barre d’initiative est active par défaut. Sa valeur est conservée dans le navigateur. Le combat et le simulateur autonome utilisent le même plateau (`packages/dice-3d`). Le moteur enregistre les faces, l’action et son résultat dans le journal. Les dés tombent en surimpression sur l’aperçu, qui reste interactif. Le résultat s’efface automatiquement avant le jet suivant. Le plateau rejoue les jets d’action, y compris chaque jet d’une attaque de zone. L’initiative est calculée sans animation, au début du combat comme à l’arrivée d’un renfort. Les scores figurent dans la barre d’initiative et le journal. Désactivé, le lancer laisse un résultat compact sur la carte.

Sur une touche, le moteur paie en premier l’effet applicable le plus coûteux, dans l’ordre de la fiche en cas d’égalité. Les effets répétables peuvent consommer plusieurs fois leur coût. Le rebond automatique vise l’ennemi disponible le plus proche dans la portée indiquée. Le désarmement vise la première arme disponible sur la fiche de la cible et lance son test de résistance.

Non automatisés, à arbitrer ou à développer : techniques autres que précision, dés d’effets et Perforant, techniques de réaction et parade au bouclier, Lourd et rafales, zones en ligne, ligne de vue et couvert, test d’escalade et chute volontaire, coût en fatigue des créatures, portée d’invocation, blocage du déplacement par les alliés (tout personnage bloque pour l’instant). Les choix d’éclairs non traduits sont marqués « à arbitrer ». Le combat n’est ni sauvegardé ni synchronisé par Pulsify.

Chaque scénario a son catalogue de médias (table D1 `asset`, fichiers dans R2 sous `scenarios/<id>/assets/`), affiché dans la médiathèque à droite de l’éditeur : un média envoyé depuis une scène y entre et peut resservir dans d’autres plans. `/api/scenarios/:id/assets` liste et reçoit les médias (types image, vidéo et audio d’une liste fermée, sans SVG ; 100 Mo au plus) ; `/api/scenarios/:id/assets/:assetId` les lit, avec `Range` pour les vidéos, et les supprime du catalogue et de R2, ou les range dans un dossier (`PATCH`). Quand la médiathèque ne montre que des sons, elle les filtre par dossier ; le champ « Nouveau dossier » en crée un, chaque son se range par une liste déroulante et un son importé dans un dossier ouvert y entre. Le Worker vérifie le propriétaire du scénario avant tout accès, refuse un scénario qui référence un média hors catalogue et la suppression d’un média encore utilisé. Voir [le stockage des assets](assets.md).

La fiche de personnage (`features/characters`) est au format paysage (environ 2:1) : attributs et état à gauche, emplacements portés autour d’une silhouette, par partie du corps, statistiques et compétences à droite, sac à dos sur une ligne à hauteur des bottes, capacités en bas. Tous les emplacements ont la même taille et ne montrent que l’icône de leur type. La vie et la fatigue s’affichent en points, calculés d’après les attributs saisis. La fiche est vierge, ou celle d’un personnage passé en `character` (`SheetCharacter`) : elle est alors remplie et ne se modifie pas ; une carte posée montre son illustration dans son emplacement. Les icônes viennent de deux images (`sheet-slots.webp`, `sheet-stats.webp`) utilisées comme masques, teintées en CSS.

`/fiche` ouvre la fiche dans une modale à 80 % de l’écran, par-dessus la page affichée : `lib/router` garde le chemin de cette page tant que la fiche est ouverte. Le livre des règles l’affiche aussi dans son chapitre, en aperçu : un clic l’ouvre en grand. Ouverture et fermeture passent par la View Transition API (`document.startViewTransition` dans `lib/router`) : la fiche de la page grandit jusqu’à la modale ; sans cette API, la modale s’ouvre sans animation.

Le livre des règles, la fiche de personnage et les fiches du bestiaire partagent le glossaire public de `/api/glossary`. Le navigateur charge cet index à la première consultation. Dans le livre, seuls les renvois éditoriaux vers une règle ou une définition et les éléments de fiche explicitement annotés ouvrent une explication au survol ou au focus. Un clic droit ou Entrée épingle le panneau pour explorer les termes qu’il contient ; sans souris, un appui l’épingle. Le clic gauche reste au contrôle survolé : il n’épingle rien. Un nouveau clic droit sur le terme, ou un clic sur l’indication en haut à droite du panneau épinglé, le désépingle. Échap ou un clic à l’extérieur ferme les panneaux.

Un renvoi dans le texte, comme « Voir Déplacement », utilise la destination indiquée dans le chapitre pour ouvrir la règle sur place. Les liens vers un chapitre entier, le sommaire, l’index du bestiaire, « Voir la fiche » et les boutons de chapitre permettent de naviguer dans le livre.

Pour équiper un autre composant Voby, poser `ref={useKeywordScope()}` sur le conteneur de son texte. Le hook reconnaît les libellés à son montage et libère les panneaux au démontage. Pour une icône ou un libellé dynamique, poser `data-keyword` sur l’élément avec le nom du terme et lui donner un nom accessible. Pour une explication qui ne vient pas du glossaire (une action du HUD de combat), appeler `explain(élément, { name, paragraphs, source })` : les termes du texte restent explorables. Floating UI suit le déclencheur pendant les défilements et les redimensionnements.

## Authentification et collaboration

1. Better Auth crée un compte et une session dans D1.
2. Le navigateur conserve le cookie de session, sans accès au secret de signature.
3. `/api/pulsify-token` vérifie la session et signe un jeton de 15 minutes avec son identifiant utilisateur.
4. Le client Pulsify s’authentifie avec ce jeton. Les droits dépendent des grants gérés par Pulsify Cloud.
5. Une future API de campagne vérifiera l’affiliation et créera les grants appropriés côté serveur. Un jeton d’identité ne suffit pas à autoriser une action métier.

La clé de gestion Pulsify sera uniquement accessible au backend lorsqu’une API de campagne l’exigera. Le socle n’en demande pas et n’attribue aucun grant automatiquement.

## État et confidentialité

Séparer les documents selon leurs lecteurs et rédacteurs. Un document de scène lisible par les joueurs ne doit pas contenir les secrets du MJ, même dans une propriété cachée par l’UI.

Un grant `editor` donne un droit sur un document/préfixe, pas sur un champ particulier. Pour les règles qui ne peuvent pas être confiées à un joueur, prévoir une commande validée par le backend ou le MJ, puis une écriture dans un document dont le joueur n’est que lecteur.

Le MJ a tous les pouvoirs **de jeu dans sa campagne**. Ce rôle ne donne pas les secrets d’infrastructure, les données d’autres campagnes ou les sessions des autres comptes.

## Synchronisation et retour en ligne

Créer un scope Pulsify identifié par le compte après authentification. Détruire les documents ouverts et fermer le connecteur avant de changer de compte. Ne pas partager les acteurs CRDT entre utilisateurs successifs.

`navigator.onLine` est un indicateur réseau. L’autorisation effective de jouer devra dépendre de la session valide, de la connexion Pulsify et du chargement synchronisé des documents concernés. Ces conditions ne sont pas encore reliées à une table de jeu.

Après une coupure, désactiver les nouvelles mutations, afficher l’état de reconnexion et attendre la resynchronisation. Prévoir un retour explicite pour les actions déjà parties. Ne pas ajouter de stockage IndexedDB, de service worker ou de file offline au socle.

## Sources techniques

- [Voby](https://github.com/vobyjs/voby), via le package [`@gin-quin/voby`](https://www.npmjs.com/package/@gin-quin/voby)
- [Serveur full stack Bun](https://bun.com/docs/bundler/fullstack)
- [Vérification TypeScript Bun](https://bun.com/docs/runtime/check)
- [Formateur Bun](https://bun.com/docs/format)
- [Better Auth et D1](https://better-auth.com/blog/1-5)
- [D1 en développement local](https://developers.cloudflare.com/d1/best-practices/local-development/)
- [Configuration Wrangler](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [Contraintes du CLI cf](https://developers.cloudflare.com/cf/get-started/)
- [Pulsify Cloud](https://pulsify.cloud), API vérifiée contre les README des packages `pulsify-cloud` et `pulsify-core` 19.0.0.
