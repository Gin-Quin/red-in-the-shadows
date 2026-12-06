# Assets des campagnes et scénarios

## Décision

Les campagnes et scénarios seront créés depuis l’application. Leurs cartes, tiles, tokens, portraits, illustrations, séquences et sons seront importés ou créés depuis l’application, puis stockés dans **Cloudflare R2**. Ils ne seront pas versionnés dans Git ni intégrés au bundle frontend.

R2 est le stockage objet retenu pour ces fichiers. Le dépôt contient le code, la documentation et les règles de référence. Les fichiers techniques propres à l’interface restent dans le build Bun ; ils sont distincts des assets des parties.

**État du socle : décision documentée uniquement.** Aucun bucket, binding R2, endpoint d’upload, catalogue d’assets ou écran de gestion n’est encore créé.

## Répartition des données

| Donnée                                                                                                           | Stockage prévu                      |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Fichier image, son ou autre média                                                                                | R2                                  |
| Catalogue des assets : identifiant, nom, type, taille, clé R2, version, auteur et rattachement campagne/scénario | D1, avec les données d’autorisation |
| Références aux assets dans les cartes, tokens et scènes ; contenu éditable des campagnes/scénarios               | Documents Pulsify                   |
| Documentation du système et modèles de conception                                                                | Git                                 |

Les tables du catalogue D1 et les schémas Pulsify correspondants restent à définir. Aucun binaire ni URL signée temporaire ne doit être enregistré dans le CRDT ; une scène référence un identifiant d’asset et sa version.

## Rattachement des fichiers

Chaque asset appartient à une campagne ou à un scénario. Un scénario peut référencer les assets d’une campagne à laquelle il est rattaché, selon les permissions. La réutilisation d’un scénario dans plusieurs campagnes reste à préciser avant son implémentation.

Convention proposée pour les clés d’objets dans un bucket partagé :

```text
campaigns/<campaignId>/assets/<assetId>/<version>/<filename>
scenarios/<scenarioId>/assets/<assetId>/<version>/<filename>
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
