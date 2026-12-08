import {
  autoUpdate,
  computePosition,
  flip,
  offset,
  shift,
} from "@floating-ui/dom";

function enlargeImage(anchor: HTMLElement, thumbnail: HTMLImageElement) {
  const image = new Image();
  image.className = "library-image-preview";
  image.alt = "";
  image.src = thumbnail.currentSrc || thumbnail.src;
  document.body.append(image);
  const stop = autoUpdate(anchor, image, () => {
    void computePosition(anchor, image, {
      strategy: "fixed",
      placement: "left",
      middleware: [
        offset(8),
        flip({ padding: 8, fallbackAxisSideDirection: "end" }),
        shift({ padding: 8, crossAxis: true }),
      ],
    }).then(({ x, y }) => {
      image.style.left = `${x}px`;
      image.style.top = `${y}px`;
    });
  });
  return () => {
    stop();
    image.remove();
  };
}

export function previewMedia(anchor: HTMLElement) {
  const thumbnail = anchor.querySelector("img");
  if (thumbnail) return enlargeImage(anchor, thumbnail);
  const player = anchor.querySelector<HTMLMediaElement>("audio, video")!;
  // Le navigateur peut bloquer la lecture automatique avec son.
  void player.play().catch(() => {});
  return () => {
    player.pause();
    player.currentTime = 0;
  };
}

/** Un seul aperçu après chaque survol immobile. */
export function mediaHover(start: (anchor: HTMLElement) => () => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let dismiss: (() => void) | undefined;

  function schedule(event: PointerEvent) {
    if (event.pointerType === "touch" || event.buttons || dismiss) return;
    const anchor = event.currentTarget as HTMLElement;
    clearTimeout(timer);
    timer = setTimeout(() => {
      dismiss = start(anchor);
    }, 600);
  }

  function stop() {
    clearTimeout(timer);
    dismiss?.();
    dismiss = undefined;
  }

  return {
    onPointerEnter: schedule,
    onPointerMove: schedule,
    onPointerLeave: stop,
    onPointerDown: stop,
    onPointerCancel: stop,
  };
}
