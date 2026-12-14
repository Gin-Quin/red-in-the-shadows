#!/usr/bin/env bash
# Génère une planche de décor depuis docs/art/decor-prop-prompts.json, puis la découpe.
# Usage : generate.sh <sheet-id>   (découpe seule : CUT_ONLY=1)
set -euo pipefail
cd "$(dirname "$0")"
gen="$HOME/.claude/skills/codex-imagegen/codex-imagegen.sh"
manifest=../../docs/art/decor-prop-prompts.json
sheet=$1
kind=$(jq -r --arg s "$sheet" '.sheets[] | select(.id == $s) | .kind // "prop"' "$manifest")
ids=$(jq -r --arg s "$sheet" '.sheets[] | select(.id == $s) | .items[].id' "$manifest")
mkdir -p "$sheet"
if [[ -z ${CUT_ONLY:-} ]]; then
  refs=("../cartes/essai-grille/peinte-v2.png")
  # La planche pilote fixe le rendu des objets.
  [[ $kind == prop && $sheet != common ]] && refs+=("common/sheet.png")
  # Les portes reprennent le gabarit de la première planche de portes.
  [[ $kind == structure && $sheet != doors-1 ]] && refs+=("doors-1/sheet.png")
  prompt=$(jq -r --arg s "$sheet" --arg k "$kind" --argjson two "$([[ ${#refs[@]} == 2 ]] && echo true || echo false)" '
    (if $k == "structure" then .structureStyle else .style end) as $style |
    .sheets[] | select(.id == $s) |
    $style + (if $two and $k == "prop" then "\nImage 2 is an earlier sheet of this same series: match its rendering, detail level, object scale, magenta background and layout exactly, with new objects." elif $two then "\nImage 2 shows finished wall-sized door pieces of this same series: every piece must match their exact size and proportions on the sheet, their camera, dark caps and painting style." else "" end) +
    "\n\nTheme: " + .name + ". In cell order:\n" +
    ([.items | to_entries[] | "\(.key + 1). \(.value.subject)"] | join("\n"))' "$manifest")
  bash "$gen" "$prompt" "$sheet/sheet.png" "${refs[@]}" </dev/null >"$sheet/log.txt" 2>&1
fi
read -r w h < <(magick identify -format '%w %h\n' "$sheet/sheet.png")
cw=$((w / 4)); ch=$((h / 4))
# Objets détachés par les bandes de magenta vides ; grille 4 × 4 si le compte ne tombe pas juste, et toujours pour les portes, régulières.
boxes=()
if [[ $kind == prop ]]; then
  while read -r box; do boxes+=("$box"); done < <(bun boxes.ts "$sheet/sheet.png")
  (( ${#boxes[@]} == $(wc -w <<<"$ids") )) || { echo "grille fixe pour $sheet (${#boxes[@]} pièces détectées)"; boxes=(); }
fi
i=0
for id in $ids; do
  x=$(( (i % 4) * cw )); y=$(( (i / 4) * ch ))
  # Fond magenta transparent ; tout reliquat rose (verre, vapeur, liseré) ramené au neutre.
  magick "$sheet/sheet.png" -crop "${boxes[$i]:-${cw}x${ch}+${x}+${y}}" +repage \
    -alpha set -fuzz 30% -transparent "#FF00FF" \
    -channel RB -fx "u - max(0, min(r, b) - g)" +channel \
    -channel A -morphology Erode Disk:1 +channel \
    -trim +repage "PNG32:$sheet/$id.png"
  i=$((i + 1))
done
# Aperçu sur fond sombre, dans l’ordre du manifeste.
files=(); for id in $ids; do files+=("$sheet/$id.png"); done
magick montage -font /System/Library/Fonts/Supplemental/Arial.ttf -label "" "${files[@]}" \
  -background '#15171b' -geometry 200x200+8+8 -tile 4x "$sheet/apercu.png"
echo "OK $sheet"
