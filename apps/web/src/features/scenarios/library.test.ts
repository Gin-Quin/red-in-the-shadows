import { expect, test } from "bun:test";
import {
  cleanTag,
  clock,
  folderName,
  matches,
  shelfOf,
  sortMedia,
  waveBars,
} from "./library";

const item = (name: string, extra: object = {}) => ({
  name,
  type: "audio/mpeg",
  size: 1,
  folder: "Musiques",
  tags: [] as string[],
  favorite: false,
  sound: false,
  ...extra,
});

test("musiques et sons sont deux rayons de l’audio", () => {
  expect(shelfOf({ type: "audio/mpeg", sound: false })).toBe("music");
  expect(shelfOf({ type: "audio/ogg", sound: true })).toBe("sound");
  expect(shelfOf({ type: "image/webp", sound: false })).toBe("image");
  expect(shelfOf({ type: "video/mp4", sound: false })).toBe("video");
});

test("la recherche fouille le nom, le dossier et les étiquettes", () => {
  const night = item("Gentleman's Night.mp3", { tags: ["Ambiance", "Bar"] });
  expect(matches(night, " bar ")).toBe(true);
  expect(matches(night, "night ambiance")).toBe(true);
  expect(matches(night, "musiques")).toBe(true);
  expect(matches(night, "night combat")).toBe(false);
  expect(matches(night, "")).toBe(true);
});

test("le tri garde l’ordre d’envoi pour les plus récents", () => {
  const a = item("Piste 10", { size: 3 });
  const b = item("piste 2", { favorite: true });
  const c = item("Alerte", { size: 9 });
  expect(sortMedia([a, b, c], "name")).toEqual([c, b, a]);
  expect(sortMedia([a, b, c], "name-desc")).toEqual([a, b, c]);
  expect(sortMedia([a, b, c], "recent")).toEqual([c, b, a]);
  expect(sortMedia([a, b, c], "favorite")).toEqual([b, c, a]);
  expect(sortMedia([a, b, c], "size")).toEqual([c, a, b]);
});

test("un nom de dossier suit les règles du Worker", () => {
  expect(folderName(" Combat ")).toBe("Combat");
  for (const invalid of ["", " ", "a/b", "a\\b", ".", "..", "x".repeat(101)])
    expect(folderName(invalid)).toBeUndefined();
});

test("une étiquette est nettoyée comme par le Worker", () => {
  expect(cleanTag("  Paris   nuit ")).toBe("Paris nuit");
  expect(cleanTag("x".repeat(40))).toHaveLength(32);
});

test("l’onde d’un son est stable, propre au média et bornée", () => {
  const bars = waveBars("a");
  expect(bars).toHaveLength(72);
  expect(waveBars("a")).toEqual(bars);
  expect(waveBars("b")).not.toEqual(bars);
  expect(bars.every((bar) => bar >= 0.03 && bar <= 1)).toBe(true);
  expect(clock(312)).toBe("5:12");
  expect(clock(Infinity)).toBe("");
});
