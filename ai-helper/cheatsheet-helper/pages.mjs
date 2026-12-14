// The three outputs that are a document taken further: a page, a section
// written into a site somebody else keeps, and a folder that is a small site.
//
// ```js
// const { files } = await generateCheatsheet(url, { output: "site" });
// for (const file of files) await writeFile(join(out, file.path), file.text, "utf8");
// ```
//
// ## They are one document, three ways of handing it over
//
// `outputs.mjs` says why SVG is first: the markup **is** the composition, so it
// is the shortest path from a source to something a reader can see. These three
// are that same markup put where a reader will meet it, and each is one step
// wider than the last:
//
// | Output | What comes back | Where it goes |
// | --- | --- | --- |
// | `page` | one file | a folder the caller owns |
// | `section` | one edit per insertion point | a page the caller already has |
// | `site` | three files | a folder the caller owns |
//
// **Nothing here writes anything.** That is `helper.mjs`'s own rule and it is
// what makes the three one shape rather than three: a file is `{ path, text }`
// and an edit is `{ path, inner, markup }`, and in both cases the caller does
// the write. A helper that wrote a folder would have a destination rule, and
// `tools/cheatsheet.mjs` is the half of this repository that has one.
//
// ## The section reuses the scripted tool's insertion point, mechanism and all
//
// A cheatsheet section goes into an element a page marked with
// {@link CHEATSHEET_SECTION_MARKER}, and everything about how that works is the
// scripted tool's. The three that are the published surface's are reached
// through the plugin's `insert` act; the scan is the tool's own function, read
// the way `html.mjs` reads `opaqueRanges` from the same file:
//
// - **The scan** is `markedSpans` in `tools/cheatsheet-site.mjs`, which is the
//   same function that finds a `data-cheatsheet-menu`. It knows a void element
//   encloses nothing, that a marker inside a comment or a `<script>` is not a
//   marker, that a `>` inside an attribute value does not end a tag, and that a
//   longer attribute whose name starts the same way is a different attribute.
//   None of that is obvious and all of it is silent when it is wrong.
// - **The signature** is `signatureFor("cheatsheet-helper", "section")`, built
//   by the surface that builds the menu's. The generator's own name is in the
//   comment, which is what keeps this from writing over a menu and a menu run
//   from writing over this.
// - **The refusal** is `heldBy`: an element holding markup a person wrote is
//   left exactly as it is, and one holding this helper's own earlier fill is
//   filled again. An empty check cannot tell those apart, because a filled
//   element is not empty on the second run either.
// - **The splice** is `spliceSpans`, which applies spans from the end of the
//   file backwards and touches nothing outside them.
//
// What is left for this file is the half the tool never had to answer: **where
// a section goes in a page that marked no place for one.** A site owner running
// the scripted tool marked their material, so they are the kind of person who
// will mark a menu; a caller generating a sheet from somebody else's URL and
// putting it on their own page may well have marked nothing. So an unmarked
// page is answered rather than refused - at the end of its readable region, per
// {@link regionSpan}, which is the same `<main>`, else `<article>`, else
// `<body>` ladder `html.mjs` reads a page's material out of, asked in the other
// direction. A finding says which element was chosen and how to choose another.
//
// ## What a site is, for a helper whose rule is one source, one document
//
// One source is one document, so a site from one source is not several
// documents - it is the one document in each of the three forms it has:
//
// | File | What it is |
// | --- | --- |
// | `index.html` | the page output, named so the folder opens at it |
// | `<slug>.svg` | the composition as a file, which is the media route settled |
// | `sheet.json` | the document, in the shape the catalog's own sheets are written in |
//
// That is the largest of the outputs in the one sense that matters: it is all
// of them at once, and it is a folder a reader opens rather than a string a
// caller has to find a home for. Nothing is invented to fill it out - no index
// prose, no navigation the source never asked for, no second sheet. A site of
// one page is the honest size of a site made from one source, and padding it
// would be the helper writing content, which is the thing it does not do.
//
// **`sheet.json` is not a write into the catalog.** It is the document this call
// made, as text, in the shape a reader already knows how to compose; where it
// goes is the caller's, and the catalog's 65 sheets still have one author.

import { escapeHtml, markedSpans } from "../../tools/cheatsheet-site.mjs";
import { regionSpan } from "./html.mjs";
import { assertPlugin } from "./plugin.mjs";

/** What the signature calls a cheatsheet section, after the generator's name. */
export const SECTION_NAME = "section";

/** The page a generated site folder opens at. */
export const SITE_INDEX = "index.html";

/** The file a generated site folder carries its document in. */
export const SITE_DOCUMENT = "sheet.json";

/** The heading level a section's own heading is written at, where none is named. */
export const SECTION_LEVEL = 2;

/**
 * The media type each kind of generated file carries.
 *
 * Named rather than derived from the extension, because a caller serving these
 * is the reason the field is there at all and a guess from a three letter suffix
 * is not an answer to give them.
 */
export const FILE_MEDIA_TYPES = Object.freeze({
  html: "text/html; charset=utf-8",
  svg: "image/svg+xml",
  json: "application/json",
});

/**
 * Why a marked element was left exactly as the page wrote it.
 *
 * The statuses `markedSpans` answers with, plus the one reading this file makes
 * of a span that is usable: content somebody wrote is never written over. Each
 * maps to the sentence a caller gets, which is the whole of what a refusal is
 * worth - a run that left an element alone and said nothing has reported success
 * for work it did not do.
 */
export const INSERTION_REFUSALS = Object.freeze({
  unclosed:
    "the element carrying the marking is never closed, so there is nowhere a section could end. Close it, " +
    "or mark an element that is closed.",
  empty:
    "the element carrying the marking encloses nothing - a void element, or one written to close itself - " +
    "so it has no span to write into. Mark an element with a start and a closing tag.",
  material:
    "the element carries the material marking as well, which asks for its content to be read and written " +
    "over in the same breath. Mark the place for a section on an element of its own.",
  content:
    "the element already holds markup this helper did not write, which is never written over. Empty it, or " +
    "mark an element of its own for the section.",
});

/**
 * One cheatsheet section, as the markup that goes into a page.
 *
 * The same three parts the browser entry's `cheatsheetSection` builds, in the
 * same order and with the same class and the same `id` derivation, minus the
 * carried material - which that route has because it read the page it is
 * writing into, and this route does not have because the sheet came from
 * somewhere else entirely. A page getting a section from a URL it never
 * mentioned has nothing of its own to carry.
 *
 * The heading is the document's own title. A section headed anything else would
 * be this file writing content.
 *
 * @param {object} doc The document the fragment was composed from.
 * @param {string} fragment What `renderFragment` returned for it.
 * @param {{ plugin?: Readonly<object>, level?: number, newline?: string, indent?: string }} [options]
 * @returns {string}
 */
export function sectionMarkup(doc, fragment, options = {}) {
  const plugin = assertPlugin(options.plugin);
  const newline = options.newline ?? "\n";
  const indent = options.indent ?? "";
  // Rounded, defaulted and then clamped, for the reason `cheatsheetSection`
  // states: `Math.max(NaN, 1)` is `NaN`, so a level of `"h3"` would walk
  // straight through a guard written for 0 and 7 and ask for an `<hNaN>`.
  const asked = Math.round(Number(options.level ?? SECTION_LEVEL));
  const level = Math.min(Math.max(Number.isFinite(asked) ? asked : SECTION_LEVEL, 1), 6);
  const heading = typeof doc?.title === "string" ? doc.title : "";
  return [
    `${indent}<section class="${escapeHtml(plugin.insert.sectionClass)}">`,
    `${indent}<h${level}>${escapeHtml(heading)}</h${level}>`,
    ...fragment.split(/\r?\n/).map((line) => `${indent}${line}`),
    `${indent}</section>`,
  ].join(newline);
}

/**
 * Whole markup for a standalone page carrying one cheatsheet.
 *
 * **A shell and not a composition**, which is the same thing
 * `cheatsheetDocument` in `tools/cheatsheet-site.mjs` says about the page it
 * writes: what a page *shows* is the figure, and what this adds is the head that
 * makes the figure a document a browser will open. The metadata names are that
 * tool's on purpose - `generator`, and one `cheatsheet-source` per source - so a
 * reader who knows how to find out where one generator's page came from knows
 * how to find out about the other's.
 *
 * It is written here rather than imported from there, which is worth a sentence
 * because importing it would have worked. Two reasons, and the second is the
 * real one. A generated page carries **no site markup**, so it needs none of the
 * three style rules that keep a site's carried tables and images inside that
 * tool's pages - the fragment carries its own scaling inline, per `fragmentFor`,
 * and a page with nothing else on it needs no stylesheet at all. And a shell
 * taken from a tool is a shell whose next change is made for that tool's pages:
 * the two generators write pages for different reasons and should be free to.
 *
 * @param {{ title: string, body: string[], url?: string | null, generator: string }} page
 * @returns {string}
 */
export function pageMarkup(page) {
  const title = page.title.trim() === "" ? "Cheatsheet" : page.title;
  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="generator" content="${escapeHtml(page.generator)}">`,
    ...(page.url ? [`<meta name="cheatsheet-source" content="${escapeHtml(page.url)}">`] : []),
    "</head>",
    "<body>",
    ...page.body,
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

/**
 * The one file the `page` output is.
 *
 * Named off the document's own seed rather than its title, by the surface's own
 * slug: the seed is already the name the source was read under, and a title is
 * prose. `sheet` is what `slugFor` answers for text that slugs to nothing, which
 * is why there is no fallback written here.
 *
 * @param {object} doc
 * @param {string} fragment
 * @param {{ plugin?: Readonly<object>, url?: string | null, name?: string }} [options]
 * @returns {{ path: string, text: string, mediaType: string, bytes: number }}
 */
export function pageFile(doc, fragment, options = {}) {
  const plugin = assertPlugin(options.plugin);
  const name = options.name ?? `${plugin.insert.slug(doc?.seed ?? doc?.title ?? "")}.html`;
  return fileOf(
    name,
    pageMarkup({
      title: typeof doc?.title === "string" ? doc.title : "",
      generator: plugin.insert.generator,
      url: options.url ?? null,
      body: [sectionMarkup(doc, fragment, { plugin, level: 1 })],
    }),
    FILE_MEDIA_TYPES.html
  );
}

/**
 * The three files the `site` output is.
 *
 * One document in its three forms, per this file's header. The SVG is the text
 * of the render handed in, which {@link builtFor} composed from the same
 * document at the same seed as the fragment: nothing is composed here. A folder
 * comes to hold a picture that is not the one its page shows by composing from
 * somewhere else, and there is nowhere else here to compose from.
 *
 * @param {object} doc
 * @param {{ text: string }} render What the composition answered, at `format: 'svg'`.
 * @param {string} fragment The same markup, wrapped for a page.
 * @param {{ plugin?: Readonly<object>, url?: string | null }} [options]
 * @returns {{ files: Array<{ path: string, text: string, mediaType: string, bytes: number }>, findings: string[] }}
 */
export function siteFiles(doc, render, fragment, options = {}) {
  const plugin = assertPlugin(options.plugin);
  const slug = plugin.insert.slug(doc?.seed ?? doc?.title ?? "");
  return {
    files: [
      pageFile(doc, fragment, { plugin, url: options.url ?? null, name: SITE_INDEX }),
      fileOf(`${slug}.svg`, render.text, FILE_MEDIA_TYPES.svg),
      fileOf(SITE_DOCUMENT, `${JSON.stringify(doc, null, 2)}\n`, FILE_MEDIA_TYPES.json),
    ],
    findings: [
      `the site is ${SITE_INDEX}, ${slug}.svg and ${SITE_DOCUMENT}: one document as a page, as a picture ` +
        `and as itself. One source is one document, so nothing was invented to make a second page.`,
    ],
  };
}

/**
 * Every place a page marked for a section, and what is wrong with each.
 *
 * `markedSpans` with this helper's marker and this helper's signature, so the
 * scan, the strict reading of a signature and the statuses are the scripted
 * tool's. `refusal` is the sentence a caller gets, or `null` for a span that can
 * be written into.
 *
 * @param {string} html The page as it was read.
 * @param {{ plugin?: Readonly<object> }} [options]
 * @returns {Array<{ tag: string, at: number, line: number, indent: string, inner: [number, number] | null, holds: string | null, refusal: string | null }>}
 */
export function insertionPoints(html, options = {}) {
  const plugin = assertPlugin(options.plugin);
  const signature = plugin.insert.signatureFor(plugin.insert.generator, SECTION_NAME);
  return markedSpans(String(html), plugin.insert.marker, signature).map((span) => ({
    tag: span.tag,
    at: span.at,
    line: span.line,
    indent: span.indent,
    inner: span.inner,
    holds: span.holds,
    refusal: refusalFor(span),
  }));
}

/**
 * What a caller would splice into their page, and what it gave way on.
 *
 * One edit per usable insertion point, in source order, each carrying the span
 * it replaces so `spliceSpans` can apply them all in one pass. A page that
 * marked nothing gets one edit at the end of its readable region and a finding
 * saying which element that was.
 *
 * The fill is wrapped in the signature **whole**, open comment to close comment,
 * because that is what `heldBy` reads on the next run: half a pair is somebody's
 * content, and a fill that wrote only the opening comment would be refused by
 * its own next run and never written over again.
 *
 * @param {object} doc
 * @param {string} fragment
 * @param {{ html: string, path?: string | null }} into The page to write into.
 * @param {{ plugin?: Readonly<object>, level?: number }} [options]
 * @returns {{ edits: Array<{ path: string | null, line: number, inner: [number, number], markup: string, holds: string | null, marked: boolean }>, findings: string[] }}
 */
export function sectionEdits(doc, fragment, into, options = {}) {
  const plugin = assertPlugin(options.plugin);
  const html = String(into.html);
  const path = into.path ?? null;
  const where = path === null ? "the page" : path;
  const signature = plugin.insert.signatureFor(plugin.insert.generator, SECTION_NAME);
  // The page's own newline, for the reason the scripted tool reads one: markup
  // written with the other kind is a diff a site owner reverts, and a page is
  // spliced rather than rebuilt precisely so that it comes back as it went in.
  const newline = html.includes("\r\n") ? "\r\n" : "\n";
  const points = insertionPoints(html, { plugin });
  const signed = signedSpans(html, signature);
  /** @type {string[]} */
  const findings = [];
  /** @type {Array<{ path: string | null, line: number, inner: [number, number], markup: string, holds: string | null, marked: boolean }>} */
  const edits = [];

  for (const point of points) {
    if (point.refusal !== null) {
      findings.push(`${where}:${point.line}: ${point.refusal}`);
      continue;
    }
    edits.push({
      path,
      line: point.line,
      inner: /** @type {[number, number]} */ (point.inner),
      markup: filled(doc, fragment, signature, {
        plugin,
        level: options.level,
        newline,
        indent: point.indent,
        inner: true,
      }),
      holds: point.holds,
      marked: true,
    });
  }

  if (edits.length > 0) {
    findings.push(...strayFindings(html, signed, points, where, plugin, true));
    return { edits, findings };
  }
  // Every marked span was refused, so there is nowhere this page asked for and
  // nowhere it would accept. Writing at the end of the region anyway would put a
  // section on a page whose own marking said no, which is the one reading of
  // "answer rather than refuse" that is wrong.
  if (points.length > 0) {
    findings.push(
      `${where}: ${points.length} place${points.length === 1 ? "" : "s"} marked with ` +
        `${plugin.insert.marker}, and none of them can be written into, so nothing was spliced. The ` +
        `findings above say why each was left alone.`
    );
    findings.push(...strayFindings(html, signed, points, where, plugin, false));
    return { edits, findings };
  }

  // **A page with no marking that already carries one of this helper's sections
  // is refilled, not appended to.** The signature is the record of an earlier
  // fallback, and reading it here is what makes the unmarked route as repeatable
  // as the marked one: without it a run a day doubles its own output and nothing
  // says so, which is the failure the signature exists to prevent in the first
  // place. Only this generator's own signature counts - a menu's is another
  // tool's work and is never touched.
  if (signed.length > 0) {
    for (const span of signed) {
      edits.push({
        path,
        line: lineOf(html, span[0]),
        inner: span,
        markup: filled(doc, fragment, signature, {
          plugin,
          level: options.level,
          newline,
          indent: indentBefore(html, span[0]),
          inner: false,
        }),
        holds: "generated",
        marked: false,
      });
    }
    findings.push(
      `${where}: nothing is marked with ${plugin.insert.marker}, and ${signed.length} section${
        signed.length === 1 ? "" : "s"
      } this helper wrote earlier ${signed.length === 1 ? "is" : "are"} on the page, so ` +
        `${signed.length === 1 ? "it was" : "they were"} written over rather than added to. Mark a place ` +
        `with ${plugin.insert.marker} to choose where the section goes.`
    );
    return { edits, findings };
  }

  const region = regionSpan(html);
  findings.push(...region.findings);
  findings.push(
    `${where}: nothing is marked with ${plugin.insert.marker}, so the section goes at the end of ` +
      `<${region.from}>, which is where this page's own material is read from. Mark the element you want ` +
      `it in with ${plugin.insert.marker} to choose somewhere else.`
  );
  edits.push({
    path,
    line: lineOf(html, region.inner[1]),
    inner: [region.inner[1], region.inner[1]],
    markup: filled(doc, fragment, signature, {
      plugin,
      level: options.level,
      newline,
      indent: "",
      inner: true,
    }),
    holds: null,
    marked: false,
  });
  return { edits, findings };
}

/**
 * Every span this generator's signature wraps, in source order.
 *
 * Found by searching the text rather than by walking elements, because a
 * signature is a pair of comments and comments are exactly what an element walk
 * passes over. The span runs from the start of the opening comment to the end of
 * the closing one, so replacing it replaces the fill and the signature together
 * and the next run finds the new pair rather than a stranded half of the old.
 *
 * An opening comment with no close after it is not a span: it is half a pair,
 * which {@link heldBy} already reads as somebody's content, and reading it as a
 * span here would write over markup on the strength of one comment.
 *
 * @param {string} html
 * @param {{ open: string, close: string }} signature
 * @returns {Array<[number, number]>}
 */
function signedSpans(html, signature) {
  /** @type {Array<[number, number]>} */
  const found = [];
  let at = 0;
  for (;;) {
    const opens = html.indexOf(signature.open, at);
    if (opens === -1) return found;
    const closes = html.indexOf(signature.close, opens + signature.open.length);
    if (closes === -1) return found;
    found.push([opens, closes + signature.close.length]);
    at = closes + signature.close.length;
  }
}

/**
 * The sentence for a section of this helper's standing outside every marking.
 *
 * A page that was filled by the unmarked route and then had a marking added to
 * it carries both, and the new one is the only one a run will write over. Saying
 * so is the whole of what can be done about it: the stray is markup on somebody
 * else's page, and a helper that deleted it would be writing over content on the
 * strength of having once written it.
 *
 * `spliced` is what the rest of the sentence turns on, and it is a parameter
 * rather than an assumption because both branches that report a stray reach
 * here. A page whose every marking was refused has a stray and **no** second
 * section, so telling its caller one was written into the marked place instead
 * states the opposite of the finding above it and of the empty `edits` beside
 * it - and a finding that misreports what happened is the one thing a finding
 * cannot be.
 *
 * @param {string} html
 * @param {Array<[number, number]>} signed
 * @param {Array<{ inner: [number, number] | null }>} points
 * @param {string} where
 * @param {Readonly<object>} plugin
 * @param {boolean} spliced Whether a section was written into a marked place this call.
 * @returns {string[]}
 */
function strayFindings(html, signed, points, where, plugin, spliced) {
  const covered = (span) =>
    points.some((point) => point.inner !== null && span[0] >= point.inner[0] && span[1] <= point.inner[1]);
  return signed
    .filter((span) => !covered(span))
    .map(
      (span) =>
        `${where}:${lineOf(html, span[0])}: a section this helper wrote stands here, outside every ` +
          `${plugin.insert.marker}, so it was left alone` +
          (spliced
            ? ` and the section was written into the marked place instead. Remove it, or the page carries two.`
            : ` and nothing else was written - it is still the only one on the page. Remove it, or empty ` +
              `the marked place so the next run writes there.`)
    );
}

/**
 * The whitespace the line carries before an offset, or `""`.
 *
 * The same reading `indentAt` makes for the scripted tool's menus, and for the
 * same reason: markup written into somebody else's page lands at the
 * indentation that page already uses, and a generated block flush against the
 * left margin of an indented file is a diff a site owner reverts.
 *
 * @param {string} html
 * @param {number} at
 * @returns {string}
 */
function indentBefore(html, at) {
  const opens = html.lastIndexOf("\n", at - 1) + 1;
  const before = html.slice(opens, at);
  return /^\s*$/.test(before) ? before.replace(/\r/g, "") : "";
}

/**
 * A section wrapped in the signature that says who wrote it.
 *
 * `inner` says which span is being replaced, and it is the only thing the two
 * forms differ by. **A marked element's inner span** reaches from just past its
 * start tag to just before its closing one, so the fill opens with a newline and
 * ends with the element's own indentation - which is what puts its tags back on
 * their own lines. **A signed span** is the pair of comments and what is between
 * them, so the fill starts at the opening comment and ends at the closing one,
 * with nothing around it: anything more would add a blank line to the page on
 * every run.
 *
 * @param {object} doc
 * @param {string} fragment
 * @param {{ open: string, close: string }} signature
 * @param {{ plugin: Readonly<object>, level?: number, newline: string, indent: string, inner: boolean }} options
 * @returns {string}
 */
function filled(doc, fragment, signature, options) {
  const { newline, indent } = options;
  const section = [
    `${indent}${signature.open}`,
    sectionMarkup(doc, fragment, {
      plugin: options.plugin,
      level: options.level,
      newline,
      indent,
    }),
    `${indent}${signature.close}`,
  ];
  if (!options.inner) return section.join(newline).slice(indent.length);
  return ["", ...section, indent].join(newline);
}

/**
 * The sentence for a span that cannot be written into, or `null`.
 *
 * @param {{ status?: string, inner: [number, number] | null, holds: string | null }} span
 * @returns {string | null}
 */
function refusalFor(span) {
  if (span.status !== undefined && Object.hasOwn(INSERTION_REFUSALS, span.status)) {
    return INSERTION_REFUSALS[span.status];
  }
  // A status this file has no sentence for still has no span, so it is refused
  // by the absence rather than passed over: a caller honouring the refusals
  // never reaches for an `inner` that is not there.
  if (span.inner === null) return INSERTION_REFUSALS.empty;
  if (span.holds === "content") return INSERTION_REFUSALS.content;
  return null;
}

/**
 * One file record, with its own size on it.
 *
 * @param {string} path
 * @param {string} text
 * @param {string} mediaType
 * @returns {{ path: string, text: string, mediaType: string, bytes: number }}
 */
function fileOf(path, text, mediaType) {
  return { path, text, mediaType, bytes: new TextEncoder().encode(text).byteLength };
}

/**
 * Which line of a string an offset falls on, counting from 1.
 *
 * @param {string} text
 * @param {number} at
 * @returns {number}
 */
function lineOf(text, at) {
  let line = 1;
  for (let index = 0; index < at && index < text.length; index += 1) {
    if (text[index] === "\n") line += 1;
  }
  return line;
}
