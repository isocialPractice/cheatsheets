// Markdown regions, held in Node: a composition shape's text regions set as
// napkin-sketch's Markdown Flow (`api/cheatsheet/markdown.mjs`), and the six
// fixtures `fixtures/shapes/shape-*-markdown.*.json` that draw them.
//
// What these hold:
//
// - the record's choice: `shaped(record, name, { markdown: true })`, the three
//   reference compositions, and shape D refused one;
// - the fitting: every region placed inside its paper, between the display
//   floor and its role, a list given as items kept to two lines an item, and
//   a region still over at the floor reported and not placed;
// - the inks: the theme's, so a palette moves them;
// - text kept as text, with every word findable in the markup;
// - the measure: the sheet's face, bold on the bold table;
// - a region waiting, noted, until Markdown Flow is loaded;
// - and plain regions drawing exactly what they drew.
//
// Where the glyphs land in a real engine is
// `tools/test-sheet-shapes-browser.mjs`.
//
// Run with: node --test tools/test-sheet-markdown.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  composeSheet,
  compositionNamed,
  drawnWidth,
  forgetAccents,
  markdownFlow,
  markdownSource,
  prepareAccents,
  setMarkdown,
  shaped,
  MARKDOWN_ITEM_LINES,
  MARKDOWN_SHAPE_COMPOSITION_IDS,
  MARKDOWN_SHAPE_COMPOSITIONS,
  SET_COMPOSITIONS,
  SHAPE_COMPOSITIONS,
  SHAPE_REGIONS,
  SHEET_BOLD_FACE,
  SHEET_FACE,
  SHEET_FONT_FAMILY,
  SHEET_LANGUAGE,
  SHEET_MEASURE,
  SHEET_THEME,
  sizeForCap,
} from "../api/cheatsheet/index.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shapes = join(root, "fixtures", "shapes");
const FLOOR = SHEET_LANGUAGE.floors.displayCap;

/** The lead-in's role, which a region's fitting starts from. */
const ROLE = SHEET_THEME.scale.leadIn.cap;

const read = (name) => JSON.parse(readFileSync(join(shapes, name), "utf8"));
const MARKDOWN = Object.fromEntries(
  readdirSync(shapes)
    .filter((name) => name.includes("-markdown.") && name.endsWith(".json"))
    .map((name) => [name, read(name)])
);
const PLAIN = Object.fromEntries(
  readdirSync(shapes)
    .filter((name) => name.endsWith(".json") && !name.includes("-markdown."))
    .map((name) => [name, read(name)])
);

const ready = await prepareAccents();

/** A document composed, with its elements by name and its markup. */
function drawn(doc, options = {}) {
  const result = composeSheet(doc, { seed: doc.seed, ...options });
  const elements = result.composition.toDocument().elements;
  const named = (name) => elements.find((element) => element.name === name);
  return { result, elements, named, svg: result.composition.toSVG() };
}

/** Every colour a placed region's drawing paints with, lower case. */
function paintsOf(group) {
  const found = new Set();
  const walk = (node) => {
    for (const key of ["fill", "stroke"]) if (typeof node[key] === "string") found.add(node[key].toLowerCase());
    for (const run of node.runs ?? node.spans ?? []) walk(run);
    for (const child of node.children ?? []) walk(child);
  };
  walk(group);
  return found;
}

test("Markdown Flow is loaded with the accent reader, from the vendored entry", () => {
  assert.deepEqual(ready, { ready: true, reason: null });
  const flow = markdownFlow();
  assert.equal(typeof flow?.drawMarkdown, "function");
  assert.equal(typeof flow?.markdownScript, "function");
});

// ## The record's choice

test("a record names its regions as Markdown through its shape, and shape D has none to name", () => {
  assert.equal(shaped(SHEET_LANGUAGE, "C", { markdown: true }).shape.markdown, true);
  assert.equal(shaped(SHEET_LANGUAGE, "C").shape.markdown, undefined, "a shape is plain unless the record says");
  assert.throws(
    () => shaped(SHEET_LANGUAGE, "D", { markdown: true }),
    /shape D draws no text region, so it has none to set as Markdown\. The shapes with text regions are A, B, C\./
  );
  assert.deepEqual(MARKDOWN_SHAPE_COMPOSITION_IDS, ["shape-a-markdown", "shape-b-markdown", "shape-c-markdown"]);
  for (const id of MARKDOWN_SHAPE_COMPOSITION_IDS) {
    assert.equal(compositionNamed(id), MARKDOWN_SHAPE_COMPOSITIONS[id]);
    assert.equal(MARKDOWN_SHAPE_COMPOSITIONS[id].language.shape.markdown, true, `${id} sets its regions as Markdown`);
    assert.ok(!Object.hasOwn(SET_COMPOSITIONS, id), `${id} is a reference, not a set`);
  }
  for (const reference of Object.values(SHAPE_COMPOSITIONS)) {
    assert.equal(reference.language.shape.markdown, undefined, `${reference.id} stays plain`);
  }
});

test("a region's data is one Markdown text: a string as it is, and items as a list", () => {
  assert.equal(markdownSource("### One\n\nTwo", "square"), "### One\n\nTwo");
  assert.equal(markdownSource(["One", "Two `x`"], "square"), "- One\n- Two `x`");
  assert.equal(markdownSource(["One", "Two"], "number"), "1. One\n2. Two");
});

// ## The fixtures

test("the six Markdown fixtures are shapes A to C on each side, a pair per shape on one seed", () => {
  assert.deepEqual(
    Object.keys(MARKDOWN).sort(),
    ["a", "b", "c"].flatMap((shape) => [`shape-${shape}-markdown.left.json`, `shape-${shape}-markdown.right.json`])
  );
  for (const [file, doc] of Object.entries(MARKDOWN)) {
    const [composition, side] = file.replace(/\.json$/, "").split(".");
    assert.equal(doc.composition, composition, `${file} names its composition`);
    assert.equal(doc.rail ?? "left", side, `${file} names its side`);
  }
  for (const shape of ["a", "b", "c"]) {
    const { rail, ...left } = MARKDOWN[`shape-${shape}-markdown.left.json`];
    const { rail: right, ...rest } = MARKDOWN[`shape-${shape}-markdown.right.json`];
    assert.equal(rail, undefined);
    assert.equal(right, "right");
    assert.deepEqual(rest, left, `shape ${shape}'s two Markdown fixtures differ only in their side`);
  }
  // Shape C's list is one Markdown text, carrying what the flow draws.
  const list = MARKDOWN["shape-c-markdown.left.json"].infoList;
  assert.equal(typeof list, "string");
  for (const [what, pattern] of [
    ["a heading", /^### /m],
    ["a list", /^- /m],
    ["inline code", /`[^`]+`/],
    ["emphasis", /\*\*[^*]+\*\*/],
    ["a code block", /^```js$/m],
    ["a table", /^\| --- \|/m],
  ]) {
    assert.match(list, pattern, `shape C's list carries ${what}`);
  }
});

// ## The fitting

test("every Markdown region is placed inside its paper, between the display floor and its role", () => {
  for (const [file, doc] of Object.entries(MARKDOWN)) {
    const { result, named, elements } = drawn(doc);
    const { variation } = result;
    assert.ok(variation.runsFit, `${file}: ${variation.notes.join(" ")}`);
    assert.ok(variation.contrastHolds, `${file}: a pairing is under its floor`);
    assert.equal(variation.markdown.ready, true);
    for (const { field, slot } of Object.values(SHAPE_REGIONS)) {
      const group = named(slot);
      if (doc[field] === undefined) {
        assert.equal(group, undefined, `${file}: an empty ${slot} draws nothing`);
        continue;
      }
      const report = variation.markdown.regions[slot];
      assert.deepEqual([report.placed, report.fits], [true, true], `${file}: ${slot} is placed`);
      assert.ok(report.cap >= FLOOR && report.cap <= ROLE, `${file}: ${slot} at ${report.cap}`);
      if (slot === "footnotes") assert.equal(report.cap, FLOOR, `${file}: footnotes are set at the floor`);
      assert.equal(group.type, "group", `${file}: ${slot} is one placed drawing`);
      assert.deepEqual([group.scale.x, group.scale.y], [1, 1], `${file}: ${slot} is placed at its own size`);
      const page = group.children[0];
      const paper = named(`${slot}-ground`);
      const { x, y } = group.translate;
      assert.ok(x >= paper.x && x + page.width <= paper.x + paper.width, `${file}: ${slot} keeps to its paper's width`);
      assert.ok(y >= paper.y && y + page.height <= paper.y + paper.height, `${file}: ${slot} keeps to its paper's height`);
      assert.equal(page.height, report.height, `${file}: ${slot} is placed at the height it was set at`);
      // No plain run is drawn for a Markdown region.
      assert.equal(
        elements.filter((element) => element.type === "text" && element.name.startsWith(`${slot}-`)).length,
        0,
        `${file}: ${slot} also drew plain runs`
      );
    }
  }
});

test("a list given as items keeps a plain list's rule, at most two lines an item", () => {
  const doc = MARKDOWN["shape-a-markdown.left.json"];
  const { result, named } = drawn(doc);
  const cap = result.variation.markdown.regions["info-list"].cap;
  // The two-line probe and each item, at the cap the list was set at and one above.
  const flow = markdownFlow();
  const width = named("info-list").children[0].width;
  const page = `---\npage: ${width}\nbackground: none\nfont: ${SHEET_FONT_FAMILY}\n---\n`;
  const heightAt = (text, at) =>
    flow.markdownScript(page + text, { size: sizeForCap(at), margin: 0, measure: SHEET_MEASURE }).page.height;
  const probe = `- x${"  \n  x".repeat(MARKDOWN_ITEM_LINES - 1)}`;
  const longest = (at) => Math.max(...doc.infoList.map((item) => heightAt(`- ${item}`, at)));
  assert.ok(longest(cap) <= heightAt(probe, cap), "every item takes at most two lines at the cap it was set at");
  assert.ok(longest(cap + 1) > heightAt(probe, cap + 1), "and one cap larger an item takes three");
  // The same Markdown as one text, with no items to hold, fills the column larger.
  const box = { width, height: 1872 };
  const free = setMarkdown({
    source: markdownSource(doc.infoList, "square"),
    ...box,
    startCap: ROLE,
    floor: FLOOR,
    fontFamily: SHEET_FONT_FAMILY,
    inks: {},
  });
  assert.ok(free.cap > cap, `without the rule the list would be set at ${free.cap}, above ${cap}`);
});

test("a region too tall for its paper steps down, and one still over at the floor is reported and not placed", () => {
  const base = MARKDOWN["shape-c-markdown.left.json"];
  // Twice the opening: stepped down, and placed.
  const longer = drawn({ ...base, openingParagraph: `${base.openingParagraph} ${base.openingParagraph}` });
  const stepped = longer.result.variation.markdown.regions["opening-paragraph"];
  const original = drawn(base).result.variation.markdown.regions["opening-paragraph"];
  assert.ok(stepped.placed && stepped.cap < original.cap, `${stepped.cap} against ${original.cap}`);
  assert.ok(longer.result.variation.notes.some((note) => /The opening paragraph was stepped down/.test(note)));
  // Ten times: over at the floor, reported, and not placed, since nothing clips it.
  const over = drawn({ ...base, openingParagraph: Array(10).fill(base.openingParagraph).join("\n\n") });
  const region = over.result.variation.markdown.regions["opening-paragraph"];
  assert.deepEqual([region.placed, region.fits, region.cap], [false, false, FLOOR]);
  assert.equal(over.named("opening-paragraph"), undefined, "nothing is placed");
  assert.equal(over.result.variation.runsFit, false);
  assert.ok(
    over.result.variation.notes.some((note) =>
      /The opening paragraph still overflows its 2208 by 336 px region at the 48 px cap floor, set \d+ px tall, and is not placed\./.test(note)
    ),
    over.result.variation.notes.join("\n")
  );
});

// ## The inks, and text kept as text

test("the theme's inks reach the drawn Markdown, and a set's palette moves them", () => {
  // A level 2 heading on top, since only headings 1 and 2 are ruled.
  const fixture = MARKDOWN["shape-c-markdown.left.json"];
  const doc = { ...fixture, infoList: `## Three calls\n\n${fixture.infoList}` };
  const expect = (theme, label) => {
    const { named, result } = drawn(doc, { theme });
    const paints = paintsOf(named("info-list"));
    const { colors, syntax } = theme;
    for (const [role, ink] of [
      ["the text and headings", colors.heading],
      ["inline code and the markers", colors.greenOnWhite],
      ["the rule under a heading", colors.green],
      ["a code block's panel", colors.navy],
      ["a code block's identifiers", syntax.identifier],
    ]) {
      assert.ok(paints.has(ink.toLowerCase()), `${label}: ${role} are not in ${ink}: ${[...paints].join(" ")}`);
    }
    // Every pairing the region draws is measured, and holds the text floor.
    const measured = result.variation.contrast.filter((pairing) => pairing.name.startsWith("info-list-markdown-"));
    assert.ok(measured.length >= 6, `${label}: the region's pairings are measured`);
    for (const pairing of measured) assert.ok(pairing.holds, `${label}: ${pairing.name} at ${pairing.ratio}`);
    return paints;
  };
  const recorded = expect(SHEET_THEME, "recorded");
  const dom = SET_COMPOSITIONS["javascript-dom"].theme;
  const moved = expect(dom, "javascript-dom");
  assert.ok(!moved.has(SHEET_THEME.colors.greenOnWhite.toLowerCase()), "the recorded green is gone under another palette");
  assert.ok(recorded.has(SHEET_THEME.colors.greenOnWhite.toLowerCase()));
});

test("the words stay text, every one findable in the markup", () => {
  const doc = MARKDOWN["shape-c-markdown.left.json"];
  const { svg } = drawn(doc);
  for (const words of [
    "What each returns",
    "folded from them all",
    "Each call hands the next a new array",
    "returns something",
    "needs a starting value when the array can be",
    "the same or less",
  ]) {
    const runs = [...svg.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((match) => match[1]).join("");
    assert.ok(runs.replace(/\s+/g, " ").includes(words), `"${words}" is not set as text`);
  }
  assert.doesNotMatch(svg, /role="img"/, "a placed region is not hidden behind an image role");
});

// ## The measure

test("a region is measured in the sheet's face, its bold on the bold table", () => {
  const font = (style) => ({ family: SHEET_FONT_FAMILY, style, size: 100, kerning: true, smallCaps: false });
  const text = "Lists and tables";
  assert.equal(SHEET_MEASURE.width(text, font("Regular")), drawnWidth(text, { fontSize: 100, face: SHEET_FACE }));
  assert.equal(SHEET_MEASURE.width(text, font("Bold")), drawnWidth(text, { fontSize: 100, face: SHEET_BOLD_FACE }));
  assert.equal(SHEET_MEASURE.width(text, font("Italic")), SHEET_MEASURE.width(text, font("Regular")), "italic sets on the upright advances");
  assert.ok(SHEET_MEASURE.width(text, font("Bold Italic")) > SHEET_MEASURE.width(text, font("Regular")) * 1.05);
  // Bold is never narrower on a letter or a digit, and kerns only inward.
  for (const char of "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") {
    assert.ok(SHEET_BOLD_FACE.advances[char] >= SHEET_FACE.advances[char], `bold ${char} is narrower`);
  }
  assert.ok(Object.values(SHEET_BOLD_FACE.kerns).every((kern) => kern < 0));
  // A line's ascent is its em box above the baseline, so nothing rises past a page's top.
  const { ascent, descent } = SHEET_MEASURE.extent({ size: 100 });
  assert.equal(ascent + descent, 100);
  assert.ok(ascent > (100 * SHEET_FACE.capHeight) / SHEET_FACE.unitsPerEm);
});

// ## Waiting for the reader, and the plain regions

test("a region waits, undrawn and noted, until Markdown Flow is loaded", async () => {
  forgetAccents();
  try {
    const doc = MARKDOWN["shape-c-markdown.left.json"];
    const { result, named } = drawn(doc);
    assert.equal(result.variation.markdown.ready, false);
    for (const { slot } of Object.values(SHAPE_REGIONS)) {
      if (!result.variation.markdown.regions[slot]) continue;
      assert.equal(result.variation.markdown.regions[slot].placed, false);
      assert.equal(named(slot), undefined, `${slot} is not drawn yet`);
    }
    assert.ok(result.variation.notes.some((note) => /waits for Markdown Flow, which prepareAccents loads/.test(note)));
  } finally {
    await prepareAccents();
  }
  assert.ok(markdownFlow(), "and is drawn once it is loaded again");
});

test("plain regions draw what they drew: runs, no placed drawing, and no Markdown in the report", () => {
  for (const [file, doc] of Object.entries(PLAIN)) {
    const { result, named, elements } = drawn(doc);
    assert.equal("markdown" in result.variation, false, `${file}: a plain composition reports no Markdown`);
    for (const { field, slot } of Object.values(SHAPE_REGIONS)) {
      if (doc[field] === undefined) continue;
      assert.equal(named(slot), undefined, `${file}: ${slot} placed a drawing`);
      assert.ok(
        elements.some((element) => element.type === "text" && element.name.startsWith(`${slot}-`)),
        `${file}: ${slot} set no run`
      );
    }
  }
  // One set sets its regions as Markdown, the `markdown` category's first, and
  // no set before it does.
  const markdownSets = Object.values(SET_COMPOSITIONS).filter((set) => set.language.shape?.markdown === true);
  assert.deepEqual(markdownSets.map((set) => set.id), ["markdown-writing"]);
});
