// Imports gérés par le bundler de Bun.
declare module "*.webp" {
  const url: string;
  export default url;
}
declare module "*.svg" {
  const url: string;
  export default url;
}
declare module "*.png" {
  const url: string;
  export default url;
}
declare module "*.css";
// Certains paquets Fontsource exportent leurs CSS sans extension (`./*` → `./*.css`).
declare module "@fontsource/*";
