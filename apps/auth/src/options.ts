import type { BetterAuthOptions } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { username } from "better-auth/plugins";

/** « Ombre   Noire » et « ombre noire » désignent le même pseudo. */
const tidy = (pseudo: string) => pseudo.trim().replace(/\s+/g, " ");

// Partagé avec le générateur SQL pour conserver le même schéma.
// Comptes par pseudo unique + mot de passe : aucun email n’est demandé.
export const authOptions: BetterAuthOptions = {
  emailAndPassword: { enabled: true, minPasswordLength: 4 },
  plugins: [
    username({
      usernameValidator: (pseudo) => /^[A-Za-z0-9_. ]+$/.test(pseudo),
      usernameNormalization: (pseudo) => tidy(pseudo).toLowerCase(),
    }),
  ],
  // La connexion passe uniquement par /sign-in/username.
  disabledPaths: ["/sign-in/email"],
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const pseudo = ctx.body?.username;
      if (typeof pseudo !== "string" || !pseudo.trim()) {
        throw new APIError("BAD_REQUEST", { message: "Pseudo requis." });
      }
      ctx.body.username = ctx.body.name = tidy(pseudo);
      // ponytail: Better Auth impose une colonne email unique ; on la remplit
      // d’une adresse aléatoire (TLD .invalid, jamais délivrable).
      ctx.body.email = `${crypto.randomUUID()}@pseudo.invalid`;
    }),
  },
};
