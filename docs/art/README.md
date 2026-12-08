# Illustrations des cartes et du bestiaire

Les images sont produites par lots, puis enregistrées en WebP dans [content/rulebook/images/](../../content/rulebook/images/). Chaque manifeste associe les identifiants du livre à des cases, de gauche à droite puis de haut en bas. Le rendu utilise directement ces atlas comme arrière-plans CSS, sans charger un fichier par carte.

[Parcourir toutes les planches et leur contenu](atlas-index.md).

| Contenu              | Illustrations                | Planches | Manifeste                                                                 | Prompts                                   |
| -------------------- | ---------------------------- | -------- | ------------------------------------------------------------------------- | ----------------------------------------- |
| Techniques           | 87 icônes sur 87 cartes      | 11       | [technique-icons.json](../../content/rulebook/technique-icons.json)       | [Prompts](technique-icon-prompts.json)    |
| Équipement           | 101 icônes sur 101 cartes    | 10       | [equipment-icons.json](../../content/rulebook/equipment-icons.json)       | [Prompts](equipment-icon-prompts.json)    |
| Sorts et invocations | 63 icônes                    | 7        | [spell-icons.json](../../content/rulebook/spell-icons.json)               | [Prompts](spell-icon-prompts.json)        |
| Hacking              | 24 scripts sur 25, 2 gadgets | 3        | [hacking-icons.json](../../content/rulebook/hacking-icons.json)           | [Prompts](hacking-icon-prompts.json)      |
| Cyberware            | 33 icônes                    | 6        | [cyberware-icons.json](../../content/rulebook/cyberware-icons.json)       | [Prompts](cyberware-icon-prompts.json)    |
| Véhicules            | 12 icônes                    | 2        | [vehicle-icons.json](../../content/rulebook/vehicle-icons.json)           | [Prompts](vehicle-icon-prompts.json)      |
| Bestiaire            | 73 grands portraits          | 19       | [bestiary-portraits.json](../../content/rulebook/bestiary-portraits.json) | [Prompts](bestiary-portrait-prompts.json) |
| Métatypes            | 5 portraits                  | 5        | —                                                                         | [Prompts](metatype-portrait-prompts.json) |

## Icônes

L’[icône du Nyuan](../../apps/web/src/assets/icons/nyuan.png) est la première variante retenue, pour les usages graphiques. Dans le livre de règles et l’interface de jeu, les montants s’écrivent avec le caractère ¥ après le nombre.

Palette commune aux techniques : ivoire et argent sur fond charbon, accents rouges et touches cyan. Les grilles comptent entre 4 et 16 cases ; les cases finales inutilisées sont vides. Les icônes sont décoratives et le nom de la carte reste affiché en texte.

Les invocations ont leur propre icône dans le chapitre Magie et un portrait détaillé dans le bestiaire. Les deux rendus sont associés au chapitre et à l’identifiant ; ils ne se remplacent pas mutuellement.

## Portraits

Les portraits sont regroupés par quatre, dans une grille de deux colonnes et deux rangées ; la dernière planche contient un seul portrait. Les fiches les affichent jusqu’à 18 rem de large, au format vertical, et au-dessus du texte sur les petits écrans.

Le style des portraits prend directement pour référence [le personnage de la fiche](../../apps/web/src/assets/sheet-figure.webp) : dessin cyberpunk sombre, contours fins et hachures, volumes peints, visages dessinés aux proportions naturelles, ombres noires et bordeaux, lumière rouge et accents turquoise. La référence sert au style, sans recopier l’identité ni la pose du personnage. Les humains portent des vêtements et des accessoires clairement futuristes ; les uniformes évitent les insignes et les coupes de la police américaine contemporaine.

Les visages, âges, coiffures, carnations, silhouettes et vêtements sont distincts. Chaque personnage a sa propre composition : orientation, posture, cadrage, action et décor, avec des angles naturels. Les quatre elfes ont des anatomies de visage décrites séparément, sans visage générique commun. Les premières planches ont été reprises pour appliquer ces consignes ; le manifeste indique les versions retenues. Les variantes antérieures restent conservées sans être utilisées.

Les cinq métatypes ont chacun un portrait paysage 3:2 (`metatype-*.webp`, 1080 × 720), affiché à droite de sa description dans la section [Métatype](../../content/rulebook/creation.md) de la création. Le [portrait original de l’elfe](../../output/imagegen/metatypes/metatype-elfe.png) sert de référence aux quatre autres illustrations et au portrait en buste de l’elfe qui figure dans le livre. La section `redraw` du [fichier de prompts](metatype-portrait-prompts.json) décrit les portraits réalisés avec l’outil intégré ImageGen.

Le manifeste conserve aussi les dimensions mesurées des planches de portraits. Chaque fiche utilise le ratio réel de sa case : les images ne sont pas étirées si le générateur fournit un format différent du format demandé.

## Génération et limites

L’outil intégré `image_gen` a produit les planches. Après autorisation, le CLI du skill imagegen, avec `gpt-image-2`, a produit la planche d’armes de corps à corps `equipment-melee.webp`. Les PNG originaux de l’outil intégré restent dans le dossier de génération de Codex ; la sortie du CLI est conservée dans `output/imagegen/`. Les fichiers consommés par le livre sont dans le dépôt, en WebP de qualité 88. Aucune clé API n’est enregistrée dans le dépôt. Les deux planches de véhicules et la couverture du chapitre viennent du CLI Codex, lancé par `output/imagegen/vehicules/generate.sh` depuis leur fichier de prompts.

Les 21 armes à feu et arbalètes de `equipment-sidearms.webp` et `equipment-longarms.webp` ont d’abord été refusées par le système de sécurité (catégorie `illicit`). Elles ont été générées ensuite avec le CLI Codex, en image-edit à partir d’un extrait de `equipment-melee.webp` comme référence de style, et décrites comme des armes de science-fiction stylisées, sans vocabulaire militaire (lunette, bipied, « tactique ») : planches 2 × 2 ou images seules, puis assemblées en grilles de 4 × 3 cases de 384 px par `output/imagegen/armes/assemble.sh`. Les prompts réellement utilisés sont dans le même dossier. L’arbalète tactique n’est passée que dans une planche mêlée à d’autres objets. Les 20 techniques passives du chapitre Techniques sont illustrées par `techniques-passive-1.webp` et `techniques-passive-2.webp`, générées avec l’outil intégré `image_gen` à partir du style de `techniques-stealth.webp`. Les 21 techniques magiques sont illustrées dans le chapitre Magie. Les planches `magic-techniques.webp` et `magic-adepts.webp` viennent du CLI Codex. L’outil intégré a produit `magic-adept-actions.webp` pour Mue du serpent, Pas rémanent et Talon du tonnerre. L’icône du script `blind-spot` (Angle mort) reste à générer dans la neuvième case, encore vide, de `hacking-backdoor.webp` ; elle figure dans le même suivi. Les tests vérifient que chaque carte est soit illustrée, soit explicitement listée dans ce suivi.

Ces images illustrent les règles communes. Elles sont indépendantes des futurs assets de scénarios ou de campagnes.

## Direction artistique 3D

La [cour de fret Azuma-7](../../output/cartes/azuma-7/apercu.png) et [ses personnages](../../output/miniatures/apercu.png) servent de référence pour les prochains modèles. L’acier bleui porte des rayures, le béton humide reprend les couleurs des enseignes, et les matières sombres gardent des arêtes lisibles à l’échelle d’une case. Réserver les accents émissifs aux sources identifiables, comme une visière, des braises ou un tube de néon.

Les personnages et les caisses ont leur pivot au sol. Le marqueur néon d’une unité appartient à l’affichage de la carte. La vue tactique aligne les axes du sol avec les bords de l’écran et compense le raccourcissement dû à la plongée. Les caméras orthographiques des GLB Azuma-7 sont cadrées pour un rendu 16:10. Si le canevas Three.js change de proportions, conserver la largeur du cadre et régler sa demi-hauteur à `right * (hauteur / largeur) * sin(inclinaison)`, avec une inclinaison mesurée depuis l’horizontale et un cadre centré. Une case garde ainsi la même taille en pixels sur ses quatre côtés.
