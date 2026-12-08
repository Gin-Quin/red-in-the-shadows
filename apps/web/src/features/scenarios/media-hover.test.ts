import { afterEach, beforeEach, expect, mock, test, vi } from "bun:test";
import { mediaHover, previewMedia } from "./media-hover";

function fixture() {
  const player = { play: mock(async () => {}), pause: mock(), currentTime: 3 };
  const tile = {
    querySelector: (selector: string) => (selector === "img" ? null : player),
  };
  const hover = mediaHover(previewMedia);
  const mouse = {
    pointerType: "mouse",
    buttons: 0,
    currentTarget: tile,
  } as unknown as PointerEvent;
  return { player, hover, mouse };
}

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

test("l’agrandissement reste ancré à sa vignette et se ferme à la sortie", () => {
  const { mouse } = fixture();
  const dismiss = mock();
  const enlarge = mock((_anchor: HTMLElement) => dismiss);
  const hover = mediaHover(enlarge);
  const anchor = mouse.currentTarget;
  hover.onPointerEnter(mouse);
  // Le navigateur libère currentTarget dès la fin du gestionnaire.
  Object.assign(mouse, { currentTarget: null });
  vi.advanceTimersByTime(600);
  expect(enlarge).toHaveBeenCalledWith(anchor as HTMLElement);
  hover.onPointerLeave();
  hover.onPointerCancel();
  expect(dismiss).toHaveBeenCalledTimes(1);
});

test("l’aperçu attend 600 ms depuis le dernier mouvement et joue une fois par survol", () => {
  const { player, hover, mouse } = fixture();
  hover.onPointerEnter(mouse);
  vi.advanceTimersByTime(400);
  hover.onPointerMove(mouse);
  vi.advanceTimersByTime(599);
  expect(player.play).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  hover.onPointerMove(mouse);
  vi.advanceTimersByTime(600);
  expect(player.play).toHaveBeenCalledTimes(1);
  hover.onPointerLeave();
  expect(player.pause).toHaveBeenCalledTimes(1);
  expect(player.currentTime).toBe(0);
  hover.onPointerEnter(mouse);
  vi.advanceTimersByTime(600);
  expect(player.play).toHaveBeenCalledTimes(2);
});

test("sortir, appuyer ou toucher la vignette ne déclenche pas la lecture", () => {
  const { player, hover, mouse } = fixture();
  hover.onPointerEnter(mouse);
  hover.onPointerLeave();
  vi.advanceTimersByTime(600);
  hover.onPointerEnter(mouse);
  hover.onPointerDown();
  hover.onPointerMove({ ...mouse, buttons: 1 });
  vi.advanceTimersByTime(600);
  hover.onPointerEnter({ ...mouse, pointerType: "touch" });
  vi.advanceTimersByTime(600);
  expect(player.play).not.toHaveBeenCalled();
});
