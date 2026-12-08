/** Case d’une planche d’illustrations, en fond CSS. */
export const atlasCell = (
  atlas: { file: string; columns: number; rows: number },
  index: number,
) => {
  const { file, columns, rows } = atlas;
  const x = columns > 1 ? ((index % columns) / (columns - 1)) * 100 : 0;
  const y = rows > 1 ? (Math.floor(index / columns) / (rows - 1)) * 100 : 0;
  return {
    backgroundImage: `url("/regles/images/${file}")`,
    backgroundSize: `${columns * 100}% ${rows * 100}%`,
    backgroundPosition: `${x}% ${y}%`,
  };
};
