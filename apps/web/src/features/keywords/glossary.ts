import { basicAction, isBasicAction } from "./basic-actions";
import { hackingCatalog } from "../../../../../content/catalogs/hacking";
import { cyberwareCatalog } from "../../../../../content/catalogs/cyberware";
import { equipmentCatalog } from "../../../../../content/catalogs/equipment";
import { spellsCatalog } from "../../../../../content/catalogs/spells";
import { techniquesCatalog } from "../../../../../content/catalogs/techniques";
import { vehiclesCatalog } from "../../../../../content/catalogs/vehicles";
import { catalogExpress, profileExpress, type ExpressCard } from "./express";
import { coreCatalog } from "../../../../../content/catalogs/core";
import { CHAPTERS, readChapter, slugify } from "../../rulebook";
import { bestiaryCatalog } from "../../../../../content/catalogs/bestiary";

export interface Explanation {
  cardId?: string;
  express?: ExpressCard;
  facts?: { label: string; value: string }[];
  textLabel?: string;
  name: string;
  aliases: string[];
  paragraphs: string[];
  source: string;
  sourceOnly?: boolean;
  contextAliases?: { chapter: string; labels: string[] };
}

// Les explications sont des extraits des mêmes chapitres que le livre.
// Les liens internes y deviennent des termes explorables et chaque extrait
// conserve un lien vers sa section d’origine.
const plain = (s: string) =>
  s
    .replace(/<[^>]*>/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|`/g, "")
    .trim();

function blocks(markdown: string): string[] {
  return markdown.split(/\n\s*\n/).flatMap((block) => {
    if (/^(?:!\[|<!--|<|#)/.test(block)) return [];
    if (block.startsWith("|")) {
      const [header, , ...rows] = table(block);
      return rows.map(([first, ...values]) =>
        [first, ...values.map((v, i) => header![i + 1] + " : " + v)].join(
          " · ",
        ),
      );
    }
    return block
      .split(/\n(?=- )/)
      .map((line) => plain(line.replace(/^- /, "")))
      .filter(Boolean);
  });
}

function table(block: string) {
  return block.split("\n").map((row) => row.split("|").slice(1, -1).map(plain));
}

export function buildGlossary() {
  const texts = new Map<string, string>();
  const entries: Explanation[] = [];
  const cards = new Map<string, Explanation>();
  const sections: Explanation[] = [];
  for (const chapter of CHAPTERS) {
    const markdown = readChapter(chapter);
    const headings = [...markdown.matchAll(/^(#{1,4}) (.+)$/gm)];
    const parents: { level: number; children: string[] }[] = [];
    for (const [i, heading] of headings.entries()) {
      const level = heading[1]!.length;
      const name = heading[2]!;
      const source = i ? chapter + "#" + slugify(name) : chapter;
      const text = markdown
        .slice(heading.index + heading[0].length, headings[i + 1]?.index)
        .trim();
      texts.set(source, text);
      const listed: string[] = [];
      for (const match of text.matchAll(
        /^\| Identifiant [^\n]*(?:\n\|[^\n]*)+/gm,
      )) {
        const [headers, , ...items] = table(match[0]);
        const nameColumn = headers!.indexOf("Nom");
        if (nameColumn < 0) continue;
        for (const row of items) {
          const id = row[0]!;
          listed.push(row[nameColumn]!);
          cards.set(id, {
            cardId: id,
            name: row[nameColumn]!,
            aliases: [],
            source: "/regles/" + chapter + "#" + id,
            facts: headers!
              .slice(1, -1)
              .flatMap((label, i) =>
                i + 1 === nameColumn ? [] : [{ label, value: row[i + 1]! }],
              ),
            textLabel: headers!.at(-1),
            paragraphs: [row.at(-1)!],
          });
        }
      }

      // Une rubrique sans texte explicatif présente ses cartes, ses créatures
      // ou ses sous-rubriques. Un renvoi de chapitre affiche son introduction.
      const paragraphs = blocks(text.split(/^\| Identifiant /m)[0]!.trim());
      if (!paragraphs.length) {
        for (const npc of text.matchAll(/<article class="npc" id="([^"]+)"/g)) {
          listed.push(bestiaryCatalog.definitions[npc[1]!]!.name);
        }
      }
      while (parents.length && parents.at(-1)!.level >= level) parents.pop();
      parents.at(-1)?.children.push(name);
      parents.push({ level, children: listed });
      sections.push({
        name,
        source: "/regles/" + source,
        aliases: [],
        paragraphs: paragraphs.length ? paragraphs : listed,
      });
    }
  }
  function section(source: string) {
    const value = texts.get(source);
    if (value === undefined)
      throw new Error("Section de glossaire introuvable : " + source);
    return value;
  }
  function add(names: string, source: string, paragraphs: string[]) {
    const [name, ...aliases] = names.split("|");
    entries.push({
      name: name!,
      aliases,
      source: "/regles/" + source,
      paragraphs,
    });
  }
  function rows(source: string) {
    return section(source)
      .split(/\n\s*\n/)
      .filter((block) => block.startsWith("|"))
      .flatMap((block) => table(block).slice(2));
  }

  const attrs = "attributs#les-sept-attributs";
  const skillList = "competences#liste-des-competences";
  const specs = "competences#specialisations";
  for (const [name, usage] of rows(attrs)) {
    add(name!, attrs, [
      usage!,
      ...blocks(section(attrs).replace(/^\|[^]*?\n\n/, "")),
    ]);
  }
  for (const [name, attributes, usage, specializations] of rows(skillList)) {
    add(name!, skillList, [
      usage!,
      "Attribut : " +
        attributes +
        (name === "Melee" ? " (le plus élevé)." : "."),
      "Spécialisations : " + specializations + ".",
      "Une compétence peut dépasser son attribut. Augmenter son rang coûte autant de points que le rang visé.",
    ]);
  }
  for (const [skill, name, usage] of rows(specs)) {
    add(name!, specs, [
      "Spécialisation de " + skill + " · " + usage,
      "Ajoutez son rang au test lorsqu’elle s’applique. Son rang ne dépasse pas celui de " +
        skill +
        ". Augmenter une spécialisation coûte deux fois le rang visé.",
    ]);
  }

  const derived = "attributs#statistiques-derivees";
  const statDetails: Record<string, [string, string]> = {
    "Vie maximale (PV)": ["PV|Vie maximale|points de vie", "combat#blessures"],
    "Fatigue maximale": ["Fatigue|Fatigue maximale", "attributs#fatigue"],
    Esquive: ["Esquive", "combat#attaque"],
    Déplacement: ["Déplacement", "combat#deplacement"],
    Initiative: ["Initiative", "combat#initiative"],
    Armure: ["Armure", "combat#armure"],
    "Pare-feu": ["Pare-feu", "hacking#test-de-hacking"],
  };
  for (const [name, formula] of rows(derived)) {
    const [names, source] = statDetails[name!]!;
    const details = blocks(section(source));
    const rule =
      name === "Pare-feu"
        ? details.filter((line) => line.includes("Pare-feu"))
        : name === "Esquive"
          ? details.slice(0, 3)
          : details;
    add(names, source, [
      ...(name === "Initiative" ? [] : [name + " · " + formula]),
      ...rule,
      ...(name === "Esquive" || name === "Déplacement"
        ? ["Toute statistique calculée est arrondie à l’inférieur."]
        : []),
    ]);
  }

  const topics = [
    ["Attribut|attributs", attrs],
    ["Compétence|compétences|test", "competences#faire-un-test"],
    ["Spécialisation|spécialisations", specs],
    ["Métatype|métatypes", "creation#metatype"],
    ["XP|points d’expérience", "creation#progression"],
    ["Argent|Nyuan", "creation#argent-de-depart"],
    ["Métal", "attributs#metal"],
    [
      "Blessures|blessure|blessé|grave|blessure légère|blessure grave|en forme|inconscient|mort",
      "combat#blessures",
    ],
    [
      "Set d’armes|sets d’armes|set 1|set 2|arme|armes",
      "equipement#sets-d-armes",
    ],
    ["Équipement", "equipement#emplacements"],
    ["Implant|implants", "cyberware#emplacements"],
    ["Module de hacking", "cyberware#module-de-hacking"],
    ["Sac à dos", "equipement#sac-a-dos"],
    ["Anneau|anneaux", "equipement#anneaux"],
    ["Collier|colliers", "equipement#colliers"],
    ["Casque|casques", "equipement#casques"],
    ["Bottes", "equipement#bottes"],
    ["Consommable|consommables", "equipement#consommables"],
    ["Capacité|capacités", "fiche#sac-a-dos-et-capacites"],
    ["Technique|techniques", "techniques"],
    ["Sort|sorts", "magie#lancer-un-sort"],
    ["Invocation|invocations|invoquer", "magie#invocations"],
    ["Script|scripts", "hacking#scripts"],
    ["Magie", "magie#acces-a-la-magie"],
    ["Technique magique|techniques magiques", "magie#techniques-magiques"],
    ["Adepte|adeptes", "magie#adeptes"],
    ["Tier|tiers", "introduction#tiers"],
    ["Connexion", "hacking#connexion"],
    ["Précision", "combat#precision"],
    ["Portée|contact", "equipement#caracteristiques-des-armes"],
    ["Déclenchée", "techniques#types-d-utilisation"],
    ["Seuil|réussite|réussites", "competences#faire-un-test"],
    [
      "Dés d’effets|dé d’effet|dé d’effets|éclair|éclairs",
      "combat#des-d-effets-et-eclairs",
    ],
    ["Dés de pouvoir|dé de pouvoir", "magie#des-de-pouvoir"],
    ["Dés de base|dé de base", "competences#faire-un-test"],
    ["Attaque|attaques|dés d’attaque", "combat#attaque"],
    ["Dégâts|dégât", "combat#degats"],
    ["Action|actions|point d’action|points d’action", "combat#actions"],
    ["Réaction|point de réaction|points de réaction", "combat#reaction"],
    ["Combat|tour", "combat#le-tour"],
  ] as const;
  for (const [names, source] of topics) {
    // Les listes de cartes occupent la suite de certaines sections.
    add(
      names,
      source,
      blocks(
        section(source)
          .split(/^\| Identifiant /m)[0]!
          .trim(),
      ),
    );
  }
  for (const [name] of rows("creation#metatype")) {
    const source = "creation#" + slugify(name!);
    add(name!, source, blocks(section(source)));
  }
  for (const [name, slots, use] of rows("cyberware#emplacements")) {
    if (name !== "Module de hacking")
      add(name!, "cyberware#emplacements", [
        "Emplacement d’implant : " + slots + ".",
        use!,
        "Chaque implant augmente le Métal du personnage.",
      ]);
  }
  for (const [name, meaning] of rows("hacking#vocabulaire")) {
    if (!entries.some((entry) => entry.name === name))
      add(name!, "hacking#vocabulaire", [meaning!]);
  }
  // Les noms des lignes ne sont pas forcément des titres de section.
  for (const [source, wanted] of [
    ["combat#actions", ["Viser", "Souffler"]],
    ["combat#actions-defensives", ["Sprint", "Mode défensif"]],
    ["hacking#spectres", ["Warden", "Stalker", "Reaper"]],
  ] as const) {
    for (const row of rows(source)) {
      if (wanted.some((name) => name === row[0]))
        add(row[0]!, source, [row.slice(1).join(" · ")]);
    }
  }
  for (const [name, meaning] of rows("hacking#reseaux")) {
    if (
      [
        "Accès",
        "Relais",
        "Données",
        "Contrôle",
        "Verrou",
        "Défense",
        "Cœur",
      ].includes(name!)
    ) {
      add(
        `Nœud ${name === "Accès" ? "d’accès" : "de " + name!.toLocaleLowerCase("fr")}`,
        "hacking#reseaux",
        [meaning!],
      );
      entries.at(-1)!.contextAliases = { chapter: "hacking", labels: [name!] };
    }
  }
  for (const [names, source] of [
    ["Six double", "competences#faire-un-test"],
    ["Difficulté|difficultés", "competences#faire-un-test"],
    ["Dépendant", "cyberware#metal"],
  ] as const)
    add(names, source, blocks(section(source)));
  for (const [names, label, source] of [
    ["Chute|chutes", "Chute", "combat#hauteur-et-chutes"],
    ["Surplomb", "Surplomb", "combat#hauteur-et-chutes"],
    ["Convalescence", "Convalescence", "cyberware#installation-et-retrait"],
    [
      "Implant défectueux|défectueux|défectueuse",
      "Défectueux",
      "cyberware#installation-et-retrait",
    ],
  ] as const) {
    const line = section(source)
      .split("\n")
      .find((line) => line.startsWith(`- **${label}**`));
    if (!line) throw new Error("Définition introuvable : " + label);
    add(names, source, [plain(line.replace(/^- \*\*[^*]+\*\*\s*:\s*/, ""))]);
  }
  add(
    "Panne|pannes",
    "cyberware#vulnerabilite",
    blocks(section("cyberware#vulnerabilite")).slice(2),
  );
  add(
    "Sonder",
    "hacking#exploration",
    blocks(section("hacking#exploration")).filter((line) =>
      line.includes("Sonder"),
    ),
  );
  for (const item of Object.values(coreCatalog.definitions)) {
    if (item.type === "status" || item.type === "keyword") {
      const paragraphs = [item.rulesText];
      if (item.type === "status") {
        if (item.stackable)
          paragraphs.push(...blocks(section("combat#en-feu-et-saignement")));
        else if (
          item.duration.type === "until" &&
          item.duration.eventId === "next-turn-end"
        )
          paragraphs.push(blocks(section("combat#etats"))[0]!);
      }
      add(
        item.name,
        item.source.chapter + "#" + item.source.section,
        paragraphs,
      );
    }
  }
  // Les tableaux et les listes nomment aussi des règles qui ne possèdent pas
  // d'ancre propre. Leur libellé court reste limité au chapitre pour éviter
  // de transformer des homonymes ordinaires dans le reste du livre.
  const namedRules: Explanation[] = [];
  for (const [sectionKey, body] of texts) {
    if (sectionKey === "bestiaire#index") continue;
    const chapter = sectionKey.split("#")[0]!;
    const source = "/regles/" + sectionKey;
    const remember = (name: string, paragraphs: string[]) => {
      if (
        (!isBasicAction(name) && !/^[\p{L}][\p{L}’' -]{2,59}$/u.test(name)) ||
        !paragraphs.some(Boolean)
      )
        return;
      namedRules.push({
        name,
        aliases: [],
        source,
        sourceOnly: true,
        contextAliases: { chapter, labels: [name] },
        paragraphs,
      });
    };
    for (const block of body.split(/\n\s*\n/)) {
      if (!block.startsWith("|") || block.startsWith("| Identifiant "))
        continue;
      const [header, , ...items] = table(block);
      for (const row of items) {
        const [name, ...values] = row;
        if (!name || !values.length) continue;
        remember(
          name,
          values.map((value, n) => `${header?.[n + 1] ?? ""} : ${value}`),
        );
      }
    }
    for (const line of body.split("\n")) {
      const match =
        /^\s*(?:-\s*|\d+\.\s*)?\*\*([^*]+)\*\*(?:\s*\([^)]*\))?\s*:\s*(.+)$/.exec(
          line,
        );
      if (match) remember(plain(match[1]!), [plain(match[2]!)]);
    }
  }
  const namedCounts = new Map<string, number>();
  for (const rule of namedRules) {
    const key = rule.name.toLocaleLowerCase("fr");
    namedCounts.set(key, (namedCounts.get(key) ?? 0) + 1);
  }
  for (const rule of namedRules) {
    if (
      rule.name.includes(" ") &&
      namedCounts.get(rule.name.toLocaleLowerCase("fr")) === 1
    )
      rule.sourceOnly = false;
  }
  // Les titres répétés ne peuvent pas être résolus sûrement dans la prose.
  const headingCounts = new Map<string, number>();
  for (const entry of sections) {
    const key = entry.name.toLocaleLowerCase("fr");
    headingCounts.set(key, (headingCounts.get(key) ?? 0) + 1);
  }
  for (const entry of sections)
    entry.sourceOnly =
      headingCounts.get(entry.name.toLocaleLowerCase("fr"))! > 1;

  for (const catalog of [equipmentCatalog, spellsCatalog, techniquesCatalog]) {
    for (const def of Object.values(catalog.definitions)) {
      const entry = cards.get(def.id);
      if (entry) entry.express = catalogExpress(def);
    }
  }
  for (const def of [
    ...Object.values(cyberwareCatalog.definitions),
    ...Object.values(hackingCatalog.definitions),
  ]) {
    const entry = cards.get(def.id);
    const attack = "attacks" in def && def.attacks[0];
    if (!entry || !attack) continue;
    const script = "kind" in def && def.kind === "script";
    entry.express = profileExpress(
      script
        ? { ...attack, costs: def.abilities[0]?.costs ?? attack.costs }
        : attack,
      def.rulesText,
    );
    entry.express.art = def.illustration;
  }
  // Les armes montées figurent dans un tableau de règles, hors des cartes à ID.
  for (const weapon of Object.values(vehiclesCatalog.definitions)) {
    if (weapon.type !== "mounted-weapon") continue;
    for (const entry of [...namedRules, ...sections]) {
      if (
        entry.name !== weapon.name ||
        !entry.source.startsWith("/regles/vehicules#")
      )
        continue;
      entry.express = catalogExpress(weapon);
      if (weapon.id === "tank-cannon" && entry.express)
        entry.express.lines.push(
          ...blocks(section("vehicules#canon-de-char")).filter((line) =>
            /^(Portée minimale|Tir en mouvement|Abri) :/.test(line),
          ),
        );
    }
  }
  const creatures: Explanation[] = Object.values(
    bestiaryCatalog.definitions,
  ).map((npc) => ({
    cardId: npc.id,
    name: npc.name,
    aliases: [],
    source: `/regles/bestiaire#${npc.id}`,
    facts: [
      ...(npc.tier ? [{ label: "Tier", value: String(npc.tier) }] : []),
      { label: "Armure", value: String(npc.profile.armor) },
    ],
    paragraphs: [npc.description, npc.rulesText].filter(Boolean).map(plain),
  }));
  // Les références de cartes présentes dans les extraits prennent leur nom
  // affiché. Pour un homonyme, le terme de règle reste prioritaire en prose.
  const all = [
    ...sections,
    ...namedRules,
    ...creatures,
    ...cards.values(),
    ...entries,
  ];
  const cardNames = (line: string) =>
    line.replace(/\b[a-z]+(?:-[a-z]+)+\b/g, (id) => cards.get(id)?.name ?? id);
  for (const entry of all) {
    if (
      !entry.cardId &&
      isBasicAction(entry.name) &&
      (entry.source.startsWith("/regles/combat#") ||
        (entry.name === "Parade" &&
          entry.source.startsWith("/regles/equipement#")))
    ) {
      entry.express = basicAction(entry.name);
    }
    entry.paragraphs = entry.paragraphs
      .filter((line) => line.trim())
      .map(cardNames);
    const card = entry.express;
    if (card) {
      card.lines = card.lines.map(cardNames);
      if (card.condition) card.condition = cardNames(card.condition);
      for (const outcome of card.outcomes ?? [])
        outcome.effect = cardNames(outcome.effect);
      for (const note of card.notes ?? []) note.text = cardNames(note.text);
    }
    for (const fact of entry.facts ?? []) fact.value = cardNames(fact.value);
  }
  return all;
}
