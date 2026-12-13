// A source, read: a URL fetched, or raw data taken as it stands, and either way
// the same shape coming out.
//
// ## One source type, three kinds
//
// Text, HTML and JSON are **kinds of one type** here rather than three types.
// What a caller hands over says which kind it is; what comes back is always a
// {@link Source}, carrying the same fields in the same places, with `kind`
// naming which it was. The reduction in `reduce.mjs` therefore has one input
// shape to read, and a fourth kind - Markdown, a feed, a transcript - is a
// reader added here rather than a second path through everything after.
//
// That is the item's own wording, and it is worth saying why it is the right
// shape rather than the convenient one. The three kinds differ in how their
// content is *found*: markup has elements, JSON has keys, text has blank lines.
// They do not differ at all in what is found - headings, prose, items, listings
// and term-and-description pairs are what a reference page is made of whichever
// of the three it arrived as. So the difference belongs in a reader and the
// sameness belongs in the type, and putting it the other way round would make
// `reduce.mjs` the place where three shapes met.
//
// ## The fetch, and why it is a parameter
//
// `options.fetch` defaults to the global `fetch` and is a parameter because the
// suite may not reach the network. That is not a preference: this repository
// tests its site tooling against a committed fixture folder, and the roadmap
// item for the helper's own tests says the same in its own words. A stub that
// answers from `fixtures/site/` is what the cases pass, so every case reads real
// recorded markup and no case depends on a host being up.
//
// Two things the fetch deliberately does not do:
//
// - **It does not retry.** A failed fetch is reported with the status and the
//   URL, because the caller is the one who knows whether asking again is
//   sensible.
// - **It does not follow a link out of the page.** One source is one document.
//   A page whose material is spread over its children is a site, and
//   `tools/cheatsheet-site.mjs` is what reads a site.
//
// ## The cache, and the two things that had to be settled before it existed
//
// It **does** cache, since 2026.12.13. The item it closes was deferred on the
// day the readers landed, and what deferred it was two questions rather than
// the code. Both are answered in the obvious place -
// {@link SOURCE_CACHE_LIFETIME} and {@link sourceCache} - and they are worth
// stating here as well, because a cache is the kind of thing a reader has to be
// able to rule out when a generation surprises them.
//
// - **Where it lives: in memory, and nowhere else.** `helper.mjs` promises that
//   nothing is written anywhere - no file, no folder - and a cache on disk
//   would be the first thing to break that promise, with a cache directory to
//   choose, a lock to think about and somebody else's bytes to clean up. A
//   `Map` held by this module costs none of that, and a caller who wants one
//   that outlives the process has `cache` to pass their own store to.
// - **How long an entry lives: five minutes, stated rather than forever.** A
//   cache with no lifetime is the reason this was not written sooner: a
//   reference page that changed between two generations would be generated from
//   the old one indefinitely, with nothing in the result saying why. Five
//   minutes spans the case the item is actually about - several generations from
//   one source, seconds apart, for a document and then a picture - and expires
//   well inside the gap between two scheduled runs.
//
// Two things follow from that and are the whole of what a caller has to know.
// **A cached read says so**, on `cached` and in a finding, so a surprising
// document can always be traced to a page read four minutes ago rather than
// now. And **nothing is shared**: an entry is cloned on the way out, so a
// caller holding a source cannot edit the copy the next generation will read.
//
// ## What a reader may and may not do
//
// A reader reports what the source says. It may decide that a line opening with
// `- ` is an item and that a `<dt>` is a term, because those are readings of a
// written convention. It may not supply a title a source does not carry, invent
// a description for a term that has none, or drop content it cannot place -
// anything it cannot place is prose, and anything it had to give way on is a
// finding.

import { readMarkup } from "./html.mjs";

/** The kinds of source this reads. One type, three ways of finding its content. */
export const SOURCE_KINDS = ["text", "html", "json"];

/** The URL schemes a source may be fetched from. */
export const FETCH_SCHEMES = ["http:", "https:"];

/** The media types each kind is reported under when the source declared none. */
export const KIND_MEDIA_TYPES = Object.freeze({
  text: "text/plain",
  html: "text/html",
  json: "application/json",
});

/** How deep a JSON source is read before what is left is reported as flattened. */
export const JSON_DEPTH = 3;

/** The fields a JSON source may carry its own title in, in the order they are tried. */
export const JSON_TITLE_FIELDS = ["title", "name", "heading", "subject"];

/**
 * How long a fetched source stays in the cache, in milliseconds.
 *
 * **Five minutes, and the figure is stated rather than measured**, which is the
 * honest way round for this one: there is nothing in the catalog or the design
 * language to measure a cache against, so what the number has to be is
 * defensible rather than derived.
 *
 * It spans the case the item is about - a caller generating a document and then
 * a picture from one source, or a batch walking a reference section, seconds
 * apart - and it expires long before the next scheduled run, so no two runs
 * ever share a reading of a page. A source read from the cache says so in its
 * findings either way, so a caller who needs the page as it is **now** has
 * `cache: false` and can see when they needed it.
 */
export const SOURCE_CACHE_LIFETIME = 5 * 60 * 1000;

/**
 * The most URLs the helper's own cache holds before the oldest is dropped.
 *
 * Anchored on the largest thing a batch is likely to read: this repository's
 * own documentation site is 14 pages and the committed fixture site is 6, so 32
 * covers either twice over, and a cache that covers the batch is the whole of
 * what the item asks for. The cap exists because the entries are whole pages -
 * a long reference page is tens of kilobytes - and a cache with no cap in a
 * long-lived process is a leak with a stated lifetime.
 *
 * Dropped oldest first, which a `Map` gives for nothing: it iterates in
 * insertion order, and an entry is re-inserted when it is read again.
 */
export const SOURCE_CACHE_MOST = 32;

/**
 * The helper's own cache, made once.
 *
 * **In memory and nowhere else**, which is the first of the two questions this
 * item was deferred on. `helper.mjs` promises that a call writes no file and no
 * folder, and that promise is worth more than the cache: a cache on disk brings
 * a directory to choose, bytes to clean up and a second process to race with,
 * for a saving a caller can have by holding the store themselves.
 *
 * A caller wanting one that outlives this module, or one they can inspect,
 * passes their own as `cache`. Anything with `get`, `set`, `has` and `delete`
 * will do - a `Map` is the obvious one - and its lifetime is then theirs rather
 * than {@link SOURCE_CACHE_LIFETIME}, since nothing here can expire a store it
 * does not own. The entries are still stamped, so a store handed back to the
 * helper is still read against the lifetime.
 *
 * @type {Map<string, { at: number, source: Source }>}
 */
const CACHE = new Map();

/**
 * The helper's own cache, for a caller who wants to look at it or clear it.
 *
 * @returns {Map<string, { at: number, source: Source }>}
 */
export function sourceCache() {
  return CACHE;
}

/**
 * Empties the helper's own cache.
 *
 * Published because a suite needs it: a case asserting that a URL was fetched
 * is asserting something about a call, and a cache is state between calls. It
 * is the one thing a caller can do to the cache that is not passing their own.
 *
 * @returns {number} How many entries were dropped.
 */
export function clearSourceCache() {
  const held = CACHE.size;
  CACHE.clear();
  return held;
}

/**
 * The store a call reads and writes, or `null` where it is not to cache.
 *
 * @param {any} cache What the caller passed as `options.cache`.
 * @returns {Map<string, { at: number, source: Source }> | null}
 */
function storeFor(cache) {
  if (cache === false || cache === null) return null;
  if (cache === undefined || cache === true) return CACHE;
  for (const name of ["get", "set", "has", "delete"]) {
    if (typeof cache[name] === "function") continue;
    throw new Error(
      `cheatsheet-helper: \`options.cache\` is neither a store nor a yes or no. Pass a Map, or anything ` +
        `with get, set, has and delete; pass false for no cache; pass nothing for the helper's own.`
    );
  }
  return cache;
}

/**
 * A source handed back out of a store, or `null` where there is none to hand.
 *
 * Cloned on the way out, so nothing a caller is handed shares an array with the
 * copy the next generation will read - the same reason `themeOver` clones the
 * recorded theme. An entry past its lifetime is deleted rather than left: a
 * cache that keeps what it will not use is a cache whose size says nothing
 * about what it holds.
 *
 * @param {Map<string, { at: number, source: Source }>} store
 * @param {string} url
 * @param {number} now
 * @returns {Source | null}
 */
function cachedSource(store, url, now) {
  const held = store.get(url);
  if (held === undefined) return null;
  const age = now - held.at;
  if (age > SOURCE_CACHE_LIFETIME) {
    store.delete(url);
    return null;
  }
  const source = structuredClone(held.source);
  source.cached = true;
  source.findings = [
    ...source.findings,
    `${url} was read from the cache rather than fetched: it was read ${(age / 1000).toFixed(1)} s ago, ` +
      `inside the ${(SOURCE_CACHE_LIFETIME / 1000).toFixed(0)} s an entry lives. Pass \`cache: false\` for ` +
      `the page as it is now.`,
  ];
  return source;
}

/**
 * Puts a fetched source in a store, dropping the oldest while it is over the cap.
 *
 * Re-inserted rather than updated, so a URL read again is the newest entry and
 * not the oldest one with a new stamp.
 *
 * A caller's own store is capped too where it can be - the cap is about how much
 * markup is held in memory, which is the same amount whoever holds it - but a
 * store that reports no `size` and no `keys` is left to its owner to bound.
 * Guessing at how to drop the oldest entry of something that does not say how
 * many it has would be this module managing somebody else's collection.
 *
 * @param {Map<string, { at: number, source: Source }>} store
 * @param {string} url
 * @param {Source} source
 * @param {number} now
 */
function cacheSource(store, url, source, now) {
  store.delete(url);
  store.set(url, { at: now, source: structuredClone(source) });
  if (typeof store.size !== "number" || typeof store.keys !== "function") return;
  while (store.size > SOURCE_CACHE_MOST) {
    const oldest = store.keys().next();
    if (oldest.done) break;
    store.delete(oldest.value);
  }
}

/**
 * A source, read.
 *
 * @typedef {object} Source
 * @property {'text' | 'html' | 'json'} kind
 * @property {string} mediaType What the source declared, or what its kind is reported under.
 * @property {string | null} url Where it was fetched from, or `null` for raw data.
 * @property {string} title What the source calls itself; `""` where it says nothing.
 * @property {number} titleAt The part the title was taken from, or `-1` where it was not taken from one.
 * @property {number} bytes The source's own length in UTF-8 bytes.
 * @property {import('./html.mjs').ReadPart[]} parts Its content, in the order it said it.
 * @property {boolean} cached Whether it came out of the cache rather than off the network.
 * @property {string[]} findings Anything a reader gave way on.
 */

/**
 * Whether a string is a URL this would fetch.
 *
 * `new URL` rather than a pattern, and the scheme checked afterwards, so
 * `mailto:` and `file:` are recognised as URLs and refused as sources rather
 * than read as raw text that happens to have a colon in it.
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isFetchable(value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return false;
  }
  return FETCH_SCHEMES.includes(parsed.protocol);
}

/**
 * A string's length in UTF-8 bytes.
 *
 * `TextEncoder` rather than `Buffer`, so nothing in this file reaches for a
 * Node global. The fetch does, through the platform's own `fetch`, and that is
 * a parameter; this is arithmetic and has no reason to.
 *
 * @param {string} text
 * @returns {number}
 */
function byteLength(text) {
  return new TextEncoder().encode(text).length;
}

/**
 * The scheme of a string that parses as a URL, or `null` where it does not.
 *
 * Only ever asked about a string that is not fetchable, so its one job is
 * telling a URL of the wrong scheme from a run of raw data.
 *
 * @param {string} value
 * @returns {string | null}
 */
function schemeOf(value) {
  try {
    return new URL(value).protocol;
  } catch {
    return null;
  }
}

/**
 * Which kind a run of data is, where nothing declared it.
 *
 * JSON first, because it is the only one of the three that can be decided
 * rather than guessed: either it parses or it does not. HTML second, on a start
 * tag and a close or a doctype, which is as much as a sniff can honestly ask
 * for. Text last, because text is what anything is when it is not one of the
 * other two - a sniff that reported "unknown" would leave a caller holding a
 * string nothing would read.
 *
 * @param {string} data
 * @returns {'text' | 'html' | 'json'}
 */
export function sniffKind(data) {
  const trimmed = data.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch {
      // Not JSON after all, so it is markup or text like anything else. The
      // throw is the sniff: a string opening with a brace is JSON when it
      // parses and is a code listing when it does not.
    }
  }
  if (/<!doctype\s+html/i.test(trimmed)) return "html";
  if (/<([a-z][a-z0-9]*)\b[^>]*>[\s\S]*<\/\1\s*>/i.test(trimmed)) return "html";
  return "text";
}

/**
 * Which kind a media type names, or `null` where it names none of the three.
 *
 * @param {string} mediaType
 * @returns {'text' | 'html' | 'json' | null}
 */
export function kindOfMediaType(mediaType) {
  const type = String(mediaType).split(";")[0].trim().toLowerCase();
  if (type === "text/html" || type === "application/xhtml+xml") return "html";
  if (type === "application/json" || type.endsWith("+json")) return "json";
  if (type.startsWith("text/")) return "text";
  return null;
}

/**
 * The lines of a text block, read as one of the shapes a written page has.
 *
 * Markdown's own conventions, because they are the ones a plain text reference
 * is written in whether or not anybody called it Markdown: `#` for a heading,
 * `- ` for an item, an indent or a fence for a listing, `term: description` for
 * a definition. Nothing here renders Markdown - `napkin-sketch`'s Markdown Flow
 * does that, and this is reading rather than drawing.
 *
 * A heading ends its own line, and the lines under it are the block that
 * follows rather than part of it: `# Options` with its first term on the very
 * next line is the convention above rather than a paragraph opening with a
 * hash, and reading the two as one sentence cost the source its title - which
 * is the one field the model requires, so it cost it the document as well. So a
 * leading heading is taken off and what is left is read as a block of its own.
 *
 * @param {string[]} lines One block's lines, with no blank line among them.
 * @returns {import('./html.mjs').ReadPart[]}
 */
function partsOfBlock(lines) {
  const heading = lines[0].match(/^(#{1,6})\s+(.*\S)\s*$/);
  if (heading !== null) {
    const read = { kind: "heading", text: heading[2], level: heading[1].length, tag: "atx" };
    return lines.length === 1 ? [read] : [read, ...partsOfBlock(lines.slice(1))];
  }
  if (lines.length >= 2 && /^(=+|-{2,})\s*$/.test(lines[1]) && lines[0].trim() !== "") {
    const read = {
      kind: "heading",
      text: lines[0].trim(),
      level: lines[1].trimStart().startsWith("=") ? 1 : 2,
      tag: "setext",
    };
    return lines.length === 2 ? [read] : [read, ...partsOfBlock(lines.slice(2))];
  }
  if (lines.every((line) => /^(?: {4,}|\t)/.test(line))) {
    const indent = lines[0].startsWith("\t") ? 1 : 4;
    return lines.map((line) => ({ kind: "code", text: line.slice(indent).replace(/\s+$/, ""), tag: "indent" }));
  }
  if (lines.every((line) => /^\s*(?:[-*+]|\d+[.)])\s+\S/.test(line))) {
    return lines.map((line) => ({
      kind: "item",
      text: line.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim(),
      tag: "bullet",
    }));
  }
  const pairs = lines.map((line) => line.match(/^\s*([^:]{1,60}?)\s*:\s+(\S.*)$/));
  if (pairs.every((pair) => pair !== null)) {
    return pairs.map((pair) => ({
      kind: "pair",
      term: pair[1].trim(),
      value: pair[2].trim(),
      text: `${pair[1].trim()}: ${pair[2].trim()}`,
      tag: "definition",
    }));
  }
  return [{ kind: "prose", text: lines.join(" ").replace(/\s+/g, " ").trim(), tag: "paragraph" }];
}

/**
 * Everything a plain text source said.
 *
 * Blocks are separated by a blank line, which is the one structural mark text
 * reliably carries. A fenced block is taken whole first, because a fence may
 * hold a blank line and splitting on blank lines would cut a listing in half.
 *
 * The title is the first heading the text carries, and `titleAt` is where that
 * heading is in `parts` - a plain text source has nowhere else to put its name,
 * so unlike a page's `<title>` or a JSON `title` field the title and a part are
 * the same sentence. The reduction drops that part so the sheet is not headed
 * twice.
 *
 * @param {string} data
 * @returns {{ title: string, titleAt: number, parts: import('./html.mjs').ReadPart[], findings: string[] }}
 */
export function readText(data) {
  const lines = data.replace(/\r\n?/g, "\n").split("\n");
  /** @type {import('./html.mjs').ReadPart[]} */
  const parts = [];
  /** @type {string[]} */
  const findings = [];
  /** @type {string[]} */
  let block = [];
  const flush = () => {
    if (block.length > 0) parts.push(...partsOfBlock(block));
    block = [];
  };
  for (let at = 0; at < lines.length; at += 1) {
    const line = lines[at];
    const fence = line.match(/^\s*(```+|~~~+)/);
    if (fence !== null) {
      flush();
      const mark = fence[1][0].repeat(3);
      let to = at + 1;
      while (to < lines.length && !lines[to].trimStart().startsWith(mark)) to += 1;
      for (const held of lines.slice(at + 1, to)) {
        parts.push({ kind: "code", text: held.replace(/\s+$/, ""), tag: "fence" });
      }
      if (to >= lines.length) {
        findings.push(
          "a fenced block never closes, so it was read to the end of the text. Everything after the fence " +
            "is carried as a listing."
        );
      }
      at = to;
      continue;
    }
    if (line.trim() === "") {
      flush();
      continue;
    }
    block.push(line);
  }
  flush();
  const at = parts.findIndex((part) => part.kind === "heading");
  return { title: at < 0 ? "" : parts[at].text, titleAt: at, parts, findings };
}

/**
 * One JSON value, read as the parts it holds.
 *
 * @param {any} value
 * @param {string} key The name this value was found under; `""` at the top.
 * @param {number} depth How many objects down this is.
 * @param {string[]} findings
 * @returns {import('./html.mjs').ReadPart[]}
 */
function partsOfValue(value, key, depth, findings) {
  if (value === null || value === undefined) return [];
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    const text = String(value).replace(/\s+/g, " ").trim();
    if (text === "") return [];
    if (key === "") return [{ kind: "prose", text, tag: "value" }];
    return [{ kind: "pair", term: key, value: text, text: `${key}: ${text}`, tag: "field" }];
  }
  if (Array.isArray(value)) {
    const parts = [];
    if (key !== "") parts.push({ kind: "heading", text: key, level: Math.min(depth + 1, 6), tag: "key" });
    const flat = value.every((one) => typeof one !== "object" || one === null);
    if (flat) {
      for (const one of value) {
        const text = String(one).replace(/\s+/g, " ").trim();
        if (text !== "") parts.push({ kind: "item", text, tag: "element" });
      }
      return parts;
    }
    if (depth >= JSON_DEPTH) {
      findings.push(
        `${key === "" ? "the top level array" : `\`${key}\``} holds objects ${JSON_DEPTH} levels down, ` +
          `which is as deep as a source is read. What is below it is not on the sheet.`
      );
      return parts;
    }
    for (const one of value) parts.push(...partsOfValue(one, "", depth + 1, findings));
    return parts;
  }
  const parts = [];
  if (key !== "") parts.push({ kind: "heading", text: key, level: Math.min(depth + 1, 6), tag: "key" });
  if (depth >= JSON_DEPTH) {
    findings.push(
      `\`${key}\` holds an object ${JSON_DEPTH} levels down, which is as deep as a source is read. ` +
        `What is below it is not on the sheet.`
    );
    return parts;
  }
  for (const [name, held] of Object.entries(value)) {
    parts.push(...partsOfValue(held, name, depth + 1, findings));
  }
  return parts;
}

/**
 * Everything a JSON source said.
 *
 * A key is a term and its value is the description, which is what a reference
 * written as JSON is: a configuration file, an API's field list, a lookup
 * table. A nested object becomes a heading and the fields under it, so the
 * document's sections come out of the source's own nesting rather than out of a
 * rule invented here.
 *
 * The title is read off one of {@link JSON_TITLE_FIELDS} where the source
 * carries one, and that field is then not read again as a pair - a sheet headed
 * `Options` should not also carry `title: Options` as its first row.
 *
 * @param {string | object} data A JSON text, or a value already parsed.
 * @returns {{ title: string, parts: import('./html.mjs').ReadPart[], findings: string[] }}
 */
export function readJson(data) {
  /** @type {string[]} */
  const findings = [];
  let value = data;
  if (typeof data === "string") {
    try {
      value = JSON.parse(data);
    } catch (error) {
      throw new Error(`cheatsheet-helper: the source is not JSON - ${error.message}`);
    }
  }
  let title = "";
  let read = value;
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    for (const field of JSON_TITLE_FIELDS) {
      if (typeof value[field] !== "string" || value[field].trim() === "") continue;
      title = value[field].trim();
      const { [field]: _taken, ...rest } = value;
      read = rest;
      break;
    }
  }
  return { title, parts: partsOfValue(read, "", 0, findings), findings };
}

/**
 * Which kind a caller named, and the data they named it with.
 *
 * @param {any} source
 * @returns {{ kind: 'text' | 'html' | 'json' | null, data: string | object, mediaType: string | null }}
 */
function named(source) {
  if (typeof source.html === "string") return { kind: "html", data: source.html, mediaType: null };
  if (typeof source.text === "string") return { kind: "text", data: source.text, mediaType: null };
  if (source.json !== undefined) return { kind: "json", data: source.json, mediaType: null };
  if (typeof source.data === "string") {
    return { kind: null, data: source.data, mediaType: typeof source.mediaType === "string" ? source.mediaType : null };
  }
  return { kind: null, data: "", mediaType: null };
}

/**
 * Reads one source into the one shape everything after it takes.
 *
 * Accepts, and refuses everything else by name:
 *
 * | Handed over | Read as |
 * | --- | --- |
 * | `"https://example.com/page"` | fetched, kind from the response's media type |
 * | a `URL` | the same |
 * | `{ url }` | the same |
 * | `{ html }`, `{ text }`, `{ json }` | raw data of the kind the field names |
 * | `{ data, mediaType }` | raw data, kind from the media type, sniffed where it names none |
 * | any other string | raw data, kind sniffed |
 *
 * @param {string | URL | object} source
 * @param {{ fetch?: typeof globalThis.fetch, cache?: boolean | object }} [options]
 * @returns {Promise<Source>}
 */
export async function readSource(source, options = {}) {
  if (source === null || source === undefined || source === "") {
    throw new Error(
      "cheatsheet-helper: there is no source. Pass a URL, or raw data as { html }, { text }, { json } or " +
        "{ data, mediaType }."
    );
  }
  if (source instanceof URL) return readSource({ url: source.href }, options);
  if (typeof source === "string") {
    if (isFetchable(source)) return readSource({ url: source }, options);
    const scheme = schemeOf(source);
    // A string that parses as a URL of some other scheme is refused rather than
    // read as text. `file:///notes.md` is a caller who meant a file and did not
    // know this reads no files, and reading it as a two-word text source would
    // compose a sheet titled after the path and report success.
    if (scheme !== null) {
      throw new Error(
        `cheatsheet-helper: ${JSON.stringify(scheme)} is not a scheme this fetches. A URL source is ` +
          `${FETCH_SCHEMES.join(" or ")}; a local file is read by the caller and handed over as { text }, ` +
          `{ html } or { json }, which is also what keeps the suite off the network.`
      );
    }
    return rawSource(source, null, null, null);
  }
  if (typeof source !== "object") {
    throw new Error(`cheatsheet-helper: a source is a URL, a URL string or an object, and this is a ${typeof source}.`);
  }
  if (typeof source.url === "string" || source.url instanceof URL) {
    return fetchSource(String(source.url), options);
  }
  const { kind, data, mediaType } = named(source);
  if (kind === null && data === "") {
    throw new Error(
      `cheatsheet-helper: the source names no data. It carries ${JSON.stringify(Object.keys(source))}, and a ` +
        `source carries one of url, html, text, json or data.`
    );
  }
  return rawSource(data, kind, mediaType, null);
}

/**
 * Fetches a URL and reads what came back.
 *
 * `response.url` is recorded rather than the URL asked for, so a source that
 * redirected records where the content actually came from - which is the URL a
 * later cache would be keyed by, and the one a reader of the findings needs.
 *
 * @param {string} url
 * @param {{ fetch?: typeof globalThis.fetch, cache?: boolean | object }} options
 * @returns {Promise<Source>}
 */
export async function fetchSource(url, options = {}) {
  // `undefined` is "nobody said", which takes the platform's own. Anything
  // else a caller passed is what they meant, including `null` - a caller whose
  // own lookup came back empty is saying there is no fetch, and falling back to
  // the global one there would put the suite on the network by accident. That
  // is not hypothetical: it is what `??` did here until a case asserting the
  // refusal fetched `example.com` and got a 404 back.
  const fetching = options.fetch === undefined ? globalThis.fetch : options.fetch;
  if (typeof fetching !== "function") {
    throw new Error(
      "cheatsheet-helper: there is no fetch to read a URL with. Pass `options.fetch`, or run on a Node that " +
        "has a global one."
    );
  }
  if (!isFetchable(url)) {
    throw new Error(
      `cheatsheet-helper: ${JSON.stringify(url)} is not a URL this fetches. A URL source is ` +
        `${FETCH_SCHEMES.join(" or ")}.`
    );
  }
  // **Both refusals above come first, cache or no cache.** They are statements
  // about the call rather than about the work - there is no fetch, or this is
  // not a URL a fetch would take - and a call that is refused today and
  // answered tomorrow because something else happened to read the same page is
  // a call whose behaviour depends on state nobody can see.
  const store = storeFor(options.cache);
  const now = Date.now();
  if (store !== null) {
    // Keyed by the URL **asked for** rather than the one the content came from.
    // A redirect records where the content was read from on the source, which is
    // the right field for a reader, and would be the wrong key here: a caller
    // asking for the short URL again has to be answered for the short URL, and
    // two URLs that redirect to one page are two entries holding one page
    // rather than one entry answering for a URL nobody asked about.
    const held = cachedSource(store, url, now);
    if (held !== null) return held;
  }
  const response = await fetching(url);
  if (!response.ok) {
    throw new Error(
      `cheatsheet-helper: ${url} answered ${response.status}${
        response.statusText === "" ? "" : ` ${response.statusText}`
      }. Nothing was read, and asking again is the caller's decision rather than this helper's.`
    );
  }
  const mediaType = response.headers?.get?.("content-type") ?? null;
  const data = await response.text();
  const from = typeof response.url === "string" && response.url !== "" ? response.url : url;
  const read = await rawSource(data, null, mediaType, from);
  if (from !== url) {
    read.findings.push(`${url} redirected to ${from}, which is the URL the content was read from.`);
  }
  if (store !== null) cacheSource(store, url, read, now);
  return read;
}

/**
 * Reads raw data of a declared or sniffed kind.
 *
 * @param {string | object} data
 * @param {'text' | 'html' | 'json' | null} kind
 * @param {string | null} mediaType
 * @param {string | null} url
 * @returns {Promise<Source>}
 */
async function rawSource(data, kind, mediaType, url) {
  /** @type {string[]} */
  const findings = [];
  const declared = mediaType === null ? null : kindOfMediaType(mediaType);
  const text = typeof data === "string" ? data : JSON.stringify(data);
  let reading = kind ?? declared;
  if (reading === null) {
    reading = sniffKind(text);
    if (mediaType !== null) {
      findings.push(
        `the source declared ${JSON.stringify(mediaType)}, which names none of ` +
          `${SOURCE_KINDS.join(", ")}, so it was read as ${reading} from its own content.`
      );
    }
  }
  const read =
    reading === "html" ? readMarkup(text) : reading === "json" ? readJson(data) : readText(text);
  findings.push(...read.findings);
  if (read.parts.length === 0) {
    findings.push(
      `the source carries no readable content: nothing in it read as a heading, a line of prose, an item, ` +
        `a listing or a term. A ${reading} source of ${byteLength(text)} bytes with nothing in ` +
        `it is usually a page whose material is drawn by a script.`
    );
  }
  return {
    kind: reading,
    mediaType: mediaType ?? KIND_MEDIA_TYPES[reading],
    url,
    title: read.title,
    titleAt: read.titleAt ?? -1,
    bytes: byteLength(text),
    parts: read.parts,
    // False on the way out of here by definition: this is the reading, so
    // anything it produced was read now. `cachedSource` is the one place it
    // becomes true, and it is a field rather than a finding alone so a caller
    // can branch on it without reading sentences.
    cached: false,
    findings,
  };
}
