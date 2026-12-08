# Console de dés

Depuis la racine du dépôt, lancer `bun install`, puis `bun run dice:lab`. Ouvrir <http://127.0.0.1:4317/>. La variable `DICE_LAB_PORT` permet de choisir un autre port.

L’application Voby possède son propre serveur Bun. Le plateau Three.js rejoue une simulation locale de corps rigides cannon-es avec collisions entre les dés, le sol et les bords. Chaque d6 est tiré uniformément par le générateur du jeu. Avant la première image, le simulateur oriente les gravures pour que la face tirée arrive en haut. Si un dé se coince sur une arête, les dés se remettent à plat. La préférence système de réduction des animations affiche directement le résultat.

Le seuil de 1+ à 6+ s’applique aux dés de base. Les dés d’effets et de pouvoir utilisent le barème fixe du livre. Le journal conserve les douze derniers jets de la session. La réserve accepte jusqu’à 24 dés pour la lisibilité du prototype.

`bun test apps/dice-lab` vérifie les faces, le décompte et la simulation physique.
