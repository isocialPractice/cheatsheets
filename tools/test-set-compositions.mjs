// Holds the set compositions to the record of them, and to the two rules that
// record states rather than measures.
//
// ## What this file is for
//
// `api/cheatsheet/compositions.mjs` is the second design the repository holds
// at once, and the first thing in it that is not derived from a measurement: a
// set's palette is **chosen**, because there is no artwork to measure a hue off
// when a set has none. That is the gap this file stands in. The figures cannot
// be checked against an image, so they are checked against the record of them
// under **Set compositions** in `DESIGN_LANGUAGE.md` - every colour, every
// measured ratio, every cap, every stem and both step tables - the way
// `tools/test-composition-algorithm.mjs` reads the algorithm's figures back.
//
// Two rules are held as well, and neither is a figure:
//
// - **Every composition carries the recorded floors.** The three floors bound
//   what any seed may do to any sheet, each derived from the artwork, so a set
//   that lowered one would be a set permitted to be unreadable.
// - **A composition drawn after the mechanism landed is not one an earlier set
//   already used.** That is the whole of the standing rule this repository is
//   maintained under, and the first two entries are on record as the exception
//   with the reason, because both sets were drawn before a document could name
//   a composition at all.
//
// ## Why the record is parsed rather than retyped here
//
// A table retyped into a test is a third copy, and the failure it produces is
// "the test disagrees with both" rather than "the two records disagree". The
// tables under that heading are read out of the file, which is what makes a
// figure edited in one place and not the other fail.
//
// Run with: node --test tools/test-set-compositions.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  assertReadable,
  composeSheet,
  compositionNamed,
  compositionOf,
  contrastRatio,
  readLayout,
  readTheme,
  prepareAccents,
  readableInk,
  BANDS,
  DIVISIONS,
  FLOORS,
  PANEL_FREEDOM,
  SET_COMPOSITIONS,
  SET_COMPOSITION_IDS,
  SHAPE_COMPOSITION_IDS,
  MARKDOWN_SHAPE_COMPOSITION_IDS,
  SHEET_LANGUAGE,
  SHEET_LAYOUT,
  SHEET_THEME,
  STEP,
  SYNTAX_ROLES,
  TYPE_ROLES,
  TYPE_SCALE_ROLES,
} from "../api/cheatsheet/index.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const record = readFileSync(join(root, "DESIGN_LANGUAGE.md"), "utf8");

// A set whose regions take Markdown draws them once Markdown Flow is loaded,
// as the page and the command line load it, so the sets are composed here the
// way a reader sees them.
const { ready: markdownLoaded, reason: markdownReason } = await prepareAccents();
assert.ok(markdownLoaded, markdownReason ?? "the accent reader did not load");
const manifest = JSON.parse(readFileSync(join(root, "cheatsheets.json"), "utf8"));

/**
 * The sets whose sheets were drawn before a document could name a composition,
 * and which therefore resolve to the recorded one.
 *
 * **A record of one decision, not a list that grows.** Every set from
 * `javascript-general` on has a composition of its own, so a third id added
 * here would be a set being drawn in a design another set already used - which
 * is the one thing the rule forbids. The case below fails such an id rather
 * than reading this as permission.
 */
const DREW_THE_RECORDED_COMPOSITION = ["javascript-arrays", "html-css"];

/**
 * Every composition with a design of its own, and the set drawn in each.
 *
 * **Derived, rather than one id this file happens to be about.** Until
 * 2026.11.24 that is what it was: a `THIRD` constant, and every figure case
 * below read that one composition's record. A fourth set then arrived carrying
 * a full record of its own that nothing read, which is the one state a record
 * check must not reach - the figures look held because the cases over the set
 * before them are green.
 *
 * So the composed sets are whatever `SET_COMPOSITIONS` holds that is not on
 * record as having been drawn before the mechanism existed, and the per-figure
 * cases are generated per set. A fifth set reaches them by existing.
 */
const COMPOSED = SET_COMPOSITION_IDS.filter((id) => !DREW_THE_RECORDED_COMPOSITION.includes(id));

/** The count of sheets each composed set was drawn as, from the record of it. */
const SET_SIZE = {
  "javascript-general": 9,
  "javascript-elements": 7,
  "javascript-statements": 9,
  "javascript-dom": 6,
  "markdown-writing": 4,
  "javascript-versions": 2,
};

/**
 * The one claim each composed set's factors are chosen to make.
 *
 * A treatment is the set's own, so it cannot be a shared assertion: the third
 * composition puts its title at the top of the scale, and the fourth brings its
 * masthead down and leaves the title third, as the artwork has it. Held per set
 * rather than dropped, because the factors are the whole of why either
 * composition exists and a scale that lost its treatment would still pass every
 * figure in the table above it.
 *
 * @type {Record<string, (scale: Record<string, { cap: number }>) => void>}
 */
const TREATMENT = {
  "javascript-general": (scale) => {
    assert.ok(scale.title.cap > scale.masthead.cap, "the title leads the scale");
    assert.ok(scale.masthead.cap > scale.followLine.cap, "and the masthead is second in it");
  },
  "javascript-elements": (scale) => {
    assert.ok(scale.masthead.cap > scale.followLine.cap, "the masthead leads the scale");
    assert.ok(scale.followLine.cap > scale.title.cap, "the follow line is second and the title third");
    assert.ok(
      scale.masthead.cap / scale.leadIn.cap < TYPE_ROLES.masthead.cap / TYPE_ROLES.leadIn.cap,
      "and the four sit closer together than the artwork's four do, which is the receding"
    );
  },
  "javascript-statements": (scale) => {
    assert.ok(scale.masthead.cap > scale.title.cap, "the masthead leads the scale, as the artwork has it");
    assert.ok(
      scale.title.cap > scale.followLine.cap,
      "and the title is second in it, where the artwork and both composed sets before it put it lower"
    );
    assert.ok(
      scale.masthead.cap / scale.leadIn.cap > TYPE_ROLES.masthead.cap / TYPE_ROLES.leadIn.cap,
      "and the four sit further apart than the artwork's four do, which is the opening up"
    );
  },
  "javascript-dom": (scale) => {
    assert.ok(scale.title.cap > scale.followLine.cap, "the title leads the scale");
    assert.ok(
      scale.followLine.cap > scale.masthead.cap,
      "and the follow line is second, which puts the wordmark last - the one ordering of the " +
        "recorded four that leaves the brand below both of the other display runs"
    );
    assert.ok(scale.masthead.cap > scale.leadIn.cap, "the wordmark is still a display run and not body type");
  },
  "javascript-versions": (scale) => {
    assert.ok(scale.followLine.cap > scale.masthead.cap, "the follow line leads the scale");
    assert.ok(
      scale.masthead.cap > scale.title.cap,
      "and the title is last of the three display runs, which no set before it puts there"
    );
    assert.ok(scale.title.cap > scale.leadIn.cap, "the title is still a display run and not body type");
    assert.equal(
      scale.followLine.cap,
      TYPE_ROLES.followLine.cap,
      "the run that leads is at the artwork's own cap, which is why the scale came down to it"
    );
    const caps = [scale.leadIn, scale.title, scale.masthead, scale.followLine].map((role) => role.cap);
    assert.deepEqual(
      caps.slice(1).map((cap, index) => cap - caps[index]),
      [14, 14, 14],
      "and the four are evenly spaced, an eighth of the anchor apart at every step"
    );
  },
  "markdown-writing": (scale) => {
    assert.ok(scale.title.cap > scale.masthead.cap, "the title leads the scale");
    assert.equal(scale.masthead.cap, scale.followLine.cap, "and the two brand runs share one cap");
    assert.ok(scale.masthead.cap > scale.leadIn.cap, "which is still a display run and not body type");
    for (const other of COMPOSED.filter((id) => id !== "markdown-writing")) {
      const top = Math.max(...Object.values(compositionNamed(other).theme.scale).map((role) => role.cap));
      assert.ok(scale.title.cap < top, `the head is narrower than ${other}'s, which reaches ${top}`);
    }
  },
};

/**
 * Whether a note is a Markdown region's own fit rather than a run giving way.
 *
 * A set drawn in a shape fits each region down from the lead-in's role, as
 * **Composition shapes** and **Markdown regions** in `DESIGN_LANGUAGE.md`
 * record, and says so in a note; that is the fitting working, not a display
 * run stepped down. Only those notes are read past, and only for a set whose
 * regions take Markdown: a region still over at the floor is a different note
 * and fails, and `tools/test-sheet-markdown.mjs` holds every region's fit.
 *
 * @param {string} id
 * @param {string} note
 * @returns {boolean}
 */
function regionFit(id, note) {
  if (compositionNamed(id).language.shape?.markdown !== true) return false;
  return /^The (opening paragraph|info list|info paragraph|list of footnotes) was stepped down from a \d+ px cap to \d+ px to fit the \d+ by \d+ px its region leaves\.$/.test(
    note
  );
}

/**
 * The body of a section, by its heading, to the next heading of the same depth
 * or shallower.
 *
 * **`within` is what makes a per-set figure readable at all.** Two compositions
 * head their palette table with the same words, so searching the whole record
 * for that heading finds the first and checks the second composition's palette
 * against the first's table. Passing by reading the wrong half of the document
 * is worse than failing, so a per-set case passes {@link recordOf} here and the
 * heading is resolved inside that set's own section.
 *
 * @param {string} heading The heading text, without its hashes.
 * @param {string} [within] The body to search, defaulting to the whole record.
 * @returns {string}
 */
function sectionOf(heading, within = record) {
  const found = new RegExp(`^(#{2,6}) ${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").exec(within);
  assert.ok(found, `DESIGN_LANGUAGE.md holds no heading ${JSON.stringify(heading)}`);
  const depth = found[1].length;
  const from = found.index + found[0].length;
  const rest = within.slice(from);
  const next = new RegExp(`^#{1,${depth}} `, "m").exec(rest);
  return next ? rest.slice(0, next.index) : rest;
}

/**
 * One composition's whole record section, found by the id and the title it is
 * headed with.
 *
 * @param {string} id
 * @returns {string}
 */
function recordOf(id) {
  const { title } = compositionNamed(id);
  return sectionOf(`${id}: ${title.toLowerCase()}`);
}

/**
 * The tables of a section, each as its data rows.
 *
 * A table ends where a line that is not a row begins, which is what keeps two
 * tables in one section apart. Reading the section's rows as one list instead
 * leaves the second table's **header** in the data, and the first version of
 * this file did exactly that: the ink table came back with seven rows for six
 * roles and the count was the only thing that noticed.
 *
 * @param {string} body
 * @returns {string[][][]}
 */
function tablesOf(body) {
  const tables = [];
  let open = null;
  for (const line of body.split("\n")) {
    const text = line.trim();
    if (!text.startsWith("|")) {
      open = null;
      continue;
    }
    const cells = text
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
    if (cells.every((cell) => /^-{3,}$/.test(cell))) continue;
    if (open === null) {
      // The header, which names the columns and is not data.
      open = [];
      tables.push(open);
      continue;
    }
    open.push(cells);
  }
  return tables;
}

/**
 * The rows of the only table in a section.
 *
 * @param {string} body
 * @returns {string[][]}
 */
function rowsOf(body) {
  const tables = tablesOf(body);
  assert.equal(tables.length, 1, `expected one table in the section and found ${tables.length}`);
  return tables[0];
}

/** A cell's backticks and bold markers removed, so a value compares as a value. */
const plain = (cell) => cell.replace(/[`*]/g, "").trim();

// ## The record of them all

/**
 * The heading the record lists the compositions under.
 *
 * It counted them until 2026.11.24 - *The three* - and a fourth set made it
 * wrong. A count in this heading is a figure that goes stale in the one place
 * where going stale also breaks this file, so the heading names no number and
 * the table below it is what says how many there are.
 */
const LISTING = "The compositions, in the order the sets were drawn";

test("the record lists every composition the repository holds, in the order drawn", () => {
  const listed = rowsOf(sectionOf(LISTING)).map((cells) => plain(cells[0]));
  assert.deepEqual(listed, SET_COMPOSITION_IDS);
  // Four as of 2026.11.24. Asserted as a floor so a fifth set does not fail
  // this case for existing, and asserted at all so a record that listed none
  // could not pass every case below by having nothing to compare.
  assert.ok(listed.length >= 4, `the record lists ${listed.length} compositions`);
});

test("and says of each what set it was drawn for and when", () => {
  for (const cells of rowsOf(sectionOf(LISTING))) {
    const entry = compositionNamed(plain(cells[0]));
    assert.equal(plain(cells[1]).replace(/\s+/g, " "), entry.set, `${entry.id} set`);
    assert.equal(plain(cells[2]), entry.drawn, `${entry.id} drawn`);
    assert.equal(plain(cells[3]), entry.title, `${entry.id} title`);
  }
});

test("an id nothing records is refused with the whole list in the message", () => {
  // The expectation is built from the list rather than typed out, which is the
  // one place in this file that is right: what the message has to carry is
  // **every** id, and an expectation naming three of them by hand is a case
  // that fails on the day a fourth set lands and says nothing about the
  // message. The ids are still asserted - by the case above, against the
  // record - so this is not a check comparing a value with itself.
  assert.throws(
    () => compositionNamed("javascript-general-v2"),
    new RegExp(
      `is not a set composition this repository records\\. ` +
        `It has ${SET_COMPOSITION_IDS.join(", ")}, and the reference shapes ${SHAPE_COMPOSITION_IDS.join(", ")}` +
        ` and ${MARKDOWN_SHAPE_COMPOSITION_IDS.join(", ")}\\.`
    )
  );
});

// ## What a document naming one, and naming none, composes through

/**
 * A named pairing of a variation's contrast report, as it was drawn.
 *
 * The report is what the composition says it measured, so it is the evidence
 * that a theme and a layout reached the drawing: the report carries neither
 * name to read instead, and a palette compared off the record would prove only
 * that the record says what it says.
 *
 * The pairings read are the **display** runs - `wordmark`, `title`,
 * `follow-line` - which the layout names and which are therefore stable. A code
 * line's pairing is named `code-<n>` and is one run of however many the accent
 * reader split that line into, so reading a syntax role off the report would be
 * reading whether the reader happened to be prepared.
 *
 * @param {{ contrast: Array<{ name: string, ink: string, ground: string }> }} variation
 * @param {string} name
 * @returns {{ ink: string, ground: string }}
 */
function drawn(variation, name) {
  const found = variation.contrast.find((pairing) => pairing.name === name);
  assert.ok(found, `the variation measured no pairing named ${JSON.stringify(name)}`);
  return found;
}

/** A document of one line, which is the smallest thing that composes. */
const ONE_LINE = { title: "Named", code: [{ text: "const a = 1;", role: "identifier" }] };

test("a document naming no composition composes through the recorded theme and layout", () => {
  // The twenty-eight sheets written before compositions existed. `compositionOf`
  // returning `undefined` is what sends them down the path they have always
  // taken, and the ground the wordmark is set on, with the title's cap, is what
  // says they took it.
  assert.equal(compositionOf({ title: "No composition", code: [{ text: "x" }] }), undefined);
  assert.equal(compositionOf({ title: "Null", composition: null, code: [{ text: "x" }] }), undefined);
  const { variation } = composeSheet(ONE_LINE, { seed: 1 });
  assert.equal(drawn(variation, "wordmark").ground, SHEET_THEME.colors.navy);
  assert.equal(drawn(variation, "title").ink, SHEET_THEME.colors.heading);
  assert.equal(variation.titleCap, SHEET_THEME.scale.title.cap);
  assert.equal(SHEET_LAYOUT.name, "sheet");
});

for (const id of COMPOSED) {
  test(`a document naming ${id} composes through that composition's theme and layout`, () => {
    const entry = compositionNamed(id);
    const { variation } = composeSheet({ ...ONE_LINE, composition: id }, { seed: 1 });
    assert.equal(drawn(variation, "wordmark").ground, entry.theme.colors.navy);
    assert.notEqual(drawn(variation, "wordmark").ground, SHEET_THEME.colors.navy);
    assert.equal(drawn(variation, "title").ink, entry.theme.colors.heading);
    assert.equal(variation.titleCap, entry.theme.scale.title.cap);
    assert.equal(entry.theme.name, id);
    assert.equal(entry.layout.name, id);
    // And the composition's own geometry, which the layout is what carries.
    // Every composed set drawn before the shapes moves the grid - the third
    // narrows its rail by two steps and the fourth widens its by two - so this
    // is the layout having reached the drawing rather than a figure one of them
    // happens to hold.
    if (entry.language.shape === undefined) {
      assert.notDeepEqual(entry.layout.grid, SHEET_LAYOUT.grid);
      return;
    }
    // A set drawn in a shape keeps the recorded grid and the shape moves it per
    // sheet, so what reaches the drawing is the shape: a list widens the rail's
    // column to the list's box and its padding.
    const listed = composeSheet({ ...ONE_LINE, composition: id, infoList: ["One item"] }, { seed: 1 });
    const spine = listed.composition.toDocument().elements.find((element) => element.name === "spine");
    assert.ok(spine.width > SHEET_LANGUAGE.divisions.spine.width, `${id}'s shape widens the rail's column`);
  });

  test(`a theme option lays over ${id}, not over the recorded theme`, () => {
    // The behaviour that makes an option and a composition compose rather than
    // compete. Were the recorded theme the base, a caller moving one colour over
    // a sheet of a composed set would silently get the recorded palette back for
    // the other ten - which is the failure `compose.mjs` refuses `options.language`
    // to avoid, arriving by a different door.
    const entry = compositionNamed(id);
    const { variation } = composeSheet(
      { ...ONE_LINE, composition: id },
      { seed: 1, theme: { colors: { ...entry.theme.colors, heading: "#241E33" } } }
    );
    assert.equal(drawn(variation, "title").ink, "#241E33", "the option moved the colour it named");
    assert.equal(
      drawn(variation, "wordmark").ground,
      entry.theme.colors.navy,
      "and left the rest where the set's composition put them"
    );
    assert.notEqual(drawn(variation, "wordmark").ground, SHEET_THEME.colors.navy);
    // The type scale is the set's too, which a partial theme naming only colours
    // has to leave alone rather than reset to the recorded one.
    assert.equal(variation.titleCap, entry.theme.scale.title.cap);
  });
}

test("every composition is readable on the grounds its own layout pairs it with", () => {
  // Up front, for every entry, rather than once for the one in hand. A set
  // whose palette is legible as colour and illegible as type would compose and
  // be unreadable, and a sheet is the wrong place to find that out.
  for (const id of SET_COMPOSITION_IDS) {
    const entry = compositionNamed(id);
    readTheme(entry.theme);
    readLayout(entry.layout);
    const measured = assertReadable(entry.theme, entry.layout);
    assert.ok(measured.length > 0, `${id} measured no pairing at all`);
    assert.ok(
      measured.every((pairing) => pairing.holds),
      `${id} sets a run under its own text floor`
    );
  }
});

// ## The two rules

test("every composition carries the recorded floors", () => {
  for (const id of SET_COMPOSITION_IDS) {
    assert.deepEqual(compositionNamed(id).language.floors, FLOORS, `${id} floors`);
  }
});

test("a composition drawn after the mechanism landed is not one an earlier set used", () => {
  const recorded = new Set(DREW_THE_RECORDED_COMPOSITION);
  for (const id of recorded) {
    const entry = compositionNamed(id);
    assert.equal(entry.language, SHEET_LANGUAGE, `${id} is on record as the recorded composition`);
    assert.equal(entry.theme, SHEET_THEME, `${id} theme`);
    assert.equal(entry.layout, SHEET_LAYOUT, `${id} layout`);
  }
  /** Each composition's own design, as the two things a reader can tell apart. */
  const seen = new Map();
  const reused = [];
  for (const id of SET_COMPOSITION_IDS) {
    const entry = compositionNamed(id);
    const design = JSON.stringify([entry.theme.colors, entry.theme.syntax, entry.theme.scale, entry.layout.grid]);
    const before = seen.get(design);
    if (before !== undefined && !(recorded.has(id) && recorded.has(before))) {
      reused.push(`${id} is drawn in the design ${before} already uses`);
    }
    if (before === undefined) seen.set(design, id);
  }
  assert.deepEqual(reused, [], "a set composition repeats a design an earlier set was drawn in");
});

// ## Each composed composition, figure by figure
//
// Generated per set, and every heading resolved inside that set's own record
// section: two of them head their palette table with the same words, so a
// heading looked up across the whole document would check the fourth
// composition's figures against the third's tables and report them correct.

/**
 * The heading a set's type scale table sits under, which names its treatment.
 *
 * The one sub-heading of a composition's record that is not the same text in
 * every section, because a treatment is what the factors are chosen for and
 * the heading says which one it is. Found by its opening words rather than
 * listed per id, so a fifth set is read by heading its table the same way.
 *
 * @param {string} body One composition's record section.
 * @returns {string}
 */
function scaleHeading(body) {
  const found = /^#{2,6} (The type scale, [^\n]*?)\s*$/m.exec(body);
  assert.ok(found, "the composition's record holds no type scale heading");
  return found[1];
}

for (const id of COMPOSED) {
  const own = recordOf(id);

  test(`${id}: the palette is the record's, and every pairing reaches the ratio recorded`, () => {
    const theme = compositionNamed(id).theme;
    const [palette, inks] = tablesOf(sectionOf("The palette, and the ratio each pairing is drawn at", own));
    assert.equal(palette.length, 5, "the palette table holds a row per colour role");
    for (const [role, colour, ground, reaches] of palette) {
      const name = plain(role).split(",")[0];
      assert.equal(plain(colour), theme.colors[name], `${name} colour`);
      const ratio = contrastRatio(plain(colour), plain(ground));
      assert.equal(ratio.toFixed(2), plain(reaches).replace(":1", ""), `${name} ratio`);
    }
    assert.equal(inks.length, SYNTAX_ROLES.length, "the ink table holds a row per syntax role");
    for (const [role, colour, reaches] of inks) {
      const name = plain(role);
      assert.ok(SYNTAX_ROLES.includes(name), `${name} is a syntax role`);
      assert.equal(plain(colour), theme.syntax[name], `${name} ink`);
      assert.equal(contrastRatio(plain(colour), theme.colors.navy).toFixed(2), plain(reaches).replace(":1", ""));
    }
  });

  test(`${id}: the accent is under both floors on paper, so the substitution is live`, () => {
    // The claim each record makes in prose, held as the measurement it is: an
    // accent that cleared the text floor would make the substitution dead code
    // and the paragraph about it wrong.
    const { colors, contrast } = compositionNamed(id).theme;
    assert.ok(contrastRatio(colors.green, colors.white) < contrast.boundary);
    assert.ok(contrastRatio(colors.greenOnWhite, colors.white) >= contrast.text);
    assert.equal(readableInk(colors.green, colors.white, { colors, contrast }), colors.greenOnWhite);
    // And on its own ground the accent is drawn as it is, as the recorded green is.
    assert.equal(readableInk(colors.green, colors.navy, { colors, contrast }), colors.green);
  });

  test(`${id}: a run of the accent placed on paper is repainted by the sheet, not only by the call`, () => {
    // The case above is a direct call, and so is every other hold on
    // `readableInk` in the suite. Nothing composed reached the function:
    // composing all 65 catalog sheets on 2026.12.07 gives 0 repaint notes and
    // no run of any set's accent asked for on the white ground, because the
    // runs that land on paper take the `heading` ink or the ground colour. The
    // `greenOnWhite` a reader sees in the four `markdown-writing` sheets is
    // `markdownInks` naming it outright, which never passes through here.
    //
    // So the guard is exercised by the thing it guards: a layout that paints
    // the lead-in in the set's accent and leaves it on the paper, which is the
    // one shape of composition the record says this exists for. The slot is
    // the only change - every other figure is the set's own - so what the case
    // measures is the substitution and not a second layout.
    const { colors } = compositionNamed(id).theme;
    const base = compositionNamed(id).layout;
    const layout = {
      ...base,
      name: `${base.name}-accent-on-paper`,
      slots: base.slots.map((slot) => (slot.name === "lead-in" ? { ...slot, paint: "green" } : slot)),
    };
    const onPaper = base.slots.find((slot) => slot.name === "lead-in");
    assert.equal(onPaper.ground, "white", "the lead-in is not set on the paper in this layout");

    const { composition, variation } = composeSheet({ ...ONE_LINE, composition: id }, { seed: 1, layout });
    // The note names both colours, so a reader of the report can see which
    // substitution happened rather than only that one did.
    const note = variation.notes.find((one) => /was repainted from/.test(one));
    assert.ok(note, `${id}: composing the accent onto the paper produced no repaint note`);
    assert.match(note, new RegExp(`from ${colors.green} to ${colors.greenOnWhite}\\b`));
    // The drawn element carries the substituted ink, and so does the pairing
    // the contrast report measured - which is the half a direct call cannot
    // show, since the ink reaching the artwork is `composeSheet`'s doing.
    const element = composition.toDocument().elements.find((one) => one.name === "lead-in");
    assert.equal(element.fill, colors.greenOnWhite, `${id}: the drawn lead-in kept the accent`);
    const measured = drawn(variation, "lead-in");
    assert.equal(measured.ink, colors.greenOnWhite);
    assert.equal(measured.ground, colors.white);
    assert.ok(measured.holds, `${id}: the repainted lead-in still misses the text floor`);
    assert.ok(variation.contrastHolds);
    // And the recorded layout is untouched: without the slot change nothing is
    // repainted, which is the state the catalog is in.
    const asRecorded = composeSheet({ ...ONE_LINE, composition: id }, { seed: 1 });
    assert.deepEqual(
      asRecorded.variation.notes.filter((one) => /was repainted from/.test(one)),
      [],
      `${id}: the set repaints a run as recorded, so the case above proves nothing`
    );
  });

  test(`${id}: the type scale is the anchor at the factors recorded, and the stems derive`, () => {
    const theme = compositionNamed(id).theme;
    const rows = rowsOf(sectionOf(scaleHeading(own), own));
    assert.equal(rows.length, TYPE_SCALE_ROLES.length, "the scale table holds a row per type role");
    const anchor = TYPE_ROLES.leadIn.cap;
    for (const [role, factor, cap, recordedCap, share, stem, weight] of rows) {
      const name = plain(role);
      assert.ok(TYPE_SCALE_ROLES.includes(name), `${name} is a type role`);
      assert.equal(Number(plain(cap)), anchor * Number(plain(factor)), `${name} cap is the anchor at its factor`);
      assert.equal(theme.scale[name].cap, Number(plain(cap)), `${name} cap`);
      assert.equal(TYPE_ROLES[name].cap, Number(plain(recordedCap)), `${name} recorded cap`);
      assert.equal(TYPE_ROLES[name].stemShare, Number(plain(share)), `${name} stem share`);
      assert.equal(theme.strokes.type[name], Number(plain(stem)), `${name} stem`);
      assert.equal(
        Math.round(theme.scale[name].cap * TYPE_ROLES[name].stemShare),
        theme.strokes.type[name],
        `${name} stem is its cap at the recorded share`
      );
      assert.equal(theme.scale[name].weight, Number(plain(weight)), `${name} weight`);
      assert.equal(theme.scale[name].weight, TYPE_ROLES[name].fontWeight, `${name} keeps the recorded weight`);
    }
    // The treatment itself, which is the one thing the factors are chosen for,
    // and the one claim here that is the set's own rather than every set's.
    const treatment = TREATMENT[id];
    assert.ok(treatment, `${id} has no treatment recorded in this file to hold its factors to`);
    treatment(theme.scale);
    assert.equal(theme.scale.leadIn.cap, anchor, "the lead-in is the anchor and does not move");
  });

  test(`${id}: the grid moves the steps the record says, and conserves both totals`, () => {
    const language = compositionNamed(id).language;
    const rows = rowsOf(sectionOf("The grid, and the steps it conserves", own));
    const held = { bands: language.bands, divisions: language.divisions };
    const recorded = { bands: BANDS, divisions: DIVISIONS };
    let read = 0;
    for (const [what, before, here] of rows) {
      const found = /^(\w+) (band|column|margin)$/i.exec(plain(what).replace("Right margin", "rightMargin margin"));
      assert.ok(found, `the row ${JSON.stringify(plain(what))} does not name a band or a column`);
      const key = found[1] === "rightMargin" ? "rightMargin" : found[1].charAt(0).toLowerCase() + found[1].slice(1);
      const group = found[2].toLowerCase() === "band" ? "bands" : "divisions";
      const steps = Number(plain(here));
      assert.equal(Number(plain(before).replace(/ steps?$/, "")), recorded[group][key].steps, `${key} recorded steps`);
      assert.equal(held[group][key].steps, steps, `${key} steps`);
      const span = group === "bands" ? held[group][key].height : held[group][key].width;
      assert.equal(span, steps * STEP, `${key} span is its steps at the step`);
      read += 1;
    }
    assert.equal(read, 8, "the table holds a row per band and per column");
    const sum = (group, span) => Object.values(group).reduce((total, one) => total + one[span], 0);
    assert.equal(sum(language.bands, "height"), SHEET_LANGUAGE.canvas, "the bands tile the canvas");
    assert.equal(sum(language.divisions, "width"), SHEET_LANGUAGE.canvas, "the columns tile the canvas");
    // And the bands and columns chain rather than merely summing, which a table
    // of totals cannot say.
    let y = 0;
    for (const band of Object.values(language.bands)) {
      assert.equal(band.y, y, "a band starts where the one above it ends");
      y += band.height;
    }
    let x = 0;
    for (const column of Object.values(language.divisions)) {
      assert.equal(column.x, x, "a column starts where the one left of it ends");
      x += column.width;
    }
  });

  test(`${id}: the panel's freedom is narrowed inside the recorded ranges, in whole half steps`, () => {
    const freedom = compositionNamed(id).language.panelFreedom;
    const rows = rowsOf(sectionOf("The panel's freedom, narrowed", own));
    assert.equal(rows.length, 3, "the freedom table holds a row per figure");
    const byRow = {
      "The code panel's top padding": "topPadding",
      "The leftmost code line's inset": "leftInset",
      "The code line spacing": "lineSpacing",
    };
    for (const [what, before, here, steps] of rows) {
      const key = byRow[plain(what)];
      assert.ok(key, `the row ${JSON.stringify(plain(what))} names no panel freedom`);
      const [lowWas, highWas] = plain(before).replace(" px", "").split(" to ").map(Number);
      const [low, high] = plain(here).split(" to ").map(Number);
      const [lowSteps, highSteps] = plain(steps).split(" to ").map(Number);
      assert.deepEqual([PANEL_FREEDOM[key].min, PANEL_FREEDOM[key].max], [lowWas, highWas], `${key} recorded range`);
      assert.deepEqual([freedom[key].min, freedom[key].max], [low, high], `${key} range`);
      assert.deepEqual([low / STEP, high / STEP], [lowSteps, highSteps], `${key} in steps`);
      assert.ok(low >= lowWas && high <= highWas, `${key} is a narrowing of the recorded range, not a new freedom`);
      for (const bound of [low, high]) {
        assert.equal((bound / STEP) % 0.5, 0, `${key} bound ${bound} is a whole half step`);
      }
    }
  });
}

// ## The record's prose, where it names a colour

/**
 * The word the record writes an accent in prose as, and the region of the
 * record each word governs.
 *
 * The recorded composition's word is the accent role's own name. The palette
 * role is called `green` because the colour measured off the artwork is one,
 * so the token and the word are the same string for that composition and for
 * no other. A set composition keeps the role name and changes the colour,
 * which is why its word comes from its title instead - `Amber on navy,
 * titled` says `amber`, and the heading of its record section says it again.
 *
 * @returns {{ word: string, body: string, what: string }[]}
 */
function regionsNamingAnAccent() {
  // Everything above the heading is the recorded composition's record.
  const cut = record.indexOf("\n## Set compositions\n");
  assert.ok(cut > 0, "DESIGN_LANGUAGE.md holds no Set compositions heading");
  const regions = [{ word: "green", body: record.slice(0, cut), what: "the recorded composition" }];
  for (const id of SET_COMPOSITION_IDS) {
    const { title } = compositionNamed(id);
    const heading = `${id}: ${title.toLowerCase()}`;
    // A composition drawn in the recorded design has no section of its own:
    // the region above is its record, and it is already in the list.
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!new RegExp(`^#{2,6} ${escaped}\\s*$`, "m").test(record)) continue;
    regions.push({ word: title.split(" ")[0].toLowerCase(), body: sectionOf(heading), what: id });
  }
  return regions;
}

test("the record names each composition's own accent where it says what the accent draws", () => {
  // The defect this holds, found on 11-22-26: the third composition's grid
  // paragraph was written by editing the recorded composition's, and the
  // sentence describing the rail kept the word `green` while the rail is drawn
  // `#F2A33C`. Every table in that section was right, because a table holds the
  // hex and a paragraph holds the word, and nothing read the word.
  //
  // So every accent word the record attaches to a shape the accent fills - the
  // rail or spine, the divider, the rules flanking the title - has to be the
  // word for that region's own accent. The words it looks for are the accents
  // the repository has, which is the whole of what a carry-over can bring: a
  // paragraph copied from one composition's record into another's arrives
  // carrying the first one's word.
  const regions = regionsNamingAnAccent();
  const words = new Set(regions.map((region) => region.word));
  assert.ok(words.size >= 2, `the record holds ${words.size} accent words and a carry-over needs two`);
  const painted = /(.)([A-Za-z]+) (rail|spine|divider|rules?)\b/g;
  const wrong = [];
  const read = new Set();
  for (const { word, body, what } of regions) {
    // Paragraph by paragraph, each wrapped to one line, so a pair the record's
    // own wrapping split across two lines is still read as a pair and two
    // paragraphs either side of a blank line are never read as one.
    for (const paragraph of body.split(/\n[ \t]*\n/)) {
      for (const [, before, found, shape] of paragraph.replace(/\s+/g, " ").matchAll(painted)) {
        // A backticked `green` is the palette role, which every composition
        // carries under that name, and not a claim about a colour.
        if (before === "`") continue;
        const named = found.toLowerCase();
        if (!words.has(named)) continue;
        read.add(what);
        if (named !== word) wrong.push(`${what}: a ${named} ${shape}, where its accent is ${word}`);
      }
    }
  }
  assert.deepEqual(wrong, [], "the record names a colour a composition does not draw");
  // Asserted so the case cannot pass by matching nothing: a pattern that had
  // gone stale against how the record words these sentences would report a
  // clean record it never read.
  assert.equal(read.size, regions.length, `${read.size} of ${regions.length} regions say what colour their accent draws`);
});

// ## The record's prose, where it names a row count

/**
 * The ordinals the record refers to a set by, in the order the sets were drawn.
 *
 * A record names another set by its place in the listing table rather than by
 * its id - *the third set's*, *the fourth's* - so the ordinal is an index into
 * the same order that table is asserted to be in above.
 */
const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];

/**
 * The row counts every set's own documents hold, keyed by set id.
 *
 * A row is one entry of a sheet document's `code` array, which is what the
 * record counts: the panel is drawn one run per entry. Every set is read, not
 * only the composed ones, because a composed set's record compares itself with
 * the sets before it and the first two of those were drawn in the recorded
 * design - so their counts are claimed about too and derived here the one way
 * they can be, from the path, as the catalog case below derives them.
 *
 * @returns {Record<string, number[]>}
 */
function rowsPerSet() {
  const counts = {};
  for (const sheet of manifest.categories.flatMap((category) => category.cheatsheets)) {
    const [category, group] = sheet.path.split("/");
    const set = sheet.composition ?? (category === "javascript" ? `javascript-${group}` : category);
    const doc = JSON.parse(readFileSync(join(root, ...sheet.path.split("/"), "sheet.json"), "utf8"));
    (counts[set] ??= []).push(doc.code.length);
  }
  return counts;
}

/** A set's row counts written the way the record writes them: one figure, or a span. */
function asRecorded(counts) {
  const low = Math.min(...counts);
  const high = Math.max(...counts);
  return low === high ? `${low}` : `${low} to ${high}`;
}

test("the record's row counts are the counts the sets' own documents hold", () => {
  // The second claim here that is not a figure in a table, and it is held for
  // the reason the accent word above it is: a sentence can be wrong while every
  // table either side of it is right, and nothing reads a sentence.
  //
  // The defect it was added for, found on 11-27-26: the fourth composition's
  // palette section closed *"the panels of this set are the longest of the three
  // at 24 rows each"*. The figure was true and the ranking was false twice over
  // - the third set's nine sheets are 25 and 26 rows, and both sets' code bands
  // are 43 steps, so by height it was a tie rather than a maximum - and the
  // fifth set's record stated all three counts plainly two sections later, so
  // the document disagreed with itself.
  //
  // So a row count stated in prose is read back off the documents. A ranking is
  // not readable, which is the point: a record that wants to compare states the
  // other set's figure, and a figure is held.
  const rows = rowsPerSet();
  // The set's own count, in the two forms the record states it in: attached to
  // the set as a whole, `at 24 rows each`, or made per sheet, `every one of the
  // seven is 24 rows`. A count that qualifies neither is the panel's window
  // arithmetic - `so 26 rows sit at 72.19 px of spacing` - which is a figure
  // about what a panel may hold and not about what these sheets are.
  const ownCount = /(\d+) rows? each\b|every one of the [a-z]+ is (\d+) rows?\b/g;
  // Another set named by the order it was drawn in, with its count: `the third
  // set's run 25 to 26 and the fourth's 24`.
  const otherSet = /\bthe (first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)(?:(?: set| composition)?'s)? (?:run )?(\d+)(?: to (\d+))?/g;
  const wrong = [];
  const stated = new Set();
  let compared = 0;
  for (const id of COMPOSED) {
    // Paragraph by paragraph wrapped to one line, as the accent case does it,
    // because the record's own wrapping put `22` at the end of a line and
    // `rows each` at the start of the next one.
    for (const paragraph of recordOf(id).split(/\n[ \t]*\n/)) {
      // Clause by clause, so the comparison below is read out of the clause
      // that makes it and not out of a neighbouring sentence: a type scale span
      // and a panel window are figures of exactly this shape.
      for (const clause of paragraph.replace(/\s+/g, " ").split(/(?<=[.:;])\s/)) {
        const own = [...clause.matchAll(ownCount)].map(([, each, per]) => Number(each ?? per));
        if (own.length === 0) continue;
        stated.add(id);
        for (const count of own) {
          if (asRecorded(rows[id]) !== `${count}`) {
            wrong.push(`${id}: the record says ${count} rows each, and its sheets are ${asRecorded(rows[id])}`);
          }
        }
        for (const [, ordinal, low, high] of clause.matchAll(otherSet)) {
          const other = SET_COMPOSITION_IDS[ORDINALS.indexOf(ordinal)];
          if (other === undefined || rows[other] === undefined) {
            wrong.push(`${id}: the record names the ${ordinal} set, and the listing holds no such set`);
            continue;
          }
          compared += 1;
          const said = high === undefined ? `${low}` : `${low} to ${high}`;
          if (asRecorded(rows[other]) !== said) {
            wrong.push(`${id}: the record says the ${ordinal} set is ${said} rows, and it is ${asRecorded(rows[other])}`);
          }
        }
      }
    }
  }
  assert.deepEqual(wrong, [], "the record states a row count the documents do not hold");
  // Asserted so neither pattern can pass by matching nothing. A record reworded
  // past them would report every count held without having read one, which is
  // the state this case exists to make impossible.
  assert.ok(stated.size >= 2, `${stated.size} composed sets state their own row count, and two stated one when this was written`);
  assert.ok(compared >= 1, "no composed set's record compares its row count with another set's");
});

// ## The catalog

for (const id of COMPOSED) {
  test(`${id}: every sheet of the set names it, and composes with nothing stepped down`, () => {
    const sheets = manifest.categories
      .flatMap((category) => category.cheatsheets)
      .filter((sheet) => sheet.composition === id);
    const drawnAs = SET_SIZE[id];
    assert.ok(drawnAs, `${id} has no sheet count recorded in this file`);
    assert.equal(sheets.length, drawnAs, `the set holds ${sheets.length} sheets and was drawn as ${drawnAs}`);
    const noted = [];
    const spacings = [];
    const fills = [];
    for (const sheet of sheets) {
      const doc = JSON.parse(readFileSync(join(root, ...sheet.path.split("/"), "sheet.json"), "utf8"));
      assert.equal(doc.composition, id, `${sheet.path} document`);
      const { variation } = composeSheet(doc, { seed: doc.seed });
      const gaveWay = variation.notes.filter((note) => !regionFit(id, note));
      if (gaveWay.length > 0) noted.push(`${sheet.path}: ${gaveWay.join(" ")}`);
      assert.ok(variation.runsFit, `${sheet.path}: every run and region fits above its floor`);
      spacings.push(variation.lineSpacing);
      fills.push(variation.panelFill);
    }
    // The claim each record closes on, and the whole point of narrowing the
    // panel's freedom: a set that composes the same way throughout rather than
    // one whose display type is sized by how long each title happens to be.
    assert.deepEqual(noted, [], "a sheet of the set did not compose clean");
    assert.ok(Math.max(...spacings) - Math.min(...spacings) <= STEP / 2, "the set's line spacing spans half a step");
    assert.ok(Math.min(...fills) >= FLOORS.panelFill, "every panel of the set is filled to the floor");
  });
}

test("every sheet added since the mechanism landed names a composition", () => {
  // The rule in the form a new sheet meets it. A sheet of a new set that forgot
  // the field composes in the recorded design and looks finished, which is the
  // one way the standing rule gets broken quietly.
  const sheets = manifest.categories.flatMap((category) => category.cheatsheets);
  const unnamed = sheets.filter((sheet) => sheet.composition === undefined).map((sheet) => sheet.path);
  // The twenty-eight written before a document could name one, which are every
  // sheet of the two sets on record above and no others.
  assert.equal(unnamed.length, 28, `${unnamed.length} sheets name no composition, and 28 were written before any could`);
  for (const path of unnamed) {
    const category = path.split("/")[0];
    const group = path.split("/")[1];
    const set = category === "javascript" ? `javascript-${group}` : category;
    assert.ok(
      DREW_THE_RECORDED_COMPOSITION.includes(set),
      `${path} names no composition and belongs to no set that is on record as having been drawn before they existed`
    );
  }
  for (const sheet of sheets) {
    if (sheet.composition === undefined) continue;
    assert.ok(
      Object.hasOwn(SET_COMPOSITIONS, sheet.composition),
      `${sheet.path} names ${JSON.stringify(sheet.composition)}, which nothing records`
    );
  }
});

// ## The rail's side

test("every JavaScript set and every set since alternates its rail in catalog order, and no other sheet names a side", () => {
  // The alternation is written into each sheet's own document rather than
  // worked out from its place in the set, so a sheet added to a set later never
  // flips one already published. What holds the pattern is this case, reading
  // the documents in the order the catalog lists them: the first sheet of a set
  // on the recorded left, the second on the right, and so on. The `html-css`
  // set is the one set that keeps the left throughout: it was drawn before the
  // rail could move and is not a JavaScript set. Every other set alternates,
  // the `markdown` category's first among them.
  const sets = new Map();
  const elsewhere = [];
  for (const sheet of manifest.categories.flatMap((category) => category.cheatsheets)) {
    const [category, group] = sheet.path.split("/");
    const doc = JSON.parse(readFileSync(join(root, ...sheet.path.split("/"), "sheet.json"), "utf8"));
    if (category === "html-css") {
      if (Object.hasOwn(doc, "rail")) elsewhere.push(sheet.path);
      continue;
    }
    const set = sheet.composition ?? `javascript-${group}`;
    (sets.get(set) ?? sets.set(set, []).get(set)).push({ path: sheet.path, rail: doc.rail });
  }
  assert.deepEqual(elsewhere, [], "an html-css sheet names a rail side, and that set keeps the left");
  assert.deepEqual(
    [...sets.keys()].sort(),
    SET_COMPOSITION_IDS.filter((id) => id !== "html-css").sort(),
    "every set but html-css is read for its turns"
  );
  const wrong = [];
  let right = 0;
  for (const [set, sheets] of sets) {
    sheets.forEach(({ path, rail }, index) => {
      // The left is the recorded side and is written by leaving the field out,
      // which is what every sheet drawn before the rail could move carries.
      const wanted = index % 2 === 1 ? "right" : undefined;
      if (rail !== wanted) wrong.push(`${set} sheet ${index + 1}, ${path}: rail is ${JSON.stringify(rail)}, and ${JSON.stringify(wanted)} is its turn`);
      if (rail === "right") right += 1;
    });
  }
  assert.deepEqual(wrong, []);
  assert.equal(right, 22, "20 of the 44 JavaScript sheets and 2 of the 4 markdown sheets draw their rail on the right");
});
