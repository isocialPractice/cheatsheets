// The AI helper: a source becomes a cheatsheet.
//
// ```js
// import { generateCheatsheet } from "./ai-helper/cheatsheet-helper/index.mjs";
//
// const { document, render, findings } = await generateCheatsheet(
//   "https://example.com/docs/exit-codes.html",
//   { output: "svg" }
// );
//
// console.log(document.title, document.sections.length);
// for (const finding of findings) console.log(finding);
// ```
//
// ## The shape of it
//
// Six files, one step each, in the order a source moves through them:
//
// | File | What it owns |
// | --- | --- |
// | `source.mjs` | The source: a URL fetched, or raw text, HTML or JSON taken as it stands |
// | `html.mjs` | The HTML reader, element by element, with no DOM and no parser |
// | `reduce.mjs` | The reduction: what a page said becomes a cheatsheet document |
// | `plugin.mjs` | The plugin: the one door to the document, theme and layout models |
// | `validate.mjs` | The limits: what the design language and the package will not draw |
// | `outputs.mjs` | The outputs: `document`, and `svg` as the first with a render behind it |
// | `helper.mjs` | The entry point: one function, and what its signature settles |
//
// ## What is exported, and what is not
//
// {@link generateCheatsheet} is the entry point and is almost always the whole
// of what a caller wants. The steps are published beside it because each is
// useful on its own - a caller holding markup already has no fetch to do, a
// caller wanting the document and not a picture stops at the reduction - and
// because a step that can be called is a step that can be tested without the
// two either side of it.
//
// What is **not** exported is any of `api/cheatsheet/`. The models are reached
// through {@link helperPlugin}, which is the boundary this folder is built
// around: a caller wanting the models for something other than a generated
// sheet imports `api/cheatsheet/index.mjs` directly, which is a shorter path
// than going through here and is the honest one.

export {
  generateCheatsheet,
  helperPlugin,
  DEFAULT_OUTPUT,
  HELPER_OPTIONS,
} from "./helper.mjs";

export {
  clearSourceCache,
  fetchSource,
  isFetchable,
  kindOfMediaType,
  readJson,
  readSource,
  readText,
  sniffKind,
  sourceCache,
  FETCH_SCHEMES,
  JSON_DEPTH,
  JSON_TITLE_FIELDS,
  KIND_MEDIA_TYPES,
  SOURCE_CACHE_LIFETIME,
  SOURCE_CACHE_MOST,
  SOURCE_KINDS,
} from "./source.mjs";

export {
  codeRoleOf,
  readMarkup,
  readableRegion,
  COMMENT_OPENERS,
  HEADING_TAGS,
  PART_KINDS,
  READ_ELEMENTS,
  REGION_ELEMENTS,
  WHOLE_BODY,
} from "./html.mjs";

export {
  documentFrom,
  fitToPanel,
  nameInUrl,
  panelRoom,
  rowsOver,
  sectionsOf,
  seedFor,
  titleFor,
  trimToSheet,
  wrapLine,
  ENTRY_KINDS,
  LINE_KINDS,
  LINE_WIDTH_MOST,
  ROWS_MOST,
} from "./reduce.mjs";

export {
  assertDrawable,
  checkComposing,
  checkGeneration,
  checkRows,
  checkThemePaints,
  checkWidths,
  paintRefusal,
  LANGUAGE_REFUSALS,
  PAINT_FORMS,
} from "./validate.mjs";

export {
  outputNamed,
  svgOf,
  OUTPUTS,
  PLANNED_OUTPUTS,
} from "./outputs.mjs";

export {
  assertPlugin,
  pluginFor,
  EXCLUSIVE_TO,
  MODEL_NAMES,
  PLUGIN_NAME,
} from "./plugin.mjs";
