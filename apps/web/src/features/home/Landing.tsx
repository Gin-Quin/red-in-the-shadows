import { $, If } from "@gin-quin/voby";
import { auth, refreshSession } from "../../lib/auth";

const messages: Record<string, string> = {
  INVALID_USERNAME_OR_PASSWORD: "Pseudo ou mot de passe incorrect.",
  USERNAME_IS_ALREADY_TAKEN: "Ce pseudo est déjà pris.",
  USERNAME_TOO_SHORT: "Le pseudo doit faire au moins 3 caractères.",
  USERNAME_TOO_LONG: "Le pseudo doit faire au plus 30 caractères.",
  INVALID_USERNAME:
    "Le pseudo ne peut contenir que des lettres, chiffres, espaces, « _ » et « . ».",
};

/** Écran d’accueil sans session : connexion, inscription, accès aux règles. */
export function Landing() {
  const signUp = $(false);
  const error = $("");
  const busy = $(false);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    const data = new FormData(event.currentTarget as HTMLFormElement);
    const username = String(data.get("username"));
    const password = String(data.get("password"));
    busy(true);
    error("");
    const result = signUp()
      ? // Le serveur dérive email et nom du pseudo : rien d’autre n’est demandé.
        await auth.signUp.email({ username, password, email: "", name: "" })
      : await auth.signIn.username({ username, password });
    busy(false);
    if (result.error) {
      const { code, status, message } = result.error;
      error(
        (code && messages[code]) ??
          (status === 503
            ? "Le service d’authentification est indisponible."
            : message) ??
          "Connexion impossible.",
      );
      return;
    }
    await refreshSession();
  }

  return (
    <main
      class="landing"
      style={{ "--hero": 'url("/regles/images/accueil.webp")' }}
    >
      <section class="hero">
        <p class="eyebrow">Jeu de rôle en ligne</p>
        <h1>
          Red in the <b>Shadows</b>
        </h1>
        <p>
          Un maître du jeu, des joueurs, une même scène. Magie, chrome et néons
          : les contrats se règlent dans les ombres.
        </p>
        <a class="button" href="/regles/introduction">
          Ouvrir le livre des règles
        </a>
      </section>

      <form class="panel auth" onSubmit={submit}>
        <h2>{() => (signUp() ? "Créer un compte" : "Connexion")}</h2>
        <label>
          Pseudo
          <input
            name="username"
            autoComplete="username"
            minLength={3}
            maxLength={30}
            pattern="[A-Za-z0-9_. ]+"
            required
          />
        </label>
        <label>
          Mot de passe
          <input
            name="password"
            type="password"
            minLength={4}
            autoComplete={() =>
              signUp() ? "new-password" : "current-password"
            }
            required
          />
        </label>
        <If when={error}>
          <p class="error" role="alert">
            {error}
          </p>
        </If>
        <button class="button" type="submit" disabled={busy}>
          {() => (signUp() ? "Créer mon compte" : "Se connecter")}
        </button>
        <button
          class="link"
          type="button"
          onClick={() => {
            signUp(!signUp());
            error("");
          }}
        >
          {() => (signUp() ? "Déjà un compte ?" : "Pas encore de compte ?")}
          <b>{() => (signUp() ? "Se connecter ›" : "Créer un compte ›")}</b>
        </button>
      </form>
    </main>
  );
}
