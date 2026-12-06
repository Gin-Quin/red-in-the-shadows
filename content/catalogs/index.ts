import { coreCatalog } from "./core";
import { equipmentCatalog } from "./equipment";
import { spellsCatalog } from "./spells";
import { techniquesCatalog } from "./techniques";
import { bestiaryCatalog } from "./bestiary";
import { cyberwareCatalog } from "./cyberware";
import { hackingCatalog } from "./hacking";
import { metatypesCatalog } from "./metatypes";
import { vehiclesCatalog } from "./vehicles";
export {
  coreCatalog,
  equipmentCatalog,
  spellsCatalog,
  techniquesCatalog,
  bestiaryCatalog,
  cyberwareCatalog,
  hackingCatalog,
  metatypesCatalog,
  vehiclesCatalog,
};
export const baseCatalogs = [
  coreCatalog,
  equipmentCatalog,
  spellsCatalog,
  techniquesCatalog,
  bestiaryCatalog,
  cyberwareCatalog,
  hackingCatalog,
  metatypesCatalog,
  vehiclesCatalog,
] as const;
