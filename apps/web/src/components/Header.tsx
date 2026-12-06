import { If } from "@gin-quin/voby";
import logo from "../assets/icons/hooded-128.png";
import { signOut, user } from "../lib/auth";
import { path, rulebookPath } from "../lib/router";

const tab = (current: () => boolean) => () =>
  current() ? "nav-link current" : "nav-link";

export function Header() {
  return (
    <header class="app-header">
      <a class="brand" href="/">
        <img src={logo} alt="" width="40" height="40" />
        <span>
          Red in the <b>Shadows</b>
        </span>
      </a>
      <nav>
        <If when={user}>
          <a class={tab(() => path() === "/")} href="/">
            Mes campagnes
          </a>
          <a
            class={tab(() => path().startsWith("/scenarios"))}
            href="/scenarios"
          >
            Mes scénarios
          </a>
        </If>
        <a class={tab(() => !!rulebookPath())} href="/regles/introduction">
          Livre des règles
        </a>
        <If
          when={user}
          fallback={
            <a class="nav-link" href="/">
              Connexion
            </a>
          }
        >
          {(current) => (
            <>
              <span class="nav-user">{() => current().name}</span>
              <button class="button ghost" type="button" onClick={signOut}>
                Déconnexion
              </button>
            </>
          )}
        </If>
      </nav>
    </header>
  );
}
