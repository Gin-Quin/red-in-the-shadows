# Feuille de route

## 0 — Socle

- [x] Workspaces Bun, TypeScript strict et Voby TSX.
- [x] Serveur full stack, scripts de build, formatage et vérification.
- [x] Configuration backend Better Auth + D1 locale.
- [x] Relier les écrans de connexion et d’inscription au backend.
- [x] Fabrique de connecteur Pulsify et émission de jetons depuis une session.
- [x] Structure des règles et catalogues, modèles documentaires de campagne.
- [x] Livre des règles public dans l’application (`/regles`).
- [x] Onglets connectés « Mes campagnes » (`/`, vide tant que leurs tables n’existent pas) et « Mes scénarios » (`/scenarios`).
- [x] Décision de stockage R2 pour les assets par campagne et scénario.
- [ ] Configurer le projet Pulsify hébergé et les ressources de production.

## 1 — Une première table à plusieurs

- [ ] Créer une campagne et son affiliation MJ côté serveur.
- [x] Créer et éditer les scénarios depuis l’application : scènes typées, titre et notes du MJ.
- [x] Éditer une scène cinématique : plans (images avec caméra, vidéos) et musique de fond, envoyés dans R2.
- [x] Éditer les niveaux d’une scène de combat (grille, hauteurs, éléments) et en faire le rendu (OpenAI).
- [x] Placer départs des joueurs et créatures sur la carte de combat.
- [ ] Éditer le contenu des scènes de carte (image et points d’intérêt).
- [ ] Mettre en place R2, le catalogue D1 et les permissions des assets.
- [ ] Créer/importer les assets depuis l’application, les rattacher à une campagne ou un scénario et les référencer dans Pulsify.
- [ ] Inviter les amis et attribuer les rôles ; créer les grants Pulsify.
- [ ] Ouvrir une table commune et afficher la présence.
- [ ] Synchroniser une scène active entre deux navigateurs.
- [ ] Gérer coupure, reconnexion, expiration de session et changement de compte.
- [ ] Vérifier qu’un joueur ne peut ni changer la scène ni lire les documents MJ.

Critère : un MJ et deux comptes joueurs rejoignent la même campagne ; le MJ change la scène pour tous et aucun joueur ne peut modifier les commandes réservées.

## 2 — Scènes tactiques

- [x] Afficher une carte composée de tiles et plusieurs tokens.
- [x] Donner au MJ placement, déplacement et édition des entités (aperçu local).
- [x] Moteur de combat : initiative, actions et réaction, déplacement, attaques, éclairs, états, soins, invocations.
- [ ] Automatiser les techniques restantes, réactions de technique, parade, sets d’armes, Lourd, rafales, zones en ligne, ligne de vue et couvert.
- [ ] Autoriser une interaction de joueur sur son token selon les règles définies.
- [ ] Formaliser caméra partagée, sélection, visibilité et éventuel brouillard.

Critère : une modification de carte apparaît sur les autres écrans et un joueur ne peut pas déplacer une entité sans autorisation.

## 3 — Fiches et règles

- [x] Rassembler le système dans le livre des règles (`content/rulebook/`) ; valeurs encore à valider par le créateur.
- [x] Dessiner la fiche de personnage vierge (`/fiche`).
- [ ] Définir le modèle complet de fiche et les ressources.
- [ ] Remplir équipements, compétences et sorts.
- [ ] Convertir les définitions validées en données TS avec identifiants stables.
- [ ] Ajouter le moteur de résolution et des tests sur les règles retenues.
- [ ] Permettre au MJ les corrections avec journal d’événements.

Critère : un joueur peut consulter sa fiche et exécuter une action définie ; son résultat est cohérent pour tous et peut être corrigé par le MJ.

## 4 — Mise en scène cinématique

- [x] Définir le format d’une séquence et ses médias.
- [ ] Déclencher, faire progresser, interrompre et reprendre depuis l’interface MJ.
- [ ] Reprendre l’étape correcte pour un joueur qui rejoint en retard.
- [ ] Revenir à la scène tactique sans perdre son état.

## 5 — Première séance jouable

- [ ] Préparer une aventure courte et ses assets.
- [ ] Vérifier les permissions avec de vrais comptes distincts.
- [ ] Tester retards réseau, reconnexion et reprise de séance.
- [ ] Définir sauvegardes, restauration et déploiement des deux services.
- [ ] Jouer une séance avec les amis et noter les points de friction.
