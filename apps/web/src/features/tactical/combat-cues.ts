export type AttackStyle =
  | "pistol"
  | "rifle"
  | "sniper"
  | "bolt"
  | "blade"
  | "whip"
  | "blunt"
  | "fist"
  | "spell";

/** Millisecondes depuis le départ du geste, partagées par le dessin, le son et les jetons. */
export const contactTime: Record<AttackStyle, number> = {
  pistol: 86,
  rifle: 68,
  sniper: 60,
  bolt: 220,
  blade: 112,
  whip: 148,
  blunt: 108,
  fist: 84,
  spell: 275,
};
const burst = [0, 94, 188] as const;
const single = [0] as const;
export const strikeDuration = 880;

export function isMeleeStyle(style: AttackStyle) {
  return (
    style === "blade" ||
    style === "whip" ||
    style === "blunt" ||
    style === "fist"
  );
}
export function departures(style: AttackStyle): readonly number[] {
  return style === "rifle" ? burst : single;
}

export function isGun(style: AttackStyle) {
  return style === "rifle" || style === "pistol" || style === "sniper";
}

export function contactSound(
  style: AttackStyle,
  hit: boolean,
  impact?: "armor" | "weapon" | "metal" | "body",
) {
  if (!hit) return isGun(style) ? "flyby" : undefined;
  if (impact === "metal" || impact === "weapon") return "metal";
  if (impact === "armor") return "vest";
  return impact === "body" ? "contact" : undefined;
}
