// Cadres des pièces d’une planche sur fond magenta, dans l’ordre de lecture :
// rangées séparées par des bandes horizontales vides, puis colonnes dans chaque rangée.
// Usage : bun boxes.ts <planche.png> → une ligne « largeurxhauteur+x+y » par pièce.
const file = process.argv[2]!;
const size = await Bun.$`magick identify -format '%w %h' ${file}`.text();
const [width, height] = size.split(" ").map(Number) as [number, number];
const rgb = new Uint8Array(
  await Bun.$`magick ${file} -depth 8 rgb:-`.arrayBuffer(),
);
const solid = (x: number, y: number) => {
  const i = (y * width + x) * 3;
  const [r, g, b] = [rgb[i]!, rgb[i + 1]!, rgb[i + 2]!];
  // Magenta : rouge et bleu forts, vert faible.
  return !(r > 150 && b > 150 && g < 110);
};

/** Plages pleines d’un profil ; les trous plus courts que `gap` sont comblés. */
function runs(profile: number[], gap: number, min: number) {
  const out: [number, number][] = [];
  let start = -1;
  let last = -1;
  profile.forEach((count, i) => {
    if (count < 3) return;
    if (start >= 0 && i - last > gap) {
      out.push([start, last]);
      start = -1;
    }
    if (start < 0) start = i;
    last = i;
  });
  if (start >= 0) out.push([start, last]);
  return out.filter(([a, b]) => b - a >= min);
}

const gap = Math.round(width / 50);
const min = Math.round(width / 60);
const rows = runs(
  Array.from({ length: height }, (_, y) => {
    let n = 0;
    for (let x = 0; x < width; x++) if (solid(x, y)) n++;
    return n;
  }),
  gap,
  min,
);
for (const [y0, y1] of rows) {
  const columns = runs(
    Array.from({ length: width }, (_, x) => {
      let n = 0;
      for (let y = y0; y <= y1; y++) if (solid(x, y)) n++;
      return n;
    }),
    gap,
    min,
  );
  for (const [x0, x1] of columns)
    console.log(`${x1 - x0 + 1}x${y1 - y0 + 1}+${x0}+${y0}`);
}
