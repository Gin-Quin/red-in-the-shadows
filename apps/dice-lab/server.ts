import page from "./index.html";

const server = Bun.serve({
  hostname: "127.0.0.1",
  port: Number(process.env.DICE_LAB_PORT ?? 4317),
  routes: { "/": page },
});
console.log(`Simulateur de dés · ${server.url}`);
