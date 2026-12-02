// The eight shape fixtures under `fixtures/shapes/`, drawn in a real engine.
//
// `tools/test-sheet-shapes.mjs` places every region and holds every line to its
// paper by the advance table, in Node. What only an engine can say is where the
// glyphs actually landed in the face it drew them in, so this composes each
// fixture through the page's own module, writes the SVG into the page as the
// page writes a sheet, and reads every run back with `getBBox`:
//
// - every line of every region - the info list, the info paragraph, the
//   opening paragraph and the footnotes - inside the paper it is set on,
//   ascenders and descenders included;
// - shape D's lockup with the mark first and its footer's mark on the rail's
//   side, drawn with the brand assets the page draws with;
// - no two lines of a region sharing a row of ink;
// - every line of code inside the panel, clear of the rail on whichever side
//   the fixture names;
// - and no page error while doing it.
//
// Skipped with the reason where Playwright is absent, as every browser file in
// this repository is, so the suite still passes on a bare clone.
//
// Run with: node --test tools/test-sheet-shapes-browser.mjs
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const FIXTURES = readdirSync(join(root, "fixtures", "shapes"))
  .filter((name) => name.endsWith(".json"))
  .sort();

/** A pixel of slack, for a box an engine rounded on its way out. */
const SLACK = 1;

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
        // Not installed at this base.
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
  ".png": "image/png",
  ".ico": "image/vnd.microsoft.icon",
};

// Serve the repository, and only the repository.
function serveRepository() {
  const server = createServer(async (request, response) => {
    const requested = decodeURIComponent(request.url.split("?")[0]);
    const file = join(root, requested === "/" ? "index.html" : requested);
    if (!file.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    try {
      const body = await readFile(file);
      response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve({ server, base: `http://127.0.0.1:${server.address().port}/` }));
  });
}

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

/**
 * Composes a fixture through the page's own module and reads every run back.
 *
 * Run in the page, so the module, the face and the engine are the page's.
 */
const DRAW = async (file) => {
  const api = await import("/api/cheatsheet/index.mjs");
  const { fetchSheetBrand } = await import("/api/cheatsheet/brand.mjs");
  const brand = await fetchSheetBrand();
  const doc = await (await fetch(`/fixtures/shapes/${file}`)).json();
  const { composition, variation } = api.composeSheet(doc, { seed: doc.seed, brand });
  const holder = document.createElement("div");
  holder.style.cssText = "position: absolute; left: 0; top: 0; width: 900px";
  holder.innerHTML = composition.toSVG();
  document.body.append(holder);
  const svg = holder.querySelector("svg");
  const rect = (name) => {
    const el = svg.querySelector(`rect[data-name="${name}"]`);
    if (!el) return null;
    const read = (a) => Number(el.getAttribute(a));
    return { x: read("x"), y: read("y"), width: read("width"), height: read("height") };
  };
  const ink = (prefix) =>
    [...svg.querySelectorAll("text[data-name]")]
      .filter((el) => el.getAttribute("data-name").startsWith(prefix))
      .map((el) => {
        const box = el.getBBox();
        return { name: el.getAttribute("data-name"), x: box.x, y: box.y, right: box.x + box.width, bottom: box.y + box.height };
      });
  const at = (name) => svg.querySelector(`[data-name="${name}"]`)?.getBoundingClientRect();
  const svgBox = svg.getBoundingClientRect();
  const toSheet = (box) => (box ? (box.left - svgBox.left) * (3600 / svgBox.width) : null);
  const read = {
    composition: doc.composition,
    rail: doc.rail ?? "left",
    spine: rect("spine"),
    panel: rect("code-panel"),
    regions: {
      "info list": { paper: rect("info-list-ground"), lines: ink("info-list-"), filled: doc.infoList !== undefined },
      "info paragraph": { paper: rect("info-paragraph-ground"), lines: ink("info-paragraph-"), filled: doc.infoParagraph !== undefined },
      "opening paragraph": { paper: rect("opening-paragraph-ground"), lines: ink("opening-paragraph-"), filled: doc.openingParagraph !== undefined },
      footnotes: { paper: rect("footnotes-ground"), lines: ink("footnotes-"), filled: doc.footnotes !== undefined },
    },
    markSquare: rect("mark-square"),
    strip: Boolean(svg.querySelector('[data-name="footer-lockup"]')),
    mastheadMarkX: toSheet(at("masthead-mark")),
    wordmarkX: toSheet(at("wordmark")),
    code: ink("code-"),
    notes: variation.notes,
    runsFit: variation.runsFit,
    contrastHolds: variation.contrastHolds,
  };
  holder.remove();
  return read;
};

test("every shape fixture draws clean in a real engine", { skip }, async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto(site.base);
  assert.equal(FIXTURES.length, 8, "the eight fixtures");
  for (const file of FIXTURES) {
    const m = await page.evaluate(DRAW, file);
    assert.ok(m.runsFit, `${file}: ${m.notes.join(" ")}`);
    assert.ok(m.contrastHolds, `${file}: a pairing is under its floor`);
    const inside = (line, paper, what) => {
      assert.ok(line.x >= paper.x - SLACK, `${file}: ${line.name} starts at ${line.x}, left of its ${what} at ${paper.x}`);
      assert.ok(line.right <= paper.x + paper.width + SLACK, `${file}: ${line.name} ends at ${line.right}, past its ${what}`);
      assert.ok(line.y >= paper.y - SLACK, `${file}: ${line.name} rises to ${line.y}, above its ${what} at ${paper.y}`);
      assert.ok(line.bottom <= paper.y + paper.height + SLACK, `${file}: ${line.name} hangs to ${line.bottom}, below its ${what}`);
    };
    const apart = (lines, what) => {
      const rows = [...lines].sort((a, b) => a.y - b.y);
      for (let i = 0; i + 1 < rows.length; i += 1) {
        assert.ok(rows[i].bottom <= rows[i + 1].y + SLACK, `${file}: two lines of the ${what} share a row of ink`);
      }
    };
    for (const [what, region] of Object.entries(m.regions)) {
      if (!region.filled) {
        assert.equal(region.lines.length, 0, `${file}: the ${what} is not drawn when it is not filled`);
        continue;
      }
      assert.ok(region.paper && region.lines.length > 0, `${file}: the ${what} is drawn`);
      for (const line of region.lines) inside(line, region.paper, `${what}'s paper`);
      apart(region.lines.filter((line) => !/-mark-/.test(line.name)), what);
    }
    // Shape D: the mark leads the lockup, and the footer's mark takes the rail's side.
    if (m.composition === "shape-d") {
      assert.ok(m.mastheadMarkX < m.wordmarkX, `${file}: the masthead's mark comes first`);
      if (m.rail === "right") {
        assert.equal(m.strip, false, `${file}: a right-hand mark draws its footer rather than the strip`);
        assert.equal(m.markSquare.x + m.markSquare.width, 3600, `${file}: the mark square sits at the right trim`);
      } else {
        assert.equal(m.strip, true, `${file}: a left-hand mark places the strip`);
      }
    } else {
      assert.ok(m.mastheadMarkX > m.wordmarkX, `${file}: the masthead's wordmark comes first`);
    }
    // The code keeps to the panel and clear of the rail, on the fixture's side.
    for (const line of m.code) inside(line, m.panel, "panel");
    if (m.rail === "right") {
      assert.ok(m.panel.x + m.panel.width <= m.spine.x + SLACK, `${file}: the panel runs into the rail`);
    } else {
      assert.ok(m.panel.x >= m.spine.x + m.spine.width - SLACK, `${file}: the panel starts inside the rail`);
    }
  }
  assert.deepEqual(errors, []);
  await page.close();
});
