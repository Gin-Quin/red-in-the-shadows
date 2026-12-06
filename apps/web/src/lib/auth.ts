import { $ } from "@gin-quin/voby";
import { createAuthClient } from "better-auth/client";
import { usernameClient } from "better-auth/client/plugins";

export const auth = createAuthClient({ plugins: [usernameClient()] });

export interface User {
  id: string;
  /** Pseudo tel que saisi à l’inscription. */
  name: string;
}

/** `undefined` : session en cours de vérification ; `null` : non connecté. */
export const user = $<User | null | undefined>(undefined);

export async function refreshSession() {
  // Service indisponible : afficher l’écran de connexion plutôt que rester
  // bloqué sur « Connexion… » ; la connexion elle-même affichera l’erreur.
  const { data } = await auth.getSession().catch(() => ({ data: null }));
  user(data?.user ?? null);
}

export async function signOut() {
  await auth.signOut();
  user(null);
}
