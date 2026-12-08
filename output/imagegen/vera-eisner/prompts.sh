#!/usr/bin/env bash
# Vera Eisner — quatre portraits, même personnage, même style que la fiche.
cd "$(dirname "$0")/../../.."
SCRIPT="$HOME/.claude/skills/codex-imagegen/codex-imagegen.sh"
REF="output/imagegen/vera-eisner/style-ref.png"

STYLE="Use image 1 only as the style reference, never for identity, pose or outfit. Dark cyberpunk illustration: fine ink outlines and cross-hatching, painted volumes, natural face proportions, deep black and burgundy shadows, red key light with turquoise accents, a softer warm light on her face. Vertical portrait, 2:3. No text, no letters, no logos, no watermark, no frame."

CHARACTER="Vera Eisner, a German corporate executive aged 34, vice-president of acquisitions of a megacorporation. Strikingly beautiful, elegant, reserved and mysterious, impeccably well-kept, smooth flawless skin, no wrinkles. Classic film-star beauty: refined oval face, high delicate cheekbones, soft feminine jawline, small straight nose, large luminous pale grey eyes with long lashes, discreet refined makeup, a calm direct gaze, gently arched eyebrows, harmonious features. A thin faint scar at the left corner of the upper lip, the only flaw she keeps. Simple, sleek, straight platinum blonde hair falling just above the shoulders, a natural side part, tucked behind one ear, no volume, no curls. Pale skin, dark oxblood-red lipstick. Black tailored suit with sharp structured shoulders and a high stand collar lined in red silk, buttoned up to the neck, no cleavage, a faint iridescent weave in the fabric, long black silk gloves, a single pearl earring on one ear only. No visible cybernetics: she is fully human, elegant and severe. Expression: calm, poised and enigmatic, a quiet charisma; not seductive, not sultry, not cruel, not scheming; soft eyes that keep a hint of melancholy. A quiet sadness of someone who has lost too much."

SCENES=(
"Standing at the floor-to-ceiling window of her office on the ninetieth floor at night, acid rain streaking the glass, a vertical city of neon towers far below. Three-quarter rear view: she turns her head over her shoulder toward the viewer, a glass of amber liquor held loosely in a gloved hand. Lips relaxed, no smile. Eye-level view."
"Singing alone on a small stage in an empty piano bar, close to a slim futuristic microphone, eyes softly open toward the viewer, a tender, melancholic expression as she sings, no smile, one gloved hand resting on the lid of a black grand piano. A single red spotlight, empty chairs and tables lost in shadow, a faint turquoise glow from a distant bar. Framed from the waist up, seen slightly from below, three-quarter front view."
"Seated in the back of a luxury car at night, rain-streaked window beside her, red and turquoise neon reflections sliding across her face. A blank glowing glass tablet rests on her lap, no readable text. She looks out at the viewer with a faint, enigmatic smile. Seen from the opposite seat, face turning from profile to three-quarter."
"Tight close-up, head and shoulders, straight-on view. She is slowly pulling off one black silk glove, looking at the viewer with soft, sad eyes, lips closed, no smile, head tilted a little, chin level. Dark background with blurred red neon."
)

for i in "${!SCENES[@]}"; do
  bash "$SCRIPT" "$CHARACTER ${SCENES[$i]} $STYLE" "output/imagegen/vera-eisner/vera-eisner-sobre-$((i+1)).png" "$REF" </dev/null &
done
wait
