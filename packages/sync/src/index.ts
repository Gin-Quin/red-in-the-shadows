import { createCloudConnector } from "pulsify-cloud";
import { createPulseScope } from "pulsify-core";

/** À créer après connexion, puis fermer avant tout changement de compte. */
export function createGameSync(options: { url: string; userId: string }) {
  const connector = createCloudConnector({
    url: options.url,
    async token() {
      const response = await fetch("/api/pulsify-token", {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok)
        throw new Error(`Jeton Pulsify indisponible (${response.status}).`);
      return response.text();
    },
  });
  const scope = createPulseScope({ identity: options.userId });
  return { scope, connectors: [connector], close: () => connector.close() };
}
