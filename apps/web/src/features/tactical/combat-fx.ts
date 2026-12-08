import {
  contactTime,
  departures,
  isMeleeStyle,
  type AttackStyle,
} from "./combat-cues";

export type FieldEffect = "explosion" | "fire" | "shock" | "smoke" | "heal";
export type Point = readonly [number, number];
type Brush = CanvasRenderingContext2D;
const tau = Math.PI * 2;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
function grain(seed: number, i: number) {
  const n = Math.sin(seed * 19.31 + i * 73.17) * 43758.5453;
  return n - Math.floor(n);
}

function line(
  c: Brush,
  x: number,
  y: number,
  endX: number,
  endY: number,
  width: number,
  ink: string,
) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(endX, endY);
  c.strokeStyle = ink;
  c.lineWidth = width;
  c.stroke();
}

function bloom(
  c: Brush,
  x: number,
  y: number,
  radius: number,
  rgb: string,
  alpha: number,
) {
  if (radius <= 0 || alpha <= 0) return;
  const g = c.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.35, `rgba(${rgb},${alpha * 0.54})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g;
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

/** Éclats étirés dans le sens du mouvement, puis freinés et attirés vers le sol. */
function sparks(
  c: Brush,
  t: number,
  seed: number,
  count: number,
  tint: string,
  reach = 1,
) {
  if (t < 0 || t >= 1) return;
  c.save();
  for (let i = 0; i < count; i++) {
    const p = t / (0.55 + grain(seed, i + 71) * 0.45);
    if (p >= 1) continue;
    const angle = tau * grain(seed, i);
    const speed = (0.3 + grain(seed, i + 31) * 0.85) * reach;
    const travel = speed * (1 - (1 - p) ** 2);
    const tail = Math.min(travel, (0.04 + speed * 0.17) * (1 - p));
    const dx = Math.cos(angle),
      dy = Math.sin(angle);
    const x = dx * travel,
      y = dy * travel + 0.25 * p * p;
    c.globalAlpha = (1 - p) ** 0.8;
    line(c, x - dx * tail, y - dy * tail, x, y, 0.012 + 0.021 * (1 - p), tint);
  }
  c.restore();
}

function smoke(c: Brush, t: number, seed: number, size: number) {
  if (t < 0 || t >= 1) return;
  for (let i = 0; i < 7; i++) {
    const d = grain(seed, i);
    const x = (d - 0.5) * size * (0.4 + t) + 0.25 * t;
    const y = -(i / 9 + t * 0.8) * size * (0.22 + t);
    bloom(
      c,
      x,
      y,
      (0.16 + 0.28 * t + 0.1 * d) * size,
      "139,143,153",
      Math.sin(Math.PI * t) * 0.27,
    );
  }
}

function flash(c: Brush, age: number, seed: number, heavy: boolean) {
  const p = clamp(age / 78);
  if (p === 1) return;
  c.save();
  c.scale((heavy ? 1.4 : 1) * (1 - 0.68 * p), 1 - 0.45 * p);
  c.globalAlpha = 1 - p;
  bloom(c, 0.12, 0, 0.66, "255,150,56", 0.64);
  // Deux silhouettes imbriquées, déchirées différemment à chaque détonation.
  for (const [scale, ink] of [
    [1, "#ff9c36"],
    [0.59, "#fff7cd"],
  ] as const) {
    c.save();
    c.scale(scale, scale);
    c.beginPath();
    for (let i = 0; i < 14; i++) {
      const a = (i * tau) / 14;
      const r = i % 2 ? 0.16 : 0.38 + 0.28 * grain(seed, i);
      const x = Math.cos(a) * r * (Math.cos(a) > 0 ? 1.5 : 0.25);
      const y = Math.sin(a) * r * 0.52;
      if (!i) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.closePath();
    c.fillStyle = ink;
    c.fill();
    c.restore();
  }
  c.restore();
}

function projectile(
  c: Brush,
  style: AttackStyle,
  length: number,
  age: number,
  seed: number,
) {
  const flight = contactTime[style];
  const p = clamp(age / flight);
  const start = Math.min(0.38, length * 0.35);
  const x = start + (length - start) * p;
  if (style === "spell") {
    if (p === 1) return;
    for (let j = 0; j < 17; j++) {
      const back = j / 17;
      const pos = Math.max(start, x - back * 1.05);
      const y = Math.sin(p * 10 - back * 5) * back * 0.22;
      bloom(
        c,
        pos,
        y,
        0.19 * (1 - 0.75 * back),
        "156,107,255",
        0.75 * (1 - back),
      );
    }
    bloom(c, x, 0, 0.34, "167,138,255", 0.9);
    line(c, x - 0.13, 0, x + 0.08, 0, 0.05, "#f7eaff");
    return;
  }
  if (style === "bolt") {
    if (p < 1) {
      line(c, x - 0.35, 0, x + 0.06, 0, 0.034, "#c6cace");
      line(c, x - 0.34, -0.055, x - 0.22, 0, 0.042, "#df6758");
      line(c, x - 0.34, 0.055, x - 0.22, 0, 0.042, "#df6758");
    }
    return;
  }
  c.save();
  c.translate(start, 0);
  flash(c, age, seed, style === "sniper");
  c.restore();
  const sniper = style === "sniper";
  if (p < 1) {
    const tail = Math.max(start, x - (sniper ? 2.8 : 1.2));
    if (x > tail) {
      const gradient = c.createLinearGradient(tail, 0, x, 0);
      gradient.addColorStop(0, "transparent");
      gradient.addColorStop(0.73, sniper ? "#92e5fb" : "#ffa744");
      gradient.addColorStop(1, "#fff5db");
      c.strokeStyle = gradient;
      c.lineWidth = sniper ? 0.052 : 0.032;
      c.beginPath();
      c.moveTo(tail, 0);
      c.lineTo(x, 0);
      c.stroke();
    }
  }
  if (sniper && age < 480) {
    c.globalAlpha = 0.26 * (1 - age / 480);
    c.beginPath();
    c.moveTo(start, 0);
    for (let i = 1; i <= 30; i++) {
      const s = i / 30;
      c.lineTo(
        start + (x - start) * s,
        (Math.sin(s * 14 + p) * 0.07 * age) / 480,
      );
    }
    c.strokeStyle = "#bcd4dd";
    c.lineWidth = 0.015 + (0.03 * age) / 480;
    c.stroke();
    c.globalAlpha = 1;
  }
}

function melee(c: Brush, style: AttackStyle, length: number, age: number) {
  const p = clamp(age / (contactTime[style] * 2));
  if (p === 1) return;
  c.save();
  c.globalAlpha = Math.sin(Math.PI * p);
  if (style === "whip") {
    const extension = Math.sin(Math.PI * p);
    c.beginPath();
    c.moveTo(0.1, 0);
    c.bezierCurveTo(
      length * 0.38,
      -0.85 * (1 - p),
      length * 0.62,
      0.55 * Math.cos(p * 5),
      length * extension,
      0,
    );
    c.lineWidth = 0.038;
    c.strokeStyle = "#ffb8a7";
    c.stroke();
  } else if (style === "blade") {
    c.translate(length - 0.46, 0);
    const head = -1.32 + 2.75 * p,
      tail = Math.max(-1.32, head - 1.16);
    c.beginPath();
    c.arc(0, 0, 0.72, tail, head);
    c.quadraticCurveTo(
      0.47 * Math.cos(head - 0.4),
      0.47 * Math.sin(head - 0.4),
      0.72 * Math.cos(tail),
      0.72 * Math.sin(tail),
    );
    c.fillStyle = "#b2d8ec";
    c.fill();
    c.beginPath();
    c.arc(0, 0, 0.73, tail, head);
    c.lineWidth = 0.033;
    c.strokeStyle = "#fcffff";
    c.stroke();
  } else {
    const push = Math.sin(p * Math.PI);
    for (let i = -1; i <= 1; i++)
      line(
        c,
        length - 0.95 + push * 0.52,
        i * 0.14,
        length - 0.55 + push * 0.48,
        i * 0.085,
        style === "blunt" ? 0.055 : 0.025,
        "#d4c7af",
      );
  }
  c.restore();
}

/** Distance en cases. Un projectile raté frôle le jeton et continue sur le même axe. */
export function strikePath(
  aim: number,
  distance: number,
  hit: boolean,
  melee: boolean,
  round: number,
  seed: number,
) {
  const spread = hit
    ? round
      ? (grain(seed, round) - 0.5) * 0.24
      : 0
    : (seed % 2 ? 1 : -1) * 0.74;
  return {
    angle: aim + Math.atan2(spread, distance),
    length: Math.hypot(distance, spread) + (!hit && !melee ? 0.72 : 0),
  };
}

/** Le repère local suit la trajectoire, les particules d’impact restent dans le repère vertical du plateau. */
export function drawStrike(
  c: Brush,
  style: AttackStyle,
  a: Point,
  b: Point,
  unit: number,
  hit: boolean,
  age: number,
  seed: number,
  deflect = false,
) {
  const aim = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const distance = Math.hypot(b[1] - a[1], b[0] - a[0]) / unit;
  const close = isMeleeStyle(style);
  for (const [round, delay] of departures(style).entries()) {
    const t = age - delay;
    if (t < 0) continue;
    const { angle, length } = strikePath(
      aim,
      distance,
      hit,
      close,
      round,
      seed,
    );
    c.save();
    c.translate(...a);
    c.scale(unit, unit);
    c.rotate(angle);
    if (close) melee(c, style, length, t);
    else projectile(c, style, length, t, seed + round);
    if (!close && style !== "spell" && style !== "bolt") {
      c.save();
      c.translate(Math.min(0.38, length * 0.35), 0);
      c.rotate(-angle);
      if (!round) smoke(c, (t - 30) / 610, seed, 0.65);
      // Petit éclat de la douille qui bascule, tombe et rebondit une fois.
      const p = clamp((t - 18) / 440);
      if (p > 0 && p < 1 && style !== "sniper") {
        const side = Math.cos(aim) >= 0 ? -1 : 1;
        const arc =
          p < 0.7
            ? (p / 0.7) * (1 - p / 0.7) * 1.9
            : ((p - 0.7) / 0.3) * (1 - (p - 0.7) / 0.3) * 0.44;
        c.translate(
          side * (0.12 + p * (0.42 + grain(seed, round) * 0.24)),
          0.37 * p - arc,
        );
        c.rotate(p * 9 + round);
        c.globalAlpha = 1 - clamp((p - 0.76) / 0.24);
        c.fillStyle = "#b97e33";
        c.fillRect(-0.055, -0.023, 0.11, 0.046);
        c.fillStyle = "#ffe4a0";
        c.fillRect(-0.055, -0.023, 0.09, 0.015);
      }
      c.restore();
    }
    c.translate(length, 0);
    c.rotate(-angle);
    const impact = t - contactTime[style];
    if (hit && impact >= 0) {
      const magic = style === "spell",
        steel = deflect || style === "blade" || style === "sniper";
      if (deflect && impact < 140) {
        const p = impact / 140;
        const direction =
          angle +
          (grain(seed, round) < 0.5 ? -1 : 1) * (0.65 + grain(seed + 3, round));
        c.save();
        c.rotate(direction);
        c.globalAlpha = (1 - p) ** 1.5;
        const head = 1.4 * (1 - (1 - p) ** 2);
        line(c, Math.max(0, head - 0.32), 0, head, 0, 0.023, "#d4f4ff");
        c.restore();
      }
      const rgb = magic ? "173,117,255" : steel ? "172,224,255" : "255,176,90";
      bloom(
        c,
        0,
        0,
        0.52 + 0.2 * clamp(impact / 130),
        rgb,
        0.78 * (1 - clamp(impact / 130)),
      );
      sparks(
        c,
        impact / (magic ? 540 : 360),
        seed + round * 7,
        magic ? 19 : 12,
        magic ? "#d9b7ff" : steel ? "#e1faff" : "#ffe1aa",
        magic ? 1.1 : 0.76,
      );
    }
    c.restore();
  }
}

export const fieldDuration: Record<FieldEffect, number> = {
  explosion: 880,
  fire: 1400,
  shock: 490,
  smoke: 1750,
  heal: 900,
};
export function drawField(
  c: Brush,
  kind: FieldEffect,
  center: Point,
  unit: number,
  age: number,
  seed: number,
) {
  const t = clamp(age / fieldDuration[kind]);
  c.save();
  c.translate(...center);
  c.scale(unit, unit);
  switch (kind) {
    case "smoke":
      smoke(c, t, seed, 1.9);
      break;
    case "explosion":
      smoke(c, t, seed, 1.65);
      bloom(c, 0, 0, 0.35 + 1.05 * t, "255,122,53", 1 - clamp(t * 3));
      flash(c, age, seed, true);
      sparks(c, t, seed, 29, "#ffc566", 1.55);
      break;
    case "fire":
      for (let i = 0; i < 15; i++) {
        const rise = (t * 2.6 + grain(seed, i)) % 1;
        const x =
          (grain(seed, i + 23) - 0.5) * 0.65 + Math.sin(rise * 4 + i) * 0.09;
        bloom(
          c,
          x,
          -0.85 * rise,
          0.33 * (1 - rise) + 0.06,
          rise < 0.4 ? "255,189,63" : "239,87,38",
          Math.sin(Math.PI * rise) * Math.sin(Math.PI * t) * 0.95,
        );
      }
      break;
    case "shock":
      c.globalAlpha = (1 - t) ** 0.7;
      for (let arm = 0; arm < 5; arm++) {
        c.rotate(tau / 5);
        c.beginPath();
        c.moveTo(0, 0);
        for (let i = 1; i <= 6; i++)
          c.lineTo(
            i * (0.07 + 0.085 * t),
            (grain(seed + arm, i + Math.floor(t * 4) * 6) - 0.5) * 0.35,
          );
        c.strokeStyle = "#74deff";
        c.lineWidth = 0.065;
        c.stroke();
        c.strokeStyle = "#f1ffff";
        c.lineWidth = 0.019;
        c.stroke();
      }
      break;
    case "heal":
      bloom(c, 0, -0.1, 0.64, "74,224,178", Math.sin(t * Math.PI) * 0.65);
      for (let i = 0; i < 11; i++) {
        const rise = clamp((t - grain(seed, i) * 0.26) / 0.74);
        c.globalAlpha = Math.sin(Math.PI * rise);
        const x = (grain(seed, i + 17) - 0.5) * 0.92,
          y = 0.2 - rise * 0.96;
        line(c, x - 0.042, y, x + 0.042, y, 0.02, "#afffe0");
        line(c, x, y - 0.066, x, y + 0.066, 0.023, "#eafff5");
      }
      break;
  }
  c.restore();
}
