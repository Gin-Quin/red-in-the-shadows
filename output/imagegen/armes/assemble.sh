#!/usr/bin/env bash
# Assemble les planches d’armes à feu (4 × 3 cases de 384 px, comme equipment-melee.webp)
# à partir des générations du CLI Codex : planches 2 × 2 (sheet-*.png) et images seules.
set -euo pipefail
cd "$(dirname "$0")"
images=../../../content/rulebook/images
bg="srgb(4,8,11)" # fond de equipment-melee.webp
# source[:quart 0-3] → case recadrée, agrandie comme les armes de mêlée (≈ 86 % de la case)
cell() {
  local src=${1%%:*} q=${1#*:} crop=""
  if [[ $1 == *:* ]]; then
    local w; w=$(magick "$src" -format '%w' info:); local h=$((w / 2))
    crop="-crop ${h}x${h}+$(((q % 2) * h))+$(((q / 2) * h)) +repage"
  fi
  # Fond de la source : la case reste uniforme autour de l’arme.
  local own; own=$(magick "$src" -format '%[pixel:p{4,4}]' info:)
  # shellcheck disable=SC2086
  magick "$src" $crop -fuzz 9% -trim +repage -resize 330x330 \
    -background "$own" -gravity center -extent 384x384 "$2"
}
sheet() { # sortie, 12 sources (« - » : case vide)
  local out=$1 i=0 rows=() row=()
  shift
  for s in "$@"; do
    if [[ $s == - ]]; then magick -size 384x384 "xc:$bg" "c$i.png"; else cell "$s" "c$i.png"; fi
    i=$((i + 1))
  done
  for r in 0 1 2; do
    magick "c$((r * 4)).png" "c$((r * 4 + 1)).png" "c$((r * 4 + 2)).png" "c$((r * 4 + 3)).png" +append "r$r.png"
  done
  magick r0.png r1.png r2.png -append -strip "$out.png"
  rm c*.png r*.png
  cwebp -quiet -q 88 "$out.png" -o "$images/$out.webp" && rm "$out.png" && echo "OK $out.webp"
}
# Ordre des manifestes (docs/art/equipment-icon-prompts.json).
sheet equipment-sidearms sheet-1.png:0 sheet-1.png:1 sheet-1.png:2 sheet-1.png:3 \
  sheet-2.png:0 sheet-2.png:1 sheet-2.png:2 sheet-2.png:3 s3-1.png s3-2.png - -
sheet equipment-longarms s3-3.png sheet-x.png:0 sheet-4.png:0 sheet-4.png:1 \
  sheet-4.png:2 sheet-4.png:3 sheet-5.png:0 sheet-5.png:1 sheet-5.png:2 sheet-5.png:3 sniper.png -
