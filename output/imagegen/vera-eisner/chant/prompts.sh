#!/usr/bin/env bash
# Vera Eisner chante — huit images 16:9, identité reprise des portraits « sobre ».
# Usage : prompts.sh [chant|pianiste|concert|club|mouvement|pianiste-mouvement|salle (avant l'entrée de la chanteuse)] (sans argument : tout)
ONLY="${1:-all}"
want() { [ "$ONLY" = all ] || [ "$ONLY" = "$1" ]; }
cd "$(dirname "$0")/../../../.."
SCRIPT="$HOME/.claude/skills/codex-imagegen/codex-imagegen.sh"
DIR="output/imagegen/vera-eisner"
REFS=("$DIR/vera-eisner-sobre-4.png" "$DIR/vera-eisner-sobre-2.png")

REFERENCE="Image 1 and image 2 show the same woman, Vera Eisner: keep exactly her face, hair, makeup, outfit and the illustration style. Create a new composition and a new pose; do not copy the framing of the references."

CHARACTER="Vera Eisner, 34, strikingly beautiful, elegant, reserved and mysterious: refined oval face, high delicate cheekbones, large pale grey eyes, discreet makeup, dark oxblood-red lipstick, a thin faint scar at the left corner of the upper lip. Simple, sleek, straight platinum blonde hair just above the shoulders, side part, tucked behind one ear. Black tailored suit with sharp structured shoulders and a high stand collar lined in red silk, buttoned up to the neck, long black silk gloves, a single pearl earring. Calm, poised, melancholic; not seductive, not sultry, no smile."

PIANIST="The pianist: a gaunt, tall dark-skinned man in his late forties, shaved head with a fine silver neural lattice set into the scalp, opaque pearl-white cybernetic eyes, hollow cheeks, serene and absorbed. Both forearms replaced by slender black-and-chrome cybernetic arms ending in long, elegant multi-jointed fingers, too many joints, impossibly precise; thin cables run from his spine into the piano. Worn dark velvet tuxedo jacket with the sleeves cut off at the elbows, open white shirt, loose black bow tie. Clearly human, but modified to play the piano in an inhuman way."

BAND="Behind her on a small stage, a black grand piano and a small jazz band: the cybernetic pianist described above, an upright bass player and a drummer with brushes, the bassist and drummer are ordinary humans, in dark clothes, half in shadow, faces not the focus. Subtle futuristic touches: slim instruments with faint glowing inlays, a translucent drum kit, a retro-futuristic chrome microphone. An intimate cyberpunk club, rain-streaked window with distant neon, the room beyond lost in darkness."

STYLE="Dark cyberpunk illustration: fine ink outlines and cross-hatching, painted volumes, natural face proportions, deep black and burgundy shadows, red key light with turquoise accents. Wide landscape composition, 16:9, important content kept in the central horizontal band so the top and bottom can be cropped. No text, no letters, no logos, no watermark, no frame."

POSES=(
"She sings at a chrome microphone on a stand, both gloved hands resting on it, eyes half closed, centered in a single red spotlight. Medium shot, eye level, straight-on."
"She leans back against the curve of the grand piano while singing, the pianist playing just behind her shoulder, her gaze drifting past the viewer. Three-quarter view, medium shot."
"She sits on a tall stool beside the piano, legs crossed, a microphone on a low stand in front of her, singing softly, one gloved hand resting on her knee. Medium-wide shot, slightly from the side."
"She walks slowly across the stage holding a handheld microphone, its cable trailing behind her, looking straight at the viewer as she sings. Medium-wide shot, eye level."
"Profile view, she sings very close to the microphone, one gloved hand raised in a small restrained gesture, a red spotlight halo around her, the bassist softly blurred behind. Medium close-up."
"Wide shot from the back of the club: empty tables and chairs in dark foreground, the small stage glowing far away, she sings in the spotlight with the band around her."
"Low angle from the stage floor, she tilts the microphone stand toward her and sings upward, stage lights and the band rising behind her. Medium shot."
"A quiet moment between verses: microphone lowered, she turns halfway toward the pianist and listens to his solo, the drummer and bassist watching. Medium-wide shot, three-quarter rear view of her shoulders with her face in profile."
)

want chant && for i in "${!POSES[@]}"; do
  bash "$SCRIPT" "$REFERENCE $CHARACTER ${POSES[$i]} $PIANIST $BAND $STYLE" "$DIR/chant/vera-chant-$((i+1)).png" "${REFS[@]}" </dev/null &
done

PIANO_REF="Image 1 and image 2 show the singer Vera Eisner: use them for the illustration style and, when she appears, keep exactly her face, hair and outfit. Do not copy their framing."
PIANO=(
"He plays a black grand piano on a small club stage, head tilted back, eyes glowing faintly, his cybernetic hands a blur of motion over the keys, motion trails and tiny turquoise sparks above the keyboard. In the soft-focus background, Vera Eisner from image 1 and image 2 sings at a chrome microphone. The club room is empty and dark. Medium shot, three-quarter front view."
"Close side view of his hands and face at the keyboard: the long multi-jointed chrome fingers spread impossibly wide across the keys, slim auxiliary hands unfolding from his forearms to play the upper register at the same time, cables from his spine plugged into the open piano. Setting: the same dim cyberpunk jazz club stage, dark red velvet curtains and a rain-streaked window with distant neon behind him, no landscape. Concentration, a bead of sweat on his temple. Medium close-up, low angle along the keyboard."
)
want pianiste && for i in "${!PIANO[@]}"; do
  bash "$SCRIPT" "$PIANO_REF $PIANIST ${PIANO[$i]} $STYLE" "$DIR/chant/pianiste-$((i+1))b.png" "${REFS[@]}" </dev/null &
done

CONCERT_STAGE="Concert lighting: hard spotlights, haze and light beams, deep darkness around her. The band behind her is only suggested by out-of-focus dark silhouettes and blurred glints, never readable."
CONCERT=(
"Extreme close-up of her face, slightly off-center: eyes closed, brow faintly tensed, lips parted on a long held note, the chrome microphone grille almost touching her lips, eyes glistening but no tears falling. A single hard red spotlight from above, everything else black. Raw emotion held back."
"Close-up at chest height: both gloved hands wrapped around the microphone, her head bowed toward it as if in prayer, forehead almost touching the grille, eyes closed, hair falling forward across one cheek, a turquoise rim light from behind."
"Medium close-up, three-quarter front view: she stands straight and sings looking directly into the lens with heavy, glistening eyes, one gloved hand hanging open at her side. Red front light, a turquoise rim on her hair."
"Waist-up, low angle: she has lifted the microphone off its stand and holds it close in her right hand, her left gloved hand pressed flat over her heart, chin raised toward the light, beams cutting through the haze above her."
"Wide shot from the back of the dark room: she stands alone at the center of a large empty stage, a small figure in a single narrow cone of light, microphone stand before her, the rest of the stage swallowed by darkness and haze. Loneliness."
"Very wide side view: she stands at the far edge of the stage in profile, singing toward the dark, a long shadow stretching behind her across the polished floor, a thin spotlight as the only light, the room around her vast, black and empty. Solitude."
)
want concert && for i in "${!CONCERT[@]}"; do
  bash "$SCRIPT" "$REFERENCE $CHARACTER ${CONCERT[$i]} $CONCERT_STAGE $STYLE" "$DIR/chant/concert-$((i+1)).png" "${REFS[@]}" </dev/null &
done

CLUB_REFS=("$DIR/chant/vera-chant-1.png" "$DIR/chant/vera-chant-6.png")
CLUB_REF="Image 1 and image 2 show the same club, band and singer: keep the musicians' faces, the singer's look, the club decor and the illustration style. Create a new composition; do not copy the framing of the references."
CROWD="About fifteen corporate executives in sharp dark suits, men and women of varied ages and ethnicities, discreet glowing lapel pins, cocktails in hand, seated at small round tables with red lamps or standing at the bar, listening in hushed elegance. A few slender humanoid robot waiters with smooth porcelain-white faceless heads and black waistcoats glide between the tables carrying silver trays."
BAR="A refined cocktail bar: a long polished black marble counter, backlit shelves of crystal bottles glowing amber and turquoise, a bartender in a white jacket shaking a cocktail."
CLUB=(
"The upright bass player from image 1: medium shot, he plays with eyes closed, fingers sliding on the neck, turquoise glowing inlays along the instrument, red stage light, the singer only a blurred shape far behind him."
"The drummer from image 1: medium shot at his translucent glowing drum kit, brushes sweeping the snare, light streaking through the transparent shells, a faint haze, the rest of the band blurred around him."
"Wide view of the cocktail bar from afar, seen from a dim corner of the club: $BAR $CROWD Far in the background, the small stage glows with the singer and the band."
"Wide view of the audience seen from the stage, over the singer's soft-focus shoulder and the edge of the microphone: $CROWD The cocktail bar glows at the back of the room."
)
want club && for i in "${!CLUB[@]}"; do
  bash "$SCRIPT" "$CLUB_REF ${CLUB[$i]} $STYLE" "$DIR/chant/club-$((i+1)).png" "${CLUB_REFS[@]}" </dev/null &
done

MOTION="Strong sense of movement: motion blur on her hands and hair, fabric swinging, slightly tilted camera, dynamic diagonal composition, the moment caught mid-gesture. Concert lighting with hard spotlights and haze. The background is dark, out of focus and low contrast, barely visible; she is the only sharp subject."
ROBOT="a slender humanoid robot waiter with a smooth porcelain-white faceless head and a black waistcoat"
MOUVEMENT=(
"She spins half a turn away from the microphone stand, her hair and the hem of her jacket swinging out, one gloved hand trailing in a blur. Barely visible behind her: the chrome hands of the cybernetic pianist glinting at the grand piano."
"She strides to the very edge of the stage, dragging the tilted microphone stand with her, the cable whipping across the floor, singing hard toward the room. Barely visible behind her: the dark silhouette of the upright bass player."
"She throws her head back on a high note, hair flying, one arm flung out to the side with gloved fingers spread wide, light beams crossing above her. Barely visible behind her: the glint of the drummer's cymbals in the darkness."
"She walks down the stage steps into the room, mid-stride, a handheld microphone close to her lips, eyes on someone in the crowd. Barely visible around her: blurred silhouettes of corporate executives in dark suits at small tables with red lamps."
"Tracking shot: she sings while gliding between the tables, passing $ROBOT who carries a tray of cocktails in the soft-focus foreground, her figure sharp, her gaze lost in the song."
"She leans far back against the curve of the grand piano, one gloved hand sliding along its glossy lid, eyes closed, hair falling back, the microphone held close in her other hand. Barely visible behind her: the hunched shadow of the pianist."
"Sharp accusing gesture: she snaps her arm forward and points into the audience, the microphone cable swinging, her face hard and wounded. Barely visible in the distance: a blurred man in a suit standing alone at the bar."
"She turns sharply toward the back of the room, hair whipping across her face, the microphone pressed to her lips, singing to no one. Barely visible far behind: the glowing cocktail bar with backlit crystal bottles and a bartender in a white jacket."
)
want mouvement && for i in "${!MOUVEMENT[@]}"; do
  bash "$SCRIPT" "$REFERENCE $CHARACTER ${MOUVEMENT[$i]} $MOTION $STYLE" "$DIR/chant/mouvement-$((i+1)).png" "${REFS[@]}" </dev/null &
done

PIANIST_REFS=("$DIR/chant/pianiste-1b.png" "$DIR/chant/pianiste-2b.png")
PIANIST_REF="Image 1 and image 2 show the same cybernetic pianist: keep exactly his face, scalp lattice, eyes, cybernetic arms, clothes, the club decor and the illustration style. Create a new composition; do not copy the framing of the references."
PLAYING="He is clearly playing hard, not posing: keys visibly pressed down below the level of the others, fingers caught mid-strike, motion blur and ghosted afterimages on the fastest fingers, his body moving with the music. Dim cyberpunk jazz club, red velvet curtains, haze, red key light with turquoise sparks."
PIANO_MOUVEMENT=(
"Overhead shot looking straight down on the keyboard: his two chrome hands and the two slim auxiliary hands spread across the whole keyboard at once, dozens of keys pressed down in a wave, fingertips blurred mid-strike with trailing afterimages."
"Side view: he leans hard into the keyboard, shoulders hunched, head jerking with the rhythm, both hands a blurred streak racing from the low to the high register, keys sinking in a rippling line, drops of sweat flying from his brow."
"View from inside the open grand piano: in the sharp foreground, felt hammers striking the strings, strings vibrating with a faint turquoise glow; behind, out of focus, his concentrated face and his blurred hands pounding the keys."
"His left hand crosses over the right to slam a chord high on the keyboard, keys driven down hard, sparks bursting from the joints of the chrome fingers, his torso twisted with the motion and the velvet jacket swinging open."
"Low angle at keyboard level: close-up of the multi-jointed chrome fingertips hammering the keys, keys deep in their travel, metal joints flexing, motion blur; above them his face, eyes glowing, mouth open as if humming the melody."
"At the climax he rises from the bench and plays standing, leaning over the keyboard, the bench pushed back, the cables from his spine pulled taut, both hands blurred in a furious run. In the dark distance, barely visible, the blonde singer watches."
)
want pianiste-mouvement && for i in "${!PIANO_MOUVEMENT[@]}"; do
  bash "$SCRIPT" "$PIANIST_REF $PIANIST ${PIANO_MOUVEMENT[$i]} $PLAYING $STYLE" "$DIR/chant/pianiste-mouvement-$((i+1)).png" "${PIANIST_REFS[@]}" </dev/null &
done

SALLE_REFS=("$DIR/chant/club-3.png" "$DIR/chant/pianiste-mouvement-3.png")
SALLE_REF="Image 1 shows the club: keep its decor, the fancy cocktail bar, the corporate crowd, the robot waiters and the band on stage. Image 2 shows the cybernetic pianist and the rendering quality to match. Same illustration style, lighting and palette; create a new viewpoint and composition, do not copy the framing of the references."
ROOM="A fancy cyberpunk jazz club: curved walls with red neon trim, tall windows streaked with rain and distant turquoise neon, small round tables with red lamps, deep red velvet armchairs, a long polished black marble cocktail bar with backlit crystal bottles glowing amber and turquoise and a bartender in a white jacket. About fifteen to twenty corporate executives in sharp dark suits, men and women of varied ages and ethnicities, discreet glowing lapel pins, cocktails in hand. A few slender humanoid robot waiters with smooth porcelain-white faceless heads and black waistcoats carrying silver trays. At the back, small and far away on the stage: the band warming up before the show, the cybernetic pianist at a black grand piano, an upright bass player and a drummer; at the center of the stage an empty chrome microphone stand waits in a dim red spotlight. The singer has not come on stage yet: nobody stands at the microphone."
SALLE=(
"View from the entrance at the top of a few marble steps: the whole room spreads out below, the cocktail bar running along the left wall, the tables filling the floor, the stage glowing at the far end."
"View from behind the bar, over the bartender's shoulder as he pours a glowing cocktail into a coupe in the sharp foreground: executives leaning on the counter, the busy room beyond, the stage at the back."
"High diagonal view from a dark mezzanine balcony with a brass railing in the foreground: the tables and the robot waiters' paths below, the long glowing bar on one side, the stage far at the end of the room."
"Eye-level view from a velvet booth: in the foreground, two executives in hushed conversation slide a small glowing data chip across their table between two cocktails; behind them the crowded room, the bar, and the band at the back."
)
want salle && for i in "${!SALLE[@]}"; do
  bash "$SCRIPT" "$SALLE_REF ${SALLE[$i]} $ROOM $STYLE" "$DIR/chant/salle-attente-$((i+1)).png" "${SALLE_REFS[@]}" </dev/null &
done
wait
