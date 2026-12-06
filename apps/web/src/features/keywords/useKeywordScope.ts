import { useCleanup } from "@gin-quin/voby";
import { attachKeywords, type KeywordOptions } from "./popovers";

/** Ref Voby pour enrichir les libellés statiques d’un composant. */
export function useKeywordScope(chapter?: string, options?: KeywordOptions) {
  let detach: (() => void) | undefined;
  useCleanup(() => detach?.());
  return (element: HTMLElement) => {
    detach?.();
    detach = attachKeywords(element, chapter, options);
  };
}
