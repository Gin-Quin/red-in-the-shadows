import "./score.css";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Quaternion } from "cannon-es";
import { faceArt } from "./art";
import { faces, markings, type Dice, type Kind } from "./rules";
import {
  frameRate,
  layout,
  normals,
  simulate,
  size,
  topIndex,
  type Pose,
} from "./simulation";

export function createTray(host: HTMLElement) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.setClearColor(0, 0);
  host.append(renderer.domElement);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(0, 16, 8.7);
  camera.lookAt(0, 0.35, 0);
  const generator = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.05);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.68;
  room.dispose();
  generator.dispose();
  const light = new T.DirectionalLight(0xffeed9, 2.1);
  light.position.set(-5, 12, 4);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.bias = -0.0005;
  scene.add(light, new T.HemisphereLight(0xebffff, 0x26373d, 1.25));
  const floor = new T.Mesh(
    new T.PlaneGeometry(200, 200),
    new T.ShadowMaterial({ opacity: 0.52 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const geometry = new RoundedBoxGeometry(size, size, size, 3, 0.12);
  const materials = new Map<string, T.MeshStandardMaterial>();
  function skin(kind: Kind, face: number, threshold: number, sum: boolean) {
    const { mark, count } = sum
      ? { mark: "pips" as const, count: face }
      : markings(kind, face, threshold);
    const id = [kind, mark, count].join(".");
    let material = materials.get(id);
    if (!material) {
      const texture = new T.CanvasTexture(faceArt(kind, mark, count));
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      material = new T.MeshStandardMaterial({
        map: texture,
        roughness: 0.43,
        metalness: 0.43,
      });
      materials.set(id, material);
    }
    return material;
  }
  const bodies: T.Group[] = [];
  let field = layout(1, 1);
  let frame = 0;
  function fit() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const half = Math.max(field.height, (field.width * h) / w) / 2;
    camera.top = half;
    camera.bottom = -half;
    camera.right = (half * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.render(scene, camera);
  }
  const observer = new ResizeObserver(fit);
  observer.observe(host);
  function pose(snapshot: Pose[]) {
    snapshot.forEach(({ position: p, rotation: q }, i) => {
      const body = bodies[i]!;
      body.position.set(p.x, p.y, p.z);
      body.quaternion.set(q.x, q.y, q.z, q.w);
    });
    renderer.render(scene, camera);
  }
  function show(
    dice: Dice,
    threshold: number,
    rolling: boolean,
    onRest?: () => void,
    sum = false,
  ) {
    cancelAnimationFrame(frame);
    host.querySelectorAll(".dice-score").forEach((tag) => tag.remove());
    for (const obj of bodies) scene.remove(obj);
    bodies.length = 0;
    field = layout(
      dice.length,
      host.clientWidth / Math.max(1, host.clientHeight),
    );
    const still = field.positions.map((position, i) => ({
      position,
      rotation: new Quaternion().setFromEuler(
        0,
        0.48 * Math.cos(i * 1.9) + 0.22,
        0,
      ),
    }));
    const frames = rolling
      ? simulate(field.positions, field.width - 0.5, field.height - 0.5)
      : [still];
    const end = frames[frames.length - 1]!;
    dice.forEach(({ kind, face }, i) => {
      const cube = new T.Mesh(
        geometry,
        faces.map((f) => skin(kind, f, threshold, sum)),
      );
      cube.receiveShadow = cube.castShadow = true;
      // Aligner le tirage uniforme avec la face haute du corps avant la première image.
      const source = normals[faces.findIndex((f) => f === face)]!;
      const dest = normals[topIndex(end[i]!.rotation)]!;
      cube.quaternion.setFromUnitVectors(
        new T.Vector3(source.x, source.y, source.z),
        new T.Vector3(dest.x, dest.y, dest.z),
      );
      const body = new T.Group();
      body.add(cube);
      scene.add(body);
      bodies.push(body);
    });
    const radius = Math.max(field.width, field.height) * 0.68;
    Object.assign(light.shadow.camera, {
      left: -radius,
      right: radius,
      top: radius,
      bottom: -radius,
    });
    light.shadow.camera.updateProjectionMatrix();
    fit();
    if (!rolling || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pose(end);
      onRest?.();
      return;
    }
    const start = performance.now();
    function tick(now: number) {
      const i = Math.min(
        frames.length - 1,
        Math.floor(((now - start) * frameRate) / 1000),
      );
      pose(frames[Math.max(0, i)]!);
      if (i < frames.length - 1) frame = requestAnimationFrame(tick);
      else {
        if (!sum)
          dice.forEach(({ kind, face }, index) => {
            const { mark, count } = markings(kind, face, threshold);
            if (!count) return;
            const tag = document.createElement("span");
            const { x, y } = point(index);
            tag.className = "dice-score";
            tag.dataset.mark = mark;
            tag.setAttribute("aria-hidden", "true");
            tag.textContent = (mark === "fatigue" ? "−" : "+") + count;
            tag.style.left = x + "%";
            tag.style.top = y + "%";
            host.append(tag);
            tag.addEventListener("animationend", (event) => {
              if (!event.pseudoElement) tag.remove();
            });
          });
        onRest?.();
      }
    }
    tick(start);
  }
  function point(index: number) {
    const position = bodies[index]!.position.clone();
    position.y += size * 0.78;
    position.project(camera);
    return { x: (1 + position.x) * 50, y: (1 - position.y) * 50 };
  }
  function dispose() {
    observer.disconnect();
    cancelAnimationFrame(frame);
    for (const material of materials.values()) {
      material.map?.dispose();
      material.dispose();
    }
    geometry.dispose();
    floor.geometry.dispose();
    floor.material.dispose();
    environment.dispose();
    light.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  }
  return { show, point, dispose };
}
