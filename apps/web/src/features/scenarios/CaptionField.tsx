import {
  maxCaption,
  type Caption,
} from "../../../../../packages/game/src/scenario";
import { Toggle } from "./Toggle";

/**
 * Sous-titre d’une scène libre : vide, il est retiré.
 * « Joueurs » le montre aussi aux joueurs ; sinon, au MJ seul.
 */
export function CaptionField({
  target,
  changed,
}: {
  target: { caption?: Caption };
  changed: () => void;
}) {
  return (
    <div class="caption-field">
      <textarea
        rows={1}
        maxLength={maxCaption}
        aria-label="Sous-titre"
        placeholder="Sous-titre (facultatif)"
        value={target.caption?.text ?? ""}
        onInput={(event) => {
          const text = event.currentTarget.value;
          target.caption = text.trim()
            ? { text, players: target.caption?.players ?? false }
            : undefined;
          changed();
        }}
      />
      <Toggle
        label="Joueurs"
        title="Sous-titre montré aussi aux joueurs ; sinon, au MJ seul"
        checked={() => !!target.caption?.players}
        disabled={() => !target.caption}
        set={(on) => {
          target.caption!.players = on;
          changed();
        }}
      />
    </div>
  );
}
