import "@fontsource/big-shoulders-stencil-display/900";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/chakra-petch/400.css";
import "@fontsource/chakra-petch/400-italic.css";
import "@fontsource/chakra-petch/700.css";
import { If, render, useMemo } from "@gin-quin/voby";
import { Header } from "./components/Header";
import { SheetModal } from "./features/characters/CharacterSheet";
import { Campaigns, Scenarios } from "./features/home/Home";
import { Landing } from "./features/home/Landing";
import { RulebookModal } from "./features/rulebook/Rulebook";
import { ScenarioEditor } from "./features/scenarios/ScenarioEditor";
import { refreshSession, user } from "./lib/auth";
import { path, rulebookPath, sheetOpen } from "./lib/router";

const root = document.getElementById("app");
if (!root) throw new Error("Élément #app introuvable.");

// Le livre des règles et la fiche vierge sont publics ; le reste exige un compte.
// Le livre (`/regles/…`) et la fiche (`/fiche`) s’ouvrent en modales
// par-dessus la page affichée.
function App() {
  const screen = useMemo(() => {
    const current = user();
    if (current === undefined) return "loading";
    if (!current) return "landing";
    if (path().startsWith("/scenarios/")) return "scenario";
    return path() === "/scenarios" ? "scenarios" : "campaigns";
  });
  return (
    <>
      <Header />
      {() => {
        switch (screen()) {
          case "campaigns":
            return <Campaigns />;
          case "scenarios":
            return <Scenarios />;
          case "scenario":
            return <ScenarioEditor id={path().slice("/scenarios/".length)} />;
          case "landing":
            return <Landing />;
          default:
            return <main class="loading">Connexion…</main>;
        }
      }}
      <If when={rulebookPath}>
        <RulebookModal />
      </If>
      <If when={sheetOpen}>
        <SheetModal />
      </If>
    </>
  );
}

render(<App />, root);
void refreshSession();
