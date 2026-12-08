import { Dice } from "./Dice";

/** Représentation commune des dés, éclairs et réserves cités dans le texte du jeu. */
export function gameText(line: string) {
  const pattern =
    /⚡|\b(\d+)\s+dés?\s+(de base|d[’']effets?|de pouvoir)\b|[+−-]?\d+\s+(?:points?\s+de\s+)?(PV|vie|fatigue)\b/giu;
  const parts = [];
  let end = 0;
  for (const match of line.matchAll(pattern)) {
    parts.push(line.slice(end, match.index));
    if (match[3]) {
      const resource =
        match[3].toLowerCase() === "fatigue" ? "fatigue" : "health";
      parts.push(<span data-resource={resource}>{match[0]}</span>);
    } else if (match[0] === "⚡") {
      parts.push(<i class="bolt" role="img" aria-label="éclair" />);
    } else {
      const type = match[2]!.toLowerCase();
      const kind =
        type === "de base"
          ? "base"
          : type === "de pouvoir"
            ? "power"
            : "effects";
      parts.push(<Dice kind={kind} count={Number(match[1])} />);
    }
    end = match.index + match[0].length;
  }
  parts.push(line.slice(end));
  return parts;
}
