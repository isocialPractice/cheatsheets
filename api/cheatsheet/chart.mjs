// The chart a cheatsheet places beside its demo's controls, composed in the
// set composition the sheet is drawn in.
//
// ## Why this exists
//
// Nothing else this layer composes ever changes after it is drawn. `composeSheet`
// returns one SVG for one document and the page inserts it once per selection,
// so a figure that illustrates a concept could only ever show one state of it.
// A cheatsheet about a range, a rate or a growth curve wants to show the
// concept *and* a reading of it, and a reading is something a reader moves.
//
// So a document may declare a `chart` - two axes, a name, and where the point
// starts - and the page draws it beside the demo frame. The demo's controls
// send the values they now hold, the page redraws, and the reader sees the
// figure follow the control.
//
// ## What it is not
//
// It is not a plotting library and will not become one. One point on two axes
// is the whole model, because that is what a control pair can say: two sliders
// are two numbers. A second series, a legend or a line of best fit would each
// be a feature with no caller, and `api/cheatsheet/index.mjs` states the rule
// this folder is written under - nothing is added here that a cheatsheet in
// this repository does not draw.
//
// It is also not the demo's picture. The frame is sandboxed with no origin of
// its own, so it cannot reach the page's document and the page does not hand it
// one: what crosses between them is numbers. The chart is the page's element,
// drawn with the page's own copy of this layer, and the demo never sees it.
//
// ## Where the colours come from
//
// The set composition the document names, through `compositionOf`, exactly as
// `composeSheet` takes its own. A chart drawn in the site's palette beside a
// sheet drawn in the set's would read as a second thing on the page rather than
// as part of the sheet, which is the whole reason the figure is composed here
// rather than written as markup in `index.html`.

import { createComposition } from "../napkin-sketch/graphic-design/index.js";

import { compositionOf } from "./compositions.mjs";
import { CHART_SCHEMA } from "./document.mjs";
import { measureRun } from "./faces.mjs";
import { assertValid } from "./schema.mjs";
import { familyCss, SHEET_THEME } from "./theme.mjs";

/**
 * The box a chart is composed in, in composition units.
 *
 * Four by three, and 640 wide because that is a readable figure at the width
 * the page gives it: the demo row splits at the page's own measure, so the
 * chart has about half of a 898 px column on a desktop and the whole of a 356
 * px one on a phone. The markup carries no size - `fragmentFor` takes the
 * width and height attributes off and leaves the `viewBox` - so the units are
 * a drawing grid rather than a pixel size.
 */
export const CHART_BOX = { width: 640, height: 480 };

/**
 * The paper the plot is inset by, per side.
 *
 * The left is the widest because the y axis labels are set outside it; the head
 * holds two rows of type, the figure's name over the y axis's; and the foot
 * holds the x axis's tick labels and then its name.
 */
const PAD = { top: 96, right: 32, bottom: 80, left: 104 };

/**
 * The baselines of the two rows above the plot.
 *
 * Written as baselines rather than derived from {@link PAD}, because a baseline
 * is where the ink sits and the padding is where the plot starts: the first
 * draft derived the y axis's row by subtracting from the padding and put its
 * baseline 6 px from the top of the canvas, which draws the run off the paper.
 */
const HEAD = { label: 36, axis: 76 };

/** The plot area, which is the box less the padding. */
const PLOT = {
  x: PAD.left,
  y: PAD.top,
  width: CHART_BOX.width - PAD.left - PAD.right,
  height: CHART_BOX.height - PAD.top - PAD.bottom,
};

/** How many ticks each axis carries, counting both ends. */
const TICKS = 5;

/** The radius of the plotted point, and the ring drawn under it. */
const POINT = { radius: 14, ring: 26 };

/** Type sizes, as the chart's own figures rather than the sheet's type scale. */
const TYPE = { label: 24, tick: 20, reading: 22 };

/** How small a run of chart type may be stepped before it is left over. */
const TYPE_FLOOR = 14;

/**
 * The size a run is set at so that it fits the room it is given.
 *
 * The same answer `composeSheet` gives a display run that overflows its region:
 * the size gives way and the letterform does not. A chart's runs are a
 * document's own words - a figure's name, an axis's name - so their length is
 * not something this file can fix in advance, and two runs sharing a row is how
 * they collide. Stepped by a pixel at a time because there are four of them and
 * the measure is a sum over characters.
 *
 * @param {string} text
 * @param {number} size The size the chart would like to set it at.
 * @param {number} room The width it has.
 * @returns {number}
 */
function fitted(text, size, room) {
  let at = size;
  while (at > TYPE_FLOOR && measureRun(text, { fontSize: at }) > room) at -= 1;
  return at;
}

/**
 * A value's position along an axis, clamped to the axis it is drawn on.
 *
 * **Clamped rather than refused.** A demo computes its own numbers and may
 * legitimately report one off the end of the axis it was written for - a value
 * that grew past the top is the thing a reader most wants to see - so the point
 * is drawn at the edge it ran off and the reading under the chart still names
 * the number.
 *
 * @param {number} value
 * @param {{ min: number, max: number }} axis
 * @returns {number} A share of the axis, 0 to 1.
 */
export function shareOf(value, axis) {
  if (!Number.isFinite(value)) return 0;
  const span = axis.max - axis.min;
  if (span <= 0) return 0;
  return Math.min(1, Math.max(0, (value - axis.min) / span));
}

/** A tick's value, as the record writes it: whole where it is whole. */
function tickLabel(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

/**
 * Composes a chart.
 *
 * @param {{ label: string, x: { label: string, min: number, max: number }, y: { label: string, min: number, max: number }, point: { x: number, y: number } }} chart
 *   The chart a document declares.
 * @param {{ composition?: string, point?: { x: number, y: number } }} [options]
 *   `composition` is the set composition id the sheet names, as a document
 *   carries it; `point` replaces the declared one, which is what a reading
 *   arriving from a demo is.
 * @returns {{ composition: import('../napkin-sketch/graphic-design/index.js').Composition, point: { x: number, y: number } }}
 */
export function composeChart(chart, options = {}) {
  assertValid(chart, CHART_SCHEMA);
  const theme = compositionOf({ composition: options.composition })?.theme ?? SHEET_THEME;
  const { colors, syntax } = theme;
  const fontFamily = familyCss(theme.stack.family);

  const point = {
    x: Number.isFinite(options.point?.x) ? options.point.x : chart.point.x,
    y: Number.isFinite(options.point?.y) ? options.point.y : chart.point.y,
  };

  const composition = createComposition({
    width: CHART_BOX.width,
    height: CHART_BOX.height,
    background: colors.navy,
    title: chart.label,
    id: "cheatsheet-chart",
  });

  /**
   * One run of chart type, which is never the accent and never on the paper.
   *
   * `room` is the width the run has to itself. Where it is given, the size is
   * stepped down until the run fits, per {@link fitted}; the tick labels pass
   * none, because their width is the axis's own figures and the padding is set
   * for them.
   */
  const write = (name, x, y, text, size, align, room) => {
    const fontSize = room === undefined ? size : fitted(text, size, room);
    composition.text({ name, x, y, text, align, fontFamily, fontSize, fill: syntax.plain });
  };

  composition.rect({
    name: "plot",
    x: PLOT.x,
    y: PLOT.y,
    width: PLOT.width,
    height: PLOT.height,
    fill: "none",
    stroke: syntax.comment,
    strokeWidth: 2,
  });

  for (let at = 0; at < TICKS; at += 1) {
    const share = at / (TICKS - 1);
    // The gridlines are the comment ink, which is the one role of a panel that
    // is already a middle tone on every ground this catalog draws.
    const x = PLOT.x + share * PLOT.width;
    const y = PLOT.y + PLOT.height - share * PLOT.height;
    if (at > 0) {
      composition.line({
        name: `grid-x-${at}`,
        x1: x,
        y1: PLOT.y,
        x2: x,
        y2: PLOT.y + PLOT.height,
        stroke: syntax.comment,
        strokeWidth: 1,
      });
      composition.line({
        name: `grid-y-${at}`,
        x1: PLOT.x,
        y1: y,
        x2: PLOT.x + PLOT.width,
        y2: y,
        stroke: syntax.comment,
        strokeWidth: 1,
      });
    }
    write(
      `tick-x-${at}`,
      x,
      PLOT.y + PLOT.height + TYPE.tick + 8,
      tickLabel(chart.x.min + share * (chart.x.max - chart.x.min)),
      TYPE.tick,
      "center"
    );
    write(
      `tick-y-${at}`,
      PLOT.x - 12,
      y + TYPE.tick / 3,
      tickLabel(chart.y.min + share * (chart.y.max - chart.y.min)),
      TYPE.tick,
      "right"
    );
  }

  // Three rows of type and no two of them sharing one, except the pair at the
  // foot - which is the axes' own names, each given half the plot's width so
  // the two cannot meet however a document words them. The figure's name heads
  // the chart; the reading sits under it on the right, where the eye goes for a
  // current value; and each axis is named at the end a reader reads it from.
  write("chart-label", PLOT.x, HEAD.label, chart.label, TYPE.label, "left", PLOT.width);
  write("axis-y", PLOT.x, CHART_BOX.height - 20, `y: ${chart.y.label}`, TYPE.reading, "left", PLOT.width / 2);
  write(
    "axis-x",
    PLOT.x + PLOT.width,
    CHART_BOX.height - 20,
    `x: ${chart.x.label}`,
    TYPE.reading,
    "right",
    PLOT.width / 2
  );

  const at = {
    x: PLOT.x + shareOf(point.x, chart.x) * PLOT.width,
    y: PLOT.y + PLOT.height - shareOf(point.y, chart.y) * PLOT.height,
  };
  // The ring is drawn first and in the accent at a hairline, so the point reads
  // as a reading rather than as a dot somebody left on the paper. Both are
  // shapes and neither is type, which is why the accent may carry them on a
  // ground it would not be allowed to set text on.
  composition.circle({
    name: "point-ring",
    cx: at.x,
    cy: at.y,
    r: POINT.ring,
    fill: "none",
    stroke: colors.green,
    strokeWidth: 2,
  });
  composition.circle({ name: "point", cx: at.x, cy: at.y, r: POINT.radius, fill: colors.green });
  write(
    "point-reading",
    PLOT.x + PLOT.width,
    HEAD.axis,
    `${chart.x.label} ${tickLabel(point.x)}, ${chart.y.label} ${tickLabel(point.y)}`,
    TYPE.reading,
    "right",
    PLOT.width
  );

  return { composition, point };
}
