// Essai : carte logique (zones + objets) → image guide, puis contrôle d'une image repeinte.
// bun guide.ts            → guide.png + map.json
// bun guide.ts <image>    → controle.png (grille et emprises superposées à l'image)
// ponytail: projection oblique orthogonale (pas de perspective), calage trivial ; une vraie caméra viendra si le rendu l'exige.

const W = 1536,
  H = 1024,
  COLS = 12,
  ROWS = 9;
const CW = 112,
  CH = 84,
  HH = 64; // largeur, profondeur d'une case, hauteur d'un niveau (2 m)
const OX = (W - COLS * CW) / 2,
  OY = H - ROWS * CH - 70;

type Box = {
  kind: string;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
};

// Zones : surfaces de sol, éventuellement surélevées.
const zones: Box[] = [
  { kind: "rue", x: 0, y: 0, w: 12, d: 9, h: 0 },
  { kind: "quai", x: 0, y: 0, w: 4, d: 3, h: 1 },
  { kind: "flaque", x: 7, y: 6, w: 2, d: 2, h: 0 },
];
// Objets posés sur les zones.
const objects: Box[] = [
  { kind: "mur", x: 4, y: 0, w: 8, d: 1, h: 2 },
  { kind: "caisse", x: 1, y: 1, w: 1, d: 1, h: 1 },
  { kind: "caisse", x: 5, y: 4, w: 1, d: 1, h: 1 },
  { kind: "conteneur", x: 8, y: 3, w: 2, d: 1, h: 1 },
  { kind: "pilier", x: 3, y: 6, w: 1, d: 1, h: 3 },
  { kind: "barriere", x: 10, y: 6, w: 1, d: 2, h: 1 },
];

const colors: Record<string, string> = {
  rue: "#3a3f47",
  quai: "#7a6a55",
  flaque: "#2f7f86",
  mur: "#9a9a9a",
  caisse: "#c8782d",
  conteneur: "#2f5fb0",
  pilier: "#d6d6d6",
  barriere: "#c9b52c",
};

// Coin écran d'un point du sol (gx, gy) à la hauteur h.
const px = (gx: number) => OX + gx * CW;
const py = (gy: number, h = 0) => OY + gy * CH - h * HH;

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(Math.min(255, v * f)),
  );
  return `rgb(${c.join(",")})`;
}

function box(b: Box, base = 0) {
  const x0 = px(b.x),
    x1 = px(b.x + b.w),
    top = base + b.h;
  const yTop0 = py(b.y, top),
    yTop1 = py(b.y + b.d, top),
    yGround = py(b.y + b.d, base);
  const c = colors[b.kind];
  return (
    `<rect x="${x0}" y="${yTop0}" width="${x1 - x0}" height="${yTop1 - yTop0}" fill="${shade(c, 1.15)}"/>` +
    (top > base
      ? `<rect x="${x0}" y="${yTop1}" width="${x1 - x0}" height="${yGround - yTop1}" fill="${shade(c, 0.65)}"/>`
      : "")
  );
}

// Hauteur du sol sous une case (zone la plus haute qui la couvre).
const groundAt = (x: number, y: number) =>
  Math.max(
    0,
    ...zones
      .filter((z) => x >= z.x && x < z.x + z.w && y >= z.y && y < z.y + z.d)
      .map((z) => z.h),
  );

function gridLines(color: string, width: number) {
  let s = "";
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++) {
      const h = groundAt(x, y);
      s += `<rect x="${px(x)}" y="${py(y, h)}" width="${CW}" height="${CH}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
    }
  return s;
}

const sorted = [...zones].sort((a, b) => a.h - b.h);
const objs = [...objects].sort((a, b) => a.y + a.d - (b.y + b.d));

const guide = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#111317"/>
${sorted.map((z) => box(z)).join("")}
${gridLines("#ffffff55", 2)}
${objs.map((o) => box(o, groundAt(o.x, o.y))).join("")}
</svg>`;

const image = Bun.argv[2];
const dir = import.meta.dir;
if (!image) {
  await Bun.write(`${dir}/guide.svg`, guide);
  await Bun.$`rsvg-convert ${dir}/guide.svg -o ${dir}/guide.png`;
  await Bun.write(
    `${dir}/map.json`,
    JSON.stringify(
      { W, H, COLS, ROWS, CW, CH, HH, OX, OY, zones, objects },
      null,
      "\t",
    ),
  );
  console.log(`${dir}/guide.png`);
} else {
  // Contrôle : grille cyan + emprises des objets en magenta, par-dessus l'image repeinte.
  const outline = (b: Box, base: number) => {
    const top = base + b.h;
    return `<rect x="${px(b.x)}" y="${py(b.y, top)}" width="${b.w * CW}" height="${py(b.y + b.d, base) - py(b.y, top)}" fill="none" stroke="#ff2bd6" stroke-width="3"/>`;
  };
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
${gridLines("#00f0ffaa", 2)}${objects.map((o) => outline(o, groundAt(o.x, o.y))).join("")}</svg>`;
  await Bun.write(`${dir}/overlay.svg`, overlay);
  await Bun.$`rsvg-convert ${dir}/overlay.svg -o ${dir}/overlay.png`;
  await Bun.$`magick ${image} ${dir}/overlay.png -composite ${dir}/controle.png`;
  console.log(`${dir}/controle.png`);
}
