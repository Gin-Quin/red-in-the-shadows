import "@fontsource/big-shoulders-stencil-display/900";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/chakra-petch/400.css";
import "@fontsource/chakra-petch/400-italic.css";
import "@fontsource/chakra-petch/700.css";
import { If, render, useMemo } from "@gin-quin/voby";
import { Header } from "./components/Header";
import { SheetModal } from "./features/characters/CharacterSheet";
import { Home } from "./features/home/Home";
import { Landing } from "./features/home/Landing";
import { Rulebook } from "./features/rulebook/Rulebook";
import { refreshSession, user } from "./lib/auth";
import { path, sheetOpen } from "./lib/router";

const root = document.getElementById("app");
if (!root) throw new Error("Élément #app introuvable.");

// Le livre des règles et la fiche vierge sont publics ; le reste exige un compte.
// La fiche (`/fiche`) s’ouvre en modale par-dessus la page affichée.
function App() {
  const screen = useMemo(() => {
    if (path().startsWith("/regles")) return "rulebook";
    const current = user();
    return current === undefined ? "loading" : current ? "home" : "landing";
  });
  return (
    <>
      <Header />
      {() => {
        switch (screen()) {
          case "rulebook":
            return <Rulebook />;
          case "home":
            return <Home />;
          case "landing":
            return <Landing />;
          default:
            return <main class="loading">Connexion…</main>;
        }
      }}
      <If when={sheetOpen}>
        <SheetModal />
      </If>
    </>
  );
}

render(<App />, root);
void refreshSession();
