import type { SpellDefinition } from "../../../../../packages/game/src/catalogs/spells";
import type { TechniqueDefinition } from "../../../../../packages/game/src/catalogs/techniques";

export interface AbilityCopy {
  lines: string[];
  condition?: string;
  duration?: string;
  outcomes?: { required: number; effect: string }[];
  notes?: { label: string; text: string }[];
}

const capitalize = (text: string) =>
  text.charAt(0).toLocaleUpperCase("fr") + text.slice(1);

// Les seuils restent ceux du texte publié, y compris les conditions propres
// à un palier. Une formulation libre reste lisible intégralement.
function effects(text: string): AbilityCopy {
  const copy: AbilityCopy = { lines: [] };
  for (const clause of text.split(/\s*;\s*/).filter(Boolean)) {
    const threshold = /^(\d+) réussites?\s*:\s*(.+)$/u.exec(clause);
    if (threshold) {
      (copy.outcomes ??= []).push({
        required: Number(threshold[1]),
        effect: capitalize(threshold[2]!),
      });
    } else copy.lines.push(capitalize(clause));
  }
  return copy;
}

// Dans ces libellés, le complément indique à quelle action la technique
// s’applique. Les valeurs et restrictions restent dans le texte du catalogue.
function scopedTechnique(text: string): AbilityCopy {
  const when =
    /^(Quand .+?|Après .+?)\s*:\s*(.+)$/u.exec(text) ??
    /^(Quand une attaque que vous parez inflige quand même des dégâts), (.+)$/u.exec(
      text,
    );
  if (when) return { condition: when[1], ...effects(when[2]!) };

  const alternativeWeapon = /^(.+?) gagne (.+?) si elle (.+)$/u.exec(text);
  if (alternativeWeapon)
    return {
      condition: alternativeWeapon[1] + ", si elle " + alternativeWeapon[3],
      ...effects(alternativeWeapon[2]!),
    };
  const applies = /^(.+?) (?:gagne(?:nt)?(?: aussi)?|lance) (.+)$/u.exec(text);
  if (applies && !text.includes(" si "))
    return { condition: applies[1], ...effects(applies[2]!) };
  const combined =
    /^(Vos attaques à mains nues) (ignorent .+?) et (peuvent lancer .+)$/u.exec(
      text,
    );
  if (combined)
    return {
      condition: combined[1],
      ...effects(combined[2] + " ; " + combined[3]),
    };
  const scope =
    /^(.+?) (en rend .+|dure .+|ne touche ni .+|ne retirent aucun .+|apparaît avec .+|rend .+ de plus|peuvent lancer .+)$/u.exec(
      text,
    );
  if (scope) return { condition: scope[1], ...effects(scope[2]!) };
  const duringTurn = /^(Dans le tour où .+?), (.+)$/u.exec(text);
  if (duringTurn)
    return { condition: duringTurn[1], ...effects(duringTurn[2]!) };
  const colon = /^([^;:]+) : (.+)$/u.exec(text);
  if (colon) return { condition: colon[1], ...effects(colon[2]!) };
  const conditional = /^(.+?) si (.+)$/u.exec(text);
  if (conditional)
    return { condition: "Si " + conditional[2], ...effects(conditional[1]!) };
  return effects(text);
}

export function techniqueCopy(def: TechniqueDefinition): AbilityCopy {
  const primary = def.abilities[0];
  const activation = primary?.activation.type;
  // Les techniques qui constituent une attaque conservent leur fiche d’attaque.
  if (activation === "action" && def.attacks.length)
    return { lines: def.rulesText.split(/\s*;\s*(?=⚡)/u) };
  let text = def.rulesText;
  const perTurn = primary?.limits.find(
    (l) => l.uses === 1 && l.resetsOn === "turn-start",
  );
  if (perTurn)
    text = text
      .replace(/^Une fois par tour, /u, "")
      .replace(/, une fois par tour$/u, "");
  // Ces trois cartes commencent par une phrase d’ambiance. Afficher la règle
  // en premier si le catalogue utilise toujours cette formulation.
  text = text.replace(
    /^(?:Votre corps glisse hors de ses liens|Vous laissez une silhouette à votre place le temps d’un pas|Frappez le sol du talon)\. /u,
    "",
  );
  const copy = activation === "action" ? effects(text) : scopedTechnique(text);
  if (perTurn) copy.notes = [{ label: "Limite", text: "Une fois par tour" }];
  return copy;
}

export function spellCopy(def: SpellDefinition): AbilityCopy {
  if (def.kind === "invocation") {
    const counterpart = def.counterpartText?.trim();
    return {
      lines: [
        "Joue pendant votre tour, avec 2 actions dès son arrivée. Le tour d’arrivée compte dans sa durée.",
      ],
      notes:
        counterpart && counterpart !== "—"
          ? [{ label: "Contrepartie", text: counterpart }]
          : undefined,
    };
  }
  // Une durée peut se terminer plus tôt (attaque, dégâts…). Garder ses
  // alternatives dans une même phrase plutôt que n’afficher que les tours.
  const text = def.rulesText;
  const recovery =
    /^(.+?) récupère (\d+) fatigue par réussite \(maximum (\d+)\)$/u.exec(text);
  if (recovery)
    return {
      lines: ["Rend " + recovery[2] + " fatigue par réussite"],
      notes: [
        { label: "Cible", text: recovery[1]! },
        { label: "Maximum", text: recovery[3] + " points de fatigue" },
      ],
    };
  const duration =
    /^Pendant (\d+ tours?)(?: ou (jusqu’à .+?))?\s*[:,]\s*(.+)$/u.exec(text);
  if (duration)
    return {
      ...effects(duration[3]!),
      duration: duration[1],
      notes: duration[2]
        ? [{ label: "Fin anticipée", text: capitalize(duration[2]) }]
        : undefined,
    };
  const until = /^(.+?) (jusqu’à .+)$/u.exec(text);
  if (def.resolution === "automatic" && until)
    return {
      ...effects(until[1]!),
      notes: [{ label: "Durée", text: capitalize(until[2]!) }],
    };
  return effects(text);
}
