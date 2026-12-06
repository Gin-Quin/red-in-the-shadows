import attributeIcons from "../../assets/sheet-attributes.webp";
import slotIcons from "../../assets/sheet-slots.webp";
import statIcons from "../../assets/sheet-stats.webp";
import portraits from "../../../../../content/rulebook/bestiary-portraits.json";
import cyberwareIcons from "../../../../../content/rulebook/cyberware-icons.json";
import equipmentIcons from "../../../../../content/rulebook/equipment-icons.json";
import hackingIcons from "../../../../../content/rulebook/hacking-icons.json";
import spellIcons from "../../../../../content/rulebook/spell-icons.json";
import techniqueIcons from "../../../../../content/rulebook/technique-icons.json";
import {
  creatureTypes,
  creatureVariants,
  type BestiaryDefinition,
} from "../../../../../packages/game/src/catalogs/bestiary";
import {
  attributes,
  skills,
  specializations,
  stats,
} from "../../../../../packages/game/src/shared";
import { useKeywordScope } from "../keywords/useKeywordScope";
import "./npc-sheet.css";

type Attack = BestiaryDefinition["attacks"][number];
type Profile = BestiaryDefinition["profile"];

/** Nom et adresse d’une carte citée par son identifiant (sort, équipement…). */
export type ResolveCard = (
  id: string,
) => { name: string; href: string } | undefined;

// Les trois sortes de dés et leur couleur (voir npc-sheet.css).
type DieKind = "base" | "effects" | "power";
const DICE: Record<DieKind, [one: string, many: string]> = {
  base: ["dé de base", "dés de base"],
  effects: ["dé d’effets", "dés d’effets"],
  power: ["dé de pouvoir", "dés de pouvoir"],
};

/** Petit cube en perspective, suivi du nombre de dés. */
export function Dice({ kind, count }: { kind: DieKind; count: number }) {
  const label = `${count} ${DICE[kind][count > 1 ? 1 : 0]}`;
  return (
    <span
      class={`dice dice--${kind}`}
      data-keyword={DICE[kind][1]}
      aria-label={label}
    >
      <svg viewBox="0 0 16 18" aria-hidden="true">
        <path class="die-top" d="M8 1 15 5 8 9 1 5Z" />
        <path class="die-left" d="M1 5 8 9V17L1 13Z" />
        <path class="die-right" d="M15 5 8 9V17L15 13Z" />
        <ellipse class="die-pip" cx="8" cy="5" rx="1.7" ry="0.95" />
      </svg>
      {count}
    </span>
  );
}

// Icônes des statistiques : image et case (sheet-stats.webp a 5 cases,
// sheet-slots.webp 16), et couleur.
const PROFILE: [
  id: keyof typeof stats & keyof Profile,
  sprite: "stat" | "slot",
  index: number,
  tone?: "red" | "violet",
][] = [
  ["health", "slot", 14, "red"],
  ["armor", "stat", 1],
  ["dodge", "stat", 0],
  ["movement", "stat", 2],
  ["initiative", "stat", 3],
  ["fatigue", "slot", 15, "violet"],
  ["metal", "slot", 2],
  ["firewall", "stat", 4],
];

// Une valeur nulle de Métal ou de Pare-feu est implicite ; un Pare-feu négatif s’affiche.
const shown = (id: keyof Profile, profile: Profile) =>
  profile[id] !== undefined &&
  ((id !== "metal" && id !== "firewall") || profile[id] !== 0);

const signed = (value: number) => (value >= 0 ? `+${value}` : `${value}`);

/**
 * Texte d’une fiche : `identifiant` et [lien](chapitre#ancre) deviennent des
 * liens, le reste reste du texte brut.
 */
function Rich({ text, resolve }: { text: string; resolve: ResolveCard }) {
  return text.split(/(`[a-z0-9-]+`|\[[^\]]+\]\([^)]+\))/).map((part) => {
    const id = /^`([a-z0-9-]+)`$/.exec(part)?.[1];
    if (id) {
      const card = resolve(id);
      return card ? <a href={card.href}>{card.name}</a> : <code>{id}</code>;
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link)
      return (
        <a
          href={`/regles/${link[2]!.startsWith("#") ? "bestiaire" : ""}${link[2]}`}
        >
          {link[1]}
        </a>
      );
    return part;
  });
}

function range(npc: BestiaryDefinition, attack: Attack) {
  const context = npc.attackContexts.find(({ id }) => id === attack.id);
  const { range, targeting } = attack;
  let text =
    range.type === "contact"
      ? "Contact"
      : range.type === "hacking-link"
        ? `Liaison ${context?.linkDistance ?? "?"}`
        : range.type === "cells" && range.distance.type === "fixed"
          ? String(range.distance.value)
          : "À définir";
  if (targeting.type === "area") {
    if (targeting.shape.type === "adjacent") return "Cases adjacentes";
    if (targeting.shape.type === "square") {
      const shape = `${targeting.shape.width}×${targeting.shape.height}`;
      text =
        targeting.origin === "adjacent-cell"
          ? `Zone ${shape} adjacente`
          : `${text} · zone ${shape}`;
    }
  }
  return text;
}

function AttackRow(props: {
  npc: BestiaryDefinition;
  attack: Attack;
  resolve: ResolveCard;
}) {
  const { npc, attack, resolve } = props;
  // « Trait de force (`force-bolt`) » : le nom renvoie à la carte du sort.
  const [, name = attack.name, id] =
    /^(.*) \(`([a-z0-9-]+)`\)$/.exec(attack.name) ?? [];
  const card = id ? resolve(id) : undefined;
  const remote = npc.attackContexts.find(
    (context) => context.id === attack.id,
  )?.remotePool;
  const extra = attack.dice.type === "none" ? undefined : attack.dice;
  return (
    <tr>
      <th scope="row">{card ? <a href={card.href}>{name}</a> : name}</th>
      <td class="npc-dice">
        <Dice
          kind="base"
          count={attack.pool.type === "fixed" ? attack.pool.dice : 0}
        />
        {extra && <Dice kind={extra.type} count={extra.count} />}
        {remote !== undefined && (
          <small title="Réserve à distance">
            <Dice kind="base" count={remote} /> à distance
          </small>
        )}
      </td>
      <td class="npc-range">{range(npc, attack)}</td>
      <td>
        <Rich text={attack.rulesText} resolve={resolve} />
      </td>
    </tr>
  );
}

/** Case d’une planche d’illustrations, en fond CSS. */
const atlasCell = (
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

// Icône d’une carte (équipement, implant, sort, technique, programme), par
// identifiant. Les cartes encore sans illustration gardent l’emplacement vide
// des cartes du livre.
const cardIcons = new Map(
  [
    ...equipmentIcons,
    ...cyberwareIcons,
    ...spellIcons,
    ...techniqueIcons,
    ...hackingIcons,
  ].flatMap((atlas) =>
    atlas.ids.map((id, index) => [id, atlasCell(atlas, index)] as const),
  ),
);

/** Tuile d’une carte citée : icône, nom lié, note dessous, complément à droite. */
function Tile(props: {
  id: string;
  resolve: ResolveCard;
  note?: string;
  tone?: "ability";
  children?: JSX.Child;
}) {
  const { id, resolve, note, tone, children } = props;
  const card = resolve(id);
  const icon = cardIcons.get(id);
  return (
    <span class={`npc-item${tone ? ` npc-item--${tone}` : ""}`}>
      <i
        class={`card-art${icon ? " card-art--illustrated" : ""}`}
        style={icon}
      />
      <span>
        {card ? <a href={card.href}>{card.name}</a> : id}
        {note && <small>{note}</small>}
      </span>
      {children}
    </span>
  );
}

/** Portrait découpé dans sa planche, aux proportions de la case. */
function Portrait({ npc }: { npc: BestiaryDefinition }) {
  const art = npc.illustration;
  if (art?.type !== "atlas") return <div class="npc-portrait" />;
  const sheet = portraits.find((atlas) => atlas.file === art.file);
  return (
    <div
      class="npc-portrait"
      role="img"
      aria-label={`Portrait : ${npc.name}`}
      style={{
        aspectRatio: sheet ? `${sheet.width} / ${sheet.height}` : undefined,
        ...atlasCell(art, art.index),
      }}
    />
  );
}

/**
 * Fiche d’un PNJ du bestiaire : micro-fiche dense, attaques à gauche du
 * portrait. Lit une définition décodée du fichier Codec, sans Markdown.
 */
export function NpcSheet(props: {
  npc: BestiaryDefinition;
  resolve: ResolveCard;
  /** Niveau du titre dans la page (3 par défaut). */
  level?: number;
  /**
   * Fiche dans le livre : seuls les pictos et les liens écrits ouvrent une
   * explication, pas le texte ni le nom de la fiche que le lecteur a sous les yeux.
   */
  rulebook?: boolean;
}) {
  const { npc, resolve, level = 3, rulebook } = props;
  const Heading = `h${level}` as "h3";
  const type = `${creatureTypes[npc.creatureType]}${npc.variant ? (creatureVariants[npc.variant] ?? "") : ""}`;
  const attributeIds = (
    Object.keys(attributes) as (keyof typeof attributes)[]
  ).filter((id) => id !== "magic" || npc.attributes.magic > 0);
  const ranked = npc.skills.filter((skill) => skill.rank > 0);

  return (
    <div
      class="npc-sheet"
      ref={useKeywordScope("bestiaire", { automatic: !rulebook })}
      data-tier={npc.tier}
      style={{
        "--attribute-icons": `url("${attributeIcons}")`,
        "--stat-icons": `url("${statIcons}")`,
        "--slot-icons": `url("${slotIcons}")`,
      }}
    >
      <div class="npc-body">
        <header class="npc-header">
          <Heading class="npc-name">
            {rulebook ? (
              npc.name
            ) : (
              <span data-keyword-source={`/regles/bestiaire#${npc.id}`}>
                {npc.name}
              </span>
            )}
          </Heading>
          <p class="npc-tags">
            {type}
            {npc.metatype && ` · ${npc.metatype}`}
          </p>
          {npc.tier && <span class="npc-tier">Tier {npc.tier}</span>}
        </header>
        <p class="npc-description">
          <Rich text={npc.description} resolve={resolve} />
        </p>

        <ul class="npc-attributes" aria-label="Attributs">
          {attributeIds.map((id) => (
            <li
              data-keyword={rulebook ? undefined : attributes[id]}
              aria-label={attributes[id]}
            >
              <i
                class="npc-attribute-icon"
                style={`--index: ${Object.keys(attributes).indexOf(id)}`}
              />
              <b>{npc.attributes[id] ?? "—"}</b>
              <small>{attributes[id]}</small>
            </li>
          ))}
        </ul>

        <ul class="npc-profile" aria-label="Profil">
          {PROFILE.filter(([id]) => shown(id, npc.profile)).map(
            ([id, sprite, index, tone]) => {
              const value = npc.profile[id]!;
              const flight =
                id === "movement" && npc.profile.movementMode === "flight";
              return (
                <li
                  data-keyword={rulebook ? undefined : stats[id]}
                  data-keyword-label={
                    rulebook
                      ? undefined
                      : `${stats[id]}${flight ? " (vol)" : ""}`
                  }
                >
                  <i
                    class={`npc-glyph npc-glyph--${sprite}`}
                    data-tone={tone}
                    style={`--index: ${index}`}
                  />
                  <b>
                    {id === "initiative"
                      ? signed(value)
                      : String(value).replace("-", "−")}
                    {flight && <small> vol</small>}
                  </b>
                  <small>{stats[id]}</small>
                </li>
              );
            },
          )}
        </ul>

        {(ranked.length > 0 || npc.capabilities.length > 0) && (
          <dl class="npc-lines">
            {ranked.length > 0 && (
              <div>
                <dt>Compétences</dt>
                <dd class="npc-skills">
                  {ranked.map(({ skillId, rank }) => {
                    const skill = skills[skillId as keyof typeof skills];
                    return (
                      <span class="npc-skill">
                        {skill.attributeIds.map((id, index) => (
                          <>
                            {index > 0 && (
                              <span class="npc-skill-or" aria-hidden="true">
                                /
                              </span>
                            )}
                            <i
                              class="npc-attribute-icon"
                              data-keyword={attributes[id]}
                              aria-label={attributes[id]}
                              style={`--index: ${Object.keys(attributes).indexOf(id)}`}
                            />
                          </>
                        ))}
                        {skill.name}
                        <b>{rank}</b>
                        {npc.specializations.map(
                          ({ specializationId, rank }) => {
                            const spec =
                              specializations[
                                specializationId as keyof typeof specializations
                              ];
                            return (
                              spec.skillId === skillId && (
                                <span
                                  class="npc-spec"
                                  data-keyword={
                                    rulebook ? undefined : spec.name
                                  }
                                >
                                  {spec.name}
                                  <b>+{rank}</b>
                                </span>
                              )
                            );
                          },
                        )}
                      </span>
                    );
                  })}
                </dd>
              </div>
            )}
            {npc.capabilities.length > 0 && (
              <div>
                <dt>Capacités</dt>
                <dd class="npc-items">
                  {npc.capabilities.map(({ reference, fatigue, pool }) => {
                    const id = reference.definitionId;
                    return (
                      <Tile
                        id={id}
                        resolve={resolve}
                        tone="ability"
                        note={
                          npc.creatureType === "machine" && fatigue === 0
                            ? "sans fatigue"
                            : `${fatigue} fatigue`
                        }
                      >
                        {pool !== undefined && (
                          <Dice kind="base" count={pool} />
                        )}
                      </Tile>
                    );
                  })}
                </dd>
              </div>
            )}
          </dl>
        )}

        {npc.attacks.length > 0 && (
          <table class="npc-attacks">
            <thead>
              <tr>
                <th scope="col">Attaque</th>
                <th scope="col">Dés</th>
                <th scope="col">Portée</th>
                <th scope="col">Effets</th>
              </tr>
            </thead>
            <tbody>
              {npc.attacks.map((attack) => (
                <AttackRow npc={npc} attack={attack} resolve={resolve} />
              ))}
            </tbody>
          </table>
        )}

        {npc.rulesText && (
          <p class="npc-special">
            <b>Spécial</b> <Rich text={npc.rulesText} resolve={resolve} />
          </p>
        )}

        {npc.equipment.length > 0 && (
          <dl class="npc-lines">
            <div>
              <dt>Équipement</dt>
              <dd class="npc-items">
                {npc.equipment.map(({ reference, count, annotation }) => (
                  <Tile
                    id={reference.definitionId}
                    resolve={resolve}
                    note={annotation}
                  >
                    {count > 1 && <b>×{count}</b>}
                  </Tile>
                ))}
              </dd>
            </div>
          </dl>
        )}
      </div>
      <Portrait npc={npc} />
    </div>
  );
}
