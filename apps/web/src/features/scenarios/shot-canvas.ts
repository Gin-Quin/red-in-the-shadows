import type { Camera, Shot } from "../../../../../packages/game/src/scenario";
import {
  cameraForShot,
  framingAt,
  glitchAt,
  hash,
  motionAt,
  progress,
  seedOf,
  activeAt,
  effectsForShot,
  stepTime,
  type TimedEffect,
} from "./shot-effects";

/** Largeur de rendu maximale, en pixels : celle du clip. */
const maxWidth = 1920;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const canvas = (width: number, height: number) =>
  Object.assign(document.createElement("canvas"), { width, height });

/** Tuiles de neige, tirées une fois pour tous les plans. */
let snowTiles: HTMLCanvasElement[] | undefined;
function snowTile(index: number) {
  snowTiles ??= Array.from({ length: 4 }, () => {
    const tile = canvas(256, 256);
    const context = tile.getContext("2d")!;
    const pixels = context.createImageData(256, 256);
    for (let k = 0; k < pixels.data.length; k += 4) {
      const value = Math.random() * 255;
      pixels.data[k] = pixels.data[k + 1] = pixels.data[k + 2] = value;
      pixels.data[k + 3] = 255;
    }
    context.putImageData(pixels, 0, 0);
    return tile;
  });
  return snowTiles[index % 4]!;
}

/**
 * Dessine un plan et ses effets dans un canvas 16:9, image par image : port des
 * effets du rendu du clip « Municipales 2170 ». La caméra, le tremblement, la
 * secousse, les coups de zoom et les saccades déplacent l’image ; les autres
 * effets se dessinent ensuite par-dessus, dans l’ordre de la liste.
 */
export class ShotCanvas {
  private context: CanvasRenderingContext2D;
  /** Copies de l’image, pour le décalage RVB, le défilement et l’extinction. */
  private copy = canvas(1, 1);
  private tint = canvas(1, 1);
  /** Lignes de balayage, à la taille du canvas. */
  private scan = canvas(1, 1);
  /** Image de vidéo retenue entre deux saccades. */
  private held?: HTMLCanvasElement;
  private heldStep = Number.NaN;
  private seed: number;
  private camera?: Camera;
  private effects: readonly TimedEffect[];
  private patterns: CanvasPattern[] = [];

  constructor(
    private target: HTMLCanvasElement,
    private source: HTMLImageElement | HTMLVideoElement,
    shot: Shot,
  ) {
    this.context = target.getContext("2d", { alpha: false })!;
    this.seed = seedOf(shot.id);
    if (shot.kind === "image" && shot.camera)
      this.camera = cameraForShot(shot.camera, shot.seconds);
    this.effects = effectsForShot(shot);
  }

  /** Suit la taille affichée, au plus 1 920 pixels de large. */
  private resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.min(
      maxWidth,
      Math.round(this.target.clientWidth * ratio),
    );
    const height = Math.round((width * 9) / 16);
    if (!width) return false;
    if (this.target.width === width && this.target.height === height)
      return true;
    for (const element of [this.target, this.copy, this.tint]) {
      element.width = width;
      element.height = height;
    }
    this.scan = canvas(width, height);
    const lines = this.scan.getContext("2d")!;
    const pitch = Math.max(2, Math.round((3 * height) / 1080));
    for (let y = 0; y < height; y += pitch)
      lines.fillRect(0, y, width, Math.max(1, pitch / 3));
    this.held = undefined;
    this.heldStep = Number.NaN;
    return true;
  }

  /** Dessine le plan à `t` secondes de son début. */
  draw(t: number) {
    if (!this.resize()) return;
    const { width: W, height: H } = this.target;
    const context = this.context;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
    context.fillStyle = "#000";
    context.fillRect(0, 0, W, H);

    const step = stepTime(this.effects, t);
    let image: CanvasImageSource = this.source;
    let iw: number;
    let ih: number;
    if (this.source instanceof HTMLVideoElement) {
      iw = this.source.videoWidth;
      ih = this.source.videoHeight;
      if (iw && step !== undefined) {
        // Saccades d’une vidéo : l’image ne change qu’à chaque saut.
        if (!this.held || step !== this.heldStep) {
          this.held ??= canvas(W, H);
          this.fit(this.held.getContext("2d")!, this.source, iw, ih);
          this.heldStep = step;
        }
        image = this.held;
        iw = W;
        ih = H;
      } else this.heldStep = Number.NaN;
    } else {
      iw = this.source.naturalWidth;
      ih = this.source.naturalHeight;
    }
    if (!iw || !ih) return;

    // 1. L’image, sous la caméra et ses secousses.
    const motion = motionAt(this.effects, t, this.seed);
    const framing = this.camera
      ? framingAt(this.camera, step ?? t)
      : { x: 50, y: 50, zoom: 100 };
    context.save();
    context.translate(W / 2 + motion.dx * W, H / 2 + motion.dy * W);
    context.rotate(motion.rotate);
    context.scale(motion.zoom, motion.zoom);
    context.translate(-W / 2, -H / 2);
    // Comme `transform-origin: x% y%; scale(zoom)` sur l’image contenue.
    const ox = (framing.x / 100) * W;
    const oy = (framing.y / 100) * H;
    context.translate(ox, oy);
    context.scale(framing.zoom / 100, framing.zoom / 100);
    context.translate(-ox, -oy);
    this.fit(context, image, iw, ih);
    context.restore();

    // 2. Effets par-dessus, dans l’ordre de la liste.
    const frame = Math.floor(t * 24) + this.seed; // graine : 24 fois par seconde
    for (const effect of this.effects) this.overlay(effect, t, frame);
  }

  /** Image entière dans le canvas, comme `object-fit: contain`. */
  private fit(
    context: CanvasRenderingContext2D,
    image: CanvasImageSource,
    iw: number,
    ih: number,
  ) {
    const { width: W, height: H } = context.canvas;
    const scale = Math.min(W / iw, H / ih);
    if (context !== this.context) {
      context.fillStyle = "#000";
      context.fillRect(0, 0, W, H);
    }
    context.imageSmoothingQuality = "high";
    context.drawImage(
      image,
      (W - iw * scale) / 2,
      (H - ih * scale) / 2,
      iw * scale,
      ih * scale,
    );
  }

  private overlay(effect: TimedEffect, t: number, frame: number) {
    const { width: W, height: H } = this.target;
    const u = W / 1920;
    switch (effect.kind) {
      case "tv":
        if (activeAt(effect, t))
          this.television(
            effect.intensity / 100,
            effect.frequency,
            t - effect.at,
          );
        return;
      case "flash": {
        const p = progress(effect, t);
        if (p === undefined || p >= 1) return;
        const a = (1 - p) ** 2;
        if (effect.color.toLowerCase() === "#ffffff")
          return this.fill("#fff", a);
        this.fill(effect.color, a, "screen");
        return this.fill("#fff", a * a * 0.7, "screen");
      }
      case "flare": {
        const p = progress(effect, t);
        if (p !== undefined && p < 1) this.flare(p, effect.color);
        return;
      }
      case "zap": {
        // Changement de chaîne : un instant sans signal, puis l’image
        // redescend en se recalant.
        const p = progress(effect, t);
        if (p === undefined || p >= 1) return;
        if (p < 0.3) {
          this.fill("#000", 1);
          this.snow(0.95, frame);
          return this.tear(6, 1, frame);
        }
        const q = (p - 0.3) / 0.7;
        this.roll(H * 0.55 * (1 - q) ** 2);
        this.chroma(16 * u * (1 - q));
        this.snow(0.45 * (1 - q), frame);
        return this.tear(5, 1 - q, frame);
      }
      case "signalLoss": {
        // L’image se dégrade jusqu’au noir, et y reste.
        const p = progress(effect, t);
        if (p === undefined) return;
        if (p >= 1) return this.fill("#000", 1);
        this.fill("#808080", p, "saturation");
        this.tear(Math.round(4 + p * 22), 0.4 + p * 1.4, frame);
        this.chroma(p * 28 * u);
        if (p > 0.55) this.roll(H * hash(frame * 0.7) * (p - 0.55) * 2);
        this.snow(p * p * 0.75, frame);
        return this.fill("#000", p ** 3 * 0.7);
      }
      case "tvOff": {
        const p = progress(effect, t);
        if (p !== undefined) this.switchOff(p);
        return;
      }
    }
  }

  /**
   * Parasites de télévision : lignes de balayage, neige et scintillement en
   * continu ; par moments, déchirures, décalage RVB, défilement ou barres de
   * changement de chaîne.
   */
  private television(a: number, frequency: number, t: number) {
    const frame = Math.floor(t * 24) + this.seed;
    const context = this.context;
    context.save();
    context.globalAlpha = 0.06 + 0.12 * a;
    context.drawImage(this.scan, 0, 0);
    context.restore();
    this.snow(0.1 * a, frame);
    if (hash(frame * 0.37) < 0.3) this.fill("#000", 0.08 * a);
    const p = glitchAt(t, frequency, this.seed);
    if (p === undefined) return;
    const { width: W, height: H } = this.target;
    const decay = 1 - p;
    const roll = hash(frame * 1.9);
    this.tear(Math.round(2 + 8 * a), a * (0.4 + 0.6 * decay), frame);
    this.chroma((W / 1920) * (4 + 20 * a * hash(frame * 2.1)));
    if (roll < 0.25 * a) this.roll(H * 0.15 * a * hash(frame * 0.7));
    if (roll > 0.7) this.bars(a, frame);
    this.snow(0.25 * a * decay, frame);
  }

  private fill(
    color: string,
    alpha: number,
    mode: GlobalCompositeOperation = "source-over",
  ) {
    if (alpha <= 0) return;
    const context = this.context;
    context.save();
    context.globalAlpha = clamp(alpha);
    context.globalCompositeOperation = mode;
    context.fillStyle = color;
    context.fillRect(0, 0, this.target.width, this.target.height);
    context.restore();
  }

  private snow(alpha: number, seed: number) {
    if (alpha <= 0) return;
    const context = this.context;
    const { width: W, height: H } = this.target;
    const scale = Math.max(1, (3 * W) / 1920);
    context.save();
    context.globalAlpha = clamp(alpha);
    const index = Math.floor(hash(seed) * 4);
    context.fillStyle = this.patterns[index] ??= context.createPattern(
      snowTile(index),
      "repeat",
    )!;
    context.scale(scale, scale);
    context.translate(-hash(seed + 1) * 256, -hash(seed + 2) * 256);
    context.fillRect(0, 0, W / scale + 256, H / scale + 256);
    context.restore();
  }

  /** Bandes horizontales décalées : déchirure du signal. */
  private tear(count: number, strength: number, seed: number) {
    const context = this.context;
    const { width: W, height: H } = this.target;
    const u = W / 1920;
    for (let k = 0; k < count; k++) {
      const y = Math.floor(hash(seed + k * 3.1) * H);
      const h = Math.max(1, Math.floor((6 + hash(seed + k * 5.3) * 70) * u));
      const dx = (hash(seed + k * 7.7) - 0.5) * 420 * u * strength;
      context.drawImage(this.target, 0, y, W, h, dx, y, W, h);
      if (hash(seed + k * 9.9) < 0.3) {
        context.fillStyle = "rgba(255,255,255,0.10)";
        context.fillRect(0, y, W, Math.max(2, h / 6));
      }
    }
  }

  /** Aberration chromatique : rouge et bleu écartés de `shift` pixels. */
  private chroma(shift: number) {
    if (shift < 1) return;
    const context = this.context;
    const { width: W, height: H } = this.target;
    const copy = this.copy.getContext("2d")!;
    copy.globalCompositeOperation = "source-over";
    copy.drawImage(this.target, 0, 0);
    const tint = this.tint.getContext("2d")!;
    context.save();
    context.fillStyle = "#000";
    context.fillRect(0, 0, W, H);
    context.globalCompositeOperation = "lighter";
    for (const [color, dx] of [
      ["#ff0000", -shift],
      ["#00ff00", 0],
      ["#0000ff", shift],
    ] as const) {
      tint.globalCompositeOperation = "source-over";
      tint.drawImage(this.copy, 0, 0);
      tint.globalCompositeOperation = "multiply";
      tint.fillStyle = color;
      tint.fillRect(0, 0, W, H);
      context.drawImage(this.tint, dx, 0);
    }
    context.restore();
  }

  /** Défilement vertical de l’image : télé déréglée. */
  private roll(offset: number) {
    const { width: W, height: H } = this.target;
    const o = ((offset % H) + H) % H;
    if (o < 1) return;
    const copy = this.copy.getContext("2d")!;
    copy.globalCompositeOperation = "source-over";
    copy.drawImage(this.target, 0, 0);
    const context = this.context;
    context.drawImage(this.copy, 0, o - H);
    context.drawImage(this.copy, 0, o);
    context.fillStyle = "#000";
    context.fillRect(0, o - (14 * W) / 1920, W, (28 * W) / 1920);
  }

  /** Barres de changement de chaîne : bandes claires et sombres qui défilent. */
  private bars(a: number, seed: number) {
    const context = this.context;
    const { width: W, height: H } = this.target;
    const count = 1 + Math.floor(hash(seed * 1.3) * 3);
    context.save();
    for (let k = 0; k < count; k++) {
      const y = hash(seed + k * 4.1) * H;
      const h = H * (0.03 + hash(seed + k * 6.7) * 0.12);
      const light = hash(seed + k * 2.3) < 0.5;
      context.globalAlpha = (0.12 + 0.25 * a) * (light ? 1 : 1.6);
      context.fillStyle = light ? "#fff" : "#000";
      context.fillRect(0, y, W, h);
    }
    context.restore();
  }

  /** Éclat lumineux, avec son trait anamorphique, centré sur l’écran. */
  private flare(p: number, color: string) {
    const context = this.context;
    const { width: W, height: H } = this.target;
    const y = H / 2;
    const a = (1 - p) ** 1.5;
    context.save();
    context.globalCompositeOperation = "lighter";
    const r = W * (0.12 + p);
    const glow = context.createRadialGradient(W / 2, y, 0, W / 2, y, r);
    glow.addColorStop(0, `rgba(255,255,255,${a})`);
    glow.addColorStop(0.18, color);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    context.globalAlpha = a;
    context.fillStyle = glow;
    context.fillRect(0, 0, W, H);
    const height = ((4 + 40 * a) * W) / 1920;
    const line = context.createLinearGradient(0, 0, W, 0);
    line.addColorStop(0, "rgba(0,0,0,0)");
    line.addColorStop(0.5, "#fff");
    line.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = line;
    context.fillRect(0, y - height / 2, W, height);
    context.restore();
  }

  /** Extinction d’une vieille télé : l’image s’écrase en une ligne, puis en un point. */
  private switchOff(p: number) {
    const context = this.context;
    const { width: W, height: H } = this.target;
    if (p >= 1) {
      context.fillStyle = "#000";
      context.fillRect(0, 0, W, H);
      return;
    }
    const sy = Math.max(0.004, 1 - p / 0.55);
    const sx = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.45);
    const copy = this.copy.getContext("2d")!;
    copy.globalCompositeOperation = "source-over";
    copy.drawImage(this.target, 0, 0);
    context.fillStyle = "#000";
    context.fillRect(0, 0, W, H);
    context.save();
    context.translate(W / 2, H / 2);
    context.scale(sx, sy);
    context.drawImage(this.copy, -W / 2, -H / 2);
    context.restore();
    context.save();
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = Math.min(1, p * 2.5) * (1 - p * 0.3);
    context.fillStyle = "#fff";
    const line = Math.max(2, (H / 2) * sy);
    context.fillRect(
      W / 2 - (W / 2) * sx,
      H / 2 - line,
      W * sx,
      Math.max(4, H * sy),
    );
    context.restore();
  }
}
