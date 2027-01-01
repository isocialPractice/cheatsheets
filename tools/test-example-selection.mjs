// Checks for how index.html turns a selection into a running example and a
// drawn sheet.
//
// **Why this file changed shape.** It used to slice the page's `<script>` out
// of the HTML and run it in a `node:vm` sandbox against a hand built DOM, which
// let the page's own code be the code under test with no dependency at all.
// That stopped being possible when the page became a module: it opens with
// `import { composeSheet } from "./api/cheatsheet/index.mjs"` and ends with a
// top level `await` on `fetch`, neither of which a bare sandbox can host. A
// stub that could host them would be a browser, so the behavioural cases below
// use one, on the terms `tools/test-page-structure-browser.mjs` settled:
// Playwright is looked for at run time, and every case that needs it skips with
// the install command as the reason when it is absent.
//
// What that costs is covered rather than accepted. The claims that can be read
// off the source text are read off the source text, so a bare clone still holds
// the page to them; only the claims that are about what a real engine does are
// behind the skip.
//
// **The second catalog.** One assertion here cannot be made against this
// repository's own manifest: hiding the previously shown `optgroup` needs two
// categories, and the catalog has one. So the server answers `cheatsheets.json`
// under `/two/` with a manifest it holds in memory, splitting the real eleven
// across two categories. Every path in it is a real folder, so the documents
// still fetch and compose; only the grouping is synthetic.
//
// Run with: node --test tools/test-example-selection.mjs
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { compositionNamed } from "../api/cheatsheet/index.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "index.html"), "utf8");
const manifest = JSON.parse(readFileSync(join(root, "cheatsheets.json"), "utf8"));

// The page script, for the source text cases. The opening tag carries the
// module type now, so the marker is matched rather than assumed, and a moved
// marker fails here instead of silently widening the slice to the whole file.
function pageScript() {
  const open = html.indexOf('<script type="module">');
  if (open === -1) {
    throw new Error('index.html no longer opens its script with <script type="module">');
  }
  const start = open + '<script type="module">'.length;
  const end = html.lastIndexOf("</script>");
  if (end <= start) throw new Error("index.html no longer closes its script");
  return html.slice(start, end);
}

const script = pageScript();

// ---------------------------------------------------------------------------
// Source text. No browser, so a bare clone runs every case below.
// ---------------------------------------------------------------------------

test("the catalog is fetched by relative path, so it resolves under the project base", () => {
  // An absolute path would resolve to `/cheatsheets.json` at the domain root,
  // which on Pages is a different site's file and here is a 404. The project
  // lives under `/cheatsheets/`.
  assert.match(script, /const MANIFEST = "cheatsheets\.json";/);
  assert.doesNotMatch(script, /fetch\("\//);
});

// The eleven in the order they are taught rather than in the order they sort.
// "both dropdowns are built from the manifest" below pins the page to whatever
// the manifest says; this pins what the manifest says, which is the half that
// was alphabetical until 2026.10.14 and that no fixture covers - the builder's
// own order test runs on invented trees, and the real order lives in the
// `order` field of each committed `meta.json`.
test("the examples are offered in the order they are taught", () => {
  // One record per category, keyed by the category's own id, because a single
  // flat list stopped saying anything the moment a second category landed on
  // 2026.10.19: a title appended to the end of it would read as taught last
  // whichever category it belonged to.
  const taught = {
    javascript: [
      "Shift And Unshift",
      "Changing Elements",
      "Splicing Arrays",
      "Concating Arrays",
      "Slicing Arrays",
      "Sorting Arrays",
      "Sort Numbers Array",
      "Compare Array Function",
      "Random Sort Array",
      "Max and Min Value Array",
      "Max and Min Function and Sort Object",
      // Then General JavaScript Overview, which `meta.json` orders second in
      // the category, and JS Dates, ordered third. The nine of them are one
      // batch and so one set, drawn in the third set composition - the first
      // sheets of the catalog to name a `composition` at all.
      "Values and Types",
      "Comparing Values",
      "Functions and Scope",
      "Strings and Templates",
      "Destructuring",
      "Errors and Debugging",
      "Making a Date",
      "Reading a Date",
      "Date Arithmetic",
      // Then JS Elements, ordered fourth, and JS Math, ordered fifth. Those
      // seven are the next batch and so the next set, drawn in the fourth set
      // composition - and the first `embed` payloads this category carries.
      "Creating and Inserting",
      "Attributes and Properties",
      "Finding and Traversing",
      "Measuring and Styling",
      "Rounding and Precision",
      "Random and Ranges",
      "Powers and Logs",
      // Then JS Statements, ordered sixth, and JS Objects, ordered seventh.
      // Those nine are the next batch and so the next set, drawn in the fifth
      // set composition, and both run rather than embed: control flow and the
      // object model are read in a console.
      "Conditionals",
      "Loops",
      "Jumps and Labels",
      "Declarations and Blocks",
      "Making an Object",
      "Reading and Writing",
      "Keys and Values",
      "Copying and Merging",
      "Property Descriptors",
      // Then JS DOM, ordered eighth. Those six are the next batch and so the
      // next set, drawn in the sixth set composition, and all six embed: the
      // tree is read by pressing a control and watching what happens, which is
      // the one thing a console cannot show.
      "Events and Listeners",
      "Bubbling and Delegation",
      "Forms and Validity",
      "Text and Templates",
      "Observing the Tree",
      "Dialogs and Popovers",
      // Then JS Versions, ordered ninth. Those two are the next batch and so
      // the next set, drawn in the eighth set composition, and the first `read`
      // sheets this category carries: a version comparison is a table rather
      // than a script, so the page lists the source under the sheet instead of
      // injecting it. That is true of the page from 2026.12.08 and was not
      // true when this comment was written on 2026.12.07, when the page
      // branched on `run` and on `embed` and on nothing else - the cases under
      // **What a `read` cheatsheet is given** below are what makes it a claim
      // rather than a description.
      "ES2015 and What It Replaced",
      "Yearly Additions",
      // Then JS Async, ordered tenth, and JS Collections, ordered eleventh.
      // Those seven are the next batch and so the next set, drawn in the ninth
      // set composition, and all seven run: a promise and a collection are both
      // read by watching what a console receives and when, which is the one
      // thing a still graphic cannot show. The four async sheets are also the
      // first examples in the catalog that log from a microtask rather than
      // from the script's own run - see `tools/test-example-comments.mjs`.
      "Making a Promise",
      "Awaiting a Value",
      "Work at the Same Time",
      "Giving Up on a Call",
      "A Map over an Object",
      "A Set over an Array",
      "Choosing a Collection",
      // Then JS Classes, ordered twelfth, JS Regular Expressions thirteenth and
      // JS Modules fourteenth. Those eight are the next batch and so the next
      // set, drawn in the tenth set composition. The six class and pattern
      // sheets run, because a class and a pattern are both read by watching
      // what a console receives; the two module sheets are `kind: read`, since
      // `import` and `export` are a syntax error in the page's sandbox, so the
      // page shows their source the way it shows the two **JS Versions** sheets.
      "Fields and Statics",
      "Extending a Class",
      "What instanceof Answers",
      "Matching and Testing",
      "Groups and Captures",
      "Replacing a Match",
      "Exporting from a Module",
      "Importing into a Module",
      // And the master, last, because it carries the takeaway from every group
      // above it. It is the one cheatsheet in the catalog that sits directly
      // under its category rather than in a group, so the page offers it under
      // the category's own heading - which is why `meta.json` orders it 15,
      // against the fourteen groups' 1 to 14.
      "The JavaScript Master Sheet",
    ],
    "html-css": [
      // General HTML Overview, which `meta.json` orders first in the category.
      "Document Structure",
      "Text Content",
      "Links and Navigation",
      "Images and Media",
      "Forms and Inputs",
      "Tables and Data",
      // Then General CSS Overview, ordered second. The two groups both number
      // their sheets from 1, so the group's own order is what keeps them
      // apart - see the case below.
      "Selectors and Specificity",
      "The Box Model",
      "Colors and Backgrounds",
      "Typography and Text",
      "Flexbox and Grid",
      "Responsive Design",
      // Then HTML APIs, ordered third, and the first group in the category
      // whose sheets carry an `embed` payload rather than a readable file.
      // It numbers its own sheets from 1 as both groups above do.
      "Fetch and Abort",
      "Web Storage",
      "Element Observers",
      "URL and Query Strings",
      "Clipboard and Dialogs",
      // Then the group's fourth subject, 2026.12.22, whose three areas of focus
      // are siblings inside the group rather than a group of their own: the
      // path rule stops at three levels, so `html-apis/google-maps-apis/` could
      // hold no folders. They are the first `html-css` sheets drawn in a set
      // composition of this category's own.
      "Google Maps Embed",
      "Google Maps Markers",
      "Google Maps Geocoding",
      // Then the group's fifth and sixth subjects, 2026.12.25, spread as siblings
      // inside the group by the same path rule. Both were queued from the proposal
      // the Google Maps subject arrived with, and the four of them are one batch,
      // so they are one set and carry one composition of their own.
      "Geolocation Position",
      "Geolocation Permissions",
      "History And Session Entries",
      "The Navigation API",
      // Then the group's seventh subject, 2026.12.30, spread as siblings by the
      // same path rule and queued from the same proposal as the three above it.
      // The three of them are one batch and one subject, so the two readings of
      // a set agree here and they carry a composition of their own.
      "Custom Elements",
      "The Shadow Root",
      "Styling The Boundary",
      // Then the group's next subject, 2027.01.01, spread as siblings by the
      // same path rule and queued from the same proposal as the six above it.
      // A worker needs a file of its own, so the entry is still the one
      // `demo/index.html` the group's every other sheet carries and the worker
      // is built from a blob URL inside it.
      "Dedicated Workers",
      "Structured Clone",
      "Broadcast Channel",
    ],
    // The third category, 2026.12.02, and its first set: from a heading to
    // the settings above a file's first line.
    markdown: ["Headings and Emphasis", "Lists and Tables", "Code and Links", "Front Matter"],
  };
  assert.deepEqual(
    manifest.categories.map((category) => category.id),
    Object.keys(taught),
    "the catalog's categories are not the ones this case holds an order for"
  );
  for (const category of manifest.categories) {
    const offered = category.cheatsheets.map((sheet) => sheet.title);
    assert.deepEqual(offered, taught[category.id]);
    // Alphabetical is the fault this replaced, and it is worth naming: the two
    // orders share a first letter often enough that a spot check would pass.
    assert.notDeepEqual(
      offered,
      [...taught[category.id]].sort(),
      `the ${category.id} examples are back in alphabetical order`
    );
  }
});

test("a category's groups are offered whole, one after another", () => {
  // The fault the case above caught on 2026.10.23, named on its own so a
  // regression says what broke rather than printing twelve shuffled titles.
  // An `order` in a `meta.json` ranks a folder among its siblings, so two
  // groups of six both run 1 to 6: ordering on that number alone interleaved
  // them, and the page offered a CSS sheet between every pair of HTML ones.
  for (const category of manifest.categories) {
    const seen = [];
    for (const sheet of category.cheatsheets) {
      const group = sheet.group ?? null;
      if (seen[seen.length - 1] === group) continue;
      assert.ok(
        !seen.includes(group),
        `${category.id} offers ${group} again after leaving it: ${category.cheatsheets
          .map((entry) => entry.group ?? "-")
          .join(", ")}`
      );
      seen.push(group);
    }
  }
});

test("an option is keyed by the manifest's slug, and labelled from its title", () => {
  assert.match(script, /option\.value = category\.id;/);
  assert.match(script, /option\.textContent = category\.title;/);
  assert.match(script, /item\.value = entry\.id;/);
  assert.match(script, /item\.textContent = entry\.title;/);
});

test("no path is built out of an option's display text", () => {
  // `removeSpaceInVariable` took the label "Shift And Unshift" apart to reach
  // `shiftAndUnshift.js`. The manifest carries the payload, so the helper and
  // the two case helpers beside it went out with the hand maintained optgroup.
  for (const gone of ["removeSpaceInVariable", "changeToUpperCase", "changeToLowerCase"]) {
    assert.doesNotMatch(script, new RegExp(gone), `${gone} still has a caller`);
  }
});

test("the previous selection's script element is removed before the next is appended", () => {
  assert.match(script, /if \(injected\) \{\s*\n\s*injected\.remove\(\);/);
});

test("the injected script is a module", () => {
  assert.match(script, /script\.type = "module";/);
});

test("the injected module's URL is distinct per selection", () => {
  // A module is registered once per URL per document, so without this the
  // second visit to an example appends an element that executes nothing.
  assert.match(script, /script\.src = `\$\{entry\.payload\}\?select=\$\{selections\}`;/);
});

test("the console is no longer cleared to hide a collision", () => {
  assert.doesNotMatch(script, /console\.clear\(\)/);
});

test("the sheet's box is reserved from the manifest before the document is fetched", () => {
  const reserve = script.indexOf("sheetBox.style.aspectRatio");
  const fetchDoc = script.indexOf("await fetch(`${entry.path}/sheet.json`)");
  assert.ok(reserve !== -1, "the box is never given an aspect ratio");
  assert.ok(fetchDoc !== -1, "the document is never fetched");
  assert.ok(reserve < fetchDoc, "the document is fetched before the box is reserved");
  assert.match(script, /\$\{entry\.width\} \/ \$\{entry\.height\}/);
});

test("the markup ships a container rather than an image with a src", () => {
  const box = html.match(/<div class="sheet" id="curCheatSheet"[^>]*>/);
  assert.ok(box, "index.html no longer ships the sheet container");
  assert.doesNotMatch(box[0], /\bsrc=/);
  // Both were deleted on 2026.09.09 in cec3805 while the markup kept pointing
  // at one of them, which is what made the blank selection a live 404.
  assert.doesNotMatch(html, /javaScriptArrays\/\.jpg/);
  assert.doesNotMatch(html, /javaScriptArrays\/\.js/);
  assert.doesNotMatch(html, /curCheatSheetImg/);
});

test("a link's fragment is the option's own slug, with nothing derived from it", () => {
  // The same rule the option values follow, for the same reason: the slug is
  // the one name a cheatsheet has, so a fragment built out of a title or out
  // of the category and the folder would be a second scheme to keep in step.
  assert.match(script, /writeFragment\(entry\.id\)/);
  assert.doesNotMatch(script, /writeFragment\([^)]*\.title/);
});

test("the category a fragment selects is read off the entry, not off the slug", () => {
  // `javascript/arrays/splicing-arrays` opens with its category, so splitting
  // the slug would appear to work right up until a folder is renamed. The
  // category is recorded beside the entry when the dropdowns are built.
  assert.match(script, /cheatsheets\.set\(entry\.id,\s*\{\s*\.\.\.entry,\s*category:\s*category\.id\s*\}\)/);
  assert.match(script, /cheatsheets\.get\(slug\)\.category/);
});

test("the fragment replaces the history entry rather than pushing one", () => {
  // Assigning `location.hash` pushes, so a reader who looked at four
  // cheatsheets would need four presses of the back button to leave by the way
  // they came in. `tools/test-example-selection.mjs` measures the count; this
  // is the mechanism that keeps it at one.
  assert.match(script, /history\.replaceState\(/);
  assert.doesNotMatch(script, /history\.pushState\(/);
  assert.doesNotMatch(script, /location\.hash\s*=/);
});

test("the fragment is resolved after the dropdowns are built, not before", () => {
  // The resolution is a lookup in `cheatsheets`, which is filled by
  // `buildDropdowns`, so the order is the whole of why it can be a lookup.
  const build = script.indexOf("buildDropdowns(await response.json())");
  const resolve = script.indexOf("applyFragment()", build);
  assert.ok(build > 0, "expected the catalog to be built in the start up block");
  assert.ok(resolve > build, "the fragment is resolved before the catalog it resolves against");
});

test("a fragment that names nothing falls back to the arrival without one", () => {
  // `applyFragment` reports whether it selected anything, and the single
  // category preselection is what runs when it did not. Without the report a
  // stale link would leave the page empty with nothing on screen to explain it.
  assert.match(script, /if\s*\(!applyFragment\(\)\s*&&\s*categorySelect\.options\.length\s*===\s*2\)/);
});

test("the console guidance ships hidden rather than hard wired on", () => {
  // All three lines, in the markup rather than in the script: a page whose
  // instructions are correct only after the first selection would still be
  // telling every arriving reader to open a console.
  for (const id of ["consoleIntro", "consoleStep", "showFootNote"]) {
    assert.match(
      html,
      new RegExp(`id="${id}"[^>]*style="display:none"`),
      `#${id} is not hidden in the markup`
    );
  }
});

test("the console guidance is shown for a run payload and for nothing else", () => {
  assert.match(script, /showConsoleGuidance\(entry\.kind === "run"\)/);
  // `""` and not `"block"`: one of the three is an `li`, and block takes its
  // marker with it, so the step would lose the "3." that makes it a step.
  assert.match(script, /line\.style\.display = shown \? "" : "none"/);
});

test("the XMLHttpRequest probe is gone with the request it was probing", () => {
  // Composing the sheet in the page removes the image request, so there is no
  // status to read and nothing for the probe to rule out.
  for (const gone of ["XMLHttpRequest", "sheetRuledOut", "offerSheetToElement", "settleImage"]) {
    assert.doesNotMatch(script, new RegExp(gone), `${gone} outlived the image request`);
  }
});

// ---------------------------------------------------------------------------
// Behaviour, in a real engine.
// ---------------------------------------------------------------------------

// Where Playwright is looked for, in order: a local install, then whatever
// PLAYWRIGHT_MODULE names, then the user scope global. `@playwright/test`
// keeps `playwright` in its own node_modules rather than beside itself, which
// is why resolution is based at its entry file instead of at the global root.
function candidateBases() {
  const bases = [import.meta.url];
  const globals = [];
  if (process.platform === "win32" && process.env.APPDATA) {
    globals.push(join(process.env.APPDATA, "npm", "node_modules"));
  }
  globals.push("/usr/local/lib/node_modules", "/usr/lib/node_modules");
  for (const dir of globals) {
    bases.push(pathToFileURL(join(dir, "resolve-from-here.js")).href);
    bases.push(pathToFileURL(join(dir, "@playwright", "test", "index.js")).href);
  }
  return bases;
}

/**
 * The browser types Playwright offers this machine, or why there are none.
 *
 * `chromium` is the one every case below is gated on, and the other two are
 * returned beside it for the keyboard reach cases at the end of this file,
 * which are about an engine difference and so cannot be read in one engine.
 * `tools/test-site-pages-browser.mjs` settled that shape on 2026.11.14 for the
 * same reason; this is the same walk, reading three names out of the module
 * instead of one, so there is one place Playwright is looked for rather than
 * two.
 *
 * **What this resolves is the library and not a browser.** Every engine is a
 * named export whether or not its binary was ever downloaded, so a type found
 * here says nothing about whether it launches - that is settled per engine
 * where it is used, with the install command as the skip's reason.
 */
async function loadEngines() {
  const named = process.env.PLAYWRIGHT_MODULE;
  const specifiers = named ? [named] : [];
  for (const base of candidateBases()) {
    const require = createRequire(base);
    for (const name of ["playwright", "playwright-core"]) {
      try {
        specifiers.push(pathToFileURL(require.resolve(name)).href);
      } catch {
        // Not installed at this base, which is the ordinary case for all but
        // one of them.
      }
    }
  }
  for (const specifier of specifiers) {
    try {
      const module = await import(specifier);
      // The resolved entry is CommonJS, so the named exports arrive under
      // default as well as beside it depending on how it was built.
      const pick = (name) => module[name] ?? module.default?.[name];
      const chromium = pick("chromium");
      if (chromium) return { chromium, firefox: pick("firefox"), webkit: pick("webkit") };
    } catch {
      // Try the next one.
    }
  }
  return {
    reason:
      "Playwright is not installed. Run `npm install -g @playwright/test && " +
      "npx playwright install chromium`, or point PLAYWRIGHT_MODULE at a copy.",
  };
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  // The two a `read` payload is written in besides `.js` and `.html`. A fetch
  // reads text whatever the type, so the page does not need these - the server
  // does, so that what the fixture serves is what a real one serves.
  ".css": "text/css; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/vnd.microsoft.icon",
};

/** The first category on its own, pointing at the real folders. */
function oneCategory() {
  return { canvas: manifest.canvas, categories: [manifest.categories[0]] };
}

/** The first category's sheets, split across two, pointing at the real folders. */
function twoCategories() {
  const sheets = manifest.categories[0].cheatsheets;
  const half = Math.ceil(sheets.length / 2);
  return {
    canvas: manifest.canvas,
    categories: [
      { id: "javascript", title: "JavaScript", cheatsheets: sheets.slice(0, half) },
      { id: "second", title: "Second Category", cheatsheets: sheets.slice(half) },
    ],
  };
}

/**
 * Selects a category, which is what a reader does before an example.
 *
 * The page preselects a category only while the catalog holds one, and the
 * committed catalog has held two since the `html-css` category landed on
 * 2026.10.19. So `#selectExample` ships hidden on the real catalog, and a
 * `selectOption("#example", ...)` with no category named first waits out
 * Playwright's timeout on a control nothing has revealed.
 *
 * Cases that are about the arrival itself rather than about a selection do not
 * call this: they go to `/one/` or `/two/` and read what the page chose.
 */
async function chooseCategory(page, id = "javascript") {
  await page.selectOption("#category", id);
}

/**
 * Waits for the sheet that was asked for, rather than for any sheet at all.
 *
 * `#curCheatSheet` keeps the outgoing graphic while the next document is in
 * flight, which is deliberate - *nothing below the sheet moves while the
 * graphic is still in flight* is the case that holds the page to it - so
 * `waitForSelector("#curCheatSheet > svg")` is satisfied by the previous
 * sheet's graphic the instant it is called, on every selection but the first.
 * Under load the evaluate that follows one can therefore read the sheet the
 * reader moved on from, which is how *a committed unrun cheatsheet draws,
 * injects nothing and asks for no console* reported `Colors and Backgrounds`
 * against the selected `Typography and Text` once in three full sweeps on
 * 2026.11.14 - the sheet one place along from the one asked for, while the
 * page was behaving exactly as written. A flake is worse than a failure: it
 * names a defect that is not there, on the day somebody is reading the log for
 * a different reason.
 *
 * The graphic carries the sheet's own name in its `<title>`, which the drawn
 * assertions already read, so the title is what tells the sheet that landed
 * from the one still on screen. Clearing the box before selecting would answer
 * the same question and cost the page the reservation, so the wait is what
 * changed rather than the page.
 */
function waitForSheet(page, title) {
  return page.waitForFunction(
    (expected) =>
      document.querySelector("#curCheatSheet > svg > title")?.textContent === expected,
    title
  );
}

// The second entry marked as a sheet that runs nothing, which the real catalog
// has no example of: all eleven are `kind: "run"`, and the builder recognizes
// `read`, `embed` and `none` besides. The folder is left as it is, so the
// document still fetches and composes; only the kind and the payload change,
// which is exactly what the console guidance reads.
const DRAWN_INDEX = 1;

function kindsMixed() {
  const sheets = manifest.categories[0].cheatsheets.map((sheet, index) =>
    index === DRAWN_INDEX ? { ...sheet, kind: "none", payload: null } : sheet
  );
  return { canvas: manifest.canvas, categories: [{ ...manifest.categories[0], cheatsheets: sheets }] };
}

// How long `/slow/` holds a cheatsheet document back. Long enough that the
// reserved frame can be measured before the graphic lands, short enough that
// the case costs the suite nothing worth noticing.
const SLOW_DOCUMENT_MS = 400;

// Serve the repository, and only the repository, with four synthetic routes.
// A request under `/two/` is answered from the same files, except for the
// manifest, which comes back holding two categories built out of the first
// one's sheets. `/one/` is the opposite and is the newer of the two: the
// committed catalog held one category until 2026.10.19 and holds two now, so
// the single category arrival - which is the one the page's preselection is
// about - is the shape that needs a fixture, where the pair used to.
// `/drawn/` is the catalog again with one entry's `kind` changed, because the
// committed `javascript` category is eleven runnable scripts and the page's
// behaviour for the other three kinds had nothing in it to read. A request
// under `/slow/` is answered from the same files as well, except that a
// cheatsheet document is held back for a moment: the reserved box is only
// observable while the document is in flight, and over loopback the frame and
// the graphic otherwise land too close together to measure between. Both the
// page and its imports resolve relative to the document, so any prefix carries
// through the whole tree without a second copy of anything.
function serveRepository() {
  const server = createServer(async (request, response) => {
    const requested = decodeURIComponent(request.url.split("?")[0]);
    const doubled = requested.startsWith("/two/");
    const single = requested.startsWith("/one/");
    const slowed = requested.startsWith("/slow/");
    const mixed = requested.startsWith("/drawn/");
    const prefix = doubled ? "/two" : single ? "/one" : slowed ? "/slow" : mixed ? "/drawn" : "";
    const path = prefix ? requested.slice(prefix.length) : requested;
    if (path === "/cheatsheets.json" && (doubled || single || mixed)) {
      response.writeHead(200, { "content-type": TYPES[".json"] });
      const served = doubled ? twoCategories() : single ? oneCategory() : kindsMixed();
      response.end(JSON.stringify(served));
      return;
    }
    if (slowed && path.endsWith("/sheet.json")) {
      await new Promise((resolve) => setTimeout(resolve, SLOW_DOCUMENT_MS));
    }
    const file = join(root, path === "/" ? "index.html" : path);
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    try {
      const body = await readFile(file);
      response.writeHead(200, {
        "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () =>
      resolve({ server, base: `http://127.0.0.1:${server.address().port}/` })
    );
  });
}

const runtime = await loadEngines();
const skip = runtime.chromium ? false : runtime.reason;

let browser;
let site;

if (!skip) {
  site = await serveRepository();
  browser = await runtime.chromium.launch();
}

after(async () => {
  await browser?.close();
  site?.server.close();
});

/**
 * Waits for the catalog to report ready, and says what the page had got to
 * when the ceiling is reached instead.
 *
 * The ceiling itself is left alone - Playwright's default, which every wait
 * here has always used - because the wait is not what was wrong. *the console
 * guidance follows the selected cheatsheet's kind* failed at 30,052.67 ms on
 * 2026.12.09 while this same file passed 69 of 69 twice either side of it,
 * minutes apart, against a byte-identical `index.html`: a loaded machine, not
 * a page. A bare `TimeoutError` on such a morning costs the reading rather
 * than the run - it names the selector and nothing about whether the manifest
 * was ever asked for, so a page fault and three engines' worth of suite
 * contention arrive looking identical, and neither can be reproduced from the
 * log afterwards. Raising the ceiling instead is what
 * `Size the accent-arrival wait against a loaded machine rather than an idle
 * one` turned down, for the reason it gave: it treats contention as the
 * page's problem and still says nothing when it fails.
 *
 * So the ceiling holds and the failure arrives diagnosed, the shape
 * `tools/test-sheet-accent-arrival-browser.mjs` settled for its one held
 * arrival: read `data-catalog`, the category options and the manifest's own
 * timing back off the page, and fail with those three. A manifest that
 * answered beside a catalog still not ready is the page's fault; a manifest
 * never requested is a page that got nowhere near ready; neither of them
 * reaching the page at all is this wait being too short for the machine it
 * ran on.
 *
 * `where` names the arrival, because the waits that call this are spread over
 * 40 openings and four engines, and a failure that cannot say which of them it
 * was is half diagnosed.
 */
async function waitForCatalog(page, where) {
  try {
    await page.waitForSelector('html[data-catalog="ready"]');
  } catch (error) {
    // The read can fail in its own right - a closed or crashed page answers
    // nothing - and a `Target closed` thrown in place of the diagnosis would
    // be the bare timeout again under a new name. So a page that cannot be
    // read still reports the arrival that failed and why the read failed with
    // it, and the timeout stays on `cause` either way.
    let state;
    try {
      state = await page.evaluate(() => ({
        catalog: document.documentElement.dataset.catalog ?? "(unset)",
        options: document.getElementById("category")?.options.length ?? 0,
        manifest: performance
          .getEntriesByType("resource")
          .filter((entry) => entry.name.endsWith("cheatsheets.json"))
          .map((entry) => `${entry.responseEnd.toFixed(1)} ms`),
      }));
    } catch (unreadable) {
      throw new Error(
        `${where} did not report its catalog ready, and could not be read ` +
          `afterwards either: ${unreadable.message.split(/\r?\n/)[0]}`,
        { cause: error }
      );
    }
    // A new error rather than a longer message on this one. An `Error`'s stack
    // is built at construction with the message baked into it, and the
    // reporter prints the stack, so assigning `.message` on a thrown
    // Playwright error changes nothing a reader ever sees. The original goes
    // on `cause`, which keeps its call log.
    throw new Error(
      `${where} did not report its catalog ready. ` +
        `data-catalog=${state.catalog}, ${state.options} category options, ` +
        `manifest ${
          state.manifest.length ? `answered at ${state.manifest.join(", ")}` : "never requested"
        }. ` +
        "A manifest that answered and a catalog still not ready is a page fault; " +
        "neither reaching the page is this wait being too short for a loaded machine.",
      { cause: error }
    );
  }
}

/** A loaded page whose dropdowns have been built, and the lines it logged. */
async function openPage(path = "") {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const logged = [];
  page.on("console", (message) => logged.push(message.text()));
  await page.goto(new URL(path, site.base).href);
  await waitForCatalog(page, `openPage(${JSON.stringify(path)})`);
  return { page, logged };
}

/**
 * The groups a category is drawn as, in order: one per run of `groupTitle`.
 *
 * The page draws a heading per group rather than per category, so the expected
 * shape is a function of the manifest rather than of its category list. An
 * entry carrying no `groupTitle` takes the category's own title, which is what
 * a category with no group folders and no declared group falls back to.
 */
function groupsOf(category) {
  const runs = [];
  for (const sheet of category.cheatsheets) {
    const label = sheet.groupTitle ?? category.title;
    const option = { value: sheet.id, label: sheet.title };
    const open = runs[runs.length - 1];
    if (open && open.label === label) open.options.push(option);
    else runs.push({ category: category.id, label, options: [option] });
  }
  return runs;
}

/** Every `optgroup`'s category and whether it is being shown, in page order. */
function readShown() {
  return [...document.getElementById("example").getElementsByTagName("optgroup")].map((group) => ({
    category: group.dataset.category,
    display: group.style.display,
  }));
}

/**
 * What `readShown` has to come back as once `chosen` is the category.
 *
 * Written against the served catalog rather than as a literal list, because
 * the number of groups a category draws is the number of groups it holds: the
 * committed catalog draws 18 of them across three categories, and a case
 * counting `["block", "none"]` was counting categories.
 */
function expectShown(served, chosen) {
  return served.categories.flatMap((category) =>
    groupsOf(category).map(() => ({
      category: category.id,
      display: category.id === chosen ? "block" : "none",
    }))
  );
}

/** What the two dropdowns are offering right now. */
function readDropdowns() {
  const categories = [...document.getElementById("category").options].map((option) => ({
    value: option.value,
    label: option.textContent,
  }));
  const groups = [...document.getElementById("example").getElementsByTagName("optgroup")].map(
    (group) => ({
      category: group.dataset.category,
      label: group.label,
      display: group.style.display,
      options: [...group.children].map((option) => ({
        value: option.value,
        label: option.textContent,
      })),
    })
  );
  return { categories, groups };
}

test("both dropdowns are built from the manifest", { skip }, async () => {
  const { page } = await openPage();
  const { categories, groups } = await page.evaluate(readDropdowns);
  await page.close();

  const expected = manifest.categories;
  // The blank first option the markup ships, then one per category.
  assert.equal(categories.length, expected.length + 1);
  assert.equal(categories[0].value, "");
  assert.deepEqual(
    categories.slice(1),
    expected.map((category) => ({ value: category.id, label: category.title }))
  );

  // One `optgroup` per group the catalog records, labelled from `groupTitle`,
  // carrying the sheets of that group in the catalog's own order.
  const wanted = expected.flatMap(groupsOf);
  assert.equal(groups.length, wanted.length);
  for (const [index, group] of groups.entries()) {
    assert.equal(group.category, wanted[index].category);
    assert.equal(group.label, wanted[index].label);
    assert.deepEqual(group.options, wanted[index].options);
  }
});

test("every option is offered under the group its manifest entry names", { skip }, async () => {
  // The fault this closes, found on the served page on 2026.12.17: the page
  // built one `optgroup` per category and read `groupTitle` nowhere, so the
  // fourteen JavaScript groups arrived as one run of 59 options under a single
  // `JavaScript` heading. The catalog had recorded the grouping all along.
  const { page } = await openPage();
  const { groups } = await page.evaluate(readDropdowns);
  await page.close();

  const where = new Map();
  for (const group of groups) {
    for (const option of group.options) where.set(option.value, group.label);
  }
  for (const category of manifest.categories) {
    for (const sheet of category.cheatsheets) {
      assert.equal(
        where.get(sheet.id),
        sheet.groupTitle ?? category.title,
        `${sheet.id} is offered under the wrong heading`
      );
    }
    // And a category draws as many headings as it holds distinct group titles:
    // 14 for JavaScript, 3 for HTML/CSS, 1 for Writing Markdown.
    const titles = new Set(category.cheatsheets.map((sheet) => sheet.groupTitle ?? category.title));
    const drawn = groups.filter((group) => group.category === category.id);
    assert.equal(
      drawn.length,
      titles.size,
      `${category.id} draws ${drawn.length} headings for ${titles.size} groups`
    );
    assert.deepEqual(new Set(drawn.map((group) => group.label)), titles);
  }
});

test("every one of a category's groups comes down when that category is left", { skip }, async () => {
  // The committed catalog rather than a two category fixture, because the
  // number of groups left behind is what a per-group drawing put at risk and a
  // fixture drawing one group per category cannot show it. The catalog draws
  // 18 across three categories, so a category left behind strands up to 14.
  //
  // This is the October fault read at the scale the drawing now has: a group
  // set to "block" and never set back showed the previous category's examples
  // under the next category's heading.
  const { page } = await openPage();
  for (const chosen of ["javascript", "html-css", "markdown", "javascript"]) {
    await chooseCategory(page, chosen);
    const shown = await page.evaluate(readShown);
    assert.equal(shown.length, manifest.categories.flatMap(groupsOf).length);
    assert.deepEqual(
      shown,
      expectShown(manifest, chosen),
      `with ${chosen} chosen, a group of another category is still shown`
    );
  }
  await page.close();
});

test("the example control is reached and operated by keyboard", { skip }, async () => {
  // An `optgroup` is a heading and is never selectable, so a drawing that put
  // 18 of them in a control the keyboard walks could have left the arrow keys
  // landing on one. Reachable by Tab is the other half: the control is the
  // page's second step and a step a keyboard cannot reach is not a step.
  const { page } = await openPage();
  await page.evaluate(() => document.body.focus());
  let reached = false;
  for (let press = 0; press < 25 && !reached; press += 1) {
    await page.keyboard.press("Tab");
    reached = await page.evaluate(() => document.activeElement?.id === "category");
  }
  assert.ok(reached, "#category is not reachable by Tab");

  // Chromium moves a closed select's value with the arrow keys, so the value
  // changing is the control answering the keyboard rather than the popup.
  await page.keyboard.press("ArrowDown");
  assert.notEqual(
    await page.evaluate(() => document.getElementById("category").value),
    "",
    "ArrowDown moved the category nowhere"
  );

  // The category is named rather than left at whatever ArrowDown reached, so
  // the walk below is read against a known set of shown groups.
  await chooseCategory(page, "html-css");
  await page.evaluate(() => document.getElementById("example").focus());

  // Eight presses, which is more than the first group holds: the walk has to
  // cross a heading, and crossing one is the half of this that 18 hidden
  // groups put at risk. A hidden `optgroup` is skipped by the arrow keys
  // rather than entered, so a reader who never leaves the keyboard cannot
  // select a cheatsheet from a category they did not choose - which, with one
  // group per category, no walk could have reached in the first place.
  const walk = [];
  for (let press = 0; press < 8; press += 1) {
    await page.keyboard.press("ArrowDown");
    walk.push(
      await page.evaluate(() => {
        const select = document.getElementById("example");
        const group = select.selectedOptions[0]?.parentElement;
        return {
          value: select.value,
          tag: group?.tagName ?? null,
          label: group?.label ?? null,
          category: group?.dataset?.category ?? null,
          display: group?.style?.display ?? null,
        };
      })
    );
  }
  await page.close();

  for (const [press, step] of walk.entries()) {
    assert.notEqual(step.value, "", `press ${press + 1} chose no example`);
    // The keyboard walked into a group rather than onto one: a heading is
    // never itself selectable.
    assert.equal(step.tag, "OPTGROUP", `press ${press + 1} landed outside a group`);
    assert.equal(
      step.category,
      "html-css",
      `press ${press + 1} reached ${step.label}, which is not in the chosen category`
    );
    assert.equal(step.display, "block", `press ${press + 1} reached the hidden group ${step.label}`);
  }
  // And it crossed a heading rather than stopping at the first group's end.
  assert.ok(
    new Set(walk.map((step) => step.label)).size > 1,
    "the walk never left the first group, so crossing a heading is unproven"
  );
});

test("the opened example list leaves the page no wider than a phone's viewport", { skip }, async () => {
  // A native popup is drawn by the engine outside the document, so opening it
  // could not widen the page whatever the headings said. `size` is what puts
  // the headings and their options in the page's own layout, and that is the
  // only form in which the longest of them - *General JavaScript Overview*,
  // longer than any option it heads - could push the page sideways at 390.
  const { page } = await openPage();
  await page.setViewportSize({ width: 390, height: 844 });
  await chooseCategory(page, "javascript");
  const reading = await page.evaluate(() => {
    const select = document.getElementById("example");
    select.size = 12;
    // Read back a layout property so the size is resolved before measuring.
    void select.offsetHeight;
    return {
      pageWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      selectRight: Math.round(select.getBoundingClientRect().right * 100) / 100,
    };
  });
  await page.close();

  assert.equal(reading.clientWidth, 390);
  assert.ok(
    reading.pageWidth <= reading.clientWidth,
    `the opened list scrolls the page ${reading.pageWidth - reading.clientWidth}px sideways at 390`
  );
  assert.ok(
    reading.selectRight <= 390,
    `the opened list reaches ${reading.selectRight}px, past the 390px viewport`
  );
});

test("a category with no group of its own is labelled from itself, never from undefined", () => {
  // The fallback rather than the field read straight. Every entry in the
  // committed catalog carries a `groupTitle` - the four `markdown` sheets took
  // one on 2026.12.18, from the `group` their category declares - so the
  // fallback is the next category's to use, and a source text case is what
  // holds it while nothing exercises it.
  assert.match(script, /const title = entry\.groupTitle \?\? category\.title;/);
  assert.match(script, /group\.label = title;/);
});

test("an option's value is the slug, which no label could be turned into", { skip }, async () => {
  const { page } = await openPage();
  const { groups } = await page.evaluate(readDropdowns);
  await page.close();

  const shift = groups[0].options.find((option) => option.label === "Shift And Unshift");
  assert.ok(shift, "the eleven no longer include Shift And Unshift");
  assert.equal(shift.value, "javascript/arrays/shift-and-unshift");
});

test("the only category is selected on arrival, and its group is shown", { skip }, async () => {
  // `/one/`, because the committed catalog holds two categories and so says
  // nothing about this arrival any more.
  const { page } = await openPage("one/");
  const state = await page.evaluate(() => ({
    category: document.getElementById("category").value,
    step: document.getElementById("selectExample").style.display,
    // Inline rather than a call to `readShown`: the arrow is serialized into
    // the page, where nothing this file declares is in scope.
    shown: [...document.getElementById("example").getElementsByTagName("optgroup")].map(
      (group) => ({ category: group.dataset.category, display: group.style.display })
    ),
  }));
  await page.close();

  assert.equal(state.category, "javascript");
  assert.notEqual(state.step, "none");
  assert.deepEqual(state.shown, expectShown(oneCategory(), "javascript"));
});

test("with two categories, neither is chosen for the reader", { skip }, async () => {
  const { page } = await openPage("two/");
  const state = await page.evaluate(() => ({
    category: document.getElementById("category").value,
    step: document.getElementById("selectExample").style.display,
    // Inline rather than a call to `readShown`: the arrow is serialized into
    // the page, where nothing this file declares is in scope.
    shown: [...document.getElementById("example").getElementsByTagName("optgroup")].map(
      (group) => ({ category: group.dataset.category, display: group.style.display })
    ),
  }));
  await page.close();

  assert.equal(state.category, "");
  assert.equal(state.step, "none");
  assert.deepEqual(state.shown, expectShown(twoCategories(), null));
});

test("changing the category hides the group that was shown before", { skip }, async () => {
  const { page } = await openPage("two/");
  const served = twoCategories();
  const shown = () => page.evaluate(readShown);

  await page.selectOption("#category", "javascript");
  assert.deepEqual(await shown(), expectShown(served, "javascript"));

  // The fault this closes: one group was set to block and none was ever set
  // back, so the second category's examples appeared under the first's. It is
  // every group of the category now rather than the one it used to have, which
  // is the half a literal list of two stopped being able to say.
  await page.selectOption("#category", "second");
  assert.deepEqual(await shown(), expectShown(served, "second"));

  await page.selectOption("#category", "javascript");
  assert.deepEqual(await shown(), expectShown(served, "javascript"));
  await page.close();
});

test("changing the category takes the sheet of the category being left down", { skip }, async () => {
  const { page } = await openPage("two/");
  await page.selectOption("#category", "javascript");
  await page.selectOption("#example", { index: 1 });
  await waitForSheet(page, twoCategories().categories[0].cheatsheets[0].title);

  await page.selectOption("#category", "second");
  const state = await page.evaluate(() => ({
    example: document.getElementById("example").value,
    display: document.getElementById("curCheatSheet").style.display,
    children: document.getElementById("curCheatSheet").children.length,
    footnote: document.getElementById("showFootNote").style.display,
  }));
  await page.close();

  assert.equal(state.example, "");
  assert.equal(state.display, "none");
  assert.equal(state.children, 0);
  assert.equal(state.footnote, "none");
});

test("one script element is injected per selection, not one more each time", { skip }, async () => {
  const { page } = await openPage();
  await chooseCategory(page);
  const injected = () =>
    page.evaluate(() =>
      [...document.body.querySelectorAll("script[src]")].map((element) => ({
        type: element.type,
        src: new URL(element.src).pathname + new URL(element.src).search,
      }))
    );

  assert.deepEqual(await injected(), []);

  await page.selectOption("#example", { label: "Sorting Arrays" });
  const first = await injected();
  assert.equal(first.length, 1);
  assert.equal(first[0].type, "module");
  assert.equal(
    first[0].src,
    "/javascript/arrays/sorting-arrays/sorting-arrays.js?select=1"
  );

  // The fault this closes: every selection appended another element and none
  // was ever removed, so a reader who looked at four examples left four behind.
  await page.selectOption("#example", { label: "Slicing Arrays" });
  const second = await injected();
  assert.equal(second.length, 1);
  assert.equal(
    second[0].src,
    "/javascript/arrays/slicing-arrays/slicing-arrays.js?select=2"
  );
  await page.close();
});

/** Waits until `holds()` answers true, or gives up after a second. */
async function settles(holds) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (holds()) return true;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  return holds();
}

test("the injected module runs, and its output reaches the console", { skip }, async () => {
  const { page, logged } = await openPage();
  await chooseCategory(page);
  await page.selectOption("#example", { label: "Slicing Arrays" });
  // The payload's first statements log `['B']` and `['B', 'C']`. Seeing them
  // is what says the module was fetched, parsed and executed rather than
  // merely appended, which is the half an element count cannot answer.
  const ran = await settles(() => logged.some((line) => line.includes("B")));
  await page.close();

  assert.ok(ran, `the example's own output is not in ${JSON.stringify(logged.slice(0, 4))}`);
});

test("every example runs as a module without a strict mode refusal", { skip }, async () => {
  // Module scope is strict mode, and two of the eleven carried an undeclared
  // `for (i in ...)` counter while one carried the octal literal `01`. The
  // first throws at run time and the second refuses to parse at all, so a page
  // that injects modules has to be held to every payload rather than one.
  //
  // Every category, not the first: a payload that is read rather than injected
  // runs no module and still composes a sheet, so walking the whole catalog is
  // what holds each kind it actually carries rather than the one kind it
  // carried when this case was written.
  const { page } = await openPage();
  const failures = [];
  page.on("pageerror", (error) => failures.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(message.text());
  });

  for (const category of manifest.categories) {
    await chooseCategory(page, category.id);
    for (const sheet of category.cheatsheets) {
      await page.selectOption("#example", sheet.id);
      await waitForSheet(page, sheet.title);
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 500));
  await page.close();

  assert.deepEqual(failures, []);
});

test("the sheet is composed into a box reserved at the manifest's own ratio", { skip }, async () => {
  const { page } = await openPage();
  await chooseCategory(page);
  // Wide enough for the sheet's own cap to be what stops it rather than the
  // column. `openPage` opens at 1280, which is under the page's 1324px measure,
  // so there the column is 856 and the 900px cap never binds.
  await page.setViewportSize({ width: 1600, height: 900 });
  const entry = manifest.categories[0].cheatsheets.find(
    (sheet) => sheet.title === "Sorting Arrays"
  );

  await page.selectOption("#example", { label: "Sorting Arrays" });
  await waitForSheet(page, entry.title);
  const drawn = await page.evaluate(() => {
    const box = document.getElementById("curCheatSheet");
    const svg = box.querySelector("svg");
    const frame = box.getBoundingClientRect();
    return {
      ratio: box.style.aspectRatio,
      label: box.getAttribute("aria-label"),
      viewBox: svg.getAttribute("viewBox"),
      width: svg.getAttribute("width"),
      height: svg.getAttribute("height"),
      frame: { width: Math.round(frame.width), height: Math.round(frame.height) },
    };
  });
  await page.close();

  assert.equal(drawn.ratio, `${entry.width} / ${entry.height}`);
  assert.equal(drawn.label, "Sorting Arrays cheat sheet");
  assert.equal(drawn.viewBox, `0 0 ${entry.width} ${entry.height}`);
  // The composition writes both in sheet pixels, which is 3600 here. Left on,
  // they overflow the column, so the page takes them off and the stylesheet
  // scales the element off the viewBox instead.
  assert.equal(drawn.width, null);
  assert.equal(drawn.height, null);
  assert.equal(drawn.frame.width, 900, "the sheet is not at its 900px cap");
  assert.equal(drawn.frame.height, 900, "the reserved box is not square");
});

test("nothing below the sheet moves while the graphic is still in flight", { skip }, async () => {
  // The fault the reservation exists to prevent, measured rather than
  // inferred. The case above asserts the box carries the manifest's ratio;
  // this one asserts what that ratio is for. The frame is shown before the
  // document is fetched, so there is a window where the box is its final size
  // and empty - and if the ratio were not already on it, everything under the
  // sheet would jump down the moment the composition landed. The `/slow/`
  // route is what opens that window wide enough to read.
  const { page } = await openPage("slow/");
  await chooseCategory(page);
  const read = () =>
    page.evaluate(() => ({
      graphic: document.querySelector("#curCheatSheet > svg") !== null,
      frame: document.getElementById("curCheatSheet").getBoundingClientRect().height,
      footnote: document.getElementById("showFootNote").getBoundingClientRect().top,
      page: document.documentElement.scrollHeight,
    }));

  await page.selectOption("#example", { label: "Random Sort Array" });
  await page.waitForFunction(
    () => getComputedStyle(document.getElementById("curCheatSheet")).display === "block"
  );
  const reserved = await read();
  await waitForSheet(page, "Random Sort Array");
  const landed = await read();
  await page.close();

  // Without this the case would still pass on a page that reserved nothing,
  // by never catching it empty.
  assert.equal(reserved.graphic, false, "the document arrived too fast to measure against");
  assert.equal(landed.graphic, true);
  assert.equal(landed.footnote, reserved.footnote, "the footnote moved when the graphic landed");
  assert.equal(landed.frame, reserved.frame, "the frame resized when the graphic landed");
  assert.equal(landed.page, reserved.page, "the page grew when the graphic landed");
});

test("a selection the reader moved on from does not land on top of the one they made", { skip }, async () => {
  // Two selections, the first of them slower than the second. `showSheet`
  // awaits the document and then composes it, so nothing about the order the
  // two answer in is the order they were asked in: the reader picks Sorting
  // Arrays, picks Splicing Arrays before the first document answers, and the
  // held back one lands last and overwrites the sheet they are actually
  // looking at. The frame then holds one cheatsheet's graphic under another
  // one's name, with a third still named in the dropdown.
  //
  // Held back here rather than through `/slow/`, which delays every document
  // alike and so keeps the two in the order they were asked in.
  const { page } = await openPage();
  await chooseCategory(page);
  await page.route("**/sorting-arrays/sheet.json", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, SLOW_DOCUMENT_MS));
    await route.continue();
  });
  const held = page.waitForResponse((response) =>
    response.url().endsWith("/sorting-arrays/sheet.json")
  );

  await page.selectOption("#example", { label: "Sorting Arrays" });
  await page.selectOption("#example", { label: "Splicing Arrays" });
  await waitForSheet(page, "Splicing Arrays");
  await held;
  // The composition runs off the resolved document, so the overwrite lands a
  // tick after the response rather than with it.
  await new Promise((resolve) => setTimeout(resolve, 200));

  const shown = await page.evaluate(() => ({
    chosen: document.getElementById("example").selectedOptions[0].textContent,
    label: document.getElementById("curCheatSheet").getAttribute("aria-label"),
    drawn: document.querySelector("#curCheatSheet > svg > title")?.textContent,
  }));
  await page.close();

  assert.equal(shown.chosen, "Splicing Arrays");
  assert.equal(shown.label, "Splicing Arrays cheat sheet");
  assert.equal(
    shown.drawn,
    "Splicing Arrays",
    `the frame holds the ${shown.drawn} graphic under the ${shown.label} name`
  );
});

test("selecting the blank option takes the sheet back down", { skip }, async () => {
  const { page } = await openPage();
  await chooseCategory(page);
  await page.selectOption("#example", { label: "Sorting Arrays" });
  await waitForSheet(page, "Sorting Arrays");

  await page.selectOption("#example", "");
  const state = await page.evaluate(() => ({
    display: document.getElementById("curCheatSheet").style.display,
    children: document.getElementById("curCheatSheet").children.length,
    label: document.getElementById("curCheatSheet").getAttribute("aria-label"),
    footnote: document.getElementById("showFootNote").style.display,
  }));
  await page.close();

  assert.equal(state.display, "none");
  assert.equal(state.children, 0);
  assert.equal(state.label, "");
  assert.equal(state.footnote, "none");
});

// ---------------------------------------------------------------------------
// Hash routing. The slug a link carries, and what the address bar says back.
// ---------------------------------------------------------------------------

/** Who is selected, and what the address bar is showing for it. */
function readSelection() {
  return {
    category: document.getElementById("category").value,
    example: document.getElementById("example").value,
    hash: location.hash,
  };
}

test("a link's fragment selects the cheatsheet it names", { skip }, async () => {
  const slug = "javascript/arrays/splicing-arrays";
  const { page } = await openPage(`#${slug}`);
  await waitForSheet(page, "Splicing Arrays");
  const state = await page.evaluate(readSelection);
  const label = await page.getAttribute("#curCheatSheet", "aria-label");
  await page.close();

  assert.equal(state.category, "javascript");
  assert.equal(state.example, slug);
  // The graphic as well as the dropdown: a link that set the control and drew
  // nothing would read as working from the address bar alone.
  assert.equal(label, "Splicing Arrays cheat sheet");
  assert.equal(state.hash, `#${slug}`);
});

test("a fragment resolves against the category it belongs to, not the first one", { skip }, async () => {
  // The second category under `/two/` holds the back half of the eleven, so a
  // link into it only works if the category travelled with the entry. Reading
  // the category off the front of the slug would send every one of these to
  // `javascript`, where the option does not exist.
  const entry = twoCategories().categories[1].cheatsheets[0];
  const slug = entry.id;
  const { page } = await openPage(`two/#${slug}`);
  await waitForSheet(page, entry.title);
  const state = await page.evaluate(readSelection);
  const shown = await page.evaluate(readShown);
  await page.close();

  assert.equal(state.category, "second");
  assert.equal(state.example, slug);
  assert.deepEqual(shown, expectShown(twoCategories(), "second"));
});

test("a fragment naming nothing in the catalog arrives as if it were absent", { skip }, async () => {
  // A renamed folder, a hand typed link, a slug from an older catalog. The
  // page falls back to the single category preselection rather than sitting
  // empty behind a fragment the reader cannot see failing.
  const { page } = await openPage("one/#javascript/arrays/no-such-sheet");
  const state = await page.evaluate(readSelection);
  await page.close();

  assert.equal(state.category, "javascript");
  assert.equal(state.example, "");
  // And the dead slug is cleared rather than kept as evidence of the typo.
  // The fragment is a statement about what is on screen, so one naming a sheet
  // the page is not showing is the exact inconsistency the fragment exists to
  // prevent - and a reader who copied the address bar from here would pass the
  // dead link on. What went wrong is still in their history and in whatever
  // sent them; the address bar is not the place to keep it.
  assert.equal(state.hash, "");
});

test("a dead fragment is cleared even when no category is preselected", { skip }, async () => {
  // The one category catalog clears this by way of the preselection calling
  // `selectCheatsheet()`, so the case above passes without the refusal itself
  // doing anything. With two categories nothing is preselected, which is the
  // arrival that proves the fragment is cleared where it is refused rather
  // than downstream of something that happens to run beside it.
  const { page } = await openPage("two/#javascript/arrays/no-such-sheet");
  const state = await page.evaluate(readSelection);
  await page.close();

  assert.equal(state.category, "");
  assert.equal(state.example, "");
  assert.equal(state.hash, "");
});

test("a percent escaped fragment resolves to the same cheatsheet", { skip }, async () => {
  // A slash is legal in a fragment and the page writes one, but a client that
  // escapes it on the way out should not produce a dead link.
  const { page } = await openPage("#javascript%2Farrays%2Fsorting-arrays");
  await waitForSheet(page, "Sorting Arrays");
  const state = await page.evaluate(readSelection);
  await page.close();

  assert.equal(state.example, "javascript/arrays/sorting-arrays");
});

test("a malformed fragment is turned down rather than throwing", { skip }, async () => {
  // `decodeURIComponent("%zz")` throws, and the call sits in the page's top
  // level start up block, so an unguarded one would take the catalog down with
  // it and the reader would get the "could not be loaded" paragraph.
  const { page } = await openPage("one/#%zz");
  const state = await page.evaluate(() => ({
    category: document.getElementById("category").value,
    example: document.getElementById("example").value,
    error: getComputedStyle(document.getElementById("catalogError")).display,
  }));
  await page.close();

  assert.equal(state.error, "none");
  assert.equal(state.category, "javascript");
  assert.equal(state.example, "");
});

test("a malformed fragment is cleared too, where no category is preselected", { skip }, async () => {
  // The case above is turned down but says nothing about the address bar, and
  // against one category the preselection would clear it either way. With two
  // categories nothing is preselected, so this is the arrival that reads the
  // refusal's own clearing. A malformed escape is not a slug and is not worth
  // copying as a link, so it leaves no fragment behind.
  const { page } = await openPage("two/#%zz");
  const state = await page.evaluate(readSelection);
  const error = await page.evaluate(
    () => getComputedStyle(document.getElementById("catalogError")).display
  );
  await page.close();

  assert.equal(error, "none");
  assert.equal(state.category, "");
  assert.equal(state.example, "");
  assert.equal(state.hash, "");
});

test("an arrival with no fragment writes nothing to the address bar", { skip }, async () => {
  // The arrival most readers make, and the one the refusal must not touch:
  // nothing was named, so nothing is cleared, and the back button still means
  // "the page before this one" rather than this page without its fragment. A
  // new page sits on `about:blank`, which stands in for wherever the reader
  // came from.
  //
  // What this does not pin is the `location.hash` guard in front of the
  // clearing. `replaceState` pushes no entry either way, so making the call
  // unconditional leaves the length and the back destination identical -
  // measured, not assumed. The guard saves a pointless call rather than a
  // history entry, and no test can tell the two versions apart here.
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const entries = await page.evaluate(() => history.length);

  await page.goto(site.base);
  await waitForCatalog(page, "the plain arrival, with no fragment named");
  const state = await page.evaluate(readSelection);
  const after = await page.evaluate(() => history.length);

  await page.goBack();
  const left = page.url();
  await page.close();

  assert.equal(state.hash, "");
  assert.equal(
    after,
    entries + 1,
    `the arrival wrote ${after - entries - 1} history entries beyond itself`
  );
  assert.equal(left, "about:blank", "one press of back leaves by the way the reader came in");
});

test("the address bar follows the selection the reader makes", { skip }, async () => {
  const { page } = await openPage();
  await chooseCategory(page);
  const hash = () => page.evaluate(() => location.hash);

  assert.equal(await hash(), "");
  await page.selectOption("#example", { label: "Concating Arrays" });
  assert.equal(await hash(), "#javascript/arrays/concating-arrays");

  await page.selectOption("#example", { label: "Slicing Arrays" });
  assert.equal(await hash(), "#javascript/arrays/slicing-arrays");

  // Nothing is selected any more, so the fragment names nothing. A link copied
  // here should be the page rather than the last sheet the reader closed.
  await page.selectOption("#example", "");
  assert.equal(await hash(), "");
  await page.close();
});

test("changing the category clears the fragment with the selection", { skip }, async () => {
  const { page } = await openPage("two/");
  await page.selectOption("#category", "javascript");
  await page.selectOption("#example", { index: 1 });
  await waitForSheet(page, twoCategories().categories[0].cheatsheets[0].title);

  await page.selectOption("#category", "second");
  const state = await page.evaluate(readSelection);
  await page.close();

  assert.equal(state.example, "");
  assert.equal(state.hash, "");
});

test("looking at four cheatsheets leaves the back button where it was", { skip }, async () => {
  // The reason `replaceState` is used rather than an assignment to
  // `location.hash`. With a push per selection the reader's way out of the
  // page recedes by one every time they change their mind.
  const { page } = await openPage();
  // Before the baseline is read. Choosing a category replaces the fragment
  // rather than pushing one, so it costs no entry either way, but a baseline
  // taken after it is the honest one to count four selections against.
  await chooseCategory(page);
  const length = () => page.evaluate(() => history.length);
  const entries = await length();

  for (const label of ["Sorting Arrays", "Slicing Arrays", "Random Sort Array", "Sorting Arrays"]) {
    await page.selectOption("#example", { label });
  }
  const after = await length();
  await page.close();

  assert.equal(after, entries, `${after - entries} history entries were pushed by four selections`);
});

// ---------------------------------------------------------------------------
// The console guidance, which is three lines about one thing.
// ---------------------------------------------------------------------------

/** Whether each line telling the reader to open the console is rendered. */
function readConsoleGuidance() {
  const shown = (id) => getComputedStyle(document.getElementById(id)).display !== "none";
  return {
    intro: shown("consoleIntro"),
    step: shown("consoleStep"),
    footnote: shown("showFootNote"),
  };
}

test("nothing asks for the console before a cheatsheet is chosen", { skip }, async () => {
  const { page } = await openPage();
  const guidance = await page.evaluate(readConsoleGuidance);
  await page.close();

  assert.deepEqual(guidance, { intro: false, step: false, footnote: false });
});

test("the console guidance follows the selected cheatsheet's kind", { skip }, async () => {
  const sheets = manifest.categories[0].cheatsheets;
  const { page } = await openPage("drawn/");
  const guidance = () => page.evaluate(readConsoleGuidance);

  // A script the page injects: all three lines are true, so all three show.
  await page.selectOption("#example", sheets[0].id);
  await waitForSheet(page, sheets[0].title);
  assert.deepEqual(await guidance(), { intro: true, step: true, footnote: true });

  // A sheet that runs nothing. The fault this closes: the heading blurb and
  // the third step were in the markup unconditionally, so the page told the
  // reader to open a console that nothing would ever write to, and the
  // footnote underneath pointed back up at an instruction that did not apply.
  await page.selectOption("#example", sheets[DRAWN_INDEX].id);
  await waitForSheet(page, sheets[DRAWN_INDEX].title);
  assert.deepEqual(await guidance(), { intro: false, step: false, footnote: false });

  // And back, so the hiding is a state rather than a one way door.
  await page.selectOption("#example", sheets[0].id);
  await waitForSheet(page, sheets[0].title);
  assert.deepEqual(await guidance(), { intro: true, step: true, footnote: true });
  await page.close();
});

test("the step keeps its number when it comes back", { skip }, async () => {
  // `display: block` on an `li` takes its marker with it, so the third step
  // would return as an unnumbered line in a numbered list.
  const { page } = await openPage();
  await chooseCategory(page);
  await page.selectOption("#example", { label: "Sorting Arrays" });
  const display = await page.evaluate(
    () => getComputedStyle(document.getElementById("consoleStep")).display
  );
  await page.close();

  assert.equal(display, "list-item");
});

test("a sheet that runs nothing has no script element injected for it", { skip }, async () => {
  // The guidance above is only honest if it matches what the page does, and
  // what it does is inject for `run` alone.
  const sheets = manifest.categories[0].cheatsheets;
  const { page } = await openPage("drawn/");
  const injected = () =>
    page.evaluate(() => document.querySelectorAll("body > script[src]").length);

  await page.selectOption("#example", sheets[DRAWN_INDEX].id);
  await waitForSheet(page, sheets[DRAWN_INDEX].title);
  assert.equal(await injected(), 0);

  await page.selectOption("#example", sheets[0].id);
  await waitForSheet(page, sheets[0].title);
  assert.equal(await injected(), 1);
  await page.close();
});

test("a committed unrun cheatsheet draws, injects nothing and asks for no console", { skip }, async () => {
  // The case above makes the same claim against `/drawn/`, which is the real
  // catalog with one entry's `kind` rewritten in memory. This one makes it
  // against cheatsheets that are actually committed, which the catalog has
  // held since the `html-css` category landed on 2026.10.19 - so the claim is
  // about folders on disk rather than about a manifest a test invented.
  //
  // Three things in one case because they are one behaviour: a payload that is
  // not a `run` payload is never injected, so the graphic is composed, no
  // script element is appended, and the three lines of console guidance stay
  // down.
  //
  // **The kinds it covers are every kind but `run`, not `read` alone.** It
  // asserted `read` on every sheet in the category until 2026.10.26, when
  // **HTML APIs** brought the first five `embed` payloads - and the assertion
  // failed on them while the behaviour it was written for held perfectly,
  // because the page branches on `run` and nothing else. Naming one of the
  // three other kinds made the case a test of what the category happened to
  // contain rather than of what the page does with a payload it will not run.
  const category = manifest.categories.find((entry) => entry.id === "html-css");
  assert.ok(category, "the catalog no longer holds the html-css category");
  const { page } = await openPage();
  await chooseCategory(page, "html-css");

  const seen = [];
  for (const sheet of category.cheatsheets) {
    assert.notEqual(sheet.kind, "run", `${sheet.id} is a run payload, which this case is not about`);
    await page.selectOption("#example", sheet.id);
    await waitForSheet(page, sheet.title);
    seen.push(
      await page.evaluate(() => ({
        drawn: document.querySelector("#curCheatSheet > svg > title")?.textContent,
        label: document.getElementById("curCheatSheet").getAttribute("aria-label"),
        injected: document.querySelectorAll("body > script[src]").length,
        guidance: Object.values(
          (() => {
            const shown = (id) =>
              getComputedStyle(document.getElementById(id)).display !== "none";
            return {
              intro: shown("consoleIntro"),
              step: shown("consoleStep"),
              footnote: shown("showFootNote"),
            };
          })()
        ),
      }))
    );
  }
  await page.close();

  for (const [index, sheet] of category.cheatsheets.entries()) {
    assert.equal(seen[index].drawn, sheet.title, `${sheet.id} drew the wrong graphic`);
    assert.equal(seen[index].label, `${sheet.title} cheat sheet`);
    assert.equal(seen[index].injected, 0, `${sheet.id} had a script injected for it`);
    assert.deepEqual(
      seen[index].guidance,
      [false, false, false],
      `${sheet.id} asked the reader for a console nothing will write to`
    );
  }
});

// ## The three cases below are the split the case above needed
//
// It asserted one thing about every kind but `run`, which was right while the
// page did one thing with all three of them: nothing. From 2026.10.27 it does
// two, so what is common to all of them stays above - drawn, nothing injected,
// no console asked for - and what divides them is here. `embed` is framed;
// `read` and `none` are not.

/**
 * The `html-css` cheatsheets that carry a demo, and the ones that carry none.
 *
 * **Read off `demoEntry` rather than off the kind.** The two were one fact
 * until 2026.12.19 and the kind was the right thing to filter on then; the
 * catalog now records the demo apart from it, so what decides whether the page
 * frames one is the folder. Every `embed` in this category still has one, which
 * is why the split below is the same split it was.
 */
const htmlCss = manifest.categories.find((entry) => entry.id === "html-css");
const embedded = htmlCss?.cheatsheets.filter((sheet) => sheet.demoEntry) ?? [];
const unframed = htmlCss?.cheatsheets.filter((sheet) => !sheet.demoEntry) ?? [];

/** The `run` cheatsheets that carry a demo, which are the page's second case. */
const runWithDemo = manifest.categories
  .flatMap((category) => category.cheatsheets)
  .filter((sheet) => sheet.kind === "run" && sheet.demoEntry);

/** The first cheatsheet whose document declares a chart, with the document. */
const charted = (() => {
  for (const category of manifest.categories) {
    for (const sheet of category.cheatsheets) {
      const doc = JSON.parse(readFileSync(join(root, ...sheet.path.split("/"), "sheet.json"), "utf8"));
      if (doc.chart) return { sheet, category: category.id, chart: doc.chart };
    }
  }
  return null;
})();

/**
 * The frame on screen, once its document has finished loading.
 *
 * `contentFrame()` off the element rather than matching a frame by its URL:
 * the frame is replaced per selection, and the element handle is the only
 * thing that names this selection's frame rather than one that happens to
 * carry the same address.
 *
 * Waiting for `load` is what makes a click on a demo's control reliable. The
 * controls are in the static markup, so they are clickable the moment the
 * document parses, while the listeners are bound by an inline module script -
 * deferred, and run before `load`. Clicking on `domcontentloaded` presses a
 * button nothing is listening to, which reads as an empty log rather than as a
 * race.
 */
async function demoFrame(page) {
  const element = await page.waitForSelector("#sheetDemoFrame > iframe");
  const frame = await element.contentFrame();
  await frame.waitForLoadState("load");
  return frame;
}

/**
 * Presses one of a demo's controls and returns what it reported.
 *
 * Waited for rather than read straight after the click, because not every
 * control answers in the same turn: `web-storage`'s write is synchronous while
 * `fetch-and-abort`'s read awaits a response, so reading immediately gets the
 * empty panel - which looks exactly like a demo whose listeners never bound.
 * Every demo in the catalog clears `#log` on entry and writes at least one
 * line, so a non-empty panel is the signal.
 */
async function reportOf(frame, control) {
  await frame.click(control);
  await frame.waitForFunction(() => document.querySelector("#log").textContent.trim() !== "");
  return frame.textContent("#log");
}

test("the markup ships no frame, so none can have its src rewritten", () => {
  // The reason is the back button rather than tidiness. Assigning `src` to a
  // frame already in the document pushes an entry onto the joint session
  // history; the first navigation of a freshly inserted frame replaces
  // instead. A frame sitting in the markup is the shape that would tempt the
  // first form, so the markup holds none and the script makes one per
  // selection.
  assert.doesNotMatch(html, /<iframe/);
  assert.match(script, /document\.createElement\("iframe"\)/);
});

/**
 * The grant the page is held to, written out rather than read from the page.
 *
 * Pinned here on purpose: a token added to `index.html` is meant to fail this
 * file, so the addition is argued for in a commit rather than absorbed. It
 * gained `allow-forms` on 2026.10.28, because closing a `dialog` from inside
 * itself is a `<form method="dialog">` submission and the demos' own dialog
 * was therefore unclosable in the frame.
 */
const GRANT = "allow-scripts allow-forms";

test("the demo frame is granted scripts and forms, and nothing else", () => {
  assert.match(script, new RegExp('^const DEMO_SANDBOX = "' + GRANT + '";$', "m"));
  // Every assignment to a `sandbox` property, and there is to be one: the
  // constant above is only the whole answer if nothing else grants anything.
  const grants = [...script.matchAll(/\bsandbox\s*=\s*([^;\n]+)/g)].map((match) => match[1].trim());
  assert.deepEqual(grants, ["DEMO_SANDBOX"], "something other than the constant grants the frame its tokens");
  // And no string literal anywhere carries the one token that would turn the
  // sandbox into no sandbox: granted beside `allow-scripts` it makes the frame
  // same-origin with the page, free to reach `parent.document` and take its
  // own `sandbox` attribute off.
  //
  // Literal by literal rather than `doesNotMatch` over the whole file, because
  // the comment that explains the token's absence has to be free to name it -
  // and a looser `"[^"]*allow-same-origin[^"]*"` spans from a quote in one
  // comment to a quote in another and matches the prose between them. The
  // pattern forbids a newline inside a literal, which is what keeps a
  // mis-tokenized span from reaching a line it was never on.
  const literals = script.match(/"(?:[^"\\\n]|\\.)*"/g) ?? [];
  assert.deepEqual(
    literals.filter((literal) => literal.includes("allow-same-origin")),
    [],
    "a string literal grants the frame its own origin back"
  );
});

test("a committed embed cheatsheet frames the demo the manifest records for it", { skip }, async () => {
  assert.ok(embedded.length > 0, "the catalog holds no embed cheatsheet, so this proves nothing");
  const { page } = await openPage();
  await chooseCategory(page, "html-css");

  const seen = [];
  for (const sheet of embedded) {
    await page.selectOption("#example", sheet.id);
    await page.waitForSelector("#sheetDemoFrame > iframe");
    await waitForSheet(page, sheet.title);
    seen.push(
      await page.evaluate(() => {
        const frames = document.querySelectorAll("#sheetDemoFrame > iframe");
        const frame = frames[0];
        return {
          frames: frames.length,
          // `getAttribute` rather than `.src`, which the browser resolves: the
          // claim is that the manifest's own path is what was asked for.
          src: frame.getAttribute("src"),
          sandbox: frame.getAttribute("sandbox"),
          title: frame.getAttribute("title"),
          shown: getComputedStyle(document.getElementById("sheetDemo")).display,
          link: document.getElementById("sheetDemoLink").getAttribute("href"),
        };
      })
    );
  }
  await page.close();

  for (const [index, sheet] of embedded.entries()) {
    assert.equal(seen[index].frames, 1, `${sheet.id} framed ${seen[index].frames} demos`);
    assert.equal(seen[index].src, sheet.demoEntry, `${sheet.id} framed something other than its demo`);
    assert.equal(seen[index].sandbox, GRANT, `${sheet.id} was framed with the wrong grant`);
    // A frame is a document in the accessibility tree, and "iframe" is what is
    // announced for one with no title.
    assert.equal(seen[index].title, `${sheet.title} live demo`);
    assert.notEqual(seen[index].shown, "none", `${sheet.id} framed its demo out of sight`);
    assert.equal(seen[index].link, sheet.demoEntry, `${sheet.id} offered the wrong demo at full permissions`);
  }
});

test("and a cheatsheet whose folder holds no demo frames nothing at all", { skip }, async () => {
  assert.ok(unframed.length > 0, "every html-css cheatsheet carries a demo, so this proves nothing");
  const { page } = await openPage();
  await chooseCategory(page, "html-css");

  const seen = [];
  for (const sheet of unframed) {
    await page.selectOption("#example", sheet.id);
    await waitForSheet(page, sheet.title);
    seen.push(
      await page.evaluate(() => ({
        frames: document.querySelectorAll("#sheetDemoFrame > iframe").length,
        shown: getComputedStyle(document.getElementById("sheetDemo")).display,
      }))
    );
  }
  await page.close();

  for (const [index, sheet] of unframed.entries()) {
    assert.equal(seen[index].frames, 0, `${sheet.id} records no demo and was framed anyway`);
    assert.equal(seen[index].shown, "none", `${sheet.id} showed the demo paragraph with no demo under it`);
  }
});

test("a run cheatsheet that carries a demo gets both, and says so", { skip }, async () => {
  // The whole of what `interactive-html` changed, read off the page. Until
  // 2026.12.19 a folder holding a script *and* a demo had to choose: the
  // builder read the demo as proof of `embed`, so the script became
  // unreachable and the three console lines were hidden on a sheet whose
  // payload still logged. Both halves are now the same selection's.
  assert.ok(runWithDemo.length > 0, "no run cheatsheet in the catalog carries a demo, so this proves nothing");
  const { page } = await openPage();

  const seen = [];
  for (const sheet of runWithDemo) {
    await chooseCategory(page, sheet.path.split("/")[0]);
    await page.selectOption("#example", sheet.id);
    await page.waitForSelector("#sheetDemoFrame > iframe");
    await waitForSheet(page, sheet.title);
    seen.push(
      await page.evaluate(() => {
        // `[src]`, because the page's own module script is in the body too and
        // carries none: it is the script doing the injecting.
        const injected = [...document.querySelectorAll("body > script[type=module][src]")];
        const frame = document.querySelector("#sheetDemoFrame > iframe");
        return {
          // The payload, with the per selection query the page appends: a
          // module is registered once per URL per document, so the page's own
          // counter is part of the address it injects.
          injected: injected.map((script) => script.getAttribute("src")),
          framed: frame?.getAttribute("src") ?? null,
          demoShown: getComputedStyle(document.getElementById("sheetDemo")).display,
          sourceShown: getComputedStyle(document.getElementById("sheetSource")).display,
          console: ["consoleIntro", "selectExample", "consoleStep"].map(
            (id) => getComputedStyle(document.getElementById(id)).display !== "none"
          ),
        };
      })
    );
  }
  await page.close();

  for (const [index, sheet] of runWithDemo.entries()) {
    const read = seen[index];
    assert.equal(read.injected.length, 1, `${sheet.id} injected ${read.injected.length} scripts`);
    assert.match(
      read.injected[0],
      new RegExp(`^${sheet.payload.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\?select=\\d+$`),
      `${sheet.id} injected ${JSON.stringify(read.injected[0])} rather than its own payload`
    );
    assert.equal(read.framed, sheet.demoEntry, `${sheet.id} framed ${JSON.stringify(read.framed)}`);
    assert.notEqual(read.demoShown, "none", `${sheet.id} framed its demo out of sight`);
    // The source listing is the `read` kind's surface and stays down: a demo is
    // not a payload, so gaining one takes nothing else away and adds nothing
    // else either.
    assert.equal(read.sourceShown, "none", `${sheet.id} listed a source it has no payload to list`);
    // And the console guidance still shows, because the sheet still runs. That
    // is the half the old reading took away.
    assert.deepEqual(read.console, [true, true, true], `${sheet.id} runs and asked for no console`);
  }
});

test("a charted cheatsheet draws its figure beside the demo, from the point its document names", { skip }, async () => {
  assert.ok(charted, "no cheatsheet document declares a chart, so this proves nothing");
  const { page } = await openPage();
  await chooseCategory(page, charted.category);
  await page.selectOption("#example", charted.sheet.id);
  await waitForSheet(page, charted.sheet.title);
  await page.waitForSelector("#sheetDemoChart svg");

  const read = await page.evaluate(() => {
    const box = document.getElementById("sheetDemoChart");
    const svg = box.querySelector("svg");
    const named = (name) => svg.querySelector(`[data-name="${name}"]`);
    return {
      shown: getComputedStyle(box).display,
      label: box.getAttribute("aria-label"),
      // No width and no height on the element, and a viewBox kept: the chart
      // scales to the column the row leaves it, exactly as the sheet does.
      width: svg.getAttribute("width"),
      viewBox: svg.getAttribute("viewBox"),
      title: named("point") ? svg.querySelector("title")?.textContent : null,
      point: named("point")
        ? { cx: Number(named("point").getAttribute("cx")), cy: Number(named("point").getAttribute("cy")) }
        : null,
      ground: named("background")?.getAttribute("fill") ?? null,
    };
  });
  await page.close();

  assert.notEqual(read.shown, "none", "the chart box is in the document and out of sight");
  assert.equal(read.width, null, "the chart carries a width, so it cannot scale to its column");
  assert.ok(read.viewBox, "the chart carries no viewBox to scale by");
  assert.equal(read.title, charted.chart.label, "the chart is not named after the figure it draws");
  assert.ok(read.point, "the chart drew no point");
  assert.match(
    read.label,
    new RegExp(`^${charted.chart.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}: `),
    "the box does not name the reading, and everything inside a role=img is presentational"
  );
  // The figure is drawn in the set composition the sheet names, which is the
  // reason it is composed through the API rather than written as markup.
  const theme = compositionNamed(charted.sheet.composition).theme;
  assert.equal(read.ground, theme.colors.navy, "the chart stands on a ground the sheet does not");
});

test("the demo channel carries values from the frame alone, and comes down with it", { skip }, async () => {
  // The narrow channel, from both ends. What it may carry is two numbers; what
  // it may carry them *from* is the frame this selection put in the document,
  // which is what keeps a message from anywhere else - another frame, a script
  // on the page, an extension - out of the figure.
  assert.ok(charted, "no cheatsheet document declares a chart, so this proves nothing");
  const { page } = await openPage();
  await chooseCategory(page, charted.category);
  await page.selectOption("#example", charted.sheet.id);
  await waitForSheet(page, charted.sheet.title);
  await page.waitForSelector("#sheetDemoChart svg");

  const pointAt = () =>
    page.evaluate(() => {
      const point = document.querySelector('#sheetDemoChart [data-name="point"]');
      return point
        ? { cx: Number(point.getAttribute("cx")), cy: Number(point.getAttribute("cy")) }
        : null;
    });
  const start = await pointAt();
  assert.ok(start, "the charted sheet drew no point");

  // --- A message from the page itself is not the frame's.
  await page.evaluate((note) => window.postMessage(note, "*"), {
    channel: "cheatsheet-demo",
    type: "values",
    values: { x: 10, y: 10 },
  });
  await page.waitForTimeout(100);
  assert.deepEqual(await pointAt(), start, "a message from the page moved the point");

  // --- The frame's own message does move it.
  const element = await page.waitForSelector("#sheetDemoFrame > iframe");
  const frame = await element.contentFrame();
  await frame.waitForLoadState("load");
  const corner = { x: charted.chart.x.max, y: charted.chart.y.max };
  await frame.evaluate(
    (values) =>
      parent.postMessage({ channel: "cheatsheet-demo", type: "values", values }, "*"),
    corner
  );
  await page.waitForFunction((was) => {
    const point = document.querySelector('#sheetDemoChart [data-name="point"]');
    return point && Number(point.getAttribute("cx")) !== was.cx;
  }, start);
  const moved = await pointAt();
  assert.ok(moved.cx > start.cx, `the point went from ${start.cx} to ${moved.cx} on the far corner`);
  assert.ok(moved.cy < start.cy, `the point went from ${start.cy} to ${moved.cy} on the far corner`);

  // --- And a value that is not a number is not a reading.
  await frame.evaluate(() =>
    parent.postMessage(
      { channel: "cheatsheet-demo", type: "values", values: { x: "9", y: {} } },
      "*"
    )
  );
  await page.waitForTimeout(100);
  assert.deepEqual(await pointAt(), moved, "a reading that is not two numbers was drawn anyway");

  // --- The next selection takes the frame, and the channel with it.
  const plain = manifest.categories
    .flatMap((category) => category.cheatsheets)
    .find((sheet) => !sheet.demoEntry && sheet.id !== charted.sheet.id);
  assert.ok(plain, "every cheatsheet in the catalog carries a demo, so this proves nothing");
  await chooseCategory(page, plain.path.split("/")[0]);
  await page.selectOption("#example", plain.id);
  await waitForSheet(page, plain.title);
  const after = await page.evaluate(() => ({
    frames: document.querySelectorAll("#sheetDemoFrame > iframe").length,
    chart: document.querySelectorAll("#sheetDemoChart svg").length,
    shown: getComputedStyle(document.getElementById("sheetDemoChart")).display,
    label: document.getElementById("sheetDemoChart").getAttribute("aria-label"),
  }));
  assert.equal(after.frames, 0, "the frame outlived the selection it belonged to");
  assert.equal(after.chart, 0, "the chart outlived the frame that was moving it");
  assert.equal(after.shown, "none", "the chart box is empty and still shown");
  assert.equal(after.label, "", "the chart box still names a reading nothing is drawing");

  // A reading now has nowhere to land: there is no frame, so the guard drops
  // every message before it reaches the figure.
  await page.evaluate((note) => window.postMessage(note, "*"), {
    channel: "cheatsheet-demo",
    type: "values",
    values: { x: 1, y: 1 },
  });
  await page.waitForTimeout(100);
  assert.equal(
    await page.evaluate(() => document.querySelectorAll("#sheetDemoChart svg").length),
    0,
    "a message drew a chart onto a selection that declares none"
  );
  await page.close();
});

test("the frame comes down on the next selection and on a category change", { skip }, async () => {
  // Taking it down matters more than taking the injected script element down
  // did: a script that has run is inert, while a frame left in place keeps a
  // live document in it with its observers and timers still going. The
  // observers demo is chosen first for exactly that reason.
  const observers = embedded.find((sheet) => sheet.id.endsWith("element-observers")) ?? embedded[0];
  const reading = unframed[0];
  const { page } = await openPage();
  const frames = () => page.evaluate(() => document.querySelectorAll("#sheetDemoFrame > iframe").length);
  await chooseCategory(page, "html-css");

  await page.selectOption("#example", observers.id);
  await page.waitForSelector("#sheetDemoFrame > iframe");
  assert.equal(await frames(), 1);

  // On to a sheet with no demo of its own.
  await page.selectOption("#example", reading.id);
  await waitForSheet(page, reading.title);
  assert.equal(await frames(), 0, "a read cheatsheet was shown under the previous demo");

  // Back to one with a demo, then out of the category entirely.
  await page.selectOption("#example", observers.id);
  await page.waitForSelector("#sheetDemoFrame > iframe");
  assert.equal(await frames(), 1);
  await page.selectOption("#category", "javascript");
  assert.equal(await frames(), 0, "the demo outlived the category it belonged to");

  // And the blank option, which is how a reader puts a sheet back down.
  await page.selectOption("#category", "html-css");
  await page.selectOption("#example", observers.id);
  await page.waitForSelector("#sheetDemoFrame > iframe");
  await page.selectOption("#example", "");
  assert.equal(await frames(), 0, "the demo stayed up after the sheet was taken down");
  await page.close();
});

test("the framed demo runs, and reports the refusal its opaque origin gives it", { skip }, async () => {
  // What the sandbox decision costs, asserted rather than described. An
  // `allow-scripts` frame has no origin of its own, so it has no storage
  // either - and the storage demo says so instead of throwing, which is a true
  // thing for a storage cheatsheet to show. If this case ever reads a written
  // value, `allow-same-origin` has been granted somewhere.
  const storage = embedded.find((sheet) => sheet.id.endsWith("web-storage"));
  assert.ok(storage, "the catalog no longer holds the web-storage demo");
  const { page } = await openPage();
  await chooseCategory(page, "html-css");
  await page.selectOption("#example", storage.id);

  // The demo's own controls, pressed through the frame: this is the whole of
  // what "reachable from the page" means.
  const demo = await demoFrame(page);
  const refused = await reportOf(demo, "#write");
  assert.match(refused, /no storage on this origin/, `the frame reported ${JSON.stringify(refused)}`);

  // And something the opaque origin does not take away, so the case is not
  // passing because the demo is broken.
  const fetching = embedded.find((sheet) => sheet.id.endsWith("fetch-and-abort"));
  assert.ok(fetching, "the catalog no longer holds the fetch-and-abort demo");
  await page.selectOption("#example", fetching.id);
  const live = await demoFrame(page);
  const answered = await reportOf(live, "#read");
  assert.match(answered, /status: 200/, `the frame reported ${JSON.stringify(answered)}`);
  await page.close();
});

test("and framing five demos leaves the back button where it was", { skip }, async () => {
  // The claim the markup case above is the source-text half of. A frame whose
  // `src` is reassigned pushes onto the joint session history, so five demos
  // would put five entries between the reader and wherever they arrived from.
  const { page } = await openPage();
  await chooseCategory(page, "html-css");
  const depth = await page.evaluate(() => history.length);
  for (const sheet of embedded) {
    await page.selectOption("#example", sheet.id);
    await page.waitForSelector("#sheetDemoFrame > iframe");
    await waitForSheet(page, sheet.title);
  }
  assert.equal(
    await page.evaluate(() => history.length),
    depth,
    `framing ${embedded.length} demos moved the history depth`
  );
  await page.close();
});

// ## What a `read` cheatsheet is given
//
// The three cases above split what the page does with a payload into `embed`
// and everything else, because from 2026.10.27 it did two things with four
// kinds. From 2026.12.08 it does three, and these are the third's half: the
// destination, the teardown, and the one claim neither of the other two kinds
// can satisfy.
//
// The last of those is the case this section exists for. Measured on
// 2026.12.07, a `read` sheet differed from a `run` sheet by four absences and
// no additions and was identical to an `embed` sheet but for the frame - so
// "the page ignores this kind" passed every case in this file in silence,
// because every case about a non-`run` payload asserted an absence. An
// assertion that the page shows something for `read` that it shows for neither
// of the other two is what fails if the surface is ever taken away again.

/** The `read` cheatsheets the catalog holds, and the ones that are not read. */
const readable = htmlCss?.cheatsheets.filter((sheet) => sheet.kind === "read") ?? [];
const unlisted = htmlCss?.cheatsheets.filter((sheet) => sheet.kind !== "read") ?? [];

/** What the source box is showing, and what is in it. */
function readSourceBox() {
  const shown = (id) => getComputedStyle(document.getElementById(id)).display !== "none";
  const code = document.getElementById("sheetSourceCode");
  return {
    box: shown("sheetSource"),
    listing: shown("sheetSourcePre"),
    error: shown("sheetSourceError"),
    // The text, not the markup: a payload set as `textContent` is escaped by
    // definition, so reading `innerHTML` back is how the escaping is held.
    text: code.textContent,
    html: code.innerHTML,
    link: document.getElementById("sheetSourceLink").getAttribute("href"),
    label: document.getElementById("sheetSourceLink").textContent,
  };
}

test("the source listing ships hidden rather than shown empty", () => {
  // Same claim as the console guidance's, for the same reason: a box whose
  // contents are correct only after the first selection would still be
  // offering every arriving reader a heading with nothing under it.
  for (const id of ["sheetSource", "sheetSourceError"]) {
    assert.match(
      html,
      new RegExp(`id="${id}"[^>]*style="display:none"`),
      `#${id} is not hidden in the markup`
    );
  }
});

test("the source is listed for a read payload and for nothing else", () => {
  assert.match(script, /if \(entry\.kind === "read" && entry\.payload\) showSource\(entry, token\)/);
  // Set as text, never as markup. A `read` payload may be `.html`, so this is
  // the line between listing a file and parsing it into the page.
  assert.match(script, /sourceCode\.textContent = text/);
  assert.doesNotMatch(script, /sourceCode\.innerHTML/);
});

test("a committed read cheatsheet lists the payload the manifest records for it", { skip }, async () => {
  assert.ok(readable.length > 0, "the catalog holds no read cheatsheet, so this proves nothing");
  const { page } = await openPage();
  await chooseCategory(page, "html-css");

  const seen = [];
  for (const sheet of readable) {
    await page.selectOption("#example", sheet.id);
    await waitForSheet(page, sheet.title);
    await page.waitForFunction(
      () => document.getElementById("sheetSourceCode").textContent !== ""
    );
    seen.push(await page.evaluate(readSourceBox));
  }
  await page.close();

  for (const [index, sheet] of readable.entries()) {
    const box = seen[index];
    assert.ok(box.box, `${sheet.id} listed its source out of sight`);
    assert.ok(box.listing, `${sheet.id} showed the box with the listing taken out of it`);
    assert.equal(box.error, false, `${sheet.id} reported its own payload unreadable`);
    assert.equal(box.link, sheet.payload, `${sheet.id} offered the wrong file`);
    assert.equal(box.label, `Open the ${sheet.title} file in its own tab`);
    // The file's own first line, read off disk rather than described, which is
    // what says the listing is this payload and not the one before it.
    const file = readFileSync(join(root, sheet.payload), "utf8");
    assert.equal(box.text, file, `${sheet.id} listed something other than its payload`);
    // And the bytes are escaped. Every `read` payload in `html-css` is markup
    // or a stylesheet, so a `<` listed as a `<` would have been parsed.
    assert.ok(
      !box.html.includes("<") || box.html.includes("&lt;"),
      `${sheet.id} listed its payload as markup rather than as text`
    );
  }
});

/**
 * The `read` cheatsheets the walk above cannot reach, and why they need their
 * own.
 *
 * `readable` is `html-css` alone, so every payload it lists is `.html` or
 * `.css` - a file the page's `run` branch could only ever refuse. The four
 * `read` payloads written in the language that branch *accepts* are all in
 * `javascript`: the two **JS Versions** sheets and, from 2026.12.17, the two
 * **JS Modules** sheets. For those four the kind is the only thing standing
 * between listing a file and injecting it, and nothing asserted that it stood.
 *
 * A `.js` payload injected as the module the `run` branch makes would not fail
 * quietly either. `exporting-from-a-module.js` ends on a re-export from
 * `./reader.js` and `importing-into-a-module.js` opens on an import of it;
 * neither file exists, so the reader gets a failed module fetch in the console
 * of a sheet whose own note says nothing is written to the console. The
 * markdown sheets are swept in with them because the same kind decides them.
 */
const readElsewhere = manifest.categories
  .filter((category) => category.id !== "html-css")
  .flatMap((category) =>
    category.cheatsheets
      .filter((sheet) => sheet.kind === "read")
      .map((sheet) => ({ ...sheet, category: category.id }))
  );

test("a read payload is listed and never injected, in every category the catalog has", { skip }, async () => {
  assert.ok(readElsewhere.length > 0, "no read cheatsheet outside html-css, so this proves nothing");
  const { page, logged } = await openPage();

  const seen = [];
  for (const sheet of readElsewhere) {
    logged.length = 0;
    await chooseCategory(page, sheet.category);
    await page.selectOption("#example", sheet.id);
    await waitForSheet(page, sheet.title);
    await page.waitForFunction(
      () => document.getElementById("sheetSourceCode").textContent !== ""
    );
    seen.push({
      box: await page.evaluate(readSourceBox),
      guidance: await page.evaluate(readConsoleGuidance),
      // Every script the page is carrying, so "the payload was not injected"
      // is read off the document rather than inferred from its silence.
      injected: await page.evaluate(() =>
        [...document.querySelectorAll("script[src]")].map((node) => node.getAttribute("src"))
      ),
      logged: [...logged],
    });
  }
  await page.close();

  for (const [index, sheet] of readElsewhere.entries()) {
    const { box, guidance, injected, logged: wrote } = seen[index];
    assert.equal(box.text, readFileSync(join(root, sheet.payload), "utf8"), `${sheet.id} listed other bytes`);
    assert.equal(box.error, false, `${sheet.id} reported its own payload unreadable`);
    assert.equal(box.link, sheet.payload, `${sheet.id} offered the wrong file`);
    assert.deepEqual(
      guidance,
      { intro: false, step: false, footnote: false },
      `${sheet.id} is read rather than run and asked for the console anyway`
    );
    assert.deepEqual(
      injected.filter((src) => src.startsWith(sheet.payload)),
      [],
      `${sheet.id} was injected as well as listed`
    );
    assert.deepEqual(wrote, [], `${sheet.id} wrote to the console, so something ran`);
  }
});

test("and a cheatsheet of any other kind lists nothing at all", { skip }, async () => {
  assert.ok(unlisted.length > 0, "the catalog holds nothing but read sheets, so this proves nothing");
  const { page } = await openPage();
  await chooseCategory(page, "html-css");

  const seen = [];
  for (const sheet of unlisted) {
    await page.selectOption("#example", sheet.id);
    await waitForSheet(page, sheet.title);
    seen.push(await page.evaluate(readSourceBox));
  }
  await page.close();

  for (const [index, sheet] of unlisted.entries()) {
    assert.equal(seen[index].box, false, `${sheet.id} is kind ${sheet.kind} and was listed anyway`);
    assert.equal(seen[index].text, "", `${sheet.id} left a payload in the listing`);
  }
});

test("the listing comes down on the next selection and on a category change", { skip }, async () => {
  // The frame's own teardown case, read against the listing: a selection that
  // has no source of its own still has to take the last one's away, or one
  // sheet's file sits under another sheet's graphic.
  const listed = readable[0];
  const other = unlisted[0];
  const { page } = await openPage();
  const box = () => page.evaluate(readSourceBox);
  await chooseCategory(page, "html-css");

  await page.selectOption("#example", listed.id);
  await page.waitForFunction(() => document.getElementById("sheetSourceCode").textContent !== "");
  assert.ok((await box()).box);

  // On to a sheet with no source of its own.
  await page.selectOption("#example", other.id);
  await waitForSheet(page, other.title);
  assert.equal((await box()).box, false, `a ${other.kind} cheatsheet was shown under the last listing`);

  // Back to one with a listing, then out of the category entirely.
  await page.selectOption("#example", listed.id);
  await page.waitForFunction(() => document.getElementById("sheetSourceCode").textContent !== "");
  assert.ok((await box()).box);
  await page.selectOption("#category", "javascript");
  assert.equal((await box()).box, false, "the listing outlived the category it belonged to");

  // And the blank option, which is how a reader puts a sheet back down.
  await page.selectOption("#category", "html-css");
  await page.selectOption("#example", listed.id);
  await page.waitForFunction(() => document.getElementById("sheetSourceCode").textContent !== "");
  await page.selectOption("#example", "");
  const down = await box();
  assert.equal(down.box, false, "the listing stayed up after the sheet was taken down");
  assert.equal(down.text, "", "the listing kept its payload after the sheet was taken down");
  assert.equal(down.link, null, "the listing kept its link after the sheet was taken down");
  await page.close();
});

test("the page says something on a read sheet that it says on neither other kind", { skip }, async () => {
  // The case the whole section is for. Every other case about a non-`run`
  // payload asserts an absence, so a page that did nothing with `read` passed
  // all of them - and did, from the first `read` sheet in 2026.10.19 until
  // 2026.12.08. This one is the addition, and it is read as page text rather
  // than as an element id so that taking the box away and leaving the id
  // cannot satisfy it.
  const { page } = await openPage();
  const text = async (categoryId, sheet) => {
    await chooseCategory(page, categoryId);
    await page.selectOption("#example", sheet.id);
    await waitForSheet(page, sheet.title);
    if (sheet.kind === "read") {
      await page.waitForFunction(() => document.getElementById("sheetSourceCode").textContent !== "");
    }
    return page.evaluate(() => document.body.innerText);
  };

  const javascript = manifest.categories.find((entry) => entry.id === "javascript");
  const running = javascript.cheatsheets.find((sheet) => sheet.kind === "run");
  const framing = javascript.cheatsheets.find((sheet) => sheet.kind === "embed");
  const reading = javascript.cheatsheets.find((sheet) => sheet.kind === "read");
  for (const [name, sheet] of [["run", running], ["embed", framing], ["read", reading]]) {
    assert.ok(sheet, `the javascript category holds no ${name} cheatsheet`);
  }

  const onRun = await text("javascript", running);
  const onEmbed = await text("javascript", framing);
  const onRead = await text("javascript", reading);
  await page.close();

  // The heading and the sentence that names the kind, neither of which the
  // other two sheets carry.
  for (const line of ["The source on this sheet", "read rather than run"]) {
    assert.ok(onRead.includes(line), `a read sheet does not say ${JSON.stringify(line)}`);
    assert.ok(!onRun.includes(line), `a run sheet says ${JSON.stringify(line)} as well`);
    assert.ok(!onEmbed.includes(line), `an embed sheet says ${JSON.stringify(line)} as well`);
  }
  // And the payload's own first line, so the claim is the file and not only a
  // sentence about it.
  const first = readFileSync(join(root, reading.payload), "utf8").split("\n")[0];
  assert.ok(first.length > 0, `${reading.id}'s payload opens on a blank line`);
  assert.ok(onRead.includes(first), `a read sheet does not list ${JSON.stringify(first)}`);
  assert.ok(!onRun.includes(first), "a run sheet lists the read sheet's first line as well");
});

test("a read payload that cannot be read says so rather than listing nothing", { skip }, async () => {
  // The silent failure the paragraph exists for: a heading with an empty box
  // under it, which is what revealing the box before the fetch would otherwise
  // leave behind. The route is 404ed rather than the file moved, so the
  // repository is untouched.
  const reading = readable[0];
  const { page } = await openPage();
  await page.route(`**/${reading.payload}`, (route) => route.fulfill({ status: 404 }));
  await chooseCategory(page, "html-css");
  await page.selectOption("#example", reading.id);
  await waitForSheet(page, reading.title);
  await page.waitForFunction(
    () => getComputedStyle(document.getElementById("sheetSourceError")).display !== "none"
  );
  const box = await page.evaluate(readSourceBox);
  // The sheet itself is still on screen, which is the other half of the claim:
  // the listing is an addition to the selection rather than the selection, so
  // a payload that would not answer takes no graphic down with it.
  const drawn = await page.evaluate(
    () => document.querySelector("#curCheatSheet > svg > title")?.textContent
  );
  await page.close();

  assert.ok(box.box, "the box came down with the payload it could not read");
  assert.equal(box.listing, false, "an empty listing was left under its own heading");
  assert.ok(box.error, "nothing said the payload could not be read");
  // The link is still the route to the file, which is the half the box can
  // offer whether or not the listing answered.
  assert.equal(box.link, reading.payload);
  assert.equal(drawn, reading.title, "an unreadable payload took the sheet down with it");
});

// ### And the reach a scroll container does not get for nothing
//
// The box above is read in both axes on the longest payload in the catalog -
// 81 lines in a 672px cap, 79 columns in a 356px box on a phone - so what the
// reader gets is decided by whether they can scroll it. A pointer always can.
// A keyboard could not: measured on 2026.12.08 at 390x844 with Playwright
// 1.62.1, chromium and firefox put `#sheetSourcePre` in the tab order and
// webkit did not, which is Safari's own default for a scroll box rather than a
// bug to wait out, and the reader was left with 39 of 81 lines and 46 of 79
// columns. `tabindex="0"` is what decides it, as `docs/docs.css` decided it
// for `.table-scroll` on 2026.11.13.
//
// The four cases below are that attribute and the geometry it makes matter.
// The first two are the attribute: one in a real engine, one off the source
// text, so a bare clone still fails if the markup loses it. The last two are
// the caps, which nothing in the suite held until now - they were read by hand
// on 2026.12.08 and a cap nothing measures is a cap that stops being true.

/** The `read` sheet with the longest payload, and the category holding it. */
function longestRead() {
  let found = null;
  for (const category of manifest.categories) {
    for (const sheet of category.cheatsheets) {
      if (sheet.kind !== "read" || !sheet.payload) continue;
      let lines;
      try {
        lines = readFileSync(join(root, sheet.payload), "utf8").split("\n").length;
      } catch {
        // A payload the manifest names and the tree does not hold is the
        // catalog builder's case, not this one.
        continue;
      }
      if (!found || lines > found.lines) found = { category: category.id, sheet, lines };
    }
  }
  return found;
}

const longest = longestRead();

/**
 * The height caps the stylesheet sets on the listing, in source order.
 *
 * Read off the stylesheet rather than written down here, so the geometry cases
 * below measure the page against its own figures. Two blocks set them - the
 * wide one and the phone's - and the count is asserted where they are used, so
 * a third cap or a lost one fails loudly instead of being averaged over.
 */
function sourceCaps() {
  return [...html.matchAll(/div\.source pre \{([^}]*)\}/g)]
    .map((match) => match[1].match(/max-height:\s*(\d+)px/))
    .filter(Boolean)
    .map((match) => Number(match[1]));
}

/** The longest `read` sheet on screen with its payload listed. */
async function openLongestRead(viewport) {
  assert.ok(longest, "the catalog holds no read cheatsheet, so this proves nothing");
  const { page } = await openPage();
  if (viewport) await page.setViewportSize(viewport);
  await chooseCategory(page, longest.category);
  await page.selectOption("#example", longest.sheet.id);
  await waitForSheet(page, longest.sheet.title);
  await page.waitForFunction(
    () => document.getElementById("sheetSourceCode").textContent !== ""
  );
  return page;
}

test("the markup carries the tabindex that puts the listing in the tab order", () => {
  // Off the source text, the way `style="display:none"` is read above: a bare
  // clone with no browser still fails if the attribute is taken out, which is
  // what makes the engine case below an addition rather than the only guard.
  assert.match(
    html,
    /id="sheetSourcePre"[^>]*tabindex="0"/,
    "#sheetSourcePre carries no tabindex, so WebKit leaves it out of the tab order"
  );
  // And what the attribute owes a screen reader in return: a named region
  // rather than a bare focusable box, labelled by the heading already above it.
  assert.match(html, /id="sheetSourcePre"[^>]*role="region"/);
  assert.match(html, /id="sheetSourcePre"[^>]*aria-labelledby="sheetSourceHeading"/);
  assert.match(html, /<h3 id="sheetSourceHeading">/, "the region's label has no id to point at");
  // The focus ring, which a focusable element with none is a keyboard trap of
  // its own kind. One rule for the page, shared with the controls that were
  // always in the order - so two selectors in one block is the claim, either
  // way round and however the pair is wrapped, rather than a line of CSS.
  assert.match(
    html,
    /(select:focus-visible,\s*div\.source pre:focus-visible|div\.source pre:focus-visible,\s*select:focus-visible)\s*\{/,
    "the listing and the dropdowns no longer share one focus ring"
  );
});

test("a keyboard reaches the listing and scrolls it", { skip }, async () => {
  const page = await openLongestRead();
  // From the document's own start rather than from wherever `selectOption`
  // left focus, so the bound below is the page's tab order and not the
  // driver's.
  await page.evaluate(() => document.activeElement?.blur());

  // Bounded, because the claim is that the listing is in the order and not
  // that it is at any particular place in it. The page offers a handful of
  // focusable elements, so a sequence this long either reaches the box or
  // has cycled past it more than once.
  const bound = 24;
  let presses = 0;
  let reached = false;
  while (presses < bound && !reached) {
    await page.keyboard.press("Tab");
    presses += 1;
    reached = await page.evaluate(() => document.activeElement?.id === "sheetSourcePre");
  }
  assert.ok(
    reached,
    `${bound} presses of Tab never reached #sheetSourcePre on ${longest.sheet.id}`
  );

  // And what the reach is for. A focused scroll box answers the arrow keys, so
  // this is the half the attribute buys: the lines past the first screen.
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.waitForFunction(() => document.getElementById("sheetSourcePre").scrollTop > 0);
  const scrolled = await page.evaluate(
    () => document.getElementById("sheetSourcePre").scrollTop
  );
  await page.close();
  assert.ok(scrolled > 0, "the listing took focus and would not scroll from the keyboard");
});

test("the listing stays inside its own cap at both of the page's widths", { skip }, async () => {
  const caps = sourceCaps();
  assert.equal(caps.length, 2, `the stylesheet sets ${caps.length} height caps on the listing, not 2`);
  const [wide, narrow] = caps;
  assert.ok(wide < narrow, "the wide cap is no longer the smaller of the two");

  const page = await openLongestRead();
  const measure = () =>
    page.evaluate(() => {
      const pre = document.getElementById("sheetSourcePre");
      return {
        clientHeight: pre.clientHeight,
        scrollHeight: pre.scrollHeight,
        pageWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      };
    });

  const at1280 = await measure();
  await page.setViewportSize({ width: 390, height: 844 });
  const at390 = await measure();
  await page.close();

  // At or under, rather than equal to: the caps are the outer box under the
  // page's border-box sizing and `clientHeight` is inside the border, so the
  // measured figure is the cap less two.
  assert.ok(
    at1280.clientHeight <= wide,
    `the listing draws ${at1280.clientHeight}px against a ${wide}px cap at 1280`
  );
  assert.ok(
    at390.clientHeight <= narrow,
    `the listing draws ${at390.clientHeight}px against a ${narrow}px cap at 390`
  );
  // And the cap is binding rather than decorative on this payload, which is
  // what makes the two figures above a measurement of it.
  assert.ok(
    at1280.scrollHeight > wide,
    `${longest.sheet.id} is ${at1280.scrollHeight}px tall and never reaches the ${wide}px cap`
  );
  assert.ok(
    at390.scrollHeight > narrow,
    `${longest.sheet.id} is ${at390.scrollHeight}px tall and never reaches the ${narrow}px cap`
  );
  // The horizontal, which is the box's own and never the page's: a 79 column
  // line in a 356px box scrolls inside the listing, and the document does not
  // move sideways with it.
  assert.equal(at390.innerWidth, 390);
  assert.ok(
    at390.pageWidth <= at390.innerWidth,
    `the page scrolls to ${at390.pageWidth}px in a ${at390.innerWidth}px window`
  );
});

test("scrolling the listing to its end leaves the page the height it was", { skip }, async () => {
  // The claim the caps are for. A box that grew the document as it was read
  // would put the follow links and the full size route further down the page
  // with every line the reader moved past, which is the shape the unbounded
  // listing had.
  const page = await openLongestRead({ width: 390, height: 844 });
  const before = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    width: document.documentElement.scrollWidth,
  }));
  const after = await page.evaluate(() => {
    const pre = document.getElementById("sheetSourcePre");
    pre.scrollTop = pre.scrollHeight;
    pre.scrollLeft = pre.scrollWidth;
    return {
      top: pre.scrollTop,
      left: pre.scrollLeft,
      height: document.documentElement.scrollHeight,
      width: document.documentElement.scrollWidth,
    };
  });
  await page.close();

  assert.ok(after.top > 0, "the listing would not scroll down, so this proves nothing");
  assert.ok(after.left > 0, "the listing would not scroll across, so this proves nothing");
  assert.equal(after.height, before.height, "reading the listing to its end grew the page");
  assert.equal(after.width, before.width, "reading the listing across moved the page sideways");
});

// ### The same reach, in the engines that needed it
//
// Everything above runs on chromium, which is one of the two engines that
// reached the box with no attribute at all: the A/B on 2026.12.08 found
// chromium focusing `#sheetSourcePre` whether or not `tabindex` was set, so
// *a keyboard reaches the listing and scrolls it* passes there with the fix
// taken back out, and the only chromium case that would fail is the source
// text one. That leaves the behaviour the attribute was added for asserted
// nowhere, which is what sent 1.0.0-alpha.1.24.1 to a browser by hand.
//
// So the claim is read again in firefox and webkit, per engine, with the
// install command as the skip's reason - the shape
// `tools/test-site-pages-browser.mjs` settled for the wide tables on
// 2026.11.14, on the same finding about the same engine. chromium is left out
// rather than looped over, because the case above already holds it and one
// claim asserted twice in one file is two places to change it.
//
// Verified by hand first, in all three engines at 390x844 and 1400x1000, on
// 2026.12.09: webkit reached the box at the third Tab press and scrolled to
// 922/922 down and 340/340 across, where the day before it never reached it.
const OTHER_ENGINES = ["firefox", "webkit"];

/** The longest `read` sheet listed, on a browser this file launched itself. */
async function openLongestReadOn(engineBrowser, viewport, name) {
  const page = await engineBrowser.newPage({ viewport });
  await page.goto(site.base);
  await waitForCatalog(page, `the longest read sheet's page on ${name}`);
  await chooseCategory(page, longest.category);
  await page.selectOption("#example", longest.sheet.id);
  await waitForSheet(page, longest.sheet.title);
  await page.waitForFunction(
    () => document.getElementById("sheetSourceCode").textContent !== ""
  );
  return page;
}

/** Where focus is, named the way a failure reads best. */
const focusedId = () => {
  const el = document.activeElement;
  if (!el || el === document.body) return "body";
  return `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}`;
};

/** Tab from the document's own start until the listing takes focus. */
async function tabToListing(page, bound = 24) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    document.activeElement?.blur();
    document.body.focus();
  });
  const stops = [];
  for (let i = 1; i <= bound; i += 1) {
    await page.keyboard.press("Tab");
    const where = await page.evaluate(focusedId);
    stops.push(where);
    if (where === "pre#sheetSourcePre") return { reachedAt: i, stops };
  }
  return { reachedAt: null, stops };
}

/** Presses `key` until the box stops moving along `prop`, or the bound runs out. */
async function pressToEnd(page, key, prop, bound = 140) {
  let last = -1;
  let still = 0;
  for (let i = 0; i < bound; i += 1) {
    const done = await page.evaluate((p) => {
      const box = document.getElementById("sheetSourcePre");
      const max = p === "scrollTop"
        ? box.scrollHeight - box.clientHeight
        : box.scrollWidth - box.clientWidth;
      return box[p] >= max - 1;
    }, prop);
    if (done) break;
    await page.keyboard.press(key);
    await page.waitForTimeout(60);
    const now = await page.evaluate((p) => document.getElementById("sheetSourcePre")[p], prop);
    // Three presses that move nothing is the end, whether or not the maximum
    // was reached - which is the failure this bound is here to report.
    if (now === last) {
      if (++still >= 3) break;
    } else {
      still = 0;
      last = now;
    }
  }
  return page.evaluate((p) => {
    const box = document.getElementById("sheetSourcePre");
    return {
      at: box[p],
      max: p === "scrollTop"
        ? box.scrollHeight - box.clientHeight
        : box.scrollWidth - box.clientWidth,
    };
  }, prop);
}

for (const name of OTHER_ENGINES) {
  test(`a keyboard reaches the listing and reads it to the end on ${name}`, { skip }, async (t) => {
    const type = runtime[name];
    if (!type) {
      return t.skip(`This copy of Playwright offers no ${name}.`);
    }
    let engineBrowser;
    try {
      engineBrowser = await type.launch();
    } catch (error) {
      // A missing binary and a broken one read the same from here, and the
      // same command fixes both.
      return t.skip(
        `${name} did not launch: ${error.message.split(/\r?\n/)[0]}. ` +
          `Run \`npx playwright install ${name}\`.`
      );
    }
    try {
      // The phone, where both axes overflow: 81 lines in an 832px cap and 79
      // columns in a 356px box. The wide width overflows down only.
      const page = await openLongestReadOn(engineBrowser, { width: 390, height: 844 }, name);

      const { reachedAt, stops } = await tabToListing(page);
      assert.ok(
        reachedAt !== null,
        `Tab never reached #sheetSourcePre on ${name}: ${stops.join(" -> ")}`
      );

      // Focused, it answers the arrow keys - which is the whole of what the
      // attribute buys, and what webkit could not do before it.
      await page.evaluate(() => {
        const box = document.getElementById("sheetSourcePre");
        box.scrollTop = 0;
        box.scrollLeft = 0;
      });
      await page.keyboard.press("ArrowDown");
      await page.waitForFunction(
        () => document.getElementById("sheetSourcePre").scrollTop > 0,
        undefined,
        { timeout: 5000 }
      );

      // And it answers them all the way to the last line and the last column,
      // because a box a keyboard can move but not finish is the same gap one
      // screen further down.
      const down = await pressToEnd(page, "ArrowDown", "scrollTop");
      const across = await pressToEnd(page, "ArrowRight", "scrollLeft");
      assert.ok(down.max > 0, `the listing does not overflow downward on ${name}`);
      assert.ok(across.max > 0, `the listing does not overflow sideways on ${name}`);
      assert.ok(
        down.at >= down.max - 1,
        `the keyboard reached ${down.at} of ${down.max} down the listing on ${name}`
      );
      assert.ok(
        across.at >= across.max - 1,
        `the keyboard reached ${across.at} of ${across.max} across the listing on ${name}`
      );

      // The ring the page draws on it, which a focusable element with none is
      // a keyboard trap of its own kind. `:focus-visible` is read after a real
      // Tab press, since it matches a programmatic focus in no engine.
      const ring = await page.evaluate(() => {
        const box = document.getElementById("sheetSourcePre");
        const style = getComputedStyle(box);
        return {
          visible: box.matches(":focus-visible"),
          width: style.outlineWidth,
          style: style.outlineStyle,
        };
      });
      assert.ok(ring.visible, `a real Tab press left #sheetSourcePre unringed on ${name}`);
      assert.notEqual(ring.style, "none", `no focus ring is drawn on the listing on ${name}`);
      assert.ok(
        parseFloat(ring.width) > 0,
        `the listing's focus ring is ${ring.width} wide on ${name}`
      );
      await page.close();

      // And the stop belongs to a `read` sheet alone: the whole `.source` div
      // is `display: none` on the other kinds, and a focusable element inside
      // a hidden container that still takes focus is a tab stop that scrolls
      // to nothing.
      const runPage = await engineBrowser.newPage({ viewport: { width: 390, height: 844 } });
      await runPage.goto(site.base);
      await waitForCatalog(runPage, `the run sheet's page on ${name}`);
      const runnable = manifest.categories
        .flatMap((category) => category.cheatsheets.map((sheet) => ({ ...sheet, category })))
        .find((sheet) => sheet.kind === "run");
      assert.ok(runnable, "the catalog holds no run cheatsheet, so this proves nothing");
      await chooseCategory(runPage, runnable.category.id);
      await runPage.selectOption("#example", runnable.id);
      await waitForSheet(runPage, runnable.title);
      const onRun = await tabToListing(runPage, 20);
      const hidden = await runPage.evaluate(
        () => getComputedStyle(document.getElementById("sheetSource")).display
      );
      await runPage.close();
      assert.equal(hidden, "none", `div.source is shown on a run sheet on ${name}`);
      assert.equal(
        onRun.reachedAt,
        null,
        `#sheetSourcePre took focus on a run sheet on ${name}: ${onRun.stops.join(" -> ")}`
      );
    } finally {
      await engineBrowser.close();
    }
  });
}

test("a catalog that cannot be read says so rather than failing silently", { skip }, async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  // A route with no manifest under it. The page's own imports still resolve,
  // because they are relative to the document like everything else.
  await page.route("**/cheatsheets.json", (route) => route.fulfill({ status: 404 }));
  await page.goto(site.base);
  await page.waitForSelector('html[data-catalog="error"]');
  const shown = await page.evaluate(
    () => getComputedStyle(document.getElementById("catalogError")).display
  );
  await page.close();

  assert.equal(shown, "block");
});
