import { bestiaryCatalogCodec } from "../../../../packages/game/src/catalogs/bestiary";
import { equipmentCatalogCodec } from "../../../../packages/game/src/catalogs/equipment";
import { spellsCatalogCodec } from "../../../../packages/game/src/catalogs/spells";
import { techniquesCatalogCodec } from "../../../../packages/game/src/catalogs/techniques";
import { hackingCatalogCodec } from "../../../../packages/game/src/catalogs/hacking";
import { cyberwareCatalogCodec } from "../../../../packages/game/src/catalogs/cyberware";
import type { Catalogs } from "../../../../packages/game/src/combat";

const codecs = {
  bestiary: bestiaryCatalogCodec,
  equipment: equipmentCatalogCodec,
  spells: spellsCatalogCodec,
  techniques: techniquesCatalogCodec,
  hacking: hackingCatalogCodec,
  cyberware: cyberwareCatalogCodec,
};
type Family = keyof typeof codecs;
type Decoded<T extends Family> = ReturnType<(typeof codecs)[T]["decode"]>;

const requests = new Map<Family, Promise<unknown>>();
/** Fichier Codec d’un catalogue, téléchargé et décodé une fois par visite. */
export function loadCatalog<T extends Family>(type: T): Promise<Decoded<T>> {
  let request = requests.get(type);
  if (!request) {
    request = fetch(`/api/catalogs/${type}`)
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.arrayBuffer();
      })
      .then((bytes) => codecs[type].decode(new Uint8Array(bytes)));
    // Un échec se retente à la demande suivante.
    request.catch(() => requests.delete(type));
    requests.set(type, request);
  }
  return request as Promise<Decoded<T>>;
}

/** Définitions du moteur et cartes supplémentaires des fiches de test. */
export interface CombatPreviewCatalogs extends Catalogs {
  hacking: Decoded<"hacking">["definitions"];
  cyberware: Decoded<"cyberware">["definitions"];
}
export const loadCombatCatalogs = (): Promise<CombatPreviewCatalogs> =>
  Promise.all([
    loadCatalog("bestiary"),
    loadCatalog("equipment"),
    loadCatalog("spells"),
    loadCatalog("techniques"),
    loadCatalog("hacking"),
    loadCatalog("cyberware"),
  ]).then(([bestiary, equipment, spells, techniques, hacking, cyberware]) => ({
    bestiary: bestiary.definitions,
    equipment: equipment.definitions,
    spells: spells.definitions,
    techniques: techniques.definitions,
    hacking: hacking.definitions,
    cyberware: cyberware.definitions,
  }));
