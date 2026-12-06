#!/usr/bin/env bash
# Génère les portraits de métatypes depuis docs/art/metatype-portrait-prompts.json.
set -u
cd "$(dirname "$0")"
prompts=../../../docs/art/metatype-portrait-prompts.json
style=$(jq -r .style "$prompts")
while read -r p; do
  name=$(jq -r '.file | sub(".webp$"; "")' <<<"$p")
  prompt="$(jq -r .prompt <<<"$p") $style"
  bash "$HOME/.claude/skills/codex-imagegen/codex-imagegen.sh" "$prompt" "$name.png" style-ref.png </dev/null >"$name.log" 2>&1 &
done < <(jq -c ".portraits[]" "$prompts")
wait
