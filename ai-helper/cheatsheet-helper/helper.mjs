// The helper's single entry point: a source in, a cheatsheet document out.
//
//     const { document } = await generateCheatsheet("https://example.com/docs/exit-codes.html");
//     const { render } = await generateCheatsheet({ text }, { output: "svg" });
//     const { files } = await generateCheatsheet(url, { output: "site" });
//
// ## One function, and what its signature settles
//
// Two arguments. The **source** is a URL or raw data, and `source.mjs` is what
// says which of the two and reads it. The **options** carry the requested
// output and the handful of things a caller may say about the sheet - its
// title, its subtitle, its seed, a theme or a layout to compose it under.
//
// Three decisions are settled here and nowhere else, and all three are visible
// in the return rather than stated in a comment:
//
// - **It returns a document.** Always, whatever output was asked for. A caller
//   who asks for `svg` gets the markup *and* the document it was composed from,
//   because the document is the thing this helper makes and a render is a view
//   of it. That is the section's own intent - "it produces documents rather
//   than pictures, so nothing here bypasses the models" - and a signature that
//   returned only a picture for `output: "svg"` would have given it away at the
//   first call.
// - **It reports rather than refuses.** `document` is `null` for a source a
//   sheet cannot be made of, with a finding saying which of the two reasons it
//   was, and the result still carries everything that *was* read. A throw is
//   kept for a caller's own mistake - a source that is not a source, an output
//   that is not an output, a URL that answered 404 - because those are things
//   the caller can fix and a thin page is not.
// - **Nothing is written anywhere.** No file and no folder, and that holds for
//   the three outputs whose whole subject is files: `page`, `section` and `site`
//   hand back what a caller would write, as `files` and `edits`, and the write
//   is theirs. `images/` and `.tmp/` belong to `tools/cheatsheet.mjs`, which is
//   the half of this repository that has a destination rule. A fetched page
//   **is** held, in memory, for the five minutes `source.mjs` states and
//   reports - that is the cache, and `cache: false` turns it off - and it is the
//   one thing a call leaves behind it.
//
// ## What the result is for
//
// `findings` is the field worth reading. Every reader, the reduction and the
// trim put their own sentences on it, so a caller holding a sheet that looks
// thin has the reason in hand rather than having to re-read the source. It is
// never a throw and never an exception's message: a page with a missing `<main>`
// is a sheet worth having and a sentence worth printing.
//
// ## What it is not
//
// It is not the catalog's route in. `tools/cheatsheet.mjs` composes the 65
// committed `sheet.json` documents and is unaffected by any of this - a helper
// that wrote into the catalog would be a second author of it. A generated
// document is the caller's to keep, name and commit if they want it, and the
// conventions a committed sheet follows are in `CONTRIBUTING.md`.

import { documentFrom } from "./reduce.mjs";
import {
  assertInto,
  builtFor,
  outputNamed,
  svgOf,
  FURTHER_OUTPUTS,
  HOSTED_OUTPUT,
  OUTPUTS,
} from "./outputs.mjs";
import { assertPlugin, pluginFor, EXCLUSIVE_TO } from "./plugin.mjs";
import { readSource } from "./source.mjs";
import { assertDrawable, checkComposing } from "./validate.mjs";

/** The output a call that names none asks for. */
export const DEFAULT_OUTPUT = "document";

/** The options this takes. Anything else is a caller's typo and is refused by name. */
export const HELPER_OPTIONS = [
  "output",
  "fetch",
  "cache",
  "plugin",
  "title",
  "subtitle",
  "seed",
  "theme",
  "layout",
  "into",
  "level",
];

/**
 * What one call hands back.
 *
 * @typedef {object} HelperResult
 * @property {object | null} document The cheatsheet document, or `null` where the source carried no sheet.
 * @property {'document' | 'svg' | 'page' | 'section' | 'site'} output What was asked for.
 * @property {object | null} render The composed render, on every output but `document` and with a document to compose.
 * @property {Array<{ path: string, text: string, mediaType: string, bytes: number }>} files What a caller would write, and where. Empty but on `page` and `site`.
 * @property {Array<{ path: string | null, line: number, inner: [number, number], markup: string, holds: string | null, marked: boolean }>} edits What a caller would splice into a page they already have. Empty but on `section`.
 * @property {{ kind: string, mediaType: string, url: string | null, title: string, bytes: number, parts: number, cached: boolean }} source What was read, how much of it, and whether it came out of the cache.
 * @property {string} titleFrom Where the sheet's title was read from: `source`, `heading`, `url`, `caller` or `none`.
 * @property {string} plugin The plugin the models were reached through.
 * @property {string[]} findings Everything any step gave way on.
 */

/**
 * Generates a cheatsheet from one source.
 *
 * @param {string | URL | object} source A URL, or raw data as `{ html }`, `{ text }`, `{ json }` or `{ data, mediaType }`.
 * @param {{ output?: 'document' | 'svg' | 'page' | 'section' | 'site', fetch?: typeof globalThis.fetch, cache?: boolean | object, plugin?: Readonly<object>, title?: string, subtitle?: string, seed?: string | number, theme?: object, layout?: object, into?: { html: string, path?: string | null }, level?: number }} [options]
 * @returns {Promise<HelperResult>}
 */
export async function generateCheatsheet(source, options = {}) {
  if (options === null || typeof options !== "object") {
    throw new Error(`cheatsheet-helper: the options are an object, and this is a ${typeof options}.`);
  }
  // Refused by name rather than ignored, which is the refusal `composeSheet`
  // makes for a retired option and for the same reason: an option read by
  // nothing is a call that reports success having done something other than
  // what it was asked.
  for (const name of Object.keys(options)) {
    if (HELPER_OPTIONS.includes(name)) continue;
    throw new Error(
      `cheatsheet-helper: \`options.${name}\` is not an option of this helper. It takes ` +
        `${HELPER_OPTIONS.join(", ")}.`
    );
  }
  const plugin = assertPlugin(options.plugin);
  const output = outputNamed(options.output ?? DEFAULT_OUTPUT);
  // Two options only one output reads, refused by the same rule the loop above
  // applies: an option nothing reads is a call that reports success having done
  // something other than what it was asked. `into` names a page to write into,
  // and only `section` writes into one; `level` is the heading a section is
  // written under, and a page writes its own at 1.
  if (options.into !== undefined && output !== HOSTED_OUTPUT) {
    throw new Error(
      `cheatsheet-helper: \`options.into\` is the page a section is written into, and \`${output}\` writes ` +
        `into no page. Ask for \`${HOSTED_OUTPUT}\`, or leave it out.`
    );
  }
  if (options.level !== undefined && output !== HOSTED_OUTPUT) {
    throw new Error(
      `cheatsheet-helper: \`options.level\` is the heading level a section is written under, and ` +
        `\`${output}\` writes no section. Ask for \`${HOSTED_OUTPUT}\`, or leave it out.`
    );
  }
  // And the other half of the same question, asked here rather than at the
  // composition: a `section` with no page to write into is a mistake in the
  // options, so it is refused before a byte is read. Asked later it was the
  // source that decided the answer - a call that forgot `into` threw where the
  // source carried a sheet and came back successful, with `edits` empty and the
  // findings blaming a thin page, where it did not.
  assertInto(output, options.into);
  // The theme and the layout are read before the source, whatever output was
  // asked for. Until the validator landed they were read only by a composition,
  // so `output: "document"` carried both into a successful call and read
  // neither - which is the same silent acceptance the option loop above refuses
  // by name, applied to the two options that were exempt from it because
  // something further on usually read them.
  assertDrawable(null, { plugin, theme: options.theme, layout: options.layout });
  const read = await readSource(source, { fetch: options.fetch, cache: options.cache });
  const reduced = documentFrom(read, {
    plugin,
    title: options.title,
    subtitle: options.subtitle,
    seed: options.seed,
    layout: options.layout,
  });
  const findings = [...read.findings, ...reduced.findings];
  /** @type {object | null} */
  let render = null;
  /** @type {object[]} */
  let files = [];
  /** @type {object[]} */
  let edits = [];
  const composes = output === "svg" || FURTHER_OUTPUTS.includes(output);
  if (composes && reduced.document !== null) {
    if (output === "svg") {
      render = await svgOf(reduced.document, {
        plugin,
        theme: options.theme,
        layout: options.layout,
      });
    } else {
      const built = await builtFor(output, reduced.document, {
        plugin,
        theme: options.theme,
        layout: options.layout,
        url: read.url,
        into: options.into,
        level: options.level,
      });
      render = built.render;
      files = built.files;
      edits = built.edits;
      findings.push(...built.findings);
    }
    // The composition's own notes are findings of this call. They are the same
    // kind of sentence - something that gave way - and a caller reading one
    // list should not have to know that the panel's spacing is reported
    // somewhere else.
    findings.push(...(render.notes ?? []).map((note) => `composing: ${note}`));
  } else if (composes) {
    findings.push(
      `\`${output}\` was asked for and there is no document to compose, so nothing was rendered. The ` +
        `findings above say why there is no document.`
    );
  }
  return {
    document: reduced.document,
    output,
    render,
    files,
    edits,
    source: {
      kind: read.kind,
      mediaType: read.mediaType,
      url: read.url,
      title: read.title,
      bytes: read.bytes,
      parts: read.parts.length,
      cached: read.cached === true,
    },
    titleFrom: reduced.titleFrom,
    plugin: plugin.name,
    findings,
  };
}

/**
 * The plugin this helper reaches the models through.
 *
 * Published so a caller can hold the same object the helper holds - to read
 * `models.document.schemas`, or to pass it back as `options.plugin` and have
 * the identity check pass. It is the one plugin there is, per `plugin.mjs`.
 *
 * @returns {Readonly<object>}
 */
export function helperPlugin() {
  return pluginFor(EXCLUSIVE_TO);
}

export { OUTPUTS };
