/** Métadonnées de lecture conservées hors des fichiers binaires du moteur. */
export interface EditorialTable {
  id: string;
  definitionIds: string[];
  headers: string[];
}
export interface EditorialDocument {
  chapterId: string;
  template: string;
  tables: EditorialTable[];
}

/** Montant en Nyuan avec une espace insécable avant le symbole. */
export const formatPrice = (price: number): string =>
  `${String(price).replace(/\B(?=(\d{3})+(?!\d))/g, " ")}\u00a0¥`;

export function markdownTable(
  headers: readonly string[],
  rows: readonly (readonly string[])[],
): string {
  return (
    [headers, headers.map(() => "---"), ...rows]
      .map((row) => `| ${row.join(" | ")} |`)
      .join("\n") + "\n"
  );
}
export function renderEditorial(
  document: EditorialDocument,
  row: (id: string, table: EditorialTable) => string[],
): string {
  let text = document.template;
  for (const table of document.tables) {
    const marker = `<!-- catalog-table:${table.id} -->`;
    if (!text.includes(marker))
      throw new Error(`Marqueur éditorial manquant : ${table.id}`);
    text = text.replace(
      marker,
      markdownTable(
        table.headers,
        table.definitionIds.map((id) => row(id, table)),
      ).trimEnd(),
    );
  }
  if (text.includes("<!-- catalog-table:"))
    throw new Error(`Table non rendue : ${document.chapterId}`);
  return text;
}
