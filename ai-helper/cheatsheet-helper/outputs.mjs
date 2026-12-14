// The outputs: what a caller may ask the helper for, and what each one is.
//
// ## Five outputs, and the ladder is the point
//
// `document` is the reduction and nothing after it, and it is the default,
// because the whole design of this helper is that it returns a document rather
// than a picture - a caller who asks for nothing gets the model. The four after
// it are that document taken one step further each time:
//
// | Output | What comes back | Added |
// | --- | --- | --- |
// | `document` | the model | - |
// | `svg` | the composition, as markup | 2026.12.12 |
// | `page` | one file: the sheet as a page a browser opens | 2026.12.14 |
// | `section` | one edit per insertion point, for a page the caller has | 2026.12.14 |
// | `site` | three files: the document as a page, a picture and itself | 2026.12.14 |
//
// `pages.mjs` owns the last three. They are **routes through this file rather
// than second composers**, which is the shape the SVG item's own note asked
// for: each takes the one composition and puts it somewhere, so a page and the
// site's index cannot come to show different pictures of one document.
//
// The media formats the roadmap names are still **named here and refused by
// name**, which is deliberate and is not the same as leaving them out. A caller
// asking for `png` gets a sentence saying the output is planned and what `svg`
// gives them instead; a caller asking for `pdf` gets a sentence saying it is not
// an output of this helper at all. Those are different answers, and a single
// "unknown output" would have given the same one to both.
//
// ## Why SVG is first, and why a media file is not a second output
//
// An SVG needs no renderer and no encoder: the markup **is** the composition,
// in the face the page draws, so the shortest path from a source to something a
// reader can see ends here. Every other format in `api/cheatsheet/render.mjs`
// is that same markup taken further - a raster is the SVG drawn by a browser,
// an HTML fragment is the SVG wrapped - which is why the roadmap item says a
// media file is a render of the SVG rather than a separate output.
//
// That settlement is what let the three further outputs be built: a page was
// held behind *once the media file output is settled*, and what it was waiting
// for was this decision rather than a raster. A `site` folder carries the
// composition as a `.svg` file, which is the export route taken once, by a
// caller who asked for a folder.
//
// ## Everything goes through the plugin
//
// `compose`, `render` and `insert` are reached off the plugin rather than
// imported from `api/cheatsheet/` here, so this file has the same one door the
// reduction has. It is worth one sentence of justification because importing
// `renderSheet` directly would work perfectly and would make the boundary a
// convention instead of a fact.

import { pageFile, sectionEdits, siteFiles } from "./pages.mjs";
import { assertPlugin } from "./plugin.mjs";
import { assertDrawable } from "./validate.mjs";

/** The outputs this helper builds. */
export const OUTPUTS = ["document", "svg", "page", "section", "site"];

/**
 * The outputs that are the composition put somewhere, rather than the model.
 *
 * Named as a set because three things read it: the route below, the option check
 * in `helper.mjs` that refuses `into` where nothing would read it, and the test
 * that asks whether every output either composes or is the document.
 */
export const FURTHER_OUTPUTS = ["page", "section", "site"];

/** The one output that writes into a file the caller already has. */
export const HOSTED_OUTPUT = "section";

/**
 * The outputs the roadmap names and this helper does not build.
 *
 * Each maps to the sentence a caller asking for it gets. Written out rather
 * than generated from the roadmap, because the sentence a caller reads is part
 * of the surface and an item's wording is not.
 */
export const PLANNED_OUTPUTS = Object.freeze({
  media:
    "a media file is a render of the SVG rather than an output of its own, so it arrives as a route through " +
    "the export surface. Ask for `svg` and render it with renderSheet from api/cheatsheet/index.mjs, or ask " +
    "for `site`, whose folder carries the composition as a file.",
  png: "a raster is the SVG drawn by a browser. Ask for `svg` and render it with renderSheet.",
  jpeg: "a raster is the SVG drawn by a browser. Ask for `svg` and render it with renderSheet.",
  webp: "a raster is the SVG drawn by a browser. Ask for `svg` and render it with renderSheet.",
  html:
    "an HTML fragment is the SVG wrapped. Ask for `svg` and wrap it with renderFragment, or ask for `page`, " +
    "`section` or `site`, each of which is that fragment put somewhere.",
});

/**
 * The output a caller asked for, or the refusal they get instead.
 *
 * @param {string} output
 * @returns {string}
 */
export function outputNamed(output) {
  const name = String(output);
  if (OUTPUTS.includes(name)) return name;
  if (Object.hasOwn(PLANNED_OUTPUTS, name)) {
    throw new Error(
      `cheatsheet-helper: \`${name}\` is a planned output and is not built - ${PLANNED_OUTPUTS[name]} ` +
        `The outputs this builds are ${OUTPUTS.join(" and ")}.`
    );
  }
  throw new Error(
    `cheatsheet-helper: \`${name}\` is not an output of this helper. It builds ${OUTPUTS.join(" and ")}, and ` +
      `${Object.keys(PLANNED_OUTPUTS).join(", ")} are planned.`
  );
}

/**
 * Refuses a `section` with no page to write into.
 *
 * **Read before the source**, beside the two checks that refuse `into` and
 * `level` on an output that reads neither, because it is the same kind of
 * mistake and the caller can fix it without a byte being fetched. Asking it at
 * the composition instead made the answer depend on the source: a call that
 * forgot `into` threw where the source carried a sheet and came back successful
 * where it did not, with the findings blaming the page for a mistake in the
 * options.
 *
 * One function rather than the sentence twice, since {@link builtFor} is
 * exported and a caller reaching it directly is owed the same refusal.
 *
 * @param {string} output
 * @param {{ html?: unknown } | null} [into]
 * @returns {void}
 */
export function assertInto(output, into) {
  if (output !== HOSTED_OUTPUT) return;
  if (into === undefined || into === null || typeof (/** @type {{ html?: unknown }} */ (into).html) !== "string") {
    throw new Error(
      `cheatsheet-helper: \`${HOSTED_OUTPUT}\` writes into a page you already have, so it needs one. ` +
        `Pass \`into: { html, path }\` with the page's markup. Nothing here reads a file.`
    );
  }
}

/**
 * Composes a document and renders the markup.
 *
 * The render comes back as the API's own {@link SheetRender} rather than as a
 * string, because that record says which route drew it, whether the face it
 * drew in is publishable and what the composition gave way on - and a helper
 * that handed back the markup alone would be throwing all of that away at the
 * last step. `text` on it is the markup.
 *
 * **The document is validated here rather than only in `helper.mjs`**, because
 * this is the published step: a caller holding a document already has no reason
 * to go through the entry point, and the whole point of the validator is that
 * nothing reaches the composition that the composition would draw wrongly. A
 * generated document has been through it twice by then, which costs one
 * projection of a document that is already known to pass.
 *
 * @param {object} doc A document the reduction has already validated.
 * @param {{ plugin?: Readonly<object>, theme?: object, layout?: object, seed?: string | number }} [options]
 * @returns {Promise<object>} The render.
 */
export async function svgOf(doc, options = {}) {
  const plugin = assertPlugin(options.plugin);
  assertDrawable(doc, { plugin, theme: options.theme, layout: options.layout });
  /** @type {object} */
  const composing = { format: "svg" };
  if (options.theme !== undefined) composing.theme = options.theme;
  if (options.layout !== undefined) composing.layout = options.layout;
  if (options.seed !== undefined) composing.seed = options.seed;
  return plugin.render(doc, composing);
}

/**
 * Composes a document and wraps the markup as a fragment a page can embed.
 *
 * {@link svgOf}'s sibling, and the step all three further outputs are built on:
 * a page holds a fragment, a section is a fragment with a heading over it, and a
 * site's index is the page. The fragment is composed **once** here and handed
 * on, so the three routes cannot come to wrap different pictures of one
 * document; a site composes a second time for its `.svg` file, which is the same
 * document at the same seed and so the same drawing in the standalone form.
 *
 * `format: "html"` is the surface's own fragment route, per `renderOf` - the
 * same markup with the XML declaration off, the root's width and height off,
 * the scaling inline and a wrapper naming the image. Asking for `html` as a
 * *helper output* is still refused by name, which is not a contradiction: a bare
 * fragment is a thing a caller has nowhere to put, and each of these three is
 * that fragment somewhere.
 *
 * **The document is validated here**, for the reason {@link svgOf} states: a
 * route that composed without asserting would draw what the SVG route refuses.
 *
 * @param {object} doc A document the reduction has already validated.
 * @param {{ plugin?: Readonly<object>, theme?: object, layout?: object, seed?: string | number }} [options]
 * @returns {Promise<object>} The render, with the fragment on `text`.
 */
export async function fragmentOf(doc, options = {}) {
  const plugin = assertPlugin(options.plugin);
  assertDrawable(doc, { plugin, theme: options.theme, layout: options.layout });
  /** @type {object} */
  const composing = {
    format: "html",
    // The wrapper's own id, named rather than left to the composition's
    // `id="cheatsheet"`, for the reason `fragmentFor` gives: a page may hold
    // more than one sheet, and the same id twice is invalid markup that a
    // stylesheet or a script resolves to whichever came first. The derivation is
    // the browser entry's, so a sheet written into a page by either route is
    // named the same way.
    id: `${plugin.insert.sectionClass}-${plugin.insert.slug(doc?.seed ?? doc?.title ?? "")}`,
  };
  if (options.theme !== undefined) composing.theme = options.theme;
  if (options.layout !== undefined) composing.layout = options.layout;
  if (options.seed !== undefined) composing.seed = options.seed;
  return plugin.render(doc, composing);
}

/**
 * What the caller writes, for one of the three further outputs.
 *
 * One function rather than three, because the routes differ only in what they
 * hand back and every caller of them wants the same three fields: the render
 * that was composed, the files to write and the edits to apply. A `page` and a
 * `site` have no edits; a `section` has no files, because the page it goes into
 * already exists.
 *
 * `svg` on the render is the composition's standalone markup, which the site
 * route needs and the other two do not. It is composed here rather than in
 * `pages.mjs` so that the one composition is the source of both forms.
 *
 * @param {string} output One of {@link FURTHER_OUTPUTS}.
 * @param {object} doc
 * @param {{ plugin?: Readonly<object>, theme?: object, layout?: object, seed?: string | number, url?: string | null, into?: { html: string, path?: string | null }, level?: number }} [options]
 * @returns {Promise<{ render: object, files: object[], edits: object[], findings: string[] }>}
 */
export async function builtFor(output, doc, options = {}) {
  const plugin = assertPlugin(options.plugin);
  assertInto(output, options.into);
  const render = await fragmentOf(doc, {
    plugin,
    theme: options.theme,
    layout: options.layout,
    seed: options.seed,
  });
  const fragment = render.text;
  if (output === "page") {
    return {
      render,
      files: [pageFile(doc, fragment, { plugin, url: options.url ?? null })],
      edits: [],
      findings: [],
    };
  }
  if (output === HOSTED_OUTPUT) {
    const { edits, findings } = sectionEdits(doc, fragment, /** @type {{ html: string }} */ (options.into), {
      plugin,
      level: options.level,
    });
    return { render, files: [], edits, findings };
  }
  // The standalone composition, for the file the site folder carries. A second
  // call rather than a second composer: the same document, the same seed and the
  // same theme compose to the same bytes, which `outputs.mjs` has a case for.
  const standalone = await svgOf(doc, {
    plugin,
    theme: options.theme,
    layout: options.layout,
    seed: options.seed,
  });
  const { files, findings } = siteFiles(doc, standalone, fragment, { plugin, url: options.url ?? null });
  return { render, files, edits: [], findings };
}
