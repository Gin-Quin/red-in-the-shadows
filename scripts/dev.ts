// Deux processus pilotés par Bun : serveur full stack et émulation Worker/D1.
const children = ["dev:auth", "dev:web"].map((script) =>
  Bun.spawn(["bun", "run", script], { stdout: "inherit", stderr: "inherit" }),
);
const stop = () => children.forEach((child) => child.kill());
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
const exitCode = await Promise.race(children.map((child) => child.exited));
stop();
await Promise.all(children.map((child) => child.exited));
process.exit(exitCode);
