# Décisions et questions ouvertes

## Décisions prises

| Sujet                    | Décision                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nom                      | Red in the Shadows                                                                                                                                                        |
| UI                       | Voby en TSX                                                                                                                                                               |
| Langage et outillage     | TypeScript et Bun                                                                                                                                                         |
| Backend collaboratif     | Pulsify Cloud                                                                                                                                                             |
| Authentification         | Better Auth, données dans Cloudflare D1                                                                                                                                   |
| Campagnes et scénarios   | Création et édition depuis l’application                                                                                                                                  |
| Assets de jeu            | R2 pour les fichiers, catalogue D1, références Pulsify ; rattachement par campagne ou scénario                                                                            |
| Runtime principal        | Bun full stack, bundler natif                                                                                                                                             |
| Accès D1                 | Worker Cloudflare isolé, proxy même origine depuis Bun                                                                                                                    |
| Réseau                   | Jeu online, pas de fonctionnalité offline prévue                                                                                                                          |
| Autorité de jeu          | MJ tout-puissant dans sa campagne, joueurs avec actions autorisées                                                                                                        |
| Documentation du système | Livre des règles en chapitres Markdown (`content/rulebook/`), source de vérité, affiché par l’application                                                                 |
| Accès                    | Livre des règles et fiche vierge publics ; tout le reste exige une session                                                                                                |
| Fiche de personnage      | Verticale, emplacements par partie du corps autour d’une silhouette, taille d’emplacement unique, sac à dos de 9 objets                                                   |
| Système de jeu           | Squelette v1 : 7 attributs, d6, 2 actions par tour, fatigue sans mana, progression en XP, cartes sans classe ni pioche (voir [le livre des règles](../content/README.md)) |

## Choix provisoires du socle

- Email et mot de passe pour tester les comptes ; le contrôle des inscriptions reste à préciser.
- Monorepo léger avec deux applications et deux packages partagés.
- Wrangler lancé par Bun, avec Node comme runtime interne obligatoire du CLI. Forcer Wrangler sous Bun fait échouer la génération des types Cloudflare.
- Aucun moteur graphique, format de carte ou bibliothèque d’animation imposé à ce stade.

## À définir avec le créateur

- Univers, ton et limites narratives.
- Règles en discussion : grille d’argent de départ.
- Chapitre Véhicules : règles et valeurs rédigées comme proposition à la demande du créateur, en attente de sa relecture.
- Valeurs : gains d’XP, métatypes, limites de cartes, difficultés hors combat.
- Règles détaillées du piratage.
- Équipements, compétences, sorts et conditions.
- Taille du groupe, nombre de campagnes et format des invitations.
- Grille, dimensions des tiles, caméra, visibilité, mouvement et contrôle des tokens.
- Scènes cinématiques : images, animations, vidéo, audio et synchronisation temporelle.
- Réutilisation des scénarios entre campagnes et droits de création d’assets des joueurs.
- Différences entre les informations publiques d’une fiche et ses données privées.
- Hébergement du serveur Bun, domaine, projet Pulsify, base D1 et bucket R2 de production.

Ces points ne bloquent pas le rangement initial. Ils devront être tranchés avant l’implémentation des fonctionnalités concernées.
