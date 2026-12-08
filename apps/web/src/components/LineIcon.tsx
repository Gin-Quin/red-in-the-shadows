// Pictogrammes au trait, là où la fiche de personnage n’a pas d’icône.
const strokes = {
  pin: "m5 2 8 0-2 2v3l2 3H4l2-3V4ZM8.5 10v5",
  range: "M13 8A5 5 0 1 1 3 8a5 5 0 0 1 10 0ZM8 1v4M8 11v4M1 8h4M11 8h4",
  zone: "M2 2h12v12H2ZM6 2v12M10 2v12M2 6h12M2 10h12",
  turns: "M4 2h8M4 14h8M5 2v2l6 8v2M11 2v2l-6 8v2",
  swords: "M2 2l9 9M9 13l4-4M11 11l3 3M14 2l-9 9M3 9l4 4M5 11l-3 3",
  bolt: "M9 1 3 9h5l-1 6 6-8H8Z",
  notes: "M4 3h8v12H4ZM6 1.5h4V4H6ZM6 7.5h4M6 10.5h4",
  plus: "M8 2v12M2 8h12",
  move: "M8 1v14M1 8h14M6 3l2-2 2 2M6 13l2 2 2-2M3 6 1 8l2 2M13 6l2 2-2 2",
  burst: "M8 1v4M8 11v4M1 8h4M11 8h4M3 3l3 3M13 3l-3 3M3 13l3-3M13 13l-3-3",
  heal: "M2 2h12v12H2ZM8 5v6M5 8h6",
  layers: "M8 2 1 6l7 4 7-4ZM1 10l7 4 7-4",
  trash: "M2 4h12M6 4V2h4v2M4 4l.7 10h6.6L12 4M6.5 6.5v5M9.5 6.5v5",
  cross: "M3 3l10 10M13 3 3 13",
  grip: "M6 3v.01M10 3v.01M6 8v.01M10 8v.01M6 13v.01M10 13v.01",
  info: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14ZM8 7v4M8 4.5v.01",
  reset: "M13 8a5 5 0 1 1-1.5-3.5M12 1v3.5H8.5",
  next: "M3 3l5 5-5 5M8 3l5 5-5 5",
  dice: "M8 1l6 3.5v7L8 15l-6-3.5v-7ZM2 4.5 8 8l6-3.5M8 8v7",
  user: "M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 15c0-3.5 2.7-5 6-5s6 1.5 6 5",
  users:
    "M6 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM1 14c0-3 2-4.5 5-4.5s5 1.5 5 4.5M11 2.5a2.5 2.5 0 0 1 0 4.5M12.5 9.7c1.6.6 2.5 2 2.5 4.3",
  screen: "M2 3h12v10H2ZM8 5.5v5M5.5 8h5",
  select: "M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4",
};
export function LineIcon({ name }: { name: keyof typeof strokes }) {
  return (
    <svg
      class="line-icon"
      viewBox="0 0 16 16"
      preserveAspectRatio={name === "select" ? "none" : "xMidYMid meet"}
      aria-hidden="true"
    >
      <path d={strokes[name]} />
    </svg>
  );
}
