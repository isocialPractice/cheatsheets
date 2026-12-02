// Markdown regions: a composition shape's text regions set as napkin-sketch's
// Markdown Flow rather than as plain runs.
//
// ## Placed whole
//
// The drawing surface has no Markdown text element. A region's Markdown is
// drawn whole by `drawMarkdown`, from the vendored `markdown` entry, as an SVG
// page the region's width wide, and placed in the region the way the masthead
// mark is placed: `placeBrand` with a vector asset. The words stay `<text>`,
// one run per styled stretch, so a sheet stays searchable and readable by a
// screen reader. That is route (a) of the `cheatsheets-markdown-flow` round,
// released in napkin-sketch `1.2.0`, which keeps a placed SVG's text runs as
// text and takes a caller's measure, inks and code face.
//
// ## Measured in the sheet's face
//
// Markdown Flow breaks lines with the measure it is handed, and places every
// styled run of a line at the width the run before it measured. So the
// measure is the sheet's own ruler, {@link drawnWidth} on the committed
// advances and pairs, and bold runs are measured on the bold table: a strong
// run measured at the regular advances would leave a gap after it. Italic
// advances equal the upright ones on this stack.
//
// A line's ascent is its em box above the baseline, the size less the
// descender, which is where Markdown Flow anchors the top of a line. Set at
// the cap height instead, the first line's round letters and accents rise past
// the page's top edge, and a placed vector cuts what leaves its box.
//
// ## Fitted like every region
//
// The page is given a width and no height, so Markdown Flow fits the page's
// height to the text. The size steps down from where the region's role starts
// until that height fits the region, never under the display floor; a region
// still over at the floor is reported and not placed, since `placeBrand` does
// not clip. A lower size is a smaller cap, and the cap is what the steps are
// counted in, as they are for a plain region.
//
// ## The inks are the theme's
//
// | Markdown ink | Theme role |
// | --- | --- |
// | text, headings, quotes | the region's own ink: `heading` |
// | inline code and the list markers, links | `greenOnWhite`, on the region's ground |
// | the rule under headings 1 and 2 | `green`, the rail and the divider |
// | a code block's panel | `navy`, the code panel's ground |
// | a code block's characters | the `syntax` roles, through {@link ACCENT_ROLE_ROLES} |
//
// Markdown Flow draws a list's markers in the inline code ink, as `•` runs, so
// the inline code ink has to read on the paper; that is why it is the green
// the design language nominates for text on a light ground rather than the
// code panel's white on a chip.

import { ACCENT_ROLE_ROLES, markdownFlow } from "./accents.mjs";
import { SHEET_BOLD_FACE, SHEET_FACE, drawnWidth, measureRun, sizeForCap } from "./faces.mjs";

/** A font style Markdown Flow names that is set in the bold face. */
const BOLD = /bold|black|heavy/i;

/**
 * How Markdown Flow measures a region's text: in the sheet's face.
 *
 * `exact` is false: the widths are the committed table's, not a browser's
 * own, so the drawing does not pin each character where the layout put it.
 *
 * @type {{ id: string, exact: boolean, smallCaps: boolean, width(text: string, font: { style: string, size: number, kerning: boolean }): number, extent(font: { size: number }): { ascent: number, descent: number } }}
 */
export const SHEET_MEASURE = {
  id: "cheatsheet-sheet-stack",
  exact: false,
  smallCaps: false,
  width(text, font) {
    const face = BOLD.test(font.style) ? SHEET_BOLD_FACE : SHEET_FACE;
    const options = { fontSize: font.size, face };
    return font.kerning === false ? measureRun(text, options) : drawnWidth(text, options);
  },
  extent(font) {
    const descent = (font.size * SHEET_FACE.descender) / SHEET_FACE.unitsPerEm;
    return { ascent: font.size - descent, descent };
  },
};

/**
 * The inks a region's Markdown is drawn in, from the theme.
 *
 * @param {import('./theme.mjs').SheetTheme} theme
 * @param {string} ink The region's own ink.
 * @param {string} ground The region's ground.
 */
export function markdownInks(theme, ink, ground) {
  const { colors, syntax } = theme;
  return {
    text: ink,
    heading: ink,
    quote: ink,
    rule: colors.green,
    code: colors.greenOnWhite,
    codeHighlight: ground,
    link: colors.greenOnWhite,
    panel: colors.navy,
    codeText: syntax.plain,
    codeColors: Object.fromEntries(
      Object.entries(ACCENT_ROLE_ROLES).map(([role, sheetRole]) => [role, syntax[sheetRole]])
    ),
  };
}

/**
 * The pairings of ink and ground a region's Markdown draws, for the contrast
 * report: the text inks on the region's ground, and a code block's on its
 * panel.
 *
 * @param {string} name The region's slot name.
 * @param {ReturnType<typeof markdownInks>} inks
 * @param {string} ground
 * @returns {{ name: string, ink: string, ground: string }[]}
 */
export function markdownPairings(name, inks, ground) {
  const onGround = ["text", "heading", "quote", "code", "link"].map((role) => ({
    name: `${name}-markdown-${role}`,
    ink: inks[role],
    ground,
  }));
  const onPanel = [
    { name: `${name}-markdown-code-block`, ink: inks.codeText, ground: inks.panel },
    ...[...new Set(Object.values(inks.codeColors))].map((ink, index) => ({
      name: `${name}-markdown-code-block-${index}`,
      ink,
      ground: inks.panel,
    })),
  ];
  return [...onGround, ...onPanel];
}

/**
 * A region's data as one Markdown text: a string as it is, and a list of items
 * as a Markdown list, bulleted or numbered.
 *
 * @param {string | string[]} value
 * @param {'square' | 'number' | undefined} marker What a plain region would set before each item.
 * @returns {string}
 */
export function markdownSource(value, marker) {
  if (typeof value === "string") return value;
  return value.map((item, index) => (marker === "number" ? `${index + 1}. ${item}` : `- ${item}`)).join("\n");
}

/**
 * Whether Markdown Flow is loaded in this process: `prepareAccents` loads it,
 * with the accent reader, from the same entry.
 */
export function markdownReady() {
  return markdownFlow() !== null;
}

/** The most lines one item of a list given as items may take, as a plain list's may. */
export const MARKDOWN_ITEM_LINES = 2;

/**
 * Sets a region's Markdown at the largest cap that fits it.
 *
 * Counts in whole caps from `startCap` down to `floor`, by halving, since a
 * smaller size never sets a taller page. Returns the setting at the floor,
 * with `fits` false, when even that is too tall.
 *
 * **A list given as items keeps a plain list's rule**: every item takes at
 * most {@link MARKDOWN_ITEM_LINES} lines. Without it the fit fills the column
 * by setting short items large, in three lines each and louder than the
 * subtitle. Each item is set on its own page and held to the height of an
 * item of exactly that many lines, broken by hard line breaks, at the same
 * size.
 *
 * @param {object} options
 * @param {string} options.source The region's Markdown.
 * @param {number} options.width The region's width, which the page takes.
 * @param {number} options.height The region's height, which the page has to fit.
 * @param {number} options.startCap Where the fitting starts: the region's role.
 * @param {number} options.floor The display floor, which it never goes under.
 * @param {string} options.fontFamily The sheet's stack, as CSS.
 * @param {ReturnType<typeof markdownInks>} options.inks
 * @param {string[]} [options.items] The items `source` was made of, where it is a list given as items.
 * @param {import('./faces.mjs').Face} [options.face] What a cap is a share of.
 * @returns {{ cap: number, size: number, fits: boolean, height: number, svg: string, diagnostics: { code: string, message: string }[] } | null}
 *   Null when Markdown Flow is not loaded.
 */
export function setMarkdown({ source, width, height, startCap, floor, fontFamily, inks, items, face = SHEET_FACE }) {
  const flow = markdownFlow();
  if (!flow) return null;
  const page = `---\npage: ${width}\nbackground: none\nfont: ${fontFamily}\n---\n`;
  const optionsAt = (cap) => ({
    size: sizeForCap(cap, face),
    margin: 0,
    measure: SHEET_MEASURE,
    inks,
    codeFont: fontFamily,
  });
  const pageHeight = (text, cap) => flow.markdownScript(page + text, optionsAt(cap)).page.height;
  const heights = new Map();
  const heightAt = (cap) => {
    if (!heights.has(cap)) heights.set(cap, pageHeight(source, cap));
    return heights.get(cap);
  };
  // An item of exactly the most lines allowed, in the list's own marker: a
  // hard break is two spaces at a line's end, and the next line is indented
  // under the item's text.
  const marker = items && /^\d+\.\s/.test(source) ? "1." : "-";
  const probe = `${marker} x${`  \n${" ".repeat(marker.length + 1)}x`.repeat(MARKDOWN_ITEM_LINES - 1)}`;
  const itemsFit = (cap) => {
    if (!items) return true;
    const most = pageHeight(probe, cap);
    return items.every((item) => pageHeight(`${marker} ${item}`, cap) <= most);
  };
  const fits = new Map();
  const fitsAt = (cap) => {
    if (!fits.has(cap)) fits.set(cap, heightAt(cap) <= height && itemsFit(cap));
    return fits.get(cap);
  };
  const start = Math.round(startCap);
  let cap = start;
  if (!fitsAt(start)) {
    // The largest cap in (floor, start) that fits, or the floor.
    let low = floor;
    let high = start;
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (fitsAt(middle)) low = middle;
      else high = middle;
    }
    cap = low;
  }
  const drawn = flow.drawMarkdown(page + source, optionsAt(cap));
  return {
    cap,
    size: sizeForCap(cap, face),
    fits: fitsAt(cap),
    height: heightAt(cap),
    svg: drawn.svg,
    diagnostics: drawn.diagnostics.map(({ code, message }) => ({ code, message })),
  };
}
