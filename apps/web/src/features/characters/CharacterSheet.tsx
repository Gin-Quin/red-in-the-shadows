import { $, type Observable, useMemo } from "@gin-quin/voby";
import icons from "../../assets/sheet-attributes.webp";
import connectors from "../../assets/sheet-connectors.svg";
import figure from "../../assets/sheet-figure.webp";
import slotIcons from "../../assets/sheet-slots.webp";
import statIcons from "../../assets/sheet-stats.webp";
import { closeSheet } from "../../lib/router";
import { useKeywordScope } from "../keywords/useKeywordScope";
import "./character-sheet.css";

const ATTRIBUTES = [
  ["Muscle", "Force physique"],
  ["Finesse", "Agilité, précision"],
  ["Grit", "Résistance physique"],
  ["Mind", "Intelligence, technologie"],
  ["Will", "Volonté, résistance mentale"],
  ["Cool", "Charisme, perception"],
  ["Magic", "Puissance magique"],
] as const;
type Attribute = (typeof ATTRIBUTES)[number][0];

// Compétences du livre : attributs (Melee prend le plus élevé des deux),
// usage et spécialisations. Une liste d’attributs vide ou des
// spécialisations `null` = « À définir ». Sur la fiche, les compétences à
// spécialisations forment une colonne large, les autres une colonne étroite.
const SKILLS: [
  name: string,
  attributes: Attribute[],
  usage: string,
  specializations: string[] | null,
][] = [
  [
    "Melee",
    ["Muscle", "Finesse"],
    "Combat au corps à corps",
    ["Blades", "Whips", "Impact", "Unarmed"],
  ],
  [
    "Ranged",
    ["Finesse"],
    "Combat à distance",
    ["Pistols", "Crossbows", "Snipers", "Assault Rifles"],
  ],
  ["Stealth", ["Finesse"], "Discrétion, infiltration", []],
  [
    "Hacking",
    ["Mind"],
    "Réseaux, cibles câblées",
    ["Backdoor", "Cyber Defense", "Cyber Attack"],
  ],
  [
    "Sorcery",
    ["Magic"],
    "Lancer des sorts",
    ["Destruction", "Illusion", "Restoration", "Alteration"],
  ],
  ["Perception", ["Cool"], "Repérer, remarquer", []],
  ["Summoning", ["Magic"], "Invoquer", ["Spirits", "Elementals", "Demons"]],
  ["Athletics", ["Muscle"], "Escalade, efforts physiques", null],
  ["Influence", ["Cool"], "Convaincre, négocier", null],
  ["Piloting", ["Finesse"], "Conduire un véhicule", []],
];

// Dans l’ordre des emblèmes de sheet-stats.webp.
const STATS = [
  ["Esquive", "Finesse ÷ 3"],
  ["Armure", "Armure portée"],
  ["Déplacement", "3 + (Mus + Fin) ÷ 6"],
  ["Initiative", "2d6 + Fin + Cool"],
  ["Pare-feu", "(Hack + Cyber Def) ÷ 3"],
] as const;

// Paliers de vie et malus affichés, dans l’ordre des blessures.
const LIFE = [
  ["En forme", ""],
  ["Blessé", "−1 dé"],
  ["Grave", "−2 dés"],
  ["Inconscient", ""],
] as const;

// Icônes de sheet-slots.webp, dans l’ordre de l’image.
const GLYPHS = [
  "helmet",
  "eye",
  "metal",
  "necklace",
  "armor",
  "core",
  "arm",
  "ring",
  "weapon",
  "consumable",
  "module",
  "boots",
  "backpack",
  "ability",
  "health",
  "fatigue",
] as const;

// Un emplacement montre l’icône de ce qu’il reçoit.
// Nature : équipement (rouge, par défaut), implant
// (cyan), l’un ou l’autre (`either`) ou carte de capacité.
type SlotType = [
  glyph: (typeof GLYPHS)[number],
  name: string,
  kind?: "implant" | "either" | "ability",
];
const weapon = (set: number): SlotType => ["weapon", `Set ${set} : arme`];
const CONSUMABLE: SlotType = ["consumable", "Consommable"];

// Emplacements portés, de la tête à la taille : deux par côté et par rangée,
// de part et d’autre de la silhouette. Un groupe : [partie du corps,
// ...emplacements].
type Group = [part: string, ...slots: SlotType[]];
const BODY: [left: Group[], right: Group[]][] = [
  [
    [
      ["Tête", ["helmet", "Tête : casque ou implant", "either"]],
      ["Yeux", ["eye", "Yeux : implant", "implant"]],
    ],
    [
      ["Hacking", ["module", "Module de hacking", "implant"]],
      ["Cou", ["necklace", "Collier"]],
    ],
  ],
  [
    [["Torse", ["armor", "Armure"], ["core", "Torse : implant", "implant"]]],
    [
      ["Bras", ["arm", "Bras : implant", "implant"]],
      ["Main", ["ring", "Anneau"]],
    ],
  ],
  [[["Set 1", weapon(1), weapon(1)]], [["Set 2", weapon(2), weapon(2)]]],
  [
    [["Consommables", CONSUMABLE, CONSUMABLE]],
    [
      ["", CONSUMABLE],
      ["Jambes", ["boots", "Jambes : bottes ou implant", "either"]],
    ],
  ],
];

// Icônes : une seule image de 7 cases, dans l’ordre de ATTRIBUTES.
const Icon = ({ attribute }: { attribute: Attribute }) => (
  <i
    class="icon"
    role="img"
    aria-label={attribute}
    style={`--index: ${ATTRIBUTES.findIndex(([name]) => name === attribute)}`}
  />
);

// Icône d’une image de cases alignées, teintée par la couleur du texte :
// sheet-slots.webp, ou sheet-stats.webp dans les statistiques et les états.
const Glyph = ({ index }: { index: number }) => (
  <i class="glyph" aria-hidden="true" style={`--index: ${index}`} />
);

const times = (count: number) => Array.from({ length: count });

/**
 * Points de 1 à `count` : cliquer un point remplit jusqu’à lui ; recliquer
 * le dernier point rempli le vide. `max` verrouille les points au-delà (une
 * spécialisation ne dépasse pas sa compétence).
 * ponytail: valeurs locales à la page, perdues au rechargement ; à relier
 * aux données du personnage quand elles existeront.
 */
function Dots(props: {
  label: string;
  value: Observable<number>;
  count?: number;
  max?: () => number;
}) {
  const { label, value, count = 7, max = () => count } = props;
  const filled = () => Math.min(value(), max());
  return (
    <span class="dots" role="group" aria-label={label}>
      {times(count).map((_, index) => (
        <button
          type="button"
          class={() =>
            filled() > index ? "dot on" : index < max() ? "dot" : "dot locked"
          }
          aria-label={`${label} ${index + 1}`}
          disabled={() => index >= max()}
          onClick={() => value(filled() === index + 1 ? index : index + 1)}
        />
      ))}
    </span>
  );
}

/**
 * Points d’une réserve (vie, fatigue), du rang `from` + 1 au rang `to`. Il
 * en reste `left` : cliquer un point laisse la réserve à ce rang ; recliquer
 * le dernier point restant l’enlève.
 */
function Points(props: {
  label: string;
  from: () => number;
  to: () => number;
  left: () => number;
  set: (left: number) => void;
}) {
  return (
    <span class="dots" role="group" aria-label={props.label}>
      {() =>
        times(props.to() - props.from()).map((_, index) => {
          const rank = props.from() + index + 1;
          return (
            <button
              type="button"
              class={() => (props.left() >= rank ? "dot on" : "dot")}
              aria-label={`${props.label} ${rank}`}
              onClick={() => props.set(props.left() === rank ? rank - 1 : rank)}
            />
          );
        })
      }
    </span>
  );
}

// Tous les emplacements ont la même taille : une carte posée n’y montre
// que son icône.
const Slot = ({ type: [glyph, name, kind] }: { type: SlotType }) => (
  <div class={`slot ${kind ?? ""}`} role="img" aria-label={name}>
    <Glyph index={GLYPHS.indexOf(glyph)} />
  </div>
);

function Part(props: { side: "left" | "right"; row: number; groups: Group[] }) {
  return (
    <div class={`part ${props.side}`} style={`grid-row: ${props.row}`}>
      {props.groups.map(([part, ...slots]) => (
        <div class="group">
          <b>{part}</b>
          <div class="slots">
            {slots.map((type) => (
              <Slot type={type} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Fiche de personnage vierge, au format paysage (environ 2:1). Elle se met à
 * l’échelle de son conteneur : toutes ses dimensions sont en `cqw`.
 * `onClose` ajoute la croix de fermeture, pour la modale.
 */
export function CharacterSheet(props: { onClose?: () => void }) {
  // À la création, tout attribut part de 1, sauf Magic, de 0.
  const attributes = Object.fromEntries(
    ATTRIBUTES.map(([name]) => [name, $(name === "Magic" ? 0 : 1)]),
  ) as Record<Attribute, Observable<number>>;
  const { Grit, Will } = attributes;
  const metal = $(0);

  // Vie : la jauge compte quatre tiers de la vie maximale, un par palier de
  // blessure, seuils arrondis à l’inférieur. `marks` : PV perdus à chaque
  // seuil ; le dernier est la mort.
  const life = useMemo(() => 12 + 2 * Grit() + Will());
  const marks = useMemo(() =>
    [0, 1, 2, 3, 4].map((thirds) => Math.floor((thirds * life()) / 3)),
  );
  const total = () => marks()[4]!;
  const wounds = $(0);
  const lost = () => Math.min(wounds(), total());
  // Palier atteint : 0 en forme, 1 blessé, 2 grave, 3 inconscient, 4 mort.
  const tier = () => marks().filter((mark) => mark && lost() >= mark).length;

  const stamina = useMemo(() => 2 * Will() + Grit());
  const spent = $(0);
  const rest = () => Math.max(0, stamina() - spent());

  const Skill = ([
    name,
    keys,
    usage,
    specializations,
  ]: (typeof SKILLS)[number]) => {
    const rank = $(0);
    return (
      <div
        class={() =>
          (specializations?.length ? "skill wide" : "skill") +
          (rank() ? " on" : "")
        }
      >
        <div class="skill-name">
          {keys.map((key) => (
            <Icon attribute={key} />
          ))}
          <b>{name}</b>
        </div>
        <small>{usage}</small>
        <div class="rank">
          <Dots label={`${name} : rang`} value={rank} />
        </div>
        {specializations?.length ? (
          <div class="specializations">
            {specializations.map((specialization) => (
              <div class="spec">
                <span>{specialization}</span>
                <Dots label={specialization} value={$(0)} max={rank} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <div class="sheet" ref={useKeywordScope(undefined, { automatic: false })}>
      <div
        class="sheet-inner"
        style={{
          "--icons": `url("${icons}")`,
          "--slot-icons": `url("${slotIcons}")`,
          "--stat-icons": `url("${statIcons}")`,
        }}
      >
        <header
          class="sheet-head"
          style={{ "--banner": 'url("/regles/images/accueil.webp")' }}
        >
          <div class="sheet-title">
            <strong>
              Red in the <b>Shadows</b>
            </strong>
            <span>Fiche de personnage</span>
          </div>
          <div class="sheet-identity">
            {["Nom / Alias", "Métatype", "Joueur", "XP", "Nyuan (¥)"].map(
              (label) => (
                <div class="field">
                  <small>{label}</small>
                </div>
              ),
            )}
          </div>
          {props.onClose && (
            <button
              type="button"
              class="sheet-close"
              aria-label="Fermer la fiche"
              onClick={props.onClose}
            />
          )}
        </header>

        <div class="sheet-side">
          <section class="sheet-panel attributes">
            <h3>Attributs</h3>
            {ATTRIBUTES.map(([name, hint]) => (
              <div class="attribute">
                <Icon attribute={name} />
                <b>{name}</b>
                <small>{hint}</small>
                <Dots label={name} value={attributes[name]} />
              </div>
            ))}
            <div class="attribute">
              <Glyph index={GLYPHS.indexOf("metal")} />
              <b data-keyword="Métal">Métal</b>
              <small>Part mécanique du corps</small>
              <Dots label="Métal" value={metal} />
            </div>
          </section>

          <div class="vital gauge" data-tier={tier}>
            <Glyph index={GLYPHS.indexOf("health")} />
            <b>PV</b>
            <small>12 + 2 × Grit + Will</small>
            <output data-keyword={() => (tier() === 4 ? "Blessures" : "PV")}>
              {() => (tier() < 4 ? `${life() - lost()} / ${life()}` : "Mort")}
            </output>
            <div class="pool">
              {LIFE.map(([name, malus], index) => (
                <div
                  class={() =>
                    tier() === index
                      ? "tier current"
                      : tier() > index
                        ? "tier spent"
                        : "tier"
                  }
                >
                  <b>{name}</b>
                  <small>{malus}</small>
                  <Points
                    label={name}
                    from={() => total() - marks()[index + 1]!}
                    to={() => total() - marks()[index]!}
                    left={() => total() - lost()}
                    set={(left) => wounds(total() - left)}
                  />
                </div>
              ))}
            </div>
          </div>
          <div class="vital gauge">
            <Glyph index={GLYPHS.indexOf("fatigue")} />
            <b>Fatigue</b>
            <small>2 × Will + Grit</small>
            <output data-keyword="Fatigue">
              {() => `${rest()} / ${stamina()}`}
            </output>
            <div class="pool">
              <Points
                label="Fatigue"
                from={() => 0}
                to={stamina}
                left={rest}
                set={(left) => spent(stamina() - left)}
              />
            </div>
          </div>
        </div>

        <div class="body">
          <div
            class="figure"
            role="img"
            aria-label="Silhouette du personnage"
            style={{
              "--figure": `url("${figure}")`,
              "--connectors": `url("${connectors}")`,
            }}
          />
          {BODY.flatMap(([left, right], index) => [
            <Part side="left" row={index + 1} groups={left} />,
            <Part side="right" row={index + 1} groups={right} />,
          ])}
        </div>

        <div class="sheet-stats">
          {STATS.map(([name, formula], index) => (
            <div class="stat" data-keyword={name} aria-label={name}>
              <Glyph index={index} />
              <span class="box" aria-hidden="true" />
              <b>{name}</b>
              <small>{formula}</small>
            </div>
          ))}
        </div>

        <section class="sheet-panel skills">
          <h3>Compétences</h3>
          {SKILLS.map(Skill)}
        </section>

        <div class="group backpack">
          <b>Sac à dos</b>
          <small>9 objets, inutilisables en combat</small>
          <div class="slots">
            {times(9).map(() => (
              <Slot type={["backpack", "Sac à dos : objet"]} />
            ))}
          </div>
        </div>

        <section class="sheet-panel deck">
          <h3>Capacités</h3>
          <small>Techniques, sorts, invocations et scripts</small>
          <div class="slots">
            {times(16).map(() => (
              <Slot type={["ability", "Capacité", "ability"]} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/**
 * La fiche en modale, à 80 % de l’écran. Échap, la croix ou un clic hors de
 * la fiche la ferment.
 */
export function SheetModal() {
  return (
    <dialog
      class="sheet-modal"
      ref={(dialog) => dialog.showModal()}
      onClose={closeSheet}
      onClick={(event) => event.target === event.currentTarget && closeSheet()}
    >
      <CharacterSheet onClose={closeSheet} />
    </dialog>
  );
}
