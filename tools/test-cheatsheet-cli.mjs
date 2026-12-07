// Checks for `tools/cheatsheet.mjs`, the command line that composes a sheet and
// renders it to a media file.
//
// **The module is imported rather than spawned.** `run(argv)` returns what to
// print instead of printing it, which is what makes that possible: the cases
// below read a result object rather than parsing a stream, and one Node process
// composes every sheet it needs. A child process per case would also pay the
// composition cost again each time, and composing the whole catalog is one of
// the things checked here.
//
// What is split, and why:
//
// - **The flag parsing, the destination rule and the catalog lookup run
//   anywhere.** They are the parts a bare clone can hold the command to, and
//   they are the parts most likely to be got wrong - a refusal that reads as
//   "unknown flag", a render written where the social recipe will draft a post
//   from it.
// - **Anything that writes goes to `.tmp/`**, through `--out`, and the folder is
//   cleaned afterwards. Nothing in this file writes into `images/`: that is the
//   one destination the recipe watches, and a test that put a render there
//   would have the tool drafting a post for a file a test made up.
// - **The browser route is behind the same skip as every other browser file
//   here.** Playwright is looked for at run time by the raster layer itself, so
//   the cases below ask it rather than resolving a copy of their own.
//
// Run with: node --test tools/test-cheatsheet-cli.mjs
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { RENDER_EXTENSIONS } from "../api/cheatsheet/index.mjs";
import { MIN_PUBLISH_SCALE, resolveChromium } from "../api/cheatsheet/raster.mjs";
import { composeEach, destinationFor, findEntry, parseFlags, reportOfAll, run } from "./cheatsheet.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const scratch = join(root, ".tmp", "cheatsheet-cli-cases");
const manifest = JSON.parse(readFileSync(join(root, "cheatsheets.json"), "utf8"));
const source = readFileSync(join(root, "tools", "cheatsheet.mjs"), "utf8");

/** A sheet from each half of the catalog, so neither is the only one exercised. */
const RUNNABLE = "javascript/arrays/splicing-arrays";
const EMBEDDED = "html-css/html-apis/web-storage";

const { chromium, reason } = await resolveChromium();
const skip = chromium ? false : reason;

after(async () => {
  await rm(scratch, { recursive: true, force: true });
});

/** Whether a path is there at all. */
const exists = (path) =>
  stat(path).then(
    () => true,
    () => false
  );

// ## The flags
//
// No composition, no disk: these are the cases a clone with nothing installed
// runs, and they cover the two mistakes that are expensive to make.

test("a flag the specification names and the layer cannot do yet is refused by name", () => {
  // Accepted and ignored is the one outcome worse than either: a caller would
  // believe a sheet had been composed from a payload it had not. The message
  // says where the missing piece is queued, so the refusal is a pointer rather
  // than a wall.
  //
  // `--layout` was here beside `--script` until 2026.10.29, when the layout
  // model landed and the flag was opened. One of the pair being gone is the
  // point of the case below it.
  assert.throws(
    () => parseFlags(["--generate", RUNNABLE, "--script", "something"]),
    (error) => {
      assert.match(error.message, /--script is not implemented yet/);
      assert.match(error.message, /Implement Cheatsheet API/);
      return true;
    },
    "--script was not refused"
  );
});

test("and --layout is a flag this command takes now, rather than one it refuses", () => {
  // The flag the layout model was queued to satisfy. It is tested here as a
  // parse, with no composition behind it, because that is the half a clone
  // with nothing installed can run - what it composes to is
  // `tools/test-sheet-models.mjs`'s.
  assert.equal(parseFlags(["--generate", RUNNABLE, "--layout", "sheet"]).layout, "sheet");
  assert.throws(() => parseFlags(["--layout"]), /--layout needs a value/);
  assert.doesNotMatch(source, /"--layout":/, "--layout is still listed among the flags refused by name");
});

test("a value flag with nothing after it says which flag it was", () => {
  assert.throws(() => parseFlags(["--generate"]), /--generate needs a value/);
  assert.throws(() => parseFlags(["--format", "--json"]), /--format needs a value/);
});

test("the switches take no value, so a slug after one is the positional", () => {
  // `--check <slug>` is the shape the specification writes, and it only works
  // if `--check` does not swallow the slug as its own value.
  const flags = parseFlags(["--check", RUNNABLE, "--json"]);
  assert.equal(flags.check, true);
  assert.equal(flags.slug, RUNNABLE);
  assert.equal(flags.json, true);
});

test("and a second positional is an error rather than the last one winning", () => {
  assert.throws(() => parseFlags(["--check", RUNNABLE, EMBEDDED]), /is a second slug/);
});

test("`-` is a value and not a flag, so --out - reaches standard output", () => {
  assert.equal(parseFlags(["--out", "-"]).out, "-");
});

test("a flag this command does not take is refused rather than collected and ignored", () => {
  // The same fault `--layout` is refused for, reached by a shorter road. A
  // typo was taken, dropped into the flags object and never read again, so
  // `--fomat webp` rendered the default format and `--output` left the
  // destination at its default - which for a publishable render is
  // `images/<id>/sheet.<ext>`, the one place the social recipe drafts a post
  // from. Both report success.
  for (const typo of ["--fomat", "--output", "--maxbytes", "--renderrer"]) {
    assert.throws(
      () => parseFlags(["--generate", RUNNABLE, typo, "webp"]),
      new RegExp(`${typo} is not a flag this command takes`),
      `${typo} was accepted`
    );
  }
  // And every flag the usage block names still parses, so the new list is a
  // guard rather than a second place to keep the command's own vocabulary -
  // a flag documented and refused is the way this fix could go wrong.
  const documented = [...source.matchAll(/^ {2}(--[a-z-]+)/gm)].map((match) => match[1]);
  assert.ok(documented.length >= 12, `read ${documented.length} flags out of the usage block`);
  for (const flag of documented) {
    assert.doesNotThrow(() => parseFlags([flag, "x"]), `${flag} is documented and refused`);
  }
});

test("a format or renderer named after an Object property is not one", async () => {
  // `FORMATS` and `RENDERERS` are object literals, so an unguarded lookup
  // answers for every key on `Object.prototype` too. `--format constructor`
  // got past the guard, drew SVG because the entry it found had no `raster`,
  // and reported `publishable: yes` for bytes bound for `sheet.undefined` in
  // the publishable destination.
  for (const key of ["constructor", "__proto__"]) {
    await assert.rejects(
      run(["--generate", RUNNABLE, "--format", key, "--dry-run"]),
      /is not a format this command writes/,
      `--format ${key} was taken for a format`
    );
    await assert.rejects(
      run(["--generate", RUNNABLE, "--renderer", key, "--format", "webp", "--dry-run"]),
      /is not a renderer/,
      `--renderer ${key} was taken for a renderer`
    );
  }
});

// ## The catalog lookup

test("a slug is found by its manifest id and by its folder path", () => {
  const entries = manifest.categories.flatMap((category) => category.cheatsheets);
  assert.equal(findEntry(entries, RUNNABLE).id, RUNNABLE);
  // What a person has in their shell after a `cd`, separators and all.
  assert.equal(findEntry(entries, RUNNABLE.split("/").join(sep)).id, RUNNABLE);
  assert.equal(findEntry(entries, `${RUNNABLE}/`).id, RUNNABLE);
});

test("and a slug that names nothing suggests what it might have meant", () => {
  const entries = manifest.categories.flatMap((category) => category.cheatsheets);
  assert.throws(
    () => findEntry(entries, "splicing-arrays"),
    (error) => {
      assert.match(error.message, /no cheatsheet is named/);
      assert.match(error.message, /javascript\/arrays\/splicing-arrays/);
      return true;
    }
  );
  assert.throws(() => findEntry(entries, "nothing-like-this"), /Run `--list`/);
});

// ## Where a render is written
//
// The rule the social recipe depends on, held directly. Everything below reads
// `destinationFor`, which is exported for exactly this: the alternative is
// asserting it by writing files beside real cheatsheets, which is the one place
// a test must not write.

test("a publishable render goes to images/<id>/, the one path the recipe posts from", () => {
  // `images/<id>/` rather than the cheatsheet's own folder, since 2026.12.07.
  // The run that posts a sheet every morning was already passing
  // `--out images/<id>/` to move it off the default, which left the default
  // naming a second publishable path for the same sheet - one the recipe would
  // draft a second post from, under another path, the moment a caller forgot
  // the flag.
  const entry = { id: EMBEDDED, path: EMBEDDED };
  const { path, stdout } = destinationFor({
    entry,
    format: { raster: true, ext: "webp" },
    out: undefined,
    publishable: true,
  });
  assert.equal(stdout, false);
  assert.equal(path, join(root, "images", ...EMBEDDED.split("/"), "sheet.webp"));
  // And it is not where it used to be, which is the half a path assertion on
  // its own would still pass if the rule had simply gained a prefix somewhere.
  assert.notEqual(path, join(root, ...EMBEDDED.split("/"), "sheet.webp"));
});

test("and the folder is still what decides whether there is one at all", () => {
  // `folder: null` is a document read by path. It has no id in the catalog, so
  // there is no `images/<id>/` for it to be published from, whatever the
  // renderer managed.
  const { path } = destinationFor({
    entry: { id: "off-catalog-sheet", path: undefined, folder: null },
    format: { raster: true, ext: "webp" },
    out: undefined,
    publishable: true,
  });
  assert.equal(path.slice(root.length + 1).split(sep)[0], ".tmp");
});

test("and an unpublishable one goes to .tmp/, which the recipe cannot see into", () => {
  // The whole reason the rule exists: `**/*.{jpg,webp}` across the working tree
  // would draft a post from a built-in-alphabet render, which shows a reader a
  // typeface the page never uses.
  const { path } = destinationFor({
    entry: { id: EMBEDDED, path: EMBEDDED },
    format: { raster: true, ext: "webp" },
    out: undefined,
    publishable: false,
  });
  const where = path.slice(root.length + 1).split(sep);
  assert.equal(where[0], ".tmp");
  // Named by slug, because the folder is flat and two sheets would otherwise
  // overwrite each other's render.
  assert.match(where[1], /^html-css\.html-apis\.web-storage\./);
});

test("--out names a file by its extension and a directory by the lack of one", () => {
  const entry = { id: EMBEDDED, path: EMBEDDED };
  const format = { raster: true, ext: "webp" };
  const asFile = destinationFor({ entry, format, out: ".tmp/one.webp", publishable: true });
  assert.equal(asFile.path, join(root, ".tmp", "one.webp"));
  for (const given of [".tmp/here", ".tmp/here/"]) {
    const asDirectory = destinationFor({ entry, format, out: given, publishable: true });
    assert.equal(asDirectory.path, join(root, ".tmp", "here", "sheet.webp"), given);
  }
  assert.deepEqual(destinationFor({ entry, format, out: "-", publishable: true }), {
    path: "-",
    stdout: true,
  });
});

test("and a dot directory is a directory, not a file with a long extension", () => {
  // `.tmp` ends in `.tmp`, so the extension test matched it and `--out .tmp` -
  // the example the rule is written around, and the folder this command sends
  // every unpublishable render to - resolved to the folder itself and failed
  // the write with `EISDIR`. The leading dots come off the last segment before
  // the extension is looked for.
  const entry = { id: EMBEDDED, path: EMBEDDED };
  const format = { raster: true, ext: "webp" };
  for (const given of [".tmp", ".tmp/", ".tmp/.staging"]) {
    const { path } = destinationFor({ entry, format, out: given, publishable: false });
    assert.equal(path, join(root, given.replace(/\/$/, "").split("/").join(sep), "sheet.webp"), given);
  }
  // And a dotfile that does carry an extension is still a file.
  assert.equal(
    destinationFor({ entry, format, out: ".tmp/.hidden.webp", publishable: false }).path,
    join(root, ".tmp", ".hidden.webp")
  );
});

test("and --out is obeyed whether or not the render may be published", () => {
  // A thumbnail and a geometry target are both legitimate, so the destination
  // is the caller's to name. What is not the caller's is the default.
  const entry = { id: EMBEDDED, path: EMBEDDED };
  const format = { raster: true, ext: "png" };
  for (const publishable of [true, false]) {
    assert.equal(
      destinationFor({ entry, format, out: ".tmp/forced.png", publishable }).path,
      join(root, ".tmp", "forced.png")
    );
  }
});

// ## The preset

test("every raster default is the preset in CONTRIBUTING.md rather than a figure chosen here", () => {
  // Read off the document, so a preset changed there and not here is a failure
  // rather than a drift nobody notices. The scale is the one that matters: a
  // literal 2 is the misreading `api/cheatsheet/raster.mjs` warns about, and
  // would ask for a 7200 square image.
  const contributing = readFileSync(join(root, "CONTRIBUTING.md"), "utf8");
  const preset = contributing.slice(contributing.indexOf("### The preset a render is written at"));
  const stated = preset.slice(0, preset.indexOf("\n## "));
  assert.match(stated, /\| Quality \| 80 \|/);
  assert.match(stated, /\| Long edge \| 1400 px/);
  assert.match(stated, /\| Target weight \| 200 KB \|/);
  assert.match(stated, /\| Hard cap \| 300 KB \|/);

  assert.match(source, /quality: 80,/);
  assert.match(source, /longEdge: 1400,/);
  assert.match(source, /targetBytes: 200 \* 1024,/);
  assert.match(source, /capBytes: 300 \* 1024,/);
  // Derived from the long edge rather than written twice.
  assert.match(source, /PRESET\.longEdge \/ CANVAS_EDGE/);
  assert.doesNotMatch(source, /scale,\s*2\b/);
});

test("and the preset's long edge clears the floor under which the code face greys out", () => {
  assert.ok(
    1400 / 3600 > MIN_PUBLISH_SCALE,
    `the preset's scale of ${(1400 / 3600).toFixed(4)} is under the ${MIN_PUBLISH_SCALE.toFixed(4)} floor`
  );
});

// ## What the five commands report

test("--list names every cheatsheet in the catalog, with its kind", async () => {
  const { exit, json } = await run(["--list", "--json"]);
  assert.equal(exit, 0);
  const expected = manifest.categories.flatMap((category) => category.cheatsheets);
  assert.equal(json.count, expected.length);
  assert.deepEqual(
    json.cheatsheets.map((entry) => entry.id),
    expected.map((entry) => entry.id)
  );
  for (const entry of json.cheatsheets) {
    assert.ok(["run", "read", "embed", "none"].includes(entry.kind), `${entry.id} has kind ${entry.kind}`);
  }
});

test("--check composes the whole catalog and reports it clean", async () => {
  // The one invocation worth having: "does anything no longer compose clean" is
  // the question a person asks, and asking it per sheet is 28 calls. It is also
  // the only case here that exercises the composition of every committed
  // document.
  const { exit, json } = await run(["--check", "--json"]);
  assert.equal(json.checked, manifest.categories.flatMap((category) => category.cheatsheets).length);
  const faults = json.cheatsheets.filter(
    (sheet) => !sheet.codeFits || !sheet.runsFit || !sheet.contrastHolds
  );
  assert.deepEqual(faults.map((sheet) => sheet.id), [], "these sheets no longer compose clean");
  assert.equal(json.clean, true);
  assert.equal(exit, 0);
});

test("and a named slug checks that sheet alone", async () => {
  const { json } = await run(["--check", EMBEDDED, "--json"]);
  assert.equal(json.checked, 1);
  assert.equal(json.cheatsheets[0].id, EMBEDDED);
});

test("--all plans every cheatsheet in the catalog, in the order the catalog lists them", async () => {
  const { exit, json } = await run(["--all", "--dry-run", "--json"]);
  assert.equal(exit, 0);
  assert.equal(json.command, "generate-all");
  const expected = manifest.categories.flatMap((category) => category.cheatsheets);
  assert.equal(json.composed, expected.length);
  assert.deepEqual(
    json.cheatsheets.map((one) => one.id),
    expected.map((one) => one.id)
  );
  assert.equal(json.failed, 0, "a committed sheet.json no longer composes");
  // A dry run writes nothing and says so in both halves of the report: the
  // count, and the per sheet field that names the destination.
  assert.equal(json.written, 0);
  assert.equal(json.dryRun, true);
  for (const one of json.cheatsheets) {
    assert.equal(one.written, null, `${one.id} reports a write on a dry run`);
    assert.ok(one.wouldWrite.endsWith(`sheet.${json.format}`), `${one.id} would write ${one.wouldWrite}`);
  }
});

test("and composes each of them exactly as --generate of that slug would", async () => {
  // The claim that makes `--all` one command rather than two: it is
  // `compose` then `renderSubject` with one settings object, which is the path
  // a single `--generate` takes - so every sheet's seed, weight, route and
  // destination has to agree with what that slug reports on its own. The whole
  // catalog rather than a sample, because this is the only case that holds the
  // two paths together and a sample would hold them for one sheet.
  const batch = (await run(["--all", "--dry-run", "--json"])).json;
  for (const one of batch.cheatsheets) {
    const alone = (await run(["--generate", one.id, "--dry-run", "--json"])).json;
    assert.deepEqual(
      {
        seed: one.seed,
        bytes: one.bytes,
        renderer: one.renderer,
        publishable: one.publishable,
        wouldWrite: one.wouldWrite,
        notes: one.notes,
      },
      {
        seed: alone.seed,
        bytes: alone.bytes,
        renderer: alone.renderer,
        publishable: alone.publishable,
        wouldWrite: alone.wouldWrite,
        notes: alone.notes,
      },
      `--all and --generate ${one.id} do not agree`
    );
  }
});

test("a sheet that cannot be composed is reported against its id, and the rest still run", async () => {
  // Supplied rather than found, because every committed document composes.
  // Supplied through `composeEach` rather than by moving a committed
  // `sheet.json` aside, because `node --test` runs this file in parallel with
  // three others that read those documents - the first draft of this case did
  // move one, and all three failed with ENOENT on the file it had moved.
  //
  // The entry names a folder under the scratch directory that holds no
  // `sheet.json`, which is exactly what a catalog entry pointing at a folder
  // somebody has not written yet looks like.
  const missing = "cheatsheet-cli-cases/not-written-yet";
  const result = await composeEach(
    [
      { id: RUNNABLE, path: RUNNABLE },
      { id: missing, path: `.tmp/${missing}` },
      { id: EMBEDDED, path: EMBEDDED },
    ],
    parseFlags(["--dry-run"])
  );
  assert.equal(result.composed, 3);
  assert.equal(result.failed, 1);
  assert.deepEqual(
    result.cheatsheets.filter((one) => one.error !== undefined).map((one) => one.id),
    [missing]
  );
  // The two around it still composed, which is the half an exit code hides.
  for (const id of [RUNNABLE, EMBEDDED]) {
    const one = result.cheatsheets.find((each) => each.id === id);
    assert.equal(one.error, undefined, `${id} failed as well`);
    assert.ok(one.wouldWrite.endsWith("sheet.svg"), `${id} would write ${one.wouldWrite}`);
  }
  // And the report names the failure rather than burying it in a count.
  const text = reportOfAll(result);
  assert.match(text, new RegExp(`^FAIL ${missing.replace(/\//g, "\\/")}$`, "m"));
  assert.match(text, /^3 composed as svg, 2 to write, 1 failed/m);
});

test("--all refuses the flags that mean one sheet, rather than picking a meaning", async () => {
  const refused = [
    [["--all", "--out", join(scratch, "x")], /--out names one destination/],
    [["--all", "--seed", "1"], /--seed is one document's seed/],
    [["--all", "--data-only"], /--data-only emits one document/],
    [["--all", "--generate", RUNNABLE], /--all is every cheatsheet in the catalog/],
    [["--all", RUNNABLE], /--all is every cheatsheet in the catalog/],
    [["--all", "--check"], /--check reads the catalog and --all writes it/],
    [["--all", "--list"], /--list reads the catalog and --all writes it/],
  ];
  for (const [argv, message] of refused) {
    await assert.rejects(() => run(argv), message, `${argv.join(" ")} was accepted`);
  }
  // And the document route refuses it from its own side, where the other two
  // catalog commands are already refused.
  await assert.rejects(
    () => run(["--document", join(root, "tools", "fixtures", "sheet.formats.json"), "--all"]),
    /--all reads the catalog, and --document is a file outside it/
  );
});

test("--data-only emits the document and what the composition chose, and writes nothing", async () => {
  const before = await exists(join(root, ...RUNNABLE.split("/"), "sheet.svg"));
  const { json } = await run(["--generate", RUNNABLE, "--data-only"]);
  assert.equal(json.command, "data-only");
  assert.equal(json.id, RUNNABLE);
  // Said in the output rather than only in the header, because the two shapes
  // are alternatives rather than a sequence: a consumer reading `code` or
  // `sections` out of the document below should not have to probe for which.
  assert.equal(json.shape, "compact");
  assert.equal(typeof json.document.title, "string");
  assert.ok(Array.isArray(json.document.code));
  assert.equal(typeof json.variation.seed, "number");
  // And which layout answered, so a consumer reading the geometry out of the
  // variation knows what grid it was composed on.
  assert.equal(json.layout, "sheet");
  assert.equal(await exists(join(root, ...RUNNABLE.split("/"), "sheet.svg")), before);
});

// ## The document route
//
// `--document <path>` is the half of this command that is not about the
// catalog: a JSON document anywhere, composed and rendered the same way a slug
// is. The acceptance question the roadmap item asks is the one in the second
// case below - whether a document read from a file reports the same fields as
// one read from the catalog - because a consumer of `--json` that has to branch
// on which flag was typed is a consumer that will branch wrongly.

/** Writes a document into the scratch folder and gives back its repository relative path. */
async function documentFile(name, document) {
  await mkdir(scratch, { recursive: true });
  await writeFile(join(scratch, name), JSON.stringify(document), "utf8");
  return `./.tmp/cheatsheet-cli-cases/${name}`;
}

/** A document that is deliberately not in `cheatsheets.json`. */
const OFF_CATALOG = {
  title: "Off Catalog Sheet",
  subtitle: "A document nobody indexed",
  language: "javascript",
  seed: "off-catalog",
  code: Array.from({ length: 18 }, (_, index) => ({
    text: `console.log(items.at(${index}));`,
    role: index % 4 === 3 ? "comment" : "plain",
  })),
};

test("--document composes a JSON document that is not in the catalog at all", async () => {
  // The gap this flag closed. Every route in was a slug until 2026.11.01, so a
  // document that `tools/build-manifest.mjs` had never seen could not be
  // rendered by this command at any format.
  const path = await documentFile("off-catalog.json", OFF_CATALOG);
  const { json } = await run(["--document", path, "--data-only"]);
  assert.equal(json.command, "data-only");
  assert.equal(json.source, "document");
  // The id is the title slugged, which is the same derivation `filenameFor`
  // uses, so the name in the report and the name on disk agree.
  assert.equal(json.id, "off-catalog-sheet");
  assert.match(json.path, /off-catalog\.json$/);
  assert.equal(json.shape, "compact");
  assert.equal(json.document.title, OFF_CATALOG.title);
  // And it really is off the catalog, or the case proves nothing.
  const catalogued = manifest.categories.flatMap((category) => category.cheatsheets);
  assert.equal(
    catalogued.some((sheet) => sheet.id === json.id || sheet.title === OFF_CATALOG.title),
    false,
    "the document under test turns out to be in the catalog"
  );
});

test("and reports the same fields a catalog slug does, which is what makes --json parsable", async () => {
  // The acceptance check for the data only mode. Both routes answer the same
  // question and a reader should not have to know which flag was typed to read
  // the answer: `source` is what says which, and it is a field rather than a
  // shape change for exactly that reason.
  const path = await documentFile("parity.json", OFF_CATALOG);
  const fromCatalog = await run(["--generate", RUNNABLE, "--data-only"]);
  const fromFile = await run(["--document", path, "--data-only"]);
  assert.deepEqual(Object.keys(fromFile.json), Object.keys(fromCatalog.json));
  assert.equal(fromCatalog.json.source, "catalog");
  assert.equal(fromFile.json.source, "document");
  // And the fields whose meaning the two share really do carry the same kinds
  // of value, so the parity is more than a key list.
  for (const field of ["command", "shape", "theme", "layout"]) {
    assert.equal(fromFile.json[field], fromCatalog.json[field], field);
  }
  for (const field of ["id", "path", "document", "variation"]) {
    assert.equal(typeof fromFile.json[field], typeof fromCatalog.json[field], field);
  }
  // `path` means the cheatsheet's folder on one route and the file on the
  // other, which is the one difference and the reason `source` is published.
  assert.equal(fromCatalog.json.path, RUNNABLE);
  assert.match(fromFile.json.path, /\.json$/);
});

test("a formal document goes through the same flag, and says which shape it was", async () => {
  // The two shapes are alternatives rather than a field and its replacement,
  // per `api/cheatsheet/document.mjs`, so the flag has to take either and the
  // report has to say which arrived.
  const path = await documentFile("formal.json", {
    title: "Array Methods",
    subtitle: "Reach for these first",
    sections: [
      {
        title: "Removing elements",
        entries: [
          { term: "splice", signature: "splice(start, count)", description: "Removes in place." },
          { term: "slice", signature: "slice(start, end)", description: "Copies a range." },
        ],
      },
    ],
  });
  const { json } = await run(["--document", path, "--data-only"]);
  assert.equal(json.shape, "formal");
  assert.equal(json.id, "array-methods");
  assert.ok(Array.isArray(json.document.sections));
});

test("a document render goes to .tmp/ even when it is publishable, having no folder of its own", async () => {
  // The destination rule is a catalog fact: the folder a publishable render
  // lands in is where a `sheet.json` lives and where the social recipe looks.
  // A document named by path is in neither, so it takes the `.tmp/` route and
  // `--out` is the way to put one anywhere else.
  const path = await documentFile("destination.json", OFF_CATALOG);
  const { json } = await run(["--document", path, "--dry-run", "--json"]);
  assert.equal(json.publishable, true, "an SVG is publishable, so the diversion is the rule and not the floor");
  assert.equal(json.wouldWrite, ".tmp/off-catalog-sheet.sheet.svg");
  assert.equal(json.source, "document");

  // And `--out` is obeyed on this route exactly as on the other.
  const out = join(scratch, "document-out");
  const named = await run(["--document", path, "--out", out, "--json"]);
  assert.match(named.json.written, /document-out\/sheet\.svg$/);
  assert.equal(await exists(join(out, "sheet.svg")), true);
});

test("--document and --generate are refused together rather than one winning silently", async () => {
  const path = await documentFile("refusals.json", OFF_CATALOG);
  await assert.rejects(
    () => run(["--document", path, "--generate", RUNNABLE]),
    /name the sheet two different ways/
  );
  // A bare slug is the same mistake written shorter.
  await assert.rejects(() => run(["--document", path, RUNNABLE]), /name the sheet two different ways/);
  // `--list` and `--check` are questions about the catalog, and a document read
  // by path is not in it, so neither pairing has an answer to give.
  await assert.rejects(() => run(["--document", path, "--list"]), /--list reads the catalog/);
  await assert.rejects(() => run(["--document", path, "--check"]), /--check reads the catalog/);
});

test("and a document that is not one is refused by the reader rather than composed", async () => {
  // The refusals are `readDocumentFile`'s, reached through the flag, so the
  // command gains the layer's messages instead of a second set of its own.
  const broken = await documentFile("no-title.json", { subtitle: "nothing above it", code: [] });
  await assert.rejects(() => run(["--document", broken, "--data-only"]), /document\.title: must be a string/);
  await assert.rejects(
    () => run(["--document", "./.tmp/cheatsheet-cli-cases/nope.yaml", "--data-only"]),
    /YAML needs a parser/
  );
  await assert.rejects(
    () => run(["--document", `./${RUNNABLE}`, "--data-only"]),
    (error) => {
      assert.match(error.message, /is a folder/);
      assert.match(error.message, /--generate/);
      return true;
    },
    "a folder was taken for a document"
  );
});

test("--layout names the recorded composition, or a file, and refuses anything else", async () => {
  const { json } = await run(["--generate", RUNNABLE, "--layout", "sheet", "--data-only"]);
  assert.equal(json.layout, "sheet");
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--layout", "wide", "--data-only"]),
    /is not a layout this repository records/
  );
  // A path that is not there is a different failure from a name that is not
  // recorded, and both have to say which they were: a reader who mistyped a
  // path should not be told their path is not a recorded name.
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--layout", ".tmp/no-such.layout.json", "--data-only"]),
    /could not be read/
  );
  // Including a path written the way this platform writes one. A separator is
  // what tells a path from a name here, and a Windows path carrying no
  // extension has only the backslash to say so - `--theme` has always read it
  // that way, and the two flags are documented as the same shape.
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--layout", "C:\\no-such\\layout", "--data-only"]),
    /could not be read/
  );
});

test("--theme reads a theme, and a partial one is a whole answer", async () => {
  // The flag used to parse its file into `composeSheet`'s `options.language`,
  // which meant a caller who wanted one colour moved had to hand over every
  // coordinate on the sheet. That option is gone, and a theme file may be
  // partial, so the smallest file that says what was wanted is a valid one.
  await mkdir(scratch, { recursive: true });
  /** Writes a theme file and gives back the repository relative path to it. */
  const themeFile = async (name, theme) => {
    await writeFile(join(scratch, name), JSON.stringify(theme), "utf8");
    return `./.tmp/cheatsheet-cli-cases/${name}`;
  };

  const amber = await themeFile("amber.theme.json", { name: "amber", colors: { green: "#E8833A" } });
  const { json } = await run(["--generate", RUNNABLE, "--theme", amber, "--data-only"]);
  assert.equal(json.theme, amber);
  assert.equal(json.command, "data-only");

  // A partial naming a field wrongly is still refused, by path, which is what
  // the merge happening before the validation rather than instead of it buys.
  const typo = await themeFile("typo.theme.json", { colours: { green: "#E8833A" } });
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--theme", typo, "--data-only"]),
    /theme\.colours: is not a field/
  );

  // And a theme whose type cannot be read on the grounds the layout pairs it
  // with is refused before anything is composed.
  const pale = await themeFile("pale.theme.json", { name: "pale", colors: { heading: "#D8D8D8" } });
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--theme", pale, "--data-only"]),
    /the "pale" theme sets 3 runs under the 4.5:1 text floor/
  );
});

test("--dry-run names the file it would write and leaves the disk alone", async () => {
  const out = join(scratch, "dry");
  const { json } = await run(["--generate", RUNNABLE, "--out", out, "--dry-run", "--json"]);
  assert.equal(json.written, null);
  assert.match(json.wouldWrite, /dry\/sheet\.svg$/);
  assert.equal(await exists(join(out, "sheet.svg")), false);
});

// ## The SVG route, which needs no renderer

test("the SVG route writes the composition's own markup", async () => {
  const out = join(scratch, "vector", "sheet.svg");
  const { json } = await run(["--generate", RUNNABLE, "--out", out, "--json"]);
  assert.equal(json.format, "svg");
  assert.equal(json.renderer, "composition");
  assert.equal(json.scale, null, "an SVG has no device pixels to scale");
  assert.equal(json.publishable, true, "the vector is the face the page draws, so it may be published");
  const markup = await readFile(out, "utf8");
  assert.match(markup, /^<\?xml /);
  assert.match(markup, /<svg /);
});

test("and says a renderer has no effect on it rather than pretending one drew it", async () => {
  // `--format svg --renderer browser` is a reasonable thing to type and means
  // nothing. Reporting the browser as the renderer would be a lie about which
  // alphabet made the file, which is the one thing `--renderer auto` exists to
  // report honestly.
  const { json } = await run([
    "--generate",
    RUNNABLE,
    "--renderer",
    "builtin",
    "--out",
    join(scratch, "ignored.svg"),
    "--json",
  ]);
  assert.equal(json.renderer, "composition");
  assert.ok(
    json.notes.some((note) => note.includes("has no effect on SVG")),
    `the notes were ${JSON.stringify(json.notes)}`
  );
});

test("the same seed renders the same bytes, which is what a seed is for", async () => {
  const first = join(scratch, "seeded-a.svg");
  const second = join(scratch, "seeded-b.svg");
  await run(["--generate", RUNNABLE, "--seed", "a-fixed-seed", "--out", first]);
  await run(["--generate", RUNNABLE, "--seed", "a-fixed-seed", "--out", second]);
  assert.equal(await readFile(first, "utf8"), await readFile(second, "utf8"));

  const other = join(scratch, "seeded-c.svg");
  await run(["--generate", RUNNABLE, "--seed", "a-different-seed", "--out", other]);
  assert.notEqual(
    await readFile(first, "utf8"),
    await readFile(other, "utf8"),
    "two seeds produced the same composition, so the seed reaches nothing"
  );
});

// ## The formats and the themes it refuses

test("a format with no consumer here is refused, not substituted", async () => {
  // A caller who writes `sheet.gif` and receives a PNG has a file that lies
  // about itself.
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--format", "gif", "--dry-run"]),
    /not a format this command writes/
  );
});

test("`jpg` on the way in is `jpeg` on the way to the encoder, and `jpg` on disk", { skip }, async () => {
  // The extension and the codec name differ, and the social recipe watches the
  // extension: a file called `sheet.jpeg` matches none of `**/*.{jpg,webp}`.
  //
  // Held at both ends rather than against the source text of the format table,
  // which is where this was asserted until the table's field was renamed on
  // 2026.10.31 and a passing test went red over a property that had not moved.
  // The published surface names the codec, and a written file names the file.
  assert.equal(RENDER_EXTENSIONS.jpeg, "jpg");

  await mkdir(scratch, { recursive: true });
  const { json } = await run([
    "--generate",
    RUNNABLE,
    "--format",
    "jpg",
    "--renderer",
    "browser",
    "--scale",
    "0.1",
    "--out",
    scratch,
    "--json",
  ]);
  assert.equal(json.format, "jpg");
  assert.match(json.written, /\.jpg$/);
  // And the bytes really are JPEG, which is the half a name could lie about.
  const bytes = await readFile(join(scratch, "sheet.jpg"));
  assert.deepEqual([bytes[0], bytes[1]], [0xff, 0xd8], "the file does not open with the JPEG marker");
});

test("a renderer that is not one of the three is refused", async () => {
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--renderer", "imagemagick", "--dry-run"]),
    /is not a renderer/
  );
});

test("a theme name that is not recorded says what is, rather than falling back to it", async () => {
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--theme", "midnight", "--dry-run"]),
    /not a theme this repository records/
  );
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--theme", "./nowhere.json", "--dry-run"]),
    /could not be read/
  );
});

test("a scale or quality that is not a number names the flag it came from", async () => {
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--format", "png", "--scale", "big", "--dry-run"]),
    /--scale takes a number/
  );
  await assert.rejects(
    () => run(["--generate", RUNNABLE, "--format", "png", "--quality", "best", "--dry-run"]),
    /--quality takes a number/
  );
});

// ## The raster routes

test("the built-in route comes back unpublishable, and so is not written into images/", { skip }, async () => {
  const { json } = await run([
    "--generate",
    EMBEDDED,
    "--format",
    "png",
    "--renderer",
    "builtin",
    "--dry-run",
    "--json",
  ]);
  assert.equal(json.renderer, "builtin");
  assert.equal(json.publishable, false);
  // The destination, which is the half that matters: this file must not be
  // where the social recipe looks.
  assert.match(json.wouldWrite, /^\.tmp\//);
  assert.ok(
    json.notes.some((note) => note.includes("single stroke alphabet")),
    "the report does not say which alphabet drew it"
  );
});

test("the browser route draws in the face the design language measured", { skip }, async () => {
  const out = join(scratch, "raster", "sheet.webp");
  const { json } = await run([
    "--generate",
    EMBEDDED,
    "--format",
    "webp",
    "--renderer",
    "browser",
    "--out",
    out,
    "--json",
  ]);
  assert.equal(json.renderer, "browser");
  assert.equal(json.publishable, true);
  // The preset's long edge, applied: 1400 of the canvas's 3600.
  assert.deepEqual(json.pixels, { width: 1400, height: 1400 });
  const bytes = await readFile(out);
  // Actually a WebP, rather than a PNG wearing the extension.
  assert.equal(Buffer.from(bytes.subarray(0, 4)).toString("latin1"), "RIFF");
  assert.equal(Buffer.from(bytes.subarray(8, 12)).toString("latin1"), "WEBP");
  assert.equal(bytes.byteLength, json.bytes);
});

test("and a publishable one is reported at images/<id>/, end to end", { skip }, async () => {
  // The unit case above holds `destinationFor`; this holds the whole command
  // through it, because the rule the social recipe reads is the one the command
  // prints. `--dry-run` writes nothing, so the assertion is on `wouldWrite`.
  const { json } = await run(["--generate", EMBEDDED, "--format", "webp", "--dry-run", "--json"]);
  assert.equal(json.publishable, true);
  assert.equal(json.wouldWrite, `images/${EMBEDDED}/sheet.webp`);
  assert.equal(json.written, null);
});

test("and lands inside the preset's weight target without being asked to", { skip }, async () => {
  // The figures in `CONTRIBUTING.md` were measured at this preset, so a render
  // at the defaults should need no tuning. A sheet over the 200 KB target is
  // reported and still publishable; one over the 300 KB cap is not.
  const { json } = await run(["--generate", EMBEDDED, "--format", "webp", "--dry-run", "--json"]);
  assert.ok(
    json.bytes < 200 * 1024,
    `${(json.bytes / 1024).toFixed(1)} KB is over the preset's own target at the preset's own settings`
  );
});

test("a render over the weight cap is marked unpublishable and diverted", { skip }, async () => {
  // Forced with `--max-bytes` rather than by finding a sheet heavy enough: the
  // rule is about the cap, not about any one sheet, and the catalog is meant to
  // stay inside it.
  const { json } = await run([
    "--generate",
    EMBEDDED,
    "--format",
    "webp",
    "--max-bytes",
    "1024",
    "--dry-run",
    "--json",
  ]);
  assert.equal(json.publishable, false);
  assert.match(json.wouldWrite, /^\.tmp\//);
  assert.ok(
    json.notes.some((note) => note.includes("over the 1.0 KB")),
    `the notes were ${JSON.stringify(json.notes)}`
  );
});

test("a raster under the publish floor is produced, marked and diverted", { skip }, async () => {
  const under = MIN_PUBLISH_SCALE / 2;
  const { json } = await run([
    "--generate",
    EMBEDDED,
    "--format",
    "png",
    "--scale",
    String(under),
    "--dry-run",
    "--json",
  ]);
  assert.equal(json.publishable, false, "a thumbnail came back publishable");
  assert.match(json.wouldWrite, /^\.tmp\//);
  assert.ok(
    json.notes.some((note) => note.includes("under the")),
    `the notes were ${JSON.stringify(json.notes)}`
  );
});

test("--renderer auto reports which route answered, whichever it was", async () => {
  // The first of the three rules the specification calls a constraint rather
  // than a preference: a file that does not say which alphabet made it cannot
  // be reviewed against the design language. This case runs with or without a
  // browser, because either answer satisfies it - what it refuses is `auto`
  // being echoed back as though it were a renderer.
  const { json } = await run([
    "--generate",
    EMBEDDED,
    "--format",
    "png",
    "--renderer",
    "auto",
    "--dry-run",
    "--json",
  ]);
  assert.equal(json.requestedRenderer, "auto");
  assert.ok(["browser", "builtin"].includes(json.renderer), `auto reported ${json.renderer}`);
  assert.equal(json.renderer === "browser", Boolean(chromium), "auto took a route the machine does not have");
  if (json.renderer === "builtin") {
    assert.ok(
      json.notes.some((note) => note.includes("Fell back")),
      "the fallback was not recorded"
    );
  }
});

test("--renderer browser is a requirement rather than a preference", { skip: chromium ? "a browser is installed here" : false }, async () => {
  // The other half of the same rule, and the half only a machine without a
  // browser can check: asked for the browser and given the built-in alphabet
  // silently, every published sheet would be in the wrong typeface.
  await assert.rejects(
    () => run(["--generate", EMBEDDED, "--format", "png", "--renderer", "browser", "--dry-run"]),
    /needs a browser/
  );
});
