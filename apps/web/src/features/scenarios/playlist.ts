/** Durée d’un média audio ou vidéo, en secondes, lue dans ses métadonnées. */
export function mediaSeconds(src: string) {
  return new Promise<number | undefined>((resolve) => {
    const player = document.createElement("video");
    player.preload = "metadata";
    player.onloadedmetadata = player.onerror = () => {
      resolve(Number.isFinite(player.duration) ? player.duration : undefined);
      player.removeAttribute("src");
      player.load();
    };
    player.src = src;
  });
}

/**
 * Piste et position, en secondes, d’une playlist jouée à la suite depuis
 * l’instant 0 ; `repeat` : reprend à la première piste après la dernière.
 * Rien avant le début, ni après la fin sans boucle.
 */
export function playlistAt(
  lengths: readonly number[],
  time: number,
  repeat: boolean,
): { track: number; offset: number } | undefined {
  const total = lengths.reduce((sum, length) => sum + length, 0);
  if (time < 0 || !(total > 0) || (time >= total && !repeat)) return;
  let offset = time % total;
  let track = 0;
  while (track < lengths.length - 1 && offset >= lengths[track]!)
    offset -= lengths[track++]!;
  return { track, offset };
}
