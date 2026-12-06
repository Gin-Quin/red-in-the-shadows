import { fileURLToPath } from "node:url";

// Les chemins d’assets du manifeste HTML compilé sont relatifs à dist/.
const server = Bun.spawn([process.execPath, "server.js"], {
  cwd: fileURLToPath(new URL("../dist/", import.meta.url)),
  env: { ...Bun.env, NODE_ENV: "production" },
  stdout: "inherit",
  stderr: "inherit",
});
process.on("SIGINT", () => server.kill());
process.on("SIGTERM", () => server.kill());
process.exit(await server.exited);
