import { Body, Box, Plane, Quaternion, Vec3, World } from "cannon-es";

export type Pose = { position: Vec3; rotation: Quaternion };
export const normals = [
  new Vec3(1, 0, 0),
  new Vec3(-1, 0, 0),
  new Vec3(0, 1, 0),
  new Vec3(0, -1, 0),
  new Vec3(0, 0, 1),
  new Vec3(0, 0, -1),
];
export function topIndex(rotation: Quaternion) {
  const heights = normals.map((n) => rotation.vmult(n).y);
  return heights.indexOf(Math.max(...heights));
}
export const size = 1.28;
export const frameRate = 60;

// Dimensions en unités du monde, caméra orthographique inclinée vers le plateau.
export function layout(count: number, aspect: number) {
  const height = Math.max(6.7, 5.3 / aspect, Math.sqrt(count / aspect) * 2.42);
  const width = height * aspect;
  const cols = Math.max(
    1,
    Math.min(count, Math.ceil(Math.sqrt(count * aspect * 0.93))),
  );
  const rows = Math.ceil(count / cols);
  const step = Math.min(2.24, (width - 0.8) / cols, (height - 0.9) / rows);
  const positions = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, count - row * cols);
    return new Vec3(
      ((i % cols) - (inRow - 1) / 2) * step + 0.18 * Math.sin(i * 9),
      size / 2,
      (row - (rows - 1) / 2) * step + 0.22 * Math.cos(i * 5),
    );
  });
  return { height, width, positions };
}

export function simulate(
  positions: Vec3[],
  width: number,
  depth: number,
  random = Math.random,
) {
  const world = new World({ gravity: new Vec3(0, -24, 0), allowSleep: true });
  world.defaultContactMaterial.friction = 0.46;
  world.defaultContactMaterial.restitution = 0.42;
  function wall(x: number, z: number, rx: number, ry: number) {
    const body = new Body({
      mass: 0,
      shape: new Plane(),
      position: new Vec3(x, 0, z),
    });
    body.quaternion.setFromEuler(rx, ry, 0);
    world.addBody(body);
  }
  wall(0, 0, -Math.PI / 2, 0);
  wall(0, -depth / 2, 0, 0);
  wall(0, depth / 2, Math.PI, 0);
  wall(-width / 2, 0, 0, Math.PI / 2);
  wall(width / 2, 0, 0, -Math.PI / 2);
  const shape = new Box(new Vec3(size / 2, size / 2, size / 2));
  const bodies = positions.map((p) => {
    const body = new Body({
      mass: 1,
      shape,
      position: new Vec3(p.x, p.y + (4 + random()) * size, p.z),
      linearDamping: 0.2,
      angularDamping: 0.24,
      sleepSpeedLimit: 0.13,
      sleepTimeLimit: 0.18,
    });
    body.quaternion.setFromEuler(random() * 6, random() * 6, random() * 6);
    body.velocity.set(0, -(2 + random() * 2), 0);
    const axisAngle = random() * Math.PI * 2;
    const spin = 12 + random() * 8;
    body.angularVelocity.set(
      Math.cos(axisAngle) * spin,
      (random() - 0.5) * 18,
      Math.sin(axisAngle) * spin,
    );
    world.addBody(body);
    return body;
  });
  const capture = (): Pose[] =>
    bodies.map((b) => ({
      position: b.position.clone(),
      rotation: b.quaternion.clone(),
    }));
  const frames = [capture()];
  for (let i = 0; i < 240; i++) {
    world.step(1 / 120);
    world.step(1 / 120);
    frames.push(capture());
    if (bodies.every((b) => b.sleepState === Body.SLEEPING)) break;
  }
  // Un dé peut se caler sur une arête contre un voisin ou la paroi.
  // Dans ce cas seulement, présenter la réserve à plat pour la lecture.
  const end = frames[frames.length - 1]!;
  const upper = end.map(({ rotation }) =>
    rotation.vmult(normals[topIndex(rotation)]!),
  );
  if (end.some((p, i) => upper[i]!.y < 0.998 || p.position.y > size * 0.6)) {
    const up = new Vec3(0, 1, 0);
    const flat = end.map(({ rotation }, i) =>
      new Quaternion().setFromVectors(upper[i]!, up).mult(rotation),
    );
    for (let frame = 1; frame <= 24; frame++) {
      const t = frame / 24;
      const eased = t * t * (3 - 2 * t);
      frames.push(
        end.map((from, i) => {
          const position = new Vec3();
          from.position.lerp(positions[i]!, eased, position);
          position.y += 0.32 * Math.sin(Math.PI * t);
          return { position, rotation: from.rotation.slerp(flat[i]!, eased) };
        }),
      );
    }
  }
  return frames;
}
