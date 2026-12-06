import { existsSync } from "node:fs";

if (!existsSync(".env")) {
  await Bun.write(".env", Bun.file(".env.example"));
  console.info(".env créé.");
}
const secretsPath = "apps/auth/.dev.vars";
if (!existsSync(secretsPath)) {
  const secret = () =>
    Buffer.from(crypto.getRandomValues(new Uint8Array(48))).toString(
      "base64url",
    );
  await Bun.write(
    secretsPath,
    `BETTER_AUTH_SECRET=${secret()}\nPULSIFY_TOKEN_SECRET=${secret()}\n`,
  );
  console.info(
    "Secrets locaux créés. Pulsify Cloud reste à configurer avec le secret de ton projet.",
  );
}
const types = Bun.spawn(["bun", "run", "auth:types"], {
  stdout: "inherit",
  stderr: "inherit",
});
const typesExitCode = await types.exited;
if (typesExitCode !== 0) process.exit(typesExitCode);
const migrations = Bun.spawn(["bun", "run", "db:migrate:local"], {
  stdout: "inherit",
  stderr: "inherit",
});
process.exit(await migrations.exited);
