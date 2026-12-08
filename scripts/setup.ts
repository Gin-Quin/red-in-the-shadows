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
    `BETTER_AUTH_SECRET=${secret()}\nPULSIFY_TOKEN_SECRET=${secret()}\n# Rendu des cartes de combat : clé de l’API OpenAI.\nOPENAI_API_KEY=\n`,
  );
  console.info(
    "Secrets locaux créés. Pulsify Cloud et OPENAI_API_KEY restent à configurer.",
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
