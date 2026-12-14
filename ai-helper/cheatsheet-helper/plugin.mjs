// The plugin the helper calls: the one door between a generated cheatsheet and
// this repository's three models.
//
// ## What a plugin is here, and what it is not
//
// It is **not** a second copy of the models. The document, theme and layout
// models are already public from `api/cheatsheet/index.mjs`, and anything in
// this file that restated one of them would be a second authority that could
// disagree with the first. What this adds is the two things that surface does
// not have:
//
// - **A named boundary.** The helper reads a source from the outside world and
//   reduces it to a document. That reduction is the one place a generated sheet
//   could invent a field, skip a schema or compose around the models, and it is
//   easier to hold a module to one import than to hold it to a convention. The
//   helper imports this file and nothing else from `api/`, so "nothing here
//   bypasses the models" is a thing a test can read rather than a thing the
//   section's intent asserts.
// - **Exclusivity.** {@link pluginFor} answers for exactly one tool and refuses
//   every other name. That is what "exclusive to this tool" means: the plugin
//   is not an extension point, a caller cannot register a second one, and a
//   caller cannot hand the helper a different model authority and have the
//   helper use it. {@link assertPlugin} is where that refusal lands.
//
// ## Why exclusivity rather than a registry
//
// A registry is the shape this looked like it wanted - a helper that takes a
// plugin, so a caller can swap the models for their own. It is the wrong shape,
// for the same reason `composeSheet` refuses `options.language`: the models are
// what a cheatsheet *is* in this repository, so a caller who replaced them
// would be generating something else and calling it a cheatsheet. The refusal
// is therefore by identity and by name, and it says which tool the plugin
// belongs to rather than offering to register another.
//
// ## What crosses the boundary
//
// Three models and four acts, and the split is deliberate. `models` is content
// and its refusals - read a document, read a theme, read a layout, and the
// schemas each is held to. `compose`, `render`, `measure` and `insert` are the
// acts that turn a model into something a reader can see, say how big it will be
// when they do, or put it into a page somebody else keeps, and they are here
// rather than imported directly by the output module for the reason above: one
// door.
//
// `measure` is the newest of the three and arrived with `validate.mjs`. A
// validator that refuses a document the panel cannot carry has to measure the
// document the way the composition will, in the same width table at the same
// size, or it refuses a different sheet from the one that would have been
// drawn.
//
// Everything is frozen on the way out. A plugin a caller could edit is a model
// authority a caller could edit, which is the thing this file exists to stop.

import {
  boxOf,
  composeSheet,
  entriesOf,
  heldBy,
  isFormalDocument,
  layoutFor,
  measureRun,
  readDocument,
  readLayout,
  readTheme,
  rowSlot,
  rowsFor,
  renderSheet,
  signatureFor,
  sizeForCap,
  slugFor,
  spliceSpans,
  themeFrom,
  themeOver,
  CHEATSHEET_SECTION_MARKER,
  CODE_FACE,
  CODE_ROLES,
  COMPACT_SCHEMA,
  DOCUMENT_SCHEMA,
  LAYOUT_SCHEMA,
  PALETTE_ROLES,
  RENDER_FORMATS,
  SECTION_CLASS,
  SECTION_KINDS,
  SHEET_LANGUAGE,
  SHEET_LAYOUT,
  SHEET_THEME,
  SLOT_KINDS,
  THEME_SCHEMA,
} from "../../api/cheatsheet/index.mjs";

/**
 * The one tool this plugin answers for.
 *
 * The folder name, so the refusal names something a reader can go and look at.
 */
export const EXCLUSIVE_TO = "cheatsheet-helper";

/** The plugin's own name, as a finding or an error reports it. */
export const PLUGIN_NAME = "cheatsheet-models";

/**
 * The models a plugin exposes, by name.
 *
 * Published because the refusals below name them, and because a caller reading
 * `plugin.models` wants to know the set is closed at three rather than
 * discovering it from what happens to be there.
 */
export const MODEL_NAMES = ["document", "theme", "layout"];

/**
 * The document model, as the helper reaches it.
 *
 * `read` is the schema. Everything a reduction produces goes through it, which
 * is what makes "the helper's output is the API's input" checkable rather than
 * intended: a document that would not validate never leaves the helper.
 *
 * @type {Readonly<object>}
 */
const documentModel = Object.freeze({
  read: readDocument,
  isFormal: isFormalDocument,
  entriesOf,
  roles: Object.freeze([...CODE_ROLES]),
  schemas: Object.freeze({ formal: DOCUMENT_SCHEMA, compact: COMPACT_SCHEMA }),
});

/**
 * The theme model, as the helper reaches it.
 *
 * `recorded` is the theme derived from the design language, and `over` is how a
 * partial one is laid on top of it. A generated sheet almost always wants the
 * recorded theme: the source it came from has nothing to say about palette
 * roles, and a theme invented from a page's own colours would be a design
 * decision taken by a scraper.
 *
 * @type {Readonly<object>}
 */
const themeModel = Object.freeze({
  read: readTheme,
  from: themeFrom,
  over: themeOver,
  recorded: SHEET_THEME,
  roles: Object.freeze([...PALETTE_ROLES]),
  schema: THEME_SCHEMA,
});

/**
 * The layout model, as the helper reaches it.
 *
 * `for` derives a layout from a design language, which is the only way a layout
 * is ever made here; `recorded` is that derivation applied to the language this
 * repository measured. `sectionKinds` is published because the reduction reads
 * it: a section asks for a kind of slot, and the set of kinds is the layout's.
 *
 * `rowsFor` is the layout's own projection of a document to rows, and it is
 * here because the reduction has to know how big a document is before it hands
 * one over. Counting rows itself - a title is one, an entry is one or two - is
 * the same arithmetic the layout already does and would be a second answer to
 * it, which would then disagree the first time an entry drew differently.
 *
 * `rowSlot` and `boxOf` are the other half of that question and arrived with
 * the validator: how big a document is only means something against the box its
 * rows are drawn in, and which box that is, is a layout's statement rather than
 * the design language's panel. `compose.mjs` records at length that reading the
 * panel instead was wrong for any layout keeping a slot per kind.
 *
 * @type {Readonly<object>}
 */
const layoutModel = Object.freeze({
  read: readLayout,
  for: layoutFor,
  rowsFor,
  rowSlot,
  boxOf,
  recorded: SHEET_LAYOUT,
  language: SHEET_LANGUAGE,
  sectionKinds: Object.freeze([...SECTION_KINDS]),
  slotKinds: Object.freeze([...SLOT_KINDS]),
  schema: LAYOUT_SCHEMA,
});

/**
 * The width table a line of the example is measured in, and how a cap becomes a
 * size in it.
 *
 * **The third act, and the one the validator needed.** A document is refused
 * for a line the panel cannot carry, and whether it can is a measurement rather
 * than a character count: the same `measureRun` at the same `sizeForCap` in the
 * same {@link CODE_FACE} that `compose.mjs` fits the panel with. A width worked
 * out here from a character count would be a second answer to that measurement,
 * and would disagree the first time a line carried a wide glyph.
 *
 * It is a measurement and not a model, which is why it sits beside `compose` and
 * `render` rather than inside `models`: nothing here reads or refuses content,
 * and {@link MODEL_NAMES} stays closed at three.
 *
 * @type {Readonly<object>}
 */
const measureAct = Object.freeze({
  run: measureRun,
  sizeForCap,
  codeFace: CODE_FACE,
});

/**
 * How a generated sheet gets into a page somebody else keeps.
 *
 * **The fourth act, and the one the three further outputs needed.** A page, a
 * section and a site are the same document taken further, and the section is the
 * one that writes into a file this repository did not make - so what marks the
 * place, how a run recognises its own earlier fill, and in what order spans are
 * spliced all have to be the answers `tools/cheatsheet-site.mjs` already uses.
 * They are: `signatureFor`, `heldBy` and `spliceSpans` are the surface's, that
 * tool reads the same three for its menus, and neither declares its own.
 *
 * `generator` is the name that goes in the signature, which is what keeps one
 * tool's fill out of the other's span: the helper writes
 * `<!-- cheatsheet-helper:section -->` and never writes over a
 * `<!-- cheatsheet-site:menu -->`.
 *
 * It is an act rather than a model for the reason `measure` is - nothing here
 * reads or refuses content, so {@link MODEL_NAMES} stays closed at three.
 *
 * @type {Readonly<object>}
 */
const insertAct = Object.freeze({
  generator: EXCLUSIVE_TO,
  marker: CHEATSHEET_SECTION_MARKER,
  sectionClass: SECTION_CLASS,
  signatureFor,
  heldBy,
  spliceSpans,
  slug: slugFor,
});

/**
 * The plugin itself, made once.
 *
 * One object rather than a factory, because a plugin that could be made twice
 * is a plugin two callers could hold different copies of - and the identity
 * check in {@link assertPlugin} is what makes the exclusivity hold. Frozen for
 * the same reason.
 *
 * @type {Readonly<object>}
 */
const PLUGIN = Object.freeze({
  name: PLUGIN_NAME,
  exclusiveTo: EXCLUSIVE_TO,
  models: Object.freeze({ document: documentModel, theme: themeModel, layout: layoutModel }),
  formats: Object.freeze([...RENDER_FORMATS]),
  compose: composeSheet,
  render: renderSheet,
  measure: measureAct,
  insert: insertAct,
});

/**
 * The plugin, for the one tool it belongs to.
 *
 * @param {string} tool The tool asking. Anything but {@link EXCLUSIVE_TO} is refused.
 * @returns {Readonly<object>} The plugin.
 */
export function pluginFor(tool) {
  if (tool !== EXCLUSIVE_TO) {
    throw new Error(
      `cheatsheet-helper: the ${PLUGIN_NAME} plugin is exclusive to ${EXCLUSIVE_TO}, and ` +
        `${JSON.stringify(String(tool))} is not it. It is not an extension point: the document, theme and ` +
        `layout models are what a cheatsheet is in this repository, so a caller wanting them for something ` +
        `else imports api/cheatsheet/index.mjs directly and composes their own thing.`
    );
  }
  return PLUGIN;
}

/**
 * Refuses anything that is not this plugin.
 *
 * Called with whatever a caller passed as `options.plugin`, so a caller cannot
 * hand the helper a second model authority and have the reduction validate
 * against it. `undefined` is the ordinary case and means "the one plugin there
 * is".
 *
 * The check is identity rather than shape, on purpose. A duck-typed check would
 * accept an object carrying three functions named `read`, which is exactly the
 * substitution this refuses - and it would accept it silently, producing a
 * document that validated against somebody else's schema and was published as
 * one of this repository's sheets.
 *
 * @param {any} [plugin]
 * @returns {Readonly<object>} The plugin.
 */
export function assertPlugin(plugin) {
  if (plugin === undefined || plugin === null) return PLUGIN;
  if (plugin !== PLUGIN) {
    throw new Error(
      `cheatsheet-helper: \`options.plugin\` is not the ${PLUGIN_NAME} plugin. The helper reaches the ` +
        `document, theme and layout models through one plugin and refuses a second, so a generated sheet is ` +
        `held to this repository's models rather than to a caller's. Pass nothing, or pass ` +
        `pluginFor(${JSON.stringify(EXCLUSIVE_TO)}).`
    );
  }
  return PLUGIN;
}
