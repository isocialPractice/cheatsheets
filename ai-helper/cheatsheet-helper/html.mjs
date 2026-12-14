// Reads a page's readable content out of its markup, without a DOM and without
// a parser.
//
// ## Why a scan, again
//
// The same reason `tools/cheatsheet-site.mjs` gives: there is no HTML parser in
// the standard library, this repository has no `package.json` and installs
// nothing, so markup arriving as a string is scanned. What is reused rather
// than rewritten is the hard half - {@link opaqueRanges} finds the comment,
// `<script>` and `<style>` ranges a scan must not read, and {@link textLines}
// turns a run of markup into lines with a heading role on the ones that were
// headings. Both are imported from that file, so there is one scanner in this
// repository and not two that agree until one of them is edited.
//
// ## What this adds that the site tool does not need
//
// Two things, and both follow from the helper having no marker to go on.
//
// - **The region.** A site owner marks the material with `data-cheatsheet`, so
//   the site tool is handed the region and never chooses one. A page fetched
//   from a URL says nothing about which of it is the material, so this file
//   chooses: `<main>`, else `<article>`, else `<body>`, else the whole string.
//   That order is the narrowest first, because a page's navigation and footer
//   are readable text and are not what the page is about.
// - **The elements.** The site tool flattens a marked region to lines, which is
//   right for a region a person chose. A whole page carries shapes that mean
//   something - a definition list is terms and their descriptions, a table row
//   is a term and its columns, a `<pre>` is a listing whose line breaks are the
//   content - and flattening those loses the structure the document model has
//   fields for. So this walks the elements and says what each one is, and
//   `reduce.mjs` decides what a document does with that.
//
// What it does **not** do is read the page's own markings. A fetched page is
// read as a reader reads it, and `data-cheatsheet` is the scripted tool's and
// the browser entry's. A page that carries both is not confused by this file;
// it is simply read whole, which is what a page with no marker gets too.
//
// ## The limits, stated rather than discovered
//
// - **Nesting is handled by consumption, not by a tree.** An element of
//   interest is read whole and the scan resumes after its close, so a `<p>`
//   inside a `<li>` is read once, as part of the list item. An element of
//   interest inside a `<pre>` is not read at all, which is correct: a `<pre>`
//   is a listing and its markup is its content.
// - **An unclosed element reaches the end of the region.** The depth count has
//   nowhere else to stop, which is the same answer `collectMarked` gives, and a
//   finding says so rather than the content going quietly missing.
// - **A closing tag written inside an attribute value cuts an element short.**
//   The same stated limit the site tool carries, for the same reason: closing it
//   needs a tokenizer rather than a depth count.

import { opaqueRanges, textLines, titleOf } from "../../tools/cheatsheet-site.mjs";

/**
 * The regions a page's material is looked for in, narrowest first.
 *
 * `body` is last and is not a region in the same sense as the other two - it is
 * the whole page - but a page with neither of the first two still has to be
 * read, and reading `<body>` at least drops the `<head>`.
 */
export const REGION_ELEMENTS = ["main", "article", "body"];

/** The elements this reads, in no particular order: the scan takes whichever comes first. */
export const READ_ELEMENTS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "pre",
  "dl",
  "table",
  "ul",
  "ol",
  "blockquote",
  "p",
];

/** The headings, so a scan can tell one from the rest without a regular expression. */
export const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6"];

/**
 * What a read part is.
 *
 * Content kinds rather than document kinds, which is the whole point of this
 * file stopping where it does: `heading` is a heading on the page, not a
 * section title of a sheet, and `reduce.mjs` is what decides whether it becomes
 * one.
 */
export const PART_KINDS = ["heading", "prose", "item", "code", "pair"];

/**
 * The prefixes that make a line of a listing a comment.
 *
 * Read rather than guessed. A line opening with one of these is a comment in
 * every language this repository's sheets are written in, so painting it as one
 * is reading the line; anything further - an identifier, a keyword - would be
 * highlighting, which is a renderer's job and not a scraper's.
 */
export const COMMENT_OPENERS = ["//", "/*", "*", "#", "<!--", "--", ";"];

/**
 * The finding a page with no narrower region gets.
 *
 * Worth saying every time rather than only when it goes wrong, because what it
 * costs is invisible on the result: a navigation link and a footer address read
 * as prose and land on the sheet looking like material the page was about.
 */
export const WHOLE_BODY =
  "the page carries no <main> and no <article>, so it was read from <body>: its navigation, " +
  "sidebars and footer are read as material along with the rest. Marking the material with " +
  "one of those two elements is what narrows it.";

/** Stands in for a space inside a `<pre>`, while its entities are decoded. */
const SPACE_HELD = "\u0002";

/** Stands in for a tab inside a `<pre>`, for the same length of time. */
const TAB_HELD = "\u0003";

/**
 * One thing a page said.
 *
 * @typedef {object} ReadPart
 * @property {'heading' | 'prose' | 'item' | 'code' | 'pair'} kind
 * @property {string} text The whole of it, as one line, for every kind but `pair`.
 * @property {string} [term] A `pair`'s left side.
 * @property {string} [value] A `pair`'s right side, `""` where it had none.
 * @property {number} [level] A `heading`'s level, 1 to 6.
 * @property {string} [tag] The element it was read from.
 */

/**
 * Whether a position falls inside one of the ranges a scan must not read.
 *
 * @param {number} at
 * @param {Array<[number, number]>} ranges
 * @returns {boolean}
 */
function opaque(at, ranges) {
  for (const [start, end] of ranges) {
    if (at >= start && at < end) return true;
    if (start > at) break;
  }
  return false;
}

/**
 * The next start tag of one of `tags`, from `from`, outside the opaque ranges.
 *
 * Matched with a regular expression over the whole region rather than tag by
 * tag, so "whichever comes first" is read off the document's own order and not
 * off the order {@link READ_ELEMENTS} happens to be written in.
 *
 * @param {string} html
 * @param {string[]} tags
 * @param {number} from
 * @param {Array<[number, number]>} ranges
 * @returns {{ at: number, tag: string, after: number } | null}
 */
function nextStart(html, tags, from, ranges) {
  const pattern = new RegExp(`<(${tags.join("|")})(\\s[^>]*)?>`, "gi");
  pattern.lastIndex = from;
  for (let found = pattern.exec(html); found !== null; found = pattern.exec(html)) {
    if (opaque(found.index, ranges)) continue;
    return { at: found.index, tag: found[1].toLowerCase(), after: found.index + found[0].length };
  }
  return null;
}

/**
 * Where an element that started at `after` ends.
 *
 * A depth count over start and end tags of the same name, skipping the opaque
 * ranges, so a `</p>` written in a script string is not a close. `null` where
 * the element never closes, which the caller reports as a finding and then
 * reads to the end of the region.
 *
 * @param {string} html
 * @param {string} tag
 * @param {number} after The index just past the start tag.
 * @param {Array<[number, number]>} ranges
 * @returns {{ innerEnd: number, end: number } | null}
 */
function closeOf(html, tag, after, ranges) {
  const pattern = new RegExp(`<(/?)${tag}(\\s[^>]*)?>`, "gi");
  pattern.lastIndex = after;
  let depth = 1;
  for (let found = pattern.exec(html); found !== null; found = pattern.exec(html)) {
    if (opaque(found.index, ranges)) continue;
    depth += found[1] === "/" ? -1 : 1;
    if (depth === 0) return { innerEnd: found.index, end: found.index + found[0].length };
  }
  return null;
}

/**
 * Where a page's readable region sits in its markup.
 *
 * **The offsets rather than the markup**, which is what makes this the half
 * {@link readableRegion} is built on rather than a second answer to it. The
 * reading side wants the string; the writing side - `pages.mjs`, placing a
 * cheatsheet section into a page that marked no place for one - wants the span,
 * so that it can splice at the end of it. One scan rather than two is what keeps
 * "where the material is" and "where a section goes" the same question asked in
 * two directions, instead of two readings that agree until one is edited.
 *
 * `closed` is `false` for a region whose element never closes, where `inner`
 * reaches the end of the markup because the depth count has nowhere else to
 * stop. A caller writing into such a span is writing at the end of the file,
 * which is why the state is on the record rather than inferred from the offset.
 *
 * The `<body>` finding is **not** here, on purpose: it says a page's navigation
 * and footer were read as material, which is true of a reading and says nothing
 * about a write. {@link readableRegion} adds it.
 *
 * @param {string} html
 * @returns {{ from: string, inner: [number, number], closed: boolean, findings: string[] }}
 */
export function regionSpan(html) {
  const ranges = opaqueRanges(html);
  /** @type {string[]} */
  const findings = [];
  for (const tag of REGION_ELEMENTS) {
    const start = nextStart(html, [tag], 0, ranges);
    if (start === null) continue;
    const close = closeOf(html, tag, start.after, ranges);
    if (close === null) {
      findings.push(
        `a <${tag}> never closes, so the page was read from it to the end of the markup. ` +
          `The content after the missing close is carried, and anything the page said outside the element is not.`
      );
      return { from: tag, inner: [start.after, html.length], closed: false, findings };
    }
    return { from: tag, inner: [start.after, close.innerEnd], closed: true, findings };
  }
  findings.push(
    `the markup carries none of <${REGION_ELEMENTS.join(">, <")}>, so the whole string was read. ` +
      `A fragment rather than a page is the ordinary reason, and it is read as one.`
  );
  return { from: "markup", inner: [0, html.length], closed: true, findings };
}

/**
 * The markup a region holds, and which element it was taken from.
 *
 * @param {string} html
 * @returns {{ region: string, from: string, findings: string[] }}
 */
export function readableRegion(html) {
  const span = regionSpan(html);
  const findings = [...span.findings];
  if (span.from === "body" && span.closed) findings.push(WHOLE_BODY);
  return { region: html.slice(span.inner[0], span.inner[1]), from: span.from, findings };
}

/**
 * One line of text out of a run of markup, or `""` where it held none.
 *
 * @param {string} markup
 * @returns {string}
 */
function oneLine(markup) {
  return textLines(markup)
    .map((line) => line.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The cells of one table row, as text.
 *
 * @param {string} markup
 * @param {Array<[number, number]>} ranges
 * @returns {string[]}
 */
function cellsOf(markup, ranges) {
  /** @type {string[]} */
  const cells = [];
  let at = 0;
  for (;;) {
    const start = nextStart(markup, ["th", "td"], at, ranges);
    if (start === null) break;
    const close = closeOf(markup, start.tag, start.after, ranges);
    const innerEnd = close === null ? markup.length : close.innerEnd;
    cells.push(oneLine(markup.slice(start.after, innerEnd)));
    at = close === null ? markup.length : close.end;
  }
  return cells;
}

/**
 * The parts a `<dl>` holds: each `<dt>` with the `<dd>` that follows it.
 *
 * A `<dt>` with no `<dd>` is still a pair, with an empty value. The alternative
 * - dropping it - loses a term the page named, and a term with no description
 * is a legitimate entry of the document model for exactly that reason.
 *
 * @param {string} inner
 * @returns {ReadPart[]}
 */
function pairsOfList(inner) {
  const ranges = opaqueRanges(inner);
  /** @type {ReadPart[]} */
  const parts = [];
  let at = 0;
  for (;;) {
    const start = nextStart(inner, ["dt", "dd"], at, ranges);
    if (start === null) break;
    const close = closeOf(inner, start.tag, start.after, ranges);
    const innerEnd = close === null ? inner.length : close.innerEnd;
    const text = oneLine(inner.slice(start.after, innerEnd));
    at = close === null ? inner.length : close.end;
    if (text === "") continue;
    const last = parts[parts.length - 1];
    if (start.tag === "dd" && last !== undefined && last.value === "") {
      last.value = text;
      last.text = `${last.term}: ${text}`;
      continue;
    }
    if (start.tag === "dd") {
      parts.push({ kind: "pair", term: text, value: "", text, tag: "dd" });
      continue;
    }
    parts.push({ kind: "pair", term: text, value: "", text, tag: "dt" });
  }
  return parts;
}

/**
 * The parts a `<table>` holds: its caption as a heading, each row as a pair.
 *
 * The first cell is the term and the rest are the value, joined with a dash,
 * because that is what a reference table is: a thing in the left column and
 * what it does in the others. A one-cell row is a pair with an empty value, for
 * the reason a lone `<dt>` is.
 *
 * A header row - the one whose cells are all `<th>` - is dropped rather than
 * read as a pair. It names the columns, so carrying it would put "Option -
 * Default, What it decides" on the sheet as though it were one of the options.
 *
 * @param {string} inner
 * @returns {ReadPart[]}
 */
function partsOfTable(inner) {
  const ranges = opaqueRanges(inner);
  /** @type {ReadPart[]} */
  const parts = [];
  const caption = nextStart(inner, ["caption"], 0, ranges);
  if (caption !== null) {
    const close = closeOf(inner, "caption", caption.after, ranges);
    const text = oneLine(inner.slice(caption.after, close === null ? inner.length : close.innerEnd));
    if (text !== "") parts.push({ kind: "heading", text, level: 3, tag: "caption" });
  }
  let at = 0;
  for (;;) {
    const start = nextStart(inner, ["tr"], at, ranges);
    if (start === null) break;
    const close = closeOf(inner, "tr", start.after, ranges);
    const innerEnd = close === null ? inner.length : close.innerEnd;
    const row = inner.slice(start.after, innerEnd);
    at = close === null ? inner.length : close.end;
    const headerRow = nextStart(row, ["td"], 0, opaqueRanges(row)) === null;
    if (headerRow) continue;
    const cells = cellsOf(row, opaqueRanges(row)).filter((cell) => cell !== "");
    if (cells.length === 0) continue;
    const [term, ...rest] = cells;
    const value = rest.join(" - ");
    parts.push({ kind: "pair", term, value, text: value === "" ? term : `${term}: ${value}`, tag: "tr" });
  }
  return parts;
}

/**
 * The parts a `<ul>` or `<ol>` holds: one item per `<li>`.
 *
 * @param {string} inner
 * @returns {ReadPart[]}
 */
function itemsOfList(inner) {
  const ranges = opaqueRanges(inner);
  /** @type {ReadPart[]} */
  const parts = [];
  let at = 0;
  for (;;) {
    const start = nextStart(inner, ["li"], at, ranges);
    if (start === null) break;
    const close = closeOf(inner, "li", start.after, ranges);
    const innerEnd = close === null ? inner.length : close.innerEnd;
    const text = oneLine(inner.slice(start.after, innerEnd));
    at = close === null ? inner.length : close.end;
    if (text !== "") parts.push({ kind: "item", text, tag: "li" });
  }
  return parts;
}

/**
 * Which colour role a line of a listing is painted in.
 *
 * @param {string} text
 * @returns {'plain' | 'comment'}
 */
export function codeRoleOf(text) {
  const opener = text.trimStart();
  return COMMENT_OPENERS.some((mark) => opener.startsWith(mark)) ? "comment" : "plain";
}

/**
 * The lines a `<pre>` holds, with its own line breaks kept.
 *
 * The one element whose whitespace is content, so it is not run through
 * {@link textLines}: that collapses runs of whitespace, which is right for
 * prose and destroys a listing. Tags inside it are dropped - a highlighted
 * block is spans around the same text - and the entities are decoded by reading
 * each line through {@link textLines} on its own.
 *
 * @param {string} inner
 * @returns {ReadPart[]}
 */
function linesOfPre(inner) {
  const text = inner.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "");
  const lines = text.split("\n").map((line) => {
    // The two whitespace characters an indent is written with, stood in for by
    // two characters that are not whitespace, so {@link textLines} decodes the
    // entities without collapsing the indent on the way through. A non-breaking
    // space is the obvious stand-in and is the wrong one: `\s` matches it, so
    // the collapse and the trim eat it exactly as they eat a space.
    const held = line.replace(/ /g, SPACE_HELD).replace(/\t/g, TAB_HELD);
    const decoded = textLines(held);
    const back = decoded.length === 0 ? "" : decoded[0].text;
    return back.split(SPACE_HELD).join(" ").split(TAB_HELD).join("\t").replace(/\s+$/, "");
  });
  while (lines.length > 0 && lines[0].trim() === "") lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();
  return lines.map((line) => ({ kind: "code", text: line, tag: "pre" }));
}

/**
 * Everything a page said, in the order it said it.
 *
 * `title` is the `<title>`, read by the site tool's own reader so a page's name
 * means the same thing to both. `parts` is the region's content, element by
 * element. Nothing here is a document: no part is a section, no heading is a
 * title, and the reduction in `reduce.mjs` is what makes those decisions.
 *
 * @param {string} html
 * @returns {{ title: string, region: string, parts: ReadPart[], findings: string[] }}
 */
export function readMarkup(html) {
  // `titleOf` answers `null` for a page with no `<title>`, and a `Source` carries
  // `""` where it says nothing - a fragment handed over as `{ html }` has no
  // `<head>` to put a name in and is the commonest source there is. Held to the
  // string here rather than guarded for in the reduction, because the title a
  // reduction reads is this function's own documented return.
  const title = titleOf(html) ?? "";
  const { region, from, findings } = readableRegion(html);
  const ranges = opaqueRanges(region);
  /** @type {ReadPart[]} */
  const parts = [];
  let at = 0;
  for (;;) {
    const start = nextStart(region, READ_ELEMENTS, at, ranges);
    if (start === null) break;
    const close = closeOf(region, start.tag, start.after, ranges);
    if (close === null) {
      findings.push(
        `a <${start.tag}> never closes, so it was read to the end of the ${from}. ` +
          `Anything the page said after it is carried inside it.`
      );
    }
    const innerEnd = close === null ? region.length : close.innerEnd;
    const inner = region.slice(start.after, innerEnd);
    at = close === null ? region.length : close.end;
    if (HEADING_TAGS.includes(start.tag)) {
      const text = oneLine(inner);
      if (text !== "") {
        parts.push({ kind: "heading", text, level: Number(start.tag.slice(1)), tag: start.tag });
      }
      continue;
    }
    if (start.tag === "pre") {
      parts.push(...linesOfPre(inner));
      continue;
    }
    if (start.tag === "dl") {
      parts.push(...pairsOfList(inner));
      continue;
    }
    if (start.tag === "table") {
      parts.push(...partsOfTable(inner));
      continue;
    }
    if (start.tag === "ul" || start.tag === "ol") {
      parts.push(...itemsOfList(inner));
      continue;
    }
    const text = oneLine(inner);
    if (text !== "") parts.push({ kind: "prose", text, tag: start.tag });
  }
  return { title, region, parts, findings };
}
