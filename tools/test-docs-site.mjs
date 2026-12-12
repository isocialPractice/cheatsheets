// Dependency free checks over the documentation site in `docs/`.
//
// **Why a test and not a convention.** The documentation moved out of
// `README.md` on 2026.11.08 into hand written pages - thirteen then, fourteen
// since 2026.12.12 - and the menu that
// reaches them is static markup repeated on every one of them. That repetition
// is deliberate - it is what lets the whole site read with JavaScript off - and
// it is exactly the shape that drifts: a page added to the menu on every page
// but one is invisible to whoever is reading that one.
//
// So the menu is held byte for byte across the pages, in both directions: every
// entry names a file that exists, and every file is named by an entry. The same
// for the links out of the prose, which are relative and therefore resolve
// locally, and for the links the README points back at the site with.
//
// The contrast cases are the ones `tools/test-contrast.mjs` performs over
// `index.html`, measured again over `docs/docs.css` because the site grew two
// grounds the app page does not have: a code surface per theme, which carries
// body ink, an accent link and a one pixel border. Nothing here restates a
// color - the tokens are read out of the stylesheet and cross checked against
// the tables in `DESIGN_LANGUAGE.md`, so a token edited to a failing value and
// a color in neither document both fail rather than pass quietly.
//
// Run with: node --test tools/test-docs-site.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, posix } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const docs = join(root, "docs");

const read = (...parts) => readFileSync(join(root, ...parts), "utf8");

const PAGES = readdirSync(docs)
  .filter((name) => name.endsWith(".html"))
  .sort();
const SOURCE = new Map(PAGES.map((name) => [name, read("docs", name)]));

/**
 * A page with its code examples blanked out, for the two link cases.
 *
 * Both of those scan the raw source for `href="..."` and `src="..."`, which is
 * what keeps them dependency free - and what made them wrong the first time a
 * page documented markup that carries one. `docs/generating-from-a-site.html`
 * shows what a carried `<img src="badge.svg">` is rewritten to, escaped inside
 * a `<pre>`, and the scan read it as a link to a file beside the page.
 *
 * Blanked rather than skipped so that every offset after an example still lines
 * up with the source, and so an example is never mistaken for a link: nothing
 * on this site links from inside a listing, and a listing is the one place a
 * documentation page writes somebody else's markup.
 */
const prose = (html) => html.replace(/<pre[\s\S]*?<\/pre>/g, (block) => block.replace(/[^\n]/g, " "));

const PROSE = new Map(PAGES.map((name) => [name, prose(SOURCE.get(name))]));

// The menu is one element with a known id, so it is lifted by its boundaries
// rather than parsed. `aria-current` is the one attribute a page writes into
// its own copy, so comparing copies means normalising it away first.
function menuOf(html) {
  const opens = html.indexOf('<nav id="docs-menu"');
  assert.notEqual(opens, -1, "the page carries no menu");
  const closes = html.indexOf("</nav>", opens);
  assert.notEqual(closes, -1, "the page's menu is not closed");
  return html.slice(opens, closes + "</nav>".length);
}

const normalise = (menu) => menu.replace(/ aria-current="page"/g, "");

test("there are pages to check at all", () => {
  assert.ok(PAGES.length > 1, `docs/ holds ${PAGES.length} pages`);
  assert.ok(PAGES.includes("index.html"), "docs/ has no index.html to arrive at");
});

test("every page carries the same menu, to the byte", () => {
  const first = normalise(menuOf(SOURCE.get("index.html")));
  for (const [name, html] of SOURCE) {
    assert.equal(
      normalise(menuOf(html)),
      first,
      `the menu in docs/${name} is not the one docs/index.html carries`
    );
  }
});

test("a page marks itself in the menu, and marks nothing else", () => {
  for (const [name, html] of SOURCE) {
    const marked = [...menuOf(html).matchAll(/<a aria-current="page" href="([^"]+)"/g)];
    assert.equal(marked.length, 1, `docs/${name} marks ${marked.length} menu entries as current`);
    assert.equal(
      marked[0][1],
      name,
      `docs/${name} marks "${marked[0][1]}" as the page being read`
    );
  }
});

test("every menu entry names a page that exists, and every page is in the menu", () => {
  const entries = [...menuOf(SOURCE.get("index.html")).matchAll(/href="([^"]+\.html)"/g)]
    .map(([, href]) => href)
    .filter((href) => !href.startsWith("../"));
  for (const href of entries) {
    assert.ok(existsSync(join(docs, href)), `the menu links docs/${href}, which does not exist`);
  }
  for (const name of PAGES) {
    assert.ok(entries.includes(name), `docs/${name} is not reachable from the menu`);
  }
});

test("the menu reaches the page the site documents", () => {
  const menu = menuOf(SOURCE.get("index.html"));
  assert.match(menu, /href="\.\.\/index\.html"/, "the menu does not link back to the example page");
});

test("every relative link resolves to a file in the repository", () => {
  for (const [name, html] of PROSE) {
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|#)/.test(href)) continue;
      const [path] = href.split("#");
      if (!path) continue;
      const resolved = posix.normalize(posix.join("docs", path));
      assert.ok(
        existsSync(join(root, resolved)),
        `docs/${name} links "${href}", which resolves to ${resolved} and is not there`
      );
    }
  }
});

test("every fragment a page links to is an id that page carries", () => {
  for (const [name, html] of PROSE) {
    for (const [, href] of html.matchAll(/href="(#[^"]+)"/g)) {
      const id = href.slice(1);
      assert.match(
        SOURCE.get(name),
        new RegExp(`id="${id}"`),
        `docs/${name} links "${href}", and carries no element with that id`
      );
    }
  }
});

test("every page is a document a reader can get into", () => {
  for (const [name, html] of SOURCE) {
    assert.match(html, /<html\s+lang="en"\s*>/, `docs/${name} declares no language`);
    assert.match(
      html,
      /<meta\s+name="viewport"\s+content="width=device-width,\s*initial-scale=1"\s*>/,
      `docs/${name} carries no viewport meta tag, so it does not read on a phone`
    );
    assert.match(
      html,
      /<link\s+rel="stylesheet"\s+href="docs\.css"\s*>/,
      `docs/${name} loads no stylesheet`
    );
    assert.match(html, /<title>[^<]+<\/title>/, `docs/${name} has no title`);
    assert.match(html, /<main id="content">/, `docs/${name} has no main element to skip to`);
    // Thirteen menu entries stand between the top of the document and the
    // text, so the first thing in the tab order is the way past them.
    assert.match(
      html,
      /<a class="skip" href="#content">/,
      `docs/${name} offers no way past the menu for a reader arriving by keyboard`
    );
    assert.equal((html.match(/<h1>/g) || []).length, 1, `docs/${name} has other than one h1`);
  }
});

// The structural half of the found issue of 2026.11.13, which the browser cases
// in `tools/test-docs-pages-browser.mjs` measure the result of. It is here as
// well as there because the two answer different questions and only one of them
// runs on a bare clone: a width is a layout result and needs an engine, while
// *is the table in a box at all* is text, and a table added to a page without
// one is the way this comes back. The containment was moved off the `<table>`
// and onto a wrapper on 2026.11.14, for the reason `BLOCK_STYLE` in
// `tools/cheatsheet-site.mjs` records at length: a table at `display: block` is
// not a table box, so its rows are laid out in an anonymous one that shrinks to
// fit and the declared `width: 100%` never reaches the columns.
test("every table on the site sits in a box that scrolls, and the table is left a table", () => {
  let counted = 0;
  for (const [name, html] of SOURCE) {
    const opens = [...html.matchAll(/<table(?=[\s>])/g)];
    counted += opens.length;
    for (const open of opens) {
      // The wrapper is written on the line in front of the table and nothing
      // else is allowed between them, so a table that gained one is the only
      // thing this matches.
      assert.match(
        html.slice(0, open.index),
        /<div class="table-scroll" tabindex="0">\s*$/,
        `docs/${name} carries a <table> that is not wrapped in a focusable div.table-scroll`
      );
    }
    assert.equal(
      (html.match(/<div class="table-scroll"/g) || []).length,
      opens.length,
      `docs/${name} has other than one box per table`
    );
  }
  assert.ok(counted > 0, "the site carries no table at all, so nothing was checked");

  // And the stylesheet puts the containment on the box rather than on the
  // table, which is the defect itself rather than a consequence of it.
  const sheet = read("docs", "docs.css");
  const rule = /(^|\})\s*table\s*\{([^}]*)\}/m.exec(sheet);
  assert.ok(rule, "docs/docs.css carries no rule for table at all");
  assert.doesNotMatch(
    rule[2],
    /display\s*:\s*block/,
    "docs/docs.css takes every table out of the table formatting context again"
  );
  assert.doesNotMatch(
    rule[2],
    /overflow-x\s*:/,
    "docs/docs.css asks a table box to scroll, which it cannot - the box around it does"
  );
  assert.match(
    sheet,
    /\.table-scroll\s*\{[^}]*overflow-x\s*:\s*auto/,
    "docs/docs.css gives div.table-scroll nothing to scroll with"
  );
});

test("nothing on the site needs a script to be read", () => {
  // The menu is fixed above the breakpoint and the top of the document below
  // it, which is what removes the need for a collapse and with it the only
  // reason the site had to load anything.
  for (const [name, html] of SOURCE) {
    assert.doesNotMatch(html, /<script/, `docs/${name} loads a script`);
    assert.doesNotMatch(html, /\son\w+="/, `docs/${name} carries an inline event handler`);
  }
});

test("the README points at pages that exist, and names the two short records", () => {
  const readme = read("README.md");
  const linked = [
    ...readme.matchAll(/https:\/\/isocialpractice\.github\.io\/cheatsheets\/docs\/([\w-]+\.html)/g),
  ].map(([, name]) => name);
  assert.ok(linked.length > 0, "README.md links no documentation page at all");
  for (const name of linked) {
    assert.ok(existsSync(join(docs, name)), `README.md links docs/${name}, which does not exist`);
  }
  assert.ok(linked.includes("index.html"), "README.md does not link the documentation's entry page");

  // The two the site carries but the README reaches as files instead, because
  // a reader on github.com gets them rendered and a reader on the site gets
  // the page.
  for (const file of ["QUICKSTART.md", "CHEATSHEET.md"]) {
    assert.ok(existsSync(join(root, file)), `${file} is not in the repository`);
    assert.ok(readme.includes(`(${file})`), `README.md does not link ${file}`);
  }
});

// A decision recorded in one document and in nothing a person running the tool
// ever sees is a decision nobody finds, which is what the item asking for this
// one said. So the record and the two pointers at it are held together: the
// section is in the document, and both tools' `--help` names it.
test("where a generated folder is published is recorded, and both tools point at it", async () => {
  const source = SOURCE.get("generating-from-a-site.html");
  assert.ok(source !== undefined, "the page that documents the site tooling is gone");
  // Wrapped where the file wraps, so a phrase is matched as the sentence reads
  // rather than as the line happens to break.
  const page = source.replace(/\s+/g, " ");
  const heading = "Where the generated folder is published";
  assert.ok(page.includes(`>${heading}</h2>`), `the page does not carry the "${heading}" section`);
  // Both ways named, so the section cannot be edited down to one of them and
  // still read as the decision it is.
  for (const way of ["a section of an existing site", "a site of its own"]) {
    assert.ok(page.includes(way), `the section does not name ${way}`);
  }
  // And the check it says is checkable, which is the half that stops the rule
  // being advice.
  assert.ok(page.includes("grep -r "), "the section does not say how to check a folder is portable");

  for (const tool of ["cheatsheet-site.mjs", "cheatsheet-data.mjs"]) {
    const { USAGE } = await import(`./${tool}`);
    assert.ok(USAGE.includes(heading), `${tool} --help does not name the rule`);
    assert.ok(
      USAGE.includes("docs/generating-from-a-site.html"),
      `${tool} --help does not say where the rule is written`
    );
  }
});

// The front door's own job: a section whose detail moved to a page says so in
// its heading, rather than leaving a reader to find the menu.
test("every level 2 heading in the README is a link to the site", () => {
  for (const [, heading] of read("README.md").matchAll(/^## (.+)$/gm)) {
    assert.match(
      heading,
      /^\[[^\]]+\]\(https:\/\/isocialpractice\.github\.io\/cheatsheets\/docs\/[\w-]+\.html\)$/,
      `the README heading "${heading}" does not link its page on the site`
    );
  }
});

// WCAG 2.1 relative luminance and contrast ratio, from the definitions rather
// than from a table, as `tools/test-contrast.mjs` reads them.
function channel(eightBit) {
  const c = eightBit / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`not a six digit hex color: ${hex}`);
  const n = parseInt(match[1], 16);
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
}

function ratio(a, b) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

const CSS = read("docs", "docs.css").replace(/\/\*[\s\S]*?\*\//g, "");
const DARK_OPENS = "@media (prefers-color-scheme: dark)";

// The custom properties in force per theme. Dark is light with the dark query
// written over it, which is what the cascade does.
function tokensFrom(source) {
  const found = {};
  for (const [, name, value] of source.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    found[name] = value.trim();
  }
  return found;
}

// The dark query holds one `:root` block and nothing else, so the query's own
// closing brace is the second one at the start of a line.
function darkRoot(source) {
  const query = source.slice(source.indexOf(DARK_OPENS));
  const root = query.slice(query.indexOf(":root"));
  return root.slice(0, root.indexOf("}"));
}

const LIGHT = tokensFrom(CSS.slice(0, CSS.indexOf(DARK_OPENS)));
const DARK = { ...LIGHT, ...tokensFrom(darkRoot(CSS)) };

const PAIRS = [
  { what: "body text", fg: "--text", bg: "--page", floor: 4.5 },
  { what: "secondary text", fg: "--text-secondary", bg: "--page", floor: 4.5 },
  { what: "a link", fg: "--accent", bg: "--page", floor: 4.5 },
  { what: "a boundary", fg: "--border", bg: "--page", floor: 3 },
  { what: "a listing", fg: "--text", bg: "--code", floor: 4.5 },
  { what: "a link inside a code span", fg: "--accent", bg: "--code", floor: 4.5 },
  { what: "a listing's border", fg: "--border", bg: "--code", floor: 3 },
  // The brand green, which draws every heading and the menu's group labels,
  // held on both grounds so a heading that ever lands on a listing's surface
  // is already measured.
  { what: "a heading", fg: "--brand-green", bg: "--page", floor: 4.5 },
  { what: "a menu group label", fg: "--brand-green", bg: "--page", floor: 4.5 },
  { what: "the brand green on the code surface", fg: "--brand-green", bg: "--code", floor: 4.5 },
  // The menu's head: its title is drawn in the page ground on a block of the
  // body ink, and the block's edge is the same two against the page.
  { what: "the menu's title on its block", fg: "--page", bg: "--text", floor: 4.5 },
  { what: "the edge of the menu title's block", fg: "--text", bg: "--page", floor: 3 },
  // The block's rail is a brand green fill against the page, and the page is
  // what a reader sees its edge against.
  { what: "the rail on the menu title's block", fg: "--brand-green", bg: "--page", floor: 3 },
];

for (const [theme, tokens] of Object.entries({ light: LIGHT, dark: DARK })) {
  for (const pair of PAIRS) {
    test(`${theme}: ${pair.what} clears ${pair.floor}:1`, () => {
      const fg = tokens[pair.fg];
      const bg = tokens[pair.bg];
      assert.ok(fg, `the ${theme} theme declares no ${pair.fg}`);
      assert.ok(bg, `the ${theme} theme declares no ${pair.bg}`);
      const measured = ratio(fg, bg);
      assert.ok(
        measured >= pair.floor,
        `${pair.what} is ${fg} on ${bg}, which is ${measured.toFixed(2)}:1 and ` +
          `under the ${pair.floor}:1 floor`
      );
    });
  }
}

test("every color in the site's stylesheet is one the design language records", () => {
  const declared = new Set(
    [...CSS.matchAll(/#[0-9a-fA-F]{6}\b/g)].map(([hex]) => hex.toUpperCase())
  );
  assert.ok(declared.size > 0, "the stylesheet declares no colors at all");
  const recorded = new Set(
    [...read("DESIGN_LANGUAGE.md").matchAll(/`(#[0-9a-fA-F]{6})`/g)].map(([, hex]) =>
      hex.toUpperCase()
    )
  );
  for (const hex of declared) {
    assert.ok(
      recorded.has(hex),
      `${hex} is in docs/docs.css but in no table in DESIGN_LANGUAGE.md`
    );
  }
});

test("the tokens the site shares with the app page carry the app page's values", () => {
  // One record, two stylesheets. A color corrected in `index.html` and not here
  // would leave the site a theme of its own that nothing says it has.
  const page = read("index.html");
  const style = page
    .slice(page.indexOf("<style>") + "<style>".length, page.indexOf("</style>"))
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const pageLight = tokensFrom(style.slice(0, style.indexOf(DARK_OPENS)));
  const pageThemes = {
    light: pageLight,
    dark: { ...pageLight, ...tokensFrom(darkRoot(style)) },
  };
  // `--accent` is the one shared name the site draws in values of its own: a
  // page of prose gives its green to the headings, so its links take a pale
  // accent, while the app page keeps the green the sheets it frames are drawn
  // in. The case below holds the site's values to the record instead.
  const shared = [
    "--page",
    "--text",
    "--text-secondary",
    "--border",
    "--font",
    "--space-1",
    "--space-2",
    "--space-3",
    "--space-4",
    "--radius",
  ];
  for (const [theme, tokens] of Object.entries({ light: LIGHT, dark: DARK })) {
    for (const name of shared) {
      assert.ok(tokens[name], `the site's ${theme} theme declares no ${name}`);
      assert.equal(
        tokens[name],
        pageThemes[theme][name],
        `${name} is "${tokens[name]}" on the site and "${pageThemes[theme][name]}" on the ` +
          `app page, in the ${theme} theme`
      );
    }
  }
});

test("the tokens the site draws in values of its own are the values its record states", () => {
  // Read off the token table under **The documentation site**, so a value
  // moved in the stylesheet and not in the record, or the other way round,
  // fails here rather than leaving the two to disagree.
  const record = read("DESIGN_LANGUAGE.md");
  const opens = record.indexOf("\n## The documentation site\n");
  assert.notEqual(opens, -1, "DESIGN_LANGUAGE.md has no The documentation site section");
  const section = record.slice(opens, record.indexOf("\n## ", opens + 1));
  for (const name of ["--accent", "--brand-green", "--code"]) {
    const row = new RegExp("^\\| `" + name + "` \\| `(#[0-9A-F]{6})` \\| `(#[0-9A-F]{6})` \\|", "m").exec(section);
    assert.ok(row, `the documentation site's token table has no row for ${name}`);
    assert.equal(LIGHT[name]?.toUpperCase(), row[1], `${name} on light`);
    assert.equal(DARK[name]?.toUpperCase(), row[2], `${name} on dark`);
  }
});

test("every heading level and the menu's group labels draw in the brand green", () => {
  // Read off the stylesheet's rules rather than a page, because the pages use
  // three heading levels and the rule is written for all six.
  const rules = [...CSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
    selectors: selector.split(",").map((one) => one.trim()),
    body,
  }));
  const drawnIn = (selector) =>
    rules.some((rule) => rule.selectors.includes(selector) && /(^|[;\s])color:\s*var\(--brand-green\)/.test(rule.body));
  for (const selector of ["h1", "h2", "h3", "h4", "h5", "h6", "nav.menu p.menu-group"]) {
    assert.ok(drawnIn(selector), `${selector} is not drawn in --brand-green`);
  }
});

// The heading scale, read off the stylesheet's own rules. Every level is sized
// here, so the user agent chooses nothing: left to it the three deeper levels
// came out at 16px, 13.28px and 10.72px.
const HEADING_LEVELS = ["h1", "h2", "h3", "h4", "h5", "h6"];

/** One heading level's own rule, by its selector standing alone. */
function headingRule(level) {
  const found = new RegExp("(?:^|\\})\\s*" + level + "\\s*\\{([^{}]*)\\}", "m").exec(CSS);
  assert.ok(found, `the stylesheet has no ${level} rule of its own`);
  return found[1];
}

const BODY_REM = 1;

test("every heading level is sized by the stylesheet, and none below the body size", () => {
  const sizes = [];
  for (const level of HEADING_LEVELS) {
    const body = headingRule(level);
    const size = /font-size:\s*([\d.]+)rem/.exec(body);
    assert.ok(size, `${level} declares no font-size, so the user agent picks one`);
    const rem = Number(size[1]);
    assert.ok(
      rem >= BODY_REM,
      `${level} is ${rem}rem, under the ${BODY_REM}rem body size - a heading smaller than its own prose`
    );
    assert.match(body, /line-height:\s*[\d.]+/, `${level} declares no line-height`);
    assert.match(
      body,
      /margin:\s*(?:0|var\(--space-\d\))\s+0\s+var\(--space-\d\)/,
      `${level}'s margin pair is not a step above and a step below`
    );
    sizes.push({ level, rem });
  }
  // And the six descend, so a deeper level never reads as a shallower one.
  for (let i = 1; i < sizes.length; i += 1) {
    assert.ok(
      sizes[i].rem < sizes[i - 1].rem,
      `${sizes[i].level} is ${sizes[i].rem}rem against ${sizes[i - 1].level}'s ${sizes[i - 1].rem}rem`
    );
  }
});

test("the heading scale is the one its record states", () => {
  // Read off the table under **The documentation site**, the way the token
  // values above are, so a size moved in one and not the other fails here.
  const record = read("DESIGN_LANGUAGE.md");
  const opens = record.indexOf("\n## The documentation site\n");
  const section = record.slice(opens, record.indexOf("\n## ", opens + 1));
  for (const level of HEADING_LEVELS) {
    const row = new RegExp(
      "^\\| `" + level + "` \\| ([\\d.]+)rem, \\d+px \\| ([\\d.]+) \\| (0|`space-\\d`) \\| `space-\\d` \\|",
      "m"
    ).exec(section);
    assert.ok(row, `the heading scale table has no row for ${level}`);
    const body = headingRule(level);
    assert.equal(/font-size:\s*([\d.]+)rem/.exec(body)[1], row[1], `${level} size`);
    assert.equal(/line-height:\s*([\d.]+)/.exec(body)[1], row[2], `${level} line height`);
  }
});

// ## The colour distances the record states
//
// `DESIGN_LANGUAGE.md` and `docs/docs.css` both say how far a token is from
// the theme's brand green by CIEDE2000, and until 2026.12.06 nothing in the
// repository could compute one: the only colour difference it held is the
// CIE76 in `tools/test-set-composition-bands-browser.mjs`, which is a
// different metric and a different number. So the figures were quoted rather
// than measured, and one of them was wrong - the dark `--text-secondary` is
// 18.4 from the green, nearer than the accent's 30.0, while the comment above
// the dark block said the accent left the headings the only green on the page.
//
// Implemented here rather than in `api/cheatsheet/` because it measures the
// site's stylesheet, which is what this file is for, and the sheets measure
// contrast rather than distance. `CIEDE2000_CASES` below is the Sharma, Wu and
// Dalal (2005) test data, so the function is held to the standard rather than
// to itself.

/** sRGB to CIE Lab on the D65 white point. */
function toLab(hex) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  assert.ok(match, `not a six digit hex color: ${hex}`);
  const n = parseInt(match[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(channel);
  const x = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) / 0.9504559;
  const y = r * 0.2126729 + g * 0.7151522 + b * 0.072175;
  const z = (r * 0.0193339 + g * 0.119192 + b * 0.9503041) / 1.0890578;
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (841 / 108) * t + 4 / 29);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}

/** CIEDE2000, with every weighting factor at 1. */
function ciede2000Lab([l1, a1, b1], [l2, a2, b2]) {
  const rad = Math.PI / 180;
  const deg = 180 / Math.PI;
  const c1 = Math.hypot(a1, b1);
  const c2 = Math.hypot(a2, b2);
  const cBar = (c1 + c2) / 2;
  const g = 0.5 * (1 - Math.sqrt(cBar ** 7 / (cBar ** 7 + 25 ** 7)));
  const ap1 = (1 + g) * a1;
  const ap2 = (1 + g) * a2;
  const cp1 = Math.hypot(ap1, b1);
  const cp2 = Math.hypot(ap2, b2);
  const hueOf = (b, ap) => {
    if (b === 0 && ap === 0) return 0;
    const h = Math.atan2(b, ap) * deg;
    return h < 0 ? h + 360 : h;
  };
  const hp1 = hueOf(b1, ap1);
  const hp2 = hueOf(b2, ap2);
  const dL = l2 - l1;
  const dC = cp2 - cp1;
  let dhp = 0;
  if (cp1 * cp2 !== 0) {
    dhp = hp2 - hp1;
    if (dhp > 180) dhp -= 360;
    else if (dhp < -180) dhp += 360;
  }
  const dH = 2 * Math.sqrt(cp1 * cp2) * Math.sin((dhp * rad) / 2);
  const lBar = (l1 + l2) / 2;
  const cpBar = (cp1 + cp2) / 2;
  let hpBar = hp1 + hp2;
  if (cp1 * cp2 !== 0) {
    if (Math.abs(hp1 - hp2) > 180) hpBar = hp1 + hp2 < 360 ? hpBar + 360 : hpBar - 360;
    hpBar /= 2;
  }
  const t =
    1 -
    0.17 * Math.cos((hpBar - 30) * rad) +
    0.24 * Math.cos(2 * hpBar * rad) +
    0.32 * Math.cos((3 * hpBar + 6) * rad) -
    0.2 * Math.cos((4 * hpBar - 63) * rad);
  const dTheta = 30 * Math.exp(-(((hpBar - 275) / 25) ** 2));
  const rc = 2 * Math.sqrt(cpBar ** 7 / (cpBar ** 7 + 25 ** 7));
  const sl = 1 + (0.015 * (lBar - 50) ** 2) / Math.sqrt(20 + (lBar - 50) ** 2);
  const sc = 1 + 0.045 * cpBar;
  const sh = 1 + 0.015 * cpBar * t;
  const rt = -Math.sin(2 * dTheta * rad) * rc;
  return Math.sqrt((dL / sl) ** 2 + (dC / sc) ** 2 + (dH / sh) ** 2 + rt * (dC / sc) * (dH / sh));
}

const distance = (a, b) => ciede2000Lab(toLab(a), toLab(b));

/** Lab pair and expected difference, from the Sharma, Wu and Dalal test data. */
const CIEDE2000_CASES = [
  [[50, 2.6772, -79.7751], [50, 0, -82.7485], 2.0425],
  [[50, 3.1571, -77.2803], [50, 0, -82.7485], 2.8615],
  [[50, 2.8361, -74.02], [50, 0, -82.7485], 3.4412],
  [[50, -1.3802, -84.2814], [50, 0, -82.7485], 1.0],
  [[50, -0.9009, -85.5211], [50, 0, -82.7485], 1.0],
  [[50, 0, 0], [50, -1, 2], 2.3669],
  [[50, 2.49, -0.001], [50, -2.49, 0.0009], 7.1792],
  [[50, 2.49, -0.001], [50, -2.49, 0.0011], 7.2195],
  [[50, -0.001, 2.49], [50, 0.0009, -2.49], 4.8045],
  [[50, 2.5, 0], [50, 0, -2.5], 4.3065],
  [[50, 2.5, 0], [73, 25, -18], 27.1492],
  [[50, 2.5, 0], [61, -5, 29], 22.8977],
  [[50, 2.5, 0], [56, -27, -3], 31.903],
  [[50, 2.5, 0], [58, 24, 15], 19.4535],
  [[50, 2.5, 0], [50, 3.1736, 0.5854], 1.0],
  [[60.2574, -34.0099, 36.2677], [60.4626, -34.1751, 39.4387], 1.2644],
  [[2.0776, 0.0795, -1.135], [0.9033, -0.0636, -0.5514], 0.9082],
];

test("the colour difference this file measures with is CIEDE2000", () => {
  for (const [a, b, want] of CIEDE2000_CASES) {
    const got = ciede2000Lab(a, b);
    assert.ok(
      Math.abs(got - want) < 0.0001,
      `Lab ${a.join(", ")} to ${b.join(", ")} is ${got.toFixed(4)} and the standard says ${want}`
    );
  }
});

test("the green's neighbours are the record's, nearest first, in both themes", () => {
  // The table under **The documentation site**, measured from the tokens
  // rather than compared with a figure typed twice. The ordering is what the
  // record claims and the point of the table: on light the accent is nearest
  // and no other token is a green, and on dark `--text-secondary` is nearer
  // still, so the dark page carries two greens.
  const record = read("DESIGN_LANGUAGE.md");
  const opens = record.indexOf("\n## The documentation site\n");
  const section = record.slice(opens, record.indexOf("\n## ", opens + 1));
  const rows = [
    ...section.matchAll(
      /^\| `(--[\w-]+)` `(#[0-9A-F]{6})` \| ([\d.]+) \| `(--[\w-]+)` `(#[0-9A-F]{6})` \| ([\d.]+) \|$/gm
    ),
  ];
  assert.equal(rows.length, 6, "the neighbour table holds a row per token");
  for (const [theme, tokens, at] of [
    ["light", LIGHT, 1],
    ["dark", DARK, 4],
  ]) {
    const green = tokens["--brand-green"];
    let previous = 0;
    for (const row of rows) {
      const name = row[at];
      const hex = row[at + 1];
      const stated = Number(row[at + 2]);
      assert.equal(
        tokens[name]?.toUpperCase(),
        hex,
        `${theme}: the table reads ${name} as ${hex} and the stylesheet draws it ${tokens[name]}`
      );
      const measured = distance(hex, green);
      assert.equal(
        Number(measured.toFixed(1)),
        stated,
        `${theme}: ${name} is ${measured.toFixed(3)} from ${green} and the record says ${stated}`
      );
      assert.ok(
        measured >= previous,
        `${theme}: ${name} at ${measured.toFixed(1)} is nearer the green than the row above it`
      );
      previous = measured;
    }
  }
});

test("the figures in the stylesheet's dark comment are the tokens' own", () => {
  // The comment above the dark block names four distances and two contrast
  // ratios. Each is read out of it and measured, so a token moved without the
  // comment fails here rather than leaving the file describing an older page.
  const comment = /\/\*([\s\S]*?)\*\/\s*@media \(prefers-color-scheme: dark\)/.exec(
    read("docs", "docs.css")
  );
  assert.ok(comment, "docs.css has no comment above its dark block");
  const said = comment[1];
  /** Rounded the way the comment writes it, so the two can be compared. */
  const holds = (measured, pattern, places) => {
    const found = pattern.exec(said);
    assert.ok(found, `the comment states no figure matching ${pattern}`);
    const says = Number(found[1]);
    const to = (value) => Number(value.toFixed(places));
    assert.equal(
      to(measured),
      says,
      `the comment says ${says} where the tokens measure ${measured.toFixed(places + 2)}: ${pattern}`
    );
  };
  holds(distance(DARK["--accent"], DARK["--brand-green"]), /([\d.]+) from the green by CIEDE2000/, 1);
  holds(distance(DARK["--text-secondary"], DARK["--brand-green"]), /sits\s+([\d.]+) from #4CAF50/, 1);
  holds(distance(LIGHT["--text-secondary"], LIGHT["--brand-green"]), /a violet-blue ([\d.]+) away/, 1);
  holds(distance(LIGHT["--accent"], LIGHT["--brand-green"]), /the accent at ([\d.]+)\s/, 1);
  holds(ratio(DARK["--text-secondary"], DARK["--page"]), /is ([\d.]+):1 on the\s+dark page/, 2);
  holds(ratio(DARK["--brand-green"], DARK["--page"]), /#4CAF50\s+reaches ([\d.]+):1/, 2);
});

test("the spacing tokens are whole multiples of the 8px step", () => {
  const spacing = Object.entries(LIGHT).filter(([name]) => name.startsWith("--space-"));
  assert.equal(spacing.length, 4, "expected four spacing tokens");
  for (const [name, value] of spacing) {
    const px = Number(/^(\d+)px$/.exec(value)?.[1]);
    assert.ok(Number.isFinite(px), `${name} is "${value}", which is not a pixel length`);
    assert.equal(px % 8, 0, `${name} is ${px}px, which is not on the 8px step`);
    assert.equal(px / 8, Number(name.slice("--space-".length)));
  }
});

test("the menu is fixed where there is room for one", () => {
  // "Always fixed in position" is the rule the site is built to. Below the
  // breakpoint the menu is the top of the document instead, and the fixed
  // anchor in the corner is what keeps it reachable from a long page.
  const wide = CSS.slice(CSS.indexOf("@media (min-width: 900px)"));
  assert.match(
    wide,
    /nav\.menu\s*\{[^}]*position:\s*fixed/,
    "the menu is not fixed on a wide screen"
  );
  assert.match(
    wide,
    /nav\.menu\s*\{[^}]*overflow-y:\s*auto/,
    "the fixed menu cannot scroll past the fold"
  );
  assert.match(
    CSS,
    /a\.contents\s*\{[^}]*position:\s*fixed/,
    "nothing fixed puts a narrow reader back at the menu"
  );
  assert.match(
    wide,
    /a\.contents\s*\{[^}]*display:\s*none/,
    "the narrow screen's anchor is still drawn beside a fixed menu"
  );
});

// The two records the instructions ask for are files in the repository and
// pages on the site, which is two copies of one text. Holding the listings
// equal is what stops one being corrected and the other not.
for (const [markdown, page] of [
  ["QUICKSTART.md", "quickstart.html"],
  ["CHEATSHEET.md", "cheatsheet.html"],
]) {
  test(`${markdown} and docs/${page} carry the same listings`, () => {
    const fenced = [...read(markdown).matchAll(/```[\w]*\n([\s\S]*?)```/g)].map(([, body]) =>
      body.replace(/\s+$/, "")
    );
    const unescape = (text) =>
      text
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&");
    const blocks = [
      ...read("docs", page).matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g),
    ].map(([, body]) => unescape(body).replace(/\s+$/, ""));
    assert.deepEqual(
      blocks,
      fenced,
      `the listings in ${markdown} and docs/${page} have gone out of step`
    );
  });
}
