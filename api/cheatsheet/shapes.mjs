// The composition shapes: the text regions a composition may draw beside the
// code panel, and the data a document carries to fill them.
//
// ## Why a shape is a property of the composition and not of the document
//
// A composition record says **where** a region is and a document says **what
// goes in it**, the same division the panel already makes: the record has a
// code band and the document has code. So a shape is named in the record, as
// `shape`, and the document carries the fields its regions draw. The two are
// held against each other before anything is drawn:
//
// - **A region whose data a document lacks collapses**, and the panel takes the
//   room. A sheet of a set drawn in a shape that has nothing for its list is
//   the set's sheet without one, rather than a sheet with an empty box in it.
// - **A document carrying data its composition has no region for is refused**,
//   with a message naming the composition. Dropping the data would compose a
//   sheet that looks finished and says less than its document does, which is
//   the one outcome nobody reading the sheet could notice.
//
// ## The shapes
//
// | Shape | Regions | Drawn as |
// | --- | --- | --- |
// | `A` | `list` | An info list column beside the code panel, on the rail's side, padded by the rail |
// | `B` | `list`, `paragraph` | A, with an additional paragraph under the panel, padded by the rail too |
//
// Both regions are placed against the divisions rather than at coordinates, so
// the rail's side decides theirs: `railed` in `layout.mjs` reflects the columns
// and every region placed against them comes along.

import { SHEET_LANGUAGE } from "./language.mjs";

/**
 * The regions a shape may draw, and the document field each one is filled from.
 *
 * @type {Record<string, { field: string, slot: string, what: string }>}
 */
export const SHAPE_REGIONS = {
  list: { field: "infoList", slot: "info-list", what: "info list" },
  paragraph: { field: "infoParagraph", slot: "info-paragraph", what: "additional paragraph" },
};

/**
 * Every shape on record, by the name a composition record carries.
 *
 * @type {Record<string, { name: string, regions: string[], title: string }>}
 */
export const SHAPES = {
  A: { name: "A", regions: ["list"], title: "An info list beside the panel" },
  B: { name: "B", regions: ["list", "paragraph"], title: "An info list, and a paragraph under the panel" },
};

/**
 * The geometry a shape is drawn to, in whole steps.
 *
 * **The list box is seventeen steps, and the rail pads it by one on every
 * side**, so the column the rail draws is nineteen steps where the recorded
 * one is five, and the recorded panel of sixty-four steps gives up fourteen
 * to it. An item is a short phrase, which is what a list beside a listing is
 * for, and `DESIGN_LANGUAGE.md` records the cap the reference fixtures set
 * their items at in this box.
 *
 * **The paragraph band is ten steps**, which holds three lines of prose at a
 * cap the fixtures measure in `DESIGN_LANGUAGE.md`; the box inside it is padded
 * by a step top and bottom and on the side away from the rail, and meets the
 * rail's column on the side toward it. Its text sits a further half step in
 * from the box's top and bottom and a step in from its sides, so no line runs
 * to an edge of the paper it is set on.
 */
export const SHAPE_GEOMETRY = {
  list: { steps: 17, pad: 1 },
  paragraph: { steps: 10, pad: 1 },
};

/**
 * A design language in a shape.
 *
 * Nothing about the language moves here: the shape is carried as a name and
 * the geometry it is drawn to, and {@link drawnShape} is what turns that into
 * columns and bands once a document says which regions it fills.
 *
 * @param {typeof SHEET_LANGUAGE} language
 * @param {string} name
 * @returns {typeof SHEET_LANGUAGE}
 */
export function shaped(language, name) {
  const shape = Object.hasOwn(SHAPES, name) ? SHAPES[name] : undefined;
  if (!shape) {
    throw new Error(
      `cheatsheet: ${JSON.stringify(name)} is not a composition shape. The shapes are ` +
        `${Object.keys(SHAPES).join(", ")}.`
    );
  }
  return {
    ...language,
    shape: {
      name: shape.name,
      ...Object.fromEntries(shape.regions.map((region) => [region, { ...SHAPE_GEOMETRY[region] }])),
    },
  };
}

/** The languages already drawn for one set of filled regions, keyed per language. */
const DRAWN = new WeakMap();

/**
 * Which of a shape's regions a document fills.
 *
 * @param {Record<string, any>} doc
 * @returns {Record<string, boolean>}
 */
export function regionsFilled(doc) {
  return Object.fromEntries(
    Object.entries(SHAPE_REGIONS).map(([region, { field }]) => [region, doc[field] !== undefined])
  );
}

/**
 * The language a document draws in, with its shape's regions resolved.
 *
 * Refuses a document carrying data its composition has no region for, naming
 * the composition. Returns the language itself for a composition in no shape
 * whose document fills nothing, which is every sheet in the catalog, so those
 * compose through exactly the objects they always have.
 *
 * Otherwise the columns and bands are moved for the regions the document
 * fills, and the regions are recorded on the result as `regions`, which is
 * what `layoutFor` reads to place them:
 *
 * - **A filled list** widens the spine column to the list box and its padding,
 *   and the panel gives up exactly that width. An unfilled one leaves both as
 *   the record has them, which is the collapse.
 * - **A filled paragraph** takes the paragraph band off the foot of the code
 *   band, so the panel ends above it. An unfilled one leaves the code band
 *   whole.
 *
 * @param {typeof SHEET_LANGUAGE} language The composition's left-hand record.
 * @param {Record<string, any>} doc
 * @param {string} composition What a refusal calls the composition.
 * @returns {typeof SHEET_LANGUAGE}
 */
export function drawnShape(language, doc, composition) {
  const filled = regionsFilled(doc);
  const shape = language.shape;
  const missing = Object.entries(filled)
    .filter(([region, has]) => has && !(shape && shape[region]))
    .map(([region]) => region);
  if (missing.length > 0) {
    const named = missing.map((region) => `\`${SHAPE_REGIONS[region].field}\``).join(" and ");
    const what = missing.map((region) => SHAPE_REGIONS[region].what).join(" or ");
    const offers = Object.values(SHAPES)
      .filter((one) => missing.every((region) => one.regions.includes(region)))
      .map((one) => one.name);
    throw new Error(
      `cheatsheet: the document carries ${named}, and the ${JSON.stringify(composition)} composition ` +
        `draws no ${what}` +
        (shape ? `: it is in shape ${shape.name}.` : ": it is in no shape.") +
        ` A composition in shape ${offers.join(" or ")} has the region, or the document can leave the field out.`
    );
  }
  if (!shape) return language;
  const key = Object.entries(filled)
    .map(([region, has]) => (has && shape[region] ? region : ""))
    .join("|");
  const known = DRAWN.get(language)?.get(key);
  if (known) return known;

  const { step, divisions, bands, runs } = language;
  let nextDivisions = divisions;
  let nextBands = bands;
  let nextRuns = runs;
  /** @type {Record<string, { pad: number, steps: number }>} */
  const regions = {};
  if (filled.list && shape.list) {
    const width = (shape.list.steps + shape.list.pad * 2) * step;
    const gives = width - divisions.spine.width;
    nextDivisions = {
      ...divisions,
      spine: { ...divisions.spine, width, steps: shape.list.steps + shape.list.pad * 2 },
      panel: {
        ...divisions.panel,
        x: divisions.panel.x + gives,
        width: divisions.panel.width - gives,
        steps: divisions.panel.steps - gives / step,
      },
    };
    // The record's own lead-in moves with the panel it is placed against, so
    // its offset from the panel's near edge is the record's on either side.
    nextRuns = { ...runs, leadIn: { ...runs.leadIn, left: runs.leadIn.left + gives } };
    regions.list = { ...shape.list };
  }
  if (filled.paragraph && shape.paragraph) {
    const height = shape.paragraph.steps * step;
    nextBands = {
      ...bands,
      code: { ...bands.code, height: bands.code.height - height, steps: bands.code.steps - shape.paragraph.steps },
      paragraph: { y: bands.code.y + bands.code.height - height, height, steps: shape.paragraph.steps },
    };
    regions.paragraph = { ...shape.paragraph };
  }
  const drawn = { ...language, divisions: nextDivisions, bands: nextBands, runs: nextRuns, regions };
  if (!DRAWN.has(language)) DRAWN.set(language, new Map());
  DRAWN.get(language).set(key, drawn);
  return drawn;
}

/** The recorded composition in each shape, which the reference compositions are drawn in. */
export const RECORDED_IN = Object.fromEntries(
  Object.keys(SHAPES).map((name) => [name, shaped(SHEET_LANGUAGE, name)])
);
