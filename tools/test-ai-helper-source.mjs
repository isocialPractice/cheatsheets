// The helper's way in: a source read, and that source reduced to a document.
//
// `tools/test-ai-helper.mjs` beside this covers the entry point, the plugin and
// the outputs. This file is about the two steps before them, and it asks four
// questions:
//
//   1. **Are the three kinds really one type?** Text, HTML and JSON have to come
//      back in the same shape with the same fields, or the reduction after them
//      is three readers wearing one name. The same reference content is written
//      three ways here and the three results are compared field by field.
//   2. **Is the fixture site read as a page rather than as a string?** The
//      committed site under `fixtures/site/` carries a definition list, a
//      captioned table, indented listings and a chart whose script holds a
//      `</div>` in a string. Each of those is a shape that reads wrongly under a
//      flat scan, which is why the fixture has them.
//   3. **Does nothing reach the network?** Every case that reads a URL passes
//      its own `fetch`, answering out of the fixture folder. A case that called
//      the global one would pass on this machine and fail in a clone, which is
//      the failure this repository already settled for its site tooling.
//   4. **Does the reduction refuse to invent?** No title, no document. No
//      readable content, no document. Nothing over the row budget, and what was
//      left off said out loud.
//   5. **Is a response read as a response?** The two header shapes a synthesised
//      stub cannot produce - a vendor media type ending `+json`, and no
//      `Content-Type` at all - decide the kind a source is read as, so
//      `fixtures/responses/` holds whole recorded responses and
//      {@link responseFetch} replays them headers and all.
//   6. **Is a page fetched twice read twice?** The cache is state between calls,
//      which is the one thing in this folder that is, so every case that touches
//      it counts the fetches rather than trusting them.
//
// Run with: node --test tools/test-ai-helper-source.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import {
  codeRoleOf,
  readMarkup,
  readableRegion,
  REGION_ELEMENTS,
} from "../ai-helper/cheatsheet-helper/html.mjs";
import {
  clearSourceCache,
  fetchSource,
  isFetchable,
  kindOfMediaType,
  readJson,
  readSource,
  readText,
  sniffKind,
  sourceCache,
  SOURCE_CACHE_LIFETIME,
  SOURCE_CACHE_MOST,
  SOURCE_KINDS,
} from "../ai-helper/cheatsheet-helper/source.mjs";
import {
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
  LINE_WIDTH_MOST,
  ROWS_MOST,
} from "../ai-helper/cheatsheet-helper/reduce.mjs";
import { pluginFor, EXCLUSIVE_TO } from "../ai-helper/cheatsheet-helper/plugin.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const site = join(root, "fixtures", "site");
const responses = join(root, "fixtures", "responses");

/** The one plugin, held once rather than asked for in every case. */
const plugin = pluginFor(EXCLUSIVE_TO);

/**
 * A fetch that replays a recorded response, headers and all.
 *
 * `fixtures/responses/` holds whole responses - a status line, its headers, a
 * blank line and a body - and this splits one at its first blank line and hands
 * back what a `fetch` hands back. The point is the headers: {@link fixtureFetch}
 * below synthesises one `content-type` from a parameter, so no case driven by it
 * reads a media type a server actually wrote, and the two shapes that decide the
 * most - a vendor type ending `+json`, and no `Content-Type` at all - are the two
 * it cannot produce.
 *
 * Counted, because the cache is the other thing this file now asserts: `calls`
 * is how many responses were actually served, which a stub that answers from
 * disk cannot be asked afterwards.
 *
 * @param {Record<string, string>} pages A URL path, against the response file to answer it with.
 * @returns {typeof globalThis.fetch & { calls: number }}
 */
function responseFetch(pages) {
  const fetching = async (url) => {
    const asked = new URL(String(url));
    const file = pages[asked.pathname];
    assert.ok(file !== undefined, `no recorded response for ${asked.pathname}`);
    const recorded = readFileSync(join(responses, file), "utf8");
    const at = recorded.indexOf("\n\n");
    assert.ok(at > 0, `${file} has no blank line between its headers and its body`);
    const [status, ...written] = recorded.slice(0, at).split("\n");
    const headers = new Map(
      written.map((line) => {
        const colon = line.indexOf(":");
        return [line.slice(0, colon).trim().toLowerCase(), line.slice(colon + 1).trim()];
      })
    );
    const code = Number(status.split(/\s+/)[1]);
    fetching.calls += 1;
    return {
      ok: code < 400,
      status: code,
      statusText: status.split(/\s+/).slice(2).join(" "),
      url: asked.href,
      headers: { get: (name) => headers.get(String(name).toLowerCase()) ?? null },
      text: async () => recorded.slice(at + 2),
    };
  };
  fetching.calls = 0;
  return fetching;
}

/**
 * A fetch that answers out of the committed fixture site.
 *
 * The whole of why the fetch is a parameter. A case reading
 * `https://handbook.example.com/docs/configuration.html` gets the bytes of
 * `fixtures/site/docs/configuration.html`, so the markup under test is real
 * recorded markup and no case depends on a host being up.
 *
 * @param {{ status?: number, type?: string, to?: string }} [how]
 * @returns {typeof globalThis.fetch}
 */
function fixtureFetch(how = {}) {
  return async (url) => {
    const asked = new URL(String(url));
    const landed = how.to === undefined ? asked.href : how.to;
    const path = new URL(landed).pathname.replace(/^\/+/, "");
    if (how.status !== undefined && how.status >= 400) {
      return {
        ok: false,
        status: how.status,
        statusText: "Not Found",
        url: landed,
        headers: { get: () => null },
        text: async () => "",
      };
    }
    const body = readFileSync(join(site, path), "utf8");
    return {
      ok: true,
      status: 200,
      statusText: "OK",
      url: landed,
      headers: { get: (name) => (name.toLowerCase() === "content-type" ? how.type ?? "text/html; charset=utf-8" : null) },
      text: async () => body,
    };
  };
}

/** The same four options, written as a page, as plain text and as JSON. */
const AS_HTML = [
  "<!DOCTYPE html>",
  "<html><head><title>Options</title></head><body><main>",
  "<h2>What a report reads</h2>",
  "<dl>",
  "<dt>folder</dt><dd>Which folder is read</dd>",
  "<dt>schema</dt><dd>Which fields a record must carry</dd>",
  "</dl>",
  "</main></body></html>",
].join("\n");

const AS_TEXT = [
  "# Options",
  "",
  "## What a report reads",
  "",
  "folder: Which folder is read",
  "schema: Which fields a record must carry",
  "",
].join("\n");

const AS_JSON = JSON.stringify({
  title: "Options",
  "What a report reads": {
    folder: "Which folder is read",
    schema: "Which fields a record must carry",
  },
});

test("the three kinds come back as one source type", async () => {
  const read = {
    html: await readSource({ html: AS_HTML }),
    text: await readSource({ text: AS_TEXT }),
    json: await readSource({ json: AS_JSON }),
  };
  for (const [kind, source] of Object.entries(read)) {
    assert.deepEqual(
      Object.keys(source).sort(),
      ["bytes", "cached", "findings", "kind", "mediaType", "parts", "title", "titleAt", "url"],
      `the ${kind} source carries different fields from the others`
    );
    assert.equal(source.kind, kind);
    assert.equal(source.title, "Options", `the ${kind} source did not read its own title`);
    assert.equal(source.url, null);
    assert.ok(source.bytes > 0);
  }
  // The same two options, found three ways. The JSON form nests them under the
  // group, so its heading comes out a level deeper than the page's `<h2>` -
  // which is the one difference three writings of one reference can honestly
  // have, and it changes nothing about the document that comes out below.
  for (const source of Object.values(read)) {
    const pairs = source.parts.filter((part) => part.kind === "pair");
    assert.deepEqual(
      pairs.map((pair) => [pair.term, pair.value]),
      [
        ["folder", "Which folder is read"],
        ["schema", "Which fields a record must carry"],
      ]
    );
    // One heading each, once the heading a text source took its own title from
    // is not counted twice. A page keeps its name in `<title>` and JSON keeps
    // it in a field, so neither of those two has a part to discount.
    const headings = source.parts.filter((part) => part.kind === "heading").length;
    assert.equal(headings - (source.titleAt >= 0 ? 1 : 0), 1, `the ${source.kind} source read ${headings} headings`);
  }
});

test("and reduce to the same document, whichever of the three it arrived as", () => {
  const documents = [AS_HTML, AS_TEXT, AS_JSON].map((data, at) => {
    const source = [
      { kind: "html", parts: readMarkup(AS_HTML).parts, title: "Options", titleAt: -1, url: null },
      { ...readText(AS_TEXT), kind: "text", url: null },
      { ...readJson(AS_JSON), kind: "text", titleAt: -1, url: null },
    ][at];
    return documentFrom(source, { seed: "options" }).document;
  });
  for (const doc of documents) {
    assert.equal(doc.title, "Options");
    assert.equal(doc.sections.length, 1);
    assert.equal(doc.sections[0].title, "What a report reads");
    assert.deepEqual(doc.sections[0].entries, [
      { term: "folder", description: "Which folder is read" },
      { term: "schema", description: "Which fields a record must carry" },
    ]);
  }
  assert.deepEqual(documents[0], documents[1], "the page and the text reduce differently");
  assert.deepEqual(documents[1], documents[2], "the text and the JSON reduce differently");
});

test("a URL is fetched through the fetch the caller passed, and nowhere else", async () => {
  const source = await fetchSource("https://handbook.example.com/docs/configuration.html", {
    fetch: fixtureFetch(),
  });
  assert.equal(source.kind, "html");
  assert.equal(source.url, "https://handbook.example.com/docs/configuration.html");
  assert.equal(source.title, "Configuration");
  assert.ok(source.parts.length > 0);
  await assert.rejects(
    () => fetchSource("https://handbook.example.com/docs/missing.html", { fetch: fixtureFetch({ status: 404 }) }),
    /answered 404/
  );
  // An explicit `null` is a caller saying there is no fetch, and is refused
  // rather than quietly answered by the platform's own - which is what keeps a
  // case like this one off the network.
  await assert.rejects(
    () => fetchSource("https://handbook.example.com/x", { fetch: null }),
    /no fetch to read a URL with/
  );
});

test("a redirect records where the content came from, not where it was asked for", async () => {
  const source = await fetchSource("https://handbook.example.com/docs/moved.html", {
    fetch: fixtureFetch({ to: "https://handbook.example.com/docs/configuration.html" }),
  });
  assert.equal(source.url, "https://handbook.example.com/docs/configuration.html");
  assert.ok(
    source.findings.some((finding) => finding.includes("redirected to")),
    "a redirect went unreported"
  );
});

test("a scheme this does not fetch is refused rather than read as text", async () => {
  await assert.rejects(() => readSource("file:///notes.md"), /not a scheme this fetches/);
  await assert.rejects(() => readSource(""), /there is no source/);
  await assert.rejects(() => readSource({ nothing: true }), /names no data/);
  await assert.rejects(() => readSource(7), /is a number/);
});

test("a kind is read off the media type, and sniffed where none names one", async () => {
  assert.equal(kindOfMediaType("text/html; charset=utf-8"), "html");
  assert.equal(kindOfMediaType("application/vnd.api+json"), "json");
  assert.equal(kindOfMediaType("text/markdown"), "text");
  assert.equal(kindOfMediaType("image/png"), null);
  assert.equal(sniffKind('{"a":1}'), "json");
  // Opens with a brace and is not JSON, so it is not JSON. The sniff is the
  // parse rather than the first character.
  assert.equal(sniffKind("{ not json, a code listing }"), "text");
  assert.equal(sniffKind("<!DOCTYPE html><html><body>x</body></html>"), "html");
  assert.equal(sniffKind("<p>one</p>"), "html");
  assert.equal(sniffKind("plain words"), "text");
  const sniffed = await readSource({ data: AS_HTML, mediaType: "image/png" });
  assert.equal(sniffed.kind, "html");
  assert.ok(
    sniffed.findings.some((finding) => finding.includes("image/png")),
    "a media type naming none of the kinds went unreported"
  );
  assert.deepEqual(SOURCE_KINDS, ["text", "html", "json"]);
});

test("the readable region is the narrowest of the three, and saying so costs nothing", () => {
  const withMain = readableRegion("<html><body><nav>skip</nav><main><p>material</p></main></body></html>");
  assert.equal(withMain.from, "main");
  assert.ok(!withMain.region.includes("skip"));
  assert.deepEqual(withMain.findings, []);
  const whole = readableRegion("<html><body><nav>menu</nav><p>material</p></body></html>");
  assert.equal(whole.from, "body");
  assert.ok(
    whole.findings.some((finding) => finding.includes("<main>")),
    "reading the whole body went unreported"
  );
  const fragment = readableRegion("<p>a fragment</p>");
  assert.equal(fragment.from, "markup");
  assert.deepEqual(REGION_ELEMENTS, ["main", "article", "body"]);
});

test("markup with no <title> says nothing rather than saying null", async () => {
  // A fragment handed over as `{ html }` has no `<head>` to carry a name in, and
  // a page may simply not have one. The site tool's own `titleOf` answers `null`
  // there, while a source carries `""` where it says nothing - so the reader
  // holds it to the string and the title falls to the first heading, which is
  // the whole of why `titleFor` reads three places in order.
  assert.equal(readMarkup("<main><h1>Exit codes</h1><p>What each one means.</p></main>").title, "");
  assert.equal(readMarkup("").title, "");
  const source = await readSource({ html: "<main><h1>Exit codes</h1><p>What each one means.</p></main>" });
  assert.equal(source.title, "");
  const reduced = documentFrom(source);
  assert.equal(reduced.titleFrom, "heading");
  assert.equal(reduced.document.title, "Exit codes");
});

test("the fixture site's shapes are read as shapes rather than as text", () => {
  const codes = readMarkup(readFileSync(join(site, "docs", "reference", "exit-codes.html"), "utf8"));
  // A definition list is terms and their descriptions. A flat scan would read
  // six lines here and lose which three were which.
  const pairs = codes.parts.filter((part) => part.kind === "pair");
  assert.deepEqual(
    pairs.map((pair) => pair.term),
    ["0", "1", "2"]
  );
  assert.ok(pairs[0].value.startsWith("Every record carried"));

  const report = readMarkup(readFileSync(join(site, "tutorial", "reading-data.html"), "utf8"));
  // The chart's script holds a `</div>` in a string, which is the fixture's own
  // reason for existing. Nothing from inside the script may be read, and the
  // heading after it has to still be there.
  assert.ok(!report.parts.some((part) => part.text.includes("deliberate")), "the chart's script was read");
  assert.ok(
    report.parts.some((part) => part.kind === "heading" && part.text === "Reading it without a browser"),
    "the page ended early at the script's closing tag"
  );
  // A captioned table is the caption and a pair per row, with the header row
  // dropped: it names the columns and is not one of the fields.
  const rows = report.parts.filter((part) => part.tag === "tr");
  assert.deepEqual(
    rows.map((row) => row.term),
    ["checked", "passed", "failures", "started"]
  );
  assert.ok(report.parts.some((part) => part.kind === "heading" && part.text === "Fields of a report"));

  const started = readMarkup(readFileSync(join(site, "tutorial", "getting-started.html"), "utf8"));
  // A listing's line breaks and its indent are content. The schema block is
  // indented two spaces in the fixture, and it has to still be.
  const listing = started.parts.filter((part) => part.kind === "code").map((part) => part.text);
  assert.ok(listing.includes('  id: "string",'), `the indent was collapsed: ${JSON.stringify(listing)}`);
  assert.ok(listing.includes("const schema = {"));
});

test("a line of a listing is painted by its own opener and nothing cleverer", () => {
  assert.equal(codeRoleOf("// remove two, insert one"), "comment");
  assert.equal(codeRoleOf("  # a shell comment"), "comment");
  assert.equal(codeRoleOf("<!-- a markup comment"), "comment");
  assert.equal(codeRoleOf("const items = [1, 2, 3];"), "plain");
  assert.equal(codeRoleOf("demo-app check ./records"), "plain");
});

test("text is read by the conventions a reference is written in", () => {
  const read = readText(
    [
      "Reading records",
      "===============",
      "",
      "A folder is read in place. Nothing is written.",
      "",
      "- check reads a folder",
      "- explain reads one record",
      "",
      "```",
      "demo-app check ./records",
      "",
      "demo-app explain ./records/0042.json",
      "```",
      "",
      "    indented is a listing too",
      "",
      "folder: the folder that is read",
      "",
    ].join("\n")
  );
  assert.equal(read.title, "Reading records");
  assert.equal(read.parts[0].kind, "heading");
  assert.equal(read.titleAt, 0);
  const kinds = read.parts.map((part) => part.kind);
  assert.deepEqual(kinds, ["heading", "prose", "item", "item", "code", "code", "code", "code", "pair"]);
  // A fence may hold a blank line, so the fence is taken whole before the text
  // is split on blank lines. Splitting first would have cut this listing in two
  // and lost the blank row between the commands.
  assert.deepEqual(
    read.parts.filter((part) => part.tag === "fence").map((part) => part.text),
    ["demo-app check ./records", "", "demo-app explain ./records/0042.json"]
  );
});

test("a heading ends its own line, whether or not a blank one follows it", () => {
  // The shape a person types notes in. A heading read as the opening words of
  // the paragraph under it costs the source its title, and a title is the one
  // field the model requires - so the whole source reduced to no document while
  // the finding said it carried no heading, which it plainly did.
  for (const text of [
    "# Options\nfolder: which folder is read\n",
    "Options\n=======\nfolder: which folder is read\n",
  ]) {
    const read = readText(text);
    assert.equal(read.title, "Options", `the heading of ${JSON.stringify(text)} went unread`);
    assert.equal(read.titleAt, 0);
    assert.deepEqual(
      read.parts.map((part) => part.kind),
      ["heading", "pair"]
    );
    assert.equal(documentFrom({ ...read, kind: "text", url: null }).document.title, "Options");
  }
  // Two headings with nothing between them are two headings, which is what
  // `sectionsOf` tells apart by level rather than by text.
  assert.deepEqual(
    readText("# Options\n## Flags\n\n- quiet\n").parts.map((part) => [part.kind, part.text]),
    [
      ["heading", "Options"],
      ["heading", "Flags"],
      ["item", "quiet"],
    ]
  );
  // And the lines under a heading are still read as the block they are, rather
  // than as prose because a heading happened to be above them.
  assert.deepEqual(
    readText("# Run it\n    demo-app check ./records\n").parts.map((part) => part.kind),
    ["heading", "code"]
  );
});

test("JSON is read as terms and their values, as deep as it is read at all", () => {
  const read = readJson({
    name: "Options",
    folder: "./records",
    strict: false,
    flags: ["--quiet", "--json"],
    one: { two: { three: { four: "too deep" } } },
  });
  assert.equal(read.title, "Options");
  // The field the title came from is not also a row: a sheet headed `Options`
  // should not carry `name: Options` as its first entry.
  assert.ok(!read.parts.some((part) => part.term === "name"));
  assert.deepEqual(
    read.parts.filter((part) => part.kind === "pair").map((part) => [part.term, part.value]),
    [
      ["folder", "./records"],
      ["strict", "false"],
    ]
  );
  assert.deepEqual(
    read.parts.filter((part) => part.kind === "item").map((part) => part.text),
    ["--quiet", "--json"]
  );
  assert.ok(
    read.findings.some((finding) => finding.includes("levels down")),
    "content below the depth limit went unreported"
  );
  assert.throws(() => readJson("{ not json"), /is not JSON/);
});

test("two headings in a row are told apart by level, not by text", () => {
  // Deeper is a sub-heading: the outer one titles the section and the inner one
  // is content in it, which is how the model says "a label over these rows".
  const nested = sectionsOf([
    { kind: "heading", text: "What a report says", level: 2 },
    { kind: "heading", text: "Fields of a report", level: 3 },
    { kind: "pair", term: "checked", value: "how many were read", text: "" },
  ]);
  assert.deepEqual(nested.sections, [
    {
      title: "What a report says",
      entries: [{ term: "Fields of a report" }, { term: "checked", description: "how many were read" }],
    },
  ]);
  // Nothing was lost, so nothing is reported lost. The flattening finding is
  // the other half of the same reading and is about the levels rather than
  // about a heading going missing.
  assert.ok(!nested.findings.some((finding) => finding.includes("had no content")));
  // A sibling replaces: the one before it headed nothing, and the finding names
  // it rather than letting it go quietly.
  const sibling = sectionsOf([
    { kind: "heading", text: "Failures over a week", level: 2 },
    { kind: "heading", text: "Reading it without a browser", level: 2 },
    { kind: "prose", text: "the report is for anything that has to decide something.", level: 0 },
  ]);
  assert.equal(sibling.sections.length, 1);
  assert.equal(sibling.sections[0].title, "Reading it without a browser");
  assert.ok(sibling.findings.some((finding) => finding.includes("Failures over a week")));
});

test("a section carries entries or lines, so a page section holding both becomes two", () => {
  const { sections } = sectionsOf([
    { kind: "heading", text: "Two flags", level: 2 },
    { kind: "prose", text: "The quiet one prints the failures and nothing else." },
    { kind: "code", text: "demo-app check ./records --quiet" },
    { kind: "pair", term: "--quiet", value: "prints the failures", text: "" },
  ]);
  assert.equal(sections.length, 2);
  assert.equal(sections[0].title, "Two flags");
  assert.equal(sections[0].lines.length, 2);
  assert.equal(sections[1].title, undefined, "the heading was repeated on the second section");
  assert.deepEqual(sections[1].entries, [{ term: "--quiet", description: "prints the failures" }]);
});

test("a title is read from the source, its heading or its URL, in that order", () => {
  assert.deepEqual(titleFor({ title: "Options", titleAt: -1, parts: [], url: null }), {
    title: "Options",
    from: "source",
    at: -1,
  });
  assert.deepEqual(
    titleFor({ title: "", parts: [{ kind: "heading", text: "The three codes" }], url: null }),
    { title: "The three codes", from: "heading", at: 0 }
  );
  assert.deepEqual(titleFor({ title: "", parts: [], url: "https://example.com/docs/reading-data.html" }), {
    title: "Reading Data",
    from: "url",
    at: -1,
  });
  assert.deepEqual(titleFor({ title: "", parts: [], url: null }), { title: "", from: "none", at: -1 });
  assert.equal(nameInUrl("https://example.com/a/b/exit_codes.html"), "Exit Codes");
  assert.equal(nameInUrl("https://example.com/"), "");
  assert.equal(nameInUrl(null), "");
});

test("a seed is the URL's own name, so the same source composes the same bytes", () => {
  assert.equal(seedFor({ url: "https://example.com/docs/exit-codes.html" }, "Anything"), "exit-codes");
  assert.equal(seedFor({ url: "https://example.com/" }, "Anything"), "https://example.com/");
  assert.equal(seedFor({ url: null }, "Anything"), "Anything");
});

test("prose is wrapped to the longest line a committed sheet carries, and a listing is not", () => {
  const long = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen";
  const wrapped = wrapLine(long);
  assert.ok(wrapped.length > 1);
  for (const line of wrapped) assert.ok(line.length <= LINE_WIDTH_MOST, `${line.length} characters`);
  // Never inside a word: a word broken across two rows of a reference sheet
  // reads as a typo, so one long identifier is left long and the composition's
  // own width fitting deals with it.
  assert.deepEqual(wrapLine("a".repeat(LINE_WIDTH_MOST + 20)), ["a".repeat(LINE_WIDTH_MOST + 20)]);
  assert.deepEqual(wrapLine("   "), []);
  const { sections } = sectionsOf([{ kind: "code", text: `x = "${"y".repeat(LINE_WIDTH_MOST)}"` }]);
  assert.equal(sections[0].lines.length, 1, "a listing line was re-wrapped");
});

test("a document over the row budget is trimmed from the end and says what it left", () => {
  const sections = [];
  for (let at = 1; at <= 12; at += 1) {
    sections.push({ title: `Section ${at}`, entries: [{ term: `one-${at}` }, { term: `two-${at}` }] });
  }
  const trimmed = trimToSheet({ title: "Long", seed: "long", sections }, plugin);
  const rows = plugin.models.layout.rowsFor(trimmed.document, plugin.models.layout.recorded);
  assert.ok(rows.length <= ROWS_MOST, `${rows.length} rows`);
  assert.ok(trimmed.document.sections.length < 12);
  assert.ok(trimmed.findings.some((finding) => finding.includes("the first")));
  // A whole section is the unit, so nothing comes back half read.
  for (const section of trimmed.document.sections) assert.equal(section.entries.length, 2);
  // Except where the first section is already over on its own, which dropping
  // later sections cannot fix.
  const one = [];
  for (let at = 1; at <= 90; at += 1) one.push({ term: `term-${at}` });
  const cut = trimToSheet({ title: "One", seed: "one", sections: [{ title: "All", entries: one }] }, plugin);
  assert.equal(cut.document.sections.length, 1);
  assert.ok(cut.document.sections[0].entries.length < 90);
  assert.ok(cut.findings.some((finding) => finding.includes("holds 90 entries")));
  // And the cut is measured rather than computed, because a row is not an
  // entry: an entry carrying a signature is two rows, so the same 90 entries
  // fit half as many times. Arithmetic over a row count would have kept 30 of
  // these and handed back a document of 61 rows.
  const signed = one.map((entry) => ({ ...entry, signature: `${entry.term}()` }));
  const halved = trimToSheet({ title: "One", seed: "one", sections: [{ title: "All", entries: signed }] }, plugin);
  const kept = halved.document.sections[0].entries.length;
  assert.ok(
    plugin.models.layout.rowsFor(halved.document, plugin.models.layout.recorded).length <= ROWS_MOST,
    `${kept} signed entries projected past the budget`
  );
  assert.ok(kept < cut.document.sections[0].entries.length, "a signature cost no rows");
});

test("nothing to make a sheet of is no document, and never an invented one", () => {
  const nothing = documentFrom({ title: "", titleAt: -1, parts: [], url: null });
  assert.equal(nothing.document, null);
  assert.equal(nothing.titleFrom, "none");
  assert.ok(nothing.findings.some((finding) => finding.includes("inventing content")));
  const titled = documentFrom({ title: "Named", titleAt: -1, parts: [], url: null });
  assert.equal(titled.document, null);
  assert.ok(titled.findings.some((finding) => finding.includes("no section with anything in it")));
  // A URL is the last place a title is looked for, and taking one from there is
  // worth a sentence: the sheet is headed after a file rather than after
  // anything the source said about itself.
  const fromUrl = documentFrom({
    title: "",
    titleAt: -1,
    parts: [{ kind: "pair", term: "folder", value: "./records", text: "" }],
    url: "https://example.com/docs/options.html",
  });
  assert.equal(fromUrl.titleFrom, "url");
  assert.equal(fromUrl.document.title, "Options");
  assert.ok(fromUrl.findings.some((finding) => finding.includes("read off")));
});

test("a reduced document is the model's own, because the model's own reader hands it back", () => {
  const read = documentFrom({
    title: "Options",
    titleAt: -1,
    parts: [{ kind: "pair", term: "folder", value: "./records", text: "" }],
    url: null,
  });
  // Validating it a second time is the check: `readDocument` throws on anything
  // the schema does not name, so a document that survives it twice carries no
  // field the reduction invented.
  assert.equal(plugin.models.document.read(read.document), read.document);
  assert.ok(plugin.models.document.isFormal(read.document));
  assert.deepEqual(
    plugin.models.document.entriesOf(read.document).map((one) => one.entry.term),
    ["folder"]
  );
});

test("a recorded response is read as a response, headers and all", async () => {
  const fetching = responseFetch({
    "/docs/reference/exit-codes.html": "exit-codes.http",
    "/api/options": "options.http",
    "/release-notes.txt": "release-notes.http",
    "/docs/commands.html": "no-content-type.http",
    "/downloads/limits.txt": "octet-stream.http",
  });
  const read = async (path) =>
    fetchSource(`https://handbook.example.com${path}`, { fetch: fetching, cache: false });

  // A charset on the type is a parameter and comes off before the type is read.
  const page = await read("/docs/reference/exit-codes.html");
  assert.equal(page.mediaType, "text/html; charset=utf-8");
  assert.equal(page.kind, "html");
  assert.equal(page.title, "Exit Codes - demo-app");
  assert.deepEqual(page.findings, []);

  // **The first shape the synthesised stub cannot produce.** A vendor media
  // type ending `+json` is JSON, and reading only `application/json` would have
  // sniffed this one instead - which happens to reach the same answer here and
  // would not for a JSON body opening with a comment or a stray brace.
  const api = await read("/api/options");
  assert.equal(api.mediaType, "application/vnd.acme.options+json");
  assert.equal(api.kind, "json");
  assert.equal(api.title, "Reading a Folder");
  assert.deepEqual(api.findings, [], "a declared kind is read, so there is nothing to report");

  const notes = await read("/release-notes.txt");
  assert.equal(notes.kind, "text");
  assert.equal(notes.title, "Release Notes");

  // **The second shape it cannot produce.** No `Content-Type` at all, so the
  // kind is sniffed - and nothing is reported, because the source declared
  // nothing for the sniff to disagree with.
  const bare = await read("/docs/commands.html");
  assert.equal(bare.kind, "html");
  assert.equal(bare.mediaType, "text/html", "a source declaring nothing is reported under its kind");
  assert.deepEqual(bare.findings, []);

  // A declared type naming none of the three is the case where the sniff **is**
  // reported, which is the pair that makes the finding mean something.
  const download = await read("/downloads/limits.txt");
  assert.equal(download.kind, "text");
  assert.equal(download.mediaType, "application/octet-stream");
  assert.equal(download.findings.length, 1);
  assert.match(download.findings[0], /declared "application\/octet-stream".*read as text/s);

  assert.equal(fetching.calls, 5, "a case read a page it did not fetch");
});

test("a recorded failure carries its status into the refusal", async () => {
  const fetching = responseFetch({ "/docs/gone.html": "missing.http" });
  await assert.rejects(
    () => fetchSource("https://handbook.example.com/docs/gone.html", { fetch: fetching, cache: false }),
    /answered 404 Not Found/
  );
  assert.equal(fetching.calls, 1);
});

test("a fetched source is cached by URL, and the second read says it was", async () => {
  clearSourceCache();
  const fetching = responseFetch({ "/api/options": "options.http" });
  const url = "https://handbook.example.com/api/options";
  const once = await fetchSource(url, { fetch: fetching });
  const twice = await fetchSource(url, { fetch: fetching });
  assert.equal(fetching.calls, 1, "the second read went to the network");
  assert.equal(once.cached, false);
  assert.equal(twice.cached, true);
  assert.match(twice.findings.at(-1), /was read from the cache rather than fetched/);
  // Everything but the one finding is the same reading, and nothing is shared:
  // a caller holding the first source cannot edit what the second will read.
  assert.deepEqual(twice.parts, once.parts);
  assert.notEqual(twice.parts, once.parts);
  assert.notEqual(sourceCache().get(url).source.parts, once.parts);
  clearSourceCache();
});

test("the cache is off for a caller who says so, and is theirs if they bring one", async () => {
  clearSourceCache();
  const url = "https://handbook.example.com/api/options";
  const off = responseFetch({ "/api/options": "options.http" });
  await fetchSource(url, { fetch: off, cache: false });
  await fetchSource(url, { fetch: off, cache: false });
  assert.equal(off.calls, 2, "`cache: false` cached something");
  assert.equal(sourceCache().size, 0, "`cache: false` wrote to the helper's own store");

  const mine = new Map();
  const own = responseFetch({ "/api/options": "options.http" });
  await fetchSource(url, { fetch: own, cache: mine });
  await fetchSource(url, { fetch: own, cache: mine });
  assert.equal(own.calls, 1);
  assert.equal(mine.size, 1, "a caller's own store was not written to");
  assert.equal(sourceCache().size, 0, "a caller's own store did not replace the helper's");

  // Neither a store nor a yes or no, which is the same refusal an option
  // nothing reads gets: by name, rather than quietly not caching.
  await assert.rejects(
    () => fetchSource(url, { fetch: own, cache: 7 }),
    /`options.cache` is neither a store nor a yes or no/
  );
  clearSourceCache();
});

test("an entry past its lifetime is dropped rather than read, and the cap is kept", async () => {
  clearSourceCache();
  const url = "https://handbook.example.com/api/options";
  const fetching = responseFetch({ "/api/options": "options.http" });
  await fetchSource(url, { fetch: fetching });
  // Aged by hand rather than waited for: the lifetime is five minutes and a
  // suite that waited it out would be a suite nobody runs.
  sourceCache().get(url).at -= SOURCE_CACHE_LIFETIME + 1;
  const again = await fetchSource(url, { fetch: fetching });
  assert.equal(fetching.calls, 2, "an expired entry was read anyway");
  assert.equal(again.cached, false);
  assert.equal(sourceCache().size, 1, "the expired entry was left in the store");

  // **The cap is kept where entries are added**, which is the only place the
  // store grows: a cache held over its cap and only ever read stays over it,
  // and the next thing written brings it back down. The filling is by hand
  // because filling it by fetching would need 36 recorded pages to say the same
  // thing.
  for (let at = 0; at < SOURCE_CACHE_MOST + 4; at += 1) {
    sourceCache().set(`https://handbook.example.com/filler/${at}`, { at: Date.now(), source: { findings: [] } });
  }
  assert.equal(sourceCache().size, SOURCE_CACHE_MOST + 5);
  const other = await fetchSource("https://handbook.example.com/docs/reference/exit-codes.html", {
    fetch: responseFetch({ "/docs/reference/exit-codes.html": "exit-codes.http" }),
  });
  assert.equal(other.cached, false);
  assert.equal(sourceCache().size, SOURCE_CACHE_MOST, "the cap was not kept");
  // Oldest first, which is insertion order: the page read twice above went in
  // before every filler, so it is the first to go.
  assert.ok(!sourceCache().has(url), "the oldest entry outlived the newer fillers");
  assert.ok(!sourceCache().has("https://handbook.example.com/filler/0"));
  assert.ok(sourceCache().has(`https://handbook.example.com/filler/${SOURCE_CACHE_MOST + 3}`));
  clearSourceCache();
});

test("a row the panel can never draw is left off the sheet, and the finding says so", () => {
  const room = panelRoom(plugin, plugin.models.layout.recorded);
  assert.ok(room.width > 0);
  assert.equal(room.cap, plugin.models.layout.language.floors.codeCap);

  const long = `const options = "${"y".repeat(400)}";`;
  const section = { title: "Listing", lines: [{ text: long, role: "plain" }, { text: "demo-app check", role: "plain" }] };
  const over = rowsOver(section, plugin, plugin.models.layout.recorded, room);
  assert.equal(over.length, 1, "the short line was measured as over, or the long one was not");
  assert.ok(over[0].drawn > room.width);

  const fitted = fitToPanel({ title: "T", sections: [section] }, plugin, plugin.models.layout.recorded);
  assert.deepEqual(fitted.document.sections[0].lines.map((one) => one.text), ["demo-app check"]);
  assert.equal(fitted.findings.length, 1);
  assert.match(fitted.findings[0], /1 of the 2 lines .*left off rather than broken in half/s);

  // Dropped rather than wrapped, which is the same rule `wrapLine` is held to:
  // a listing's own line breaks are its content.
  assert.ok(!JSON.stringify(fitted.document).includes("yyyy"), "the long line was carried in pieces");
});

test("a source whose every row is too long is no document, and says which", async () => {
  const long = `${"y".repeat(500)}`;
  const read = await readSource({ text: `# Limits\n\n    ${long}\n` });
  const reduced = documentFrom(read, { plugin });
  assert.equal(reduced.document, null);
  assert.match(reduced.findings.at(-1), /wider than the code panel can ever draw one, so there is no document/);
});

test("a section whose own title is too wide carries its content untitled", () => {
  const title = "Everything demo-app does with a folder it was handed and cannot read".repeat(3);
  const fitted = fitToPanel(
    { title: "T", sections: [{ title, entries: [{ term: "folder", description: "which folder is read" }] }] },
    plugin,
    plugin.models.layout.recorded
  );
  assert.equal(fitted.document.sections[0].title, undefined);
  assert.deepEqual(fitted.document.sections[0].entries, [{ term: "folder", description: "which folder is read" }]);
  assert.match(fitted.findings.at(-1), /draws a heading row wider than the .* so the sheet carries its content untitled/s);
});
