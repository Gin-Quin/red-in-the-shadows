import { Database } from "bun:sqlite";
import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import { authOptions } from "../apps/auth/src/options";

const output = "apps/auth/migrations/0001_better_auth.sql";
if (await Bun.file(output).exists()) {
  throw new Error(
    "La migration initiale existe déjà. Crée une nouvelle migration pour toute évolution.",
  );
}
const database = new Database(":memory:");
try {
  const auth = betterAuth({
    ...authOptions,
    database,
    baseURL: "http://localhost:3000",
    secret: "schema-generation-only-not-an-application-secret",
  });
  const migrations = await getMigrations(auth.options);
  const sql = await migrations.compileMigrations();
  await Bun.write(
    output,
    `-- Schéma initial généré depuis Better Auth 1.7.29.\n${sql}\n`,
  );
  console.info(`Migration créée : ${output}`);
} finally {
  database.close();
}
