/**
 * Rayons de la médiathèque : musiques et sons sont deux familles d’audio,
 * distinguées par le drapeau `sound` du média.
 */
export type Shelf = "music" | "sound" | "image" | "video";

interface Item {
  name: string;
  type: string;
  size: number;
  folder: string;
  tags: string[];
  favorite: boolean;
  sound: boolean;
}

export const shelves: { id: Shelf; label: string; plural: string }[] = [
  { id: "music", label: "Musique", plural: "Musiques" },
  { id: "sound", label: "Son", plural: "Sons" },
  { id: "image", label: "Image", plural: "Images" },
  { id: "video", label: "Vidéo", plural: "Vidéos" },
];

/** Famille MIME d’un rayon. */
export const shelfFamily = (shelf: Shelf) =>
  shelf === "music" || shelf === "sound" ? "audio" : shelf;

export const shelfOf = ({ type, sound }: Pick<Item, "type" | "sound">) =>
  (type.startsWith("audio/")
    ? sound
      ? "sound"
      : "music"
    : type.split("/")[0]) as Shelf;

/** Chaque mot cherché figure dans le nom, le dossier ou une étiquette. */
export function matches(
  item: Pick<Item, "name" | "folder" | "tags">,
  search: string,
) {
  const text = [item.name, item.folder, ...item.tags]
    .join("\n")
    .toLocaleLowerCase();
  return search
    .toLocaleLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export const sorts = {
  name: "Nom (A → Z)",
  "name-desc": "Nom (Z → A)",
  recent: "Plus récents",
  favorite: "Favoris d’abord",
  size: "Plus lourds",
};
export type Sort = keyof typeof sorts;

const byName = (a: Item, b: Item) =>
  a.name.localeCompare(b.name, "fr", { numeric: true });

/** Trie une copie ; `items` arrive dans l’ordre d’envoi. */
export function sortMedia<T extends Item>(items: readonly T[], sort: Sort) {
  if (sort === "recent") return items.toReversed();
  return items.toSorted(
    sort === "name-desc"
      ? (a, b) => byName(b, a)
      : sort === "size"
        ? (a, b) => b.size - a.size
        : sort === "favorite"
          ? (a, b) => Number(b.favorite) - Number(a.favorite) || byName(a, b)
          : byName,
  );
}

/**
 * Nom de dossier accepté par le Worker : un seul segment de clé R2, 100
 * caractères au plus ; `undefined` sinon.
 */
export function folderName(value: string) {
  const name = value.trim();
  if (
    name &&
    name.length <= 100 &&
    name !== "." &&
    name !== ".." &&
    !/[/\\\p{Cc}]/u.test(name)
  )
    return name;
}

/** Étiquette saisie : espaces réduits, 32 caractères au plus, comme le Worker. */
export const cleanTag = (tag: string) =>
  tag.trim().replace(/\s+/g, " ").slice(0, 32).trim();

function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++)
    value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return value >>> 0;
}

/** Teinte stable d’une étiquette, de 0 à 4. */
export const tagHue = (tag: string) => hash(tag.toLocaleLowerCase()) % 5;

/** Couleur de l’onde d’un son, stable pour un média. */
export const waveHue = (seed: string) => hash(seed) % 3;

/**
 * Onde décorative d’un fichier audio, sans le décoder : amplitudes de 0 à 1,
 * tirées du seed. Deux ou trois salves au milieu, bords effilés.
 */
export function waveBars(seed: string, count = 72) {
  let state = hash(seed);
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const bursts = Array.from({ length: 2 + Math.floor(random() * 2) }, () => ({
    at: 0.3 + random() * 0.4,
    width: 0.05 + random() * 0.12,
    height: 0.55 + random() * 0.45,
  }));
  return Array.from({ length: count }, (_, i) => {
    const x = (i + 0.5) / count;
    const envelope =
      0.1 +
      bursts.reduce(
        (sum, { at, width, height }) =>
          sum + height * Math.exp(-(((x - at) / width) ** 2)),
        0,
      );
    const taper = Math.sin(Math.PI * x) ** 0.6;
    return Math.min(1, Math.max(0.03, envelope * taper * (0.35 + random())));
  });
}

/** `5:12` ; vide si la durée est inconnue. */
export function clock(seconds?: number) {
  if (seconds === undefined || !Number.isFinite(seconds)) return "";
  const whole = Math.round(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

/** `5 min 12 s`. */
export function longClock(seconds: number) {
  const whole = Math.round(seconds);
  const minutes = Math.floor(whole / 60);
  return minutes ? `${minutes} min ${whole % 60} s` : `${whole} s`;
}

/** `4,2 Mo`, ou `48 Ko` sous 0,1 Mo. */
export const megabytes = (size: number) =>
  size < 100_000
    ? `${Math.max(1, Math.round(size / 1000))} Ko`
    : `${(size / 1_000_000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} Mo`;

/** `MP3`, `WEBP`… */
export const formatOf = (type: string) => {
  const subtype = type.split("/")[1] ?? "";
  return (subtype === "mpeg" ? "mp3" : subtype).toUpperCase();
};
