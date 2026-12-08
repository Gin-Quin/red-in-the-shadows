import type { Explanation } from "./glossary";

const normalize = (label: string) =>
  label.toLocaleLowerCase("fr").replaceAll("'", "’");
const escape = (label: string) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function indexKeywords(entries: Explanation[]) {
  const bySource = new Map<string, Explanation>();
  const names = new Map<string, Explanation>();
  const contextual = new Map<
    string,
    Map<string, { label: string; entry: Explanation }>
  >();
  for (const entry of entries) {
    if (!bySource.has(entry.source)) bySource.set(entry.source, entry);
    if (!entry.sourceOnly)
      for (const label of [entry.name, ...entry.aliases])
        names.set(normalize(label), entry);
    for (const label of entry.contextAliases?.labels ?? []) {
      const key = normalize(label);
      if (!contextual.has(key)) contextual.set(key, new Map());
      const chapters = contextual.get(key)!;
      const previous = chapters.get(entry.contextAliases!.chapter);
      if (!previous || (previous.entry.sourceOnly && !entry.sourceOnly))
        chapters.set(entry.contextAliases!.chapter, { label, entry });
    }
  }
  const alternatives = [...new Set([...names.keys(), ...contextual.keys()])]
    .sort((a, b) => b.length - a.length)
    .map((name) => escape(name).replaceAll("’", "['’]"))
    .join("|");
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}_])(?:${alternatives})(?![\\p{L}\\p{N}_])`,
    "giu",
  );
  const find = (label: string, chapter?: string) => {
    const context = contextual.get(normalize(label))?.get(chapter ?? "");
    const named = names.get(normalize(label));
    return context &&
      (context.label === label || context.label.includes(" ")) &&
      (!named || named.cardId)
      ? context.entry
      : named;
  };
  return {
    find,
    bySource,
    findInChapter: (label: string, chapter: string) =>
      contextual.get(normalize(label))?.get(chapter)?.entry,
    *matches(text: string, chapter?: string) {
      for (const match of text.matchAll(pattern)) {
        const entry = find(match[0], chapter);
        if (entry) yield { index: match.index, label: match[0], entry };
      }
    },
  };
}

/** Résout les liens Markdown relativement au chapitre, y compris sur /regles. */
export function rulebookSource(href: string, chapter?: string) {
  if (chapter && href.startsWith("#")) return `/regles/${chapter}${href}`;
  if (chapter && /^[a-z0-9-]+(?:#[a-z0-9-]+)?$/.test(href))
    return `/regles/${href}`;
  if (/^\/regles\/[a-z0-9-]+(?:#[a-z0-9-]+)?$/.test(href)) return href;
  return undefined;
}
