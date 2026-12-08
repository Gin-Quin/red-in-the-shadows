import { betterAuth } from "better-auth";
import { signCloudToken } from "pulsify-cloud";
import { authOptions } from "./options";
import { scenarioApi } from "./scenarios";

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    const noStore = { "Cache-Control": "no-store" };
    if (path === "/api/health" && request.method === "GET") {
      return Response.json({ ok: true, service: "red-auth" });
    }
    if (path === "/api/config" && request.method === "GET") {
      return Response.json(
        { pulsifyCloudUrl: env.PULSIFY_CLOUD_URL || null },
        { headers: noStore },
      );
    }
    // Une instance par requête : D1 est un binding du Worker.
    const auth = betterAuth({
      ...authOptions,
      database: env.AUTH_DB,
      secret: env.BETTER_AUTH_SECRET,
      baseURL: env.BETTER_AUTH_URL,
      trustedOrigins: [env.BETTER_AUTH_URL],
    });
    if (path.startsWith("/api/auth/")) return auth.handler(request);
    if (path === "/api/scenarios" || path.startsWith("/api/scenarios/")) {
      const session = await auth.api.getSession({ headers: request.headers });
      if (!session)
        return Response.json(
          { error: "Authentification requise." },
          { status: 401, headers: noStore },
        );
      return scenarioApi(
        request,
        env.AUTH_DB,
        env.ASSETS,
        session.user.id,
        env.OPENAI_API_KEY,
      );
    }
    if (path === "/api/pulsify-token" && request.method === "GET") {
      const session = await auth.api.getSession({ headers: request.headers });
      if (!session)
        return Response.json(
          { error: "Authentification requise." },
          { status: 401, headers: noStore },
        );
      if (!env.PULSIFY_CLOUD_URL) {
        return Response.json(
          { error: "Pulsify Cloud n’est pas encore configuré." },
          { status: 503, headers: noStore },
        );
      }
      // Le sujet vient uniquement de Better Auth. Ce jeton identifie le joueur ;
      // les droits sur les documents sont définis séparément dans Pulsify Cloud.
      const token = await signCloudToken(
        { subject: session.user.id },
        env.PULSIFY_TOKEN_SECRET,
        { expiresIn: "15m" },
      );
      return new Response(token, {
        headers: { ...noStore, "Content-Type": "text/plain; charset=utf-8" },
      });
    }
    return new Response("Page introuvable", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
