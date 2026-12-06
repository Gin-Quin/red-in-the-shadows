# Vision

## Expérience recherchée

Red in the Shadows se joue en ligne entre amis. Le maître du jeu parle, interprète le monde et fait avancer l’histoire pendant que l’application donne une représentation commune de ce qui se passe. Les joueurs voient la même scène et interviennent dans les limites choisies pour la partie.

Le MJ garde le pouvoir de modifier n’importe quel élément de jeu dans sa campagne : état d’un personnage, résultat d’une action, scène active, placement, inventaire ou règle appliquée. Les automatisations lui servent d’assistance. Elles doivent permettre une correction explicite et conserver la trace des modifications importantes. Le MJ peut aussi créer à la volée, en cours de partie, tout élément qu’il aurait pu préparer dans son scénario (personnages, créatures, scènes, cartes tactiques, cartes de réseau…), sauf les cartes de compétence et d’équipement qui demanderaient d’inventer de nouvelles règles.

## Participants

- **Compte** : identité stable avec identifiant Better Auth, indépendante des personnages.
- **Maître du jeu** : prépare la campagne et contrôle principalement l’écran partagé.
- **Joueur** : rejoint une campagne, consulte sa fiche et effectue les actions autorisées.

Une personne peut être MJ dans une campagne et joueur dans une autre. Le rôle n’est pas choisi librement par une valeur envoyée depuis le navigateur.

## Campagnes, scénarios et assets

Les campagnes et scénarios seront créés et gérés directement dans l’application. Chacun pourra disposer de ses propres assets, créés ou importés depuis l’application : cartes, tiles, tokens, portraits, images cinématographiques et sons. Les fichiers seront stockés dans R2, avec un rattachement explicite à leur campagne ou scénario et des droits d’accès adaptés.

## Écran partagé

Tous les participants suivent la même scène et son état. Chacun utilise son propre navigateur ; ce n’est pas une diffusion vidéo du navigateur du MJ. Des outils privés restent propres au MJ et chaque joueur possède son interface de fiche.

Le comportement exact de la caméra, du zoom et des panneaux personnels reste à décider : la scène active est commune, mais chaque détail d’interface n’a pas forcément à être synchronisé.

## Scènes tactiques

Une carte est composée de tiles et présente les personnages sous forme de tokens. Le MJ peut placer, déplacer et modifier les entités ; les joueurs peuvent interagir avec leurs personnages lorsque cela leur est permis. La grille, les distances, le mouvement, les tours et les actions seront définis dans [les règles](../content/rules.md).

## Scènes cinématographiques

Le MJ déclenche une scène illustrée ou animée, parle pendant son déroulement et choisit quand la faire progresser, l’interrompre ou revenir à la table. Le format des séquences, les transitions, la musique et la gestion du retard réseau restent à préciser.

## Fiches et règles

Chaque joueur dispose d’une fiche associée à un personnage. Le jeu comprend des équipements, des compétences et des sorts, décrits dans des catalogues dédiés. Le système sera assez formalisé pour automatiser certaines actions tout en laissant au MJ la possibilité d’arbitrer.

## Connexion

Le jeu se déroule online. Une interruption réseau doit être visible et suspendre les nouvelles actions de jeu. Le retour en ligne doit récupérer l’état partagé avant de réactiver les commandes. Les propriétés offline du CRDT ne définissent pas une fonctionnalité du produit.

## Périmètre du socle

Ce premier dossier prépare l’organisation, les conventions et les intégrations techniques. Il ne contient pas encore de système de règles jouable, d’éditeur de cartes, de moteur cinématique ni de stockage de campagnes opérationnel.
