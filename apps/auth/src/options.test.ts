import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { betterAuth } from "better-auth";
import { authOptions } from "./options";

const database = new Database(":memory:");
for (const file of ["0001_better_auth.sql", "0002_username.sql"]) {
  database.exec(
    await Bun.file(`${import.meta.dir}/../migrations/${file}`).text(),
  );
}
const auth = betterAuth({
  ...authOptions,
  database,
  baseURL: "http://localhost:3000",
  secret: "test-only-secret-not-used-anywhere-else-0123456789",
});
const post = (path: string, body: object) =>
  auth.handler(
    new Request(`http://localhost:3000/api/auth${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

test("inscription par pseudo seul, unique, puis connexion par pseudo", async () => {
  const created = await post("/sign-up/email", {
    username: "  Ombre   Noire ",
    password: "secret",
    email: "reel@example.com",
  });
  expect(created.status).toBe(200);
  const { user } = (await created.json()) as {
    user: {
      name: string;
      username: string;
      displayUsername: string;
      email: string;
    };
  };
  expect(user.name).toBe("Ombre Noire");
  expect(user.displayUsername).toBe("Ombre Noire");
  expect(user.username).toBe("ombre noire");
  // L’email fourni par le client est ignoré.
  expect(user.email).toEndWith("@pseudo.invalid");

  const duplicate = await post("/sign-up/email", {
    username: "OMBRE noire",
    password: "autre",
  });
  expect(duplicate.status).toBe(400);

  expect((await post("/sign-up/email", { password: "secret" })).status).toBe(
    400,
  );

  const signedIn = await post("/sign-in/username", {
    username: "ombre  NOIRE",
    password: "secret",
  });
  expect(signedIn.status).toBe(200);
  expect(
    (
      await post("/sign-in/username", {
        username: "ombre noire",
        password: "faux",
      })
    ).status,
  ).toBe(401);
  expect(
    (
      await post("/sign-in/email", {
        email: user.email,
        password: "secret",
      })
    ).status,
  ).toBe(404);
});
