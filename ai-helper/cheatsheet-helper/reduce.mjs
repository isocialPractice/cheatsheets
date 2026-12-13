// The reduction: an extracted source becomes a cheatsheet document, and only a
// cheatsheet document.
//
// ## Where the section's intent is kept or lost
//
// The helper's output is the API's input. That is the whole of what this folder
// promises, and this is the file that either keeps it or quietly stops keeping
// it, so the rules are stated here rather than inferred from the code below.
//
// - **Every document leaves through the model's own reader.** `read` on the
//   plugin's document model, which is `readDocument`, which is the schema. A
//   reduction that produced a field the schema does not name would fail here
//   rather than compose a sheet nothing else in the repository could read.
// - **Nothing is invented.** A term with no description gets no description, a
//   source with no title gets no document, a page whose material is an image
//   produces nothing rather than a sheet with an invented row on it. The
//   precedent is `collectFromDocument` in `api/cheatsheet/site.mjs`, which
//   hands back `null` for exactly that reason and says so in its own header.
// - **Everything given way on is a finding.** Content left off because the
//   sheet filled up, a heading flattened, a title read off a URL rather than
//   off the source: each is a sentence on the result. A reduction that silently
//   dropped half a page would be a reduction nobody could tell from one that
//   read a short page.
//
// ## How a page's shapes become a document's
//
// The document model has two kinds of section and a reduction has five kinds of
// part, so the mapping is the interesting half of this file:
//
// | Read part | Becomes | Why |
// | --- | --- | --- |
// | `heading` | a section title | What a page calls a group is what the sheet calls it |
// | `pair` | an entry: `term` and `description` | A term and what it does are the two fields an entry has |
// | `item` | an entry: `term` alone | A bullet is a name, and an entry with a term and no description is legitimate |
// | `prose` | a line, painted `plain` | A sentence is not a term, and the model has nowhere else to put one |
// | `code` | a line, painted by its own opener | A listing's lines are lines |
//
// **A section carries entries or lines, never both**, so a page section holding
// a paragraph and then a listing becomes two sheet sections: the heading goes
// on the first and the rest are untitled. That is a reading of the model rather
// than a workaround for it - the model draws entries and listings differently
// on purpose, and merging them would mean choosing one of the two drawings for
// content that is both.
//
// **Every heading starts a section, whatever its level.** A page's heading tree
// is flattened, and the flattening is reported when a page had more than one
// level. The alternative - nesting sections - is not available: the model's
// sections are an ordered list, because a sheet is read top to bottom and a
// sub-section of a sub-section is a page's shape rather than a sheet's.
//
// ## What bounds the output
//
// Two figures, both measured off this repository's own catalog rather than
// chosen:
//
// - **{@link ROWS_MOST} rows.** The 65 committed sheets run 15 to 31 rows, and
//   `compose.mjs` records that an example of 32 rows or more is already below
//   the minimum line spacing the eleven originals were measured at - so 31 is
//   the last row count that composes inside the measured record. A source with
//   more in it than that is trimmed from the end, section by section, and the
//   finding says how many sections the sheet carries out of how many the source
//   had.
// - **{@link LINE_WIDTH_MOST} characters.** The longest line any committed sheet
//   carries is 84. A paragraph is wrapped to it; a listing line is not, because
//   a listing's line breaks are its content and re-wrapping one would change
//   what the document says.

import { codeRoleOf } from "./html.mjs";
import { assertPlugin } from "./plugin.mjs";

/**
 * The most rows a reduced document may project to.
 *
 * The catalog's own top, and the last count that composes inside the spacing
 * range the design language was measured over. A document over it is not
 * refused - it is trimmed and reported, because a long page is an ordinary
 * thing to point the helper at.
 */
export const ROWS_MOST = 31;

/** The longest line any committed sheet carries, and therefore the width prose is wrapped to. */
export const LINE_WIDTH_MOST = 84;

/** The part kinds that become lines rather than entries. */
export const LINE_KINDS = ["prose", "code"];

/** The part kinds that become entries rather than lines. */
export const ENTRY_KINDS = ["pair", "item"];

/**
 * Wraps a sentence to the width a sheet's lines are written in.
 *
 * On words, and never inside one: a word broken across two rows of a reference
 * sheet reads as a typo. A single word longer than the width is therefore left
 * long, and the width fitting in `compose.mjs` is what deals with it - it steps
 * the cap height down until the widest line fits the panel, which is the right
 * answer for one long identifier and the wrong one for a whole paragraph.
 *
 * @param {string} text
 * @param {number} [width]
 * @returns {string[]}
 */
export function wrapLine(text, width = LINE_WIDTH_MOST) {
  const words = text.split(/\s+/).filter((word) => word !== "");
  if (words.length === 0) return [];
  /** @type {string[]} */
  const lines = [];
  let line = words[0];
  for (const word of words.slice(1)) {
    if (line.length + 1 + word.length <= width) {
      line = `${line} ${word}`;
      continue;
    }
    lines.push(line);
    line = word;
  }
  lines.push(line);
  return lines;
}

/**
 * Which title a document takes, and where it was read from.
 *
 * Three sources, narrowest first, which is the same order and the same reason
 * `headingOf` in `api/cheatsheet/site.mjs` reads its three: what the source
 * calls itself beats what its first heading happens to say, and both beat a
 * name read off a URL.
 *
 * `""` from all three means there is no document, and the caller says so. A
 * title is the one field the model requires, and a sheet headed with the word
 * "Untitled" is the invented row this file exists not to write.
 *
 * `at` is the part the title was taken from, where it was taken from one, and
 * the reduction drops that part before reading the sections. Without it a page
 * whose first heading is its name gets that name twice - once as the sheet's
 * title and once as its first section's - and the heading that really did head
 * the first section is demoted to content under it.
 *
 * @param {import('./source.mjs').Source} source
 * @returns {{ title: string, from: 'source' | 'heading' | 'url' | 'none', at: number }}
 */
export function titleFor(source) {
  if (source.title !== undefined && source.title.trim() !== "") {
    // `titleAt` where the source's own title *is* one of its parts, which is
    // the plain text case: a text file's name is its first heading. A page's
    // `<title>` and a JSON `title` field are not parts, and report `-1`.
    return { title: source.title.trim(), from: "source", at: source.titleAt ?? -1 };
  }
  const at = source.parts.findIndex((part) => part.kind === "heading" && part.text.trim() !== "");
  if (at >= 0) {
    return { title: source.parts[at].text.trim(), from: "heading", at };
  }
  const named = nameInUrl(source.url);
  if (named !== "") return { title: named, from: "url", at: -1 };
  return { title: "", from: "none", at: -1 };
}

/**
 * The last readable part of a URL's path, as prose.
 *
 * `reading-data` becomes `Reading Data`, which is the same reading
 * `tools/cheatsheet-site.mjs` gives a file name through `prose`. Reached only
 * when a source carried no title and no heading at all.
 *
 * @param {string | null} url
 * @returns {string}
 */
export function nameInUrl(url) {
  if (typeof url !== "string" || url === "") return "";
  let path;
  try {
    path = new URL(url).pathname;
  } catch {
    return "";
  }
  const last = path.split("/").filter((part) => part !== "").pop() ?? "";
  const stem = last.includes(".") ? last.slice(0, last.lastIndexOf(".")) : last;
  return stem
    .split(/[-_.]+/)
    .filter((word) => word !== "")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * The seed a reduced document composes under.
 *
 * The URL's own last path part where there is one, and the title otherwise -
 * the same choice `siteDocument` makes and for the same reason: a URL is what a
 * source is identified by, while a title is a sentence the source can reword
 * without meaning to redraw anything. A document reduced twice from the same
 * URL therefore composes the same bytes.
 *
 * @param {import('./source.mjs').Source} source
 * @param {string} title
 * @returns {string}
 */
export function seedFor(source, title) {
  if (typeof source.url === "string" && source.url !== "") {
    let path = "";
    try {
      path = new URL(source.url).pathname;
    } catch {
      path = "";
    }
    const last = path.split("/").filter((part) => part !== "").pop() ?? "";
    if (last !== "") return last.includes(".") ? last.slice(0, last.lastIndexOf(".")) : last;
    return source.url;
  }
  return title;
}

/**
 * The finding a heading with nothing under it gets.
 *
 * Its sub-headings go with it, because they were carried on the strength of the
 * heading above them and a reader of the findings wants both names.
 *
 * @param {string} title
 * @param {string[]} carried
 * @returns {string}
 */
function headedNothing(title, carried) {
  const also =
    carried.length === 0
      ? ""
      : `, and nor did ${carried.map((one) => JSON.stringify(one)).join(", ")} under it`;
  return `the heading ${JSON.stringify(title)} had no content under it${also}, so it is not a section of the sheet.`;
}

/**
 * One entry out of a part that becomes one.
 *
 * @param {import('./html.mjs').ReadPart} part
 * @returns {{ term: string, description?: string }}
 */
function entryOf(part) {
  const term = String(part.kind === "pair" ? part.term ?? part.text : part.text).trim();
  const description = part.kind === "pair" ? String(part.value ?? "").trim() : "";
  return description === "" ? { term } : { term, description };
}

/**
 * The sections a run of parts becomes.
 *
 * Walks the parts once, opening a section when the kind family changes and when
 * a heading arrives, which is the whole of the mapping. The heading is held
 * rather than applied immediately, because a heading with nothing after it is a
 * page's last heading and not a section of a sheet.
 *
 * ## Two headings in a row, and why the level decides which way it goes
 *
 * A model section carries one title and a page often puts two labels over one
 * run of content - an `<h2>` and then the `<caption>` of the table under it.
 * Dropping either is a real loss, and which one to drop is not guessable from
 * the text, so it is read off the level:
 *
 * - **A deeper heading is a sub-heading.** The first one titles the section and
 *   the deeper one is carried into it as content: a term with no description
 *   where the section holds entries, a `comment` line where it holds lines.
 *   Both are how the model says "a label over the rows below", and painting a
 *   heading as a comment is what `siteDocument` in `tools/cheatsheet-site.mjs`
 *   has always done.
 * - **A heading at the same level or shallower replaces the one held**, because
 *   it is a sibling: the one before it headed nothing, which the findings say.
 *
 * A heading carrying no level at all - a JSON key at the top of its object - is
 * treated as a sibling, which is what it is.
 *
 * @param {import('./html.mjs').ReadPart[]} parts
 * @returns {{ sections: Array<object>, findings: string[] }}
 */
export function sectionsOf(parts) {
  /** @type {Array<object>} */
  const sections = [];
  /** @type {string[]} */
  const findings = [];
  /** @type {{ text: string, level: number } | null} */
  let pending = null;
  /** @type {string[]} */
  let carried = [];
  /** @type {'entries' | 'lines' | null} */
  let family = null;
  const levels = new Set();

  // The title is written first and the content second, so a section reads the
  // way the model documents one rather than the way this loop happens to fill
  // it in. A document is JSON a person opens.
  const open = (kind) => {
    /** @type {object} */
    const section = {};
    if (pending !== null) {
      section.title = pending.text;
      pending = null;
    }
    if (kind === "entries") section.entries = [];
    else section.lines = [];
    for (const label of carried) {
      if (kind === "entries") section.entries.push({ term: label });
      else section.lines.push({ text: label, role: "comment" });
    }
    carried = [];
    sections.push(section);
    family = kind;
    return section;
  };

  for (const part of parts) {
    if (part.kind === "heading") {
      const level = typeof part.level === "number" ? part.level : 0;
      const text = part.text.trim();
      if (typeof part.level === "number") levels.add(part.level);
      if (pending === null) {
        pending = { text, level };
        family = null;
        continue;
      }
      if (level > pending.level) {
        carried.push(text);
        continue;
      }
      // A sibling heading with nothing between it and the one held means the
      // one held headed nothing. The later one wins, because it is the one the
      // content after it belongs to, and the finding names what was dropped.
      findings.push(headedNothing(pending.text, carried));
      carried = [];
      pending = { text, level };
      family = null;
      continue;
    }
    const wanted = LINE_KINDS.includes(part.kind) ? "lines" : "entries";
    const fresh = carried.length > 0 || family !== wanted || sections.length === 0;
    const section = fresh ? open(wanted) : sections[sections.length - 1];
    if (wanted === "entries") {
      section.entries.push(entryOf(part));
      continue;
    }
    if (part.kind === "code") {
      section.lines.push({ text: part.text, role: codeRoleOf(part.text) });
      continue;
    }
    for (const line of wrapLine(part.text)) section.lines.push({ text: line, role: "plain" });
  }
  if (pending !== null) findings.push(headedNothing(pending.text, carried));
  if (levels.size > 1) {
    findings.push(
      `the source's headings run over ${levels.size} levels (${[...levels].sort().join(", ")}), and a sheet's ` +
        `sections are one ordered list, so the tree is flattened: every heading is a section in the order it ` +
        `was read.`
    );
  }
  return { sections: sections.filter((section) => (section.entries ?? section.lines).length > 0), findings };
}

/**
 * The most room a row of a sheet ever gets, and what it is measured in.
 *
 * **The most**, because this is what decides whether a row can be drawn at all
 * rather than how it will be drawn today. The panel is at its widest at the
 * narrowest left inset the design language records, and a row is at its
 * smallest at the cap floor a line of the example may be stepped down to - so a
 * row wider than this is a row no seed can fit, and one narrower will be fitted
 * by the composition as it always is.
 *
 * Everything in it is read off the plugin: the box is the layout's own slot for
 * its rows, the inset and the floor are the design language's, and the width
 * table is the one `compose.mjs` fits the panel with. Nothing here is a second
 * figure.
 *
 * @param {Readonly<object>} plugin
 * @param {object} layout
 * @returns {{ width: number, fontSize: number, face: object, cap: number }}
 */
export function panelRoom(plugin, layout) {
  const { panelFreedom, floors } = plugin.models.layout.language;
  const panel = plugin.models.layout.boxOf(layout, plugin.models.layout.rowSlot(layout));
  return {
    width: panel.width - panelFreedom.leftInset.min * 2,
    fontSize: plugin.measure.sizeForCap(floors.codeCap, plugin.measure.codeFace),
    face: plugin.measure.codeFace,
    cap: floors.codeCap,
  };
}

/**
 * Every row of one section that is wider than the panel ever gets.
 *
 * The section is projected on its own, through the layout's own projection, so
 * what is measured is the row the composition will measure rather than the text
 * a reading of the document guesses it will build. That matters most for an
 * entry, which is not a row: it is `// term - description` and, where it has
 * one, a signature on a second row.
 *
 * @param {object} section
 * @param {Readonly<object>} plugin
 * @param {object} layout
 * @param {{ width: number, fontSize: number, face: object }} room
 * @returns {Array<{ text: string, drawn: number }>}
 */
export function rowsOver(section, plugin, layout, room) {
  if (room.width <= 0) return [];
  const rows = plugin.models.layout.rowsFor({ title: " ", sections: [section] }, layout);
  /** @type {Array<{ text: string, drawn: number }>} */
  const over = [];
  for (const row of rows) {
    const drawn = plugin.measure.run(row.text, { fontSize: room.fontSize, face: room.face });
    if (drawn > room.width) over.push({ text: row.text, drawn });
  }
  return over;
}

/**
 * Drops the content of a document that the panel can never carry.
 *
 * **A long listing line is the source's and not the caller's**, which is why
 * this is a reduction step and a finding rather than a refusal. The division
 * `helper.mjs` states is that a throw is kept for something the caller can fix;
 * a reference page whose listing carries a 400-character line is a page, and a
 * caller handed a throw for it can do nothing but stop asking. So the line comes
 * off the sheet and the finding says so, which is what the trim already does
 * for a source with more sections than the sheet holds.
 *
 * **Dropped rather than re-wrapped**, for the reason {@link wrapLine} is only
 * ever applied to prose: a listing's line breaks are its content, and breaking
 * one in half would make the document say something the source did not. An
 * entry is dropped whole, because half an entry is a term whose description
 * went missing with nothing saying it did.
 *
 * What is left is a document every row of which the composition can fit. The
 * validator refuses one that is not, which is therefore a document that came
 * from somewhere other than this file - `svgOf` is published, and a caller
 * holding their own document composes it through the same door.
 *
 * @param {object} doc
 * @param {Readonly<object>} plugin
 * @param {object} layout
 * @returns {{ document: object, findings: string[] }}
 */
export function fitToPanel(doc, plugin, layout) {
  /** @type {string[]} */
  const findings = [];
  const room = panelRoom(plugin, layout);
  if (room.width <= 0) return { document: doc, findings };
  /** @type {object[]} */
  const sections = [];
  for (const section of doc.sections) {
    const kind = section.entries === undefined ? "lines" : "entries";
    const held = section[kind];
    const kept = held.filter((one) => rowsOver({ ...section, title: undefined, [kind]: [one] }, plugin, layout, room).length === 0);
    if (kept.length === held.length) {
      sections.push(section);
      continue;
    }
    findings.push(
      `${held.length - kept.length} of the ${held.length} ${kind} of ` +
        `${section.title === undefined ? "an untitled section" : JSON.stringify(section.title)} measure wider ` +
        `than the ${Math.round(room.width)} px the code panel gives a row at the ${room.cap} px cap floor, so ` +
        `no size the sheet can be set at would fit them. They are in the source and not on the sheet: a ` +
        `listing's own line breaks are its content, so a line too long to draw is left off rather than ` +
        `broken in half.`
    );
    if (kept.length > 0) sections.push({ ...section, [kind]: kept });
  }
  // A section title can be too wide on its own, which drops nothing above and
  // would leave a sheet headed by a row running off the panel. The title comes
  // off and its content stays, because the content is what the section is.
  const titled = sections.map((section) => {
    if (section.title === undefined) return section;
    if (rowsOver({ title: section.title, [section.entries === undefined ? "lines" : "entries"]: [] }, plugin, layout, room).length === 0) {
      return section;
    }
    findings.push(
      `the section titled ${JSON.stringify(section.title)} draws a heading row wider than the ` +
        `${Math.round(room.width)} px the panel gives one, so the sheet carries its content untitled.`
    );
    const { title: _dropped, ...rest } = section;
    return rest;
  });
  return { document: { ...doc, sections: titled }, findings };
}

/**
 * Trims a document to the rows a sheet holds.
 *
 * Whole sections from the end, and the count read off the layout's own
 * projection rather than counted here, per the plugin's layout model. A section
 * is the unit because half a section is worse than none: a listing cut mid
 * statement reads as a sheet that is wrong rather than as one that is short.
 *
 * The exception is a document whose **first** section is already over the
 * budget, which no amount of dropping later sections fixes. Its content is cut
 * to the budget and the finding says how much was left, because a 200 line page
 * reduced to nothing would be a helper that refused the commonest source there
 * is.
 *
 * @param {object} doc
 * @param {Readonly<object>} plugin
 * @param {object} [layout] The layout the sheet will be composed under; the recorded one by default.
 * @returns {{ document: object, findings: string[] }}
 */
export function trimToSheet(doc, plugin, layout = plugin.models.layout.recorded) {
  /** @type {string[]} */
  const findings = [];
  const rows = (one) => plugin.models.layout.rowsFor(one, layout).length;
  if (rows(doc) <= ROWS_MOST) return { document: doc, findings };
  const had = doc.sections.length;
  let sections = [...doc.sections];
  while (sections.length > 1 && rows({ ...doc, sections }) > ROWS_MOST) sections = sections.slice(0, -1);
  if (rows({ ...doc, sections }) > ROWS_MOST) {
    const only = sections[0];
    const kind = only.entries === undefined ? "lines" : "entries";
    const held = only[kind];
    // Taken one at a time and measured each time rather than worked out from a
    // row count, because a row is not an entry: a title is a row of its own and
    // an entry carrying a signature is two. Arithmetic here would be a second
    // answer to a projection the layout already owns, and would be wrong for
    // exactly the documents it was not written against.
    let room = held.length;
    while (room > 1 && rows({ ...doc, sections: [{ ...only, [kind]: held.slice(0, room) }] }) > ROWS_MOST) {
      room -= 1;
    }
    sections = [{ ...only, [kind]: held.slice(0, room) }];
    findings.push(
      `the source's first section holds ${held.length} ${kind} and a sheet holds ${ROWS_MOST} rows, so the ` +
        `sheet carries the first ${room} of them.`
    );
  }
  if (sections.length < had) {
    findings.push(
      `the source read as ${had} sections and a sheet holds ${ROWS_MOST} rows, so the sheet carries the ` +
        `first ${sections.length}. The rest is in the source and not on the sheet.`
    );
  }
  return { document: { ...doc, sections }, findings };
}

/**
 * A source, reduced to a cheatsheet document.
 *
 * `document` is `null` where the source carried nothing a sheet could be made
 * of - no title from any of its three sources, or no section with anything in
 * it - and the findings say which. A caller is never handed a document that
 * would not validate: the one that comes back has been through the model's own
 * reader.
 *
 * @param {import('./source.mjs').Source} source
 * @param {{ plugin?: Readonly<object>, title?: string, subtitle?: string, seed?: string | number, layout?: object }} [options]
 * @returns {{ document: object | null, title: string, titleFrom: string, findings: string[] }}
 */
export function documentFrom(source, options = {}) {
  const plugin = assertPlugin(options.plugin);
  // The layout the sheet will actually be composed under, so the two steps that
  // cut a document to size cut it to the panel it is going into. Reducing
  // against the recorded layout and composing under a narrower one would hand
  // the validator a document the reduction believed it had already fitted.
  const layout = options.layout ?? plugin.models.layout.recorded;
  /** @type {string[]} */
  const findings = [];
  const named = typeof options.title === "string" && options.title.trim() !== "";
  const read = titleFor(source);
  const title = named ? options.title.trim() : read.title;
  const titleFrom = named ? "caller" : read.from;
  if (titleFrom === "url") {
    findings.push(
      `the source carries no title and no heading, so the sheet is headed ${JSON.stringify(title)}, read off ` +
        `its URL. Passing \`title\` is how a caller heads it themselves.`
    );
  }
  if (title === "") {
    findings.push(
      "the source carries no title, no heading and no URL to read a name off, so there is no document: a " +
        "sheet has to be called something, and naming it here would be this helper inventing content."
    );
    return { document: null, title: "", titleFrom, findings };
  }
  // The heading the title came from is not also a section heading, per
  // {@link titleFor}. Removed rather than skipped past, so anything the source
  // said before it - a navigation line, a lead paragraph - is still read.
  const parts = named || read.at < 0 ? source.parts : source.parts.filter((_part, at) => at !== read.at);
  const { sections, findings: structure } = sectionsOf(parts);
  findings.push(...structure);
  if (sections.length === 0) {
    findings.push(
      "the source carries no section with anything in it, so there is no document. A sheet carries a section " +
        "and a section carries something."
    );
    return { document: null, title, titleFrom, findings };
  }
  /** @type {object} */
  const doc = { title, seed: options.seed ?? seedFor(source, title), sections };
  if (typeof options.subtitle === "string" && options.subtitle.trim() !== "") {
    doc.subtitle = options.subtitle.trim();
  }
  // Fitted before trimmed, because dropping a row the panel can never carry
  // makes the document shorter and the trim is about how long it is. The other
  // order would trim to the budget and then drop below it, reporting a sheet of
  // n sections that carries fewer.
  const fitted = fitToPanel(doc, plugin, layout);
  findings.push(...fitted.findings);
  if (fitted.document.sections.length === 0) {
    findings.push(
      "every row the source read as is wider than the code panel can ever draw one, so there is no " +
        "document. A source whose material is one long line is a listing rather than a reference."
    );
    return { document: null, title, titleFrom, findings };
  }
  const trimmed = trimToSheet(fitted.document, plugin, layout);
  findings.push(...trimmed.findings);
  // The model's own reader, last, so nothing leaves this file that the API
  // would not take. It hands the document back unchanged on success, which is
  // why the return is its return rather than the object above.
  return { document: plugin.models.document.read(trimmed.document), title, titleFrom, findings };
}
