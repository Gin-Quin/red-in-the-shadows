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

| Élément          | Responsabilité                                         | État du socle                                   |
| ---------------- | ------------------------------------------------------ | ----------------------------------------------- |
| `apps/web`       | Interface Voby, livre des règles, API de façade        | Livre, fiche vierge, connexion, accueil         |
| `apps/auth`      | Comptes, sessions D1, jetons Pulsify                   | Configuré pour développement local              |
| `packages/game`  | Types métier ; futur moteur de règles pur              | Types structurels initiaux                      |
| `packages/sync`  | Connecteur Cloud et scope par compte                   | Fabrique prête, pas de document de jeu connecté |
| `content`        | Livre des règles, source de vérité du système          | 14 chapitres, valeurs à valider par le créateur |
| `docs/templates` | Modèles de conception des campagnes et scénarios       | Documentation uniquement                        |
| R2               | Fichiers des assets propres aux campagnes et scénarios | Prévu, non configuré                            |

Le backend collaboratif est Pulsify Cloud. D1 sert aux comptes, sessions et, à terme, aux affiliations de campagne et au catalogue d’assets faisant autorité. Les campagnes et scénarios seront éditables depuis l’application ; leurs contenus collaboratifs, états de scène et personnages seront des documents Pulsify. Les fichiers des assets seront stockés dans R2. Les tables d’affiliation et de catalogue n’existent pas encore.

## Bun et D1

`Bun.serve` importe le HTML et bundle le TSX sans Vite. Le build utilise `Bun.build`. Les routes backend d’authentification sont transmises au Worker afin de conserver une origine unique pour le navigateur et les cookies.

D1 est accessible dans le Worker via `env.AUTH_DB`, transmis directement à Better Auth. Bun ne reçoit pas de faux binding D1 et n’utilise pas l’API REST Cloudflare pour chaque requête SQL. Le Worker s’exécute sous `workerd` localement, puis sur Cloudflare en production ; Bun pilote l’outillage.

Les CLI `cf` et Wrangler ne supportent pas complètement le runtime Bun. La génération des types du runtime Cloudflare échoue avec Wrangler forcé sous Bun. Les commandes du projet passent donc par `bun x --no-install wrangler`, qui lance la version verrouillée du CLI avec son runtime Node requis. Cette exception concerne uniquement l’outillage Cloudflare ; le code applicatif, les scripts TS, le typechecker, le formateur et le bundler utilisent Bun. Aucun déploiement n’est réalisé par les commandes de démarrage ou de build.

## Interface et livre des règles

| Route                    | Accès  | Contenu                                                         |
| ------------------------ | ------ | --------------------------------------------------------------- |
| `/`                      | Tous   | Sans session : connexion et inscription. Avec session : accueil |
| `/regles/:slug`          | Public | Un chapitre du livre des règles                                 |
| `/fiche`                 | Public | Fiche de personnage vierge, en modale sur la page affichée      |
| `/api/rulebook`          | Public | Tous les chapitres, en HTML, dans un seul JSON compressé        |
| `/regles/images`         | Public | Illustrations de `content/rulebook/images/`                     |
| `/api/catalogs/bestiary` | Public | Fichier Codec du bestiaire, décodé par le navigateur            |

Le livre combine les chapitres généraux Markdown et les catalogues TypeScript de `content/catalogs/`. Équipements, sorts/invocations, techniques, bestiaire, cyberware, hacking, métatypes et véhicules sont rendus depuis les objets. Leurs huit fichiers Markdown sont des vues générées, pas des sources de données. Le catalogue `core` rassemble les registres et constantes partagés. Voir [les catalogues](../content/catalogs/README.md).

`apps/web/src/rulebook.ts` transforme le livre côté serveur : tableaux `Identifiant` en cartes, identifiants en liens, ancres des titres. Le navigateur reçoit du HTML prêt à afficher, avec l’index des cartes. Les fiches du bestiaire y sont de simples emplacements : le navigateur décode le fichier Codec du bestiaire et les remplit avec le composant `NpcSheet`, sans Markdown intermédiaire. En production, ce fichier est celui de `output/catalogs/`, copié dans `dist/catalogs` ; en développement, la source est réencodée à chaque requête. Le build vérifie et sérialise les huit catalogues locaux, vérifie les références croisées, bundle les objets dans le serveur et copie le livre et les images dans `dist/rulebook`. Aucun accès R2 n’est nécessaire au développement ou au build ; la publication attend le feu vert explicite de l’utilisateur.

`packages/game/src/shared/` définit identité/révision, références, attributs/compétences/états, valeurs et formules, coûts/tests, ciblage, durées, capacités/effets, profils d’attaque et profils de personnages. Les schémas de catégorie réutilisent ces modules. L’enveloppe binaire commune vérifie la famille avant le décodage du contenu versionné. Une validation stricte précède l’encodage : aucun entier tronqué ni champ inconnu supprimé silencieusement. La mise en page du livre reste hors des fichiers binaires. Ces schémas décrivent les données du futur moteur ; ils n’implémentent pas encore le combat ni les campagnes.

Le livre et la fiche vierge ne contiennent aucune donnée de partie : ils restent publics. Tout le reste exige une session. L’accueil connecté affiche « Campagnes en cours » et « Mes scénarios » ; ces listes sont vides tant que les tables D1 et l’API correspondantes n’existent pas, et le bouton « Nouveau scénario » est inactif.

La fiche de personnage (`features/characters`) est au format paysage (environ 2:1) : attributs et état à gauche, emplacements portés autour d’une silhouette, par partie du corps, statistiques et compétences à droite, sac à dos sur une ligne à hauteur des bottes, capacités en bas. Tous les emplacements ont la même taille et ne montrent que l’icône de leur type. La vie et la fatigue s’affichent en points, calculés d’après les attributs saisis. Les icônes viennent de deux images (`sheet-slots.webp`, `sheet-stats.webp`) utilisées comme masques, teintées en CSS.

`/fiche` ouvre la fiche dans une modale à 80 % de l’écran, par-dessus la page affichée : `lib/router` garde le chemin de cette page tant que la fiche est ouverte. Le livre des règles l’affiche aussi dans son chapitre, en aperçu : un clic l’ouvre en grand. Ouverture et fermeture passent par la View Transition API (`document.startViewTransition` dans `lib/router`) : la fiche de la page grandit jusqu’à la modale ; sans cette API, la modale s’ouvre sans animation.

Le livre des règles, la fiche de personnage et les fiches du bestiaire partagent le glossaire public de `/api/glossary`. Le navigateur charge cet index à la première consultation. Dans le livre, seuls les renvois éditoriaux vers une règle ou une définition et les éléments de fiche explicitement annotés ouvrent une explication au survol ou au focus. Un clic, un clic droit, un appui tactile ou Entrée épingle le panneau pour explorer les termes qu’il contient. Un clic gauche sur un terme déjà épinglé ou sur l’indication en haut à droite du panneau épinglé désépingle ce panneau. Échap ou un clic à l’extérieur ferme les panneaux.

Un renvoi dans le texte, comme « Voir Déplacement », utilise la destination indiquée dans le chapitre pour ouvrir la règle sur place. Les liens vers un chapitre entier, le sommaire, l’index du bestiaire, « Voir la fiche » et les boutons de chapitre permettent de naviguer dans le livre.

Pour équiper un autre composant Voby, poser `ref={useKeywordScope()}` sur le conteneur de son texte. Le hook reconnaît les libellés à son montage et libère les panneaux au démontage. Pour une icône ou un libellé dynamique, poser `data-keyword` sur l’élément avec le nom du terme et lui donner un nom accessible. Floating UI suit le déclencheur pendant les défilements et les redimensionnements.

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
