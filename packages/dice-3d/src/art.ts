import type { Kind, Mark } from "./rules";

// The same silhouettes are embossed on the mesh and printed in the legend.
export const symbols: Record<Mark, string> = {
  success: "M12 1 22 11 12 23 2 13ZM12 7 8 12.5 12 17 16 11.5Z",
  bolt: "M13 1 3 14H10L8 23 22 9H14L18 1Z",
  fatigue: "M3 4H19V7H22V18H19V21H3ZM6 7V18H16V7ZM7 11H15V14H7Z",
  blank: "M7 10.5H17V13.5H7Z",
};
const paint = {
  base: ["#bdc9c1", "#e5e8d9", "#243b39", "#6d7f78"],
  effects: ["#bf752a", "#f7c566", "#42230e", "#896030"],
  power: ["#653a8e", "#c08aee", "#271734", "#865c9f"],
};
export function faceArt(kind: Kind, mark: Mark | "pips", count: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const c = canvas.getContext("2d")!;
  const [edge, light, ink, muted] = paint[kind] as [
    string,
    string,
    string,
    string,
  ];
  const grad = c.createLinearGradient(0, 0, 180, 256);
  grad.addColorStop(0, light);
  grad.addColorStop(0.58, edge);
  grad.addColorStop(1, light);
  c.fillStyle = grad;
  c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const x = (i * 167.573) % 256,
      y = (i * i * 31.033) % 256;
    c.fillStyle = i % 3 ? "#0000000a" : "#ffffff34";
    c.fillRect(x, y, 1 + (i % 3), 0.9);
  }
  // Gravure octogonale interrompue, contacts d'angle et témoins fraisés.
  for (let turn = 0; turn < 4; turn++) {
    c.save();
    c.translate(128, 128);
    c.rotate((turn * Math.PI) / 2);
    c.translate(-128, -128);
    c.strokeStyle = muted;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(20, 101);
    c.lineTo(20, 42);
    c.lineTo(42, 20);
    c.lineTo(172, 20);
    c.stroke();
    c.strokeStyle = ink;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(26, 65);
    c.lineTo(26, 45);
    c.lineTo(45, 26);
    c.lineTo(83, 26);
    c.stroke();
    c.fillStyle = ink;
    c.fillRect(107, 19, 23, 4);
    c.fillRect(134, 19, 5, 4);
    c.beginPath();
    c.arc(36, 36, 3.8, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  if (mark === "pips") {
    const dots = [
      [0, 0],
      [-1, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, 0],
      [1, 0],
    ];
    const patterns = [
      [0],
      [1, 2],
      [1, 0, 2],
      [1, 2, 3, 4],
      [0, 1, 2, 3, 4],
      [1, 2, 3, 4, 5, 6],
    ];
    c.fillStyle = ink;
    for (const i of patterns[count - 1]!) {
      const [x, y] = dots[i]!;
      c.beginPath();
      c.arc(128 + x! * 48, 128 + y! * 48, 15, 0, Math.PI * 2);
      c.fill();
    }
    return canvas;
  }
  const glyph = new Path2D(symbols[mark]);
  const fatigueInk =
    mark === "fatigue" &&
    getComputedStyle(document.documentElement)
      .getPropertyValue("--fatigue-color")
      .trim();
  const scale = mark === "blank" ? 3.8 : count === 2 ? 3.5 : 5.0;
  for (const x of count === 2 ? [83, 171] : [128]) {
    c.save();
    c.translate(x - 12 * scale, 128 - 12 * scale);
    c.scale(scale, scale);
    c.shadowColor = "#ffffffa0";
    c.shadowOffsetY = 2.2;
    c.fillStyle = fatigueInk || ink;
    c.fill(glyph, "evenodd");
    c.restore();
  }
  return canvas;
}

// Isolignes gravées sur le tapis. Les deux massifs dégagent le centre de lecture.
export function engrave(canvas: HTMLCanvasElement) {
  const w = 1200,
    h = 650;
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  c.scale(1, 0.83);
  for (const [cx, cy] of [
    [-90, 100],
    [1200, 690],
  ]) {
    for (let i = 0; i < 48; i++) {
      c.beginPath();
      for (let j = 0; j <= 200; j++) {
        const a = (Math.PI * 2 * j) / 200;
        const r =
          (i * 9 + 12) *
          (1 +
            0.12 * Math.sin(3 * a + 0.3) +
            0.09 * Math.cos(5 * a + i * 0.028) +
            0.025 * Math.cos(11 * a + i * 0.055));
        const x = cx! + Math.cos(a) * r * 1.52,
          y = cy! + Math.sin(a) * r;
        if (!j) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = i % 5 === 0 ? "#95bcac36" : "#8fb9a824";
      c.lineWidth = i % 5 === 0 ? 1.6 : 1;
      c.stroke();
    }
  }
}
