import {
  current,
  find,
  type Combat,
} from "../../../../../packages/game/src/combat";

/** Le MJ choisit son niveau. Un joueur reste sur celui de son personnage. */
export function combatView(
  c: Combat,
  viewer: string | undefined,
  level: string | undefined,
) {
  const requested = viewer ? find(c, viewer)?.level : level;
  const shown =
    c.levels.find(({ id }) => id === requested)?.id ?? c.levels[0]!.id;
  const actor = viewer ? undefined : current(c);
  return { shown, elsewhere: actor?.level !== shown ? actor : undefined };
}
