// The helper's entry point, its plugin and its outputs.
//
// `tools/test-ai-helper-source.mjs` beside this covers the source readers and
// the reduction. This file is about the surface a caller actually writes
// against, and it asks four questions:
//
//   1. **Does one call do the whole path?** A source goes in and a composed SVG
//      comes out, with the document on the result beside it. That is the phase
//      the five items were queued as, and this is the case that says the path
//      exists.
//   2. **Is the plugin the only door?** The boundary is the point of the plugin,
//      so it is checked two ways: the files under `ai-helper/cheatsheet-helper/`
//      import nothing from `api/` except through `plugin.mjs`, and a caller
//      handing over a second plugin is refused by name.
//   3. **Is a document always on the result?** Whatever output was asked for.
//      The section's intent is that the helper produces documents rather than
//      pictures, and a result that carried only markup for `output: "svg"` would
//      have given it away.
//   4. **Is every refusal a sentence rather than a silence?** An option nothing
//      reads, an output that is planned, an output that is not an output at all:
//      each gets its own answer, and a planned one says what to ask for instead.
//   5. **Is anything the surface will not draw refused before it is drawn?**
//      `validate.mjs` holds a generation to the design language's limits, and
//      the cases here are about the two doors a caller reaches them through: a
//      theme or a layout, which is read whatever output was asked for, and a
//      document handed straight to `svgOf`.
//   6. **Does a repeated generation read the page once?** The cache is state
//      between calls, which is the one thing in this folder that is.
//   7. **Do the three further outputs hand back files rather than write them,
//      and is the section the scripted tool's own insertion point?** A page, a
//      section and a site are the same document taken further, so the cases ask
//      what comes back, whether a second run over the same page refills rather
//      than appends, and whether an element somebody else's markup is in is left
//      exactly as they wrote it.
//
// Run with: node --test tools/test-ai-helper.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import {
  generateCheatsheet,
  helperPlugin,
  DEFAULT_OUTPUT,
  HELPER_OPTIONS,
} from "../ai-helper/cheatsheet-helper/index.mjs";
import {
  fragmentOf,
  outputNamed,
  svgOf,
  FURTHER_OUTPUTS,
  HOSTED_OUTPUT,
  OUTPUTS,
  PLANNED_OUTPUTS,
} from "../ai-helper/cheatsheet-helper/outputs.mjs";
import {
  insertionPoints,
  pageMarkup,
  sectionEdits,
  INSERTION_REFUSALS,
  SECTION_NAME,
  SITE_DOCUMENT,
  SITE_INDEX,
} from "../ai-helper/cheatsheet-helper/pages.mjs";
import {
  assertPlugin,
  pluginFor,
  EXCLUSIVE_TO,
  MODEL_NAMES,
  PLUGIN_NAME,
} from "../ai-helper/cheatsheet-helper/plugin.mjs";
import {
  assertDrawable,
  checkGeneration,
  paintRefusal,
  LANGUAGE_REFUSALS,
} from "../ai-helper/cheatsheet-helper/validate.mjs";
import { clearSourceCache } from "../ai-helper/cheatsheet-helper/source.mjs";
import {
  measureRun,
  readDocument,
  signatureFor,
  sizeForCap,
  spliceSpans,
  CHEATSHEET_SECTION_MARKER,
  CODE_FACE,
  RENDER_FORMATS,
  SECTION_CLASS,
  SHEET_LAYOUT,
  SHEET_THEME,
} from "../api/cheatsheet/index.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const helper = join(root, "ai-helper", "cheatsheet-helper");
const site = join(root, "fixtures", "site");

/**
 * A fetch that answers out of the committed fixture site.
 *
 * @returns {typeof globalThis.fetch}
 */
function fixtureFetch() {
  return async (url) => {
    const path = new URL(String(url)).pathname.replace(/^\/+/, "");
    const body = readFileSync(join(site, path), "utf8");
    return {
      ok: true,
      status: 200,
      statusText: "OK",
      url: String(url),
      headers: { get: (name) => (name.toLowerCase() === "content-type" ? "text/html; charset=utf-8" : null) },
      text: async () => body,
    };
  };
}

test("one call takes a URL to a composed SVG, with the document beside it", async () => {
  const result = await generateCheatsheet("https://handbook.example.com/docs/reference/exit-codes.html", {
    output: "svg",
    fetch: fixtureFetch(),
  });
  assert.equal(result.output, "svg");
  assert.equal(result.source.kind, "html");
  assert.equal(result.source.url, "https://handbook.example.com/docs/reference/exit-codes.html");
  assert.equal(result.plugin, PLUGIN_NAME);
  // The document, on a call that asked for a picture. This is the item's own
  // design: the helper produces documents and a render is a view of one.
  assert.equal(result.document.title, "What demo-app exits with");
  assert.ok(Array.isArray(result.document.sections));
  assert.equal(result.titleFrom, "source");
  // And the render, which is the API's own record rather than a bare string, so
  // it says which route drew it and whether the face is the one the design
  // language measured.
  assert.equal(result.render.format, "svg");
  assert.equal(result.render.route, "composition");
  assert.equal(result.render.publishable, true);
  assert.ok(result.render.text.startsWith("<?xml"));
  assert.ok(result.render.bytes > 0);
  assert.equal(result.render.title, result.document.title);
});

test("the same source composes the same bytes twice, because the seed is the URL's name", async () => {
  const once = await generateCheatsheet("https://handbook.example.com/docs/configuration.html", {
    output: "svg",
    fetch: fixtureFetch(),
  });
  const twice = await generateCheatsheet("https://handbook.example.com/docs/configuration.html", {
    output: "svg",
    fetch: fixtureFetch(),
  });
  assert.equal(once.document.seed, "configuration");
  assert.deepEqual(once.document, twice.document);
  assert.equal(once.render.text, twice.render.text);
});

test("the default output is the document, and nothing is rendered for it", async () => {
  const result = await generateCheatsheet({ text: "# Options\n\nfolder: which folder is read\n" });
  assert.equal(DEFAULT_OUTPUT, "document");
  assert.equal(result.output, "document");
  assert.equal(result.render, null);
  assert.equal(result.document.title, "Options");
});

test("asking for a picture of a source with no sheet in it says so rather than throwing", async () => {
  const result = await generateCheatsheet({ html: "<html><head><title>T</title></head><body><img src=x></body></html>" }, {
    output: "svg",
  });
  assert.equal(result.document, null);
  assert.equal(result.render, null);
  assert.ok(result.findings.some((finding) => finding.includes("nothing was rendered")));
});

test("the composition's own notes arrive as findings, labelled", async () => {
  const result = await generateCheatsheet(
    { html: readFileSync(join(site, "tutorial", "getting-started.html"), "utf8") },
    { output: "svg" }
  );
  const composing = result.findings.filter((finding) => finding.startsWith("composing: "));
  assert.ok(composing.length > 0, "a composition that gave way on something said nothing about it");
  // One list for a caller to read. A note about the panel's spacing is the same
  // kind of sentence as a note about a missing `<main>`, and a caller should not
  // have to know the two are produced in different files.
  for (const note of result.render.notes) {
    assert.ok(result.findings.includes(`composing: ${note}`));
  }
});

test("a theme and a layout reach the composition, through the plugin", async () => {
  const source = { html: readFileSync(join(site, "docs", "reference", "exit-codes.html"), "utf8") };
  const plain = await generateCheatsheet(source, { output: "svg" });
  const themed = await generateCheatsheet(source, {
    output: "svg",
    theme: { colors: { ...SHEET_THEME.colors, green: "#FF8800" } },
  });
  assert.notEqual(plain.render.text, themed.render.text, "a theme changed nothing");
  assert.ok(themed.render.text.includes("#FF8800"), "the theme's accent is not in the markup");
  // A layout named explicitly is the recorded one here, so it composes the same
  // sheet - the point being that it is accepted and reaches the composition
  // rather than being read by nothing.
  const laid = await generateCheatsheet(source, { output: "svg", layout: SHEET_LAYOUT });
  assert.equal(laid.render.text, plain.render.text);
});

test("the plugin is exclusive to this tool, by name and by identity", () => {
  const plugin = pluginFor(EXCLUSIVE_TO);
  assert.equal(plugin.name, PLUGIN_NAME);
  assert.equal(plugin.exclusiveTo, EXCLUSIVE_TO);
  assert.equal(helperPlugin(), plugin, "the helper holds a different plugin from the one published");
  assert.throws(() => pluginFor("some-other-tool"), /exclusive to cheatsheet-helper/);
  assert.throws(() => pluginFor(""), /exclusive to cheatsheet-helper/);
  // Identity rather than shape, which is the refusal that matters: an object
  // carrying three things called `read` is exactly the substitution this is
  // here to stop, and a duck-typed check would have taken it.
  const lookalike = {
    name: PLUGIN_NAME,
    exclusiveTo: EXCLUSIVE_TO,
    models: plugin.models,
    compose: plugin.compose,
    render: plugin.render,
  };
  assert.throws(() => assertPlugin(lookalike), /not the cheatsheet-models plugin/);
  assert.equal(assertPlugin(undefined), plugin);
  assert.equal(assertPlugin(plugin), plugin);
});

test("the plugin exposes the three models and nothing is a second copy of one", () => {
  const plugin = pluginFor(EXCLUSIVE_TO);
  assert.deepEqual(Object.keys(plugin.models).sort(), [...MODEL_NAMES].sort());
  assert.deepEqual(MODEL_NAMES, ["document", "theme", "layout"]);
  // The recorded theme and layout are the API's own objects, not copies of
  // them. A copy would be a second record that could disagree with the first,
  // which is the one rule the design language states about itself.
  assert.equal(plugin.models.theme.recorded, SHEET_THEME);
  assert.equal(plugin.models.layout.recorded, SHEET_LAYOUT);
  for (const name of MODEL_NAMES) {
    assert.equal(typeof plugin.models[name].read, "function", `the ${name} model has no reader`);
    assert.ok(Object.isFrozen(plugin.models[name]), `the ${name} model can be edited`);
  }
  assert.ok(Object.isFrozen(plugin), "the plugin can be edited");
  assert.deepEqual(plugin.formats, RENDER_FORMATS);
});

test("the plugin is the only door: nothing else here imports the models", () => {
  const files = readdirSync(helper).filter((name) => name.endsWith(".mjs"));
  assert.ok(files.length >= 6, `only ${files.length} modules: ${files.join(", ")}`);
  /** @type {string[]} */
  const through = [];
  for (const name of files) {
    const text = readFileSync(join(helper, name), "utf8");
    // The import list rather than the prose: this file's own headers name
    // `api/cheatsheet/index.mjs` on purpose, and a scan of the whole text would
    // read a sentence about the boundary as a breach of it.
    const imports = [...text.matchAll(/^import[\s\S]*?from\s+"([^"]+)";$/gm)].map((found) => found[1]);
    for (const specifier of imports) {
      if (!specifier.includes("/api/")) continue;
      through.push(`${name} -> ${specifier}`);
    }
  }
  assert.deepEqual(
    through,
    ["plugin.mjs -> ../../api/cheatsheet/index.mjs"],
    "a module other than plugin.mjs reaches the models directly"
  );
});

test("an output is built, planned, or not an output at all - and each says which", () => {
  assert.deepEqual(OUTPUTS, ["document", "svg", "page", "section", "site"]);
  for (const name of OUTPUTS) assert.equal(outputNamed(name), name);
  // The three further outputs landed by having their refusals deleted, which is
  // the third of the three things a new output is. A line left in both places
  // would refuse an output the route below builds.
  for (const name of FURTHER_OUTPUTS) {
    assert.ok(OUTPUTS.includes(name), `${name} is not an output`);
    assert.ok(!Object.hasOwn(PLANNED_OUTPUTS, name), `${name} is built and still refused as planned`);
  }
  // A planned output says what to ask for instead, which is the difference
  // between it and something that is not an output of this helper. One answer
  // for both would have told a caller asking for `png` nothing useful.
  for (const name of Object.keys(PLANNED_OUTPUTS)) {
    assert.throws(() => outputNamed(name), /is a planned output and is not built/, `${name} was not refused`);
  }
  assert.throws(() => outputNamed("pdf"), /is not an output of this helper/);
  // Every raster and markup format the API renders is named as planned, so a
  // caller asking for one of them is answered rather than left to guess.
  for (const format of RENDER_FORMATS) {
    if (format === "svg") continue;
    assert.ok(Object.hasOwn(PLANNED_OUTPUTS, format), `${format} is neither built nor planned`);
  }
});

test("an option nothing reads is a typo, and is refused by name", async () => {
  await assert.rejects(
    () => generateCheatsheet({ text: "# T\n\na: b\n" }, { outputs: "svg" }),
    /`options.outputs` is not an option/
  );
  await assert.rejects(() => generateCheatsheet({ text: "# T\n\na: b\n" }, "svg"), /options are an object/);
  await assert.rejects(
    () => generateCheatsheet({ text: "# T\n\na: b\n" }, { plugin: { models: {} } }),
    /not the cheatsheet-models plugin/
  );
  assert.deepEqual(HELPER_OPTIONS, [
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
  ]);
});

test("a caller may head and seed the sheet themselves", async () => {
  const result = await generateCheatsheet(
    { html: readFileSync(join(site, "docs", "configuration.html"), "utf8") },
    { title: "Reading a Folder", subtitle: "Every option has a default", seed: "folders" }
  );
  assert.equal(result.document.title, "Reading a Folder");
  assert.equal(result.document.subtitle, "Every option has a default");
  assert.equal(result.document.seed, "folders");
  assert.equal(result.titleFrom, "caller");
});

test("svgOf composes a document on its own, for a caller holding one already", async () => {
  const doc = { title: "Exit Codes", seed: "exit-codes", sections: [{ entries: [{ term: "0", description: "all passed" }] }] };
  const render = await svgOf(doc);
  assert.equal(render.format, "svg");
  assert.ok(render.text.includes("Exit Codes"));
  await assert.rejects(() => svgOf(doc, { plugin: { render: () => {} } }), /not the cheatsheet-models plugin/);
});

test("nothing is written anywhere: the result is the whole of the output", async () => {
  const before = readdirSync(root).sort();
  await generateCheatsheet({ text: "# Options\n\nfolder: which folder is read\n" }, { output: "svg" });
  assert.deepEqual(readdirSync(root).sort(), before, "a call left something in the repository root");
});

test("a theme or a layout nothing could read is refused whatever output was asked for", async () => {
  const source = { text: "# Exit Codes\n\n0: every check passed\n1: a check failed\n" };
  // **The gap this closes.** `output: "document"` reaches no composition, so
  // until the validator landed both of these were carried into a successful call
  // and read by nothing - which is the silent acceptance the option loop refuses
  // by name for every option but these two.
  for (const output of ["document", "svg"]) {
    await assert.rejects(
      () => generateCheatsheet(source, { output, theme: { colors: { ink: "#123456" } } }),
      /is not a field of this palette/,
      `a misspelt palette role was accepted for output: ${output}`
    );
    await assert.rejects(
      () => generateCheatsheet(source, { output, layout: { name: "mine" } }),
      /cheatsheet-helper: there (is one thing|are \d+ things)/,
      `a layout with no grid was accepted for output: ${output}`
    );
  }
  // A theme and a layout that read are still accepted and still reach the
  // composition, which the case above this one measures in the markup.
  const fine = await generateCheatsheet(source, { theme: { colors: { green: "#FF8800" } }, layout: SHEET_LAYOUT });
  assert.equal(fine.document.title, "Exit Codes");
});

test("a gradient, a paint server and an effect are each refused by name", async () => {
  // Three answers rather than one, which is the whole point: a gradient is a
  // design decision this language has no way to draw, and a misspelt hex is a
  // slip. One "unreadable paint" for both would say nothing to either caller.
  assert.match(paintRefusal("linear-gradient(#000, #fff)"), /names a gradient.*no gradients at all/s);
  assert.match(paintRefusal("url(#accent)"), /names a paint server.*the region draws as nothing/s);
  assert.match(paintRefusal("drop-shadow(0 0 4px #000)"), /names an effect.*draws none/s);
  assert.match(paintRefusal("ofwhite"), /is not a paint this layer reads/);
  assert.equal(paintRefusal("#4DAE51"), undefined);
  assert.equal(paintRefusal("#4dae5180"), undefined);
  // The absences the layer's own reader passes, which are not errors.
  for (const unpainted of ["", "none", "transparent", null, undefined]) {
    assert.equal(paintRefusal(unpainted), undefined, `${JSON.stringify(unpainted)} was refused`);
  }
  assert.ok(LANGUAGE_REFUSALS.length >= 3);
  assert.ok(LANGUAGE_REFUSALS.every((one) => Object.isFrozen(one)));

  const source = { text: "# Exit Codes\n\n0: every check passed\n" };
  await assert.rejects(
    () => generateCheatsheet(source, { theme: { syntax: { keyword: "radial-gradient(#000, #fff)" } } }),
    /theme.syntax.keyword: names a gradient/
  );
});

test("a document the panel can never draw is refused before anything is composed", async () => {
  const room = measureRun("x", { fontSize: sizeForCap(34, CODE_FACE), face: CODE_FACE });
  assert.ok(room > 0, "the measurement the refusal is made on returned nothing");

  const long = `const options = "${"y".repeat(400)}";`;
  const wide = { title: "Too wide", seed: "wide", sections: [{ lines: [{ text: long, role: "plain" }] }] };
  await assert.rejects(() => svgOf(wide), /no seed can fit it/);

  const tall = {
    title: "Too tall",
    seed: "tall",
    sections: [{ entries: Array.from({ length: 200 }, (_one, at) => ({ term: `t${at}` })) }],
  };
  await assert.rejects(() => svgOf(tall), /projects to \d+ rows and a sheet holds 31/);

  // Every fault in one message rather than the first, for the reason
  // `assertValid` gives: nine refusals in one go is nine fixes.
  const both = { title: "Both", seed: "both", sections: [{ lines: [{ text: long, role: "plain" }, { text: long, role: "plain" }] }] };
  const faults = checkGeneration(both);
  assert.equal(faults.length, 2);
  assert.ok(faults.every((one) => one.path.startsWith("document.sections[")));
  try {
    assertDrawable(both);
    assert.fail("two faults were accepted");
  } catch (error) {
    assert.deepEqual(error.errors, faults, "the faults are not on the error as well as in the message");
    assert.match(error.message, /there are 2 things this generation asks for/);
  }

  // A document the reduction produced is already inside both limits, which is
  // why a refusal here means a document that came from somewhere else.
  const generated = await generateCheatsheet(
    { html: readFileSync(join(site, "docs", "reference", "exit-codes.html"), "utf8") },
    { output: "svg" }
  );
  assert.deepEqual(checkGeneration(generated.document), []);

  // `null` is the one document that is not refused: there is nothing to draw,
  // and `generateCheatsheet` reports that as a finding rather than a throw.
  assert.deepEqual(checkGeneration(null), []);
});

test("the plugin measures with the composition's own table, and nothing is a second copy", () => {
  const plugin = pluginFor(EXCLUSIVE_TO);
  assert.ok(Object.isFrozen(plugin.measure), "the measure act can be edited");
  assert.equal(plugin.measure.run, measureRun);
  assert.equal(plugin.measure.sizeForCap, sizeForCap);
  assert.equal(plugin.measure.codeFace, CODE_FACE);
  // Three acts beside three models, and the models stay closed at three: a
  // measurement reads and refuses nothing, so it is not one of them.
  assert.deepEqual(Object.keys(plugin.models).sort(), [...MODEL_NAMES].sort());
  for (const act of ["compose", "render"]) assert.equal(typeof plugin[act], "function");
  // The layout model is how a measurement is placed: how wide a row may be is
  // the box the layout keeps for its rows, not the design language's panel.
  assert.equal(typeof plugin.models.layout.rowSlot, "function");
  assert.equal(typeof plugin.models.layout.boxOf, "function");
  const box = plugin.models.layout.boxOf(SHEET_LAYOUT, plugin.models.layout.rowSlot(SHEET_LAYOUT));
  assert.ok(box.width > 0 && box.height > 0);
});

test("a source fetched twice is read once, and the result says which read it was", async () => {
  clearSourceCache();
  let calls = 0;
  const counting = async (url) => {
    calls += 1;
    const path = new URL(String(url)).pathname.replace(/^\/+/, "");
    const body = readFileSync(join(site, path), "utf8");
    return {
      ok: true,
      status: 200,
      statusText: "OK",
      url: String(url),
      headers: { get: (name) => (name.toLowerCase() === "content-type" ? "text/html; charset=utf-8" : null) },
      text: async () => body,
    };
  };
  const url = "https://handbook.example.com/docs/configuration.html";
  const once = await generateCheatsheet(url, { fetch: counting });
  const twice = await generateCheatsheet(url, { output: "svg", fetch: counting });
  assert.equal(calls, 1, "the second generation went to the network");
  assert.equal(once.source.cached, false);
  assert.equal(twice.source.cached, true);
  assert.match(twice.findings.join(" "), /was read from the cache rather than fetched/);
  // The same page read twice is the same document, which is what makes the
  // cache safe to have on by default: a caller cannot tell the two apart except
  // by the finding that says so.
  assert.deepEqual(twice.document, once.document);

  calls = 0;
  await generateCheatsheet(url, { fetch: counting, cache: false });
  assert.equal(calls, 1, "`cache: false` was served from the cache");
  clearSourceCache();
});

/** A source that reduces to a small, drawable document, for the output cases. */
const SMALL = {
  text: "# Reading a Folder\n\nfolder: which folder is read\nschema: which fields a record must carry\n",
};

/**
 * A page with one marked insertion point, written the way a site owner would.
 *
 * Indented, so the cases can ask whether the fill lands at the page's own
 * indentation rather than flush against the margin.
 *
 * @param {string} [marking]
 * @returns {string}
 */
function hostPage(marking = `<div ${CHEATSHEET_SECTION_MARKER}></div>`) {
  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head><title>Handbook</title></head>",
    "<body>",
    "  <main>",
    "    <h1>Handbook</h1>",
    `    ${marking}`,
    "  </main>",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

test("a page is one file, with the composed sheet in a document a browser opens", async () => {
  const result = await generateCheatsheet(SMALL, { output: "page" });
  assert.equal(result.output, "page");
  assert.equal(result.files.length, 1);
  assert.deepEqual(result.edits, []);
  const [file] = result.files;
  assert.equal(file.path, "reading-a-folder.html");
  assert.equal(file.mediaType, "text/html; charset=utf-8");
  assert.equal(file.bytes, new TextEncoder().encode(file.text).byteLength);
  // A whole document rather than a fragment, which is the difference between
  // this output and the `html` format the surface already renders.
  assert.ok(file.text.startsWith("<!DOCTYPE html>"));
  assert.match(file.text, /<title>Reading a Folder<\/title>/);
  assert.match(file.text, /<meta name="generator" content="cheatsheet-helper">/);
  assert.match(file.text, /<h1>Reading a Folder<\/h1>/);
  // The figure is named, so a page holding two of these is still valid markup.
  assert.match(file.text, new RegExp(`id="${SECTION_CLASS}-reading-a-folder"`));
  // The document is still on the result, whatever output was asked for, and the
  // render is the fragment the page was built around rather than a second one.
  assert.equal(result.document.title, "Reading a Folder");
  assert.equal(result.render.format, "html");
  assert.ok(file.text.includes(result.render.text));
});

test("a page carries the URL it was read from, under the scripted tool's own name", async () => {
  const result = await generateCheatsheet("https://handbook.example.com/docs/configuration.html", {
    output: "page",
    fetch: fixtureFetch(),
  });
  assert.match(
    result.files[0].text,
    /<meta name="cheatsheet-source" content="https:\/\/handbook\.example\.com\/docs\/configuration\.html">/
  );
  // Raw data has no URL, so the page carries no source meta rather than an empty
  // one - a reader looking for where a sheet came from should find nothing
  // rather than nowhere.
  const raw = await generateCheatsheet(SMALL, { output: "page" });
  assert.ok(!raw.files[0].text.includes("cheatsheet-source"));
  clearSourceCache();
});

test("a site is the one document as a page, as a picture and as itself", async () => {
  const result = await generateCheatsheet(SMALL, { output: "site" });
  assert.deepEqual(
    result.files.map((file) => file.path),
    [SITE_INDEX, "reading-a-folder.svg", SITE_DOCUMENT]
  );
  assert.deepEqual(
    result.files.map((file) => file.mediaType),
    ["text/html; charset=utf-8", "image/svg+xml", "application/json"]
  );
  const [index, picture, document] = result.files;
  // The index is the page output, byte for byte. Two routes that composed
  // separately would eventually show two different pictures of one document.
  const page = await generateCheatsheet(SMALL, { output: "page" });
  assert.equal(index.text, page.files[0].text);
  // The picture is the standalone composition, which is what a media file is a
  // render of - the decision the page output was held behind.
  assert.ok(picture.text.startsWith("<?xml"));
  assert.ok(picture.text.includes("Reading a Folder"));
  // And the document is the catalog's own shape, so a reader can compose it
  // again without this helper.
  const read = readDocument(JSON.parse(document.text));
  assert.equal(read.title, "Reading a Folder");
  assert.deepEqual(read, readDocument(result.document));
  assert.match(result.findings.join(" "), /One source is one document/);
  assert.deepEqual(result.edits, []);
});

test("a section is an edit into a page the caller already has, not a file", async () => {
  const html = hostPage();
  const result = await generateCheatsheet(SMALL, { output: "section", into: { html, path: "docs/guide.html" } });
  assert.deepEqual(result.files, []);
  assert.equal(result.edits.length, 1);
  const [edit] = result.edits;
  assert.equal(edit.path, "docs/guide.html");
  assert.equal(edit.line, 7);
  assert.equal(edit.marked, true);
  assert.equal(edit.holds, "nothing");
  // The signature carries this helper's own name, which is what keeps it out of
  // a menu's span and a menu run out of this one.
  const signature = signatureFor("cheatsheet-helper", SECTION_NAME);
  assert.ok(edit.markup.includes(signature.open) && edit.markup.includes(signature.close));
  // Spliced by the surface's own function, which is what a caller does with it.
  const filled = spliceSpans(html, result.edits);
  assert.match(filled, new RegExp(`<div ${CHEATSHEET_SECTION_MARKER}>\\n\\s+${signature.open}`));
  assert.match(filled, new RegExp(`<section class="${SECTION_CLASS}">`));
  assert.match(filled, /<h2>Reading a Folder<\/h2>/);
  // Nothing outside the span moved: the page's own lines come back as they went
  // in, indentation and all.
  assert.ok(filled.startsWith("<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>Handbook</title></head>\n"));
  assert.ok(filled.endsWith("  </main>\n</body>\n</html>\n"));
  // And the fill landed at the page's own indentation rather than at the margin.
  assert.match(filled, /\n {4}<!-- cheatsheet-helper:section -->\n/);
});

test("a second run over the same page refills the span rather than adding one", async () => {
  const html = hostPage();
  const once = await generateCheatsheet(SMALL, { output: "section", into: { html } });
  const filled = spliceSpans(html, once.edits);
  const twice = await generateCheatsheet(SMALL, { output: "section", into: { html: filled } });
  assert.equal(twice.edits[0].holds, "generated", "the helper did not recognise its own fill");
  const again = spliceSpans(filled, twice.edits);
  assert.equal(again, filled, "a second pass changed the page");
  assert.equal(again.split("cheatsheet-helper:section").length - 1, 2, "the page carries two sections");
});

test("an unmarked page is answered at the end of its readable region, and refilled after", async () => {
  const bare = ["<html>", "<body>", "  <main>", "    <h1>Handbook</h1>", "  </main>", "</body>", "</html>", ""].join(
    "\n"
  );
  const once = await generateCheatsheet(SMALL, { output: "section", into: { html: bare, path: "g.html" } });
  assert.equal(once.edits.length, 1);
  assert.equal(once.edits[0].marked, false, "an unmarked page reported a marking");
  assert.match(once.findings.join("\n"), /nothing is marked with data-cheatsheet-section/);
  assert.match(once.findings.join("\n"), /the section goes at the end of <main>/);
  const filled = spliceSpans(bare, once.edits);
  assert.match(filled, /<h1>Handbook<\/h1>[\s\S]*cheatsheet-helper:section[\s\S]*<\/main>/);
  // The hard half of the unmarked route: it has no element to recognise, so the
  // signature is the only record that a section is already there. Without this
  // a run a day doubles its own output and nothing says so.
  const twice = await generateCheatsheet(SMALL, { output: "section", into: { html: filled, path: "g.html" } });
  assert.equal(spliceSpans(filled, twice.edits), filled, "the unmarked route is not repeatable");
  assert.match(twice.findings.join("\n"), /written over rather than added to/);

  // A page with neither of the three region elements is a fragment, and is read
  // as one rather than refused.
  const fragment = await generateCheatsheet(SMALL, { output: "section", into: { html: "<p>notes</p>\n" } });
  assert.equal(fragment.edits.length, 1);
  assert.match(fragment.findings.join("\n"), /carries none of <main>, <article>, <body>/);
});

test("an element holding somebody's markup is left exactly as they wrote it", async () => {
  const refusals = {
    content: hostPage(`<div ${CHEATSHEET_SECTION_MARKER}><p>mine</p></div>`),
    empty: hostPage(`<img ${CHEATSHEET_SECTION_MARKER}>`),
    unclosed: hostPage(`<div ${CHEATSHEET_SECTION_MARKER}><p>x</p>`),
    material: hostPage(`<div data-cheatsheet ${CHEATSHEET_SECTION_MARKER}></div>`),
  };
  for (const [reason, html] of Object.entries(refusals)) {
    const result = await generateCheatsheet(SMALL, { output: "section", into: { html, path: "p.html" } });
    assert.deepEqual(result.edits, [], `${reason} was written into`);
    const said = result.findings.join("\n");
    assert.ok(said.includes(INSERTION_REFUSALS[reason]), `${reason} got the wrong sentence:\n${said}`);
    assert.match(said, /none of them can be written into, so nothing was spliced/);
    // Nothing was written, so the page is the page: the refusal is the whole of
    // what happened.
    assert.equal(spliceSpans(html, result.edits), html);
  }
  // A marking inside a comment is not a marking, which is the one thing a scan
  // has to get right and the reason this reuses the scripted tool's.
  const commented = await generateCheatsheet(SMALL, {
    output: "section",
    into: { html: hostPage(`<!-- <div ${CHEATSHEET_SECTION_MARKER}></div> -->`) },
  });
  assert.equal(commented.edits[0].marked, false, "a commented-out marking was read as one");
});

test("a stray section is reported for what happened, not for what usually happens", async () => {
  // A page carrying one of this helper's own sections outside every marking, and
  // a marking it cannot write into. Both branches that report a stray reach the
  // same sentence, and the one that wrote nothing must not borrow the other's:
  // a finding reading "the section was written into the marked place instead"
  // beside an empty `edits` and a finding saying nothing was spliced tells a
  // caller the opposite of what happened.
  const older = [
    "    <!-- cheatsheet-helper:section -->",
    `    <section class="${SECTION_CLASS}"><h2>Older</h2></section>`,
    "    <!-- /cheatsheet-helper:section -->",
  ].join("\n");
  const refused = hostPage(`${older}\n    <div ${CHEATSHEET_SECTION_MARKER}><p>mine</p></div>`);
  const nothing = await generateCheatsheet(SMALL, { output: "section", into: { html: refused, path: "p.html" } });
  assert.deepEqual(nothing.edits, [], "an element holding somebody's markup was written into");
  const said = nothing.findings.join("\n");
  assert.match(said, /a section this helper wrote stands here/);
  assert.match(said, /nothing else was written - it is still the only one on the page/);
  assert.ok(
    !said.includes("the section was written into the marked place instead"),
    `nothing was spliced and the finding says otherwise:\n${said}`
  );
  // The same page with a marking that can be written into keeps the sentence it
  // earned, because there a second section really is on the page.
  const usable = hostPage(`${older}\n    <div ${CHEATSHEET_SECTION_MARKER}></div>`);
  const spliced = await generateCheatsheet(SMALL, { output: "section", into: { html: usable, path: "p.html" } });
  assert.equal(spliced.edits.length, 1);
  assert.match(spliced.findings.join("\n"), /the section was written into the marked place instead/);
});

test("a menu another generator filled is not this helper's to write over", async () => {
  const menu =
    '<!-- cheatsheet-site:menu --><a href="cheatsheets/all-cheatsheets.html">All Cheatsheets</a>' +
    "<!-- /cheatsheet-site:menu -->";
  const html = hostPage(
    `<nav data-cheatsheet-menu="page">${menu}</nav>\n    <div ${CHEATSHEET_SECTION_MARKER}></div>`
  );
  const result = await generateCheatsheet(SMALL, { output: "section", into: { html, path: "n.html" } });
  assert.equal(result.edits.length, 1, "the menu element was read as a section's place");
  const filled = spliceSpans(html, result.edits);
  assert.ok(filled.includes(menu), "the menu was written over");
  // The menu marker is a different attribute from the section marker, which the
  // scan tells apart by the character after the name it found.
  assert.deepEqual(
    insertionPoints(html).map((point) => point.tag),
    ["div"]
  );
});

test("the heading level a section is written under is the caller's, within reason", async () => {
  const html = hostPage();
  const third = await generateCheatsheet(SMALL, { output: "section", into: { html }, level: 3 });
  assert.match(third.edits[0].markup, /<h3>Reading a Folder<\/h3>/);
  // Rounded, defaulted and clamped, so a level no element name exists for never
  // reaches the markup.
  const silly = await generateCheatsheet(SMALL, { output: "section", into: { html }, level: 99 });
  assert.match(silly.edits[0].markup, /<h6>Reading a Folder<\/h6>/);
  const text = await generateCheatsheet(SMALL, { output: "section", into: { html }, level: "h3" });
  assert.match(text.edits[0].markup, /<h2>Reading a Folder<\/h2>/);
});

test("a section with no page to write into is refused before the source is read", async () => {
  // The option list rather than the composition, which is where `CHEATSHEET.md`
  // says this refusal is read. Asked at the composition it was the source that
  // decided the answer: a source carrying no sheet never reached the check, so
  // the same forgotten option came back a successful call with the findings
  // blaming a thin page.
  const noSheet = { html: "<main><figure><img src='chart.png' alt='a chart'></figure></main>" };
  await assert.rejects(
    () => generateCheatsheet(noSheet, { output: HOSTED_OUTPUT }),
    /writes into a page you already have, so it needs one/,
    "a source with no sheet in it swallowed the missing page"
  );
  // And nothing is fetched for it, which is what "before the source" buys a
  // caller who forgot the option.
  let fetched = 0;
  await assert.rejects(
    () =>
      generateCheatsheet("https://handbook.example.com/docs/configuration.html", {
        output: HOSTED_OUTPUT,
        fetch: async (...args) => {
          fetched += 1;
          return fixtureFetch()(...args);
        },
      }),
    /writes into a page you already have, so it needs one/
  );
  assert.equal(fetched, 0, "the page was read before the options were");
  clearSourceCache();
});

test("an option only one output reads is refused by the output that does not", async () => {
  await assert.rejects(
    () => generateCheatsheet(SMALL, { output: HOSTED_OUTPUT }),
    /writes into a page you already have, so it needs one/
  );
  await assert.rejects(
    () => generateCheatsheet(SMALL, { output: HOSTED_OUTPUT, into: { path: "a.html" } }),
    /writes into a page you already have, so it needs one/
  );
  for (const output of ["document", "svg", "page", "site"]) {
    await assert.rejects(
      () => generateCheatsheet(SMALL, { output, into: { html: "<p>a</p>" } }),
      /`options.into` is the page a section is written into/,
      `${output} accepted into`
    );
    await assert.rejects(
      () => generateCheatsheet(SMALL, { output, level: 3 }),
      /`options.level` is the heading level a section is written under/,
      `${output} accepted level`
    );
  }
});

test("the further outputs compose through the validator, like the SVG route", async () => {
  // A theme nothing could read, on each of the three. The reduction never sees
  // it, so a route that read it only at the composition would have carried it
  // into a successful call.
  for (const output of FURTHER_OUTPUTS) {
    await assert.rejects(
      () => generateCheatsheet(SMALL, { output, theme: { palette: { ink: "url(#paint)" } }, into: { html: "<p>a</p>" } }),
      /cheatsheet-helper/,
      `${output} composed under a theme nothing could read`
    );
  }
  // And a document the panel can never draw, handed straight to the fragment
  // route that the three are built on.
  await assert.rejects(
    () =>
      fragmentOf({
        title: "Too Many",
        seed: "too-many",
        sections: Array.from({ length: 40 }, (unused, index) => ({
          entries: [{ term: `t${index}`, description: "d" }],
        })),
      }),
    /rows/
  );
});

test("a source with no sheet in it composes nothing, and says which output asked", async () => {
  for (const output of FURTHER_OUTPUTS) {
    const result = await generateCheatsheet(
      { html: "<main><figure><img src='chart.png' alt='a chart'></figure></main>" },
      { output, ...(output === HOSTED_OUTPUT ? { into: { html: "<p>a</p>" } } : {}) }
    );
    assert.equal(result.document, null);
    assert.equal(result.render, null);
    assert.deepEqual(result.files, []);
    assert.deepEqual(result.edits, []);
    assert.match(result.findings.join("\n"), new RegExp("`" + output + "` was asked for"));
  }
});

test("nothing is written for an output whose whole subject is files", async () => {
  const before = readdirSync(root).sort();
  const html = hostPage();
  for (const output of FURTHER_OUTPUTS) {
    await generateCheatsheet(SMALL, { output, ...(output === HOSTED_OUTPUT ? { into: { html } } : {}) });
  }
  assert.deepEqual(readdirSync(root).sort(), before, "a call left something in the repository root");
  // The page markup is a function of its arguments and nothing else, which is
  // the property the whole of the above rests on.
  assert.equal(
    pageMarkup({ title: "A", generator: "g", url: null, body: ["<p>b</p>"] }),
    pageMarkup({ title: "A", generator: "g", url: null, body: ["<p>b</p>"] })
  );
});

test("the insertion point is the scripted tool's, read through the plugin", () => {
  const insert = helperPlugin().insert;
  assert.equal(insert.marker, CHEATSHEET_SECTION_MARKER);
  assert.equal(insert.sectionClass, SECTION_CLASS);
  assert.equal(insert.generator, "cheatsheet-helper");
  // The same functions the surface publishes, not copies of them. An identity
  // check rather than a behavioural one, because a copy that behaves the same
  // today is the thing this is guarding against.
  assert.equal(insert.signatureFor, signatureFor);
  assert.equal(insert.spliceSpans, spliceSpans);
  assert.deepEqual(insert.signatureFor("cheatsheet-helper", SECTION_NAME), {
    open: "<!-- cheatsheet-helper:section -->",
    close: "<!-- /cheatsheet-helper:section -->",
  });
  // And the act is frozen, like the models and the measurement beside it.
  assert.ok(Object.isFrozen(insert));
  // `sectionEdits` refuses a plugin that is not this one, like every other
  // published step: the insertion point is reached through the boundary too.
  assert.throws(
    () => sectionEdits({ title: "A" }, "<svg></svg>", { html: "<p>a</p>" }, { plugin: { insert: {} } }),
    /not the cheatsheet-models plugin/
  );
});
