// The outputs: what a caller may ask the helper for, and the one that is built.
//
// ## One output now, and the list is the point
//
// `document` and `svg`. `document` is the reduction and nothing after it, and
// it is the default, because the whole design of this helper is that it returns
// a document rather than a picture - a caller who asks for nothing gets the
// model. `svg` is the first output with a render behind it.
//
// The four further outputs the roadmap names - a media file, a webpage, a
// section inserted into an existing site, a whole site - are **named here and
// refused by name**, which is deliberate and is not the same as leaving them
// out. A caller asking for `png` today gets a sentence saying the output is
// planned and what `svg` gives them instead; a caller asking for `pdf` gets a
// sentence saying it is not an output of this helper at all. Those are
// different answers, and a single "unknown output" would have given the same
// one to both.
//
// ## Why SVG is first, and why a media file is not a second output
//
// An SVG needs no renderer and no encoder: the markup **is** the composition,
// in the face the page draws, so the shortest path from a source to something a
// reader can see ends here. Every other format in `api/cheatsheet/render.mjs`
// is that same markup taken further - a raster is the SVG drawn by a browser,
// an HTML fragment is the SVG wrapped - which is why the roadmap item says a
// media file is a render of the SVG rather than a separate output, and why this
// file will grow a route rather than a second composer when that item is
// worked.
//
// ## Everything goes through the plugin
//
// `compose` and `render` are reached off the plugin rather than imported from
// `api/cheatsheet/` here, so this file has the same one door the reduction has.
// It is worth one sentence of justification because importing `renderSheet`
// directly would work perfectly and would make the boundary a convention
// instead of a fact.

import { assertPlugin } from "./plugin.mjs";
import { assertDrawable } from "./validate.mjs";

/** The outputs this helper builds. */
export const OUTPUTS = ["document", "svg"];

/**
 * The outputs the roadmap names and this helper does not build yet.
 *
 * Each maps to the sentence a caller asking for it gets. Written out rather
 * than generated from the roadmap, because the sentence a caller reads is part
 * of the surface and an item's wording is not.
 */
export const PLANNED_OUTPUTS = Object.freeze({
  media:
    "a media file is a render of the SVG rather than an output of its own, so it arrives as a route through " +
    "the export surface. Ask for `svg` and render it with renderSheet from api/cheatsheet/index.mjs.",
  png: "a raster is the SVG drawn by a browser. Ask for `svg` and render it with renderSheet.",
  jpeg: "a raster is the SVG drawn by a browser. Ask for `svg` and render it with renderSheet.",
  webp: "a raster is the SVG drawn by a browser. Ask for `svg` and render it with renderSheet.",
  html: "an HTML fragment is the SVG wrapped. Ask for `svg` and wrap it with renderFragment.",
  page: "a single webpage from the same document is the next output in the roadmap and is not built yet.",
  section:
    "a section for an existing website reuses the scripted tool's insertion points and is not built yet. " +
    "tools/cheatsheet-site.mjs is what writes into a site today.",
  site: "a whole site from one source is the largest of the planned outputs and is not built yet.",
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
