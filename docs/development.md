# Développement

## Installation locale

```sh
bun install
bun setup
bun dev
```

`bun setup` conserve les fichiers d’environnement existants, régénère les types Cloudflare ignorés par Git et applique les migrations manquantes. Les données D1 locales sont dans le répertoire `.wrangler` du Worker, ignoré par Git. Les comptes locaux n’existent pas dans la future base de production.

Deux ports sont utilisés : 3000 pour l’application, 8787 pour le Worker. Si le port public change, modifier `PORT` dans `.env` et `BETTER_AUTH_URL` dans `apps/auth/wrangler.jsonc` ou son override local `.dev.vars`. L’URL doit correspondre à l’origine visible dans le navigateur, sans chemin.

Le HMR navigateur de Bun est actif avec `@gin-quin/voby` 0.59.0. `main.tsx` n’appelle pas `import.meta.hot.accept` : une modification de l’interface recharge donc la page entière. Le serveur TS reste surveillé avec `bun --hot`.

## Variables

| Variable / binding     | Emplacement                     | Rôle                                                |
| ---------------------- | ------------------------------- | --------------------------------------------------- |
| `PORT`                 | `.env`                          | Port du serveur Bun                                 |
| `AUTH_SERVICE_URL`     | `.env`                          | Origine interne du Worker                           |
| `AUTH_DB`              | `apps/auth/wrangler.jsonc`      | Binding D1                                          |
| `BETTER_AUTH_URL`      | Config Worker / `.dev.vars`     | Origine publique de l’application                   |
| `BETTER_AUTH_SECRET`   | `.dev.vars` / secret Cloudflare | Signature des sessions                              |
| `PULSIFY_CLOUD_URL`    | Config Worker / `.dev.vars`     | URL du projet Pulsify                               |
| `PULSIFY_TOKEN_SECRET` | `.dev.vars` / secret Cloudflare | Secret de signature correspondant au projet Pulsify |
| `OPENAI_API_KEY`       | `.dev.vars` / secret Cloudflare | Rendu des cartes de combat (API d’images d’OpenAI)  |

Aucun secret ne doit être injecté dans le bundle navigateur. `/api/config` expose uniquement l’URL publique du projet Pulsify. Aucun préfixe d’environnement client ne publie automatiquement les variables.

## Brancher Pulsify Cloud

1. Retrouver ou créer le projet dans Pulsify Cloud.
2. Renseigner l’URL du projet, par exemple `https://api.pulsify.cloud/<projet>`, et son secret de signature dans `apps/auth/.dev.vars`.
3. Redémarrer le Worker. Une session Better Auth valide permet alors d’obtenir un jeton via `/api/pulsify-token`.
4. Implémenter l’API de création/adhésion aux campagnes et les grants côté serveur.
5. Définir les schémas Pulsify de scène et de fiche, puis utiliser `createGameSync` après connexion.
6. Attendre la synchronisation initiale, relier les abonnements aux observables Voby et nettoyer les documents/connecteurs à la déconnexion.

Le connecteur est fourni, mais aucune scène ni aucun grant n’est créé à ce stade. Une coupure réseau doit suspendre les commandes ; ne pas se contenter de `navigator.onLine` pour déclarer une partie synchronisée.

## Schéma Better Auth

La migration SQL initiale est générée depuis la configuration commune `apps/auth/src/options.ts` avec une base Bun SQLite temporaire en mémoire. Elle est committable et applicable par D1.

```sh
bun run db:generate
bun run db:migrate:local
```

Le générateur refuse d’écraser la migration initiale. Après publication ou utilisation du schéma, toute évolution exige une **nouvelle migration** numérotée. Ne pas réécrire une migration déjà appliquée. Après ajout d’un plugin Better Auth, vérifier son schéma et les migrations requises.

## Vérification

```sh
bun check -b
bun test
bun format:check
bun run build
bun run auth:build
```

Le `-b` inclut le projet TypeScript du Worker, séparé pour éviter de confondre les globals Bun/DOM et Cloudflare. `bun run auth:types` régénère ses types après un changement de configuration. Le runtime interne du CLI Wrangler nécessite Node 22.18+ ; le projet l’invoque avec Bun et n’utilise ni npm, ni tsc, ni Prettier comme outils de travail.

Après le build, `bun start` sert l’application compilée. Le Worker doit également tourner. Conserver ensemble les fichiers de `dist/` ; il s’agit d’un bundle pour Bun, pas d’un exécutable autonome.

## Avant la production

Le socle ne déploie rien et ne crée aucune ressource distante. Prévoir une base D1 réelle, remplacer l’identifiant local nul dans la configuration, configurer les secrets Cloudflare, une origine HTTPS et le routage du serveur Bun vers le Worker. L’application Bun et le Worker ont deux cibles d’hébergement distinctes.

Définir l’accès à l’inscription pour le groupe d’amis. Les comptes utilisent un pseudo unique et un mot de passe, sans email. Le pseudo accepte lettres non accentuées, chiffres, espaces, « _ » et « . » ; l’unicité ignore la casse et les espaces superflus. Better Auth exige une colonne email, remplie côté serveur par une adresse aléatoire en `.invalid`, jamais affichée. Il n’existe donc ni vérification d’email ni récupération de mot de passe.

Les campagnes et scénarios seront créés et gérés depuis l’application. Leurs assets seront stockés dans R2, avec un catalogue D1 et des références Pulsify ; ils ne seront pas ajoutés au dépôt ni au bundle Bun. Les fichiers techniques de l’interface restent dans le build. Les règles et modèles documentaires ne sont pas automatiquement servis. Voir [le stockage des assets](assets.md).

L’intégration R2 n’est pas encore implémentée. Elle nécessitera un bucket privé, un accès serveur, les contrôles d’appartenance campagne/scénario et, pour les uploads directs, une configuration CORS. Aucun identifiant ou secret R2 n’est requis pour lancer le socle actuel.
