// The composition shapes, held in Node: the two document fields, the refusal,
// the collapse, the geometry on both rail sides, and the four reference
// fixtures under `fixtures/shapes/`.
//
// What a shape draws in a real engine - every line of every region inside the
// paper it is set on, measured off the glyphs - is
// `tools/test-sheet-shapes-browser.mjs`. This file is the half that needs no
// browser: what the models accept and refuse, where every region is placed,
// and that a sheet in no shape draws exactly what it drew before shapes
// existed.
//
// Run with: node --test tools/test-sheet-shapes.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  composeSheet,
  compositionNamed,
  readDocument,
  measureRun,
  sizeForCap,
  SET_COMPOSITIONS,
  SHAPE_COMPOSITION_IDS,
  SHAPE_COMPOSITIONS,
  SHAPE_REGIONS,
  SHAPES,
  SHEET_FACE,
  SHEET_LANGUAGE,
  SHEET_LAYOUT,
} from "../api/cheatsheet/index.mjs";
import { INFO_LIST_MOST } from "../api/cheatsheet/document.mjs";
import { SHAPE_GEOMETRY } from "../api/cheatsheet/shapes.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const shapes = join(root, "fixtures", "shapes");
const { step, canvas } = SHEET_LANGUAGE;

/** A document in the compact shape, small enough to read. */
const SAMPLE = {
  title: "Sample Sheet",
  subtitle: "What this sheet is for",
  language: "javascript",
  seed: "sample",
  code: [
    { text: "const items = [\"one\", \"two\"];", role: "identifier" },
    { text: "console.log(items.length); // 2" },
  ],
};
const LIST = ["Returns a new array", "Leaves the original"];
const PARAGRAPH = "A short paragraph about the sample, set under the panel in the shape's own band.";

/** Every element a document composes to, by name. */
function drawn(doc) {
  const result = composeSheet(doc, { seed: doc.seed });
  const elements = result.composition.toDocument().elements;
  const named = (name) => elements.find((element) => element.name === name);
  return { result, elements, named };
}

/** The four reference fixtures, by file name. */
const FIXTURES = Object.fromEntries(
  readdirSync(shapes)
    .filter((name) => name.endsWith(".json"))
    .map((name) => [name, JSON.parse(readFileSync(join(shapes, name), "utf8"))])
);

// ## The two fields

test("a document may carry an info list and an info paragraph, in both shapes", () => {
  assert.doesNotThrow(() => readDocument({ ...SAMPLE, infoList: LIST, infoParagraph: PARAGRAPH }));
  const formal = { title: "Formal", sections: [{ title: "One", entries: [{ term: "map" }] }] };
  assert.doesNotThrow(() => readDocument({ ...formal, infoList: LIST, infoParagraph: PARAGRAPH }));
  assert.doesNotThrow(() => readDocument({ ...SAMPLE, infoList: Array.from({ length: INFO_LIST_MOST }, (_, i) => `Item ${i}`) }));
});

test("an info list is a short list of phrases, and an info paragraph is prose", () => {
  const refused = [
    [{ infoList: [] }, /document\.infoList: must hold at least one element/],
    [{ infoList: ["One", ""] }, /document\.infoList\[1\]: must not be empty/],
    [{ infoList: [1] }, /document\.infoList\[0\]: must be a string/],
    [{ infoList: "One" }, /document\.infoList: must be an array/],
    [
      { infoList: Array.from({ length: INFO_LIST_MOST + 1 }, (_, i) => `Item ${i}`) },
      new RegExp(`document\\.infoList: carries ${INFO_LIST_MOST + 1} items, and an info list carries at most ${INFO_LIST_MOST}`),
    ],
    [{ infoParagraph: "" }, /document\.infoParagraph: must not be empty/],
    [{ infoParagraph: ["One"] }, /document\.infoParagraph: must be a string/],
  ];
  for (const [fields, message] of refused) {
    assert.throws(() => readDocument({ ...SAMPLE, ...fields }), message, JSON.stringify(fields));
  }
});

// ## The composition names the shape, and refuses what it cannot draw

test("a document carrying data its composition has no region for is refused, naming the composition", () => {
  assert.throws(
    () => composeSheet({ ...SAMPLE, composition: "javascript-dom", infoList: LIST }),
    /the document carries `infoList`, and the "javascript-dom" composition draws no info list: it is in no shape\. A composition in shape A or B has the region/
  );
  assert.throws(
    () => composeSheet({ ...SAMPLE, infoList: LIST }),
    /the "recorded" composition draws no info list/
  );
  assert.throws(
    () => composeSheet({ ...SAMPLE, composition: "shape-a", infoParagraph: PARAGRAPH }),
    /the document carries `infoParagraph`, and the "shape-a" composition draws no additional paragraph: it is in shape A\. A composition in shape B has the region/
  );
  // A layout handed over whole is the caller's grid, and it is the one named.
  assert.throws(
    () => composeSheet({ ...SAMPLE, composition: "shape-a", infoList: LIST }, { layout: SHEET_LAYOUT }),
    /the document carries `infoList`, and the "sheet" layout has no "info-list" slot to draw it in/
  );
});

test("the reference shapes are compositions a document may name, and no set is drawn in one", () => {
  assert.deepEqual(SHAPE_COMPOSITION_IDS, Object.keys(SHAPES).map((name) => `shape-${name.toLowerCase()}`));
  for (const id of SHAPE_COMPOSITION_IDS) {
    assert.equal(compositionNamed(id), SHAPE_COMPOSITIONS[id]);
    assert.ok(!Object.hasOwn(SET_COMPOSITIONS, id), `${id} is a reference, not a set`);
    assert.equal(SHAPE_COMPOSITIONS[id].language.shape.name, id.slice("shape-".length).toUpperCase());
  }
  for (const set of Object.values(SET_COMPOSITIONS)) {
    assert.equal(set.language.shape, undefined, `${set.id} is drawn in no shape until a set is`);
  }
});

// ## Where each region goes

test("a filled list widens the rail's column to the list box and its padding, and the panel gives that up", () => {
  const { named, result } = drawn({ ...SAMPLE, composition: "shape-a", infoList: LIST });
  const { list } = SHAPE_GEOMETRY;
  const column = (list.steps + list.pad * 2) * step;
  const recordedPanel = SHEET_LANGUAGE.divisions.panel;
  assert.equal(named("spine").x, 0);
  assert.equal(named("spine").width, column, "the rail's column holds the box and a pad either side");
  assert.equal(named("code-panel").x, column, "the panel starts where the column ends");
  assert.equal(
    named("code-panel").width,
    recordedPanel.width - (column - SHEET_LANGUAGE.divisions.spine.width),
    "the panel gives up exactly what the column took"
  );
  const ground = named("info-list-ground");
  assert.deepEqual(
    [ground.x, ground.y, ground.width],
    [list.pad * step, SHEET_LANGUAGE.bands.code.y, list.steps * step],
    "the list's paper is a pad in from the column, level with the panel"
  );
  assert.equal(ground.y + ground.height, SHEET_LANGUAGE.bands.divider.y - list.pad * step, "and a pad above the divider");
  assert.ok(result.variation.runsFit, result.variation.notes.join("\n"));
});

test("a filled paragraph takes a band off the code band's foot, under the panel", () => {
  const { named } = drawn({ ...SAMPLE, composition: "shape-b", infoList: LIST, infoParagraph: PARAGRAPH });
  const band = SHAPE_GEOMETRY.paragraph.steps * step;
  const pad = SHAPE_GEOMETRY.paragraph.pad * step;
  const code = SHEET_LANGUAGE.bands.code;
  const panel = named("code-panel");
  assert.equal(panel.y + panel.height, code.y + code.height - band, "the panel ends above the band");
  const rail = named("paragraph-rail");
  assert.deepEqual([rail.x, rail.y, rail.width, rail.height], [panel.x, code.y + code.height - band, panel.width, band]);
  const paper = named("info-paragraph-ground");
  assert.deepEqual(
    [paper.x, paper.y, paper.width, paper.height],
    [panel.x, rail.y + pad, panel.width - pad, band - pad * 2],
    "the paper meets the rail's column and keeps a pad on every other side"
  );
  // The rail's column runs the whole height, past the band, to the divider.
  const spine = named("spine");
  assert.equal(spine.y + spine.height, code.y + code.height);
});

test("a region the document leaves empty collapses, and the panel takes the room", () => {
  // No data at all: the recorded grid, exactly.
  const none = drawn({ ...SAMPLE, composition: "shape-b" });
  const plain = drawn(SAMPLE);
  for (const name of ["spine", "code-panel", "divider", "masthead"]) {
    assert.deepEqual(none.named(name), plain.named(name), `${name} is the recorded one`);
  }
  for (const name of ["info-list-ground", "paragraph-rail", "info-paragraph-ground"]) {
    assert.equal(none.named(name), undefined, `${name} is not drawn`);
  }
  // A paragraph and no list: the band, under a panel at the recorded width.
  const paragraphOnly = drawn({ ...SAMPLE, composition: "shape-b", infoParagraph: PARAGRAPH });
  assert.deepEqual(paragraphOnly.named("spine").width, SHEET_LANGUAGE.divisions.spine.width);
  assert.equal(paragraphOnly.named("code-panel").width, SHEET_LANGUAGE.divisions.panel.width);
  assert.ok(paragraphOnly.named("info-paragraph-ground"));
  assert.equal(paragraphOnly.named("info-list-ground"), undefined);
  // A list and no paragraph: the panel runs the whole code band.
  const listOnly = drawn({ ...SAMPLE, composition: "shape-b", infoList: LIST });
  assert.equal(listOnly.named("code-panel").height, SHEET_LANGUAGE.bands.code.height);
  assert.equal(listOnly.named("paragraph-rail"), undefined);
});

test("a sheet in no shape draws exactly what it drew before shapes existed", () => {
  // Compared against the layout the record has always derived, slot for slot:
  // the regions are only ever added by a language a shape resolved.
  assert.equal(SHEET_LAYOUT.slots.some((slot) => /^info-|^paragraph-/.test(slot.name)), false);
  for (const set of Object.values(SET_COMPOSITIONS)) {
    assert.equal(set.layout.slots.some((slot) => /^info-|^paragraph-/.test(slot.name)), false, set.id);
  }
});

test("on the right, every region is the left-hand one reflected", () => {
  const left = drawn({ ...SAMPLE, composition: "shape-b", infoList: LIST, infoParagraph: PARAGRAPH });
  const right = drawn({ ...SAMPLE, composition: "shape-b", rail: "right", infoList: LIST, infoParagraph: PARAGRAPH });
  for (const name of ["spine", "code-panel", "info-list-ground", "paragraph-rail"]) {
    const a = left.named(name);
    const b = right.named(name);
    assert.equal(b.x, canvas - a.x - a.width, `${name} is reflected`);
    assert.deepEqual([b.y, b.width, b.height], [a.y, a.width, a.height], `${name} keeps its rows and width`);
  }
  // The paragraph's paper meets the rail's column on the rail's side, so it is
  // the reflection of the left-hand one too, pad included.
  const a = left.named("info-paragraph-ground");
  const b = right.named("info-paragraph-ground");
  assert.equal(b.x, canvas - a.x - a.width);
  assert.equal(b.x + b.width, right.named("spine").x, "it meets the rail's column on the right");
});

// ## What is set in each region

test("every line of a region sits inside the paper it is set on, at one cap", () => {
  for (const [file, doc] of Object.entries(FIXTURES)) {
    const { named, elements, result } = drawn(doc);
    for (const [region, { slot }] of Object.entries(SHAPE_REGIONS)) {
      const lines = elements.filter((element) => element.type === "text" && element.name.startsWith(`${slot}-`));
      if (doc[SHAPE_REGIONS[region].field] === undefined) {
        assert.equal(lines.length, 0, `${file}: an empty ${region} draws nothing`);
        continue;
      }
      assert.ok(lines.length > 0, `${file}: the ${region} drew no line`);
      const paper = named(`${slot}-ground`);
      const sizes = new Set(lines.map((line) => line.fontSize));
      assert.equal(sizes.size, 1, `${file}: the ${region} is set at one size`);
      for (const line of lines) {
        const width = measureRun(line.text, { fontSize: line.fontSize, face: SHEET_FACE });
        assert.ok(line.x >= paper.x, `${file}: ${line.name} starts left of its paper`);
        assert.ok(line.x + width <= paper.x + paper.width, `${file}: ${line.name} runs past its paper's right edge`);
        assert.ok(line.y - line.fontSize * 0.719 >= paper.y, `${file}: ${line.name} rises above its paper`);
        const descent = (line.fontSize * SHEET_FACE.descender) / SHEET_FACE.unitsPerEm;
        assert.ok(line.y + descent <= paper.y + paper.height, `${file}: ${line.name} hangs below its paper`);
      }
      // Never under the display floor.
      const cap = Math.min(...lines.map((line) => line.fontSize)) * (SHEET_FACE.capHeight / SHEET_FACE.unitsPerEm);
      assert.ok(cap >= sizeForCap(SHEET_LANGUAGE.floors.displayCap, SHEET_FACE) * 0.719 - 1, `${file}: the ${region} is under the floor`);
    }
    assert.ok(result.variation.runsFit, `${file}: ${result.variation.notes.join(" ")}`);
    assert.ok(result.variation.contrastHolds, `${file}: a pairing is under its floor`);
    const pairings = result.variation.contrast.filter((pairing) => /^info-/.test(pairing.name));
    assert.ok(pairings.length > 0, `${file}: no region's pairing was measured`);
    for (const pairing of pairings) assert.ok(pairing.ratio >= 4.5, `${file}: ${pairing.name} at ${pairing.ratio}`);
  }
});

// ## The fixtures

test("the four fixtures are each shape on each side, a pair per shape on one seed", () => {
  assert.deepEqual(Object.keys(FIXTURES).sort(), ["shape-a.left.json", "shape-a.right.json", "shape-b.left.json", "shape-b.right.json"]);
  for (const [file, doc] of Object.entries(FIXTURES)) {
    const [shape, side] = file.replace(/\.json$/, "").split(".");
    assert.equal(doc.composition, shape, `${file} names its shape`);
    assert.equal(doc.rail ?? "left", side, `${file} names its side`);
    const regions = SHAPES[shape.slice("shape-".length).toUpperCase()].regions;
    for (const region of regions) {
      assert.ok(doc[SHAPE_REGIONS[region].field] !== undefined, `${file} fills its ${region}`);
    }
  }
  // A pair shares everything but its side, so the right is the left reflected
  // and a difference between them is the mirror's, not the seed's.
  for (const shape of ["shape-a", "shape-b"]) {
    const { rail, ...left } = FIXTURES[`${shape}.left.json`];
    const { rail: right, ...rest } = FIXTURES[`${shape}.right.json`];
    assert.equal(rail, undefined);
    assert.equal(right, "right");
    assert.deepEqual(rest, left, `${shape}'s two fixtures differ only in their side`);
  }
});

test("the shape fixtures are not swept into the suite, are not catalog folders, and stay small", () => {
  // The catalog walk reads a folder holding a sheet.json as a cheatsheet, and
  // Node's default patterns run a file named like a test, so a fixture named
  // either way would be read as something it is not.
  const held = readdirSync(shapes);
  assert.ok(held.includes("README.md"), "fixtures/shapes/ says what it holds");
  for (const name of held) {
    assert.ok(!/(^|\/)(test-|test\.)/.test(name), `${name} would be swept into the suite`);
    assert.notEqual(name, "sheet.json", `${name} would be read as a catalog entry`);
    const bytes = readFileSync(join(shapes, name)).length;
    assert.ok(bytes < 6 * 1024, `fixtures/shapes/${name} is ${bytes} bytes, longer than a fixture needs`);
  }
});
