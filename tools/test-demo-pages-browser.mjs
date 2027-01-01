// Opens the `demo/index.html` of every cheatsheet the catalog records one for,
// in a real engine, and presses everything on it.
//
// **The first file in this repository that opens a demo at all.** Five of them
// landed on 2026.10.26 as the `html-apis` group, and every committed test
// reached the sheets rather than the payloads: `tools/test-example-selection.mjs`
// drives the page and selects each of the five, `tools/test-sheet-syntax-roles.mjs`
// holds their per-line roles, `tools/test-sheet-indent-columns-browser.mjs`
// holds their drawn columns - and none of the three loads the page a reader is
// sent to. A demo whose every control threw on the first click would have
// passed the whole suite.
//
// ## What a demo is held to
//
// Seventeen claims, none of them about a particular demo, so the next sheet to carry
// one is covered by writing its folder rather than by editing this file - and
// of any kind, since 2026.12.19, because the catalog records a demo apart from
// the kind and this file reads it there:
//
// - **Every control answers.** Pressing a control either writes a line into the
//   log panel or opens a dialog whose close writes one. A control that does
//   neither is a dead control, which is the fault a reader meets first.
// - **A refusal is reported, never thrown.** No console error and no uncaught
//   page error across the whole run, and every line in the panel carries either
//   the accent or the refusal amber. The browsers these pages run in withhold
//   the clipboard and may withhold storage, so the demos are written to say so
//   in a line - and a line is what this checks for, rather than checking that
//   the permission was granted, which depends on the engine and not on the page.
// - **Every control takes keyboard focus visibly.** Walked with Tab, each
//   control the order reaches draws an outline of its own or the user agent's.
// - **Nothing overflows a narrow window.** 320px across, which is the narrow
//   width this repository has measured at since 2026.10.19 and is well inside
//   the phone query the frame's narrow box comes from, `max-width: 767px` in
//   `index.html` - the page's row splits at its 1324px measure instead, and a
//   demo's frame is below that row at either width. A
//   demo carries no breakpoint of its own, so what is under test is whether it
//   reflows on its own terms.
// - **The page is painted in the site's dark theme.** The four values from the
//   dark table in `DESIGN_LANGUAGE.md`, read off the custom properties. A demo
//   is a page in its own right and nothing else imports the site's stylesheet,
//   so this is the only thing holding the two in step.
// - **It answers the same framed as the page frames it.** Every control, and
//   every button a dialog offers, pressed again inside an `iframe` carrying the
//   page's own sandbox - which is a second claim rather than the same one,
//   because the grant can withhold something a control needs. See **The framed
//   walk** at the foot of this file.
// - **It never moves the page holding it.** No control, and no button in a
//   dialog, navigates the top level document. The frame is granted form
//   submission and not `allow-top-navigation`, so a submission resolves inside
//   the frame; this reads the behaviour rather than the grant, which
//   `tools/test-example-selection.mjs` pins on its own.
// - **It says only what the document bears out.** Pressed twice at each of the
//   two widths the page frames a demo at, no line claims a width nothing
//   measures and no count crosses one while its wording stands still. The six
//   claims above all read a press as a press; this one reads what the press
//   said against the document it describes. See **The narration walk** at the
//   foot of this file.
// - **A line that names the clamp is drawn as a refusal.** The two tones carry
//   the meaning a reader reads a line by - the accent reports and the amber
//   refuses - and the second claim above holds every line to being one of the
//   two without holding either to what it says. So the excuse the claim above
//   grants a width the layout did not take is granted only where the line
//   making it is drawn in the amber. See **The narration walk** at the foot of
//   this file.
// - **A press shows what it wrote, or the panel says it does not.** The fourth
//   claim above is about the document in its frame; this one is about the log
//   panel inside the document, which eight of the twenty-four demos cap and
//   which scrolls once a press writes past the cap. Where a press does, the
//   panel has to draw a cue of its own, because the engine's cannot be relied on:
//   headed desktop Chromium draws a 15px classic scrollbar, while headless
//   Chromium and every phone engine draw an overlay one, measured at a 0px
//   gutter. **Show the iframe** in **Google Maps Embed** was ten lines in a box
//   drawn to hold six and a half on 2026.12.22, with `src` - the attribute that
//   sheet is about - among the four below the fold, and every claim above it
//   was green. See **What a press leaves behind the scroll** at the foot of
//   this file.
// - **A gesture an observer needs is driven.** A container a reader can scroll
//   is stepped and an element a reader can resize is dragged, on a freshly
//   loaded frame, and each has to answer in both halves: a line in the panel,
//   and the document drawn the way the line says it is. The nine claims above
//   are all read off a press, and two of the three observers **Element
//   Observers** teaches answer a gesture rather than a button - so a change to
//   the threshold, the `contentRect` read, the `resize` rule or the class the
//   crossing toggles passed every one of them. See **The gesture pass** at the
//   foot of this file, which also names the one such change nothing here pins.
// - **Nothing inside a demo is cut off sideways.** No element may have its
//   content wider than the box drawn for it while that element, or the one
//   holding it, clips the overflow away - read at both of the boxes in
//   {@link FRAME_BOXES}, after the presses that put the content there. The
//   fourth claim above reads the document against the window, which is the
//   whole page scrolling or not; this one reads each element against its own
//   box, which is a row losing its tail inside a page that fits. `#entries` in
//   **History And Session Entries** clips its overflow to keep its rounded
//   corners, and until 2026.12.26 its rows were set with no wrapping rule - so
//   `{"view":"orders","sort":"price"}`, the one unbreakable token the whole
//   demo exists to show, ran 20px past the list in the frame the page gives it
//   and 18px past it in the harness's, with no scrollbar and no cue. Every
//   claim above it was green, the fourth included, because the document itself
//   did not overflow. See **A row the list cuts** at the foot of this file.
// - **Every run of type reaches the text floor on whatever is behind it**, read
//   under the palette the page sends a framed demo rather than on the values the
//   demo's own `:root` declares. Two of the six roles pair with each other -
//   `--edge` is a boundary colour, held to 3:1 on the ground, and two demos fill
//   the row they mark with it - so a demo that draws text on the edge draws it
//   on a value measured for a border. Nothing read that until 2026.12.27, when
//   `li[aria-current="page"]` in the two history demos was drawing `#F6F7E7` on
//   `#B4B69C` at 1.92:1 at both boxes. See **The framed walk** at the foot of
//   this file.
// - **A press that writes into a bounded list shows the row it wrote.** The
//   tenth claim above is what a panel owes a reader, because a panel's lines
//   are a record of an answer; a list's rows are the answer, so the row a press
//   appended - or the row the list marks, which is the subject of the two
//   history demos - has to be inside the box when the press returns. Three
//   demos left it at 0px of its own height from the fifth press on 2026.12.27,
//   with every claim above green over it: the presses wrote their lines, the
//   document fitted, and nothing asked whether the row was on screen. See **A
//   press that writes into a bounded list** at the foot of this file.
// - **Every line a bounded box draws clears the text floor on the backdrop
//   painted behind it**, which is not the one it declares. A scroll cue is
//   gradient layers, and the claim above them reads `backgroundColor` up the
//   ancestors, which finds the box's own final `var(--ground)` layer and never
//   the gradient - so three lists drew a row's text on `--edge` at 1.96:1 and
//   eight panels drew a report line as low as 1.36:1 under a claim that passed
//   them. Read off the engine: the box's text is made transparent, the
//   scrollport is screenshotted, and each line box is scored against the colour
//   behind its own glyphs. See **The backdrop a line of text is actually drawn
//   on** at the foot of this file.
// - **A line naming a selector is drawn while the element it is read against
//   matches it.** The claims above read a line against a figure the document
//   measures; this one reads it against a selector the document either matches
//   or does not. `#warn-state` in **Styling The Boundary** interpolated a
//   computed border colour into fixed wording naming `:host([state="warn"])`,
//   so the press that took the state off named a rule the host no longer
//   matched - on the one sheet of three whose subject is which selector reaches
//   across the boundary, and with every claim above it green. See **The
//   narration walk** at the foot of this file.
// - **A press that reports a computed colour moved one**, or the panel says it
//   did not. The claim above holds a line to the rule it names; this one holds
//   it to the press having done anything at all. `#reach` in the same demo
//   reported the border colour after setting the property the base rule reads,
//   in a row whose own left-to-right order turns the warn state on two buttons
//   earlier - so the one control that shows a custom property crossing the
//   boundary reported an amber it had not sent, with no word that
//   `:host([state="warn"])` outranked the value. See **The narration walk** at
//   the foot of this file.
//
// ## Settling, rather than waiting for the first change
//
// Every handler but one opens by clearing the panel, so the first change after
// a click is the clear - which arrives synchronously, in front of the awaits
// that produce the lines. A wait for "the panel changed" therefore reads an
// `async` handler's panel while it is empty, and three working controls were
// measured as writing nothing that way on 2026.10.26. So {@link press} waits
// for the panel to stop changing with at least one line in it.
//
// Nothing is added to the repository for this - Playwright is looked for at run
// time in the places it is actually installed and every case skips with the
// reason where it is absent. Install it for a machine that should run them:
//
//   npm install -g @playwright/test && npx playwright install chromium
//
// The repository is served on an ephemeral port, as in
// `tools/test-example-selection.mjs`: a demo is a module page and the file
// scheme gives it an opaque origin, where `web-storage` reports no storage
// rather than exercising the store it is about.
//
// Run with: node --test tools/test-demo-pages-browser.mjs
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
// The site's own contrast floors, read rather than restated, so the band the
// cue draws is held to the figure `tools/test-contrast.mjs` holds the page's
// non-text marks to and nothing this file invented.
import { CONTRAST } from "../api/cheatsheet/language.mjs";
// The palette the page sends a framed demo, read from the API rather than
// rebuilt here. `demoPalette` is what `paletteFor` in `index.html` calls, so the
// harness below frames a demo under the colours a reader meets and the claim at
// the foot of the framed walk measures the pairing the page produced.
import { compositionNamed } from "../api/cheatsheet/compositions.mjs";
import { DEMO_PALETTE_ROLES, demoPalette, SHEET_THEME } from "../api/cheatsheet/theme.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(root, "cheatsheets.json"), "utf8"));

// Where Playwright is looked for, in order: a local install, then whatever
// PLAYWRIGHT_MODULE names, then the user scope global. Identical to the sibling
// browser files, so a machine that runs one runs all of them.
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

async function loadChromium() {
  const named = process.env.PLAYWRIGHT_MODULE;
  const specifiers = named ? [named] : [];
  for (const base of candidateBases()) {
    const require = createRequire(base);
    for (const name of ["playwright", "playwright-core"]) {
      try {
        specifiers.push(pathToFileURL(require.resolve(name)).href);
      } catch {
        // Not installed at this base, the ordinary case for all but one.
      }
    }
  }
  for (const specifier of specifiers) {
    try {
      const module = await import(specifier);
      const chromium = module.chromium ?? module.default?.chromium;
      if (chromium) return { chromium };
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

/**
 * The sandbox the page frames a demo under, read from `index.html`.
 *
 * Read rather than repeated, so the framed walk below follows the page the
 * next time the grant changes instead of holding the demos to a string that
 * has gone stale. It is read with a regular expression rather than by
 * evaluating the page, because the token is wanted before a browser is
 * launched - the harness the server hands out carries it in its markup.
 *
 * A miss throws here, at load, rather than framing a demo under a default:
 * `sandbox=""` is the strictest grant there is, so a silent fallback would
 * fail every case below with the wrong diagnosis.
 */
function pageSandbox() {
  const source = readFileSync(join(root, "index.html"), "utf8");
  const found = source.match(/\bconst DEMO_SANDBOX = "([^"]*)";/);
  if (!found) {
    throw new Error("index.html no longer declares `const DEMO_SANDBOX = \"...\";`");
  }
  return found[1];
}

const DEMO_SANDBOX = pageSandbox();

/** Where the server answers with a harness instead of a file. */
const FRAME_ROUTE = "/__framed/";

/**
 * The two boxes the page gives a frame, from **Fit the frame** in
 * `CONTRIBUTING.md`: 736 by 672 at the widths above the page's phone query,
 * and 288 by 832 below its 767px edge, where the frame narrows to the smallest
 * phone the page is drawn for. The frame is below the row at every width, so
 * these two boxes are the page's own measure less its gutter either way and
 * neither moved when the row's split did.
 *
 * The figures are here so a demo lays out under the walk the way it lays out
 * for a reader, and not because this file holds them - whether a demo fits is
 * measured in the record under `test-results/ui-ux-tester.agent/`. Each height
 * is the tallest of the committed demos at that width rounded up to the page's
 * 8px step, so nothing should scroll inside either - which the narration walk
 * at the foot of this file asserts after every press, rather than leaving it to
 * the record as this comment did until 2026.12.01.
 *
 * **The harness frames them two pixels larger each way than the page does.**
 * `div.demo iframe` in `index.html` carries `border: 1px` under a border-box
 * rule, so a demo's own viewport there is 734 by 670 and 286 by 830. The
 * harness below sets `border: 0`, which makes the box the viewport. Both
 * figures are recorded in **Fit the frame** in `CONTRIBUTING.md`, measured at
 * the page's boxes rather than these, so a demo that passes here with a
 * two-pixel margin is read there as having none.
 *
 * **Both are here because one of them was all this file had until 2026.11.25.**
 * What a demo reports can depend on how much room the frame gives it: `#panel`
 * in **Measuring and Styling** carries `max-width: 100%`, so its `#grow`
 * control reaches the clamp on the first press at 288px and not inside six at
 * 736px. A walk at one width walks past every defect the other width is what
 * produces.
 */
const FRAME_BOXES = {
  wide: { width: 736, height: 672 },
  narrow: { width: 288, height: 832 },
};

/** The box a frame is given where a request names none: the wide layout's. */
const FRAME_BOX = FRAME_BOXES.wide;

/**
 * A top level page holding one demo in a frame, sandboxed as the page does it.
 *
 * The box is a parameter rather than a constant, so one route serves both of
 * {@link FRAME_BOXES} and a request naming none still gets the wide layout the
 * framed walk below has always used.
 */
function frameHarness(payload, box = FRAME_BOX, palette = null) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>framed demo harness</title>
<style>
 html, body { margin: 0; background: #020433; }
 iframe {
  display: block;
  width: ${box.width}px;
  height: ${box.height}px;
  border: 0;
 }
</style>
<script>
 // The palette, sent the way the page sends it: one message on the named
 // channel, from the window holding the frame, as soon as the frame has loaded.
 // Attached as an inline handler rather than by a listener, because the parser
 // binds it before the frame can load and a listener added by a later script
 // races the load it is waiting for.
 const PALETTE = ${JSON.stringify(palette)};
 function sendPalette(frame) {
  if (!PALETTE) return;
  frame.contentWindow.postMessage(
   { channel: "cheatsheet-demo", type: "palette", palette: PALETTE },
   "*"
  );
 }
</script>
</head>
<body>
<iframe title="framed demo" sandbox="${DEMO_SANDBOX}" src="/${payload}" onload="sendPalette(this)"></iframe>
</body>
</html>
`;
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/vnd.microsoft.icon",
};

/**
 * Serve the repository, and only the repository - plus one page that is not in
 * it.
 *
 * {@link FRAME_ROUTE} is answered from {@link frameHarness} rather than from
 * disk, because the framed walk needs a top level document holding an `iframe`
 * and the repository has no such file. It is served from the same origin as
 * the demos so the harness is as close to the page as a test can get without
 * loading the page.
 *
 * A `box` in the query names one of {@link FRAME_BOXES}; a request carrying
 * none gets {@link FRAME_BOX}. The query decides it rather than a second route
 * so that the path a frame is loaded from stays the payload's own, which is
 * what the demos' relative references are resolved against.
 */
function serveRepository() {
  const server = createServer(async (request, response) => {
    const [path, query] = request.url.split("?");
    const requested = decodeURIComponent(path);
    if (requested.startsWith(FRAME_ROUTE)) {
      const asked = new URLSearchParams(query);
      const named = asked.get("box");
      // A `set` names the composition whose palette the harness is to send,
      // which is the one the sheet holding this demo is drawn in. A request
      // carrying none frames the demo under no palette at all, which is the
      // demo on its own `:root` - the state every case here read until
      // 2026.12.27.
      const set = asked.get("set");
      response.writeHead(200, { "content-type": TYPES[".html"] });
      response.end(
        frameHarness(
          requested.slice(FRAME_ROUTE.length),
          FRAME_BOXES[named] ?? FRAME_BOX,
          set ? demoPalette(set === "none" ? SHEET_THEME : compositionNamed(set).theme) : null
        )
      );
      return;
    }
    const file = join(root, requested === "/" ? "index.html" : requested);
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

/**
 * The site's dark theme, from **Dark theme** in `DESIGN_LANGUAGE.md`.
 *
 * The demos name them `--ground`, `--ink`, `--accent` and `--edge` where
 * `index.html` names them `--page`, `--text`, `--accent` and `--border`. The
 * names are each page's own; the values are the record's.
 */
const DARK = {
  ground: "#020433",
  ink: "#F8F8F9",
  accent: "#4CAE50",
  edge: "#6F6F8C",
};

/** The accent as the engine reports it, and the amber a refusal is drawn in. */
const REPORTED = "rgb(76, 174, 80)";
const REFUSED = "rgb(253, 200, 58)";

/**
 * Every demo the committed catalog records, with the document the frame loads.
 *
 * **Read off `demoEntry` rather than off the kind.** Until 2026.12.19 a demo
 * and an `embed` were one fact, so this filtered on the kind and was right to;
 * the catalog now records the demo apart from it, because the page frames one
 * beside whatever a sheet's kind already puts under the sheet. A `run` sheet
 * that grew controls would otherwise have gained a page a reader reaches and
 * no case in this file reads - which is the exact state the five `html-apis`
 * demos were in on the day this file was written.
 *
 * `payload` is the name every case below uses for the document it opens, and it
 * is the demo's entry rather than the sheet's payload: on an `embed` the two
 * are the same path, and on a `run` sheet the payload is the script the page
 * injects and has no page to open.
 */
function catalogDemos() {
  return manifest.categories
    .flatMap((category) => category.cheatsheets)
    .filter((entry) => typeof entry.demoEntry === "string")
    .map((entry) => ({
      id: entry.id,
      title: entry.title,
      kind: entry.kind,
      payload: entry.demoEntry,
      // The set composition the sheet is drawn in, so the framed walk can send
      // the palette the page would send beside that sheet. A sheet naming none
      // composes through the recorded theme, which `"none"` asks the harness
      // for.
      //
      // **That is not the demo's own `:root`, and reading it as one was wrong.**
      // `demoPalette(SHEET_THEME)` answers `#000132`, `#FFFFFF`, `#4DAE51`,
      // `#B4BEC8`, `#4DAE51`, `#000132`, where a demo declares `#020433`,
      // `#F8F8F9`, `#4CAE50`, `#6F6F8C` and an inked `--marked`. So `"none"`
      // replaces every one of a demo's own values rather than restating them -
      // the edge most of all, from the site's `#6F6F8C` to the recorded theme's
      // `#B4BEC8` - and the five demos in the catalog that name no composition
      // are read on values the page would genuinely send them and not on the
      // ones their stylesheet holds. Either way the claim below is read off the
      // channel rather than off the defaults, which is what it is for.
      composition: entry.composition ?? "none",
    }));
}

const demos = catalogDemos();
const runtime = await loadChromium();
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

/** The log panel: its markup, and the colour each line is drawn in. */
const READ_LOG = () => {
  const log = document.querySelector("#log");
  if (!log) return null;
  return {
    html: log.innerHTML,
    lines: [...log.querySelectorAll("span")].map((span) => ({
      text: span.textContent,
      color: getComputedStyle(span).color,
    })),
  };
};

/**
 * Opens a demo with its console and its uncaught errors collected.
 *
 * The two arrays are live, so a case reads them after it has finished pressing
 * rather than subscribing per press.
 */
async function openDemo(payload, viewport = { width: 1000, height: 800 }) {
  const page = await browser.newPage({ viewport });
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      consoleErrors.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => pageErrors.push(`${error.name}: ${error.message}`));
  await page.goto(`${site.base}${payload}`, { waitUntil: "load" });
  return { page, consoleErrors, pageErrors };
}

/** How long a control is given to finish answering, and to settle once it has. */
const ANSWER_MS = 6000;
const SETTLE_MS = 400;

/**
 * Presses one control and waits for the panel to finish saying what it says.
 *
 * See **Settling** in the header: the wait is for the markup to stop changing
 * with a line in it, never for the first change, which on every handler that
 * clears the panel is the clear.
 *
 * **The panel is emptied before the press rather than compared with what it
 * held.** Comparing is a false negative the moment two controls report the
 * same thing: `#round` and `#clear` in `web-storage` both answer "no storage
 * on this origin" where there is none, so the second press rebuilds markup
 * identical to the first's and reads as having written nothing. Measured on
 * 2026.10.28 by the framed walk at the foot of this file, where the frame's
 * opaque origin makes both refuse - the direct pass never met it, because
 * storage works over http on 127.0.0.1. Every handler clears the panel itself
 * bar the two in `element-observers`, which append, and an empty panel costs
 * those two nothing. So after the press, a line in the panel is this press's
 * line and no earlier one's.
 */
async function press(page, handle) {
  await page.evaluate(() => {
    document.querySelector("#log").textContent = "";
  });
  await handle.click();
  const deadline = Date.now() + ANSWER_MS;
  let last = null;
  let stableSince = Date.now();
  while (Date.now() < deadline) {
    const seen = await page.evaluate(() => ({
      html: document.querySelector("#log").innerHTML,
      lines: document.querySelectorAll("#log span").length,
      dialog: Boolean(document.querySelector("dialog[open]")),
    }));
    if (seen.dialog) break;
    if (seen.html !== last) {
      last = seen.html;
      stableSince = Date.now();
    } else if (seen.lines > 0 && Date.now() - stableSince >= SETTLE_MS) {
      break;
    }
    await page.waitForTimeout(80);
  }
  const now = await page.evaluate(READ_LOG);
  const dialog = await page.evaluate(() => Boolean(document.querySelector("dialog[open]")));
  return { now, dialog, wrote: now.lines.length > 0 };
}

/**
 * Opens one demo inside a frame carrying the page's own sandbox.
 *
 * The two arrays belong to the harness page and collect the frame's messages
 * too, which is what makes a withheld permission visible at all: the engine
 * reports one on the top level console, and the demo then reports it again in
 * a line of its own.
 *
 * `box` names one of {@link FRAME_BOXES} and defaults to the wide layout, so a
 * caller that does not care about the width gets the one the framed walk below
 * has always used. `set` names the set composition whose palette the harness is
 * to send; `null` sends none, which is the demo on its own `:root`.
 */
async function openFramed(payload, viewport = { width: 1000, height: 800 }, box = "wide", set = null) {
  const page = await browser.newPage({ viewport });
  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      consoleErrors.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => pageErrors.push(`${error.name}: ${error.message}`));
  await page.goto(
    `${site.base}${FRAME_ROUTE.slice(1)}${payload}?box=${box}` +
      (set ? `&set=${encodeURIComponent(set)}` : ""),
    { waitUntil: "load" }
  );
  const element = await page.waitForSelector("iframe", { state: "attached" });
  const frame = await element.contentFrame();
  await frame.waitForSelector("#log", { state: "attached" });
  // Watched from here rather than from `newPage`, so the document's own load
  // is not counted as a demo having moved anything. See **The top level** at
  // the foot of the framed walk for what this is for.
  const navigated = [];
  page.on("framenavigated", (moved) => {
    if (moved === page.mainFrame()) navigated.push(moved.url());
  });
  return { page, frame, consoleErrors, pageErrors, navigated };
}

/**
 * Every pairing of ink and fill a demo actually draws, read off the engine.
 *
 * One entry per distinct pairing rather than one per element: a panel holding
 * forty report lines draws one pairing forty times, and a failure naming it once
 * is the same failure. The first element drawing each is what the entry is named
 * after, with the text it holds, so a reader is sent to a place in the document
 * rather than to a colour.
 *
 * **The fill is the first box behind the text that paints, the element's own
 * included.** A span in the log panel carries no background of its own and is
 * read on the panel's; the row a list marks carries one and is read on that.
 * Walking up is what makes the two one reading - `background-color` on the
 * element alone would miss every line in every panel, and the panel's own
 * `color` is not what its lines are drawn in.
 *
 * Alpha is not resolved against what is behind it, so a partly transparent fill
 * is skipped rather than measured wrongly. No demo draws one, and a demo that
 * did would be making a claim this reading cannot check.
 */
const READ_PAIRINGS = () => {
  const clear = (value) => {
    const parts = (value.match(/[0-9.]+/g) ?? []).map(Number);
    return parts.length < 4 ? false : parts[3] === 0;
  };
  const names = (element) => {
    if (element.id) return `#${element.id}`;
    const classes = typeof element.className === "string" ? element.className.trim() : "";
    const tag = element.tagName.toLowerCase();
    return classes ? `${tag}.${classes.split(/\s+/).join(".")}` : tag;
  };
  const root = getComputedStyle(document.documentElement);
  const roles = Object.fromEntries(
    ["ground", "ink", "accent", "edge", "report", "marked"].map((role) => [
      role,
      root.getPropertyValue(`--${role}`).trim(),
    ])
  );
  const found = new Map();
  for (const element of document.querySelectorAll("body, body *")) {
    const text = [...element.childNodes]
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent.trim())
      .join(" ")
      .trim();
    if (!text) continue;
    const style = getComputedStyle(element);
    if (style.visibility === "hidden" || style.display === "none") continue;
    if (element.getBoundingClientRect().height === 0) continue;
    let behind = element;
    let fill = null;
    while (behind) {
      const own = getComputedStyle(behind).backgroundColor;
      if (own && own !== "transparent" && !clear(own)) {
        fill = own;
        break;
      }
      behind = behind.parentElement;
    }
    if (!fill) continue;
    if (clear(style.color)) continue;
    const key = `${style.color}|${fill}`;
    if (found.has(key)) continue;
    found.set(key, {
      name: names(element),
      on: behind === element ? "its own fill" : names(behind),
      ink: style.color,
      fill,
      text: text.length > 48 ? `${text.slice(0, 45)}...` : text,
    });
  }
  // The roles as the root resolved them, so the guard at the foot of this file
  // can say the palette arrived. A reading taken on a demo's own defaults passes
  // this claim for the wrong reason, and a postMessage that quietly went nowhere
  // is indistinguishable from one that landed without it.
  return { roles, pairings: [...found.values()] };
};

/** What the harness sends for a composition, which is what the page would send. */
const paletteSent = (composition) =>
  demoPalette(composition === "none" ? SHEET_THEME : compositionNamed(composition).theme);

/**
 * One reading per demo of the framed walk, for the two guards at the foot of
 * this file: that the palette arrived at all, and that some demo in the catalog
 * draws text on a fill of its own for the claim to be true of.
 */
const paletteTally = [];

/**
 * Every pairing a demo draws that misses the text floor, as failure lines.
 *
 * `CONTRAST.text` and nothing this file chose, so the floor a framed demo is
 * held to is the floor `api/cheatsheet/language.mjs` records and
 * `tools/test-contrast.mjs` holds the page itself to. Empty means every run of
 * type in the document reaches it on whatever is behind it.
 */
function unreadablePairings(pairings) {
  return pairings
    .map((pairing) => ({ ...pairing, ratio: contrastRatio(rgb(pairing.ink), rgb(pairing.fill)) }))
    .filter((pairing) => pairing.ratio < CONTRAST.text)
    .map(
      (pairing) =>
        `${pairing.name} sets ${pairing.ink} on ${pairing.fill} (${pairing.on}) at ` +
        `${pairing.ratio.toFixed(2)}:1, under the ${CONTRAST.text}:1 text floor - ` +
        `"${pairing.text}"`
    );
}

/**
 * The engine's own notice that the sandbox withheld something.
 *
 * Chromium logs one of these when a demo reaches for the clipboard inside the
 * frame, and the demo reports the same refusal in a line - so the message is
 * the sandbox working as intended and the engine saying so, not the frame
 * costing the demo anything. Everything else the frame logs is a fault.
 */
const WITHHELD = /Permissions policy violation/i;

/** Every `demo/` folder under a category, found on disk rather than declared. */
function demoFoldersOnDisk() {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (entry.name === "demo") found.push(join(dir, entry.name));
      else walk(join(dir, entry.name));
    }
  };
  for (const category of manifest.categories) {
    const dir = join(root, category.id);
    if (existsSync(dir)) walk(dir);
  }
  return found.map((dir) => relative(root, dir).split(sep).join("/"));
}

// **The anti-vacuity guard, and it is a two-way one.** Every case below is
// generated from the catalog, so a catalog holding no `embed` entry would make
// the whole file a row of passes for a group that is not there. Counting the
// entries is the wrong guard for that, because zero is the right answer for a
// repository that has no demos yet. What is never right is the two disagreeing:
// a `demo/` folder on disk that the catalog does not offer is a group that
// half landed, which is exactly the state in which the cases below would go
// quiet without saying so.
//
// This is not what `tools/test-build-manifest.mjs` holds. That file holds the
// builder to its fixtures - `detectPayload` reporting `embed` from a `demo/`
// folder, and `--check` refusing a declared kind the disk does not support.
// This holds the committed catalog to the committed tree.
test("the catalog offers every demo folder in the tree, and no more", { skip }, () => {
  const onDisk = demoFoldersOnDisk().sort();
  const offered = demos.map((demo) => demo.payload.replace(/\/index\.html$/, "")).sort();
  assert.deepEqual(
    onDisk,
    offered,
    `the catalog offers ${offered.length} demo(s) and the tree holds ${onDisk.length}`
  );
  for (const demo of demos) {
    assert.match(demo.payload, /\/demo\/index\.html$/, `${demo.id} does not point at a demo page`);
    assert.ok(existsSync(join(root, demo.payload)), `${demo.id} names a demo page that is not there`);
  }
});

/**
 * A demo document with its script and style blocks taken out, so what is
 * counted below is markup rather than string data.
 *
 * A demo may hold a whole second document in a template literal - the
 * `workers-broadcast-channel` demo writes the document its two witness frames
 * run that way, because a `srcdoc` attribute in the markup would need both
 * quotes escaped twice over - and that nested document closes its own `body`
 * and `html`. Those closers are a script's data and not this file's markup, so
 * a count taken over the raw source reads them and fails a document that is
 * right.
 *
 * The strip is safe on exactly the shape that makes it necessary: a nested
 * document's own `</script>` has to be written `<\/script>` or the outer block
 * ends early, so the first literal `</script>` after an opening tag is always
 * that block's own close and a non-greedy match lands on it.
 *
 * @param {string} source One demo document, as the file holds it.
 * @returns {string}
 */
function markupOf(source) {
  return source.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
}

/** Every match of a pattern, as `[index, text]` pairs, in the order found. */
const allOf = (pattern, text) => [...text.matchAll(pattern)].map((found) => [found.index, found[0]]);

// **Read off the file rather than off the engine, because the engine is what
// hides it.** The doubled `</body></html>` the three Web Components demos
// carried until 1.0.0-alpha.1.37.1 was found by reading the source, and nothing
// in `tools/` would have found it: the cases below press a demo's controls and
// `tools/test-example-selection.mjs` selects it, and neither reads a document's
// markup shape. The parser folds a second closing pair into whitespace at the
// end of `body`, so all three parsed to one `body` and one `html` with nothing
// after `body` while the file held two of each. A demo page is a document a
// reader opens to learn from, so the file is the artifact the claim is about.
//
// It is the one case in this file that does not carry `{ skip }`. Every other
// reads a page a browser drew, and this reads bytes; a missing browser has
// nothing to do with it, and a guard over a defect the engine hides is the last
// one that should go quiet when the engine is absent.
test("every demo document closes body once and html once, in that order", () => {
  // The strip is held on a sample rather than on the catalog, so the helper
  // cannot go quiet the day no demo happens to nest a document.
  const nested = [
    "<!DOCTYPE html>",
    "<html><body>",
    '<script type="module">',
    " const frame = `<!DOCTYPE html>",
    "<html><body><p>one</p>",
    "<script>",
    ' document.title = "two";',
    "<\\/script>",
    "</body></html>`;",
    ' document.querySelector("#one").srcdoc = frame;',
    "</script>",
    "</body></html>",
    "",
  ].join("\n");
  assert.equal(allOf(/<\/html\s*>/gi, nested).length, 2, "the sample does not hold the shape the strip is for");
  assert.equal(allOf(/<\/html\s*>/gi, markupOf(nested)).length, 1, "the strip did not take the nested document out");

  const wrong = [];
  let read = 0;
  for (const demo of demos) {
    const source = readFileSync(join(root, demo.payload), "utf8");
    const markup = markupOf(source);
    const bodies = allOf(/<\/body\s*>/gi, markup);
    const htmls = allOf(/<\/html\s*>/gi, markup);
    read += 1;
    if (bodies.length !== 1 || htmls.length !== 1) {
      wrong.push(
        `${demo.payload} closes body ${bodies.length} time(s) and html ${htmls.length} time(s), and one of each is the document`
      );
      continue;
    }
    if (bodies[0][0] > htmls[0][0]) {
      wrong.push(`${demo.payload} closes html before body, and body closes inside html`);
      continue;
    }
    // The tail is read off the raw source, because what follows the document is
    // the file's own end and a script cannot be after it.
    const last = allOf(/<\/html\s*>/gi, source).at(-1);
    const after = source.slice(last[0] + last[1].length);
    if (after.trim() !== "") {
      wrong.push(`${demo.payload} carries ${JSON.stringify(after.slice(0, 40))} after its last ${last[1]}`);
    }
  }
  assert.deepEqual(wrong, [], "a demo document is not one document");
  assert.equal(read, demos.length, `${read} of ${demos.length} demo documents were read`);
});

// **One page per demo, and one pressing pass, rather than one of each per
// rule.** The five rules below were five cases to begin with, which opened five
// pages per demo and pressed every control four times over. That is 25 page
// loads in a file that runs beside every other browser file in the suite, and
// measured on 2026.10.26 it was enough contention to take an unrelated
// 30-second `waitForSelector` in `tools/test-example-selection.mjs` past its
// wait - twice in three full-suite runs, against none in two runs with this
// file held out. Five loads cost the suite nothing worth noticing and the
// pressing pass is shared, so the narrow-window rule is read with the panel
// already full, which is the state a reader meets rather than an empty page.
//
// The cost is granularity: a demo that breaks two rules reports one failing
// case. Each assertion names its own rule and the violation it found, which is
// what a reader needs from the output; the case name alone was never enough.
for (const demo of demos) {
  test(`${demo.title} behaves as a demo page`, { skip }, async () => {
    const { page, consoleErrors, pageErrors } = await openDemo(demo.payload);
    assert.deepEqual([consoleErrors, pageErrors], [[], []], `${demo.id} on load`);
    assert.ok(await page.evaluate(READ_LOG), `${demo.id} has no #log panel`);

    // --- Painted in the site's dark theme.
    const painted = await page.evaluate((names) => {
      const style = getComputedStyle(document.documentElement);
      return {
        read: Object.fromEntries(
          names.map((name) => [name, style.getPropertyValue(`--${name}`).trim().toUpperCase()])
        ),
        body: getComputedStyle(document.body).backgroundColor,
      };
    }, Object.keys(DARK));
    for (const [name, hex] of Object.entries(DARK)) {
      assert.equal(painted.read[name], hex, `${demo.id} paints --${name} as ${painted.read[name]}`);
    }
    assert.equal(painted.body, "rgb(2, 4, 51)", `${demo.id} does not stand on the navy ground`);

    // --- Keyboard focus, walked before anything is pressed so the order is the
    // one a reader arriving by keyboard meets.
    const walked = [];
    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press("Tab");
      const at = await page.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;
        const style = getComputedStyle(element);
        return {
          name: element.id || element.textContent?.trim().slice(0, 24) || element.tagName,
          // **The style decides this and the width cannot.** Chromium reports
          // `outline-width: 3px` on an element whose `outline-style` is `none`,
          // so a predicate that reads the width alone passes a control with no
          // ring at all - measured against `outline: none` on 2026.10.26, which
          // is why the style is tested first. `auto` is the user agent's own
          // ring, painted as a light band whatever the colour computes to, and
          // counts as visible.
          ring:
            style.outlineStyle !== "none" &&
            style.outlineStyle !== "hidden" &&
            parseFloat(style.outlineWidth) > 0,
          outline: `${style.outlineStyle} ${style.outlineWidth}`,
        };
      });
      if (!at) break;
      if (walked.some((seen) => seen.name === at.name)) break;
      walked.push(at);
    }
    assert.ok(walked.length > 0, `${demo.id} has nothing the Tab order reaches`);
    assert.deepEqual(
      walked.filter((at) => !at.ring).map((at) => `${at.name}: ${at.outline}`),
      [],
      `${demo.id} has a control the Tab order reaches with no visible ring`
    );

    // --- Every control answers, and every line it writes is a report.
    const controls = await page.locator("button:not(dialog button)").all();
    assert.ok(controls.length > 0, `${demo.id} offers no control`);
    const dead = [];
    const unreported = [];
    for (const control of controls) {
      const name = (await control.getAttribute("id")) ?? (await control.textContent());
      const result = await press(page, control);
      let lines = result.now.lines;
      if (!result.wrote) {
        if (!result.dialog) {
          dead.push(`${name}: wrote nothing and opened nothing`);
        } else {
          // A control that opens a dialog answers when the dialog is closed,
          // which is the one route out every dialog has whatever its buttons
          // are.
          await page.keyboard.press("Escape");
          await page.waitForTimeout(SETTLE_MS);
          const closed = await page.evaluate(READ_LOG);
          lines = closed.lines;
          if (closed.lines.length === 0) {
            dead.push(`${name}: opened a dialog whose close wrote nothing`);
          }
          if (await page.evaluate(() => Boolean(document.querySelector("dialog[open]")))) {
            dead.push(`${name}: opened a dialog that Escape did not close`);
          }
        }
      } else if (result.dialog) {
        await page.keyboard.press("Escape");
        await page.waitForTimeout(SETTLE_MS);
        lines = (await page.evaluate(READ_LOG)).lines;
      }
      for (const line of lines) {
        if (line.color !== REPORTED && line.color !== REFUSED) {
          unreported.push(`${name} wrote ${JSON.stringify(line.text)} in ${line.color}`);
        }
      }
    }
    // **The uncaught error is asserted first, and the order is the diagnosis.**
    // A handler that throws instead of reporting leaves the panel empty, so
    // both this and the dead-control assertion below fire on one defect. Read
    // in the other order, rethrowing an AbortError is reported as "a control
    // that does not answer", which sends a reader looking at the control rather
    // than at the `catch` that was taken out from under it.
    assert.deepEqual([consoleErrors, pageErrors], [[], []], `${demo.id} across every control`);
    assert.deepEqual(dead, [], `${demo.id} has a control that does not answer`);
    // Both colours are a report. What this rules out is a line drawn in the
    // body ink, which is a page writing into the panel from somewhere other
    // than its own two reporters.
    assert.deepEqual(unreported, [], `${demo.id} wrote a line in neither the accent nor the amber`);

    // --- A narrow window, read with the panel holding what the pressing pass
    // put there.
    await page.setViewportSize({ width: 320, height: 860 });
    await page.waitForTimeout(SETTLE_MS);
    const fit = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      widest: [...document.querySelectorAll("body *")]
        .map((element) => ({
          name: element.id || element.tagName,
          right: Math.round(element.getBoundingClientRect().right),
        }))
        .sort((a, b) => b.right - a.right)[0],
    }));
    assert.ok(
      fit.scrollWidth <= fit.clientWidth,
      `${demo.id} overflows at 320px: ${fit.scrollWidth} against ${fit.clientWidth}, ` +
        `widest ${fit.widest.name} reaching ${fit.widest.right}`
    );

    await page.close();
  });
}

// **The framed walk: the same demo, reached the way a reader reaches it.** The
// pass above opens `demo/index.html` directly, which is the demo on its own
// terms; the page puts it in a sandboxed `iframe`, which is the demo as it is
// published. Those are two claims, and until 2026.10.28 only the first was
// held - both files in this suite that touch a demo were green on the day the
// **Clipboard and Dialogs** dialog stopped closing in the frame, because
// `sandbox="allow-scripts"` withholds form submission and that dialog closes
// through a `<form method="dialog">`. The whole suite was green with two dead
// buttons in it.
//
// The harness is this file's own one-frame page rather than `index.html`:
// driving the real page is the job of `tools/test-example-selection.mjs`, and
// a harness is what lets the grant be read from the page and applied here. So
// {@link DEMO_SANDBOX} is read out of `index.html` at load - the next time the
// grant changes, these cases change with it rather than holding the demos to a
// token that has gone stale.
//
// One further page load per demo, which is five, against the contention
// measured in the comment above: a demo is loaded twice in this file now, once
// directly and once framed, and the framed pass presses what the direct pass
// presses rather than re-testing the theme, the Tab order or the reflow. The
// frame cannot change any of those three.
for (const demo of demos) {
  test(`${demo.title} answers through the frame the page puts it in`, { skip }, async () => {
    const { page, frame, consoleErrors, pageErrors, navigated } = await openFramed(
      demo.payload,
      undefined,
      "wide",
      demo.composition
    );
    const landed = page.url();
    const controls = await frame.$$("button:not(dialog button)");
    assert.ok(controls.length > 0, `${demo.id} offers no control inside the frame`);
    const dead = [];
    const stuck = [];

    for (const control of controls) {
      const name = (await control.getAttribute("id")) ?? (await control.textContent());
      const result = await press(frame, control);
      if (!result.dialog) {
        if (!result.wrote) dead.push(`${name}: wrote nothing and opened nothing`);
        continue;
      }

      // --- A dialog, which is the half of this the direct pass cannot reach.
      // There Escape is enough, because it is the one route out every dialog
      // has whatever its buttons are; here each button is the thing under
      // test, since closing a dialog from inside itself is a form submission
      // and the sandbox is what decides whether one is allowed.
      const buttons = await frame.evaluate(() =>
        [...document.querySelectorAll("dialog[open] button")].map((button) => ({
          label: button.textContent.trim(),
          value: button.value,
        }))
      );
      if (buttons.length === 0) {
        dead.push(`${name}: opened a dialog offering no button to close it with`);
      }
      for (const [index, button] of buttons.entries()) {
        const was = (await frame.evaluate(READ_LOG)).lines.length;
        // Pressed through the DOM rather than with Playwright's click. A click
        // on a control that changes nothing costs the case a 30 second
        // timeout, and changing nothing is exactly the regression under test -
        // so the assertion that most needs to fail quickly would otherwise
        // have been the slowest in the file.
        await frame.evaluate(
          (at) => document.querySelectorAll("dialog[open] button")[at].click(),
          index
        );
        // `close` is dispatched as a queued task, so the `open` attribute is
        // already gone while the event is still on its way: reading the panel
        // off the attribute alone races the line the handler writes.
        await frame.waitForTimeout(SETTLE_MS);
        const now = await frame.evaluate(() => ({
          open: Boolean(document.querySelector("dialog[open]")),
          returnValue: document.querySelector("dialog").returnValue,
          lines: document.querySelectorAll("#log span").length,
        }));
        if (now.open) {
          stuck.push(`${name} -> ${button.label}: the dialog stayed open`);
          await frame.press("dialog[open]", "Escape");
          await frame.waitForFunction(() => !document.querySelector("dialog[open]")).catch(() => {});
        } else {
          // Held only where the button carries one. A button with no `value`
          // closes a dialog with an empty return value legitimately, and the
          // `open` reading above is what tells that from not closing at all.
          if (button.value && now.returnValue !== button.value) {
            stuck.push(
              `${name} -> ${button.label}: closed with returnValue ` +
                `${JSON.stringify(now.returnValue)} rather than ${JSON.stringify(button.value)}`
            );
          }
          if (now.lines === was) {
            stuck.push(`${name} -> ${button.label}: closed the dialog and wrote nothing`);
          }
        }
        if (index < buttons.length - 1) {
          await control.click();
          await frame.waitForSelector("dialog[open]");
        }
      }
      if (await frame.evaluate(() => Boolean(document.querySelector("dialog[open]")))) {
        await frame.press("dialog[open]", "Escape");
        await frame.waitForFunction(() => !document.querySelector("dialog[open]")).catch(() => {});
      }
    }

    // **Read before the two walks below it, and the order is the diagnosis.**
    // A blocked submission is logged by the engine and leaves the dialog open,
    // so one defect fires this and `stuck`. Read the other way round, the
    // report is "a dialog its own buttons do not close", which sends a reader
    // to the demo - and the demo is right; it is the grant that is short.
    const logged = pageErrors
      .concat(consoleErrors)
      .filter((message) => !/favicon/i.test(message));
    assert.deepEqual(
      logged.filter((message) => !WITHHELD.test(message)),
      [],
      `${demo.id} logged something inside the frame that is not a withheld permission`
    );
    assert.deepEqual(dead, [], `${demo.id} has a control that does not answer through the frame`);
    assert.deepEqual(
      stuck,
      [],
      `${demo.id} has a dialog that does not close on its own buttons through the frame`
    );

    // **The top level, which the grant decides and nothing else was reading.**
    // `allow-forms` buys a submission, and a submission has a target: left to
    // itself a `<form method="dialog">` resolves inside the dialog, but a form
    // aimed at `_top`, or a link carrying the same target, would move the page
    // the reader is on rather than the demo. `allow-top-navigation` is what
    // permits that and is deliberately absent, so nothing a demo does here may
    // navigate the document holding it.
    //
    // `tools/test-example-selection.mjs` pins the grant token itself, which
    // catches the token being added; this catches the behaviour, which is the
    // half a demo could reach by some route the token does not name.
    assert.deepEqual(
      navigated,
      [],
      `${demo.id} navigated the page holding it, which the sandbox withholds`
    );
    assert.equal(page.url(), landed, `${demo.id} moved the address bar of the page holding it`);

    // **Every run of type reaches the text floor on whatever is behind it, read
    // under the palette the page sends.** The four mapped roles are the set
    // composition's own and two of them pair with each other: `--edge` is a
    // boundary colour, held to the 3:1 floor on the ground, and a demo that
    // fills with it puts text on a value measured for a border. Nothing read
    // that until 2026.12.27, and `li[aria-current="page"]` in this demo and in
    // **History And Session Entries** drew the thirteenth composition's
    // `#F6F7E7` on its `#B4B69C` at 1.92:1 at every width the page frames a demo
    // at, which is the pairing `marked` in `demoPalette` now measures.
    //
    // Read here rather than on the narration walk because the palette is a
    // standing property of the document the page hands a demo, not something a
    // press moves - the same reason {@link READ_CUE} is read once per box. It is
    // read after the presses all the same, since a control is what puts a row,
    // a line or a dialog in the document to be measured at all.
    const painted = await frame.evaluate(READ_PAIRINGS);
    assert.deepEqual(
      unreadablePairings(painted.pairings),
      [],
      `${demo.id} draws type that cannot be read on what is behind it, under the ` +
        `${demo.composition} palette the page sends`
    );
    paletteTally.push({
      demo: demo.id,
      composition: demo.composition,
      edge: painted.roles.edge,
      sent: paletteSent(demo.composition).edge,
      pairings: painted.pairings.length,
      onOwnFill: painted.pairings.filter((pairing) => pairing.on === "its own fill").length,
    });

    await page.close();
  });
}

// **The narration walk: two widths, two presses, and the document in hand.**
//
// The two walks above press every control once, at one width, and hold the
// press to having answered at all - a line in the panel, in one of the two
// tones, with nothing thrown. What neither can see is a line that answers
// fluently and says something the document does not bear out, and both defects
// found on 2026.11.24 were exactly that. Nineteen of nineteen were green over
// them.
//
// - **Measuring and Styling** reported `the write landed: "256px"` with
//   `#panel` measuring 240px. `max-width: 100%` clamps the used width, and the
//   handler read the box it grows from off the clamped box, so from the clamp
//   on it reported a figure it had never measured and then froze. At 736px that
//   is past the sixth press; at 288px it is the first.
// - **Creating and Inserting** reported `and holds 2 child element`. Press 1
//   reads `1 child element` and is right, so one press at any width passes it.
//
// So this walks the same controls twice at each of {@link FRAME_BOXES} and
// holds each press to six claims a test can check without being told anything
// about a particular demo:
//
// - **A width a line says landed is a width something measures**, within half a
//   pixel, or the panel says the write was clamped. Held against whichever
//   element bears the inline width rather than against a selector named here,
//   so the next demo that writes one is covered by being written.
// - **A line that excuses a clamped width is drawn as a refusal.** The excuse
//   the claim above grants is the panel saying the write was clamped, and a line
//   saying so refuses rather than reports, so it carries the amber and not the
//   accent. Read off the tone {@link READ_CLAIMS} carries beside each line,
//   which is the only thing in either walk holding a line's drawing to its
//   wording.
// - **A count that crosses one takes its wording with it.** Pressed twice, a
//   control that counts answers with two figures; where one of them is 1 and
//   the other is not, the words after the figure have to have changed.
// - **Nothing takes a control's own lines away from it.** A line the control
//   wrote while its click was still being dispatched is still in the panel once
//   the press has settled. See **Whose lines they are** below for the defect
//   this is, which is a line answering for a control that was not pressed.
// - **Nothing scrolls inside the box the page gives the frame.** After each
//   press, the document is no taller than the viewport the frame hands it. The
//   header of {@link FRAME_BOXES} has said "nothing should scroll inside
//   either" since the narrow box landed and left it to the record; **Forms and
//   Validity** took the narrow box to 858 px against 830 on its submit, with
//   the last line of the submit's own answer below the fold of the thing that
//   had just answered, and the whole suite was green over it - including the two
//   walks above, which press that control and read the line it wrote. Two rounds
//   cannot reach every state a demo has, because {@link press} empties the panel
//   before each of them: the filling pass at the foot of this walk presses again
//   with the panel left as it stood, which is what reaches a panel at its cap.
// - **A press shows what it wrote, or the box says it does not.** The claim
//   above holds the document to its frame; this one holds a bounded box to the
//   size it is drawn at, which on a capped box is the smaller of the two. Where
//   a press writes more than the box shows, the box draws its own cue that there
//   is more behind the scroll. See **What a press leaves behind the scroll**
//   below for why the engine's scrollbar is not read as one.
// - **A press that writes into a bounded list shows the row it wrote.** A cue
//   is what a panel owes a reader, because a panel's lines are a record of an
//   answer. A list's rows are the answer, so the row a press appended, or the
//   row the list marks, has to be inside the box when the press returns. See
//   **A press that writes into a bounded list** below.
// - **Every line a bounded box draws clears the text floor on the backdrop
//   painted behind it.** Not the one it declares: a scroll cue is gradient
//   layers, which a `backgroundColor` reading never sees. See **The backdrop a
//   line of text is actually drawn on** below.
// - **A line naming a selector is drawn while the element it is read against
//   matches it.** Read off the root's own host, which is what `:host()` and
//   `:host-context()` are read against, and a selector the engine cannot parse
//   is read as holding - the claim is about the host's state and not about
//   syntax.
// - **A press that reports a computed colour moved one**, or the panel says it
//   did not. Read off the same before-and-after pair the width claims use,
//   over the colours every element computes rather than its geometry: a panel
//   filling moves its own height on every press, so a reading carrying one
//   could never be equal and would never fail. The panel itself is left out for
//   the same reason - its lines are different elements after every press. The
//   escape is a line saying the value was outranked or already in place, drawn
//   from the closed class in {@link UNMOVED}.
//
// **Why the count is read across two presses rather than off the document.**
// `and holds 2 child element` reports the count the document holds - two - so
// comparing the figure with the document passes it. What is wrong is the
// agreement, and the only way to see that without a dictionary of every noun a
// demo might count is to watch one line's count cross 1 and ask whether
// anything after it moved. Two presses is what makes that reading available,
// and it is why this walk presses twice rather than asserting harder once.
//
// Two page loads per demo, sequential and each closed, against the contention
// noted further up this file: 18 loads for the committed catalog, which took
// this file from 47s to 128s on 2026.11.25. The loads are one browser's and in
// series, so what the rest of the suite sees is a longer file rather than more
// pages open at once - which is what the contention above was.

// **Whose lines they are, and why a flag in the page cannot answer it.** A
// control that writes into the panel writes while its own click is being
// dispatched. Anything a demo listens to that is *queued* rather than
// dispatched - a popover's `toggle`, a dialog's `close`, a mutation record -
// arrives after that, so a listener of its own can clear the panel and write
// over the lines the control just wrote, and the panel then answers for a
// control nobody pressed.
//
// **Dialogs and Popovers** was in exactly that state until 2026.12.01: its
// `#pop` and `#toggle` each wrote three lines and were overwritten by the
// `toggle` listener that reports for the declarative button below them, which
// the demo tried to hold off with a flag lowered in a `finally`. Both walks
// above were green - a press that leaves somebody else's lines has still
// written a line, in the accent, with nothing thrown.
//
// So the panel is read twice: once at the end of the click's own dispatch, and
// once when the press has settled. The first reading is what the control wrote
// for itself, and it has to still be there in the second. An `async` handler
// leaves nothing in the first reading and is held to nothing, which is correct -
// it had not written anything yet.
const WATCH_OWN_LINES = () => {
  window.__ownLines = null;
  addEventListener(
    "click",
    () => {
      const log = document.querySelector("#log");
      window.__ownLines = log
        ? [...log.querySelectorAll("span")].map((span) => span.textContent)
        : [];
    },
    // Bubble, at the window: the last listener in the propagation path, so the
    // control's own handler has already run and written whatever it writes
    // synchronously. Capture would read the panel before the handler.
    false
  );
};

// **What a press leaves behind the scroll, and why the engine cannot say.** A
// log panel that a control appends to needs a height of its own or the demo is
// one a reader pushes past its frame by pressing a button twice - which is what
// the filling pass below is for, and what the four capped panels in the catalog
// are capped for. The cap has a cost the pass never reads: a press that writes
// more lines than the box shows puts the end of its own answer behind a scroll,
// and the end of an answer is the line that answers the control.
//
// Three Google Maps demos landed on 2026.12.22 in exactly that state. **Show
// the iframe** listed an `iframe` one attribute to a line, ten lines into a box
// drawn to hold six and a half, so `referrerpolicy`, `title`, `src` and the
// closing tag sat below the fold at every width - `src` being the attribute the
// sheet is about. At the narrow box three more presses lost their closing line
// apiece, in each case the one that answers the control. Every claim in this
// file was green: the presses wrote lines, in the right tones, claiming no
// width the document did not take, and the document fitted its frame with room
// to spare at both boxes. Nothing here had ever asked whether the panel it had
// just read was showing what it had just read.
//
// **The engine's scrollbar is not read as the cue, because it is not one
// everywhere.** Headed desktop Chromium draws a 15px classic scrollbar, which
// is why this went unseen by eye; headless Chromium and every phone engine draw
// an overlay scrollbar, measured at a 0px gutter on all four panels. At the
// phone width the only signal left is whatever sliver of the next line happens
// to show, and where that line opens with indentation - the embed's
// `  title="..."` does - nothing shows at all. `scrollbar-gutter: stable` does
// not answer it either: it reserves blank space rather than drawing anything,
// and the specification gives it no effect on an overlay scrollbar at all.
//
// So the cue has to be the document's own, and what is read is the whole recipe:
// the layers, the colours each resolves to, the height each is drawn at, where
// in the box each is drawn, the contrast between the band and the ground, and
// the edges the box's own scroll position owes a band at.
//
// **The pair of layers was not the cue, which is what the first reading of this
// got wrong.** Until 2026.12.23 the only thing read was `background-attachment`,
// and `local` beside any one other value satisfied it. Three ways of losing the
// drawn band left that value untouched, and all three were reachable by an
// ordinary edit to the stylesheet, so each half came to be read as itself.
//
// **And the mechanism those halves described drew the band on the content,
// which is what 2026.12.28 is about.** A cover that scrolls with the content and
// a band pinned behind it makes a cue conditional with nothing but a background,
// and the price is that the band is a background layer of the box the content is
// in: a row's own text paints over it, on `--edge`, which is a boundary colour
// held to 3:1 on the ground and not to the text floor. The three bounded lists
// drew `#F6F7E7` on `#B2B49A` at **1.96:1** and the eight capped panels drew a
// report line as low as **1.36:1**, measured in the engine on 2026.12.27, and no
// colour answers it: on a dark ground a band a reader's ink clears 4.5:1 on
// misses the 3:1 floor against the ground, across all fourteen palettes the page
// can send. The cue has to be somewhere content cannot reach.
//
// **There is one such place, and a `local` layer cannot be drawn in it.** The
// gutter is a transparent border: `overflow` clips content to the padding box,
// so a band drawn from the border box is a band no line of text is ever read on.
// A layer that scrolls with the content is clipped to the padding box whatever
// `background-clip` asks for - measured in the engine on 2026.12.28, with the
// identical layer pinned painting the gutter and `local` painting none of it -
// so the covers cannot reach the band there and the condition cannot stay in the
// background at all. It is written by the document instead, onto `data-more`,
// from the box's own `scrollTop`.
//
// So the recipe is now the behaviour rather than the mechanism: a band pinned to
// the box, positioned from its border box, no taller than the transparent gutter
// that keeps content out of it, drawn in the colour the box's own edge is drawn
// in - an outline now, because the border is the gutter - taller than that edge,
// clearing the 3:1 floor on the ground, and drawn at exactly the edges the box
// says it owes one. `CONTRAST.boundary` is the floor, which
// `tools/test-contrast.mjs` holds the page's own non-text marks to.
//
// Read off the computed style and not off a screenshot: what is under test is
// that the page draws a cue at all, and a pixel comparison would turn a palette
// the page is free to send over the channel into a failure here. That reason
// holds against every claim above, because none of them names a colour - each
// is one value the engine resolved against another, so the oxblood a twelfth
// composition sends and the navy a demo opened in its own tab keeps are measured
// the same way and neither is written down. **What a screenshot is read for is
// the other claim**, the ink over the backdrop a gradient actually paints, and
// that one measures a ratio rather than a colour for the same reason.
//
// **It holds the stronger claim too.** A demo whose presses all fit the box
// never reaches the condition, which is the better state and needs no cue; the
// nine that cap are the ones that have to say so.
/**
 * What a press claimed, how it was drawn, and what the document behind it holds.
 *
 * The inline widths are read off the document rather than from a selector this
 * file names, so a demo that writes a width onto something other than a panel
 * is held to the same claim without this file being edited.
 *
 * Each line carries its tone beside its text, as {@link READ_LOG} does, because
 * the colour is the half of what a line says that a reader meets first: the
 * accent reports and the amber refuses. The clamp this walk takes as an excuse
 * is only an excuse where the line making it is drawn as a refusal.
 *
 * **Everything a press is held to is read in this one call.** `own`, the panel
 * as the control left it, and `fits`, the document against the frame, were two
 * further `evaluate` calls when they landed, which is three round trips to the
 * page per press where the walk makes 360 of them. The contention that costs is
 * measured in the comment above the pressing pass; one call is one round trip.
 */
const READ_CLAIMS = () => {
  const log = document.querySelector("#log");
  const root = document.documentElement;
  const lines = log ? [...log.querySelectorAll("span")] : [];
  // The roots a `:host()` line is read against, and the elements a colour
  // reading walks. Both want the open roots as well as the page's own tree,
  // because a host is styled from inside its root and read from outside it.
  const hosts = [...document.querySelectorAll("*")].filter((element) => element.shadowRoot);
  // The panel is left out of the colour reading below, and leaving it in is
  // what made the first version of this vacuous. Every handler but one opens by
  // clearing the panel, so the lines in it are different elements after every
  // press - a reading carrying them differs on every press that writes a
  // different number of lines than the one before it, and the claim then passes
  // the first press of everything without looking at the document. The panel is
  // the record of the press; this reading is about what the press acted on.
  const painted = [...document.querySelectorAll("body *")]
    .filter((element) => !log || (element !== log && !log.contains(element)))
    .flatMap((element) => [
      element,
      ...(element.shadowRoot ? [...element.shadowRoot.querySelectorAll("*")] : []),
    ]);
  return {
    lines: lines.map((span) => ({
      text: span.textContent,
      color: getComputedStyle(span).color,
    })),
    // Where a line names a shadow-boundary selector, whether the host it is
    // read against matches it. Read here rather than beside the claim because
    // `matches` is the page's, and a selector a browser cannot parse is read as
    // holding - this reading is about the host's state and not about syntax.
    selectors: hosts.length
      ? lines.flatMap((span) =>
          [...span.textContent.matchAll(/:host(-context)?\(([^)]*)\)/g)].map((found) => {
            const inner = found[2].trim();
            let holds = false;
            for (const host of hosts) {
              try {
                holds = found[1] ? host.closest(inner) !== null : host.matches(inner);
              } catch {
                holds = true;
              }
              if (holds) break;
            }
            return { text: span.textContent, selector: found[0], holds };
          })
        )
      : [],
    // What every element computes for the properties a report line quotes as a
    // colour. Geometry is left out on purpose: a panel filling changes its own
    // height on every press, so a digest carrying one can never be equal and
    // the claim reading it would never fail.
    paint: painted
      .map((element) => {
        const style = getComputedStyle(element);
        return ["color", "background-color", "border-top-color", "outline-color"]
          .map((property) => style.getPropertyValue(property))
          .join("|");
      })
      .join(";"),
    inline: [...document.querySelectorAll("[style]")]
      .map((element) => ({
        name: element.id || element.tagName,
        asked: element.style.width,
        measured: element.getBoundingClientRect().width,
      }))
      .filter((entry) => /^-?[0-9.]+px$/.test(entry.asked)),
    // What the control wrote for itself, recorded by WATCH_OWN_LINES at the end
    // of its own click. Null until a click has been seen.
    own: window.__ownLines,
    // The panel against the box it is drawn in. The cue it draws where the two
    // disagree is read once per box by {@link READ_CUE}, being a standing
    // property of the demo's stylesheet rather than something a press moves.
    logScroll: log ? log.scrollHeight : 0,
    logClient: log ? log.clientHeight : 0,
    fits: {
      scroll: root.scrollHeight,
      client: root.clientHeight,
      content: Math.round(document.body.getBoundingClientRect().bottom + window.scrollY),
      tallest: [...document.querySelectorAll("body *")]
        .map((element) => ({
          name: element.id || element.tagName,
          bottom: Math.round(element.getBoundingClientRect().bottom),
        }))
        .sort((a, b) => b.bottom - a.bottom)[0],
    },
  };
};

/** A line claiming an inline write took, as in `the write landed: "312px"`. */
const LANDED = /\blanded\b[^"]*"(-?[0-9.]+)px"/;

/** A line saying the used width is not the width that was asked for. */
const CLAMPED = /\bclamp(?:ed|s|ing)?\b|\bmax-width\b/i;

/** A computed colour quoted in a line, which is the shape every engine answers in. */
const COMPUTED_COLOUR = /\brgba?\(/;

/**
 * A line saying a press moved nothing, which is the escape the colour claim grants.
 *
 * A closed class, like {@link NOT_COUNTED}: the words a demo reaches for when a
 * press was refused, outranked, or asked for what was already in place. No
 * colour name and no property name is on it, so a line that merely reports a
 * value cannot talk its way past the claim.
 *
 * `still` is on it because it is the word English uses for a value that did not
 * move, and a control whose whole subject is reading says so that way: `#inline`
 * in **Measuring and Styling** reports the inline attribute against the cascade
 * and writes nothing, closing with "the panel is still green". A class holding
 * `already` and `unchanged` and not `still` would be a vocabulary with its
 * commonest member missing, and the demo would be edited to suit the regular
 * expression rather than the reader.
 */
const UNMOVED =
  /\boutrank(?:s|ed|ing)?\b|\balready\b|\bstill\b|\bnothing new\b|\bunchanged\b|\bno change\b|\bmoved nothing\b|\bwaits?\b/i;

/** How far a reported width may sit from a measured one before it is a claim. */
const HALF_PIXEL = 0.5;

/**
 * Words that may follow a count without being the thing counted.
 *
 * A closed class on purpose - prepositions, conjunctions and the copulas - so
 * the list never has to grow with the demos' vocabulary. No noun is on it,
 * which is what leaves {@link countAgreement} able to fail.
 */
const NOT_COUNTED = new Set([
  "after", "and", "are", "as", "at", "before", "but", "by", "did", "does",
  "during", "for", "from", "had", "has", "have", "in", "into", "is", "of",
  "on", "or", "out", "over", "past", "per", "since", "than", "then", "through",
  "to", "under", "until", "up", "was", "were", "will", "with", "within",
  "without", "would",
]);

/**
 * Where two readings of one line differ only in a count that crossed 1, the
 * word that count is quantifying.
 *
 * Both lines are reduced to a skeleton with every run of digits replaced, and a
 * pair whose skeletons differ is not one line read twice - it is two different
 * lines, and nothing can be concluded from the pair. Equal skeletons mean
 * everything but the digits is identical, so a word still standing after a
 * count that moved from 1 to many, or back, is a word that did not agree.
 *
 * Returns `null` where there is nothing to hold: no count moved, more than one
 * did, neither side is the singular, the count ends the line, or the word after
 * it is {@link NOT_COUNTED}. A `(s)` ending is the demos' own way of covering
 * both numbers and is read as agreeing.
 */
function countAgreement(one, two) {
  const digits = /[0-9]+/g;
  if (one.replace(digits, "#") !== two.replace(digits, "#")) return null;
  const was = one.match(digits) ?? [];
  const now = two.match(digits) ?? [];
  const moved = was
    .map((figure, at) => ({ at, figure, into: now[at] }))
    .filter((shift) => shift.figure !== shift.into);
  if (moved.length !== 1) return null;
  const [shift] = moved;
  if ((shift.figure === "1") === (shift.into === "1")) return null;
  // The text after the count that moved, which equal skeletons make the same in
  // both lines. Walked rather than indexed, because a run of digits before it
  // may be a different length in the two.
  let at = -1;
  for (let seen = 0; seen <= shift.at; seen += 1) {
    at = one.indexOf(was[seen], at + 1);
  }
  const after = one.slice(at + was[shift.at].length);
  const word = after.match(/^\s+([A-Za-z][A-Za-z-]*(?:\(s\))?)/);
  if (!word) return null;
  if (word[1].endsWith("(s)")) return null;
  if (NOT_COUNTED.has(word[1].toLowerCase())) return null;
  return { from: shift.figure, to: shift.into, word: word[1] };
}

/** How long a filling press is given to settle, and how still it has to go. */
const FILL_MS = 3000;
const FILL_STILL_MS = 150;

/** The most presses one control is given to fill the panel. */
const FILL_PRESSES = 20;

/**
 * How many consecutive presses that grew neither box a control is given before
 * the pass gives up on it.
 *
 * **A control that grows nothing for a while and then grows the document is why
 * this is a count rather than an immediate break.** `markup` in **Creating and
 * Inserting** appends ` <em>on the list</em>` to the first row of a capped list
 * and then reports `first item is now: ${first.textContent}` into a panel it
 * clears first, so neither box the pass reads moves: the panel writes exactly
 * two lines every press, and the row it lengthens is inside a box with its own
 * cap, so the document's bottom does not move either. What moves is the report
 * line, which gains five words a press and wraps one line further every second
 * press - so the document grows at presses 5 and 7 and at neither of the four
 * before them. Read on 2026.12.28 at the narrow box, that seventh press left the
 * document at **836.34px in its 830px frame**, 6.34px over, and the pass broke at
 * press **2** and never saw it.
 *
 * **Six is the figure, and the run it has to clear is four.** Pressed after
 * `#batch`, which leaves the panel holding three lines where `markup` writes two,
 * `markup` grows neither box on presses 1, 2, 3 or 4 and first grows the document
 * on press 5 - read off the engine on 2026.12.29, press by press, at both boxes.
 * So three is one short of ever reaching the state above, and five reaches it
 * with nothing to spare; six leaves two rounds of margin against a report line
 * whose wrap boundary moves whenever the demo's words or the frame's width do.
 *
 * What bounds the cost is `pinned`, which still breaks at once: a panel whose
 * content is past its own cap can never take the document higher, so the
 * patience only ever spends presses on a control whose boxes are both standing
 * still and whose panel is not yet full. A control that never grows anything
 * therefore costs six presses rather than one, and a control that grows
 * something every press is unaffected.
 */
const FILL_PATIENCE = 6;

/**
 * The panel's own height, what the document reaches, and the lines in it.
 *
 * Read in one call, as {@link READ_CLAIMS} is and for the same reason: the
 * filling pass below reads per press rather than per control, and one call is
 * one round trip.
 *
 * `content` is the body's own bottom rather than `scrollHeight`, which clamps
 * to the viewport the moment the document fits and so cannot say how much room
 * a demo has left. The overflow is still read off `scroll` against `client`, as
 * the walk above reads it; `content` is what the diagnostic reports. It is read
 * here and in {@link READ_CLAIMS}, because the figure the diagnostic carries is
 * the tallest either pass reached and a cleared panel holding one press's
 * wrapped lines is sometimes taller than a filled one holding its last.
 *
 * `logHeight` is what the panel is drawn at and `logScroll` what it holds. The
 * pass needs both: a panel whose content has outgrown its box is pinned at its
 * cap and can never grow again, which is where the filling stops.
 */
const READ_FILL = () => {
  const log = document.querySelector("#log");
  const root = document.documentElement;
  return {
    lines: log ? log.querySelectorAll("span").length : 0,
    logHeight: log ? log.offsetHeight : 0,
    logScroll: log ? log.scrollHeight : 0,
    logClient: log ? log.clientHeight : 0,
    scroll: root.scrollHeight,
    client: root.clientHeight,
    content: Math.round(document.body.getBoundingClientRect().bottom + window.scrollY),
    tallest: [...document.querySelectorAll("body *")]
      .map((element) => ({
        name: element.id || element.tagName,
        bottom: Math.round(element.getBoundingClientRect().bottom),
      }))
      .sort((a, b) => b.bottom - a.bottom)[0],
    dialog: Boolean(document.querySelector("dialog[open]")),
  };
};

/**
 * Every box in the demo that draws the scroll cue, as something to read next.
 *
 * A box draws the cue by carrying a gradient pinned to it and sized to a band,
 * which is what the recipe below holds it to. Read off the document rather than
 * from a list of selectors here: three of the demos draw it in a bounded list as
 * well as in the panel, and a list of selectors is a list that stops matching
 * the day a demo adds a box.
 *
 * `#log` is always in the answer where the demo has one, cue or no cue. That is
 * the anti-vacuity half: a panel that lost the recipe altogether would simply
 * stop being read by a detector that only finds boxes already drawing it.
 */
const READ_BANDED = () => {
  const named = (element) =>
    element.id ? `#${element.id}` : element.tagName.toLowerCase();
  const banded = [...document.querySelectorAll("body *")].filter((element) => {
    const style = getComputedStyle(element);
    if (style.backgroundImage === "none") return false;
    return /\bscroll\b/.test(style.backgroundAttachment) && /gradient/.test(style.backgroundImage);
  });
  const found = banded.map(named);
  if (document.querySelector("#log") && !found.includes("#log")) found.unshift("#log");
  return [...new Set(found)];
};

/**
 * What one bounded box draws behind its own scroll, read off the computed style.
 *
 * A reader rather than a judge - every claim made of these numbers is
 * {@link cueFaults}'s, on the Node side, where the suite's contrast floor
 * already lives. See **What a press leaves behind the scroll** above for what
 * the recipe is and for why the engine's own scrollbar is not read as a cue at
 * all.
 *
 * **The scroll position is part of the reading, and that is what changed on
 * 2026.12.28.** The cue used to be conditional by a trick of the background - two
 * covers that scrolled with the content and uncovered a pinned band - so the
 * whole of it was in the stylesheet and one reading per box was enough. The band
 * is drawn in the box's gutter now, outside the scrollport, where no line of text
 * can be drawn over it; a layer that scrolls with the content is clipped to the
 * scrollport whatever `background-clip` asks for, so nothing in a background can
 * uncover a band there and the document writes the condition itself. What is read
 * here is therefore both halves: which edges the box owes a band, from its own
 * scroll position, and which edges it paints one at.
 */
const READ_CUE = (selector) => {
  const log = document.querySelector(selector);
  if (!log) return null;
  const style = getComputedStyle(log);
  // Split a layer list on its own commas and not on a gradient's. Every one of
  // these values carries `rgb(2, 4, 51)` inside a `linear-gradient(...)`, so a
  // plain `split(",")` tears one layer into four.
  const layered = (value) => {
    const parts = [];
    let depth = 0;
    let start = 0;
    for (let at = 0; at < value.length; at += 1) {
      const character = value[at];
      if (character === "(") depth += 1;
      else if (character === ")") depth -= 1;
      else if (character === "," && depth === 0) {
        parts.push(value.slice(start, at).trim());
        start = at + 1;
      }
    }
    parts.push(value.slice(start).trim());
    return parts;
  };
  const images = layered(style.backgroundImage);
  const attachments = layered(style.backgroundAttachment);
  const sizes = layered(style.backgroundSize);
  const origins = layered(style.backgroundOrigin);
  const positions = layered(style.backgroundPosition);
  // The edge a reader sees the box by. It is an outline rather than a border
  // since 2026.12.28, because the border is the gutter now - a border has one
  // width a side, and that width is what keeps content off the band. Read
  // whichever of the two is drawn, so the recipe holds a box that still draws
  // its edge the old way just as well.
  const outlined = style.outlineStyle !== "none" && (parseFloat(style.outlineWidth) || 0) > 0;
  const past = log.scrollHeight - log.clientHeight;
  return {
    at: selector,
    attachment: style.backgroundAttachment,
    // The box's own ground and the colour its edge is drawn in, which are what
    // the band has to resolve to. Read from the element rather than from the
    // custom properties, so the palette `index.html` sends a demo over the
    // channel is measured as the engine resolved it.
    ground: style.backgroundColor,
    border: outlined ? style.outlineColor : style.borderTopColor,
    borderWidth: outlined
      ? parseFloat(style.outlineWidth) || 0
      : parseFloat(style.borderTopWidth) || 0,
    edgeIs: outlined ? "outline" : "border",
    // The gutter the band is drawn in: the border, which `overflow` keeps every
    // line of text out of. Both halves are read - how deep it is, and that it is
    // transparent, since a gutter drawn in a colour of its own is a second edge
    // rather than room for a shadow the edge casts.
    gutterTop: parseFloat(style.borderTopWidth) || 0,
    gutterBottom: parseFloat(style.borderBottomWidth) || 0,
    gutterClear:
      /rgba\([^)]*,\s*0\s*\)/.test(style.borderTopColor) &&
      /rgba\([^)]*,\s*0\s*\)/.test(style.borderBottomColor),
    // One entry per painted layer, in the order the stylesheet lists them. The
    // shorthand's trailing colour is a layer with no image of its own, so the
    // layers that paint nothing are dropped here rather than counted. CSS
    // repeats a short list over the long one, so each longhand is indexed
    // cyclically rather than assumed to be as long as the images are.
    layers: images
      .map((image, at) => ({
        image,
        attachment: attachments[at % attachments.length],
        size: sizes[at % sizes.length],
        origin: origins[at % origins.length],
        position: positions[at % positions.length],
      }))
      .filter((layer) => layer.image !== "none"),
    // Which edges the box owes a band, from the box itself. This is the half the
    // stylesheet cannot answer any more, and the half a reader is owed.
    owes: {
      top: log.scrollTop > 1,
      bottom: log.scrollTop < past - 1,
    },
    more: log.dataset.more ?? "",
    scrolled: Math.round(log.scrollTop),
    past: Math.round(past),
    // What the engine itself leaves, which is 0 on every phone and on this
    // headless run, and is reported so a failure says why it was not enough.
    gutter: log.offsetWidth - log.clientWidth - (parseFloat(style.borderLeftWidth) || 0) -
      (parseFloat(style.borderRightWidth) || 0),
  };
};

// **A row the list cuts, and why the narrow window claim could not see it.**
// The fourth claim reads `document.documentElement` at 320px: whether the page
// as a whole is wider than the window. That is the right question for a demo
// whose layout does not reflow, and it is blind to an element inside a page
// that fits. An ancestor with `overflow: hidden` absorbs the overrun before it
// ever reaches the document, so the figure the fourth claim reads is clean at
// exactly the moment a reader is losing text.
//
// `#entries` in **History And Session Entries** is the case it was written
// from. The list clips to keep its rounded corners, its rows were set in a
// monospace font with no wrapping rule, and a row reads
// `2  /orders?sort=price  {"view":"orders","sort":"price"}` - where the state
// object is one 32 character token no engine may break. Pressing pushState and
// replaceState twice each at the narrow box left two rows at 241px and 256px
// of content in a 236px box, so a reader saw `{"view":"orders","sort":"pric`
// with the tail gone, no scrollbar, and no cue. The state object is the whole
// of what the demo exists to show. Eleven claims were green over it, the
// fourth included, and a scan of all four demos committed that week found this
// one element cut and nothing else.
//
// **It is read where the content is, which is after the presses.** `#entries`
// is empty on a freshly loaded frame - the rows are drawn from an array the
// controls grow - so a reading taken at rest measures an empty list and passes.
// So it is taken inside the narration walk, which already visits both boxes and
// presses every control twice, and again on the filled frame, which presses
// each of them up to twenty times. No page load is added for it: the walk's
// three frames per box are the three states a reader can get a demo into, and
// the widest the content ever is at a box is one of them.
//
// **The fix is a wrapping rule and the reading says so.** The diagnostic names
// the element, the box it is in, how far past it reaches, which of the two
// clips it, and the text that was being read - because the answer is almost
// always `overflow-wrap: anywhere` on the child rather than anything about the
// clip, and the message should point at the declaration to write.
//
// **One demo answered it and is not a defect, which is what the exclusion in
// {@link READ_CLIPPED} is for.** `#address` in **URL and Query Strings** opens
// with a 432px address in a 238px box at the narrow frame, 194px over, and
// clips it itself - because it is a text input, which computes
// `overflow: hidden` and is scrolled by the caret rather than by the
// stylesheet. No declaration would change that and every form on the web has
// the same reading. It was the twenty-four demo catalog's only other answer to
// this claim, found on the run that added it, so the claim is as narrow as the
// catalog can make it rather than as narrow as one demo needed.
/**
 * Every element whose content is wider than its box, where something clips it.
 *
 * `scrollWidth` past `clientWidth` says the content is wider than the box drawn
 * for it. What decides whether a reader loses the tail is who clips: an
 * ancestor computing `overflow-x: visible` lets the content spill where it can
 * still be read, and `auto` or `scroll` gives a reader a scrollbar and the
 * eleventh claim's cue, so neither is read here. `hidden` and `clip` are the
 * two that take the tail away with nothing drawn to say so.
 *
 * **The element itself or the one holding it, and no further.** That is the
 * pair a wrapping rule is written for - the rule goes on the child and the clip
 * is on the parent - and it is where a fix belongs. A clip three ancestors up
 * is a layout question rather than a wrapping one, and reporting it here would
 * name an element nobody would edit.
 *
 * An inline box reports both figures as zero, so the spans a panel's lines are
 * built from answer nothing: the claim is about a block with a box of its own.
 */
const READ_CLIPPED = () => {
  const CLIPS = new Set(["hidden", "clip"]);
  // Controls the engine scrolls for the reader, which a stylesheet neither
  // asked for nor can fix. A text input computes `overflow: hidden` and holds
  // as long a value as it is given - `#address` in **URL and Query Strings**
  // opens with a 432px address in a 238px box at the narrow frame - and the
  // caret is what reads the rest of it, on every form on the web. A `select`
  // is the same bargain through its own list. Their content is also invisible
  // to `textContent`, which is the tell: the reading comes back empty because
  // the text is a value and not a child.
  const AGENT_SCROLLS = new Set(["INPUT", "TEXTAREA", "SELECT"]);
  const name = (element) => (element.id ? `#${element.id}` : element.tagName.toLowerCase());
  const found = [];
  for (const element of document.querySelectorAll("body *")) {
    if (AGENT_SCROLLS.has(element.tagName)) continue;
    // A pixel of slack. Both figures are integers rounded off a fractional
    // layout, so a box holding its content exactly can report one more than it
    // draws - which is a rounding artefact and not a tail a reader loses.
    const past = element.scrollWidth - element.clientWidth;
    if (past <= 1) continue;
    const parent = element.parentElement;
    const clipper = CLIPS.has(getComputedStyle(element).overflowX)
      ? element
      : parent && CLIPS.has(getComputedStyle(parent).overflowX)
        ? parent
        : null;
    if (!clipper) continue;
    found.push({ element, clipper, past });
  }
  // **One line per defect, from the side a fix is written on.** A clipping
  // container reports its own content as too wide, and so does the child that
  // is actually too wide to break, so one unwrapped row reads as two faults -
  // `#entries` at 256px and the `li` inside it at the same 256px. The child is
  // the element a wrapping rule goes on, so the container's reading is dropped
  // wherever it holds one. A container with no reported descendant still
  // reports: a long unbreakable text node has no element of its own to name.
  return found
    .filter(
      (entry) =>
        !(
          entry.clipper === entry.element &&
          found.some((other) => other !== entry && entry.element.contains(other.element))
        )
    )
    .map((entry) => ({
      name: name(entry.element),
      clipper: name(entry.clipper),
      itself: entry.clipper === entry.element,
      scroll: entry.element.scrollWidth,
      client: entry.element.clientWidth,
      past: entry.past,
      // What a reader would be reading when the tail went, trimmed to a length
      // a failure message can carry, so the diagnostic names the content and
      // not only the element.
      text: (entry.element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 64),
    }));
};

/**
 * Keeps the worst reading per element at each box, so one defect reports once.
 *
 * A clipped list reports one row per item and a filling pass reports the same
 * row again after every press. Both are one fault in one declaration, so the
 * key is the element and the clipper rather than the reading, and the widest
 * overrun is the one a fix is measured against.
 *
 * The box is part of the key and not folded into it: a row that fits the wide
 * frame and is cut by the narrow one is the ordinary shape of this defect, and
 * the two readings say different things about the same declaration.
 */
function cutSideways(worst, at, who, read) {
  for (const entry of read) {
    const key = `${at}: ${entry.name} in ${entry.clipper}`;
    const had = worst.get(key);
    if (!had || entry.past > had.past) worst.set(key, { ...entry, at, who });
  }
}

// WCAG 2.1 relative luminance and contrast ratio, from the definitions rather
// than from a table, as `tools/test-contrast.mjs` measures a declared colour and
// `tools/test-theme-rendering-browser.mjs` a rendered one. Here it measures the
// band against the ground it is drawn on, which is the one figure in the recipe
// below that a palette can move.
function channel(eightBit) {
  const c = eightBit / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]) {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a, b) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

/** The colour forms a computed value is ever written in, with the alpha last. */
const PAINT = /\brgba?\(([^)]*)\)/g;

/** `"rgb(2, 4, 51)"` as the three channels the engine resolved it to. */
const rgb = (css) => (css.match(/[0-9.]+/g) ?? []).slice(0, 3).map(Number);

/**
 * The colours a computed gradient actually paints with, as `[r, g, b]` triples.
 *
 * Every stop whose alpha is zero is dropped, because `transparent` is the half
 * of each of these gradients that does the fading and is not a colour the layer
 * can be said to be drawn in. What is left is what a reader sees of that layer.
 */
function paints(image) {
  return [...image.matchAll(PAINT)]
    .map((match) => match[1].split(/[,/\s]+/).filter(Boolean).map(Number))
    .filter((parts) => parts.length < 4 || parts[3] > 0)
    .map((parts) => parts.slice(0, 3));
}

/** The height a layer is drawn at, or null where it is not a length in pixels. */
function bandHeight(size) {
  const height = size.trim().split(/\s+/)[1] ?? "auto";
  return /^-?[0-9.]+px$/.test(height) ? parseFloat(height) : null;
}

/** Two resolved colours being the same colour, channel for channel. */
const sameColor = (one, two) => one.length === two.length && one.every((c, at) => c === two[at]);

/** A triple back in the form the computed style gave it, so a failure compares. */
const asRgb = (channels) => `rgb(${channels.join(", ")})`;

// **A press that writes into a bounded list shows the row it wrote.** The cap on
// a bounded list keeps the document inside the frame and costs the reader the
// row the press just added: no demo moved the list after writing to it, and the
// two history demos rebuild it from nothing, which returns `scrollTop` to 0. So
// once the rows pass the cap a press appends a row the reader cannot see and the
// box does not move - measured on 2026.12.27 at 0px of the row's own height from
// the fifth press in two of the three demos, with the row that went off screen
// carrying `aria-current="page"` in both history demos: the current entry, which
// is the subject of both sheets.
//
// The walks press until the document stops growing and never read whether the
// row the press wrote is inside the scrollport, which is the hole this fills.
// What is read is the row the press touched - the one the list marks where it
// marks one, and the last otherwise - and whether its box is inside the list's
// own scrollport when the press returns.
//
// **Lists, and not panels.** A panel's lines are inline, and what a panel owes a
// reader is already the eleventh claim's: a cue that says there is more behind
// the scroll. A list's rows are boxes of their own, and a row a press wrote is
// the answer rather than a record of it, so it is owed the stronger thing.

/** The row the press touched in every bounded list, and how much of it is in view. */
const READ_SEATED = () => {
  const seated = [];
  for (const box of document.querySelectorAll("body *")) {
    const style = getComputedStyle(box);
    if (!/\b(auto|scroll)\b/.test(style.overflowY)) continue;
    const rows = [...box.children].filter((row) => {
      const own = getComputedStyle(row);
      return own.display !== "inline" && own.display !== "none" && row.offsetHeight > 0;
    });
    if (rows.length === 0) continue;
    const marked = rows.find((one) => one.getAttribute("aria-current") === "page") ?? null;
    const row = marked ?? rows.at(-1);
    const view = box.getBoundingClientRect();
    const seat = row.getBoundingClientRect();
    const head = view.top + box.clientTop;
    const foot = head + box.clientHeight;
    seated.push({
      name: box.id ? `#${box.id}` : box.tagName.toLowerCase(),
      marked: Boolean(marked),
      rows: rows.length,
      shown: Math.max(0, Math.min(seat.bottom, foot) - Math.max(seat.top, head)),
      height: seat.height,
      room: box.clientHeight,
      text: row.textContent.trim().slice(0, 40),
      // Read for every bounded box rather than only the overflowing ones, so the
      // reading taken before a press can be compared with the one taken after
      // it: a box that first overflowed on this press has no row count to grow
      // from otherwise, and would be read as having grown one.
      overflows: box.scrollHeight > box.clientHeight + 1,
    });
  }
  return seated;
};

/**
 * Every bounded list that holds the row a press touched out of its own view.
 *
 * **Which row, and whether the press is one this is about.** A press that grew
 * the list wrote its last row, and a list that marks one is about that row
 * wherever it sits - the two history demos redraw from an array and mark the
 * current entry, which is the subject of both sheets. A press that changed a row
 * already in the list without adding one is neither: `#markup` in **Creating and
 * Inserting** edits the first row and the demo brings *that* row back, which
 * pushes the last one out of view and is the right answer. So the row count
 * before the press is part of the reading.
 *
 * A row taller than the box it is in cannot be shown whole, so what is owed is
 * the lesser of the two - and half a pixel of slack, because a row's height is
 * fractional and the box's is not.
 */
function unseatedRows(seated, before, at, who) {
  const had = new Map(before.map((seat) => [seat.name, seat.rows]));
  return seated
    .filter((seat) => seat.overflows)
    .filter((seat) => seat.marked || seat.rows > (had.get(seat.name) ?? seat.rows))
    .filter((seat) => seat.shown + HALF_PIXEL < Math.min(seat.height, seat.room))
    .map(
      (seat) =>
        `${at}: ${who} left ${seat.name}'s ${seat.marked ? "marked" : "last"} row ` +
        `${seat.shown.toFixed(2)}px of its own ${seat.height.toFixed(2)}px inside a ` +
        `${seat.room}px scrollport, over ${seat.rows} row(s) - reading "${seat.text}". A press ` +
        `that writes into a bounded list shows the row it wrote`
    );
}

// **The backdrop a line of text is actually drawn on, and why the declared one
// was not enough.** `READ_PAIRINGS` walks `backgroundColor` up the ancestors,
// which for a bounded box is its final `var(--ground)` layer - and the gradient
// layers a scroll cue is made of live in `background-image`, where that walk
// never looks. So the claim added on 2026.12.27 passed over the band entirely,
// and three bounded lists drew a row's own text on `--edge` at 1.96:1 under it
// with every case in this file green.
//
// What is read here is the painted backdrop: the box's text is made transparent,
// the scrollport is screenshotted, each device-pixel row of it is averaged, and
// every line box is scored against the colour behind its own glyphs. A gradient
// layer is then measured like any other fill, which is what the found issue
// asked for.
//
// **The glyph band rather than the whole line box.** A line box is leading as
// well as glyphs, and at the ends of a scroll a line is routinely cut by the
// scrollport: scoring the whole box would fail a sliver of half-leading that
// carries no ink. The middle 55% is where the glyphs are, which is what the
// reading that found these defects used.

/** Every line box a box draws, with the ink it is set in and where it sits. */
const READ_LINE_BOXES = (selector) => {
  const box = document.querySelector(selector);
  if (!box) return null;
  const style = getComputedStyle(box);
  const top = box.getBoundingClientRect().top + box.clientTop;
  const foot = top + box.clientHeight;
  const lines = [];
  const walk = (node) => {
    for (const child of node.childNodes) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
        continue;
      }
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) continue;
      const ink = getComputedStyle(node).color;
      const range = document.createRange();
      range.selectNodeContents(child);
      for (const rect of range.getClientRects()) {
        if (rect.height === 0 || rect.bottom <= top || rect.top >= foot) continue;
        lines.push({
          ink,
          top: rect.top - top,
          bottom: rect.bottom - top,
          height: rect.height,
          text: child.textContent.trim().slice(0, 40),
        });
      }
    }
  };
  walk(box);
  return {
    lines,
    left: box.getBoundingClientRect().left + box.clientLeft,
    top,
    width: box.clientWidth,
    height: box.clientHeight,
    declared: style.backgroundColor,
  };
};

/** One averaged colour per device-pixel row of a clip, read off a screenshot. */
const SAMPLE_ROWS = async (dataUrl) => {
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  // The middle of the box across, so a row's own left inset and whatever the
  // engine draws for a scrollbar are out of the average.
  const from = Math.floor(canvas.width * 0.15);
  const till = Math.max(from + 1, Math.ceil(canvas.width * 0.85));
  const data = ctx.getImageData(from, 0, till - from, canvas.height).data;
  const wide = till - from;
  const rows = [];
  for (let y = 0; y < canvas.height; y += 1) {
    let r = 0;
    let g = 0;
    let b = 0;
    for (let x = 0; x < wide; x += 1) {
      const at = (y * wide + x) * 4;
      r += data[at];
      g += data[at + 1];
      b += data[at + 2];
    }
    rows.push([r / wide, g / wide, b / wide]);
  }
  return rows;
};

/**
 * The worst pairing of a box's own ink on the backdrop actually painted behind
 * it, or null where the box draws no line this reading can measure.
 *
 * The text is made transparent by a stylesheet this adds and removes, rather
 * than by writing inline colours onto the elements: a box's lines are built by
 * the demo and a rule covers whatever they turn out to be, markers included.
 */
async function inkOverBackdrop(page, frame, selector) {
  const view = await frame.evaluate(READ_LINE_BOXES, selector);
  if (!view || view.lines.length === 0 || view.width < 2 || view.height < 2) return null;
  const element = await page.$("iframe");
  if (!element) return null;
  const frameBox = await element.boundingBox();
  if (!frameBox) return null;
  await frame.evaluate((sel) => {
    const sheet = document.createElement("style");
    sheet.id = "__backdrop";
    sheet.textContent = `${sel}, ${sel} * { color: transparent !important; }`;
    document.head.append(sheet);
  }, selector);
  let rows;
  try {
    const offset = await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
    const buffer = await page.screenshot({
      clip: {
        x: frameBox.x + offset.x + view.left,
        y: frameBox.y + offset.y + view.top,
        width: view.width,
        height: view.height,
      },
    });
    rows = await page.evaluate(SAMPLE_ROWS, `data:image/png;base64,${buffer.toString("base64")}`);
  } finally {
    await frame.evaluate(() => document.querySelector("#__backdrop")?.remove());
  }
  const scale = rows.length / view.height;
  let worst = null;
  for (const line of view.lines) {
    const ink = rgb(line.ink);
    const from = Math.max(0, Math.round((line.top + line.height * 0.22) * scale));
    const till = Math.min(rows.length - 1, Math.round((line.bottom - line.height * 0.23) * scale));
    for (let y = from; y <= till; y += 1) {
      const ratio = contrastRatio(ink, rows[y]);
      if (worst && ratio >= worst.ratio) continue;
      worst = {
        ratio,
        ink: line.ink,
        painted: asRgb(rows[y].map((channel) => Math.round(channel))),
        text: line.text,
      };
    }
  }
  return worst ? { ...worst, declared: view.declared, lines: view.lines.length } : null;
}

/** Which edge of the box a layer is pinned to, or null where it is pinned to neither. */
function bandEdge(position) {
  const vertical = position.trim().split(/\s+/).at(-1);
  if (/^0(px|%)?$/.test(vertical) || vertical === "top") return "top";
  if (/^100%$/.test(vertical) || vertical === "bottom") return "bottom";
  return null;
}

/**
 * What is missing from the scroll cue, as a list a failure can be read from.
 *
 * Empty means the box draws the cue. Every entry is one half of the recipe
 * **What a press leaves behind the scroll** describes, stated as what was read
 * rather than as which assertion failed - the reader of this message is looking
 * at a stylesheet, not at this file.
 *
 * **Six halves since 2026.12.28, and the first of them is the new one.** The
 * recipe used to be about the mechanism: two covers in the ground that scrolled
 * with the content, two bands pinned behind them, and the order that made a band
 * appear only at an edge with something past it. That mechanism draws the band
 * inside the scrollport, which is where the content is - so a row's own text was
 * read on `--edge`, at 1.96:1 under a near-paper ink, and no colour fixes it: a
 * band a reader's ink survives on a dark ground is a band that misses the 3:1
 * floor the last half of this holds it to, measured across all fourteen set
 * palettes. So the band moved into the box's gutter, where no line of text is
 * ever drawn over it, and the condition moved to the document, which is the one
 * place that can still answer it. What is held now is the behaviour rather than
 * the mechanism: a band in the gutter, in the edge's colour, taller than the
 * edge, at exactly the edges the box's own scroll position owes one.
 */
function cueFaults(cue) {
  if (!cue) return ["the demo has no #log panel to draw one in"];
  const ground = rgb(cue.ground);
  const border = rgb(cue.border);
  const bands = cue.layers.filter((layer) => layer.attachment !== "local");
  const faults = [];
  if (bands.length === 0) {
    faults.push(
      `no layer is pinned to ${cue.at} - background-attachment is "${cue.attachment}", ` +
        `and a layer that scrolls with the content is clipped to the scrollport, so it can ` +
        `never be drawn in the gutter`
    );
  }
  // The gutter, which is what keeps the band off the content. `overflow` clips
  // content to the padding box, so a transparent border is the one part of the
  // box no line of text can be drawn over - and a band taller than it is a band
  // whose end reaches back into the scrollport.
  for (const [at, band] of bands.entries()) {
    const height = bandHeight(band.size);
    const edge = bandEdge(band.position);
    const room = edge === "bottom" ? cue.gutterBottom : cue.gutterTop;
    if (band.origin !== "border-box") {
      faults.push(
        `the pinned layer ${at + 1} on ${cue.at} is positioned from its ${band.origin} ` +
          `rather than its border-box, so it is drawn inside the scrollport where a line of ` +
          `text is read on it`
      );
    } else if (height !== null && height > room) {
      faults.push(
        `the pinned layer ${at + 1} on ${cue.at} is drawn ${height}px high into a ${room}px ` +
          `gutter, so ${height - room}px of it reaches back inside the scrollport where a ` +
          `line of text is read on it`
      );
    }
  }
  if (bands.length > 0 && !cue.gutterClear) {
    faults.push(
      `the gutter on ${cue.at} is not transparent, so what it draws is a second edge rather ` +
        `than room for the shadow the edge casts`
    );
  }
  // The bands paint in the colour the box's edge is drawn in, at more than that
  // edge's own width. Either one wrong and the cue is the 1px edge a reader
  // already sees at both edges, or a band in a colour nothing on the box uses.
  for (const [at, band] of bands.entries()) {
    const drawn = paints(band.image);
    if (drawn.length === 0 || !drawn.every((colour) => sameColor(colour, border))) {
      faults.push(
        `the pinned layer ${at + 1} on ${cue.at} is drawn in ` +
          `${drawn.length ? drawn.map(asRgb).join(" and ") : "nothing this can read"} rather ` +
          `than in the box's own ${cue.border}, so what it draws is not read as its edge`
      );
    }
    const height = bandHeight(band.size);
    if (height === null) {
      faults.push(
        `the pinned layer ${at + 1} on ${cue.at} is sized "${band.size}", which is not a ` +
          `height in pixels, so it is not drawn as a band against the ${cue.borderWidth}px ` +
          `${cue.edgeIs}`
      );
    } else if (height > 0 && height <= cue.borderWidth) {
      faults.push(
        `the pinned layer ${at + 1} on ${cue.at} is drawn ${height}px high against a ` +
          `${cue.borderWidth}px ${cue.edgeIs}, so it reads as the edge it sits over`
      );
    }
  }
  // The condition, read as what the box paints against what the box owes. This
  // is the half the mechanism used to carry, and the only half of the recipe a
  // reader can see the point of: a band at an edge with nothing past it is a
  // decoration, and no band at an edge with something past it is the defect the
  // whole cue exists for.
  if (bands.length > 0) {
    for (const edge of ["top", "bottom"]) {
      const drawn = bands
        .filter((band) => bandEdge(band.position) === edge)
        .some((band) => (bandHeight(band.size) ?? 0) > 0);
      if (drawn === cue.owes[edge]) continue;
      faults.push(
        drawn
          ? `${cue.at} draws a band at its ${edge} with nothing past that edge - scrolled ` +
            `${cue.scrolled}px of ${cue.past}px, carrying data-more "${cue.more}"`
          : `${cue.at} draws no band at its ${edge} with content past it - scrolled ` +
            `${cue.scrolled}px of ${cue.past}px, carrying data-more "${cue.more}"`
      );
    }
  }
  const ratio = contrastRatio(border, ground);
  if (bands.length > 0 && ratio < CONTRAST.boundary) {
    faults.push(
      `the band's ${cue.border} reaches ${ratio.toFixed(2)}:1 on ${cue.at}'s ${cue.ground}, ` +
        `under the ${CONTRAST.boundary}:1 floor this repository holds a mark a reader has to ` +
        `see the edge of to`
    );
  }
  return faults;
}

/**
 * Presses one control and leaves the panel holding whatever it already held.
 *
 * {@link press} empties the panel first, which is what makes a line in it that
 * press's line - and is also why nothing walking through it can reach a panel
 * holding more than one press's lines. This is the other reading: it adds a
 * press to the state the demo is already in, and settles on the panel and the
 * document going still rather than on a line having been written, because a
 * control that appends nothing is an answer here and not a timeout.
 */
async function pressAgain(frame, handle) {
  await handle.click();
  const deadline = Date.now() + FILL_MS;
  let seen = await frame.evaluate(READ_FILL);
  let last = null;
  let stillSince = Date.now();
  while (Date.now() < deadline) {
    if (seen.dialog) break;
    const print = `${seen.lines}/${seen.logScroll}/${seen.scroll}`;
    if (print !== last) {
      last = print;
      stillSince = Date.now();
    } else if (Date.now() - stillSince >= FILL_STILL_MS) {
      break;
    }
    await frame.waitForTimeout(50);
    seen = await frame.evaluate(READ_FILL);
  }
  return seen;
}

/** The frame again, after the harness page has been loaded a second time. */
async function reframe(page) {
  await page.reload({ waitUntil: "load" });
  const element = await page.waitForSelector("iframe", { state: "attached" });
  const frame = await element.contentFrame();
  await frame.waitForSelector("#log", { state: "attached" });
  return frame;
}

// **The gesture pass: the two observers a button cannot drive.** Every claim
// above reads a press, and a press is not the whole of what a demo answers.
// **Element Observers** teaches three observers and two of them answer a
// gesture: an `IntersectionObserver` rooted at a scrolling strip, which reports
// once half its target is inside it, and a `ResizeObserver` reading
// `entry.contentRect` as the reader drags the element's own grabber. Nothing in
// `tools/` drove either until 2026.12.04 - `scroller`, `ResizeObserver`,
// `IntersectionObserver`, `resize` and `mouse.` matched nothing in the folder at
// all - so a change to the threshold, the `contentRect` read, the `resize` rule
// or the class the crossing toggles left every case in this file green with two
// thirds of what that sheet teaches broken. It is the fault this file's own
// header was written about, one step further in: there the demos were never
// opened, and here they were opened and the half of them a mouse reaches was
// never touched.
//
// **One thing it does not pin, and cannot.** Dropping
// `root: document.querySelector("#scroller")` from that observer, so it reads
// against the viewport, was measured on 2026.12.04 as changing nothing at all:
// the crossing fires at the same scroll position, at the same ratio, and this
// file reports identical figures. An IntersectionObserver clips its target
// against every scrolling ancestor whether or not one is named as the root, and
// the strip is such an ancestor, so for that layout the option is redundant with
// the clipping it describes. It is still what the sheet teaches and it would
// matter the moment the strip stopped clipping or the frame grew shorter than it;
// what it is not is a thing a test observes from outside. Instrumenting the
// constructor would reach it, and would be the first thing in this file written
// about a demo's source rather than its behaviour, which is the trade the nine
// claims above were all written to avoid.
//
// **The targets are found by computed style and not by id**, so the next demo
// that offers a gesture is covered by being written rather than by editing this
// file: a scroll container is an element whose `overflow-y` computes to `auto`
// or `scroll` and whose content is taller than its box, and a resizable element
// is one whose `resize` computes to anything but `none` under an `overflow` that
// lets it take effect. The log panel is excluded by name - it scrolls once it is
// full, and it is the thing read rather than a thing driven. Fourteen of the
// fifteen committed demos offer neither and are skipped, which is the right
// answer for them; the guard at the foot of this file is what keeps that silence
// from reaching the fifteenth.
//
// **Two traps, both paid for on 2026.12.01 before being written down.** Both
// were the test's fault rather than the page's, and both read as the page
// reporting nothing:
//
// - **Step the scroll, do not jump it.** An IntersectionObserver fires on a
//   crossing and not on a position, so a `scrollTop` written straight to the
//   target can carry the whole element past the root between two frames and
//   report nothing at all. The container is stepped {@link SCROLL_STEP}px at a
//   time and read after each step. Computing that target from `offsetTop` is the
//   same trap in a different hat - `#panel`'s `offsetParent` in **Element
//   Observers** is `body` and not `#scroller`, so the figure it gives is not a
//   `scrollTop` for the strip. Nothing here computes one.
// - **Drive the mouse from the page, in the page's own coordinates.** A
//   sandboxed frame answers `null` for `window.frameElement`, so an offset read
//   from inside the frame is measured against the wrong origin and the drag
//   lands somewhere else entirely. The frame's `boundingBox()` is taken on the
//   page and added to the element's rectangle, and Chromium draws the grabber in
//   the corner the `resize` axis allows, so it is taken {@link GRAB_INSET}px
//   inside it.

/** How far a scroll container is stepped at a time, and the most steps taken. */
const SCROLL_STEP = 8;
const SCROLL_STEPS = 60;

/** How long one step of a gesture is given to be answered. */
const GESTURE_MS = 90;

/**
 * How far a resizable element is dragged in toward itself, and in how many
 * moves.
 *
 * A share of the element rather than a figure, because the same element is 370px
 * across in the wide box and 146px in the narrow one, and a drag written for the
 * first is most of the way to the second's floor. Five moves is what makes the
 * figures the observer reports a sequence rather than a single reading, which is
 * what {@link dragged} holds to falling.
 */
const DRAG_SHARE = 0.33;
const DRAG_FLOOR = 40;
const DRAG_MOVES = [0.15, 0.35, 0.6, 0.8, 1];

/** How far inside the corner the resize grabber is taken. */
const GRAB_INSET = 3;

/**
 * The readers the gesture pass works through, installed in the frame.
 *
 * One installer rather than five page functions, because every one of them needs
 * the same answer to "which element is this one": a selector that still names it
 * in the next `evaluate` into the same document. An id where the demo gave one
 * and a child chain where it did not, so a demo that leaves its elements unnamed
 * is still reachable.
 *
 * Installed on {@link WATCH_OWN_LINES}'s pattern and for the same reason - a
 * page function cannot call a helper this file declares, and the alternative is
 * the same path walker written out five times.
 */
const INSTALL_GESTURES = () => {
  const path = (element) => {
    if (element.id) return `#${CSS.escape(element.id)}`;
    const steps = [];
    for (let at = element; at && at !== document.body; at = at.parentElement) {
      const parent = at.parentElement;
      if (!parent) break;
      steps.unshift(`${at.tagName.toLowerCase()}:nth-child(${[...parent.children].indexOf(at) + 1})`);
      if (parent.id) return [`#${CSS.escape(parent.id)}`, ...steps].join(" > ");
    }
    return ["body", ...steps].join(" > ");
  };
  const log = () => document.querySelector("#log");
  const mine = (element) => {
    const panel = log();
    return Boolean(panel) && (element === panel || panel.contains(element));
  };
  const box = (element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    const edges = (...names) =>
      names.reduce((sum, name) => sum + (parseFloat(style[name]) || 0), 0);
    return {
      at: path(element),
      width: rect.width,
      height: rect.height,
      right: rect.right,
      bottom: rect.bottom,
      // What `entry.contentRect` reports, derived from the document rather than
      // from an observer, so a line naming a figure is read against the box the
      // demo says it is reading and not against whichever box agrees with it.
      content: {
        width: rect.width - edges("paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth"),
        height: rect.height - edges("paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth"),
      },
    };
  };
  window.__gestures = {
    /** Every element on the page a reader can scroll or resize. */
    find() {
      const scrolls = [];
      const resizes = [];
      for (const element of document.querySelectorAll("body *")) {
        if (mine(element)) continue;
        const style = getComputedStyle(element);
        if (
          (style.overflowY === "auto" || style.overflowY === "scroll") &&
          element.scrollHeight > element.clientHeight
        ) {
          scrolls.push({
            ...box(element),
            scrollHeight: element.scrollHeight,
            clientHeight: element.clientHeight,
          });
        }
        // `resize` takes effect only where the computed `overflow` is not
        // `visible`, so an element declaring one without the other is a
        // declaration the engine ignores and not a grabber a reader can reach.
        const scrollable = !(style.overflowX === "visible" && style.overflowY === "visible");
        if (style.resize && style.resize !== "none" && scrollable) {
          resizes.push({ ...box(element), resize: style.resize });
        }
      }
      return { scrolls, resizes };
    },
    /**
     * How every element outside the log panel is drawn, keyed by selector.
     *
     * The panel is left out because its lines are what a gesture writes, so its
     * own subtree changes on every reading and would answer for the document.
     * What is left is the drawing a crossing toggles - the class, the opacity,
     * the colours - which is the half of an observer's answer a line cannot
     * report.
     */
    drawn() {
      const print = {};
      for (const element of document.querySelectorAll("body *")) {
        if (mine(element)) continue;
        const style = getComputedStyle(element);
        print[path(element)] = [
          element.className,
          style.opacity,
          style.visibility,
          style.borderTopColor,
          style.backgroundColor,
          style.color,
        ].join(" | ");
      }
      return print;
    },
    measure(at) {
      const element = document.querySelector(at);
      return element ? box(element) : null;
    },
    lines() {
      const panel = log();
      return panel ? [...panel.querySelectorAll("span")].map((span) => span.textContent) : [];
    },
    clear() {
      const panel = log();
      if (panel) panel.textContent = "";
    },
    /** One step down a container, and whether it actually moved. */
    step(at, by) {
      const element = document.querySelector(at);
      const was = element.scrollTop;
      element.scrollTop = was + by;
      return { scrollTop: element.scrollTop, moved: element.scrollTop !== was };
    },
    rest(at) {
      document.querySelector(at).scrollTop = 0;
    },
  };
};

/**
 * Waits for how the frame is drawn to stop changing.
 *
 * A crossing is answered twice over, and the two answers arrive at different
 * times: the line, written in the observer's own callback, and the drawing,
 * which is a transition the demo declares and this file knows nothing about -
 * 400ms in **Element Observers** and whatever the next one says. So the drawing
 * is waited for rather than timed, which is the reading {@link press} makes of
 * the panel and for the same reason.
 */
async function stillDrawn(frame) {
  const deadline = Date.now() + ANSWER_MS;
  let print = await frame.evaluate(() => window.__gestures.drawn());
  let last = null;
  let stillSince = Date.now();
  while (Date.now() < deadline) {
    const seen = JSON.stringify(print);
    if (seen !== last) {
      last = seen;
      stillSince = Date.now();
    } else if (Date.now() - stillSince >= SETTLE_MS) {
      break;
    }
    await frame.waitForTimeout(80);
    print = await frame.evaluate(() => window.__gestures.drawn());
  }
  return print;
}

/** The one claim both gestures share with every press above. */
function overflowed(what, fits, at, contradictions) {
  if (fits.scroll <= fits.client) return;
  contradictions.push(
    `${at}: ${what} leaves the document ${fits.scroll}px tall in a ${fits.client}px frame, ` +
      `${fits.scroll - fits.client}px over, with ${fits.tallest.name} reaching ` +
      `${fits.tallest.bottom}px - the box is the page's and the room has to come out of the demo`
  );
}

/**
 * Steps a scroll container until its crossing is answered, and reads both halves
 * of the answer.
 *
 * The strip is brought to rest and the panel emptied twice before anything is
 * driven: an IntersectionObserver reports its opening state unprompted, so
 * `threshold: 0.5` with a quarter of the target already in view writes a line
 * saying so on load. That line is the frame's and not the gesture's.
 */
async function stepped(frame, target, at, contradictions) {
  await frame.evaluate((sel) => {
    window.__gestures.rest(sel);
    window.__gestures.clear();
  }, target.at);
  await frame.waitForTimeout(SETTLE_MS);
  await frame.evaluate(() => window.__gestures.clear());
  const before = await stillDrawn(frame);

  let steps = 0;
  let moving = true;
  let lines = [];
  while (steps < SCROLL_STEPS && moving) {
    const step = await frame.evaluate(
      (arg) => window.__gestures.step(arg.at, arg.by),
      { at: target.at, by: SCROLL_STEP }
    );
    steps += 1;
    moving = step.moved;
    await frame.waitForTimeout(GESTURE_MS);
    lines = await frame.evaluate(() => window.__gestures.lines());
    if (lines.length > 0) break;
  }
  const after = await stillDrawn(frame);
  lines = await frame.evaluate(() => window.__gestures.lines());
  const redrawn = Object.keys(after).filter((key) => key in before && before[key] !== after[key]);

  if (lines.length === 0) {
    contradictions.push(
      `${at}: stepping ${target.at} ${steps} time(s) by ${SCROLL_STEP}px, through ` +
        `${target.scrollHeight - target.clientHeight}px of scroll, wrote no line - a strip a ` +
        `reader scrolls is what drives an observer rooted at it, and no press in this file ` +
        `reaches one`
    );
  } else if (redrawn.length === 0) {
    contradictions.push(
      `${at}: stepping ${target.at} wrote ${JSON.stringify(lines)} and left every element in ` +
        `the frame drawn exactly as it was - the line reports a crossing the document does not ` +
        `show`
    );
  }
  return { fits: await frame.evaluate(READ_FILL), steps, lines, redrawn };
}

/**
 * Drags a resizable element's own grabber in along the axis its `resize` allows,
 * and holds the figures it reports to the box they are read off.
 *
 * The figure is checked against the element's **content** box, which is what
 * `entry.contentRect` carries and what the sheet teaches a ResizeObserver for.
 * The border box is named in the failure beside it, because the two differ by
 * the padding and the border - 26px on **Element Observers**' own box - and a
 * figure matching the wrong one is the whole of the diagnosis. The inline width
 * the engine writes while a grabber is dragged is the content width too, under
 * the default `box-sizing`, which is why the narration walk's own reading of
 * `[style]` widths is not reused here: it measures a border box against an
 * inline figure, and on a content-box element the two honestly disagree.
 */
async function dragged(page, frame, origin, target, at, contradictions) {
  await frame.evaluate(() => window.__gestures.clear());
  // `vertical` and `block` are the two values that offer only the bottom edge;
  // `both`, `horizontal` and `inline` all offer the side, which is the axis a
  // width is read on.
  const sideways = target.resize !== "vertical" && target.resize !== "block";
  const axis = sideways ? "width" : "height";
  const before = await frame.evaluate((sel) => window.__gestures.measure(sel), target.at);
  const grab = { x: origin.x + before.right - GRAB_INSET, y: origin.y + before.bottom - GRAB_INSET };
  const total = Math.max(DRAG_FLOOR, Math.round((sideways ? before.width : before.height) * DRAG_SHARE));

  await page.mouse.move(grab.x, grab.y);
  await page.mouse.down();
  for (const part of DRAG_MOVES) {
    const by = Math.round(total * part);
    await page.mouse.move(sideways ? grab.x - by : grab.x, sideways ? grab.y : grab.y - by);
    await frame.waitForTimeout(GESTURE_MS);
  }
  await page.mouse.up();
  await frame.waitForTimeout(SETTLE_MS);

  const after = await frame.evaluate((sel) => window.__gestures.measure(sel), target.at);
  const lines = await frame.evaluate(() => window.__gestures.lines());
  const named = lines
    .map((text) => ({ text, found: text.match(/(-?[0-9]+(?:\.[0-9]+)?)px/) }))
    .filter((line) => line.found)
    .map((line) => ({ text: line.text, figure: Number(line.found[1]) }));
  const was = before.content[axis];
  const is = after.content[axis];

  if (named.length === 0) {
    contradictions.push(
      `${at}: dragging ${target.at}'s grabber ${total}px in wrote no line naming a figure, ` +
        `with its content ${axis} going from ${was.toFixed(2)}px to ${is.toFixed(2)}px - a ` +
        `\`resize: ${target.resize}\` element is driven by the reader's own drag and by no ` +
        `press in this file`
    );
  }
  if (is >= was) {
    contradictions.push(
      `${at}: dragging ${target.at}'s grabber ${total}px in toward itself left its content ` +
        `${axis} at ${is.toFixed(2)}px against ${was.toFixed(2)}px before - the drag reached ` +
        `the element and did not resize it`
    );
  }
  if (named.length > 1 && !named.every((line, index) => index === 0 || line.figure <= named[index - 1].figure)) {
    contradictions.push(
      `${at}: dragging ${target.at} in reports ` +
        `${JSON.stringify(named.map((line) => line.figure))} - the figures a shrinking element ` +
        `reports fall with it`
    );
  }
  if (named.length > 0 && !named.some((line) => Math.abs(line.figure - is) <= HALF_PIXEL)) {
    contradictions.push(
      `${at}: dragging ${target.at} ends reporting ` +
        `${JSON.stringify(named[named.length - 1].text)}, and the element's content ${axis} ` +
        `measures ${is.toFixed(2)}px with its border box at ${after[axis].toFixed(2)}px - the ` +
        `figure a line names is a figure something measures`
    );
  }
  return { fits: await frame.evaluate(READ_FILL), before, after, named };
}

/**
 * What the gesture pass found, per demo and per box, for the guard at the foot of
 * this file. Filled by the walk below, which runs before it.
 */
const gestureTally = [];

/**
 * What the cue reading found, per demo and per box, for the two cases at the foot
 * of this file. Filled by the same walk, which reads it once per box.
 *
 * A demo whose presses all fit the panel is recorded with whatever its stylesheet
 * happens to say, because the claim is only made of a demo that clipped - so what
 * is kept is the reading and whether that demo reached the condition, and the
 * cases at the foot decide which of the two questions each row answers.
 */
const cueTally = [];

for (const demo of demos) {
  test(`${demo.title} says only what the document bears out`, { skip }, async (t) => {
    const contradictions = [];
    const readings = [];
    // The twelfth claim's own tally, kept apart from the contradictions above
    // because it is a different claim with a different diagnosis: those are a
    // line the document does not bear out, this is a box cutting content off.
    // See **A row the list cuts** at the foot of this file.
    const cut = new Map();
    for (const [name, box] of Object.entries(FRAME_BOXES)) {
      const { page, frame } = await openFramed(
        demo.payload,
        { width: box.width + 48, height: box.height + 48 },
        name
      );
      await frame.evaluate(WATCH_OWN_LINES);
      // Read here, on a frame nothing has been pressed on, because what counts
      // as a gesture target depends on the state the demo is in: `#list` in
      // **Element Observers** is bounded with `overflow: auto`, so once the
      // filling pass has pressed `#add` eight times it answers to the scroll
      // container rule itself - a container nothing is rooted at, which the
      // pass would then step and report as silent. A demo at rest is the state
      // a reader opens it in and the only one this reading is true of.
      await frame.evaluate(INSTALL_GESTURES);
      const gestures = await frame.evaluate(() => window.__gestures.find());
      const controls = await frame.$$("button:not(dialog button)");
      assert.ok(controls.length > 0, `${demo.id} offers no control in the ${name} frame`);
      const at = `${demo.id} in the ${name} frame (${box.width}px)`;
      // The tallest the document reaches at this box, across both passes
      // below, which is the figure the diagnostic reports.
      let reached = 0;
      // The press that left the most of its own answer behind the panel's
      // scroll at this box, across both passes.
      let clipped = null;
      // **The cue, read the first time a box this demo bounds has something
      // past an edge of it, and once.** It used to be read here, at rest, off
      // the stylesheet alone - which was right while the condition was a trick
      // of the background. The band is drawn in the box's gutter since
      // 2026.12.28, where no line of text is read on it, and nothing in a
      // background can uncover a layer there, so the document writes the
      // condition and half the reading is the box's own scroll position. A box
      // at rest owes no band at all, so a reading taken before a press is a
      // reading of nothing.
      //
      // Once rather than per press, for the reason the old reading gave: what
      // is left to the stylesheet does not move, and a box with no cue would
      // otherwise report the same fault once per press that reached it. Three
      // scroll positions, because one is not the condition - a band at the foot
      // and none at the head is the right answer at the top of the scroll and
      // the wrong one at the bottom.
      const banded = await frame.evaluate(READ_BANDED);
      const cueNotes = [];
      const cueSeen = new Set();
      const cueRead = new Set();
      // What the ink-on-backdrop reading found, for the diagnostic: a claim
      // that failed says so on its own, and a claim that passed should still
      // say what it measured.
      const inked = [];
      let cue = null;
      const readCue = async (where) => {
        for (const who of banded) {
          if (cueRead.has(who)) continue;
          const past = await where.evaluate((selector) => {
            const box = document.querySelector(selector);
            return box ? box.scrollHeight - box.clientHeight : 0;
          }, who);
          if (past <= 1) continue;
          cueRead.add(who);
          // **Read under the palette the page sends, and only for this reading.**
          // The rest of this walk runs a demo on its own `:root`, because the
          // tone claims above read a line's colour against the two values that
          // stylesheet declares. The band is the other way round: the pairing
          // the override measured was the set composition's `--edge` under its
          // `--ink`, and on a demo's own values the same band reads 4.57:1 and
          // clears the floor. A claim read on the defaults is a claim read on
          // the values that were never the defect, so the palette goes in here
          // and the inline properties it wrote come off again below.
          await page.evaluate((sent) => {
            document
              .querySelector("iframe")
              .contentWindow.postMessage(
                { channel: "cheatsheet-demo", type: "palette", palette: sent },
                "*"
              );
          }, paletteSent(demo.composition));
          await where.waitForTimeout(SETTLE_MS);
          for (const [name, to] of [
            ["top", 0],
            ["middle", Math.floor(past / 2)],
            ["foot", past],
          ]) {
            await where.evaluate(([selector, value]) => {
              document.querySelector(selector).scrollTop = value;
            }, [who, to]);
            await where.waitForTimeout(SETTLE_MS);
            const read = await where.evaluate(READ_CUE, who);
            if (!read) continue;
            if (who === "#log") cue = read;
            for (const fault of cueFaults(read)) {
              if (cueSeen.has(fault)) continue;
              cueSeen.add(fault);
              cueNotes.push(`${fault}, read at the ${name} of its scroll`);
            }

            // --- Every line the box draws reaches the text floor on the
            // backdrop painted behind it. Read at the same three positions,
            // because the band is only behind a line at the edges and the
            // declared fill is all a computed-style reading can see. See **The
            // backdrop a line of text is actually drawn on** above.
            const over = await inkOverBackdrop(page, where, who);
            if (over) {
              inked.push(
                `${who} at the ${name} of its scroll, under the ${demo.composition} palette: ` +
                  `${over.lines} line box(es), worst ${over.ratio.toFixed(2)}:1`
              );
              if (over.ratio < CONTRAST.text) {
                contradictions.push(
                  `${at}: ${who} draws ${over.ink} on the ${over.painted} its own background ` +
                    `paints behind it, at ${over.ratio.toFixed(2)}:1 against the ` +
                    `${CONTRAST.text}:1 text floor, at the ${name} of its scroll - ` +
                    `"${over.text}". The declared fill is ${over.declared}, which is what a ` +
                    `computed-style reading sees and not what the line is read on`
                );
              }
            }
          }
          // Put back as the demo left it, so nothing below this reads a box
          // this reading scrolled or a line in a colour this reading sent.
          await where.evaluate(([selector, roles]) => {
            document.querySelector(selector).scrollTop = 0;
            for (const role of roles) document.documentElement.style.removeProperty(`--${role}`);
          }, [who, DEMO_PALETTE_ROLES]);
          await where.waitForTimeout(SETTLE_MS);
        }
      };
      const clips = (who, reading) => {
        const over = reading.logScroll - reading.logClient;
        if (over > 0 && (!clipped || over > clipped.over)) clipped = { who, over, ...reading };
      };

      for (const control of controls) {
        const id = (await control.getAttribute("id")) ?? (await control.textContent());
        const rounds = [];
        for (const round of [1, 2]) {
          // Read before the press, so a width this press did not write is not
          // laid at its door. A clamped width an earlier control left behind is
          // still on the element when the next one is pressed, and holding every
          // press to every inline width in the document would report the one
          // defect once per control after it.
          const before = await frame.evaluate(READ_CLAIMS);
          const seatedBefore = await frame.evaluate(READ_SEATED);
          const result = await press(frame, control);
          if (result.dialog) {
            await frame.press("dialog[open]", "Escape");
            await frame
              .waitForFunction(() => !document.querySelector("dialog[open]"))
              .catch(() => {});
            await frame.waitForTimeout(SETTLE_MS);
          }
          const claims = await frame.evaluate(READ_CLAIMS);
          rounds.push(claims.lines.map((line) => line.text));
          const namesClamp = claims.lines.some((line) => CLAMPED.test(line.text));

          // --- Nothing takes a control's own lines away from it. Read first,
          // because a press whose lines were replaced is answering for another
          // control, and every claim below it is then read off the wrong lines.
          const own = claims.own;
          const settled = claims.lines.map((line) => line.text);
          if (own && own.length > 0 && settled.slice(0, own.length).join("\n") !== own.join("\n")) {
            contradictions.push(
              `${at}: ${id} press ${round} wrote ${JSON.stringify(own)} while its click was ` +
                `being dispatched, and the panel settled holding ${JSON.stringify(settled)} - ` +
                `something queued answered over the control that was pressed`
            );
          }

          // --- A press shows what it wrote, or the panel says it does not.
          // Recorded here and asserted once below, after the filling pass has
          // had its turn at the same panel.
          clips(`${id} press ${round}`, claims);

          // --- A press that writes into a bounded list shows the row it wrote.
          // Read per press rather than once at the end: a later control can take
          // the row away again, and what is under test is the state the press
          // itself returned in. See the reading's own header above.
          contradictions.push(
            ...unseatedRows(
              await frame.evaluate(READ_SEATED),
              seatedBefore,
              at,
              `${id} press ${round}`
            )
          );

          // --- Nothing scrolls inside the box the page gives the frame.
          const fits = claims.fits;
          reached = Math.max(reached, fits.content);
          if (fits.scroll > fits.client) {
            contradictions.push(
              `${at}: ${id} press ${round} leaves the document ${fits.scroll}px tall in a ` +
                `${fits.client}px frame, ${fits.scroll - fits.client}px over, with ` +
                `${fits.tallest.name} reaching ${fits.tallest.bottom}px - the box is the page's ` +
                `and the room has to come out of the demo`
            );
          }

          // --- A line that excuses a clamped width is drawn as a refusal.
          // Asserted ahead of the two widths below because it is what makes
          // their excuse honest: `namesClamp` lets a width the layout did not
          // take pass, and a line drawn in the accent reports that width as
          // having taken.
          for (const line of claims.lines) {
            if (!CLAMPED.test(line.text) || line.color === REFUSED) continue;
            contradictions.push(
              `${at}: ${id} press ${round} says ${JSON.stringify(line.text)} in ` +
                `${line.color} - a line naming the clamp is a refusal, so it is drawn ` +
                `in ${REFUSED} and not the accent ${REPORTED}`
            );
          }

          // --- A width a line says landed is a width something measures.
          for (const line of claims.lines) {
            const found = line.text.match(LANDED);
            if (!found) continue;
            const asked = Number(found[1]);
            const agrees = claims.inline.some(
              (entry) => Math.abs(entry.measured - asked) <= HALF_PIXEL
            );
            if (agrees || namesClamp) continue;
            contradictions.push(
              `${at}: ${id} press ${round} says ${JSON.stringify(line.text)}, and nothing in ` +
                `the document measures ${asked}px - ` +
                claims.inline
                  .map(
                    (entry) =>
                      `${entry.name} asked ${entry.asked} and measures ` +
                      `${entry.measured.toFixed(2)}px`
                  )
                  .join("; ")
            );
          }

          // --- A line naming a selector is drawn while the element it is read
          // against matches it. Read off the host, because `:host()` and
          // `:host-context()` are the two selectors in the family that carry a
          // condition about the host rather than about a child of it.
          for (const named of claims.selectors) {
            if (named.holds) continue;
            contradictions.push(
              `${at}: ${id} press ${round} says ${JSON.stringify(named.text)}, and no root's ` +
                `host matches ${named.selector} - a line naming a selector names the rule that ` +
                `drew, and a host that does not match it cannot have been drawn by it`
            );
          }

          // --- A press that reports a computed colour moved one. Where it
          // deliberately moved nothing - a value outranked, or one already in
          // place - the panel says so, which is the only escape this grants.
          const quotes = claims.lines.filter((line) => COMPUTED_COLOUR.test(line.text));
          if (
            quotes.length > 0 &&
            claims.paint === before.paint &&
            !claims.lines.some((line) => UNMOVED.test(line.text))
          ) {
            contradictions.push(
              `${at}: ${id} press ${round} says ` +
                `${JSON.stringify(quotes.map((line) => line.text).join(" / "))}, and nothing in ` +
                `the document - the open roots included - computes a different colour than it ` +
                `did before the press, with no line saying the value was outranked or already ` +
                `in place`
            );
          }

          // --- A width this press wrote that the layout did not take is said so.
          for (const entry of claims.inline) {
            const asked = parseFloat(entry.asked);
            const had = before.inline.find((seen) => seen.name === entry.name);
            if (had && had.asked === entry.asked) continue;
            if (Math.abs(entry.measured - asked) <= HALF_PIXEL) continue;
            if (namesClamp) continue;
            contradictions.push(
              `${at}: ${id} press ${round} wrote ${entry.asked} onto ${entry.name}, which ` +
                `measures ${entry.measured.toFixed(2)}px, and no line says it was clamped`
            );
          }
        }

        // --- A count that crosses one takes its wording with it.
        const [first, second] = rounds;
        for (let line = 0; line < Math.min(first.length, second.length); line += 1) {
          const shift = countAgreement(first[line], second[line]);
          if (!shift) continue;
          contradictions.push(
            `${at}: ${id} reports ${JSON.stringify(first[line])} then ` +
              `${JSON.stringify(second[line])}, so the count went from ${shift.from} to ` +
              `${shift.to} and "${shift.word}" did not follow it`
          );
        }

        // --- Nothing is cut off sideways. Read per control rather than once at
        // the end of the walk, because a later control can take the state away
        // again: `back` and `forward` in **History And Session Entries** move
        // the row the list marks without changing its text, but a control that
        // emptied a list would hide every row before it from a reading taken
        // after it.
        cutSideways(cut, at, `${id} pressed twice`, await frame.evaluate(READ_CLIPPED));

        // --- The cue, if this control is what first gave a bounded box
        // something past one of its edges. See the reading's own header above.
        await readCue(frame);
      }

      // --- The filling pass: every control pressed again, and one that writes
      // a line per press pressed until the panel stops growing.
      //
      // The walk above reads the document after every press and would have
      // caught **Element Observers** going 16px past the wide box - except that
      // it cannot reach the state that does it. {@link press} empties the panel
      // before each press, by design, so two rounds leave `#log` holding one
      // press's lines and never more: 622px against the 670px the frame gives
      // it, which is the `48px of slack` **Fit the frame** in `CONTRIBUTING.md`
      // recorded for this demo on 2026.12.01. `#add` appends a line to the
      // panel and a row to the list on every press, and reaches 686px on its
      // own in eight presses. The reading was right for its own method and the
      // suite was green over a state one button gets to unaided.
      //
      // So this presses through {@link pressAgain} instead, which leaves the
      // panel as it found it, and holds each press to the one claim that is
      // about the demo's size rather than its words. It runs after both rounds
      // of every control, on a freshly loaded frame, for two reasons:
      //
      // - **The rounds have to go first.** A count that crosses 1 is the only
      //   way the walk above can see a count disagreeing with its noun, so a
      //   press before round 1 that advanced a counter would take the crossing
      //   away and quietly weaken it.
      // - **The frame has to be fresh.** `#stop` in **Element Observers**
      //   disconnects all three observers, so after the rounds `#add` appends
      //   a row the panel never reports, and the panel this pass exists to fill
      //   would never grow at all.
      //
      // A control is pressed again until the panel is pinned - its content past
      // its box, its drawn height no longer moving - because a panel at its cap
      // cannot take the document any higher, or until it has gone
      // {@link FILL_PATIENCE} consecutive presses without growing either box.
      // **Growing is read in both boxes**, the panel's lines and the
      // document's own bottom: a control that clears the panel and appends to
      // the document grows nothing the line count can see, which is what held
      // this pass to one press per control in **History And Session Entries**
      // until 2026.12.27 - see the comment on `appended` below. The presses are
      // cumulative across the controls, which is the state a reader leaves a
      // demo in and the one state no other walk in this file reads.
      const filled = await reframe(page);
      const fillControls = await filled.$$("button:not(dialog button)");
      let held = await filled.evaluate(READ_FILL);
      reached = Math.max(reached, held.content);
      for (const control of fillControls) {
        const id = (await control.getAttribute("id")) ?? (await control.textContent());
        let worst = null;
        let quiet = 0;
        let seatedHeld = await filled.evaluate(READ_SEATED);
        for (let round = 1; round <= FILL_PRESSES; round += 1) {
          const now = await pressAgain(filled, control);
          reached = Math.max(reached, now.content);
          clips(`${id} pressed ${round} time(s) with the panel left as it stood`, now);
          const seatedNow = await filled.evaluate(READ_SEATED);
          contradictions.push(
            ...unseatedRows(
              seatedNow,
              seatedHeld,
              at,
              `${id} pressed ${round} time(s) with the panel left as it stood`
            )
          );
          seatedHeld = seatedNow;
          await readCue(filled);
          if (now.scroll > now.client && (!worst || now.scroll > worst.scroll)) {
            worst = { ...now, round };
          }
          if (now.dialog) {
            await filled.press("dialog[open]", "Escape");
            await filled
              .waitForFunction(() => !document.querySelector("dialog[open]"))
              .catch(() => {});
            await filled.waitForTimeout(SETTLE_MS);
            held = await filled.evaluate(READ_FILL);
            break;
          }
          // **Growing means either box, and reading only the panel stopped this
          // pass two presses short of a defect.** `lines` counts the spans in
          // `#log`, and every control in **History And Session Entries** opens
          // with `log.textContent = ""` - so the panel never gains, this broke
          // after one press of each control, and `#push` appending a row to
          // `ol#entries` was invisible to it. The document 36px past its frame
          // on the fifth press, measured on 2026.12.26, was two presses beyond
          // anything the pass could reach. `content` is the document's own
          // bottom, which {@link READ_FILL} already reads, so a control that
          // writes to the document rather than to the panel is now pressed
          // until it stops adding height.
          //
          // **And it stops adding height for a while before it stops for good,
          // which is what {@link FILL_PATIENCE} is counting.** Reading both
          // boxes was not enough on its own: a control can leave both standing
          // still for several presses and then move one, because what it is
          // lengthening is a line inside a box that has its own cap and the
          // document only hears about it when that line wraps. `markup` in
          // **Creating and Inserting** is that control: it grew neither box on
          // four consecutive presses and then took the document 6.34px past its
          // narrow frame on the seventh, five presses beyond the one this broke
          // on before 2026.12.28. So a round that grew neither box is counted
          // rather than fatal, and only a run of {@link FILL_PATIENCE} of them
          // gives up. `pinned` still breaks at once: a panel whose
          // content is past its box and whose drawn height is no longer moving
          // is at its cap, and no number of further presses takes the document
          // any higher.
          const appended = now.lines > held.lines || now.content > held.content;
          const pinned = now.logScroll > now.logClient && now.logHeight === held.logHeight;
          held = now;
          quiet = appended ? 0 : quiet + 1;
          if (quiet >= FILL_PATIENCE || pinned) break;
        }
        if (worst) {
          contradictions.push(
            `${at}: ${id} pressed ${worst.round} time(s) with the panel left as it stood ` +
              `leaves the document ${worst.scroll}px tall in a ${worst.client}px frame, ` +
              `${worst.scroll - worst.client}px over, with ${worst.tallest.name} reaching ` +
              `${worst.tallest.bottom}px and the panel drawn ${worst.logHeight}px over ` +
              `${worst.lines} line(s) - the box is the page's and the room has to come out ` +
              `of the demo`
          );
        }
      }

      // --- Nothing is cut off sideways, read once more on the filled frame.
      // The rounds above press each control twice; this pass presses every one
      // of them up to twenty times, which is the widest any list or line a demo
      // appends ever gets.
      cutSideways(
        cut,
        at,
        "every control pressed until the panel was pinned",
        await filled.evaluate(READ_CLIPPED)
      );

      // --- A press shows what it wrote, or the box says it does not. Both
      // passes above have now had their turn, so this is every bounded box this
      // demo draws a cue on, read once there was something past an edge of it.
      // See **What a press leaves behind the scroll** above for why the engine's
      // own scrollbar is not read as the cue, for the recipe {@link cueFaults}
      // holds a box to, and for the three demos this was written from.
      if (cueNotes.length > 0) {
        contradictions.push(
          `${at}: a bounded box with content past an edge does not draw the cue a reader can ` +
            `see of it - ${cueNotes.join("; ")}` +
            (clipped
              ? `; and ${clipped.who} wrote ${clipped.logScroll}px into a panel drawn ` +
                `${clipped.logClient}px, so ${clipped.over}px of its own answer is behind the ` +
                `scroll`
              : "") +
            `; the engine leaves a ${cue?.gutter ?? 0}px gutter here as it does on every phone`
        );
      }
      if (inked.length > 0) {
        t.diagnostic(`${demo.id} ${name}: ink on the painted backdrop - ${inked.join("; ")}`);
      }
      if (clipped) {
        t.diagnostic(
          `${demo.id} ${name}: ${clipped.who} leaves ${clipped.over}px behind the panel's ` +
            `scroll; ${[...cueRead].join(", ") || "nothing"} read for the cue, the panel ` +
            `carrying ${cue?.layers?.length ?? 0} layer(s) attached ` +
            `"${cue?.attachment ?? "unread"}" with the band in ${cue?.border ?? "nothing"} ` +
            `on ${cue?.ground ?? "nothing"}, in a ${cue?.gutterTop ?? 0}px gutter`
        );
      }
      cueTally.push({
        demo: demo.id,
        payload: demo.payload,
        box: name,
        faults: cueNotes,
        clipped: Boolean(clipped),
        read: [...cueRead],
      });

      // --- The gesture pass: the two observers no press reaches. See **The
      // gesture pass** above for what it drives and the two traps it was written
      // around.
      //
      // It runs last, on a frame loaded a third time, for the reason the filling
      // pass needs a second one and one more besides: `#stop` in **Element
      // Observers** disconnects all three observers and the filling pass presses
      // every control, so after it a gesture reports nothing by design. The
      // reload is paid for only where the fresh frame at the top of this box
      // offered a target - one demo in fifteen - which is what the detection up
      // there is for. The targets themselves are reused from that reading rather
      // than taken again: a frame reloaded from the same URL is in the same
      // state, and {@link dragged} re-measures its element anyway.
      gestureTally.push({
        demo: demo.id,
        box: name,
        scrolls: gestures.scrolls.length,
        resizes: gestures.resizes.length,
      });
      if (gestures.scrolls.length > 0 || gestures.resizes.length > 0) {
        const driven = await reframe(page);
        await driven.evaluate(INSTALL_GESTURES);
        const element = await page.waitForSelector("iframe", { state: "attached" });
        const origin = (await element.boundingBox()) ?? { x: 0, y: 0 };
        for (const target of gestures.scrolls) {
          const read = await stepped(driven, target, at, contradictions);
          reached = Math.max(reached, read.fits.content);
          overflowed(`stepping ${target.at} ${read.steps} time(s)`, read.fits, at, contradictions);
          t.diagnostic(
            `${demo.id} ${name} ${target.at}: ${read.steps} step(s) to ` +
              `${JSON.stringify(read.lines)}, ${read.redrawn.length} element(s) redrawn`
          );
        }
        for (const target of gestures.resizes) {
          const read = await dragged(page, driven, origin, target, at, contradictions);
          reached = Math.max(reached, read.fits.content);
          overflowed(`dragging ${target.at}`, read.fits, at, contradictions);
          t.diagnostic(
            `${demo.id} ${name} ${target.at}: ${Math.round(read.before.width)}px by ` +
              `${Math.round(read.before.height)}px to ${Math.round(read.after.width)}px by ` +
              `${Math.round(read.after.height)}px, reporting ` +
              `${JSON.stringify(read.named.map((line) => line.figure))}`
          );
        }
      }

      // The tallest either pass reached at this box, against the box the page
      // gives a demo rather than the one the harness gives it, which is two
      // pixels larger each way - see the header of FRAME_BOXES. It is the
      // figure **Fit the frame** in `CONTRIBUTING.md` records, so the record
      // is reproducible from a run of this file rather than from a reading
      // taken by hand.
      readings.push(
        `${name}, ${box.width - 2}px by ${box.height - 2}px: reaches ${reached}px, ` +
          `${box.height - 2 - reached}px of slack`
      );

      await page.close();
    }

    for (const reading of readings) t.diagnostic(`${demo.id} ${reading}`);
    assert.deepEqual(contradictions, [], `${demo.id} writes a line the document does not bear out`);
    assert.deepEqual(
      [...cut.values()].map(
        (entry) =>
          `${entry.at}: ${entry.name} holds ${entry.scroll}px of content in a ${entry.client}px ` +
            `box, ${entry.past}px over, and ${entry.itself ? "clips it itself" : `${entry.clipper} clips it`} - ` +
            `after ${entry.who}, reading "${entry.text}"`
      ),
      [],
      `${demo.id} cuts content off sideways with nothing drawn to say so`
    );
  });
}

// **The gesture pass's own anti-vacuity guard.** The targets above are found by
// computed style, so a demo offering neither gesture is skipped - and so is a
// catalog offering neither, silently and for as long as nobody looks. That is
// the state one deleted CSS declaration puts this file in: take
// `resize: horizontal` off `#box` in **Element Observers** and the drag has
// nothing to find, the pass asserts nothing of it, and every case stays green
// over an observer no reader can drive.
//
// Counting demos is the wrong guard, as it is for the catalog test at the head of
// this file: one demo with a gesture is the right answer for this catalog and
// zero is the right answer for a catalog that teaches no observer by gesture.
// What is never right is this file holding a claim with nothing left to meet it.
// So the guard is that each gesture was found somewhere, and a catalog that
// genuinely stops teaching one retires the claim here deliberately rather than
// letting it go quiet.
test(
  "some demo in the catalog offers each gesture an observer needs",
  { skip: skip || (demos.length === 0 ? "the catalog offers no `embed` demo" : false) },
  (t) => {
    // Nothing recorded means the walk above never ran, which `--test-name-pattern`
    // does on purpose. Skipping is the honest answer to a filtered run; in a
    // whole one the walk fills this before the case is reached, and a walk that
    // threw before its first reading has already failed on its own account.
    if (gestureTally.length === 0) {
      t.skip("the narration walk did not run, so there is no reading to guard");
      return;
    }
    const scrolls = gestureTally.filter((seen) => seen.scrolls > 0);
    const resizes = gestureTally.filter((seen) => seen.resizes > 0);
    const where = (rows) =>
      rows.map((row) => `${row.demo} ${row.box}`).join(", ") || "nothing in the catalog";
    assert.ok(
      scrolls.length > 0,
      `no demo offers a container a reader can scroll, so the crossing is asserted of nothing - ` +
        `found ${where(scrolls)} across ${gestureTally.length} reading(s)`
    );
    assert.ok(
      resizes.length > 0,
      `no demo offers an element a reader can resize, so the drag is asserted of nothing - ` +
        `found ${where(resizes)} across ${gestureTally.length} reading(s)`
    );
  }
);

// ## The cue's recipe, driven wrong on purpose
//
// The claim above is only made of a box a press overflowed, so a catalog whose
// demos all fit would meet it with nothing - the same hole the gesture guard
// above is for. The first case here is that guard for the cue: some demo in the
// catalog draws the recipe on a box with content past an edge, so there is one
// the claim is true of.
//
// **The second is the one the first reading of this needed and did not have.**
// `local` beside one other value was satisfied by three stylesheets a reader
// would see no band in, so the detector passed on all of them and nothing said
// so. A detector is only worth the failures it can produce, so each half of the
// recipe is driven wrong here against a real engine and has to be named.
//
// The defects are written in the box's own custom properties rather than in
// colours, for the reason the recipe is: a palette the page is free to send over
// the channel must not decide whether this case passes.
//
// **Two of the eight are about where the box stands rather than what it draws**,
// which is new on 2026.12.28: the condition used to be a property of the
// stylesheet and is the document's now, so a band at an edge with nothing past
// it and no band at an edge with something past it are halves this case has to
// be able to produce. Each defect says which end of the scroll it is read at.

/** The recipe as the nine capped demos write it, as a `background` shorthand. */
const CUE_RECIPE = {
  bandTop:
    "linear-gradient(var(--edge), transparent) top / 100% var(--cue-top) border-box no-repeat",
  bandBottom:
    "linear-gradient(transparent, var(--edge)) bottom / 100% var(--cue-bottom) border-box no-repeat",
  ground: "var(--ground)",
};

/** The shorthand those parts make, in the order the stylesheet lists them. */
const cueShorthand = (parts = CUE_RECIPE) =>
  [parts.bandTop, parts.bandBottom, parts.ground].join(", ");

/** The same with both bands forced to one height, for the two condition cases. */
const cueSized = (height) =>
  cueShorthand({
    bandTop: CUE_RECIPE.bandTop.replace("var(--cue-top)", height),
    bandBottom: CUE_RECIPE.bandBottom.replace("var(--cue-bottom)", height),
    ground: CUE_RECIPE.ground,
  });

/**
 * One way of losing the cue apiece, and the words the fault has to carry.
 *
 * `at` is where the panel is scrolled to before the defect is read, because two
 * of these are about the condition rather than about the band: a band at an edge
 * with nothing past it and no band at an edge with something past it are the two
 * halves the covers used to carry, and neither can be read without knowing where
 * the box stands. The rest are read in the middle of the scroll, where the box
 * owes a band at both edges and every other half of the recipe is in view.
 */
const CUE_DEFECTS = [
  {
    what: "the band drawn in the ground colour, so there is nothing to see",
    at: "middle",
    background: cueShorthand({
      ...CUE_RECIPE,
      bandTop: CUE_RECIPE.bandTop.replace("var(--edge)", "var(--ground)"),
      bandBottom: CUE_RECIPE.bandBottom.replace("var(--edge)", "var(--ground)"),
    }),
    names: /rather than in the box's own/,
  },
  {
    what: "the band drawn at the edge's own height, so it reads as the edge",
    at: "middle",
    background: cueSized("1px"),
    names: /reads as the edge it sits over/,
  },
  {
    what: "the band positioned from the padding box, so it is drawn on the content",
    at: "middle",
    background: cueShorthand({
      ...CUE_RECIPE,
      bandTop: CUE_RECIPE.bandTop.replace("border-box", "padding-box"),
      bandBottom: CUE_RECIPE.bandBottom.replace("border-box", "padding-box"),
    }),
    names: /drawn inside the scrollport/,
  },
  {
    what: "the band drawn taller than the gutter, so its end reaches the content",
    at: "middle",
    background: cueSized("2rem"),
    names: /reaches back inside the scrollport/,
  },
  {
    what: "the gutter given a colour, so it is a second edge rather than room",
    at: "middle",
    background: cueShorthand(),
    border: "var(--accent)",
    names: /gutter on #log is not transparent/,
  },
  {
    what: "a band at both edges with the box at the top of its scroll",
    at: "top",
    background: cueSized("0.875rem"),
    names: /draws a band at its top with nothing past that edge/,
  },
  {
    what: "no band at either edge with the box in the middle of its scroll",
    at: "middle",
    background: cueSized("0"),
    names: /draws no band at its top with content past it/,
  },
  {
    what: "nothing pinned to the box at all, so the cue is the edge it already has",
    at: "middle",
    background: "var(--ground)",
    names: /no layer is pinned to #log/,
  },
];

test(
  "some demo in the catalog draws the cue the capped panels are held to",
  { skip: skip || (demos.length === 0 ? "the catalog offers no demo" : false) },
  (t) => {
    if (cueTally.length === 0) {
      t.skip("the narration walk did not run, so there is no reading to guard");
      return;
    }
    // A reading with no fault and nothing read is a reading of a demo whose
    // boxes never overflowed, which is the vacuity this guard is about: the
    // claim is only made of a box with content past an edge, so what counts is a
    // box that reached that state and was read clean there.
    const drawn = cueTally.filter((seen) => seen.read.length > 0 && seen.faults.length === 0);
    const capped = cueTally.filter((seen) => seen.clipped);
    t.diagnostic(
      `${drawn.length} of ${cueTally.length} reading(s) draw the recipe on a box with content ` +
        `past an edge, and ${capped.length} reached the condition that asks for it`
    );
    assert.ok(
      drawn.length > 0,
      `no demo in the catalog draws the cue, so the claim is asserted of nothing - the ` +
        `readings report: ${cueTally
          .map(
            (seen) =>
              `${seen.demo} ${seen.box}: ${seen.read.join(", ") || "no box overflowed"} - ` +
              `${seen.faults.join("; ") || "no fault"}`
          )
          .join(" | ")}`
    );
  }
);

test(
  "each half of the cue's recipe is a claim that can fail",
  { skip: skip || (demos.length === 0 ? "the catalog offers no demo" : false) },
  async (t) => {
    const drawn = cueTally.find((seen) => seen.read.includes("#log") && seen.faults.length === 0);
    if (!drawn) {
      t.skip("no reading drew the recipe on a panel, so there is none to drive wrong");
      return;
    }
    const { page, frame } = await openFramed(drawn.payload, {
      width: FRAME_BOXES.wide.width + 48,
      height: FRAME_BOXES.wide.height + 48,
    });
    try {
      // The panel filled past its own cap, because half the recipe is now the
      // condition and a panel with nothing past an edge owes no band at all. It
      // is filled the way the demo fills it - a `.ok` span and a newline - so
      // what is read is the panel's own stylesheet over the panel's own content.
      await frame.evaluate(() => {
        const log = document.querySelector("#log");
        for (let line = 0; line < 20; line += 1) {
          const span = document.createElement("span");
          span.className = "ok";
          span.textContent = `line ${line} of the panel, long enough to be read`;
          log.append(span, String.fromCharCode(10));
        }
      });
      /** The panel at one end of its scroll or in the middle of it, settled. */
      const standing = async (at) => {
        await frame.evaluate((where) => {
          const log = document.querySelector("#log");
          const past = log.scrollHeight - log.clientHeight;
          log.scrollTop = where === "top" ? 0 : Math.floor(past / 2);
        }, at);
        await frame.waitForTimeout(SETTLE_MS);
      };
      await standing("middle");
      assert.ok(
        (await frame.evaluate(READ_CUE, "#log")).past > 1,
        `${drawn.demo}'s panel does not overflow once filled, so the condition cannot be read`
      );
      // The panel as its own stylesheet leaves it, restated inline. The control:
      // a recipe written out by hand has to read clean, or every defect below
      // is reporting the restatement rather than the defect.
      await frame.evaluate((background) => {
        document.querySelector("#log").style.background = background;
      }, cueShorthand());
      await frame.waitForTimeout(SETTLE_MS);
      const restated = cueFaults(await frame.evaluate(READ_CUE, "#log"));
      assert.deepEqual(
        restated,
        [],
        `${drawn.demo}'s own recipe, written inline, is read as faulty: ${restated.join("; ")}`
      );
      for (const defect of CUE_DEFECTS) {
        await standing(defect.at);
        await frame.evaluate(([background, border]) => {
          const log = document.querySelector("#log");
          log.style.background = background;
          log.style.borderTopColor = border ?? "";
          log.style.borderBottomColor = border ?? "";
        }, [defect.background, defect.border ?? null]);
        await frame.waitForTimeout(SETTLE_MS);
        const cue = await frame.evaluate(READ_CUE, "#log");
        const faults = cueFaults(cue);
        assert.ok(
          faults.length > 0,
          `${drawn.demo} with ${defect.what} is read as drawing the cue - ` +
            `background-attachment is "${cue.attachment}" and the band is sized ` +
            `${JSON.stringify(cue.layers.map((layer) => layer.size))}, which is all this ` +
            `reading has left to tell them apart`
        );
        assert.ok(
          faults.some((fault) => defect.names.test(fault)),
          `${drawn.demo} with ${defect.what} is reported as ${faults.join("; ")}, which does ` +
            `not name it - the recipe caught something, and not the half that was broken`
        );
        t.diagnostic(`${defect.what} -> ${faults.join("; ")}`);
      }
    } finally {
      await page.close();
    }
  }
);

// ## The painted backdrop, driven wrong on purpose
//
// The claim is made of every line a bounded box draws, so a run in which every
// band sits in its gutter meets it with nothing to find - which is the state
// this change leaves the catalog in, and exactly the vacuity the two cases above
// are about. So the band is put back where it was before 2026.12.28, inside the
// scrollport, and the reading has to say so.
//
// **This is the half `READ_PAIRINGS` cannot do.** That reading walks
// `backgroundColor` up the ancestors and finds the box's final `var(--ground)`
// layer, so the same defect driven here passes it: the two are kept apart
// because they answer different questions, and the case below asserts that
// difference rather than assuming it.
//
// **The witness is searched for rather than taken off the top of the tally.**
// Whether a band inside the scrollport puts a reader's ink under the text floor
// is the palette's arithmetic and not the demo's: the `javascript-elements`
// palette draws its edge at `#8FA3A9`, and a report line on that band reads
// 5.86:1 - over the floor, so that pairing is no witness at all. It is still a
// defect there, in the other half of the trade the gutter exists for: a band a
// reader's ink clears misses the 3:1 the band owes the ground, which is a
// reading `cueFaults` takes and this case does not. Taking whichever clean
// reading came first made this case depend on catalog order, and on 2026.12.29
// capping the panel of **Creating and Inserting** moved a non-witness to the
// front and failed a case that had nothing wrong with it. So every clean
// reading is driven wrong in turn and each has to show the band - that half is
// asserted of all of them - and the floor-miss is asserted of the first one
// whose palette can produce it, with a failure naming every pairing tried where
// the catalog holds none.

test(
  "ink drawn on a gradient layer is a claim that can fail",
  { skip: skip || (demos.length === 0 ? "the catalog offers no demo" : false) },
  async (t) => {
    const clean = cueTally.filter(
      (seen) => seen.read.includes("#log") && seen.faults.length === 0
    );
    // One reading per demo. The tally carries one per box and both read the same
    // stylesheet, so the second box is a second page open for nothing.
    const candidates = [];
    for (const seen of clean) {
      if (!candidates.some((one) => one.demo === seen.demo)) candidates.push(seen);
    }
    if (candidates.length === 0) {
      t.skip("no reading drew the recipe on a panel, so there is none to drive wrong");
      return;
    }
    const tried = [];
    let witness = null;
    for (const drawn of candidates) {
      if (witness) break;
      const demo = demos.find((seen) => seen.id === drawn.demo);
      const palette = paletteSent(demo.composition);
      const { page, frame } = await openFramed(
        demo.payload,
        { width: FRAME_BOXES.wide.width + 48, height: FRAME_BOXES.wide.height + 48 },
        "wide",
        demo.composition
      );
      try {
        await frame.evaluate(() => {
          const log = document.querySelector("#log");
          for (let line = 0; line < 20; line += 1) {
            const span = document.createElement("span");
            span.className = "ok";
            span.textContent = `line ${line} of the panel, long enough to be read`;
            log.append(span, String.fromCharCode(10));
          }
        });
        // In the middle of the scroll, so a line is cut by each edge of the
        // scrollport and a band drawn inside it has a line to sit under.
        await frame.evaluate(() => {
          const log = document.querySelector("#log");
          log.scrollTop = Math.floor((log.scrollHeight - log.clientHeight) / 2);
        });
        await frame.waitForTimeout(SETTLE_MS);

        // The control: the panel as its own stylesheet leaves it, under the
        // palette the page sends. Read clean, or the defect below is reporting
        // the harness rather than the band.
        const gutter = await inkOverBackdrop(page, frame, "#log");
        assert.ok(gutter, `${demo.id}'s panel draws no line this reading can measure`);
        assert.ok(
          gutter.ratio >= CONTRAST.text,
          `${demo.id}'s panel does not read clean before anything is driven wrong: ` +
            `${gutter.ink} on the ${gutter.painted} behind it at ${gutter.ratio.toFixed(2)}:1`
        );

        // The defect: the band put back inside the scrollport, which is where every
        // one of these was drawn until 2026.12.28.
        await frame.evaluate(() => {
          document.querySelector("#log").style.background =
            "linear-gradient(var(--edge), transparent) top / 100% 0.875rem padding-box no-repeat, " +
            "linear-gradient(transparent, var(--edge)) bottom / 100% 0.875rem padding-box no-repeat, " +
            "var(--ground)";
        });
        await frame.waitForTimeout(SETTLE_MS);
        const driven = await inkOverBackdrop(page, frame, "#log");
        assert.ok(driven, `${demo.id}'s panel stopped drawing a line this reading can measure`);
        // Asserted of every candidate, witness or not: a band moved into the
        // scrollport has to change what this reading finds, whatever the palette
        // then makes of the figure. The floor-miss below is the palette's and is
        // asserted once, of the witness.
        assert.ok(
          driven.ratio < gutter.ratio,
          `${demo.id} drew its band back inside the scrollport and the reading found the same ` +
            `${driven.ratio.toFixed(2)}:1 it found without it, so it is not reading the ` +
            `gradient at all`
        );
        tried.push(
          `${demo.id} under ${demo.composition}, edge ${palette.edge}: ` +
            `${gutter.ratio.toFixed(2)}:1 in the gutter, ${driven.ratio.toFixed(2)}:1 inside`
        );
        if (driven.ratio < CONTRAST.text) {
          // And the declared-fill reading passes the same document, which is why
          // both exist. A failure here is the two readings having become one.
          assert.deepEqual(
            unreadablePairings((await frame.evaluate(READ_PAIRINGS)).pairings),
            [],
            `${demo.id} with its band inside the scrollport is now named by the declared-fill ` +
              `reading as well, so the painted reading is no longer the only one that can see it`
          );
          witness = { demo, gutter, driven, palette };
        }
      } finally {
        await page.close();
      }
    }
    assert.ok(
      witness,
      `no demo in the catalog draws a line this claim can fail on: the band was moved into ` +
        `the scrollport on ${candidates.length} panel(s) and every one of them still cleared ` +
        `the ${CONTRAST.text}:1 floor - ${tried.join("; ")}`
    );
    t.diagnostic(
      `${witness.demo.id}: ${witness.gutter.ratio.toFixed(2)}:1 with the band in its gutter, ` +
        `${witness.driven.ratio.toFixed(2)}:1 with it inside the scrollport - ` +
        `${witness.driven.ink} on ${witness.driven.painted}, where the declared fill reads ` +
        `${witness.driven.declared}`
    );
    if (tried.length > 1) {
      t.diagnostic(
        `${tried.length} panel(s) driven wrong before one missed the floor: ${tried.join("; ")}`
      );
    }
  }
);

// ## The chart a control moves, which is the page's half of a demo
//
// **One case here reaches `index.html` rather than this file's own harness**,
// and the division of labour at the head of the framed walk is why it has to.
// A chart belongs to the page: the frame is sandboxed with no origin, so it
// cannot draw into the document and nothing hands it the chance - what crosses
// is two numbers over the channel `index.html` names. The harness frames a demo
// and draws nothing beside it, so the only place a slider and the figure it
// moves are in one document is the published page.
//
// What is read is the drawn point, before and after. `tools/test-example-selection.mjs`
// holds the channel itself - what it carries, where it carries it from, and
// that it comes down with the frame - and this holds the thing a reader
// actually does: move a control and watch the figure follow.

/** The first cheatsheet whose document declares a chart, with the document's own. */
const charted = (() => {
  for (const category of manifest.categories) {
    for (const entry of category.cheatsheets) {
      const doc = JSON.parse(readFileSync(join(root, ...entry.path.split("/"), "sheet.json"), "utf8"));
      if (doc.chart) return { entry, category: category.id, chart: doc.chart };
    }
  }
  return null;
})();

test("a slider in a demo moves the chart the page draws beside it", { skip }, async () => {
  assert.ok(charted, "no cheatsheet document declares a chart, so this proves nothing");
  assert.ok(
    charted.entry.demoEntry,
    `${charted.entry.id} declares a chart and carries no demo, so nothing can move it`
  );
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(`${error.name}: ${error.message}`));
  await page.goto(`${site.base}index.html`, { waitUntil: "load" });
  await page.waitForFunction(() => document.getElementById("example").options.length > 1);
  await page.selectOption("#category", charted.category);
  await page.selectOption("#example", charted.entry.id);
  await page.waitForSelector("#sheetDemoChart svg");

  /** The drawn point, in the chart's own units, or null where none is drawn. */
  const pointAt = () =>
    page.evaluate(() => {
      const point = document.querySelector('#sheetDemoChart [data-name="point"]');
      return point
        ? { cx: Number(point.getAttribute("cx")), cy: Number(point.getAttribute("cy")) }
        : null;
    });

  const element = await page.waitForSelector("#sheetDemoFrame > iframe");
  const frame = await element.contentFrame();
  await frame.waitForLoadState("load");
  const sliders = await frame.evaluate(() =>
    [...document.querySelectorAll('input[type="range"]')].map((input) => ({
      id: input.id,
      value: input.value,
      max: input.max,
    }))
  );
  assert.ok(sliders.length > 0, `${charted.entry.id}'s demo offers no slider to move the figure with`);

  const start = await pointAt();
  assert.ok(start, "the charted sheet drew no point");

  // Each slider in turn, taken to its own top. `input` is the event a drag
  // raises and the one the demo listens for - `change` fires when the control
  // is let go, which a reader dragging a handle has not done yet, so a demo
  // listening for it would redraw the figure only once the gesture was over.
  const moves = [];
  for (const slider of sliders) {
    await frame.evaluate((id) => {
      const input = document.getElementById(id);
      input.value = input.max;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, slider.id);
    await page.waitForTimeout(120);
    moves.push({ id: slider.id, at: await pointAt() });
  }

  const ended = moves[moves.length - 1].at;
  assert.notDeepEqual(
    ended,
    start,
    `taking every slider to its top left the point at ${JSON.stringify(start)}`
  );
  // Both sliders in this demo raise the reading, and the chart's y runs upward,
  // so the point ends above and right of where it started. Named as the two
  // readings rather than as a rule about charts: what is under test is that the
  // figure followed the control, and the direction is what tells that from a
  // redraw that happened to land somewhere else.
  assert.ok(
    ended.cx >= start.cx && ended.cy <= start.cy,
    `the point went from ${JSON.stringify(start)} to ${JSON.stringify(ended)} with every ` +
      `slider at its top, and ${JSON.stringify(moves)} along the way`
  );

  // And the reset returns both controls, so the figure returns with them. The
  // button is the demo's own and the chart is the page's, which is the whole
  // round trip in one press.
  const reset = await frame.$("#reset");
  if (reset) {
    await reset.click();
    await page.waitForTimeout(120);
    assert.deepEqual(
      await pointAt(),
      start,
      "the reset put both sliders back and the figure did not follow them"
    );
  }

  assert.deepEqual(pageErrors, [], `${charted.entry.id} raised a page error while its figure moved`);
  console.log(
    `  ${charted.entry.id}: the point ran ${JSON.stringify(start)} to ${JSON.stringify(ended)} ` +
      `over ${sliders.length} slider(s)`
  );
  await page.close();
});

// ## The pair on one screen, which is the other half of a chart answering
//
// The case above reads whether the figure follows the control. This reads
// whether a reader can watch it happen, which at the narrow width is a
// different question and until 2026.12.20 a failing one: the pair stacked frame
// first, `div.demo iframe` is a fixed 832px there, and the chart sat 599px below
// the slider that moves it. `index.html` reverses the pair's cross axis so the
// chart leads once the two stack, and the comment on `div.demo .demo-pair` holds
// the measurements and why that rather than an `order` in the phone query.
//
// Two widths in one case, because the fix is a claim about both: the chart leads
// where the pair stacks, and the frame is still left of the chart where it does
// not. Either half alone passes on a layout that is wrong at the other width.

/** The two widths the page frames a demo at, as the narrow and wide readings. */
const PAIR_WIDTHS = {
  narrow: { width: 390, height: 844 },
  wide: { width: 1400, height: 1000 },
};

test("the chart and the control that moves it are on one screen at the phone width", { skip }, async () => {
  assert.ok(charted, "no cheatsheet document declares a chart, so this proves nothing");
  assert.ok(
    charted.entry.demoEntry,
    `${charted.entry.id} declares a chart and carries no demo, so nothing can move it`
  );

  /**
   * The pair as one width draws it: where the two halves sit, and the boxes a
   * reader has to hold together once the page is scrolled to the chart's top.
   *
   * The slider is inside the frame and the chart is the page's own element, so
   * the two are measured through Playwright's bounding boxes rather than with
   * `getBoundingClientRect` - a box read inside the frame is in the frame's
   * coordinates and would read as on screen wherever the frame happened to be.
   */
  const readAt = async ({ width, height }) => {
    const page = await browser.newPage({ viewport: { width, height } });
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(`${error.name}: ${error.message}`));
    await page.goto(`${site.base}index.html`, { waitUntil: "load" });
    await page.waitForFunction(() => document.getElementById("example").options.length > 1);
    await page.selectOption("#category", charted.category);
    await page.selectOption("#example", charted.entry.id);
    await page.waitForSelector("#sheetDemoChart svg");
    const element = await page.waitForSelector("#sheetDemoFrame > iframe");
    const frame = await element.contentFrame();
    await frame.waitForLoadState("load");
    await page.waitForSelector('#sheetDemoChart [data-name="point"]');

    // Where the two halves sit in the document, which is what says whether the
    // pair stacked and in which order.
    const halves = await page.evaluate(() => {
      const box = (selector) => {
        const node = document.querySelector(selector);
        const rect = node.getBoundingClientRect();
        return {
          left: rect.left + window.scrollX,
          right: rect.right + window.scrollX,
          top: rect.top + window.scrollY,
          bottom: rect.bottom + window.scrollY,
        };
      };
      return { frame: box("#sheetDemoFrame"), chart: box("#sheetDemoChart") };
    });

    // The scroll position the fix predicts: the chart's own top at the top of
    // the viewport. One position rather than a search over several, so what
    // passes is a layout a reader arrives at rather than one that exists
    // somewhere on the page if they hunt for it.
    await page.evaluate((top) => window.scrollTo(0, top), Math.round(halves.chart.top));
    await page.waitForTimeout(60);

    const slider = frame.locator('input[type="range"]').first();
    assert.ok(
      await slider.count(),
      `${charted.entry.id}'s demo offers no slider to move the figure with`
    );
    // The label is what the measurement on 2026.12.19 found clipped by the
    // viewport's top edge, so it is read as its own box rather than taken to be
    // inside the control's. Counted before it is measured: `boundingBox` waits
    // out its own timeout on a locator that matches nothing, and a demo whose
    // slider carries no label of its own is a demo with one box fewer to hold
    // rather than a failing case.
    const label = slider.locator("xpath=ancestor-or-self::*[self::label][1]");
    const onScreen = {
      dot: await page.locator('#sheetDemoChart [data-name="point"]').boundingBox(),
      slider: await slider.boundingBox(),
      label: (await label.count()) ? await label.boundingBox() : null,
    };
    assert.deepEqual(pageErrors, [], `${charted.entry.id} raised a page error at ${width}x${height}`);
    await page.close();
    return { halves, onScreen, viewport: { width, height } };
  };

  const narrow = await readAt(PAIR_WIDTHS.narrow);
  const wide = await readAt(PAIR_WIDTHS.wide);

  // The pair stacks at the narrow width, and the chart is the half on top.
  assert.ok(
    narrow.halves.chart.bottom <= narrow.halves.frame.top,
    `at ${PAIR_WIDTHS.narrow.width}px the pair did not stack chart first: chart ` +
      `${JSON.stringify(narrow.halves.chart)} against frame ${JSON.stringify(narrow.halves.frame)}`
  );

  // And with the chart's top at the viewport's top, every box a reader has to
  // hold together is whole inside the viewport - not merely overlapping it,
  // which is what the one position measured on 2026.12.19 managed.
  for (const [name, box] of Object.entries(narrow.onScreen)) {
    if (!box) continue;
    assert.ok(
      box.y >= 0 &&
        box.x >= 0 &&
        box.y + box.height <= PAIR_WIDTHS.narrow.height &&
        box.x + box.width <= PAIR_WIDTHS.narrow.width,
      `at ${PAIR_WIDTHS.narrow.width}x${PAIR_WIDTHS.narrow.height} the ${name} is clipped by a ` +
        `viewport edge: ${JSON.stringify(box)}`
    );
  }

  // The wide width is unmoved: the frame left of the chart, on one line.
  assert.ok(
    wide.halves.frame.right <= wide.halves.chart.left,
    `at ${PAIR_WIDTHS.wide.width}px the frame is not left of the chart: frame ` +
      `${JSON.stringify(wide.halves.frame)} against chart ${JSON.stringify(wide.halves.chart)}`
  );
  assert.equal(
    Math.round(wide.halves.frame.top),
    Math.round(wide.halves.chart.top),
    "the two halves are not aligned at their tops on one line, which is what " +
      "`align-items: flex-end` answers for the reversed cross axis"
  );

  console.log(
    `  ${charted.entry.id}: at ${PAIR_WIDTHS.narrow.width}x${PAIR_WIDTHS.narrow.height} the chart ` +
      `leads and the dot ${JSON.stringify(narrow.onScreen.dot)} and slider ` +
      `${JSON.stringify(narrow.onScreen.slider)} are both whole on screen; at ` +
      `${PAIR_WIDTHS.wide.width}px the frame is still left of the chart`
  );
});

// **The two guards on the text-on-fill claim, and why it needs them.** The claim
// in the framed walk asserts that a list came back empty, which is what a reader
// that found nothing to measure also returns. Three ways it could go quiet and
// stay green: the selector stops matching, the walk up to the first painted box
// stops finding one, and the palette never arrives - and the third is the one
// that matters most, because a demo read on its own `:root` is read on the
// values that were never the defect. So one case says the palette landed and the
// pass found pairings, and one drives a pairing wrong and requires the judge to
// name it.

test(
  "the framed walk read its pairings under the palette the page sent",
  { skip: skip || (demos.length === 0 ? "the catalog offers no demo" : false) },
  (t) => {
    if (paletteTally.length === 0) {
      t.skip("the framed walk did not run, so there is no reading to guard");
      return;
    }
    const arrived = paletteTally.filter(
      (seen) => seen.edge.toLowerCase() === seen.sent.toLowerCase()
    );
    const filled = paletteTally.filter((seen) => seen.onOwnFill > 0);
    t.diagnostic(
      `${arrived.length} of ${paletteTally.length} demo(s) resolved the edge the harness sent, ` +
        `and ${filled.length} draw text on a fill of their own`
    );
    assert.deepEqual(
      paletteTally.filter((seen) => seen.pairings === 0).map((seen) => seen.demo),
      [],
      "a demo was read as drawing no type at all on anything, so the claim was " +
        "asserted of nothing there"
    );
    assert.equal(
      arrived.length,
      paletteTally.length,
      `a demo resolved an edge the harness did not send, so the palette did not arrive: ` +
        `${paletteTally
          .filter((seen) => seen.edge.toLowerCase() !== seen.sent.toLowerCase())
          .map((seen) => `${seen.demo} reads ${seen.edge} against ${seen.sent}`)
          .join(" | ")}`
    );
    assert.ok(
      filled.length > 0,
      "no demo in the catalog draws text on a fill of its own, so the half of the " +
        "claim the edge fill is about is asserted of nothing"
    );
  }
);

test(
  "a pairing under the text floor is a claim that can fail",
  { skip: skip || (demos.length === 0 ? "the catalog offers no demo" : false) },
  async (t) => {
    const drawn = paletteTally.find((seen) => seen.onOwnFill > 0);
    if (!drawn) {
      t.skip("no reading found a fill of a demo's own to draw wrong");
      return;
    }
    const demo = demos.find((seen) => seen.id === drawn.demo);
    const { page, frame } = await openFramed(demo.payload, undefined, "wide", demo.composition);
    try {
      // The control: the document as its own stylesheet leaves it, under the
      // palette the harness sent. Read clean, or the defect below is reporting
      // the harness rather than the pairing.
      assert.deepEqual(
        unreadablePairings((await frame.evaluate(READ_PAIRINGS)).pairings),
        [],
        `${demo.id} does not read clean before anything is driven wrong`
      );
      // The defect this whole item came from, restated as an inline write: the
      // near-paper ink put back on the middle tone, which is what
      // `li[aria-current="page"]` drew until `marked` was measured for it.
      await frame.evaluate(() => {
        const root = document.documentElement.style;
        root.setProperty("--marked", getComputedStyle(document.documentElement).getPropertyValue("--ink").trim());
      });
      const named = unreadablePairings((await frame.evaluate(READ_PAIRINGS)).pairings);
      assert.ok(
        named.length > 0,
        `${demo.id} drew its own ink on its own middle tone and the judge found nothing`
      );
      t.diagnostic(`driven wrong, the judge reports: ${named.join("; ")}`);
    } finally {
      await page.close();
    }
  }
);
