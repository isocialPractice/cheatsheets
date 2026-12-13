// The validator: a generated document is held to what the design language and
// the package between them will actually draw, before anything is drawn.
//
// ## The sentence this file exists to act on
//
// `language.mjs`, describing its own floors:
//
// > **What a floor does when it is reached is not to clamp.** A run stops
// > shrinking at the floor and the composition reports that it did... A document
// > carrying more code than the panel holds, or less than fills it, is a fault
// > in the document, and the report is what says so.
//
// That is exactly right for the catalog, where a document is a committed
// `sheet.json` a person wrote and the report is read by the person who wrote it.
// It is not enough for a **generated** document, where nobody reads the report
// and the next step is a picture: a source of 200 options composes at a 9.3 px
// line spacing against the 56 px minimum the eleven were measured at, and a
// 400-character listing line runs off the panel at the cap floor. Both are
// drawn, both are reported as notes, and neither is refused.
//
// So the floors stay what they are - the bound on what a **seed** may do - and
// this file is the bound on what a **document** may ask for. The refusal is the
// helper's rather than the layer's, which is why it says `cheatsheet-helper:`
// and why it lives here rather than in `api/cheatsheet/`.
//
// ## What it refuses, and on whose authority
//
// | Refusal | Authority |
// | --- | --- |
// | More rows than the panel holds | The 65 committed sheets run 15 to 31 rows, and 32 is already under the measured minimum spacing |
// | A line no inset and no cap can fit | Measured in the composition's own width table, at the widest panel and the cap floor |
// | A gradient named as a paint | "this drawing surface has no gradients at all" - `brand.mjs` |
// | An effect named as a paint | The package draws filters; nothing in the design language does |
// | A theme or a layout the models refuse | The models' own readers, run whatever output was asked for |
//
// ## Two things it deliberately does not do
//
// **It does not repair.** Trimming is the reduction's, in `reduce.mjs`, and it
// happens before this file sees anything: a generated document arrives already
// cut to the row budget, so a refusal here is a document that came from
// somewhere other than the reduction - `svgOf` is published, and a caller
// holding a document of their own composes it through the same door. A
// validator that quietly trimmed a caller's document would give the helper two
// authors of it.
//
// **It does not check for an elliptical arc, because nothing can ask for one.**
// The arc is the third thing the package draws and the design language has none
// of, and it is the one that cannot arrive through this surface: path data is
// not a field of the document, the theme or the layout, and the one compose
// option that carries artwork is `brand`, which {@link HELPER_OPTIONS} does not
// list. A check written for it would be a check that can never fire, reported
// as cover it does not give. What keeps that true is the option list and the
// test over it, not a scan in here.
//
// ## Why a refusal rather than a finding
//
// Everything else the helper gives way on is a sentence on `findings`, and a
// thin page is deliberately not a throw. These are different: a document the
// panel cannot carry is the caller's own mistake in the same sense an output
// that is not an output is, and the result would otherwise carry markup drawing
// a sheet nobody can read beside a finding saying so. The division is the one
// `helper.mjs` already states - a throw for what the caller can fix, a finding
// for what the source is - and a document over the budget is the caller's to
// cut.

import { assertPlugin } from "./plugin.mjs";
import { panelRoom, rowsOver, ROWS_MOST } from "./reduce.mjs";

/**
 * The paint forms this design language writes, as a pattern.
 *
 * `contrast.mjs` is the authority and reads the four hex forms and nothing
 * else; this is the same reading, used to tell a paint that is merely
 * misspelt from one that asks for something the surface cannot draw at all.
 */
export const PAINT_FORMS = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** The values that mean "do not paint", which the layer's own reader passes. */
const UNPAINTED = new Set(["", "none", "transparent"]);

/**
 * One thing a generation asks for that will not be drawn, and where.
 *
 * The shape the schema's own errors take, so a refusal from a model's reader
 * and a refusal from this file read as one list under one prefix.
 *
 * @typedef {{ path: string, message: string }} Fault
 */

/**
 * The things the package draws, the design language has none of, and a paint
 * could name - each with the sentence a caller gets for naming it.
 *
 * Written out rather than matched by one pattern, because the point of the
 * refusal is that a caller is told **which** of them they asked for and why
 * this repository has none: a single "unreadable paint" would give a gradient
 * and a typo the same answer, and the first is a design decision while the
 * second is a slip.
 *
 * @type {ReadonlyArray<{ name: string, pattern: RegExp, why: string }>}
 */
export const LANGUAGE_REFUSALS = Object.freeze([
  Object.freeze({
    name: "a gradient",
    pattern: /^(?:linear|radial|conic|repeating-linear|repeating-radial|repeating-conic)-gradient\s*\(/i,
    why:
      "this drawing surface has no gradients at all - api/cheatsheet/brand.mjs records that the footer " +
      "lockup is a raster for exactly that reason, since two of its icons sit over one. Name a flat paint.",
  }),
  Object.freeze({
    name: "a paint server",
    pattern: /^url\s*\(/i,
    why:
      "a `url()` paint names a gradient or a pattern defined elsewhere in the markup, and a sheet composed " +
      "by this layer defines neither. It is also the form the SVG writer passes through furthest: the " +
      "markup gets the reference, the referenced paint is not there, and the region draws as nothing. " +
      "Name a flat paint.",
  }),
  Object.freeze({
    name: "an effect",
    pattern: /\b(?:drop-shadow|blur|opacity|brightness|contrast|grayscale|saturate|sepia|hue-rotate|invert)\s*\(/i,
    why:
      "the package draws filters and this design language draws none: every pairing a sheet renders is " +
      "measured flat against its contrast floor, which an effect would move after the measurement. Name a " +
      "flat paint, and carry transparency in the paint's own alpha.",
  }),
]);

/**
 * The refusal a paint earns, or `undefined` where it is one this layer reads.
 *
 * Three answers rather than two. A gradient and an effect are named for what
 * they are; anything else unreadable is reported as the form it is not, which
 * is the message `contrast.mjs` raises and the one a reader already knows.
 *
 * @param {any} value
 * @returns {string | undefined}
 */
export function paintRefusal(value) {
  if (value === null || value === undefined) return undefined;
  if (typeof value !== "string") return `must be a paint written as hex, and is a ${typeof value}`;
  const written = value.trim().toLowerCase();
  if (UNPAINTED.has(written)) return undefined;
  for (const refusal of LANGUAGE_REFUSALS) {
    if (!refusal.pattern.test(written)) continue;
    return `names ${refusal.name}, and ${refusal.why}`;
  }
  if (PAINT_FORMS.test(written)) return undefined;
  return (
    `is not a paint this layer reads. It reads #rgb, #rgba, #rrggbb and #rrggbbaa, which is what every ` +
    `colour this repository records is written as`
  );
}

/**
 * Every paint a theme names, refused by path.
 *
 * Run before the theme model's own reader, so a caller naming a gradient is
 * told that this design language has none rather than that the value is not a
 * colour. The reader still runs afterwards and still owns every other refusal
 * a theme can earn.
 *
 * **Only the roles the recorded theme has are read here.** A key that is not a
 * role of the palette is the model's to report, in the words that name the
 * roles it does have, and reporting it as an unreadable paint instead would
 * answer a caller's typo in a field name with a sentence about colour notation.
 *
 * @param {any} theme
 * @param {Readonly<object>} plugin
 * @returns {Fault[]}
 */
export function checkThemePaints(theme, plugin) {
  /** @type {Fault[]} */
  const errors = [];
  if (theme === null || typeof theme !== "object") return errors;
  const recorded = plugin.models.theme.recorded;
  for (const group of ["colors", "syntax"]) {
    const palette = theme[group];
    if (palette === null || typeof palette !== "object") continue;
    for (const [role, value] of Object.entries(palette)) {
      if (!Object.hasOwn(recorded[group], role)) continue;
      const message = paintRefusal(value);
      if (message !== undefined) errors.push({ path: `theme.${group}.${role}`, message });
    }
  }
  return errors;
}

/**
 * How many rows a document projects to, and whether the panel holds them.
 *
 * The layout's own projection, through the plugin, for the reason the reduction
 * takes it there: a row is not an entry, and counting them here would be a
 * second answer to an arithmetic the layout already owns.
 *
 * @param {object} doc
 * @param {Readonly<object>} plugin
 * @param {object} layout
 * @returns {Fault[]}
 */
export function checkRows(doc, plugin, layout) {
  const rows = plugin.models.layout.rowsFor(doc, layout).length;
  if (rows <= ROWS_MOST) return [];
  return [
    {
      path: "document.sections",
      message:
        `projects to ${rows} rows and a sheet holds ${ROWS_MOST}. The 65 committed sheets run 15 to 31, and ` +
        `the composition records that 32 rows is already under the 56 px minimum line spacing the eleven were ` +
        `measured at - so this is set small and drawn rather than refused. Generating from a source trims to ` +
        `the budget; a document handed over whole is the caller's to cut`,
    },
  ];
}

/**
 * Every row of a document that no inset and no cap can fit in the panel.
 *
 * **Measured at the most room any seed can give it**, per {@link panelRoom}:
 * the widest the panel gets, at the cap floor a line of the example may be
 * stepped down to. A row that overruns there overruns under every seed, which
 * is the only overrun a validator can honestly refuse - a row that fits at one
 * inset and not at another is a seed's business, and the composition reports it
 * as a note where it happens.
 *
 * A section at a time, and projected rather than read, so what is measured is
 * the row the composition will measure. An entry is not a row: it is
 * `// term - description` and, where it has one, a signature on a second.
 *
 * @param {object} doc
 * @param {Readonly<object>} plugin
 * @param {object} layout
 * @returns {Fault[]}
 */
export function checkWidths(doc, plugin, layout) {
  const room = panelRoom(plugin, layout);
  if (room.width <= 0) return [];
  /** @type {Fault[]} */
  const errors = [];
  doc.sections.forEach((section, at) => {
    for (const row of rowsOver(section, plugin, layout, room)) {
      errors.push({
        path: `document.sections[${at}]`,
        message:
          `draws the row ${JSON.stringify(row.text.length > 60 ? `${row.text.slice(0, 57)}...` : row.text)} ` +
          `${Math.round(row.drawn)} px wide at the ${room.cap} px cap floor, and the panel gives a row ` +
          `${Math.round(room.width)} px at its widest, so no seed can fit it. The composition steps a long ` +
          `row down to that floor, reports that it still overruns, and draws it anyway. Generating from a ` +
          `source leaves such a row off the sheet and says so; a document handed over whole is the caller's ` +
          `to cut`,
      });
    }
  });
  return errors;
}

/**
 * The theme and the layout a composition would be given, read by the models.
 *
 * **Run whatever output was asked for**, which is the gap this closes: until
 * the validator landed, `output: "document"` reached no composition, so a theme
 * misspelling a palette role and a layout naming no grid were both carried into
 * a successful call and read by nothing. That is the refusal `composeSheet`
 * makes for a retired option and the one `generateCheatsheet` makes for an
 * option nothing reads, applied to the two options that were still exempt from
 * it.
 *
 * @param {{ plugin: Readonly<object>, theme?: any, layout?: any }} options
 * @returns {Fault[]}
 */
export function checkComposing({ plugin, theme, layout }) {
  /** @type {Fault[]} */
  const errors = [];
  if (theme !== undefined) {
    errors.push(...checkThemePaints(theme, plugin));
    if (errors.length === 0) {
      // The whole theme rather than the partial, because a partial one is laid
      // over the set's theme before it is read and a palette of one colour is
      // legitimate until it is. `themeOver` is that merge and its own reader.
      try {
        plugin.models.theme.over(theme);
      } catch (error) {
        errors.push(...errorsOf(error, "theme"));
      }
    }
  }
  if (layout !== undefined) {
    try {
      plugin.models.layout.read(layout);
    } catch (error) {
      errors.push(...errorsOf(error, "layout"));
    }
  }
  return errors;
}

/**
 * A model's thrown refusal, as the paths it carries.
 *
 * `assertValid` puts them on the error as well as in the message, so the
 * helper's own message can carry them under its own prefix rather than quoting
 * a sentence that names a different layer. An error carrying none - anything
 * thrown that is not a schema refusal - is reported whole.
 *
 * @param {any} error
 * @param {string} subject
 * @returns {Fault[]}
 */
function errorsOf(error, subject) {
  if (Array.isArray(error?.errors) && error.errors.length > 0) return error.errors;
  return [{ path: subject, message: String(error?.message ?? error) }];
}

/**
 * Everything wrong with a generation, before anything is composed.
 *
 * @param {object | null} doc The document, or `null` where the source carried no sheet.
 * @param {{ plugin?: Readonly<object>, theme?: any, layout?: any }} [options]
 * @returns {Fault[]}
 */
export function checkGeneration(doc, options = {}) {
  const plugin = assertPlugin(options.plugin);
  const errors = checkComposing({ plugin, theme: options.theme, layout: options.layout });
  if (doc === null || doc === undefined) return errors;
  // A document the model itself refuses is the model's to report, in its own
  // words and by its own paths, and nothing below it would mean anything: rows
  // and lines are measurements of a document that is at least the right shape.
  try {
    plugin.models.document.read(doc);
  } catch (error) {
    return [...errors, ...errorsOf(error, "document")];
  }
  if (!plugin.models.document.isFormal(doc)) return errors;
  // Nothing is measured against a layout the model has already refused: the
  // measurements read a grid and a slot off it, so a layout that has no grid
  // would be reported as a line too long for a panel that does not exist.
  if (errors.length > 0) return errors;
  // The layout the measurements are made against is the one the composition
  // will use when the caller named one, and the recorded one otherwise. A
  // document is only too big for a panel, and which panel is the layout's.
  const layout = options.layout === undefined ? plugin.models.layout.recorded : options.layout;
  // The projection has a refusal of its own - a section asking for a slot this
  // layout cannot put it in - and it is caught rather than thrown so that this
  // function answers with faults whatever is wrong. It is the layout's refusal
  // and keeps the layout's own path; `assertDrawable` puts the helper's prefix
  // on it like any other.
  try {
    return [...checkRows(doc, plugin, layout), ...checkWidths(doc, plugin, layout)];
  } catch (error) {
    return errorsOf(error, "document.sections");
  }
}

/**
 * Refuses a generation that would be drawn wrongly, naming every fault.
 *
 * Every fault in one message rather than the first, for the reason
 * `assertValid` gives: the caller is usually a person with a source open, and
 * nine refusals in one go is nine fixes while one refusal nine times is nine
 * runs. They are on the error as `errors` too.
 *
 * @param {object | null} doc
 * @param {{ plugin?: Readonly<object>, theme?: any, layout?: any }} [options]
 * @returns {object | null} The document, unchanged, so this can be used in an expression.
 */
export function assertDrawable(doc, options = {}) {
  const errors = checkGeneration(doc, options);
  if (errors.length === 0) return doc;
  const count = errors.length === 1 ? "is one thing" : `are ${errors.length} things`;
  const error = new Error(
    `cheatsheet-helper: there ${count} this generation asks for that the design language or the drawing ` +
      `surface will not draw.\n${errors.map((one) => `  ${one.path}: ${one.message}`).join("\n")}`
  );
  error.errors = errors;
  throw error;
}
