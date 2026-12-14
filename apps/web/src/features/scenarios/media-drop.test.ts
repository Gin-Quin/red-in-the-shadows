import { expect, test } from "bun:test";
import {
  acceptedTypes,
  catalogDestination,
  catalogDragType,
  catalogFiles,
  fileIssue,
} from "./media-drop";

test("un dépôt dans un dossier Images garde le dossier et exclut le son dans les deux vues", () => {
  const png = new File([], "pluie.png", { type: "image/png" });
  const jpg = new File([], "nuit.jpg", { type: "image/jpeg" });
  const invalid = ["audio/mpeg", "image/svg+xml", "video/mp4", ""].map(
    (type) => new File([], "incompatible", { type }),
  );
  for (const slot of [undefined, "shotImage", "plans"] as const) {
    const target = catalogDestination(slot, "image", "Municipales");
    expect(target.folder).toBe("Municipales");
    const lot = catalogFiles([png, ...invalid, jpg], target.types);
    expect(lot.accepted).toEqual([png, jpg]);
    expect(lot.rejected).toEqual(invalid);
  }
});

test("le dossier respecte les formats du champ et du rayon ciblé", () => {
  expect(catalogDestination("reference", "image").types).toEqual([
    "image/png",
    "image/jpeg",
    "image/webp",
  ]);
  expect(catalogDestination("plans", "video").types).toEqual([
    "video/mp4",
    "video/webm",
  ]);
  expect(catalogDestination("plans").types).toEqual(acceptedTypes.plans);
});

test("le rayon choisi distingue sons et musiques même dans le panneau latéral", () => {
  const sound = catalogDestination("music", "sound", "Pluie");
  expect(sound.sound).toBe(true);
  expect(sound.types).toContain("audio/mpeg");
  expect(sound.types).not.toContain("image/jpeg");
  expect(catalogDestination("ambience", "music", "Bar").sound).toBe(false);
  expect(catalogDestination("ambience").sound).toBe(true);
  expect(catalogDestination("ambience").folder).toBe("Ambiances");
  expect(catalogDestination().folder).toBe("À ranger");
});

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
