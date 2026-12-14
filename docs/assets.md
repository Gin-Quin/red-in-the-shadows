# Assets des campagnes et scénarios

## Décision

Les campagnes et scénarios seront créés depuis l’application. Leurs cartes, tiles, tokens, portraits, illustrations, séquences et sons seront importés ou créés depuis l’application, puis stockés dans **Cloudflare R2**. Ils ne seront pas versionnés dans Git ni intégrés au bundle frontend.

R2 est le stockage objet retenu pour ces fichiers. Le dépôt contient le code, la documentation et les règles de référence. Les fichiers techniques propres à l’interface restent dans le build Bun ; ils sont distincts des assets des parties.

**État actuel : médias des scénarios uniquement.** Le Worker a un binding R2 `ASSETS` vers le bucket `red-in-the-shadows-assets` (simulé localement par `wrangler dev` ; à créer sur le compte Cloudflare avant déploiement). Chaque scénario y a son espace, le préfixe `scenarios/<scenarioId>/`, et son **catalogue de médias** dans la table D1 `asset` (nom, type, taille, dossier, étiquettes, favori, notes, et pour l’audio son plutôt que musique). Sous ce préfixe, la clé d’un média suit la famille de son type puis son dossier : `scenarios/<scenarioId>/<image|video|audio>/<dossier>/<assetId>`. Tout média a un dossier : aucun fichier directement sous `image/`, `video/` ou `audio/`. Un vrai bucket par scénario exigerait de créer des buckets depuis le Worker avec un jeton de compte, et un Worker ne peut pas binder un bucket créé à la volée.

- `GET /api/scenarios/:id/assets` : catalogue du scénario.
- `POST /api/scenarios/:id/assets` : corps = fichier brut, `Content-Type` dans une liste fermée (JPEG, PNG, WebP, GIF, AVIF, MP4, WebM, MP3, Ogg, WAV, AAC, FLAC), nom dans `X-File-Name` et dossier dans `X-Folder` (encodés URI ; dossier obligatoire, 100 caractères au plus, sans `/` ni `\`), `X-Sound: 1` pour ranger un fichier audio parmi les sons, 100 Mo au plus (limite d’une requête Worker Free/Pro). Le corps passe par un `FixedLengthStream` : un envoi interrompu ne crée pas d’objet.
- `GET /api/scenarios/:id/assets/:assetId` : lecture avec `Range`, `nosniff` et `Content-Security-Policy: sandbox`, cache privé immuable.
- `PATCH /api/scenarios/:id/assets/:assetId` : corps JSON avec un ou plusieurs champs de la fiche : `folder`, `name` (200 caractères au plus), `tags` (20 étiquettes de 32 caractères au plus, sans doublon, à la casse près), `notes` (2 000 caractères au plus), `favorite` et `sound` (booléens ; `sound` seulement pour l’audio). Un champ inconnu ou invalide refuse toute la requête. Changer de dossier déplace le média (colonne `folder`) : R2 ne renomme pas, le Worker copie l’objet sous sa nouvelle clé, met à jour le catalogue, puis efface l’ancien objet. Musique ou son ne change pas la clé R2, qui suit le type MIME. Un dossier n’existe qu’à travers ses médias : un dossier créé puis laissé vide disparaît au rechargement.
- `DELETE /api/scenarios/:id/assets/:assetId` : supprime l’entrée du catalogue **et** l’objet R2. Refusé (409) tant qu’une scène enregistrée l’utilise : l’éditeur retire d’abord le média des scènes, enregistre, puis supprime.
- `POST /api/scenarios/:id/render` : formulaire `image` (schéma PNG gris d’un niveau de combat), `labels` (sa copie annotée, même taille), `reference` répété (IDs des images de référence du catalogue du scénario, PNG/JPEG/WebP, dans l’ordre que cite le prompt), `prompt` et `name`. Le Worker vérifie le propriétaire et chaque référence avant tout appel, envoie les images à l’API d’images d’OpenAI (clé `OPENAI_API_KEY`, `image[]` dans cet ordre, à la taille exacte du schéma) et range l’image WebP obtenue comme un envoi, dans le dossier « Cartes de combat ». Aucun quota n’est appliqué. Avec `kind=sprite`, sans `image` ni `labels` : planche 1 024 × 1 024 des quatre vues d’un sprite généré, en PNG sur magenta, rangée au même endroit ; sans référence, le Worker appelle la génération simple de l’API au lieu de l’édition.
- Un média est immuable : le remplacer en crée un nouveau, la version est donc l’identifiant.
- L’enregistrement d’un scénario est refusé si une scène ou la bannière utilise un média absent de son catalogue ou du mauvais type (image, vidéo, son). L’identifiant de la bannière est recopié dans la colonne `scenario.banner` pour la liste des scénarios.
- Supprimer un scénario supprime son catalogue (cascade D1) et ses objets R2.

Les médias des campagnes, les URL signées et l’accès des joueurs restent à faire.

## Répartition des données

| Donnée                                                                                                           | Stockage prévu                      |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Fichier image, son ou autre média                                                                                | R2                                  |
| Catalogue des assets : identifiant, nom, type, taille, clé R2, version, auteur et rattachement campagne/scénario | D1, avec les données d’autorisation |
| Références aux assets dans les cartes, tokens et scènes ; contenu éditable des campagnes/scénarios               | Documents Pulsify                   |
| Documentation du système et modèles de conception                                                                | Git                                 |

Le catalogue des médias de campagne et les schémas Pulsify correspondants restent à définir. Aucun binaire ni URL signée temporaire ne doit être enregistré dans le CRDT ; une scène référence un identifiant d’asset et sa version.

## Rattachement des fichiers

Chaque asset appartient à une campagne ou à un scénario. Un scénario peut référencer les assets d’une campagne à laquelle il est rattaché, selon les permissions. La réutilisation d’un scénario dans plusieurs campagnes reste à préciser avant son implémentation.

Convention proposée pour les clés d’objets dans un bucket partagé :

```text
campaigns/<campaignId>/assets/<assetId>/<version>/<filename>
scenarios/<scenarioId>/<image|video|audio>/<dossier>/<assetId>
```

Ces préfixes sont des clés R2, pas des dossiers du dépôt. Le backend choisira le rattachement et la clé après vérification des droits ; un chemin fourni par le navigateur ne constitue pas une autorisation. Les versions distinctes permettront de remplacer un média sans modifier silencieusement les scènes qui utilisent une ancienne version.

## Création et accès depuis l’application

1. L’utilisateur crée ou importe un asset dans une campagne ou un scénario.
2. Le backend vérifie sa session et son droit de créer un asset dans ce contexte.
3. Le fichier est envoyé vers R2. Pour un upload direct depuis le navigateur, le backend pourra fournir une URL signée courte, limitée à un objet et une opération.
4. Le backend vérifie le fichier reçu, notamment son type et sa taille, avant de rendre l’entrée du catalogue disponible. Un upload interrompu ne doit pas produire un asset utilisable dans une scène.
5. L’application enregistre la référence de l’asset dans les documents Pulsify concernés ; les autres participants récupèrent le fichier selon leurs droits.

Le bucket sera privé. Une lecture passera par le backend authentifié ou par une URL de lecture signée après contrôle d’accès. Les notes et médias non révélés restent réservés au MJ, même si les joueurs peuvent consulter la scène active. Une URL signée est utilisable par quiconque la possède jusqu’à son expiration ; ne pas la traiter comme une permission révocable instantanément.

Les uploads directs nécessiteront une configuration CORS autorisant l’origine de l’application. Les identifiants d’accès R2 resteront côté serveur.

## Suppression et sauvegarde

La suppression d’un asset, d’une campagne ou d’un scénario devra tenir compte des références encore utilisées. Prévoir le nettoyage des uploads abandonnés et la cohérence entre le catalogue D1, les références Pulsify et les objets R2. Il n’existe pas de transaction commune aux trois stockages.

Les fichiers et leur catalogue devront faire partie de la stratégie de sauvegarde avec les documents de jeu ; une sauvegarde Git ne les contient pas.

## Sources

- [R2 : stockage objet](https://developers.cloudflare.com/r2/)
- [URLs signées pour uploads et lectures](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)
- [CORS pour les accès navigateur](https://developers.cloudflare.com/r2/buckets/cors/)
