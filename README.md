# Red in the Shadows

Jeu de rôle en ligne entre une table animée par un maître du jeu et un jeu vidéo collaboratif. Chaque participant se connecte avec son compte et regarde la même scène. Le MJ dirige la narration, les combats tactiques et les séquences cinématographiques ; les joueurs agissent selon les permissions de la partie et disposent de leur propre fiche de personnage.

## Démarrer

Prérequis : **Bun 1.4.4 ou supérieur**, et Node 22.18+ pour le CLI Cloudflare Wrangler uniquement. Toutes les commandes se lancent à la racine avec Bun.

```sh
bun install
bun setup
bun dev
```

Ouvrir <http://localhost:3000>. `bun setup` crée les fichiers d’environnement ignorés par Git et applique les migrations à une **D1 locale**, sans compte Cloudflare. `bun dev` lance le serveur Bun et l’émulation du Worker sur le port 8787. Utiliser `localhost` pour le navigateur, conformément à l’origine déclarée pour Better Auth.

L’application comprend aujourd’hui :

- le **livre des règles**, public, sur `/regles` : huit chapitres générés depuis les catalogues Codec, les chapitres généraux restant en [Markdown](content/README.md) ;
- la **fiche de personnage** vierge, publique, en modale sur `/fiche` ;
- la **connexion** et l’inscription par pseudo unique et mot de passe, sans email (Better Auth + D1) ;
- les onglets connectés **Mes campagnes** (`/`, encore vide) et **Mes scénarios** (`/scenarios`) ;
- le **créateur de cartes**, dans chaque niveau d’une scène de combat : le schéma (sol, murs, éléments fixes) peint par l’API d’images, avec en même temps les sprites générés (objets mobiles, en quatre orientations), puis portes et objets de la [bibliothèque de sprites](docs/art/README.md#décor-des-cartes-de-combat) posés par-dessus ;
- l’**édition de scénario** sur `/scenarios/:id` : fiche du scénario (bannière très large, aussi affichée dans la liste des scénarios, et résumé), chapitres ordonnés (titre facultatif) regroupant chacun une liste ordonnée de scènes, déplaçables d’un chapitre à l’autre (libre, combat, cinématique, carte) avec couverture paysage, titre, notes du MJ et playlist de musiques de fond (lecture auto et boucle), enregistrée automatiquement en Codec dans D1. Une scène cinématique reçoit des images (effet de caméra facultatif : zoom et déplacement) et des vidéos, envoyées dans R2, avec des fondus d’entrée et de sortie, au noir ou enchaînés, une vignette, une caméra à plusieurs étapes, une lecture auto et une boucle. Chaque plan démarre à un instant de l’horloge de la cinématique, saisi en absolu ou relativement au plan précédent ; une section de sous-titres datés, indépendants des plans (avec la personne qui parle, montrés au MJ seul ou aussi aux joueurs), suit cette horloge. Une scène libre a aussi un sous-titre facultatif. Une scène de combat a un ou plusieurs **niveaux** (des étages par exemple) : une grille de cases peinte au pinceau (praticable ou bloquée, hauteur, éléments comme « plancher » ou « cuve »), puis un **rendu** du schéma par l’API d’images d’OpenAI. Chaque scène se prévisualise en plein écran, vue du MJ ou des joueurs. Chaque niveau reçoit le placement initial : départs des joueurs et créatures du bestiaire. L’aperçu d’un combat joue un vrai combat local avec le moteur de `packages/game` : initiative, tours, déplacements, attaques résolues automatiquement, HUD par personnage et « god mode » du MJ.

Le contenu des scènes de carte, la diffusion d’une scène aux joueurs, la synchronisation d’un combat, les campagnes, la table de jeu et la plupart des techniques sont à développer.

Pulsify Cloud doit être configuré avec l’URL et le secret de signature de ton projet dans `apps/auth/.dev.vars`, comme `OPENAI_API_KEY` pour le rendu des cartes de combat. Le secret local généré par `bun setup` n’est pas un accès à ton projet hébergé. Voir [le guide de développement](docs/development.md).

## Stack

| Besoin                                       | Choix                                              |
| -------------------------------------------- | -------------------------------------------------- |
| Interface                                    | Voby, TSX, observables                             |
| Langage                                      | TypeScript strict                                  |
| Serveur principal et fichiers de l’interface | `Bun.serve`, imports HTML, bundler Bun             |
| Assets des campagnes et scénarios            | Cloudflare R2, créés/importés depuis l’application |
| Comptes et sessions                          | Better Auth, Cloudflare D1                         |
| État collaboratif                            | Pulsify Cloud et CRDT Pulsify                      |
| Dépendances et scripts                       | Bun workspaces, `bun.lock`                         |
| Types                                        | `bun check` natif                                  |
| Formatage                                    | `bun format` → `bun fmt` natif                     |

Le Worker d’authentification s’exécute dans le runtime Cloudflare, nécessaire au binding D1. Bun lance Wrangler, dont le runtime interne exige Node ; cette exception de l’outillage est détaillée dans [l’architecture](docs/architecture.md). Le code de l’application et ses scripts tournent avec Bun. Le serveur full stack sera hébergé séparément du Worker. Le mode de jeu exige une connexion ; aucune fonctionnalité offline persistante n’est prévue.

## Dossiers

```text
apps/
  web/src/                 Interface Voby et serveur full stack Bun
    components/            Composants communs
    features/              Accueil, livre des règles, fiches, table, tactique, cinématiques, outils MJ
    lib/                   Session et navigation côté navigateur
    rulebook.ts            Markdown du livre → HTML, cartes et liens
  auth/                    Worker Better Auth, D1 et jetons Pulsify
    migrations/            Schéma SQL versionné
packages/
  game/src/                Types et futur moteur de règles indépendant de l’UI
  sync/src/                Adaptateur Pulsify Cloud
content/
  catalogs/                Neuf catalogues typés, primitifs partagés et vues éditoriales
  rulebook/                Livre des règles ; huit chapitres générés
    images/                Illustrations du livre
  archive/                 Anciens documents de travail, plus tenus à jour
  world/                   Univers, lieux, factions et personnages
docs/                      Vision, architecture et suivi du projet
  assets.md                Stockage R2 des assets par campagne et scénario
  templates/               Modèles documentaires, sans données de partie
scripts/                   Outils TypeScript exécutés avec Bun
```

Les campagnes et scénarios seront gérés depuis l’application. Leurs assets seront stockés dans R2, leur catalogue dans D1 et leurs références dans Pulsify. Cette architecture est documentée ; le stockage et les parcours de création restent à implémenter.

## Commandes

| Commande                               | Usage                                                                     |
| -------------------------------------- | ------------------------------------------------------------------------- |
| `bun setup`                            | Environnement et migrations locales, sans écraser les secrets existants   |
| `bun dev`                              | Web + Worker local                                                        |
| `bun run dev:web` / `bun run dev:auth` | Lancer un seul service                                                    |
| `bun check -b`                         | Vérifier le web, les packages, scripts et le Worker                       |
| `bun test`                             | Vérifier les liens, ancres et identifiants du livre des règles            |
| `bun format` / `bun format:check`      | Formater / vérifier sans écrire                                           |
| `bun run build`                        | Compiler le serveur et le frontend dans `dist/`                           |
| `bun run catalog:build`                | Vérifier les neuf catalogues, références et fichiers Codec locaux         |
| `bun run catalog:publish`              | Préparer la publication sans accès distant ; `--remote` exige le feu vert |
| `bun start`                            | Lancer le build du serveur Bun                                            |
| `bun run auth:build`                   | Vérifier le packaging du Worker sans déploiement                          |
| `bun run auth:types`                   | Régénérer les types Cloudflare                                            |
| `bun run db:generate`                  | Générer le schéma initial Better Auth avec Bun/SQLite                     |
| `bun run db:migrate:local`             | Appliquer les migrations à D1 locale                                      |

## Documents de référence

- [Vision du jeu et usages](docs/vision.md)
- [Architecture et responsabilités](docs/architecture.md)
- [Développement et configuration](docs/development.md)
- [Modèle de données et permissions](docs/data-model.md)
- [Assets des campagnes et scénarios dans R2](docs/assets.md)
- [Feuille de route](docs/roadmap.md)
- [Décisions ouvertes](docs/decisions.md)
- [Livre des règles et conventions d’écriture](content/README.md)

Les règles chiffrées sont fournies par le créateur du jeu. Une valeur encore inconnue s’écrit « À définir » dans le livre.

Les modules du futur moteur sont dans [packages/game/src/shared/](packages/game/src/shared/README.md). Les définitions, capacités, attaques et effets portent des IDs stables ; les références précisent aussi la famille et la révision. Les fichiers `.codec` et leur manifeste sont générés dans `output/catalogs/`. Aucune publication R2 n’est effectuée par les commandes de build.
