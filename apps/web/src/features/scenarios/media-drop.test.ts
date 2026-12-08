import { expect, test } from "bun:test";
import {
  acceptedTypes,
  catalogDragType,
  fileIssue,
  filterMedia,
} from "./media-drop";

test("les plans acceptent un lot d’images et de vidéos compatibles", () => {
  expect(
    fileIssue("plans", [{ type: "image/png" }, { type: "video/mp4" }]),
  ).toBeUndefined();
  expect(
    fileIssue("plans", [{ type: "image/png" }, { type: "audio/mpeg" }]),
  ).toBeTruthy();
  expect(fileIssue("plans", [{ type: "image/svg+xml" }])).toBeTruthy();
});

test("la musique accepte un seul fichier audio", () => {
  const song = { type: "audio/mpeg" };
  expect(fileIssue("music", [song])).toBeUndefined();
  expect(fileIssue("music", [song, song])).toBeUndefined();
  expect(fileIssue("music", [{ type: "video/webm" }])).toBeTruthy();
});

test("un dépôt du catalogue est propre au scénario et au type de tuile", () => {
  expect(catalogDragType("a", "plans")).not.toBe(catalogDragType("b", "plans"));
  expect(catalogDragType("a", "plans")).not.toBe(catalogDragType("a", "music"));
});

test("la couverture accepte une seule image et refuse les vidéos", () => {
  const image = { type: "image/png" };
  expect(fileIssue("cover", [image])).toBeUndefined();
  expect(fileIssue("cover", [image, image])).toBeTruthy();
  expect(fileIssue("cover", [{ type: "video/mp4" }])).toBeTruthy();
  expect(fileIssue("banner", [image])).toBeUndefined();
  expect(fileIssue("banner", [image, image])).toContain("bannière");
});

test("la recherche et le filtre de la médiathèque respectent le champ actif", () => {
  const image = { name: "Berlin.webp", type: "image/webp" };
  const video = { name: "Berlin.mp4", type: "video/mp4" };
  const audio = { name: "Berlin.mp3", type: "audio/mpeg" };
  const media = [image, video, audio];
  expect(filterMedia(media, acceptedTypes.plans, "", " BERLIN ")).toEqual([
    image,
    video,
  ]);
  expect(filterMedia(media, acceptedTypes.plans, "video", "")).toEqual([video]);
  expect(filterMedia(media, acceptedTypes.cover, "video", "")).toEqual([]);
  expect(filterMedia(media, acceptedTypes.music, "", "Berlin")).toEqual([
    audio,
  ]);
});
