#!/usr/bin/env bash
# Génère les deux planches et la couverture depuis docs/art/vehicle-icon-prompts.json.
set -uo pipefail
cd "$(dirname "$0")"
gen="$HOME/.claude/skills/codex-imagegen/codex-imagegen.sh"
prompts=../../../docs/art/vehicle-icon-prompts.json
images=../../../content/rulebook/images
# Agrandit chaque véhicule dans sa case de 512 px : les vignettes des cartes sont petites.
fit() { # planche 3 × 2
  local bg i=0 x y
  bg=$(magick "$1.png" -format '%[pixel:p{4,4}]' info:)
  for y in 0 512; do for x in 0 512 1024; do
    magick "$1.png" -crop 512x512+$x+$y +repage -fuzz 9% -trim +repage -resize 452x452 \
      -background "$bg" -gravity center -extent 512x512 "cell-$i.png"
    i=$((i + 1))
  done; done
  magick cell-0.png cell-1.png cell-2.png +append \( cell-3.png cell-4.png cell-5.png +append \) -append "$1-fitted.png"
  rm cell-*.png
}
one() { # index, références éventuelles
  local file prompt name kind
  file=$(jq -r ".[$1].file" "$prompts"); prompt=$(jq -r ".[$1].prompt" "$prompts")
  kind=$(jq -r ".[$1].kind" "$prompts"); name="${file%.webp}"
  shift
  if ! bash "$gen" "$prompt" "$name.png" "$@" </dev/null >"$name.log" 2>&1; then
    echo "ÉCHEC $file (voir $name.log)"; return
  fi
  if [[ $kind == icon ]]; then fit "$name"; name="$name-fitted"; fi
  cwebp -quiet -q 88 "$name.png" -o "$images/$file" && echo "OK $file"
}
magick "$images/equipement.webp" style-reference.png
# Séquentiel : fit() utilise des fichiers temporaires communs.
one 0; one 1; one 2 style-reference.png
