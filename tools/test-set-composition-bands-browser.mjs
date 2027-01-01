// What a set composition draws in the three bands `test-set-composition-browser.mjs`
// does not read, measured off the page's own composed graphic.
//
// That file holds the heading band's display stack - the runs' order, one cap
// across a set, and no two of them sharing an inked column - the footer strip's
// left edge, and the panel's freedom. `test-sheet-accent-ink-browser.mjs` holds
// every glyph inside the code panel and the six syntax inks against the set's
// own palette. What neither asks:
//
// 1. **Does the masthead lockup fit the band it was given?** The band is the
//    one region a composition may shrink while the wordmark in it grows: the
//    fourth set draws a 168 px cap in 432 px of band, the fifth a 224 px cap -
//    above the artwork's own 220 for the first time - in 576. A cap that
//    outgrows its band is drawn over the trim or over the heading below it, and
//    nothing else in the suite would report it.
// 2. **Do the two hairlines come out at the weights the record gives them?**
//    They are the plainest difference between one composed head and another -
//    a matched pair at half a step, a matched pair at a quarter, a quarter over
//    a half - and a set that drew the recorded pair the wrong way up would read
//    as a different composition while measuring correct everywhere else.
// 3. **Does the title stay inside the measure those bars leave it?** The bars
//    sit on both trims and the title is centred between them, so a title long
//    enough to reach one is the failure the measure exists to prevent.
// 4. **Is the listing clear of the rail beside it?** The panel's left inset is
//    held against the set's own freedom, but the rail is the thing the reader
//    sees it against, and a set that narrows its spine moves the one without
//    the other.
//
// The last two cases leave the browser: the drawn footer is the route a sheet
// takes where the brand strip is not drawable, which is every composition in
// Node, and the syntax inks are read off the record rather than off a raster.
//
// Ink is read by difference rather than by threshold. The band is rastered
// without a run and again with it, and a pixel that moved is that run's ink.
// A masthead wordmark is white on a dark ground, so the "darker than #C8C8C8"
// scan the display-run cases use cannot see it at all.
//
// Served over a throwaway `node:http` server on an ephemeral port, the way
// `tools/test-set-composition-browser.mjs` serves it.
//
// Nothing is added to the repository. Playwright is looked for at run time and
// every browser case skips with the reason where it is absent. Install it for a
// machine that should run them:
//
//   npm install -g @playwright/test && npx playwright install chromium
//
// Run with: node --test tools/test-set-composition-bands-browser.mjs
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFile, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compositionNamed } from "../api/cheatsheet/compositions.mjs";
import { composeSheet } from "../api/cheatsheet/compose.mjs";
import { prepareAccents } from "../api/cheatsheet/accents.mjs";
import { SHEET_FACE } from "../api/cheatsheet/faces.mjs";
import { FLOORS, SHEET_LANGUAGE, STEP } from "../api/cheatsheet/language.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Cap height as a share of the font size a run is set at, which is 0.719. */
const CAP_SHARE_OF_SIZE = SHEET_FACE.capHeight / SHEET_FACE.unitsPerEm;

/** A pixel of slack, for a figure an engine rounded on its way to the DOM. */
const SLACK = 1;

/**
 * The narrowest viewport the suite draws a sheet at, and the sheet it gets.
 *
 * A 390 px phone, which `tools/test-page-structure-browser.mjs` also drives.
 * The page's row is one column below its 1324 px measure and the sheet's own
 * column is capped at the sheet's cap, so the sheet box takes the viewport less
 * the page's two space-2 gutters, 358 px, and the artwork inside its one pixel
 * border is drawn in **356**. That is the scale the accent's floor on paper is
 * judged at under **The one place the sheets break the site's own rule** in
 * `DESIGN_LANGUAGE.md`, and it is the artwork's width rather than the box's
 * because the artwork is what the scale applies to.
 */
const NARROW_VIEWPORT = { width: 390, height: 844 };
const NARROW_SHEET = 356;

/**
 * Half a device pixel, for a drawn thickness against a floor.
 *
 * The floor is a sheet figure scaled by the column, so it lands between device
 * pixels, and an engine lays a box out on a fraction the record cannot predict.
 * Half a pixel is smaller than the difference the case exists to catch - a
 * quarter step draws 1.19 px against a floor of 1.99 - and larger than any
 * rounding on the way to the DOM.
 */
const DRAWN_SLACK = 0.5;

/**
 * Two pixels of slack where a figure is read off a raster rather than the DOM.
 *
 * A glyph's edge is antialiased, so the row a scan first calls inked sits a
 * pixel either side of where the outline does, and a cap read as the distance
 * between two such rows carries both.
 */
const RASTER_SLACK = 2;

/**
 * The sub-pixel offsets a bar is rastered at, and how far its colour may drift.
 *
 * A bar's thickness at the narrow width is a fraction of a device pixel, and
 * where its top edge falls between two rows is not the record's to choose: the
 * page puts the svg box wherever the flow puts it, and a reload at another
 * scroll position or another zoom puts it somewhere else. So the thickness the
 * case above holds is only half the claim. What a reader is given is the
 * colour, and the colour depends on the offset - a span shorter than two rows
 * can be split between two of them, and each row is then the accent laid over
 * the paper at that row's share.
 *
 * Twenty offsets over one device pixel is finer than the worst case needs: a
 * span of L rows, L under 2, is palest at the even split, and the 0.05 grid
 * passes within 0.025 of it. The drift allowed is 2.3, the just-noticeable
 * step this file's other colour cases are read against. Measured on
 * 2026.12.06 at the narrow width, the three bars the floor raised drift 0.00,
 * 0.53 and 0.00 from their accent at the worst offset they can land on; at the
 * quarter step they came from they drifted 13.80, 9.40 and 17.79, so the
 * threshold has an order of magnitude either side of it.
 */
const SUBPIXEL_OFFSETS = 20;
const ACCENT_DRIFT = 2.3;

/**
 * The paper each composition leaves between the masthead band and the upper bar.
 *
 * **The bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` records that a bar flush on the dark band reads as that
 * band's lower lip rather than as the title's upper bracket, names the three
 * sets that draw it that way deliberately, and closes by saying the next
 * composition to place a title half a step in would meet it again. What nothing
 * read until 2026.12.18 is the gap itself: the case above holds the band's
 * bottom edge and the one below it holds the bar's weight and top edge, and the
 * distance between the two was the one figure in the head no case named. So a
 * later edit to a heading's `y` or to a stack's inset could move a set into the
 * flush group and leave its record saying the opposite, with nothing failing.
 *
 * It is a figure per set rather than a constant, which is why it is a table. In
 * sheet pixels, and in grid steps of 48:
 *
 * | Set | Paper | In steps |
 * | --- | --- | --- |
 * | `javascript-arrays`, the recorded composition | 4 px | - |
 * | `html-css`, which draws the recorded head | 4 px | - |
 * | `javascript-general` | 24 px | a half |
 * | `javascript-elements` | 24 px | a half |
 * | `javascript-statements` | 0 | flush |
 * | `javascript-dom` | 0 | flush |
 * | `markdown-writing` | 4 px | - |
 * | `javascript-versions` | 0 | flush |
 * | `javascript-async` | 12 px | a quarter |
 * | `javascript-classes` | 48 px | a whole step |
 * | `javascript-master` | 24 px | a half |
 * | `html-css-maps` | 24 px | a half |
 * | `html-css-browser-apis` | 24 px | a half |
 * | `html-css-web-components` | 36 px | three quarters |
 * | `html-css-workers` | 60 px | a step and a quarter |
 *
 * The first two rows are the recorded head, which no document names: `SETS` is
 * built from the sheets that name a composition, so the eleven array sheets and
 * the seventeen HTML/CSS ones fall to the default and this case does not reach
 * them. The figures are here for the day a document does name one of the two.
 *
 * `markdown-writing` draws one upper bar rather than two - shape C runs its
 * list the height of the sheet, so the near pair is not drawn and the column
 * frames the band on that side - and the bar it does draw is the recorded one,
 * on the recorded 4 px. The request that queued this case read it as drawing no
 * upper bar at all; it draws one, on the far trim.
 *
 * **4 px is arithmetic paper rather than paper a reader is given**, and how
 * much of a figure survives is the width's to say. The page draws a 3600 px
 * sheet in a column, 898 px wide at the wide layout and 356 at the phone, so a
 * sheet pixel is 0.2494 and 0.0989 of a device row. Measured between the exact
 * edges on 2026.12.18, each set's own:
 *
 * | Paper | At 898 px | At 356 px |
 * | --- | --- | --- |
 * | 4 px | 0 rows | 0 rows |
 * | a quarter step | 2 rows | 0 rows |
 * | a half step | 5 rows | 1 row |
 * | a whole step | 11 rows | 4 rows |
 *
 * So the recorded head reads as flush even though it is not, and a quarter step
 * is the first figure a reader is shown at the wide layout while a half step is
 * the first at the phone. Those are the two floors the case holds the raster
 * to; below them the arithmetic is still held and the row count is reported.
 */
const CLEARANCE = {
  "javascript-arrays": 4,
  "html-css": 4,
  "javascript-general": 24,
  "javascript-elements": 24,
  "javascript-statements": 0,
  "javascript-dom": 0,
  "markdown-writing": 4,
  "javascript-versions": 0,
  "javascript-async": 12,
  "javascript-classes": 48,
  "javascript-master": 24,
  "html-css-maps": 24,
  "html-css-browser-apis": 24,
  "html-css-web-components": 36,
  "html-css-workers": 60,
};

/** The paper a whole drawn row survives at, per width the page draws a sheet. */
const VISIBLE_CLEARANCE = { wide: STEP / 4, narrow: STEP / 2 };

/** Every sheet of the catalog that names a set composition, by the one it names. */
function setsOfTheCatalog() {
  const manifest = JSON.parse(readFileSync(join(root, "cheatsheets.json"), "utf8"));
  const sets = new Map();
  for (const category of manifest.categories) {
    for (const sheet of category.cheatsheets) {
      if (sheet.composition === undefined || sheet.composition === null) continue;
      const held = sets.get(sheet.composition) ?? [];
      // The side the sheet's own document names for its rail, read off the
      // document because the manifest does not carry it: absent is the left.
      const doc = JSON.parse(readFileSync(join(root, ...sheet.path.split("/"), "sheet.json"), "utf8"));
      held.push({ category: category.id, slug: sheet.id, title: sheet.title, rail: doc.rail ?? "left" });
      sets.set(sheet.composition, held);
    }
  }
  return [...sets.entries()].map(([id, sheets]) => ({ id, sheets }));
}

const SETS = setsOfTheCatalog();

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

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".css": "text/css; charset=utf-8",
  ".ico": "image/vnd.microsoft.icon",
};

// Serve the repository, and only the repository: a path that climbs out of it
// is refused rather than read.
function serveRepository() {
  const server = createServer((request, response) => {
    const requested = decodeURIComponent(request.url.split("?")[0]);
    const file = join(root, requested === "/" ? "index.html" : requested);
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    readFile(file, (error, body) => {
      if (error) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
      response.end(body);
    });
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () =>
      resolve({ server, base: `http://127.0.0.1:${server.address().port}/` })
    );
  });
}

/** Every geometry these cases read off the page's composed `svg`. */
const MEASURE = () => {
  const svg = document.querySelector("#curCheatSheet svg");
  if (!svg) return { missing: true };
  const named = (name) => svg.querySelector(`[data-name="${name}"]`);
  const rectOf = (name) => {
    const el = named(name);
    if (!el) return null;
    const read = (a) => Number(el.getAttribute(a) ?? 0);
    const x = read("x");
    const y = read("y");
    const width = read("width");
    const height = read("height");
    return { x, y, width, height, right: x + width, bottom: y + height, fill: el.getAttribute("fill") };
  };
  const runOf = (name) => {
    const el = named(name);
    if (!el) return null;
    const tspan = el.querySelector("tspan");
    return {
      text: el.textContent,
      fontSize: Number(el.getAttribute("font-size")),
      fill: el.getAttribute("fill"),
      x: Number(tspan?.getAttribute("x")),
      y: Number(tspan?.getAttribute("y")),
    };
  };

  // A code line is `code-<line>`, or `code-<line>-<run>` once the accent reader
  // has split it token by token, and a blank line draws no `text` at all. Both
  // shapes fold to one row per line here, keyed by the line's own index.
  const codes = new Map();
  for (const el of svg.querySelectorAll("text[data-name]")) {
    const match = /^code-(\d+)(?:-\d+)?$/.exec(el.getAttribute("data-name"));
    if (!match) continue;
    const index = Number(match[1]);
    const tspan = el.querySelector("tspan");
    const x = Number(tspan?.getAttribute("x"));
    const held = codes.get(index) ?? { index, x };
    held.x = Math.min(held.x, x);
    codes.set(index, held);
  }

  return {
    masthead: rectOf("masthead"),
    panel: rectOf("code-panel"),
    spine: rectOf("spine"),
    ruleUpperLeft: rectOf("rule-upper-left"),
    ruleUpperRight: rectOf("rule-upper-right"),
    ruleLowerLeft: rectOf("rule-lower-left"),
    ruleLowerRight: rectOf("rule-lower-right"),
    wordmark: runOf("wordmark"),
    title: runOf("title"),
    hasMark: Boolean(svg.querySelector('[data-name="masthead-mark"]')),
    codes: [...codes.values()].sort((a, b) => a.index - b.index),
  };
};

/**
 * Where a named run's ink actually is, by difference.
 *
 * The band is rastered with every `data-name` in `base` kept, then again with
 * `run` kept as well, and a pixel that changed between the two is this run's
 * ink - whatever colour it is drawn in and whatever it is drawn over. The
 * threshold scan the display-run cases use cannot read a white wordmark on a
 * dark masthead, which is the band this one exists to measure.
 */
const INK_OF = async ({ run, base, top, height, canvas }) => {
  const markup = document.querySelector("#curCheatSheet svg").outerHTML;

  const raster = async (keep) => {
    const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
    const svg = doc.documentElement;
    for (const el of [...svg.querySelectorAll("[data-name]")]) {
      if (!keep.includes(el.getAttribute("data-name"))) el.remove();
    }
    svg.setAttribute("width", String(canvas));
    svg.setAttribute("height", String(canvas));
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(new XMLSerializer().serializeToString(svg));
    });
    const surface = document.createElement("canvas");
    surface.width = canvas;
    surface.height = height;
    const ctx = surface.getContext("2d", { willReadFrequently: true });
    // Neither paper nor any ground a composition draws, so a run painted in
    // either still reads as a pixel that moved.
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, canvas, height);
    ctx.drawImage(image, 0, -top, canvas, canvas);
    return ctx.getImageData(0, 0, canvas, height).data;
  };

  const without = await raster(base);
  const withRun = await raster([...base, run]);

  const highest = new Int32Array(canvas).fill(-1);
  const lowest = new Int32Array(canvas).fill(-1);
  let pixels = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < canvas; x += 1) {
      const i = (y * canvas + x) * 4;
      const moved =
        Math.abs(without[i] - withRun[i]) +
        Math.abs(without[i + 1] - withRun[i + 1]) +
        Math.abs(without[i + 2] - withRun[i + 2]) +
        Math.abs(without[i + 3] - withRun[i + 3]);
      if (moved > 24) {
        if (highest[x] === -1) highest[x] = y + top;
        lowest[x] = y + top;
        pixels += 1;
      }
    }
  }
  let inkTop = Infinity;
  let inkBottom = -Infinity;
  let inkLeft = Infinity;
  let inkRight = -Infinity;
  for (let x = 0; x < canvas; x += 1) {
    if (highest[x] === -1) continue;
    inkTop = Math.min(inkTop, highest[x]);
    inkBottom = Math.max(inkBottom, lowest[x]);
    inkLeft = Math.min(inkLeft, x);
    inkRight = Math.max(inkRight, x);
  }
  const finite = (v) => (Number.isFinite(v) ? v : null);
  return {
    pixels,
    inkTop: finite(inkTop),
    inkBottom: finite(inkBottom),
    inkLeft: finite(inkLeft),
    inkRight: finite(inkRight),
  };
};

/**
 * The paper over each upper bar, read off the sheet as the page renders it.
 *
 * Rastered at the width the column gives the sheet rather than at the canvas,
 * because the clearance this answers is the one a reader is shown: a figure
 * that is a fraction of a device row at that width is paper the arithmetic has
 * and the screen does not.
 *
 * **The bounds are the exact edges.** The masthead's bottom falls at 131.74 px
 * of an 898 px rendering of the recorded head, so the row at 131 is part band
 * and part paper and is white by no threshold. Rounding either edge to the
 * nearest row starts the scan on that blend and reports a zero belonging to the
 * scan rather than to the sheet, so the scan runs from `Math.ceil` of the band's
 * bottom to `Math.floor` of the bar's top, which is the paper and only the
 * paper.
 */
const PAPER_OVER_BARS = async () => {
  const svg = document.querySelector("#curCheatSheet svg");
  const drawn = svg.getBoundingClientRect().width;
  const box = svg.viewBox.baseVal;
  const scale = drawn / box.width;
  const side = Math.max(1, Math.round(drawn));
  const image = new Image();
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error("the composed svg did not raster"));
    image.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(svg));
  });
  const surface = document.createElement("canvas");
  surface.width = side;
  surface.height = side;
  const ctx = surface.getContext("2d", { willReadFrequently: true });
  // Neither paper nor any ink a composition draws, so an unpainted pixel
  // cannot pass for paper.
  ctx.fillStyle = "#FF00FF";
  ctx.fillRect(0, 0, side, side);
  ctx.drawImage(image, 0, 0, side, side);
  const data = ctx.getImageData(0, 0, side, side).data;
  const white = (x, y) => {
    const i = (y * side + x) * 4;
    return data[i] >= 250 && data[i + 1] >= 250 && data[i + 2] >= 250 && data[i + 3] >= 250;
  };
  const number = (el, a) => Number(el.getAttribute(a) ?? 0);
  const band = svg.querySelector('rect[data-name="masthead"]');
  const bandBottom = (number(band, "y") + number(band, "height")) * scale;
  const bars = [];
  for (const el of svg.querySelectorAll('rect[data-name^="rule-upper-"]')) {
    const left = number(el, "x") * scale;
    const right = (number(el, "x") + number(el, "width")) * scale;
    const top = number(el, "y") * scale;
    const first = Math.ceil(bandBottom);
    const last = Math.floor(top);
    let rows = 0;
    let dirtyAt = null;
    for (let y = first; y < last && dirtyAt === null; y += 1) {
      let clean = true;
      for (let x = Math.ceil(left); x < Math.floor(right); x += 1) {
        if (!white(x, y)) {
          clean = false;
          break;
        }
      }
      if (clean) rows += 1;
      else dirtyAt = y;
    }
    bars.push({
      name: el.getAttribute("data-name"),
      rows,
      dirtyAt,
      // What the exact edges predict, so a row count is read against the
      // geometry rather than against a figure typed beside it.
      predicted: Math.max(0, last - first),
      barTop: Math.round(top * 100) / 100,
      bandBottom: Math.round(bandBottom * 100) / 100,
    });
  }
  return { drawn: Math.round(drawn * 100) / 100, bars };
};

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

/** A page with the catalog arrived, and every page error collected. */
async function openPage() {
  const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto(`${site.base}index.html`, { waitUntil: "load" });
  await page.waitForFunction(() => document.documentElement.dataset.catalog !== undefined, null, {
    timeout: 30000,
  });
  return { context, page, errors };
}

/** Selects a cheatsheet and waits for its composed `svg` to settle. */
async function choose(page, category, slug) {
  await page.selectOption("#category", category);
  await page.selectOption("#example", slug);
  await page.waitForFunction(
    () => Boolean(document.querySelector('#curCheatSheet svg [data-name="title"]')),
    null,
    { timeout: 30000 }
  );
  const signature = () =>
    page.evaluate(() => {
      const svg = document.querySelector("#curCheatSheet svg");
      return `${svg.querySelectorAll("text").length}:${svg.querySelectorAll("image").length}:${
        svg.querySelector('[data-name="title"]')?.getAttribute("font-size")
      }`;
    });
  let last = await signature();
  for (let attempt = 0; attempt < 40; attempt += 1) {
    await page.waitForTimeout(100);
    const now = await signature();
    if (now === last) return;
    last = now;
  }
  throw new Error(`${slug}: the composed svg never settled`);
}

// --- the colour distance the syntax case reads -----------------------------

const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

/** sRGB to CIE Lab, through XYZ on the D65 white point. */
function toLab(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047;
  const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
  const z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}

/** CIE76 distance, the plain Euclidean one in Lab. */
function deltaE(a, b) {
  const [l1, a1, b1] = toLab(a);
  const [l2, a2, b2] = toLab(b);
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2);
}

// ---------------------------------------------------------------------------

// A set whose regions take Markdown draws them once Markdown Flow is loaded,
// as the page loads it, so the Node cases below compose the way it does.
await prepareAccents();

for (const set of SETS) {
  const record = compositionNamed(set.id);
  const { bands, canvas, rules, divisions, brandSlots, panelFreedom, runs } = record.language;
  /**
   * A set drawn in shape C runs its list the height of the sheet beside the
   * title, so the column frames the title band on the rail's side: the near
   * pair of hairlines is not drawn, the title is set between the column and
   * the far pair, and the rail is the list's column. Every other set draws
   * both pairs on a rail of its record's width.
   */
  const shape = record.language.shape;
  const fullList = shape?.list?.full === true;
  const railWidth = shape?.list ? (shape.list.steps + shape.list.pad * 2) * STEP : divisions.spine.width;
  /** Notes that are a Markdown region's own fit rather than a run giving way. */
  const regionFit = (note) =>
    shape?.markdown === true &&
    /^The (opening paragraph|info list|info paragraph|list of footnotes) was stepped down from a \d+ px cap to \d+ px to fit the \d+ by \d+ px its region leaves\.$/.test(note);

  test(`${set.id}: the masthead lockup is drawn inside its band, on the top the record gives it`, { skip }, async () => {
    const { context, page, errors } = await openPage();
    const band = { top: 0, height: bands.masthead.height, canvas };
    const rows = [];
    for (const sheet of set.sheets) {
      await choose(page, sheet.category, sheet.slug);
      const m = await page.evaluate(MEASURE);
      assert.equal(m.masthead.height, bands.masthead.height, `${sheet.slug}: masthead band height`);
      const wordmark = await page.evaluate(INK_OF, {
        run: "wordmark",
        base: ["background", "masthead"],
        ...band,
      });
      assert.ok(wordmark.pixels > 0, `${sheet.slug}: the wordmark drew no ink in the masthead band`);
      const mark = m.hasMark
        ? await page.evaluate(INK_OF, { run: "masthead-mark", base: ["background", "masthead"], ...band })
        : null;

      const top = mark ? Math.min(wordmark.inkTop, mark.inkTop) : wordmark.inkTop;
      const bottom = mark ? Math.max(wordmark.inkBottom, mark.inkBottom) : wordmark.inkBottom;
      rows.push({ slug: sheet.slug, wordmark, mark, top, bottom, below: bands.masthead.height - bottom });

      // Nothing drawn over the trim, and nothing reaching the band below it.
      assert.ok(top > 0, `${sheet.slug}: the lockup's ink starts at row ${top}, on the canvas trim`);
      assert.ok(
        bottom < bands.masthead.height,
        `${sheet.slug}: the lockup's ink reaches ${bottom}, past the masthead band's ${bands.masthead.height}`
      );

      // The cap has to fit the band from wherever the wordmark was set. Where
      // that is, is each composition's own: the fifth set shares the mark's top
      // and the fourth sets its wordmark below the mark, so only the fit is
      // held here and the placement is held per set by the figures above.
      const cap = Math.round(m.wordmark.fontSize * CAP_SHARE_OF_SIZE);
      assert.ok(
        wordmark.inkTop + cap <= bands.masthead.height,
        `${sheet.slug}: a ${cap} px cap from ${wordmark.inkTop} does not fit the ${bands.masthead.height} px band`
      );

      if (mark) {
        // One lockup rather than two marks: a shared top, and no collision.
        assert.ok(
          Math.abs(mark.inkTop - brandSlots.logo.top) <= RASTER_SLACK,
          `${sheet.slug}: the mark's ink tops at ${mark.inkTop}, not the recorded ${brandSlots.logo.top}`
        );
        assert.ok(
          Math.abs(mark.inkBottom - (brandSlots.logo.top + brandSlots.logo.height)) <= RASTER_SLACK,
          `${sheet.slug}: the mark's ink foots at ${mark.inkBottom}, not the recorded ` +
            `${brandSlots.logo.top + brandSlots.logo.height}`
        );
        assert.ok(
          wordmark.inkRight < mark.inkLeft || mark.inkRight < wordmark.inkLeft,
          `${sheet.slug}: the wordmark and the mark overlap horizontally`
        );
      }
    }
    for (const r of rows) {
      console.log(
        `  ${r.slug}: lockup ink ${r.top}..${r.bottom} in a ${bands.masthead.height} px band, ${r.top} px above and ` +
          `${r.below} below; wordmark x ${r.wordmark.inkLeft}..${r.wordmark.inkRight}` +
          (r.mark ? `, mark x ${r.mark.inkLeft}..${r.mark.inkRight}` : ", no mark placed")
      );
    }
    // A masthead stepped down on some sheets of a set and not others is not a set.
    assert.equal(new Set(rows.map((r) => r.top)).size, 1, `${set.id}: the set's lockup tops at more than one row`);
    assert.equal(new Set(rows.map((r) => r.bottom)).size, 1, `${set.id}: the set's lockup foots at more than one row`);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: both hairlines are drawn at the weight and height the record gives them`, { skip }, async () => {
    const { context, page, errors } = await openPage();
    const seen = new Set();
    for (const sheet of set.sheets) {
      await choose(page, sheet.category, sheet.slug);
      const m = await page.evaluate(MEASURE);
      const far = sheet.rail === "right" ? "Left" : "Right";
      const near = sheet.rail === "right" ? "Right" : "Left";
      for (const side of fullList ? [far] : ["Left", "Right"]) {
        for (const name of [`ruleUpper${side}`, `ruleLower${side}`]) assert.ok(m[name], `${sheet.slug}: drew no ${name}`);
      }
      if (fullList) {
        // The column frames the band on the rail's side, so that pair is not drawn.
        assert.equal(m[`ruleUpper${near}`], null, `${sheet.slug}: drew the near upper hairline beside the column`);
        assert.equal(m[`ruleLower${near}`], null, `${sheet.slug}: drew the near lower hairline beside the column`);
        const upper = m[`ruleUpper${far}`];
        const lower = m[`ruleLower${far}`];
        assert.equal(upper.height, rules.upper.height, `${sheet.slug}: the upper hairline's weight`);
        assert.equal(lower.height, rules.lower.height, `${sheet.slug}: the lower hairline's weight`);
        assert.equal(upper.y, rules.upper.y, `${sheet.slug}: the upper hairline's height on the sheet`);
        assert.equal(lower.y, rules.lower.y, `${sheet.slug}: the lower hairline's height on the sheet`);
        assert.equal(upper.width, rules.width, `${sheet.slug}: the hairline's length`);
        assert.equal(far === "Left" ? upper.x : upper.right, far === "Left" ? 0 : canvas, `${sheet.slug}: the far hairline is off the trim`);
        seen.add(`upper ${upper.y}+${upper.height}, lower ${lower.y}+${lower.height}, ${upper.width} long, far side only`);
        continue;
      }
      const upper = m.ruleUpperLeft;
      const lower = m.ruleLowerLeft;
      // The recorded pair, the way up the record has it. Three compositions
      // draw three different pairs, so this is read off the record rather than
      // held to one shape.
      assert.equal(upper.height, rules.upper.height, `${sheet.slug}: the upper hairline's weight`);
      assert.equal(lower.height, rules.lower.height, `${sheet.slug}: the lower hairline's weight`);
      assert.equal(upper.y, rules.upper.y, `${sheet.slug}: the upper hairline's height on the sheet`);
      assert.equal(lower.y, rules.lower.y, `${sheet.slug}: the lower hairline's height on the sheet`);
      assert.equal(upper.width, rules.width, `${sheet.slug}: the hairline's length`);
      // A bar on each trim, the same bar at both.
      assert.equal(m.ruleUpperLeft.x, 0, `${sheet.slug}: the left upper hairline is off the trim`);
      assert.equal(m.ruleUpperRight.right, canvas, `${sheet.slug}: the right upper hairline is off the trim`);
      assert.equal(m.ruleUpperLeft.height, m.ruleUpperRight.height, `${sheet.slug}: the upper pair differ in weight`);
      assert.equal(m.ruleLowerLeft.height, m.ruleLowerRight.height, `${sheet.slug}: the lower pair differ in weight`);
      assert.equal(m.ruleUpperLeft.y, m.ruleUpperRight.y, `${sheet.slug}: the upper pair sit at different heights`);
      assert.equal(m.ruleLowerLeft.y, m.ruleLowerRight.y, `${sheet.slug}: the lower pair sit at different heights`);
      seen.add(`upper ${upper.y}+${upper.height}, lower ${lower.y}+${lower.height}, ${upper.width} long`);
    }
    console.log(`  ${set.id}: ${[...seen].join(" | ")}`);
    assert.equal(seen.size, 1, `${set.id}: the set does not draw one pair of hairlines`);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: the upper bar sits off the masthead band by the paper the record gives it`, { skip }, async () => {
    // The two cases above read the band's bottom edge and the bar's top edge.
    // This one reads the distance between them, which is what decides whether a
    // reader meets a bracket over the title or the dark band's lower lip, and
    // which was the one figure in the head nothing held.
    const wanted = CLEARANCE[set.id];
    assert.notEqual(
      wanted,
      undefined,
      `${set.id}: no clearance is recorded for this set - add it to CLEARANCE with the figure its record claims`
    );
    // The arithmetic first, off the composition itself, so a record that moved
    // fails here rather than in a raster that is harder to read.
    assert.equal(
      rules.upper.y - bands.masthead.height,
      wanted,
      `${set.id}: the record leaves ${rules.upper.y - bands.masthead.height} px over the upper bar, not ${wanted}`
    );

    const { context, page, errors } = await openPage();
    const lines = [];
    for (const width of ["wide", "narrow"]) {
      if (width === "narrow") await page.setViewportSize(NARROW_VIEWPORT);
      for (const sheet of set.sheets) {
        await choose(page, sheet.category, sheet.slug);
        const m = await page.evaluate(MEASURE);
        const upper = [m.ruleUpperLeft, m.ruleUpperRight].filter(Boolean);
        assert.ok(upper.length > 0, `${sheet.slug}: the set draws no upper bar for this case to read`);
        // Every upper bar the set draws is on the same row, whichever trims it
        // draws them on, so one figure answers for the set.
        for (const bar of upper) {
          assert.equal(
            bar.y - m.masthead.bottom,
            wanted,
            `${sheet.slug}: the drawn bar leaves ${bar.y - m.masthead.bottom} px over it, not ${wanted}`
          );
        }

        const read = await page.evaluate(PAPER_OVER_BARS);
        assert.equal(read.bars.length, upper.length, `${sheet.slug}: the raster found a different number of upper bars`);
        for (const bar of read.bars) {
          assert.equal(
            bar.dirtyAt,
            null,
            `${sheet.slug} at ${read.drawn}px: ${bar.name} carries ink at row ${bar.dirtyAt}, between the band's ` +
              `${bar.bandBottom} and the bar's ${bar.barTop}`
          );
          assert.equal(
            bar.rows,
            bar.predicted,
            `${sheet.slug} at ${read.drawn}px: ${bar.rows} rows of paper over ${bar.name} where the exact edges ` +
              `leave room for ${bar.predicted}`
          );
          // A set whose record claims paper over the bar is read in the raster
          // as well as in the arithmetic. Below a quarter step there is no whole
          // row to read at either width, which is the point of the floor.
          if (wanted >= VISIBLE_CLEARANCE[width]) {
            assert.ok(
              bar.rows >= 1,
              `${sheet.slug} at ${read.drawn}px: ${bar.name} is given ${wanted} px of paper and draws ${bar.rows} ` +
                `rows of it, so the bar reads as the band's lower lip`
            );
          }
          if (wanted === 0) {
            assert.equal(
              bar.predicted,
              0,
              `${sheet.slug} at ${read.drawn}px: ${bar.name} is recorded flush and the edges leave ` +
                `${bar.predicted} rows between them`
            );
          }
        }
        lines.push(
          `  ${sheet.slug} at ${read.drawn}px: ` +
            read.bars.map((bar) => `${bar.name} ${bar.rows} row(s) of paper`).join(", ")
        );
      }
    }
    for (const line of lines) console.log(line);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: every accent shape on the paper clears the floor at the narrow width`, { skip }, async () => {
    // The page draws a 3600 px sheet in whatever its column leaves, so a
    // shape's drawn thickness is its sheet thickness at the column's scale -
    // about 1:10 at the narrowest width the page draws a sheet. Measured off a
    // raster on 2026.12.05 at 1:1 device pixels, that is where the accent's
    // thinnest shapes stopped being shapes: `javascript-dom`'s lower pair drew
    // 1.19 px and rastered to `#D8ECFA`, 1.21:1 against the 2.28:1 the azure
    // asks for, and `javascript-elements`' and `javascript-statements`' drew
    // the same 1.19 px at 1.65 and 1.51 against 1.85 and 2.43. The spine and
    // the divider survived, because they are thick; it was the bars that went.
    //
    // The answer is `FLOORS.accentOnPaper`, a thickness rather than a colour,
    // because the accent is deliberately under both contrast floors on paper
    // so that `greenOnWhite` stays live - **The one place the sheets break the
    // site's own rule** in `DESIGN_LANGUAGE.md` - and raising its contrast
    // would kill that substitution. The floor is the artwork's own lower bar,
    // so the eleven are at it rather than under it.
    //
    // Read off the real page at the real width rather than computed from the
    // sheet's own numbers: what a reader gets is the column's scale applied by
    // an engine, and the column is what this is about.
    const { context, page, errors } = await openPage();
    await page.setViewportSize(NARROW_VIEWPORT);
    const thin = [];
    const widths = new Set();
    for (const sheet of set.sheets) {
      await choose(page, sheet.category, sheet.slug);
      const read = await page.evaluate((accent) => {
        const svg = document.querySelector("#curCheatSheet svg");
        const drawn = svg.getBoundingClientRect().width;
        const shapes = [];
        for (const node of svg.querySelectorAll("rect[data-name]")) {
          if ((node.getAttribute("fill") ?? "").toUpperCase() !== accent.toUpperCase()) continue;
          const box = node.getBoundingClientRect();
          shapes.push({
            name: node.getAttribute("data-name"),
            thickness: Math.round(Math.min(box.width, box.height) * 100) / 100,
            sheetThickness: Math.min(
              Number(node.getAttribute("width") ?? 0),
              Number(node.getAttribute("height") ?? 0)
            ),
          });
        }
        return { drawn: Math.round(drawn * 100) / 100, shapes };
      }, compositionNamed(set.id).theme.colors.green);

      widths.add(read.drawn);
      // The scale the floor is judged at, so a change to either the floor or
      // the page's narrow column moves the figure rather than the verdict.
      const floor = (FLOORS.accentOnPaper * read.drawn) / canvas;
      assert.ok(read.shapes.length > 0, `${sheet.slug}: the sheet draws no shape in the set's accent`);
      for (const shape of read.shapes) {
        if (shape.thickness + DRAWN_SLACK < floor) {
          thin.push(
            `${sheet.slug}: ${shape.name} is ${shape.sheetThickness} sheet px, drawn ${shape.thickness} px ` +
              `against the ${floor.toFixed(2)} px the ${FLOORS.accentOnPaper} px floor is at this width`
          );
        }
        // And the record's own figure, which is what the floor is written in.
        assert.ok(
          shape.sheetThickness >= FLOORS.accentOnPaper,
          `${sheet.slug}: ${shape.name} is ${shape.sheetThickness} sheet px, under the ` +
            `${FLOORS.accentOnPaper} px floor`
        );
      }
    }
    assert.deepEqual(thin, [], `${set.id}: an accent shape washes into the paper at the narrow width`);
    // One column width across the set, and it is the one the record names.
    assert.deepEqual([...widths], [NARROW_SHEET], `${set.id}: the narrow column is not the recorded width`);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: a bar flanking the title still rasters to its accent at the narrow width`, { skip }, async () => {
    // The case above holds the thickness; this one holds what the thickness is
    // for. A bar that clears the floor and still rasters to a tint has not
    // answered the reading the floor was written for - the bars washing into
    // the paper on 2026.12.05 - because a reader sees the colour and not the
    // figure.
    //
    // So the bar is rastered at every sub-pixel offset it can land on, and the
    // palest row it ever gives is held against the accent the composition asks
    // for. That is the reading the floor has to survive, and it is the one a
    // change to the page's narrow column would break without touching this
    // file: the floor is written in sheet pixels, so a column narrower than
    // the 356 px the record names scales the same 20 px back under two device
    // rows and the bars go again.
    //
    // One sheet of the set rather than all of them. A bar is the
    // composition's, so every sheet of a set draws the same two, and the case
    // above is the one that walks the set.
    const { context, page, errors } = await openPage();
    await page.setViewportSize(NARROW_VIEWPORT);
    const sheet = set.sheets[0];
    await choose(page, sheet.category, sheet.slug);
    const accent = compositionNamed(set.id).theme.colors.green.toUpperCase();
    const palest = await page.evaluate(
      async ({ accent, offsets, paper }) => {
        const svg = document.querySelector("#curCheatSheet svg");
        const drawn = svg.getBoundingClientRect().width;
        const box = svg.viewBox.baseVal;
        const scale = drawn / box.width;
        const image = new Image();
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error("the composed svg did not raster"));
          image.src =
            "data:image/svg+xml;charset=utf-8," +
            encodeURIComponent(new XMLSerializer().serializeToString(svg));
        });
        const width = Math.round(drawn);
        const height = Math.round((box.height * drawn) / box.width);
        // Only the bars that flank the title, and only where they are drawn on
        // the paper: a bar laid over a masthead is read against that ground
        // rather than this one.
        const bars = [...svg.querySelectorAll("rect[data-name^='rule-']")]
          .filter((node) => (node.getAttribute("fill") ?? "").toUpperCase() === accent)
          .map((node) => ({
            name: node.getAttribute("data-name"),
            x: Number(node.getAttribute("x")),
            y: Number(node.getAttribute("y")),
            w: Number(node.getAttribute("width")),
            h: Number(node.getAttribute("height")),
          }));
        const surface = document.createElement("canvas");
        surface.width = width;
        surface.height = height + 2;
        const ctx = surface.getContext("2d", { willReadFrequently: true });
        const hex = (r, g, b) =>
          "#" + [r, g, b].map((c) => c.toString(16).toUpperCase().padStart(2, "0")).join("");
        const luminance = ([r, g, b]) =>
          [r, g, b]
            .map((c) => {
              const s = c / 255;
              return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
            })
            .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
        const worst = bars.map((bar) => ({ name: bar.name, sheetPx: bar.h, hex: null }));
        for (let step = 0; step < offsets; step += 1) {
          const dy = step / offsets;
          ctx.fillStyle = paper;
          ctx.fillRect(0, 0, surface.width, surface.height);
          ctx.drawImage(image, 0, dy, width, height);
          for (let i = 0; i < bars.length; i += 1) {
            const bar = bars[i];
            const column = Math.round((bar.x + bar.w / 2) * scale);
            const top = bar.y * scale + dy;
            const bottom = (bar.y + bar.h) * scale + dy;
            // The best row of the bar, because a reader reads a bar by the
            // most of it there is; then the worst that best ever gets.
            let best = null;
            for (let row = Math.floor(top); row <= Math.ceil(bottom) - 1; row += 1) {
              const pixel = [...ctx.getImageData(column, row, 1, 1).data].slice(0, 3);
              if (!best || luminance(pixel) < luminance(best)) best = pixel;
            }
            if (worst[i].hex === null || luminance(best) > luminance([...hexOf(worst[i].hex)])) {
              worst[i].hex = hex(...best);
            }
          }
        }
        function hexOf(value) {
          const n = parseInt(value.slice(1), 16);
          return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
        }
        return { drawn: Math.round(drawn * 100) / 100, bars: worst };
      },
      { accent, offsets: SUBPIXEL_OFFSETS, paper: compositionNamed(set.id).theme.colors.white }
    );

    assert.ok(palest.bars.length > 0, `${sheet.slug}: no bar is drawn in the set's accent`);
    for (const bar of palest.bars) {
      const drift = deltaE(bar.hex, accent);
      assert.ok(
        drift <= ACCENT_DRIFT,
        `${sheet.slug}: ${bar.name} is ${bar.sheetPx} sheet px and rasters to ${bar.hex} at its ` +
          `worst offset, ${drift.toFixed(2)} from the accent ${accent} against the ` +
          `${ACCENT_DRIFT} allowed - it reads as a tint rather than as a bar`
      );
    }
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: no title's ink reaches a hairline, and none is set past its measure`, { skip }, async () => {
    const { context, page, errors } = await openPage();
    const band = { top: Math.max(0, bands.heading.y - STEP), canvas };
    band.height = Math.min(canvas, bands.heading.y + bands.heading.height + STEP) - band.top;
    const rows = [];
    for (const sheet of set.sheets) {
      await choose(page, sheet.category, sheet.slug);
      const m = await page.evaluate(MEASURE);
      const ink = await page.evaluate(INK_OF, { run: "title", base: ["background"], ...band });
      assert.ok(ink.pixels > 0, `${sheet.slug}: the title drew no ink`);
      // In shape C the column is the title's near edge, and the far hairline its far one.
      const leftEdge = fullList && sheet.rail !== "right" ? m.spine.right : m.ruleUpperLeft.right;
      const rightEdge = fullList && sheet.rail === "right" ? m.spine.x : m.ruleUpperRight.x;
      const gapLeft = ink.inkLeft - leftEdge;
      const gapRight = rightEdge - ink.inkRight;
      rows.push({ slug: sheet.slug, title: m.title.text, ink, gapLeft, gapRight });

      // The bars are the title's measure, so reaching one is the failure.
      assert.ok(gapLeft > 0, `${sheet.slug}: the title's ink reaches the left hairline (${gapLeft} px)`);
      assert.ok(gapRight > 0, `${sheet.slug}: the title's ink reaches the right hairline (${gapRight} px)`);
      assert.ok(
        ink.inkRight - ink.inkLeft <= rules.measure + SLACK,
        `${sheet.slug}: the title is ${ink.inkRight - ink.inkLeft} px wide, past its ${rules.measure} px measure`
      );
      // Where the two bars sit against the title is each composition's own -
      // the fifth brackets it half a step above the ink and half below the
      // baseline, where the third's lower bar sits above the baseline
      // altogether - so that is held per set by `rules` in the case above
      // rather than asserted as one shape here.
      //
      // The title is set at the cap the record gives it, read off the glyphs.
      //
      // A round capital is drawn slightly over the cap line so that it reads as
      // the same height as a flat one, so a title opening with O, C, G or S
      // tops above the recorded figure by a share of its own cap rather than by
      // a fixed amount. The allowance scales with the cap for that reason: at
      // the third set's 196 px it is three pixels, at the fifth's 154 px two.
      const overshoot = RASTER_SLACK + runs.title.cap * 0.02;
      assert.ok(
        Math.abs(ink.inkTop - runs.title.inkTop) <= overshoot,
        `${sheet.slug}: the title's ink tops at ${ink.inkTop}, not the recorded ${runs.title.inkTop} ` +
          `(allowing ${overshoot.toFixed(2)} px of overshoot)`
      );
    }
    const tightest = rows.reduce((a, b) =>
      Math.min(b.gapLeft, b.gapRight) < Math.min(a.gapLeft, a.gapRight) ? b : a
    );
    console.log(
      `  ${set.id}: tightest gutter ${Math.min(tightest.gapLeft, tightest.gapRight)} px beside ` +
        `"${tightest.title}" on ${tightest.slug}, in a ${rules.measure} px measure`
    );
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: the listing is clear of the rail, and every sheet of the set is one length`, { skip }, async () => {
    const { context, page, errors } = await openPage();
    const rows = [];
    for (const sheet of set.sheets) {
      await choose(page, sheet.category, sheet.slug);
      const m = await page.evaluate(MEASURE);
      const leftmost = Math.min(...m.codes.map((c) => c.x));
      // Measured from the edge the panel starts at: the rail's on a left-hand
      // sheet and the margin's on a right-hand one, where the rail is past the
      // panel's far edge instead.
      const fromRail = sheet.rail === "right" ? m.spine.x - m.panel.right : leftmost - m.spine.right;
      const fromPanel = leftmost - m.panel.x;
      // A blank row draws no `text`, so the rows the page drew are the inked
      // ones and the length is the document's.
      const doc = JSON.parse(readFileSync(join(root, ...sheet.slug.split("/"), "sheet.json"), "utf8"));
      const span = Math.max(...m.codes.map((c) => c.index)) + 1;
      rows.push({ slug: sheet.slug, rail: sheet.rail, rows: doc.code.length, inked: m.codes.length, leftmost, fromRail, fromPanel });

      assert.equal(m.spine.width, railWidth, `${sheet.slug}: the rail's width`);
      assert.equal(span, doc.code.length, `${sheet.slug}: the page drew rows 0..${span - 1} of ${doc.code.length}`);
      if (sheet.rail === "right") {
        assert.ok(
          fromRail >= -SLACK,
          `${sheet.slug}: the panel runs to ${m.panel.right}, into the rail at ${m.spine.x}`
        );
      } else {
        assert.ok(
          fromRail > 0,
          `${sheet.slug}: the listing starts at ${leftmost}, on or left of the rail's edge ${m.spine.right}`
        );
      }
      assert.ok(
        fromPanel >= panelFreedom.leftInset.min - SLACK && fromPanel <= panelFreedom.leftInset.max + SLACK,
        `${sheet.slug}: the leftmost line's inset is ${fromPanel}, outside the set's ` +
          `${panelFreedom.leftInset.min} to ${panelFreedom.leftInset.max}`
      );
    }
    const lengths = new Set(rows.map((r) => r.rows));
    const leftHand = rows.filter((r) => r.rail !== "right");
    console.log(
      `  ${set.id}: ${rows.length} sheets of ${[...lengths].join(", ")} rows, leftmost ink on the ` +
        `${leftHand.length} left-hand sheets ${Math.min(...leftHand.map((r) => r.fromRail))} to ` +
        `${Math.max(...leftHand.map((r) => r.fromRail))} px clear of a ${railWidth} px rail`
    );
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`${set.id}: the drawn footer fits its follow line clear of the mark square`, () => {
    // The page places the brand strip over both, so this is the route a sheet
    // takes where the strip is not drawable - which is every composition in
    // Node, and the one the record's follow line cap describes.
    const rows = [];
    for (const sheet of set.sheets) {
      const doc = JSON.parse(readFileSync(join(root, ...sheet.slug.split("/"), "sheet.json"), "utf8"));
      const { composition, variation } = composeSheet(doc, { seed: doc.seed });
      const byName = new Map();
      for (const el of composition.elements ?? []) if (el.name) byName.set(el.name, el);
      const follow = byName.get("follow-line");
      const mark = byName.get("mark-square");
      assert.ok(follow, `${sheet.slug}: composed no follow line`);
      assert.ok(mark, `${sheet.slug}: composed no mark square`);
      assert.deepEqual(
        variation.notes.filter((note) => !regionFit(note)),
        [],
        `${sheet.slug}: composed with a note, so a run was stepped down`
      );

      const gap = follow.x - (mark.x + mark.width);
      const cap = follow.fontSize * CAP_SHARE_OF_SIZE;
      rows.push({ slug: sheet.slug, text: follow.text, cap, gap });
      assert.ok(gap > 0, `${sheet.slug}: the follow line starts ${gap} px from the mark square, so the two overlap`);
      assert.ok(
        Math.abs(cap - runs.followLine.cap) <= SLACK,
        `${sheet.slug}: the follow line is set at a ${cap.toFixed(2)} px cap, not the recorded ${runs.followLine.cap}`
      );
      assert.equal(follow.x, runs.followLine.left, `${sheet.slug}: the follow line's left`);
    }
    const caps = new Set(rows.map((r) => r.cap.toFixed(2)));
    const texts = new Set(rows.map((r) => r.text));
    console.log(
      `  ${set.id}: "${[...texts][0]}" at a ${[...caps].join(", ")} px cap, ${rows[0].gap} px clear of the mark square`
    );
    assert.equal(caps.size, 1, `${set.id}: the set draws the follow line at ${caps.size} caps`);
    assert.equal(texts.size, 1, `${set.id}: the set draws ${texts.size} different follow lines`);
  });
}

// ---------------------------------------------------------------------------
// ## What a bar pair has to differ by before the record may call it a direction
//
// Case 2 above holds each pair's two heights against the record, and that is
// the whole of what it can hold: a composition that records 20 over 24 and
// draws 20 over 24 passes it. What it cannot ask is whether 20 over 24 is a
// *direction*, which is what three records claimed - *thin over thick*, *thick
// over thin*, *the artwork's own direction inverted* - for a difference of 4 px
// on a page that draws a 3600 px sheet in a 356 px column at its narrowest.
//
// So the floor is derived, recorded and then held here. A drawn row at that
// width is 3600 / 356 = 10.11 sheet px, so the quarter step is the finest
// division of the grid that clears one, and 12 px is the floor. **The bars
// flanking the title, and what a pair has to differ by** in `DESIGN_LANGUAGE.md`
// states it; the two cases below read it back and measure each pair at the
// width the claim is about.

const designLanguage = readFileSync(join(root, "DESIGN_LANGUAGE.md"), "utf8");

/** The floor the record states, read back rather than retyped. */
function recordedMinimum() {
  const found = /\*\*The minimum difference is a quarter step, (\d+) px\.\*\*/.exec(designLanguage);
  assert.ok(found, "DESIGN_LANGUAGE.md no longer states the minimum a bar pair must differ by");
  return Number(found[1]);
}

/**
 * One composition's record section, by the id and title it is headed with.
 *
 * Two compositions draw the recorded pair and have no section of their own, so
 * an id with no heading answers with the record above **Set compositions**,
 * which is where the recorded composition's own prose lives.
 */
function recordOf(id) {
  const { title } = compositionNamed(id);
  const heading = `${id}: ${title.toLowerCase()}`.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const found = new RegExp(`^(#{2,6}) ${heading}\\s*$`, "m").exec(designLanguage);
  if (!found) return designLanguage.slice(0, designLanguage.indexOf("\n## Set compositions\n"));
  const depth = found[1].length;
  const rest = designLanguage.slice(found.index + found[0].length);
  const next = new RegExp(`^#{1,${depth}} `, "m").exec(rest);
  return next ? rest.slice(0, next.index) : rest;
}

const MINIMUM = recordedMinimum();

test("the minimum a bar pair must differ by is the grid division a drawn row needs", () => {
  // Derived rather than chosen, so the figure moves if either the grid or the
  // page's narrowest column does. One drawn row at the narrow width is the
  // canvas over that column, and the floor is the finest division of the step
  // that clears it.
  const row = SHEET_LANGUAGE.canvas / NARROW_SHEET;
  assert.ok(MINIMUM >= row, `the recorded ${MINIMUM} px is under the ${row.toFixed(2)} px a drawn row needs`);
  assert.equal(MINIMUM, STEP / 4, "the recorded minimum is not a quarter step");
  assert.ok(
    STEP / 8 < row,
    `an eighth step is ${STEP / 8} px and clears a ${row.toFixed(2)} px row, so the quarter is not the finest that does`
  );
  console.log(`  a drawn row at ${NARROW_SHEET} px is ${row.toFixed(2)} sheet px; the floor is ${MINIMUM} px`);
});

for (const set of SETS) {
  test(`${set.id}: its bar pair is read as what it draws at the narrow width`, { skip }, async () => {
    const { rules } = compositionNamed(set.id).language;
    const difference = Math.abs(rules.lower.height - rules.upper.height);
    const own = recordOf(set.id);
    // Three readings, and every pair the catalog draws is one of them. The
    // middle one is the correction of 2026.12.08: a pair that differs by
    // something under the floor is a near-matched pair, whichever way round its
    // two figures are, and the record has to call it that.
    const reading = difference === 0 ? "matched" : difference >= MINIMUM ? "a direction" : "near-matched";
    if (reading === "near-matched") {
      assert.ok(
        own.includes("near-matched pair"),
        `${set.id}: its bars differ by ${difference} px, under the ${MINIMUM} px floor, and the record ` +
          "does not call the pair near-matched"
      );
    }

    // Measured at the width the claim is about, because the claim is about what
    // a reader is given rather than about the figures. A pair the record may
    // call a direction has to differ by a whole drawn row there; a pair it may
    // not, has to differ by less than one.
    const { context, page, errors } = await openPage();
    await page.setViewportSize(NARROW_VIEWPORT);
    const seen = [];
    for (const sheet of set.sheets) {
      await choose(page, sheet.category, sheet.slug);
      const read = await page.evaluate((side) => {
        const svg = document.querySelector("#curCheatSheet svg");
        const thickness = (name) => {
          const node = svg.querySelector(`[data-name="${name}"]`);
          return node ? node.getBoundingClientRect().height : null;
        };
        return {
          drawn: Math.round(svg.getBoundingClientRect().width * 100) / 100,
          upper: thickness(`rule-upper-${side}`),
          lower: thickness(`rule-lower-${side}`),
        };
      }, sheet.rail === "right" ? "left" : "right");
      // Shape C draws only the far pair, so the far side is read for every set
      // rather than the left one, which that shape leaves undrawn.
      assert.ok(read.upper !== null && read.lower !== null, `${sheet.slug}: a flanking bar was not drawn`);
      assert.equal(read.drawn, NARROW_SHEET, `${sheet.slug}: the narrow column is not the recorded width`);
      seen.push({ slug: sheet.slug, ...read, apart: Math.abs(read.lower - read.upper) });
    }
    await context.close();

    for (const row of seen) {
      if (reading === "a direction") {
        assert.ok(
          row.apart >= 1 - DRAWN_SLACK,
          `${row.slug}: the record may call this pair a direction and it draws ${row.apart.toFixed(2)} px apart`
        );
      } else {
        assert.ok(
          row.apart < 1,
          `${row.slug}: the pair draws ${row.apart.toFixed(2)} px apart, a whole row, and the record calls it ${reading}`
        );
      }
    }
    console.log(
      `  ${set.id}: ${rules.upper.height} over ${rules.lower.height} sheet px, ${difference} px apart - ${reading}; ` +
        `drawn ${seen[0].upper.toFixed(2)} and ${seen[0].lower.toFixed(2)} px at ${NARROW_SHEET}`
    );
    assert.deepEqual(errors, []);
  });
}

test("every set's six syntax inks are as separable as the sets already drawn", () => {
  // `contrast.mjs` measures every ink against its ground, which is legibility.
  // Nothing measures one ink against another, which is the question a reader
  // asks when a keyword and an identifier sit on the same line.
  //
  // There is no recorded floor for it, so none is invented: the sets are held
  // against each other. A composition whose closest pair is closer than every
  // other composition's closest pair is the one to look at.
  const measured = SETS.map(({ id }) => {
    const syntax = compositionNamed(id).language.syntax;
    const roles = Object.keys(syntax);
    const pairs = [];
    for (let i = 0; i < roles.length; i += 1) {
      for (let j = i + 1; j < roles.length; j += 1) {
        pairs.push({ pair: `${roles[i]}/${roles[j]}`, de: deltaE(syntax[roles[i]], syntax[roles[j]]) });
      }
    }
    pairs.sort((a, b) => a.de - b.de);
    return { id, roles, syntax, closest: pairs[0] };
  });

  for (const m of measured) {
    assert.equal(m.roles.length, 6, `${m.id} carries ${m.roles.length} syntax inks`);
    assert.equal(
      new Set(Object.values(m.syntax).map((h) => h.toUpperCase())).size,
      6,
      `${m.id} draws one ink for two of its six roles`
    );
    console.log(`  ${m.id}: closest pair ${m.closest.pair} at dE ${m.closest.de.toFixed(1)}`);
  }

  // A fifth of the Lab space's useful range, and comfortably under every set
  // drawn so far - so this reports a composition that collapsed two roles into
  // one colour rather than one that merely drew a close pair.
  const FLOOR = 15;
  const tight = measured.filter((m) => m.closest.de < FLOOR);
  assert.deepEqual(
    tight.map((m) => `${m.id} ${m.closest.pair} at dE ${m.closest.de.toFixed(1)}`),
    [],
    `a set's two syntax inks sit under dE ${FLOOR} of each other`
  );
});

test("the catalog holds a set composition for these cases to read", { skip: false }, () => {
  assert.ok(SETS.length > 0, "no sheet of the catalog names a set composition");
  for (const set of SETS) {
    assert.ok(set.sheets.length > 0, `${set.id} is named by no sheet`);
    compositionNamed(set.id);
  }
  console.log(`  ${SETS.map((s) => `${s.id} (${s.sheets.length})`).join(", ")}`);
});
