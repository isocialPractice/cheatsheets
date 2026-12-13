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
  outputNamed,
  svgOf,
  OUTPUTS,
  PLANNED_OUTPUTS,
} from "../ai-helper/cheatsheet-helper/outputs.mjs";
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
  sizeForCap,
  CODE_FACE,
  RENDER_FORMATS,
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
  assert.deepEqual(OUTPUTS, ["document", "svg"]);
  assert.equal(outputNamed("document"), "document");
  assert.equal(outputNamed("svg"), "svg");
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
