import { expect, test } from "bun:test";
import { playlistAt } from "./playlist";

test("une playlist se place à l’instant voulu, piste après piste", () => {
  const lengths = [100, 50];
  expect(playlistAt(lengths, 0, false)).toEqual({ track: 0, offset: 0 });
  expect(playlistAt(lengths, 99.5, false)).toEqual({ track: 0, offset: 99.5 });
  expect(playlistAt(lengths, 120, false)).toEqual({ track: 1, offset: 20 });
});

test("après la dernière piste, une playlist boucle ou se tait", () => {
  const lengths = [100, 50];
  expect(playlistAt(lengths, 150, false)).toBeUndefined();
  expect(playlistAt(lengths, 150, true)).toEqual({ track: 0, offset: 0 });
  expect(playlistAt(lengths, 430, true)).toEqual({ track: 1, offset: 30 });
});

test("une playlist se tait avant le début ou sans durée connue", () => {
  expect(playlistAt([100], -0.5, true)).toBeUndefined();
  expect(playlistAt([0], 10, true)).toBeUndefined();
  expect(playlistAt([0, 30], 10, false)).toEqual({ track: 1, offset: 10 });
});
