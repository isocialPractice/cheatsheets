// The set compositions: one design per batch of cheatsheets, named by the
// sheets that are drawn in it.
//
// ## What a set is, and why it has a composition of its own
//
// A **set** is the cheatsheets one batch makes for one subject. The eleven
// `javaScriptArrays` sheets are a set; the seventeen `html-css` sheets another;
// the nine of **General JavaScript Overview** and **JS Dates** a third. The
// repository is maintained under a standing rule that every new set is drawn in
// a design of its own - its own layout, type treatment and colour - rather than
// in the one the set before it used, so a reader meeting two sets side by side
// can tell which batch each belongs to before reading a word of either.
//
// Until this file landed there was nowhere to put that. `composeSheet` took a
// `theme` and a `layout` from its **caller**, and the two callers that matter
// pass neither: `index.html` composes whatever `sheet.json` it fetched, and
// `tools/cheatsheet.mjs --all` composes every sheet in the catalog by the same
// path. So a design could be handed to one sheet from a command line and to no
// sheet from the page, which is the opposite of what a *set* needs - a design
// every sheet of the batch carries wherever it is drawn.
//
// A sheet therefore names its composition in its own document, as
// `composition`, and this file is what that name resolves to.
//
// ## Each one is a design language record, not a theme and a layout
//
// The obvious shape would be a theme object beside a layout object. It is the
// wrong one, and `theme.mjs` and `layout.mjs` both say why in their own words:
// `SHEET_THEME` is `themeFrom(SHEET_LANGUAGE)` and `SHEET_LAYOUT` is
// `layoutFor(SHEET_LANGUAGE)`, each **derived** from the record rather than
// typed out beside it, so a figure cannot be edited in one and left in the
// other.
//
// A set composition is held the same way: the entry carries a design language
// record, and its theme and its layout are derived from that one record by the
// two functions the defaults are derived by. The consequence worth having is
// that a composition cannot be internally inconsistent. A band moved in the
// record moves the row, the slots on it and the runs placed against it
// together, because there is one statement of where that band is.
//
// ## The first two are the recorded composition, and that is history
//
// `javascript-arrays` and `html-css` both resolve to `SHEET_LANGUAGE` - the
// same theme, the same layout, the same everything. They are in the record
// anyway, and they are not padding.
//
// The rule asks each set for a design of its own; what the repository can say
// about a set is what it was *actually drawn in*, and both of those were drawn
// before there was any way to name a composition at all. Recording them as the
// recorded composition is the true answer. Leaving them out would make the
// record read as though the third set were the first ever composed, and it
// would leave nothing for `tools/test-set-compositions.mjs` to hold the third
// against - the one check that matters here is that a new set's composition is
// not one an earlier set already used, and that check needs the earlier sets.
//
// It also keeps the committed documents honest. Twenty-eight `sheet.json` files
// name no composition, and they draw exactly what they drew before this file
// existed: a document naming nothing composes through the recorded theme and
// the recorded layout, which is what {@link compositionOf} returning
// `undefined` means. Nothing was retro-fitted onto a finished sheet, because
// re-drawing seventeen published sheets in a design chosen for a different
// batch is not a correction - it is a different set.
//
// ## What a composition may move, and what it may not
//
// It may move anything a design language record holds that the theme or the
// layout reads: the palette and the six syntax inks, the type scale, the grid's
// bands and divisions, the rules that flank the title, the runs' baselines, the
// insets, the mark square, the brand slots, and the panel's freedoms.
//
// It may not move `floors`. The three floors in `language.mjs` are each derived
// from a figure measured off the artwork - a step of cap height, the cap the
// minimum measured spacing yields, the least filled panel of the eleven - and
// they bound what any seed may do to any sheet. A set that lowered them would
// be a set permitted to be unreadable, which is not a design decision. So every
// entry here carries the recorded `floors`, and a composition that wants a
// roomier panel states a roomier `panelFreedom` instead, which is the figure
// that means what it sounds like.
import { FLOORS, INSETS, MARK_SQUARE, SHEET_LANGUAGE, STEP } from "./language.mjs";
import { SHEET_THEME, themeFrom } from "./theme.mjs";
import { SHEET_LAYOUT, layoutFor, railed } from "./layout.mjs";
import { SHEET_FACE, TYPE_ROLES } from "./faces.mjs";
import { FOOTER_LINKS } from "./brand.mjs";
import { drawnShape, shaped, RECORDED_IN, RECORDED_IN_MARKDOWN, SHAPE_REGIONS, SHAPES } from "./shapes.mjs";

/**
 * A design every sheet of one batch is drawn in.
 *
 * @typedef {object} SetComposition
 * @property {string} id What a document names it by.
 * @property {string} title What a reader calls it.
 * @property {string} set The batch it was drawn for.
 * @property {string} drawn The date the set was composed, `YYYY.MM.DD`.
 * @property {typeof SHEET_LANGUAGE} language The record both halves derive from.
 * @property {import('./theme.mjs').SheetTheme} theme
 * @property {import('./layout.mjs').SheetLayout} layout
 * @property {RailSide} right The same composition with its rail on the right.
 */

/**
 * One side of a composition's rail: the record mirrored, and the layout it
 * derives. The theme is the same on both sides, so it is not repeated here.
 *
 * @typedef {object} RailSide
 * @property {typeof SHEET_LANGUAGE} language
 * @property {import('./layout.mjs').SheetLayout} layout
 */

/**
 * A record's right-hand side, derived once.
 *
 * @param {typeof SHEET_LANGUAGE} language
 * @param {string} name The left-hand layout's name, which the right-hand one extends.
 * @returns {RailSide}
 */
function rightOf(language, name) {
  const mirrored = railed(language, "right");
  return { language: mirrored, layout: layoutFor(mirrored, { name: `${name}-rail-right` }) };
}

/** The recorded composition with its rail on the right, which the two recorded sets share. */
const RECORDED_RIGHT = rightOf(SHEET_LANGUAGE, SHEET_LAYOUT.name);

/**
 * The anchor every type figure of the third composition is a multiple of.
 *
 * The recorded scale runs masthead 220, follow line 154, title 141, lead-in
 * 112, and the lead-in is the one of the four this file keeps: it is the body
 * of a sheet, it is the smallest, and re-anchoring the scale on anything else
 * would move the one size a reader reads most of.
 */
const ANCHOR_CAP = TYPE_ROLES.leadIn.cap;

/**
 * Where a role of a composition's scale takes its stem share and its weight
 * from, which for every role but one is the measured role of its own name.
 *
 * **The one is `subtitle`, and the artwork is why there is no role for it.**
 * **The faces** in `DESIGN_LANGUAGE.md` measured four cap heights off the
 * eleven sheets - 220, 154, 141 and 112 - and found the subtitle and the
 * lead-in set at the fourth of them, "the same size as each other, cap for cap
 * and stem for stem". So {@link TYPE_ROLES} holds four entries and not five,
 * `tools/test-sheet-faces.mjs` holds it to exactly those four caps, and a fifth
 * entry duplicating the lead-in would be a measurement nobody took.
 *
 * What a composition may still do is set the sheet's own subtitle apart from the
 * standing lead-in, which is what the fourth and the eleventh do from
 * 2026.12.20. The cap is the composition's to choose; the stem share and the
 * weight are the face's, and on this run they are the lead-in's own - the
 * artwork sets both at one weight and the finding was about size and not about
 * letterform. Hence the fallback rather than a role: the figure that moves is
 * written down per composition, and the two that do not stay read off the
 * record.
 *
 * @param {string} role
 * @returns {import('./faces.mjs').TypeRole}
 */
const roleMetrics = (role) => TYPE_ROLES[role] ?? TYPE_ROLES.leadIn;

/**
 * The factor each role of the third composition's scale takes the anchor at.
 *
 * **The title leads it, which is the treatment.** The recorded scale is led by
 * the masthead at 220 - the brand wordmark is the largest thing on an original
 * sheet, and the sheet's own title is third - and that is right for artwork
 * read one sheet at a time. This set is read three to a row on a profile grid,
 * per the Instagram rule the repository is maintained under, where what has to
 * carry at a thumbnail's size is which cheatsheet a tile is. So the title takes
 * the top of the scale and the masthead comes down to second.
 */
const THIRD_FACTORS = { leadIn: 1, followLine: 1.25, masthead: 1.5, title: 1.75 };

/**
 * The third composition's type scale: the anchor at the four factors above.
 *
 * Every cap is the anchor times its factor and every stem is that cap times the
 * share the recorded role already carries, so nothing here is a figure chosen
 * rather than derived. The weights are the recorded weights: a weight is a
 * property of the face, and moving one would be a claim about the stack this
 * composition has not measured.
 */
const THIRD_SCALE = Object.fromEntries(
  Object.entries(THIRD_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The face's descent as a share of the cap it is set at.
 *
 * Both figures are the committed face's own, so this is what a descender
 * actually reaches below a baseline at any cap: 0.3046 of it. It is the figure
 * {@link GAP_BELOW} steps a display run by, and it is read off the face rather
 * than written down beside it for the reason every cap in {@link THIRD_SCALE}
 * is derived from the anchor - a typed constant is a second claim about the
 * stack that can disagree with the first.
 */
const DESCENT_SHARE = SHEET_FACE.descender / SHEET_FACE.capHeight;

/**
 * The two clear paper figures the recorded composition leaves below a display
 * run, each as a share of that run's own cap, keyed by the gap they were
 * measured off.
 *
 * The recorded stack's own gaps less the descent each has to clear: `title` to
 * `subtitle` is 81 px under a 141 cap, of which 42.95 px is descender, so
 * 0.2699 of the cap is paper; `subtitle` to `leadIn` is 98 px under a 112 cap,
 * so 0.5704 of it is. Those are two independent measurements off hand composed
 * artwork rather than one ratio, which is why both are kept rather than one
 * being folded into the other.
 */
const RECORDED_CLEARANCE = Object.fromEntries(
  [
    ["title", "subtitle"],
    ["subtitle", "leadIn"],
  ].map(([upper, lower]) => [
    upper,
    (SHEET_LANGUAGE.runs[lower].inkTop - SHEET_LANGUAGE.runs[upper].baseline) /
      SHEET_LANGUAGE.runs[upper].cap -
      DESCENT_SHARE,
  ])
);

/**
 * The clear paper a generated stack leaves below a display run by default, as a
 * share of that run's cap: the narrower of {@link RECORDED_CLEARANCE}'s two.
 *
 * **The narrower of the two governs the whole stack, and choosing it that way
 * is the point.** A generated composition needs one rule where the artwork
 * happens to hold two figures, and the smaller is the one the artwork proves is
 * enough: eleven sheets were drawn with 0.2699 of a cap of paper under their
 * titles and none of them reads as crowded. Averaging the two would set the
 * stack at a proportion neither pair was ever measured at.
 */
const CLEARANCE_SHARE = Math.min(...Object.values(RECORDED_CLEARANCE));

/**
 * The clear paper the recorded composition leaves below its *subtitle*, as a
 * share of that subtitle's cap: **0.5704**, the wider of the two.
 *
 * **It is a separate figure because the gap under a subtitle does a different
 * job from the gap under a title, and the artwork drew it that way.** A title
 * and the subtitle beneath it are one group - the sheet saying what it is - and
 * the standing lead-in under them belongs to the catalog rather than to the
 * sheet. Proximity is what a reader groups by, so the stack that reads
 * correctly is the one whose subtitle sits nearer its title than the lead-in
 * sits to it, and 0.2699 of a cap under both gaps makes the three one block.
 *
 * **2026.12.20 tried to carry that distinction on the cap and it did not read.**
 * {@link FOURTH_FACTORS} and {@link ELEVENTH_FACTORS} set the sheet's own
 * subtitle a sixteenth of the anchor above the lead-in, and the raster shows the
 * step drawn on all eight sheets of those two sets - 165.508 px against 155.772.
 * A sixteenth is 6.25%, which is 1.75 px in the page's own 900 px box and 0.25
 * px on an Instagram thumbnail, and the two runs still read as one two-line
 * sentence. So from 2026.12.21 those two compositions take the gap under their
 * subtitle at this share instead, which is the carrier the record pointed at all
 * along, and each pays a band step for it.
 */
const SUBTITLE_CLEARANCE_SHARE = RECORDED_CLEARANCE.subtitle;

/**
 * How far below a display run's baseline the next run's ink starts.
 *
 * **A step was the wrong unit, and that is the whole of the fault this fixes.**
 * Until 2026.11.22 the stack below put each run a flat `STEP` under the
 * baseline above it, which is a constant where the thing it has to clear is a
 * share of the cap above it. At this composition's 196 px title cap a descender
 * reaches 59.70 px and the step allowed 48, so whether a sheet's title collided
 * with its own subtitle was decided by whether that title happened to carry a
 * `g`, `y`, `p` or `j`: **Errors and Debugging** fused its two runs over 14
 * columns and **Comparing Values** over 4, while the seven that cleared did so
 * by 18 to 46 px where the recorded composition clears by 75 to 96.
 *
 * So the gap is the descent the run's own cap implies plus the paper
 * {@link CLEARANCE_SHARE} allows, also as a share of that cap: 112.60 px under
 * the title and 64.34 px under the subtitle. The clearance then holds whatever
 * a title says and whatever cap a later composition puts it at, and both
 * figures in it are read off the face and off the record rather than written
 * down beside them.
 *
 * **The clearance is an argument from 2026.12.21**, so a composition that has
 * measured a reason to leave more paper under one run can say which figure that
 * gap takes without any composition that has not changing. The only figure
 * passed is {@link SUBTITLE_CLEARANCE_SHARE}, and the only gaps that pass it are
 * the two under a subtitle that the reading of 2026.12.20 named.
 *
 * @param {number} cap The cap of the run above the gap.
 * @param {number} [clearance] The paper the gap leaves, as a share of that cap.
 * @returns {number}
 */
const GAP_BELOW = (cap, clearance = CLEARANCE_SHARE) => cap * (DESCENT_SHARE + clearance);

/**
 * The heading band of the third composition, which the three display runs sit in.
 *
 * **Fifteen steps, where the first draft of this composition had thirteen.**
 * The band has one job - to hold the stack below it, with the lowest descender
 * of its lowest run inside it - and a title leading the type scale at a 196 px
 * cap is what sets how much room that takes. Thirteen was the figure the band
 * carried while the runs were stepped a flat `STEP` apart; once each gap clears
 * its own descender the stack reaches 1135.05 px, and a band of thirteen from
 * this row ends at 1056.
 *
 * The two steps come out of the band rather than out of the type, which is the
 * decision worth naming: the alternative was stepping the title down to fit,
 * and all nine titles drawn at one cap is the treatment this set exists for.
 * One of them is the masthead's and one is the code field's, per the table on
 * {@link THIRD_LANGUAGE}, and the room each has to give was measured rather
 * than assumed - the code field cannot go below 43 steps, where five of the
 * nine set their lines under the 72 px spacing floor the eleven were measured
 * at.
 *
 * At fifteen the stack's lowest ink clears the band's foot by 16.95 px against
 * the recorded composition's 32.89, which is the one proportion of this stack
 * tighter than the artwork's.
 */
const HEADING = { y: STEP * 9, height: STEP * 15 };

/**
 * The three display runs of the heading band, stacked from the band's top.
 *
 * Written as a stack rather than as five independent figures because that is
 * what it is: the title is placed a step and a half into the band, and each run
 * below it follows its predecessor's descender by the paper {@link GAP_BELOW}
 * allows. Stated that way a cap that changes moves everything under it, which
 * is the behaviour a stack has and a list of baselines does not.
 */
const STACK = (() => {
  const titleInkTop = HEADING.y + STEP * 1.5;
  const titleBaseline = titleInkTop + THIRD_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(THIRD_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ANCHOR_CAP;
  const leadInInkTop = subtitleBaseline + GAP_BELOW(ANCHOR_CAP);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * Where the masthead lockup's ink starts, which both halves of it share.
 *
 * **Half a step higher than the first draft of this composition had it, and the
 * band is why.** The masthead gave the heading band a step and the code field
 * another, so it holds the same 242 px lockup in 432 px rather than 480. Left at
 * three steps the lockup would have sat 46 px off the band's foot with 144
 * above it; at two and a half it keeps very nearly the proportion it had - 120
 * above and 70 below, against 144 and 94 - so the band reads as the same
 * masthead at a different height rather than as a crowded one.
 */
const LOCKUP_TOP = STEP * 2.5;

/** The rail, the panel and the right margin of the third composition. */
const COLUMNS = {
  spine: { x: 0, width: STEP * 3, steps: 3 },
  panel: { x: STEP * 3, width: STEP * 67, steps: 67 },
  rightMargin: { x: STEP * 70, width: STEP * 5, steps: 5 },
};

/**
 * The length of a bar flanking the title, and the gutter between bar and
 * measure.
 *
 * **Shorter than the recorded 432, and that follows from the type scale rather
 * than being a second opinion about it.** The bar and the title's measure come
 * out of the same 3600 - `measure` is the canvas less a bar and a gutter either
 * side, derived the way the recorded measure is - so a longer bar is a narrower
 * measure, and a narrower measure is a title stepped down to fit it. The first
 * draft of this composition had the bars at ten steps and every title but two
 * stepped down from the 196 cap it had just put at the top of the scale, one of
 * them to 145: the treatment and the geometry were arguing, and the geometry
 * was winning on every sheet.
 *
 * At five steps the measure is 2928, and every title and subtitle of the set is
 * drawn at the cap the scale names with nothing stepped down - which is what
 * makes it a set rather than nine sheets whose display type is sized by how
 * long each one's title happens to be. The bars read as a mark either side of
 * the title rather than as a rule across the head of the sheet, which is also
 * the plainest difference between this composition and the recorded one at a
 * glance.
 */
const BAR = { width: STEP * 5, gutter: STEP * 2 };

/**
 * The slot the brand's footer strip is placed in.
 *
 * **Its width is the strip's own aspect at the band's height, and not a column
 * of the grid.** `placeBrand` draws every brand raster `xMidYMid meet`, so a
 * slot whose aspect is wider than the strip's letterboxes it and centres what
 * is left: the recorded composition's slot is the canvas less a six step right
 * margin, 3312 x 336, which is a shade narrower than the strip's 799 x 81 and
 * therefore fills to the width with the mark flush to the trim. Deriving the
 * width the same way here, from a right margin this composition narrowed to
 * five steps, widened the slot to 3360 and stood the mark 22.81 px off the
 * trim - a notch of bare paper down the left of the footer band, under a
 * divider that runs 0 to 3600 and a rail that starts at 0.
 *
 * The right margin is a column of the grid; this slot is a frame for a raster
 * of a fixed aspect, and nothing said so until the two disagreed. Stated from
 * the strip it stays correct for any later composition whose bands move.
 *
 * **Rounded down to the step, and the direction is the point.** The aspect at
 * this band's height is 3314.37 px, and a slot rounded *up* to 3360 is the
 * fault again: the mark sits on the trim only while the slot is no wider than
 * the strip, so the rounding has to be the one that cannot widen it.
 * `footerLinkAreas` reads the same letterbox off the same slot, so the four
 * links follow the strip wherever this puts it.
 */
const FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The third composition's design language record.
 *
 * Laid out as a delta over `SHEET_LANGUAGE` rather than as a file of its own,
 * for the reason `DESIGN_LANGUAGE-html-css.md` gives for being a derivation:
 * the recorded figures were measured off artwork, this set has no artwork, and
 * a second full record would be a second set of measurements nobody took.
 * What is written out below is the part that differs, and the record says of
 * each where the number came from.
 *
 * The steps it moves are conserved, which is what keeps the grid a grid:
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 9 | one each to the heading band and the code field |
 * | Heading band | 14 steps | 15 | the masthead's step |
 * | Code band | 42 steps | 43 | the masthead's other step |
 * | Spine column | 5 steps | 3 | to the panel |
 * | Right margin | 6 steps | 5 | to the panel |
 * | Panel column | 64 steps | 67 | the three above |
 *
 * Both totals hold at 75 steps, so the bands still tile the canvas top to
 * bottom and the columns still tile it left to right.
 *
 * **The masthead is what pays for the heading band, and the arithmetic is the
 * type scale's.** A title at the top of the scale needs a taller band than a
 * title third in it, and the only other band with paper to spare is the one
 * holding a lockup 242 px tall in 528. Two of its steps go, its lockup comes up
 * half a step so the paper above and below it keeps the proportion it had, and
 * the code field still ends a step wider than the artwork's.
 */
const THIRD_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // The palette. This is the one half of a composition that is chosen rather
  // than derived, because a colour is: there is no figure to measure a hue off
  // when the set has no artwork. What is not chosen is whether it may be used -
  // `assertReadable` measures every pairing of ink and ground this palette and
  // this layout imply against the 4.5:1 text floor before a sheet composes, and
  // the ratios it reports are in `DESIGN_LANGUAGE.md` under the record of this
  // composition.
  //
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`. The accent moves from green to amber, which is the
  // decision the rest follows from: it is the furthest a warm accent gets from
  // the recorded green while staying an accent, the guide's 60-30-10 gives the
  // accent to a complementary hot colour on a cool ground, and it puts this
  // set's tiles beside the first two sets' on the profile grid as a different
  // batch at a glance. It sits at 37 degrees, short of full saturation. The
  // ground is a navy at 238 degrees, close to the `#000133` the masthead logo
  // and the footer's mark square are baked on, and the display ink on paper
  // takes the ground's cast.
  colors: {
    navy: "#18193E",
    white: "#FFFFFF",
    green: "#E9AC4C",
    heading: "#27283F",
    // The substitution, and it is here for exactly the reason it is in the
    // recorded palette: the accent reaches 2.01:1 on the paper, under both
    // floors, so on white it carries fills and nothing a reader has to read.
    // This is the same amber darkened until it clears the text floor, at
    // 6.37:1, and `readableInk` swaps it in for any run of the accent set on
    // paper.
    greenOnWhite: "#8A5210",
  },
  // The six inks of the code panel, each measured on the ground above. The set
  // is a tint of the accent and a tint of its complement either side of a
  // near-white plain: an identifier is the accent's own light tint, a keyword
  // the azure opposite it, and the string and the number are a mint and a
  // lavender, since the guide puts no ink in a yellow or a pink. The plain ink
  // is an off-white with the ground's cast rather than the recorded pure white,
  // which is the one thing in this palette chosen for a reason that is not hue:
  // a long listing set in `#FFFFFF` on a dark ground haloes, and the panel of
  // this set carries more lines than the recorded panel does.
  syntax: {
    plain: "#F2F3FB",
    comment: "#8F90A3",
    identifier: "#FFD196",
    keyword: "#8FD3FF",
    string: "#97E3C0",
    number: "#C9B3FF",
  },
  // The bands, re-proportioned per the table above: the masthead gives up two
  // steps, one to the heading band - which a 196 px title needs to hold its
  // stack - and one to the code field.
  bands: {
    masthead: { y: 0, height: STEP * 9, steps: 9 },
    heading: { y: HEADING.y, height: HEADING.height, steps: 15 },
    code: { y: STEP * 24, height: STEP * 43, steps: 43 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns, likewise: a narrower rail and a narrower right margin, and the
  // panel takes what both gave up. The rail is still the one green column of
  // the sheet and still runs the height of the panel.
  divisions: COLUMNS,
  // The four bars flanking the title, as a matched pair rather than the
  // recorded thick-over-thin: both are half a step deep, and both are short,
  // for the reason `BAR` above gives at length.
  //
  // `measure` is derived the way the recorded measure is - the canvas less a
  // bar and a gutter either side - so a bar and the title's measure meet
  // without overlapping whatever the bar's length is.
  rules: {
    width: BAR.width,
    gap: STEP,
    upper: { height: STEP / 2, y: HEADING.y + STEP / 2 },
    lower: { height: STEP / 2, y: HEADING.y + STEP * 4 },
    gutter: BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (BAR.width + BAR.gutter),
  },
  // The five fixed runs, placed against the bands above. Each `cap` is the
  // figure `THIRD_SCALE` sets that role at, so the record and the theme agree
  // about how tall a run is, and each `inkTop` is its baseline less its cap.
  runs: {
    wordmark: {
      inkTop: LOCKUP_TOP,
      cap: THIRD_SCALE.masthead.cap,
      baseline: LOCKUP_TOP + THIRD_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: STACK.titleInkTop,
      cap: THIRD_SCALE.title.cap,
      baseline: STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: STACK.subtitleInkTop,
      cap: ANCHOR_CAP,
      baseline: STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: STACK.leadInBaseline,
      left: COLUMNS.spine.x + COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - THIRD_SCALE.followLine.cap,
      cap: THIRD_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: STEP * 5 + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The mark square narrows with the rail, so the footer reads as the same
  // sheet as the panel above it.
  markSquare: { ...MARK_SQUARE, y: STEP * 68, width: STEP * 5 },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: LOCKUP_TOP },
    footer: FOOTER_SLOT,
  },
  insets: {
    ...INSETS,
    // The spine leads the panel by three steps rather than four, which is the
    // one vertical use of a token on the sheet and comes down with the rail.
    spineTop: STEP * 3,
  },
  // The panel's own freedom, and this is where the set's consistency is bought.
  // The recorded ranges are what eleven hand composed sheets happened to span -
  // a top padding anywhere from 37 to 152 - and reproducing that span is right
  // for reproducing the artwork and wrong for a batch meant to read as one set:
  // two sheets of this set differ by at most half a step of padding, a step of
  // inset and half a step of spacing, so nine of them sit beside each other
  // without one looking mis-set.
  //
  // Every bound is a multiple of the step, and every one of them is inside the
  // recorded range rather than outside it: this is a narrowing of what the
  // artwork left free, not a new freedom.
  panelFreedom: {
    topPadding: { min: STEP * 2, max: STEP * 2.5 },
    leftInset: { min: STEP * 2, max: STEP * 3 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The factor each role of the fourth composition's scale takes the anchor at.
 *
 * **The masthead recedes, which is the treatment.** The order is the recorded
 * one - masthead, follow line, title, lead-in - and what changes is how far
 * apart the four sit: the recorded scale spans 112 to 220 and the third 112 to
 * 196, where this one spans 112 to 168. The brand wordmark comes down from 1.96
 * of the anchor to 1.5 and stops being the largest thing on the sheet by a
 * margin, and the three runs under it land on 112, 140 and 154 - which are the
 * artwork's own lead-in and follow line and a point off its title.
 *
 * So this is the third treatment of three rather than a second: the recorded
 * composition leads with the brand, the third leads with the title, and this
 * one leads with nothing much. The set it was drawn for is why. **JS Elements**
 * and **JS Math** are reference sheets a reader goes to for a call signature
 * rather than posters read at a glance, so what has to carry is the listing -
 * the head says which sheet this is and then gets out of the way, and the step
 * the heading band gives up goes to the code field.
 *
 * **`subtitle` is written down from 2026.12.20, a sixteenth of the anchor above
 * it.** It was not a factor at all until then: {@link FOURTH_STACK} took the
 * subtitle from `ANCHOR_CAP` directly, so the sheet's own subtitle and the
 * standing lead-in landed on one cap, one weight and one ink by consequence
 * rather than by choice, and a reader could not tell the line belonging to this
 * sheet from the line on every sheet in the catalog. The figure is the
 * composition's, not the file's, so it is written beside the other four.
 *
 * **A sixteenth rather than the eighth every other figure here moves by, and the
 * band is the whole of why.** The stack clears the band's foot by 33.12 px as
 * the band stood then, and raising the subtitle spends that twice over - once on
 * the cap and once on the gap below it, which {@link GAP_BELOW} sets as a share
 * of the run's own cap, so a pixel on the subtitle costs 1.5745. An eighth is 14
 * px and costs 22.04, leaving 11.08 at the foot, which is under the quarter step
 * {@link ELEVENTH_STACK} refused the same figure for. The largest cap thirteen
 * steps hold to that standard is 125.41. A sixteenth is 7 px, costs 11.02 and
 * leaves 22.10, and it is the same figure the eleventh takes, so the distinction
 * reads as one decision across the two rather than as two.
 *
 * **The cap is kept and is no longer the carrier, from 2026.12.21.** The step is
 * drawn on all seven sheets of this set and a reader does not resolve it: a
 * sixteenth is 6.25%, 1.75 px in the page's own 900 px box and 0.25 px on an
 * Instagram thumbnail, and the subtitle and the lead-in still read as one
 * two-line sentence. What carries it instead is the paper under the subtitle, at
 * {@link SUBTITLE_CLEARANCE_SHARE}, and {@link FOURTH_HEADING} is where that is
 * paid for. The cap stays because it is not wrong - a sheet's own line being a
 * touch larger than the catalog's is the right order - and because removing it
 * would hand the band back a step it no longer wants.
 */
const FOURTH_FACTORS = { leadIn: 1, subtitle: 1.0625, title: 1.25, followLine: 1.375, masthead: 1.5 };

/**
 * The fourth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} is, and for the same reason - a cap
 * written down beside a factor is a second claim that can disagree with the
 * first. The follow line comes out at the recorded 154 rather than near it:
 * 1.375 of 112 is 154, so the one run of the five this scale leaves at the
 * artwork's own cap is the one that sits on the footer.
 *
 * The `subtitle` entry this carries from 2026.12.20 is the composition's and not
 * the theme's: `themeFrom` builds a theme's scale from `TYPE_SCALE_ROLES`, which
 * is the four measured roles, so the entry is read by the language's own
 * `runs.subtitle` and passed over there. {@link roleMetrics} says why the
 * subtitle has no measured role to take its stem and its weight from.
 */
const FOURTH_SCALE = Object.fromEntries(
  Object.entries(FOURTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    const metrics = roleMetrics(role);
    return [
      role,
      {
        cap,
        stem: Math.round(cap * metrics.stemShare),
        stemShare: metrics.stemShare,
        fontWeight: metrics.fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the fourth composition, and the masthead above it.
 *
 * **The band is the artwork's own fourteen steps and the masthead is a step
 * under the artwork's eleven, from 2026.12.21.** The third composition had to
 * take two steps off the masthead to hold a title at the top of its scale; a
 * title below the follow line needs no more room than the artwork's fourteen,
 * so nothing here is paying for the title.
 *
 * **What the step buys is the paper under the subtitle.** That gap now leaves
 * the recorded {@link SUBTITLE_CLEARANCE_SHARE} rather than the narrower
 * {@link CLEARANCE_SHARE}, which is 35.76 px more at this subtitle's 119 px cap
 * against the 22.10 px the thirteen step band left at the foot. A step is the
 * only unit the grid has, so a band takes one: this one is fourteen steps where
 * it was thirteen, and the stack clears its foot by 34.34 px.
 *
 * **It comes out of the masthead rather than the code field, and which band
 * pays is the decision here.** The code field is what this set was given a step
 * for - a reference sheet is read for a call signature, so what has to carry is
 * the listing - and the band with room to give is the one whose run came down
 * furthest, which is the test {@link ELEVENTH_HEADING} applies to the same
 * question. The wordmark is at 168 against the artwork's 220, so the masthead is
 * holding 52 px of cap it no longer draws: at ten steps the brand lockup still
 * sits inside it by 105 px and the wordmark's own descender by 75.83, where
 * eleven left 153 and 123.83. Nothing a reader is shown moves, and the listing
 * keeps all 43 steps of the field this set was drawn around.
 *
 * **Both of the two alternatives cost something drawn.** Taking it from the code
 * field drops the listing to 42 steps, which shortens the panel's usable height
 * and so the spacing every one of the seven sheets is set at - measured, four of
 * them then fall to 84 to 85% of the panel filled, under the 85% floor the eleven
 * were measured at. Raising the title's inset to half a step frees 24 px of the
 * 35.76 and leaves 10.34 at the foot, under the quarter step the record asks a
 * bar pair for.
 */
const FOURTH_HEADING = { y: STEP * 10, height: STEP * 14 };

/**
 * The three display runs of the fourth composition's heading band.
 *
 * The same stack {@link STACK} builds, with two differences, both of which
 * follow from the narrower scale. The title is placed one step into the band
 * rather than a step and a half, and the gap under the subtitle leaves the
 * recorded {@link SUBTITLE_CLEARANCE_SHARE} of paper rather than the narrower
 * {@link CLEARANCE_SHARE} every other gap in the catalog leaves.
 *
 * **That second difference is 2026.12.21's and it is what the stack reads by.**
 * The two gaps are now 37.78 px of clear paper under the title and 67.88 px
 * under the subtitle, so the sheet's own two runs sit nearer each other than the
 * standing lead-in sits to them, at a ratio of 1.80 to 1. Until that date both
 * gaps left 0.2699 of a cap and the three runs read as one block; the cap step
 * of 2026.12.20 did not change that, because 6.25% of a cap is not a level a
 * reader resolves and paper is what a reader groups by.
 *
 * The stack's lowest descender reaches 1165.66 px against a band foot at 1200,
 * so it clears by 34.34 px - against the recorded composition's 32.89, the
 * third's 16.95 and the eleventh's, which pays for the same gap the same way.
 * {@link FOURTH_HEADING} is where that foot comes from: the band took a step
 * back off the code field to hold this gap, and 22.10 px of the 34.34 is the
 * 22.10 the thirteen step band left before it.
 */
const FOURTH_STACK = (() => {
  const titleInkTop = FOURTH_HEADING.y + STEP;
  const titleBaseline = titleInkTop + FOURTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(FOURTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + FOURTH_SCALE.subtitle.cap;
  const leadInInkTop =
    subtitleBaseline + GAP_BELOW(FOURTH_SCALE.subtitle.cap, SUBTITLE_CLEARANCE_SHARE);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/** The rail, the panel and the right margin of the fourth composition. */
const FOURTH_COLUMNS = {
  spine: { x: 0, width: STEP * 7, steps: 7 },
  panel: { x: STEP * 7, width: STEP * 62, steps: 62 },
  rightMargin: { x: STEP * 69, width: STEP * 6, steps: 6 },
};

/**
 * The bars flanking the fourth composition's title: a pair of hairlines.
 *
 * **Nine steps long, which is the artwork's length, and a quarter step deep,
 * which is nobody's.** The length is not a free choice - the title's measure is
 * the canvas less a bar and a gutter either side, so a bar's length sets how
 * much room a title has - and at nine steps and a two step gutter the measure
 * comes out at the recorded 2544. A title below the follow line fits that
 * measure with nothing stepped down, so the geometry and the treatment agree
 * here without either giving way, which is what the third composition had to
 * shorten its bars to buy.
 *
 * What differs is the weight. The recorded pair is thick over thin, 45 px over
 * 20; the third's is a matched pair at half a step. These are a matched pair at
 * a quarter step, bracketing the title half a step above its ink and half a
 * step below its baseline rather than sitting at figures of their own in the
 * band - so they move with the title the way the stack below it does.
 */
const FOURTH_BAR = { width: STEP * 9, gutter: STEP * 2 };

/**
 * The fourth composition's footer slot, derived the way the third's is.
 *
 * It comes out at the recorded 3312 px rather than near it, because this
 * composition keeps the artwork's six step right margin and the recorded slot
 * is the canvas less exactly that. The derivation is kept rather than the
 * figure: what makes the mark sit flush on the trim is the slot's aspect being
 * no wider than the strip's, and that is a property of the strip rather than of
 * any one composition's margins.
 */
const FOURTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The fourth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as {@link THIRD_LANGUAGE} is, and a smaller
 * one: this composition moves one step vertically and two horizontally, where
 * the third moved two and three.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Heading band | 14 steps | 13 | one to the code field |
 * | Code band | 42 steps | 43 | the heading band's step |
 * | Spine column | 5 steps | 7 | two from the panel |
 * | Panel column | 64 steps | 62 | two to the rail |
 *
 * Both totals hold at 75 steps, so the bands still tile the canvas top to
 * bottom and the columns still tile it left to right.
 *
 * **The rail is the one region that gains here**, where every other difference
 * in this composition gives something to the code field or takes something off
 * the display stack. A reference sheet is read down its left edge, and a rail
 * at seven steps is the widest thing on the sheet that is not type.
 */
const FOURTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // The palette, chosen for the same reason the third's is and under the same
  // constraint: `assertReadable` measures every pairing of ink and ground this
  // palette and this layout imply against the 4.5:1 text floor before a sheet
  // composes, and the ratios it reports are in `DESIGN_LANGUAGE.md` under the
  // record of this composition.
  //
  // The accent is a cyan, which is the decision the rest follows from: it is
  // the cool side of the wheel, where the recorded green is the warm-neutral
  // middle of it and the third's amber the warm end, so the three designs read
  // as three temperatures rather than three hues. The ground is a slate of the
  // same temperature, and the display ink on paper takes that slate's cast.
  colors: {
    navy: "#0B2026",
    white: "#FFFFFF",
    green: "#2FD4C8",
    heading: "#20333A",
    // The substitution, live here for the reason it is live in both palettes
    // before it: the accent reaches 1.85:1 on the paper, under both floors, so
    // on white it carries fills and nothing a reader has to read. This is the
    // same cyan darkened until it clears the text floor, at 6.36:1.
    greenOnWhite: "#0A6B64",
  },
  // The six inks of the code panel, each measured on the ground above. The set
  // is built outward from the accent rather than across it: an identifier is
  // the accent's own light tint, a keyword is the warm complement of it, the
  // string and the number are a periwinkle and a lime, and the comment is the
  // ground's own hue lightened until it clears the text floor. The string is
  // the one ink the colour guide moved, from a pink, since the guide puts no
  // text in a pink. The plain ink is a cool off-white for the reason no
  // composed set's is pure white - a long listing set in `#FFFFFF` on a dark
  // ground haloes, and the panels of this set are listings of 24 rows.
  syntax: {
    plain: "#EAF4F6",
    comment: "#8FA3A9",
    identifier: "#8AE8DE",
    keyword: "#FFC48A",
    string: "#BDB8FF",
    number: "#C9E88A",
  },
  // The bands: the masthead gives a step to the heading band, the code field
  // keeps the one it was given, and the divider and the footer do not move.
  // Until 2026.12.21 the heading band was the lender rather than the borrower;
  // {@link FOURTH_HEADING} holds that trade and why it reversed.
  bands: {
    masthead: { y: 0, height: STEP * 10, steps: 10 },
    heading: { y: FOURTH_HEADING.y, height: FOURTH_HEADING.height, steps: 14 },
    code: { y: STEP * 24, height: STEP * 43, steps: 43 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns: a wider rail, a narrower panel, and the artwork's own right
  // margin.
  divisions: FOURTH_COLUMNS,
  rules: {
    width: FOURTH_BAR.width,
    gap: STEP,
    // A matched pair at the accent's floor on paper, which until 2026.12.06 was
    // a matched pair at a quarter step. A quarter step is 1.19 device pixels at
    // the narrowest width the page draws a sheet, and these two rastered to
    // `#5BDDD4` at 1.65:1 against the 1.85:1 the azure asks for. The floor is
    // `FLOORS.accentOnPaper`, the artwork's own lower bar, and the pair is
    // still matched and still the thinnest of the composed heads.
    //
    // Each keeps the `y` it had, so the upper bar grows the 8 px toward the
    // title - leaving 28 px rather than 36 between it and the title's ink - and
    // the lower bar grows away from it. Both edges the record describes, the
    // one half a step off the title's ink and the one half a step off its
    // baseline, are where they were.
    upper: { height: FLOORS.accentOnPaper, y: FOURTH_STACK.titleInkTop - STEP / 2 },
    lower: { height: FLOORS.accentOnPaper, y: FOURTH_STACK.titleBaseline + STEP / 2 },
    gutter: FOURTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (FOURTH_BAR.width + FOURTH_BAR.gutter),
  },
  // The five fixed runs. The two outside the heading band keep the artwork's
  // baselines and take their caps from the scale, so a smaller cap starts lower
  // rather than dragging a lockup or a footer line up with it - which is how the
  // third composition places its follow line, arrived at here for both.
  runs: {
    wordmark: {
      inkTop: SHEET_LANGUAGE.runs.wordmark.baseline - FOURTH_SCALE.masthead.cap,
      cap: FOURTH_SCALE.masthead.cap,
      baseline: SHEET_LANGUAGE.runs.wordmark.baseline,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: FOURTH_STACK.titleInkTop,
      cap: FOURTH_SCALE.title.cap,
      baseline: FOURTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: FOURTH_STACK.subtitleInkTop,
      cap: FOURTH_SCALE.subtitle.cap,
      baseline: FOURTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: FOURTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: FOURTH_STACK.leadInBaseline,
      left: FOURTH_COLUMNS.spine.x + FOURTH_COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - FOURTH_SCALE.followLine.cap,
      cap: FOURTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + STEP * 4,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // Unmoved, and with it the whole footer band. The third composition narrowed
  // the mark square with its rail; widening it with this one would take 48 px
  // off the measure the follow line is fitted to, and the follow line is set at
  // the artwork's own 154 px cap rather than the third's 140 - so it is the one
  // run on the sheet that has no room to give. The rail is a column of the code
  // band and the mark square is a frame in the footer, which is the same
  // distinction the footer slot turns on.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo },
    footer: FOURTH_FOOTER_SLOT,
  },
  insets: {
    ...INSETS,
    // **The one inset this composition moves, and the artwork is why.** The
    // follow line is set at the artwork's own 154 px cap, and the artwork does
    // not fit it: six steps off the mark square leaves 2736 px of measure, the
    // line measures 2797.27 at that cap, and every sheet of the first two sets
    // carries a note saying it was stepped down to 150 to get in. This
    // composition keeps the cap and buys the room instead - four steps off the
    // mark rather than six, which is 2832 px and fits.
    //
    // The alternative was to narrow the mark square, and that is the wrong one:
    // the square is the footer's own link area, so a sheet whose follow line
    // fitted would be a sheet whose brand was harder to press.
    followLineFromMark: STEP * 4,
  },
  // The panel's own freedom, narrowed as the third's is and to different
  // bounds. The code field is the same 43 steps and the panel is five steps
  // narrower, so the listing is set lower in the band and held nearer the rail:
  // the top padding is half a step more generous than the third's at both ends,
  // and the left inset reaches half a step less far, which is what keeps a
  // longer line inside a narrower panel.
  //
  // The line spacing is the third's, and that is not a choice either. The
  // recorded range is 56 to 116 px, so the only bounds that are whole half
  // steps inside it are 1.5 and 2 - every set that narrows this figure to the
  // half step narrows it to the same pair.
  panelFreedom: {
    topPadding: { min: STEP * 2.5, max: STEP * 3 },
    leftInset: { min: STEP * 2, max: STEP * 2.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The factor each role of the fifth composition's scale takes the anchor at.
 *
 * **The masthead leads and the title is second, which is the treatment.** The
 * recorded order is masthead, follow line, title, lead-in; the third promotes
 * the title to the top of it and the fourth brings the masthead down to lead a
 * compressed scale. This one keeps the brand at the top where the artwork has
 * it and promotes the title past the follow line, which is the one reordering
 * of the recorded four that neither set before it makes.
 *
 * It is also the widest of the four. The recorded scale spans 112 to 220, the
 * third 112 to 196 and the fourth 112 to 168, where this one spans 112 to 224:
 * the masthead goes to twice the anchor and the follow line comes down to 1.125
 * of it, so the two ends of the scale move apart rather than together.
 *
 * The set it was drawn for is why. **JS Statements** and **JS Objects** are the
 * two subjects the overview deliberately left out, so they are where a reader
 * who has met the overview goes next - and what has to carry on a tile is that
 * these are the same repository's sheets, which is the brand, and then which
 * subject this one is, which is the title. The follow line is the run a reader
 * reaches last, and it is the only one that gives anything up.
 */
const FIFTH_FACTORS = { leadIn: 1, followLine: 1.125, title: 1.375, masthead: 2 };

/**
 * The fifth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and {@link FOURTH_SCALE} are, and for
 * the same reason - a cap written down beside a factor is a second claim that
 * can disagree with the first. The title comes out at the artwork's own follow
 * line cap of 154, which is the arithmetic rather than a figure anyone chose:
 * 1.375 of 112 is 154, and that factor is where a title sits once it is above a
 * follow line at 1.125 and below a masthead at 2.
 */
const FIFTH_SCALE = Object.fromEntries(
  Object.entries(FIFTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the fifth composition, and the masthead above it.
 *
 * **The masthead takes a step rather than giving one, and the scale is why.** A
 * wordmark at twice the anchor is 224 px of cap in a band the artwork sized for
 * 220, and the third composition's own history says what happens when a band is
 * left alone under a scale that outgrew it: a run that does not fit is a run
 * stepped down, and a masthead stepped down on some sheets of a set and not
 * others is not a set.
 *
 * So this is the one composition of the three whose code field is the artwork's
 * own 42 steps. The step the masthead takes comes out of the heading band,
 * which can afford it here for the same reason the fourth composition's can - a
 * title below the top of the scale needs less room than a title at it.
 */
const FIFTH_HEADING = { y: STEP * 12, height: STEP * 13 };

/**
 * Where the fifth composition's masthead lockup starts.
 *
 * **Three and a half steps, which centres it.** The lockup is 242 px tall in a
 * band of 576, so the paper above and below it comes out at 168 and 166 - as
 * near centred as a half step allows, where the artwork's own lockup sits 133
 * above and 153 below in a band of 528 and the third composition's keeps that
 * proportion in a shorter one.
 *
 * Centring it is the decision the extra step buys. A masthead leading the widest
 * of the four scales is the first thing read on the sheet, and a lockup sitting
 * high in its band reads as a header above the sheet rather than as the top of
 * it.
 */
const FIFTH_LOCKUP_TOP = STEP * 3.5;

/**
 * The three display runs of the fifth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed half a step into the band. At a
 * 154 px title cap the gaps come out at 88.47 px and 64.34 px and the stack's
 * lowest descender reaches 1164.92 px against a band foot at 1200, so it clears
 * by 35.08 px - the roomiest of the four, where the recorded composition clears
 * by 32.89, the fourth by 34.34 and the third by 16.95.
 */
const FIFTH_STACK = (() => {
  const titleInkTop = FIFTH_HEADING.y + STEP / 2;
  const titleBaseline = titleInkTop + FIFTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(FIFTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ANCHOR_CAP;
  const leadInInkTop = subtitleBaseline + GAP_BELOW(ANCHOR_CAP);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/** The rail, the panel and the right margin of the fifth composition. */
const FIFTH_COLUMNS = {
  spine: { x: 0, width: STEP * 4, steps: 4 },
  panel: { x: STEP * 4, width: STEP * 65, steps: 65 },
  rightMargin: { x: STEP * 69, width: STEP * 6, steps: 6 },
};

/**
 * The bars flanking the fifth composition's title: a near-matched pair.
 *
 * `FLOORS.accentOnPaper` over a half step, 20 px over 24, which is a difference
 * of 4 px. The recorded bars are 45 px over 20, the third's a matched pair at
 * half a step and the fourth's a matched pair at the floor.
 *
 * **It was recorded as the recorded pair inverted until 2026.12.08**, and 4 px
 * is under the 12 px a pair has to differ by before a record may call it a
 * direction: a drawn row at the narrowest width the page draws is 10.11 sheet
 * px, so the quarter step is the finest division of the grid that clears one.
 * **The bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` has the derivation, the readings and the arithmetic for
 * widening a pair, which is a design decision rather than a record one. The
 * pair is unchanged; the sentence is what moved.
 *
 * Four steps long, and that is the title's measure talking. The measure is the
 * canvas less a bar and a gutter either side, so a bar's length is how much room
 * a title has: at four steps and a two step gutter it comes out at 3024 px,
 * which is 19.6 times the 154 px cap where the artwork's 2544 is 18.0 times its
 * 141. A title promoted above the follow line needs the wider measure, and the
 * bars are what pay for it.
 */
const FIFTH_BAR = { width: STEP * 4, gutter: STEP * 2 };

/**
 * The fifth composition's footer slot, derived the way the other two are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin as the fourth does. The derivation is kept
 * rather than the figure, for the reason {@link FOOTER_SLOT} gives at length:
 * the mark sits flush on the trim only while the slot is no wider in aspect
 * than the strip, and that is a property of the strip.
 */
const FIFTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The fifth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the two before it are, and the smallest of
 * the three: it moves one step vertically and one horizontally.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 12 | the heading band's step |
 * | Heading band | 14 steps | 13 | one to the masthead |
 * | Spine column | 5 steps | 4 | one to the panel |
 * | Panel column | 64 steps | 65 | the rail's step |
 *
 * Both totals hold at 75 steps, so the bands still tile the canvas top to
 * bottom and the columns still tile it left to right.
 *
 * **The code field is the one thing this composition does not touch**, where
 * both sets before it took a step for it. That is the difference the table
 * understates: this set's examples are the shortest of the three, because
 * control flow and the object model document in short complete fragments rather
 * than in long transcripts, so the field the artwork drew is the field they
 * want and the step goes to the run that needed it instead.
 */
const FIFTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // The palette, chosen as both before it are chosen and under the same
  // constraint: `assertReadable` measures every pairing of ink and ground this
  // palette and this layout imply against the 4.5:1 text floor before a sheet
  // composes, and the ratios it reports are in `DESIGN_LANGUAGE.md` under the
  // record of this composition.
  //
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`. The accent is a coral, the hot turn after the fourth's
  // cyan: the guide gives the accent to a complementary hot colour and keeps
  // the purple-to-pink arc off every ground and bright purples and pinks out of
  // an accent, so the composed sets take the hot and the cool side in turn. It
  // sits at 13 degrees, short of full saturation. The ground is a graphite with
  // a blue cast at 223 degrees, and the display ink on paper takes that cast.
  colors: {
    navy: "#1B1F29",
    white: "#FFFFFF",
    green: "#F28A6E",
    heading: "#282C36",
    // The substitution, live here as it is in all three palettes before it: the
    // accent reaches 2.43:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same coral
    // darkened until it clears the text floor, at 6.76:1.
    greenOnWhite: "#A3361F",
  },
  // The six inks of the code panel, each measured on the ground above. The set
  // is built across the accent rather than outward from it: an identifier is the
  // accent's own light tint, a salmon; a keyword is the aqua opposite that
  // coral; and the string and the number are a lime and a lavender, since the
  // guide puts no ink in a yellow or a pink. The four spread over 9.64 to
  // 12.24:1, so lightness tells them apart as well as hue. The plain ink and the
  // comment are then one hue at two distances - the ground's own cast lightened
  // to near-paper, and lightened to the middle - which is what keeps a panel of
  // this set reading as one surface rather than as six colours.
  //
  // Plain is not `#FFFFFF`, for the reason no composed set's is: a long listing
  // set in pure white on a dark ground haloes.
  syntax: {
    plain: "#F1F3F8",
    comment: "#8E95A4",
    identifier: "#FFB4A0",
    keyword: "#86DDE3",
    string: "#C4EA9C",
    number: "#D9C2FF",
  },
  // The bands: the masthead takes the heading band's step, and the code field,
  // the divider and the footer are the artwork's own.
  bands: {
    masthead: { y: 0, height: STEP * 12, steps: 12 },
    heading: { y: FIFTH_HEADING.y, height: FIFTH_HEADING.height, steps: 13 },
    code: { y: STEP * 25, height: STEP * 42, steps: 42 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns: a rail a step narrower than the artwork's, and the panel takes
  // the step. The rail is the one coral column of the sheet and still runs the
  // height of the panel.
  divisions: FIFTH_COLUMNS,
  rules: {
    width: FIFTH_BAR.width,
    gap: STEP,
    // A near-matched pair at 20 over 24, bracketing the title half a step above
    // its ink and half a step below its baseline, so both move with the title
    // the way the stack under it does. The upper hairline lands on the band's
    // own top edge, which is the arithmetic of a title placed half a step in -
    // and is also why it reads as the masthead's lower lip rather than as the
    // title's upper bracket, which `DESIGN_LANGUAGE.md` records under **The
    // bars flanking the title, and what a pair has to differ by**.
    //
    // The thin one is `FLOORS.accentOnPaper` rather than the quarter step it
    // was until 2026.12.06, where it rastered to `#F9C7BA` at 1.51:1 against
    // the 2.43:1 the coral asks for. It keeps its `y`, so the band's top edge
    // still carries it and the 8 px it gains go toward the title.
    upper: { height: FLOORS.accentOnPaper, y: FIFTH_STACK.titleInkTop - STEP / 2 },
    lower: { height: STEP / 2, y: FIFTH_STACK.titleBaseline + STEP / 2 },
    gutter: FIFTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (FIFTH_BAR.width + FIFTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the third
  // composition's is, because this masthead is taller than the artwork's rather
  // than shorter and a baseline kept from the record would put its ink above the
  // top of the canvas. The follow line keeps the artwork's baseline and takes
  // its cap from the scale, so a smaller cap starts lower.
  runs: {
    wordmark: {
      inkTop: FIFTH_LOCKUP_TOP,
      cap: FIFTH_SCALE.masthead.cap,
      baseline: FIFTH_LOCKUP_TOP + FIFTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: FIFTH_STACK.titleInkTop,
      cap: FIFTH_SCALE.title.cap,
      baseline: FIFTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: FIFTH_STACK.subtitleInkTop,
      cap: ANCHOR_CAP,
      baseline: FIFTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: FIFTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: FIFTH_STACK.leadInBaseline,
      left: FIFTH_COLUMNS.spine.x + FIFTH_COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - FIFTH_SCALE.followLine.cap,
      cap: FIFTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the artwork's own inset beside it. This is the
  // one composition of the three that needs neither moved: the follow line is
  // set at 126 px rather than the artwork's 154, so `Follow along at
  // practicing.xyz` measures 2288.68 px in the 2736 the recorded footer leaves
  // it. The fourth composition bought that room by moving the inset; this one is
  // handed it by the type scale.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: FIFTH_LOCKUP_TOP },
    footer: FIFTH_FOOTER_SLOT,
  },
  // Not one of them moved, which no composition before this one could say.
  insets: { ...INSETS },
  // The panel's own freedom, narrowed as both before it are and to bounds of its
  // own. The top padding is the tightest of the three at both ends, which is
  // what a code field left at the artwork's 42 steps has to do to hold a block
  // of the same length: a step and a half to two steps, against the third's two
  // to two and a half and the fourth's two and a half to three. The left inset
  // starts deeper than either of the two before it, which both begin at two
  // steps - the rail comes in a step and the listing keeps the gap it had.
  //
  // The line spacing is the other two's, and that is not a choice: the recorded
  // range is 56 to 116 px, so the only bounds that are whole half steps inside
  // it are 1.5 and 2. Every set that narrows this figure to the half step
  // narrows it to the same pair.
  panelFreedom: {
    topPadding: { min: STEP * 1.5, max: STEP * 2 },
    leftInset: { min: STEP * 2.5, max: STEP * 3 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The factor each role of the sixth composition's scale takes the anchor at.
 *
 * **The title leads, the follow line is second and the wordmark is last, which
 * is the treatment.** The recorded order is masthead, follow line, title,
 * lead-in; the third promotes the title to the top and leaves the masthead
 * second, the fourth brings the masthead down to lead a compressed scale and
 * the fifth keeps it at the top with the title promoted behind it. This one is
 * the first to put the brand wordmark *below* both of the other display runs,
 * so the masthead is the smallest thing on the sheet that is not body type.
 *
 * The set it was drawn for is why, and it is the one set so far whose sheets are
 * not the end of the reading. **JS DOM** is six `embed` sheets: each carries a
 * live demo the reader opens, so what the head has to do is name the subject and
 * then say where to go and run it. The title names the subject and the follow
 * line carries the domain, which leaves the wordmark as the one display run on
 * the sheet whose job another run is already doing.
 *
 * It is also the second narrowest scale of the five at the top, spanning 112 to
 * 182 where the recorded scale spans 112 to 220, the third 112 to 196, the
 * fourth 112 to 168 and the fifth 112 to 224 - the fourth's is the narrowest of
 * them. The four sit at 112, 126, 140 and 182, so three of them are inside a
 * quarter of the anchor of one another and the title stands away from all
 * three.
 */
const SIXTH_FACTORS = { leadIn: 1, masthead: 1.125, followLine: 1.25, title: 1.625 };

/**
 * The sixth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE}, {@link FOURTH_SCALE} and
 * {@link FIFTH_SCALE} are, and for the same reason - a cap written down beside a
 * factor is a second claim that can disagree with the first. The follow line
 * comes out at the third composition's 140 and the title at 182, which is the
 * arithmetic rather than a figure anyone chose.
 */
const SIXTH_SCALE = Object.fromEntries(
  Object.entries(SIXTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the sixth composition, and the masthead above it.
 *
 * **The heading band is the artwork's own fourteen steps, which no composed set
 * before this one could say when this one was drawn.** The third took fifteen to
 * hold a title at the top of its scale; the fourth and the fifth each gave one
 * away to a band that needed it more, and the fourth took its step back on
 * 2026.12.21, out of the masthead. Here the title is at the top of the scale and
 * the band still does not need more room, because a title at 182 px of cap is 14
 * px short of the third's 196 and the stack below it is the same two gaps.
 *
 * So the three steps the masthead gives up all go to the code field. A wordmark
 * at 1.125 of the anchor is the smallest display run any composition has set,
 * and eight steps is the shortest band any of them has given it.
 */
const SIXTH_HEADING = { y: STEP * 8, height: STEP * 14 };

/**
 * Where the sixth composition's masthead lockup starts.
 *
 * **A step and a half, and the band is too short for it to be a choice.** The
 * lockup is 242 px tall in a band of 384, so there are 142 px of paper to divide
 * and a half step is the finest division the grid offers: 72 above leaves 70
 * below, and every other half step leaves the lockup against one edge or the
 * other.
 *
 * The fifth composition centres its lockup with room to spare and says so; this
 * one is centred because there is nowhere else to put it. That is the cost of
 * the three steps the band gave away, and it is the right cost here - a sheet
 * whose brand is the smallest display run on it has no reason to hold that brand
 * high in a band of its own.
 */
const SIXTH_LOCKUP_TOP = STEP * 1.5;

/**
 * The three display runs of the sixth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed half a step into the band as the
 * fifth composition's is. At a 182 px title cap the gaps come out at 104.55 px
 * and 64.34 px and the stack's lowest descender reaches 1017.01 px against a
 * band foot at 1056, so it clears by 38.99 px - the roomiest of the five, where
 * the fifth clears by 35.08, the fourth by 34.34, the recorded composition by
 * 32.89 and the third by 16.95.
 */
const SIXTH_STACK = (() => {
  const titleInkTop = SIXTH_HEADING.y + STEP / 2;
  const titleBaseline = titleInkTop + SIXTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(SIXTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ANCHOR_CAP;
  const leadInInkTop = subtitleBaseline + GAP_BELOW(ANCHOR_CAP);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The rail, the panel and the right margin of the sixth composition.
 *
 * **The rail is six steps, which is a step wider than the recorded five**, and
 * the step comes out of the panel - 63 against the recorded 64 - rather than out
 * of the right margin, which keeps the artwork's six. A rail is the one coloured
 * column of a sheet of this set and it runs the height of the panel, so what its
 * width is read against is the listing beside it: the rail went out a step, and
 * {@link panelFreedom} sends the listing's left inset out with it, to three
 * steps to three and a half, the deepest of the four composed sets. The fourth
 * composition is the only one with a wider rail, at seven; the third and the
 * fifth narrowed it, to three and to four.
 *
 * **It is not the mark square's width, and this header said it was until
 * 2026.12.01.** The claim was that a rail of the square's own width makes the
 * left edge of the sheet one column from the top of the code field to the bottom
 * of the footer. It does not: the square the footer lockup draws measures about
 * 390 px on a composed sheet, because the 799 x 81 strip is scaled into the
 * 3312 x 336 footer slot every composition sizes, so the left edge steps about
 * 100 px outward where the rail's foot meets the footer. No rail of whole steps
 * matches 390 either - eight steps is 384, the nearest - so a rail of this grid
 * cannot make that edge one column and no document here claims it can.
 *
 * `MARK_SQUARE.width` in `api/cheatsheet/language.mjs` reads `STEP * 6` from a
 * 292 px measurement off the hand-composed artwork, and that is the figure the
 * claim was built on. It is left as it is: `layout.mjs` builds `followLeft`
 * from it and two compositions set `runs.followLine.left` from it directly, so
 * raising it moves the follow line on every sheet of several sets and changes
 * figures the records state. The slot itself is a navy fill under an opaque
 * footer image, so the width it carries draws nothing a reader sees.
 */
const SIXTH_COLUMNS = {
  spine: { x: 0, width: STEP * 6, steps: 6 },
  panel: { x: STEP * 6, width: STEP * 63, steps: 63 },
  rightMargin: { x: STEP * 69, width: STEP * 6, steps: 6 },
};

/**
 * The bars flanking the sixth composition's title: a near-matched pair.
 *
 * A half step over `FLOORS.accentOnPaper`, 24 px over 20, which is a difference
 * of 4 px - the fifth composition's two figures the other way round. The
 * recorded bars are 45 px over 20, and neither figure a division of the step;
 * the third's are a matched pair at half a step and the fourth's a matched pair
 * at the floor.
 *
 * **It was recorded as the recorded direction at the step until 2026.12.08**,
 * and 4 px is under the 12 px a pair has to differ by before a record may call
 * it a direction, whichever way round the two figures are. **The bars flanking
 * the title, and what a pair has to differ by** in `DESIGN_LANGUAGE.md` has the
 * derivation and the readings. The pair is unchanged; the sentence is what
 * moved.
 *
 * Six steps long, and the title's measure is what sets that. The measure is the
 * canvas less a bar and a gutter either side, so a bar's length is how much room
 * a title has: at six steps and a two step gutter it comes out at 2832 px, which
 * is 15.6 times the 182 px cap where the artwork's 2544 is 18.0 times its 141. A
 * title at the top of the scale needs the shorter bar, and six steps is the
 * longest that leaves every title of this set drawn at the cap the scale names.
 */
const SIXTH_BAR = { width: STEP * 6, gutter: STEP * 2 };

/**
 * The sixth composition's footer slot, derived the way the other three are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin as the fourth and the fifth do. The derivation
 * is kept rather than the figure, for the reason {@link FOOTER_SLOT} gives at
 * length: the mark sits flush on the trim only while the slot is no wider in
 * aspect than the strip, and that is a property of the strip.
 */
const SIXTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The sixth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the three before it are, and the one with
 * the largest vertical move and the smallest horizontal one.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 8 | three to the code field |
 * | Code band | 42 steps | 45 | the masthead's three |
 * | Spine column | 5 steps | 6 | one from the panel |
 * | Panel column | 64 steps | 63 | one to the rail |
 *
 * Both totals hold at 75 steps, so the bands still tile the canvas top to bottom
 * and the columns still tile it left to right. The heading band, the divider and
 * the footer are the artwork's own, which means every row below the code field
 * sits exactly where the artwork puts it.
 *
 * **The code field is the largest any composition has given it**, and the set is
 * why. Six `embed` sheets each carry a demo the reader opens, so the listing on
 * the sheet is the thing that demo runs rather than a summary of it - and a
 * listing that is going to be run is a listing worth the room. Three steps is
 * what the masthead had to give, because a wordmark at the bottom of the type
 * scale does not need a band sized for one at the top of it.
 */
const SIXTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // The palette, chosen as the three before it are chosen and under the same
  // constraint: `assertReadable` measures every pairing of ink and ground this
  // palette and this layout imply against the 4.5:1 text floor before a sheet
  // composes, and the ratios it reports are in `DESIGN_LANGUAGE.md` under the
  // record of this composition.
  //
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`. The accent is an azure, the cool turn after the fifth's
  // coral: the guide keeps purple, magenta, pink and every hot colour off a
  // ground and bright pinks out of an accent, so this set is a blue on a blue -
  // a midnight ground at 217 degrees and the accent at 205, short of full
  // saturation. That is the published site's dark theme moved a step, and the
  // ground sits close to the `#000133` the masthead logo and the footer's mark
  // square are baked on. The display ink on paper takes the ground's cast.
  colors: {
    navy: "#0A1A33",
    white: "#FFFFFF",
    green: "#66B3EB",
    heading: "#1F2A3E",
    // The substitution, live here as it is in all four palettes before it: the
    // accent reaches 2.28:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same azure
    // darkened until it clears the text floor, at 6.64:1.
    greenOnWhite: "#1F5F9A",
  },
  // The six inks of the code panel, each measured on the ground above. **The
  // four coloured roles spread over lightness as well as hue.** This
  // composition's first palette set them as a square on the wheel at one
  // lightness, so hue alone told them apart, and the two greens among them were
  // each other's nearest neighbour as the page drew them. These are built across
  // the accent, as the fifth's are: an identifier is the accent's own light tint,
  // a keyword is the apricot opposite that azure, and the string and the number
  // are a mint and a salmon, since the guide puts no ink in a yellow or a pink.
  // They spread over 8.77 to 12.48:1.
  //
  // The plain ink and the comment sit outside the four, as the two roles that
  // are not syntax: both are the ground's own hue, one lightened to near-paper
  // and one to the middle, so the panel still reads as one surface. Plain is not
  // `#FFFFFF`, for the reason no composed set's is - a long listing set in pure
  // white on a dark ground haloes.
  syntax: {
    plain: "#EEF4FB",
    comment: "#8A929F",
    identifier: "#8ACBFF",
    keyword: "#FFCF8F",
    string: "#A2EAC2",
    number: "#FF9F8E",
  },
  // The bands: the masthead gives three steps to the code field, and the heading
  // band, the divider and the footer are the artwork's own.
  bands: {
    masthead: { y: 0, height: STEP * 8, steps: 8 },
    heading: { y: SIXTH_HEADING.y, height: SIXTH_HEADING.height, steps: 14 },
    code: { y: STEP * 22, height: STEP * 45, steps: 45 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns: a rail a step wider than the artwork's, and the panel gives the
  // step. The rail is the one azure column of the sheet and still runs the height
  // of the panel. {@link SIXTH_COLUMNS} says why six, and why it is not the mark
  // square's width.
  divisions: SIXTH_COLUMNS,
  rules: {
    width: SIXTH_BAR.width,
    gap: STEP,
    // A near-matched pair at 24 over 20, bracketing the title half a step above
    // its ink and half a step below its baseline, so both move with the title
    // the way the stack under it does. The upper bar lands on the band's own
    // top edge, which is the arithmetic of a title placed half a step in - and
    // is also why it reads as the masthead's lower lip rather than as the
    // title's upper bracket, which `DESIGN_LANGUAGE.md` records under **The
    // bars flanking the title, and what a pair has to differ by**.
    //
    // The thin one is `FLOORS.accentOnPaper` rather than the quarter step it
    // was until 2026.12.06. It is the pair that read worst of the three
    // measured: at a quarter step these rastered to `#D8ECFA` at 1.21:1
    // against the 2.28:1 the azure asks for, which is the azure gone. It keeps
    // its `y`, so the 8 px it gains go downward, away from the title.
    upper: { height: STEP / 2, y: SIXTH_STACK.titleInkTop - STEP / 2 },
    lower: { height: FLOORS.accentOnPaper, y: SIXTH_STACK.titleBaseline + STEP / 2 },
    gutter: SIXTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (SIXTH_BAR.width + SIXTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the third
  // composition's and the fifth's are, because a band of eight steps ends above
  // the recorded wordmark baseline. The follow line keeps the artwork's baseline
  // and takes its cap from the scale, so a smaller cap starts lower.
  runs: {
    wordmark: {
      inkTop: SIXTH_LOCKUP_TOP,
      cap: SIXTH_SCALE.masthead.cap,
      baseline: SIXTH_LOCKUP_TOP + SIXTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: SIXTH_STACK.titleInkTop,
      cap: SIXTH_SCALE.title.cap,
      baseline: SIXTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: SIXTH_STACK.subtitleInkTop,
      cap: ANCHOR_CAP,
      baseline: SIXTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: SIXTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: SIXTH_STACK.leadInBaseline,
      left: SIXTH_COLUMNS.spine.x + SIXTH_COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - SIXTH_SCALE.followLine.cap,
      cap: SIXTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the artwork's own inset beside it. The follow
  // line is set at 140 px rather than the artwork's 154, which hands this
  // composition the room the fourth had to buy by moving the inset.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: SIXTH_LOCKUP_TOP },
    footer: SIXTH_FOOTER_SLOT,
  },
  // Not one of them moved, which the fifth composition is the only other one
  // that can say.
  insets: { ...INSETS },
  // The panel's own freedom, narrowed as all three before it are and to bounds
  // of its own. The top padding is the shallowest of the four at both ends - a
  // step to a step and a half, against the fifth's step and a half to two, the
  // third's two to two and a half and the fourth's two and a half to three -
  // because a code field of 45 steps is 144 px taller than the artwork's and the
  // listing is set near the top of it rather than floated down the band.
  //
  // The left inset is the deepest of the four, at three steps to three and a
  // half where the fifth starts at two and a half and the other two at two. The
  // rail went out a step, so the listing goes out with it and keeps the gap it
  // had.
  //
  // The line spacing is the other three's, and that is not a choice: the
  // recorded range is 56 to 116 px, so the only bounds that are whole half steps
  // inside it are 1.5 and 2. Every set that narrows this figure to the half step
  // narrows it to the same pair.
  panelFreedom: {
    topPadding: { min: STEP, max: STEP * 1.5 },
    leftInset: { min: STEP * 3, max: STEP * 3.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The factor each role of the seventh composition's scale takes the anchor at.
 *
 * **The narrowest head of any composition, and the regions are why.** The
 * seventh is the first set drawn in a shape, shape C with its regions set as
 * Markdown, so an opening paragraph, a full-height column and footnotes carry
 * text beside the panel that no set before it had room for. The head names the
 * subject and gives the rest of the sheet to that text: the title leads at a
 * quarter above the anchor, and the two brand runs, the wordmark and the follow
 * line, share one cap an eighth above it. The scale spans 112 to 140, where the
 * fourth's, the narrowest before it, spans 112 to 168.
 *
 * The title's cap is also what shape C's title band holds. The title and the
 * subtitle are set between the list's column and the far bars, and at 140 the
 * longest title of the set, "Headings and Emphasis", fits the 2208 px that
 * leaves with nothing stepped down.
 */
const SEVENTH_FACTORS = { leadIn: 1, masthead: 1.125, followLine: 1.125, title: 1.25 };

/**
 * The seventh composition's type scale: the anchor at the four factors above,
 * derived exactly as the other four composed scales are.
 */
const SEVENTH_SCALE = Object.fromEntries(
  Object.entries(SEVENTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The bars flanking the seventh composition's title: the recorded pair, six
 * steps long where the recorded bars are nine.
 *
 * Shape C draws only the far pair, since the list's column frames the band on
 * the rail's side, and the title is set between that column and the far bars.
 * Six steps is what gives that span room for a title at the scale's cap: the
 * measure there is 2208 px, where the recorded bars leave 2064 and the longest
 * title of the set measures 2110 at 140 px of cap.
 */
const SEVENTH_BAR = { width: STEP * 6, gutter: SHEET_LANGUAGE.rules.gutter };

/**
 * The seventh composition's design language record, drawn in shape C with its
 * regions set as Markdown.
 *
 * **The grid is the recorded one, and the shape is the layout.** Shape C was
 * measured in the recorded composition, so this record keeps every band and
 * column and lets the shape do the moving: the list's column runs the height
 * under the masthead, the opening comes off the top of the code band and the
 * footnotes off its foot. What it changes is the palette, the scale, the bars'
 * length, the two display runs the scale moves, and the panel's freedom.
 */
const SEVENTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record. The first green
  // ground: a pine at 19.1 from the nearest ground drawn, the slate of the
  // fourth. The accent is a citron, the hot complement the guide puts in an
  // accent, at 1.54:1 on the paper, so on white it carries fills and the olive
  // below carries anything a reader reads.
  colors: {
    navy: "#0F2B18",
    white: "#FFFFFF",
    green: "#E2D25C",
    heading: "#1F2D26",
    greenOnWhite: "#6B6114",
  },
  // The panel's six inks, on the pine. Plain and comment are the ground's own
  // hue lightened, so the panel reads as one surface; the four coloured roles
  // are a sky, an apricot, a lime and a lavender, spread over hue and over
  // lightness, the closest pair of the six at 28.7 by CIE76.
  syntax: {
    plain: "#EEF5F0",
    comment: "#8FA398",
    identifier: "#9AD3F5",
    keyword: "#F2C38B",
    string: "#B9E58C",
    number: "#C9B8FF",
  },
  rules: {
    ...SHEET_LANGUAGE.rules,
    width: SEVENTH_BAR.width,
    gutter: SEVENTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (SEVENTH_BAR.width + SEVENTH_BAR.gutter),
  },
  // The title keeps the recorded baseline and takes the scale's cap, and the
  // wordmark keeps the lockup's recorded top, as every composed set that moved
  // its masthead cap does. The follow line keeps the recorded baseline.
  runs: {
    ...SHEET_LANGUAGE.runs,
    wordmark: {
      ...SHEET_LANGUAGE.runs.wordmark,
      inkTop: SHEET_LANGUAGE.brandSlots.logo.top,
      cap: SEVENTH_SCALE.masthead.cap,
      baseline: SHEET_LANGUAGE.brandSlots.logo.top + SEVENTH_SCALE.masthead.cap,
    },
    title: {
      ...SHEET_LANGUAGE.runs.title,
      inkTop: SHEET_LANGUAGE.runs.title.baseline - SEVENTH_SCALE.title.cap,
      cap: SEVENTH_SCALE.title.cap,
    },
    followLine: {
      ...SHEET_LANGUAGE.runs.followLine,
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - SEVENTH_SCALE.followLine.cap,
      cap: SEVENTH_SCALE.followLine.cap,
      // Placed from the mark square and its inset, as every composed set's is.
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
    },
  },
  // Narrowed to whole half steps inside the recorded ranges. The panel in
  // shape C is 28 steps tall under the opening and over the footnotes, so the
  // listing is a short one set near the top of it; the left inset is two steps
  // to two and a half, since the list's column already stands between the
  // listing and the trim.
  panelFreedom: {
    topPadding: { min: STEP, max: STEP * 1.5 },
    leftInset: { min: STEP * 2, max: STEP * 2.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  floors: { ...FLOORS },
};

/**
 * The factor each role of the eighth composition's scale takes the anchor at.
 *
 * **The follow line leads the scale, which no composition before this one
 * does.** The set is why. **JS Versions** is two `read` sheets: the payload is
 * source listed as text, so a reader comes to one of these for the listing and
 * not for the head above it. The three display runs therefore come down
 * together and the one that stays at the artwork's own figure is the follow
 * line, at 154 - the line that says where to go and read the rest of it. The
 * title is last of the three, which is the other half of the treatment and the
 * one ordering of the recorded four no set has taken.
 *
 * **The run that leads it is drawn on neither sheet of the set**, and that is
 * not this composition's doing: `followLine` is drawn only where the brand
 * footer strip is not, both sheets place the strip, and all eight compositions
 * record a cap for a run none of them draws while it is placeable. **A
 * `followLine` cap is the drawn route's figure, not the sheet's** in
 * `DESIGN_LANGUAGE.md` sets that out for the catalog; what is this set's own is
 * that it is the first composition whose other three runs were sized *from*
 * that figure. Those three are drawn - 140, 126 and 112 on the page - so the
 * treatment holds; what it cannot claim is that a reader sees the run it was
 * measured from.
 *
 * The scale spans 112 to 154, between the seventh's 112 to 140 and the
 * fourth's 112 to 168, and its four sit at 112, 126, 140 and 154 - one
 * eighth of the anchor apart at every step, which is the only even scale any
 * composition here has. Of the four, 112, 126 and 140 reach the page.
 *
 * **The 126 px title stands on its own terms**, which the record states at
 * length: it is what the two head bands paid to the code field, it is what
 * affords the longest bars any composition draws and so the most generous
 * measure of any set at 20.95 times its own cap, and a label on a listing is
 * what a `read` sheet's title is. What it costs is a title-to-subtitle step of
 * 1.125, the flattest head of the eight, so the title is told from the stack
 * below it by the bars that bracket it rather than by its size.
 */
const EIGHTH_FACTORS = { leadIn: 1, title: 1.125, masthead: 1.25, followLine: 1.375 };

/**
 * The eighth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the four scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 */
const EIGHTH_SCALE = Object.fromEntries(
  Object.entries(EIGHTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the eighth composition, and the masthead above it.
 *
 * **Both bands give, which no composition before this one does.** The masthead
 * comes down to nine steps and the heading band to twelve, and all four steps
 * go to the code field. Each band can spare them for the same reason: this is
 * the composition whose head is smallest at every run. A wordmark at 140 px of
 * cap does not need the artwork's eleven steps, and a title at 126 - the
 * smallest any composition sets - leaves the stack below it two steps shorter
 * than the artwork's own.
 *
 * The divider and the footer are the artwork's own, so every row below the code
 * field sits where the artwork puts it.
 */
const EIGHTH_HEADING = { y: STEP * 9, height: STEP * 12 };

/**
 * Where the eighth composition's masthead lockup starts.
 *
 * **Two steps, which centres the lockup to within 2 px.** The lockup is 242 px
 * tall in a band of 432, so there are 190 px of paper to divide and the half
 * step is the finest division the grid offers: 96 above leaves 94 below. The
 * fifth composition centres its lockup with room to spare and the sixth is
 * centred because its band is too short for anything else; this one is centred
 * because the arithmetic lands there on its own.
 */
const EIGHTH_LOCKUP_TOP = STEP * 2;

/**
 * The three display runs of the eighth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed half a step into the band as the
 * fifth composition's and the sixth's are. At a 126 px title cap the gaps come
 * out at 72.38 px and 64.34 px and the stack's lowest descender reaches 976.84
 * px against a band foot at 1008, so it clears by 31.16 px - tighter than the
 * sixth's 38.99 and the fifth's 35.08, and roomier than the third's 16.95. A
 * band two steps shorter than the artwork's holds a stack whose title is 15 px
 * shorter in cap, so the clearance is what the two steps cost.
 */
const EIGHTH_STACK = (() => {
  const titleInkTop = EIGHTH_HEADING.y + STEP / 2;
  const titleBaseline = titleInkTop + EIGHTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(EIGHTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ANCHOR_CAP;
  const leadInInkTop = subtitleBaseline + GAP_BELOW(ANCHOR_CAP);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The rail, the panel and the right margin of the eighth composition.
 *
 * **Eight steps, the widest rail any composition has drawn**, against the
 * fourth's seven and the artwork's five. The three steps come out of the panel
 * - 61 against the recorded 64 - rather than out of the right margin, which
 * keeps the artwork's six, as every composition since the fourth does.
 *
 * The set is the reason, and it is the same reason the head recedes. A `read`
 * sheet's subject is the source on it rather than the words above it, so the
 * sheet needs a left edge a reader finds without reading: the rail is the one
 * coloured column of the sheet and it runs the height of the panel, so at eight
 * steps it is the strongest edge any set draws.
 *
 * **The listing does not go out with it**, which the sixth composition's rail
 * did. {@link EIGHTH_LANGUAGE}'s `panelFreedom` keeps the artwork's own left
 * inset of two to two and a half steps, measured from the panel's left edge: a
 * rail of eight steps has already moved the code field 144 px right of where
 * the artwork starts it, and a deep inset on top of that pushes a long
 * reference line into the right margin.
 */
const EIGHTH_COLUMNS = {
  spine: { x: 0, width: STEP * 8, steps: 8 },
  panel: { x: STEP * 8, width: STEP * 61, steps: 61 },
  rightMargin: { x: STEP * 69, width: STEP * 6, steps: 6 },
};

/**
 * The bars flanking the eighth composition's title: a near-matched pair.
 *
 * `FLOORS.accentOnPaper` over a half step, 20 px over 24, which is a difference
 * of 4 px. The recorded bars are 45 px over 20; the third's are a matched pair
 * at half a step, the fourth's a matched pair at the floor, the fifth's the
 * floor over a half step - these same two figures, in this same order - and the
 * sixth's a half step over the floor.
 *
 * **It was recorded as the artwork's direction inverted, and as a pair no
 * composition before this one has, until 2026.12.08.** Two claims, both wrong.
 * A pair has to differ by 12 px before a record may call it a direction,
 * because a drawn row at the narrowest width the page draws is 10.11 sheet px
 * and the quarter step is the finest division of the grid that clears one;
 * scanned off the page on 2026.12.07 this pair gives four drawn rows against
 * five at the wide layout and one against two at the narrow width and 1x. And
 * the fifth composition draws the same two figures in the same order, which the
 * sentence before this one already said. **The bars flanking the title, and
 * what a pair has to differ by** in `DESIGN_LANGUAGE.md` has the derivation,
 * the readings, what the upper bar's abutting the masthead does to the bracket,
 * and the arithmetic for widening a pair - which is a design decision rather
 * than a record one. The pair is unchanged; the sentence is what moved.
 *
 * Both figures clear `FLOORS.accentOnPaper`, and that is not a free choice: the
 * sixth composition's record states what a quarter step rasters to, which is
 * 1.21:1 against the 2.28:1 its accent asks for. Twenty pixels is the floor and
 * the thin bar is set at it.
 *
 * Eight steps long, the longest any composition has drawn, and the title at the
 * bottom of the scale is what affords it. The measure is the canvas less a bar
 * and a gutter either side, so a longer bar is a shorter measure: this one
 * leaves 2640 px, which is 20.95 times the 126 px cap where the artwork's 2544
 * is 18.0 times its 141. The smallest title of any set still reads in a more
 * generous measure than the artwork's own.
 */
const EIGHTH_BAR = { width: STEP * 8, gutter: STEP * 2 };

/**
 * How far the eighth composition's follow line sits from the mark square.
 *
 * **The one inset this composition moves, and the follow line leading the scale
 * is the whole of why.** At the artwork's own six steps the run starts at 576
 * px and its region is the canvas less that and the right margin, 2736 px - and
 * at the 154 px cap the scale names, the tagline measures 2797.27 px there, so
 * the composer steps the run down to 150, where it measures 2724.62. A composed
 * set must compose with nothing stepped down, so the figure the scale names has
 * to be the figure drawn.
 *
 * Four steps is the widest inset that draws it: five leaves the run 2784 px,
 * which is 13.27 short, and four leaves 2832 and 34.73 px of slack. It is the
 * only inset of the eight that moves, which no composed set before this one has
 * needed: the fourth bought room for its follow line by moving this same inset
 * outward, and this is the same trade read the other way.
 *
 * **Its whole scope is the drawn route, and it is kept for that.** The run it
 * moves is drawn only where the brand footer strip is not - neither sheet of
 * this set draws one on the page - so what the inset buys is a sheet composed
 * with no brand composing with nothing stepped down: the Node suite, a bare
 * clone, and any caller that does not fetch the assets. Without it that route
 * steps this run from 154 to 150, which would leave a composed set with a
 * figure it draws nowhere at all.
 */
const EIGHTH_FOLLOW_LINE_INSET = STEP * 4;

/**
 * The eighth composition's footer slot, derived the way the four before it are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const EIGHTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The eighth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the four composed records before it are,
 * and the one that moves the most steps in both directions at once.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 9 | two to the code field |
 * | Heading band | 14 steps | 12 | two to the code field |
 * | Code band | 42 steps | 46 | the four above |
 * | Spine column | 5 steps | 8 | three from the panel |
 * | Panel column | 64 steps | 61 | three to the rail |
 *
 * Both totals hold at 75 steps, so the bands still tile the canvas top to
 * bottom and the columns still tile it left to right. The divider and the
 * footer are the artwork's own.
 *
 * **The code field is the largest any composition has given it**, at 46 steps
 * against the sixth's 45 and the artwork's 42, and the set is why. Two `read`
 * sheets carry source a reader reads on the sheet itself rather than a summary
 * of something they will run elsewhere, so the listing is the sheet and the
 * head is a label on it.
 */
const EIGHTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record. The catalog's first
  // warm ground, and its first warm colour: an umber at 21.0 by CIE76 from the
  // nearest ground drawn, the pine of the seventh, and the only one of the
  // eight whose hue sits outside the 150 to 297 degree band the other seven
  // share, at 78. The guide keeps every hot colour, pink and purple off a
  // ground, which a sixth of full saturation at a lightness of 14 answers.
  //
  // **It is not the warm counterpart of the fifth's graphite**, which is what
  // this comment and the record both said until 2026.12.08. The figures do not
  // put the two together: `#30220B` is L* 14.4 at a chroma of 17.1, which is
  // 2.30 times the graphite `#1B1F29`'s 7.4 - the lowest of the eight - and
  // level with `javascript-dom`'s 18.9 and `markdown-writing`'s 18.5, both of
  // which the record treats as colours. Against the grey of its own lightness
  // it stands 17.08 by CIE76 where the graphite stands 7.41, and the page
  // agrees at both widths: the masthead and the code panel read as a dark
  // chocolate rather than as a warm grey. The colour is unchanged and is the
  // point of the set; what changed is the sentence beside it. **Neutral or
  // colour, and the figure that decides it** in the record carries every
  // ground's chroma, and `tools/test-set-compositions.mjs` holds each one
  // against the colour it is written beside.
  //
  // The accent is a periwinkle, 32.7 from the nearest accent drawn, the azure
  // of the sixth, and the cool complement of the ground. The guide keeps bright
  // pinks out of an accent and this is a blue-violet rather than a violet, at
  // 6.37:1 on the ground: the rail is 384 px of it and the divider and the bars
  // carry it across. The display ink on paper takes the ground's cast.
  colors: {
    navy: "#30220B",
    white: "#FFFFFF",
    green: "#A99BF2",
    heading: "#2F2A22",
    // The substitution, live here as it is in all five palettes before it: the
    // accent reaches 2.43:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same
    // periwinkle darkened until it clears the text floor, at 6.52:1.
    greenOnWhite: "#5B4AC4",
  },
  // The six inks of the code panel, each measured on the umber. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to
  // the middle, so the panel still reads as one surface; plain is not
  // `#FFFFFF`, for the reason no composed set's is - a long listing set in pure
  // white on a dark ground haloes, and these two sheets carry the longest
  // listings of any set.
  //
  // The four coloured roles are built away from the accent rather than across
  // it, which is the opposite of the fifth and the sixth: the identifier is the
  // accent's own light tint and the other three are a sky, a lime and a salmon,
  // so the roles a reader tells apart most often - identifier against keyword,
  // string against number - are the two widest-apart pairs on the wheel. The
  // guide puts no ink in a yellow or a pink. They spread over 8.13 to 11.09:1,
  // and the closest pair of the six is plain against comment at 32.5 by CIE76.
  syntax: {
    plain: "#F6F1E7",
    comment: "#A0978A",
    identifier: "#C0B2FF",
    keyword: "#7FD8E8",
    string: "#BDE88A",
    number: "#FFAE9B",
  },
  // The bands: the masthead gives two steps and the heading band two, and all
  // four go to the code field. The divider and the footer are the artwork's own.
  bands: {
    masthead: { y: 0, height: STEP * 9, steps: 9 },
    heading: { y: EIGHTH_HEADING.y, height: EIGHTH_HEADING.height, steps: 12 },
    code: { y: STEP * 21, height: STEP * 46, steps: 46 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns: the widest rail any composition draws, and the panel gives the
  // three steps. {@link EIGHTH_COLUMNS} says why eight, and why the listing
  // does not go out with it.
  divisions: EIGHTH_COLUMNS,
  rules: {
    width: EIGHTH_BAR.width,
    gap: STEP,
    // A near-matched pair at 20 over 24, bracketing the title half a step above
    // its ink and half a step below its baseline, so both move with the title
    // the way the stack under it does. The upper bar lands on the band's own
    // top edge, which is the arithmetic of a title placed half a step in - and
    // is also why it reads as the masthead's lower lip rather than as the
    // title's upper bracket: at the narrow width and 1x the row where the two
    // meet is the accent over the umber at that row's share, `#7B707D`, a grey.
    // So what brackets this title is really the lower bar. **The bars flanking
    // the title, and what a pair has to differ by** in `DESIGN_LANGUAGE.md` has
    // the readings.
    upper: { height: FLOORS.accentOnPaper, y: EIGHTH_STACK.titleInkTop - STEP / 2 },
    lower: { height: STEP / 2, y: EIGHTH_STACK.titleBaseline + STEP / 2 },
    gutter: EIGHTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (EIGHTH_BAR.width + EIGHTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the third
  // composition's, the fifth's and the sixth's are, because a band of nine
  // steps ends above the recorded wordmark baseline. The follow line keeps the
  // artwork's baseline and the artwork's cap, which is the one figure of the
  // scale this composition does not move - and the inset below is moved so
  // that it is drawn at it.
  runs: {
    wordmark: {
      inkTop: EIGHTH_LOCKUP_TOP,
      cap: EIGHTH_SCALE.masthead.cap,
      baseline: EIGHTH_LOCKUP_TOP + EIGHTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: EIGHTH_STACK.titleInkTop,
      cap: EIGHTH_SCALE.title.cap,
      baseline: EIGHTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: EIGHTH_STACK.subtitleInkTop,
      cap: ANCHOR_CAP,
      baseline: EIGHTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: EIGHTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: EIGHTH_STACK.leadInBaseline,
      left: EIGHTH_COLUMNS.spine.x + EIGHTH_COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - EIGHTH_SCALE.followLine.cap,
      cap: EIGHTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + EIGHTH_FOLLOW_LINE_INSET,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the inset beside it brought in two steps.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: EIGHTH_LOCKUP_TOP },
    footer: EIGHTH_FOOTER_SLOT,
  },
  // One inset moved, and {@link EIGHTH_FOLLOW_LINE_INSET} is the whole of why.
  insets: { ...INSETS, followLineFromMark: EIGHTH_FOLLOW_LINE_INSET },
  // The panel's own freedom, narrowed as all four before it are and to bounds
  // of its own. **The top padding is the widest window any composition
  // allows**, at a step to two steps where every set before it takes a half
  // step of freedom: a code field of 46 steps is 192 px taller than the
  // artwork's, and the two sheets of this set are a short reference table and a
  // long one, so the padding has to be able to float the short one without
  // crowding the long one.
  //
  // The left inset is the artwork's own two steps to two and a half, measured
  // from the panel's left edge - the one figure of this record the widest rail
  // did not move, and {@link EIGHTH_COLUMNS} says why.
  //
  // The line spacing is every other composed set's, and that is not a choice:
  // the recorded range is 56 to 116 px, so the only bounds that are whole half
  // steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP, max: STEP * 2 },
    leftInset: { min: STEP * 2, max: STEP * 2.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};
/**
 * The factor each role of the ninth composition's scale takes the anchor at.
 *
 * **The title and the wordmark share one cap, which no composition before this
 * one does.** Five of the six orderings of the display runs had been drawn
 * and one tie had - the seventh sets its masthead and its follow line together
 * - so what was left to take was a tie across the two runs a reader actually
 * reads at the top of a sheet. At 154 each, the sheet's own name is set as
 * large as the brand's, and the head is one line of type rather than a ladder.
 *
 * The set is why. Seven sheets about work that finishes later and about the two
 * collections a reader reaches for instead of an object or an array: every one
 * of them is a comparison, so the title is the claim the sheet makes and has no
 * business being set smaller than the wordmark above it.
 *
 * The scale spans 112 to 154, the eighth's span, and sits at 112, 126, 154 and
 * 154 - the only scale here with two runs on one step and the only one whose
 * steps are uneven by design: an eighth of the anchor from the lead-in to the
 * follow line, then two eighths to the pair above.
 */
const NINTH_FACTORS = { leadIn: 1, followLine: 1.125, title: 1.375, masthead: 1.375 };

/**
 * The ninth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the five scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 */
const NINTH_SCALE = Object.fromEntries(
  Object.entries(NINTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the ninth composition.
 *
 * **Thirteen steps, and the one step of the grid this composition moves.** A
 * title at 154 is 13 px taller in cap than the artwork's, so the obvious
 * reading is that the band has to grow; the arithmetic says the opposite. The
 * two runs under the title are at the anchor, and every gap in the stack is a
 * share of the cap above it, so what the band has to hold is 564.92 px of ink
 * and descender from the title's ink top. Three quarters of a step in, that
 * ends at 1128.92 against a band foot at 1152, clearing by 23.08 px - roomier
 * than the third composition's 16.95 and tighter than the eighth's 31.16.
 *
 * The step goes to the code field, which is the only place a step taken here
 * has ever gone.
 */
const NINTH_HEADING = { y: STEP * 11, height: STEP * 13 };

/**
 * Where the ninth composition's masthead lockup starts.
 *
 * **Three steps, which centres the lockup to within 2 px in a band this
 * composition does not move.** The band is the artwork's own eleven steps, 528
 * px, and the lockup is 242 px tall, so there are 286 px of paper to divide:
 * 144 above leaves 142 below. The eighth composition centres its lockup in a
 * band it shortened; this one centres it in the band the artwork drew, which it
 * can do because the wordmark came down from 220 to 154 and the lockup's height
 * is the logo slot's rather than the cap's.
 */
const NINTH_LOCKUP_TOP = STEP * 3;

/**
 * The three display runs of the ninth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed three quarters of a step into the
 * band. That inset is the composition's own: at half a step the upper bar would
 * land on the band's top edge, as the eighth's does, where it reads as the
 * masthead's lower lip rather than as the title's bracket; at a full step the
 * stack clears the band's foot by 11.08 px, which is tighter than any
 * composition here draws. Three quarters puts the bar 12 px inside the band and
 * leaves 23.08 px under the stack.
 */
const NINTH_STACK = (() => {
  const titleInkTop = NINTH_HEADING.y + STEP * 0.75;
  const titleBaseline = titleInkTop + NINTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(NINTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ANCHOR_CAP;
  const leadInInkTop = subtitleBaseline + GAP_BELOW(ANCHOR_CAP);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the ninth composition's title: the first true direction.
 *
 * **The bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` settles that a pair has to differ by 12 px before a
 * record may call it a direction, because a drawn row at the narrowest width
 * the page draws is 10.11 sheet px. Every pair before this one is inside that:
 * the third's and the fourth's are matched, the fifth's and the sixth's and the
 * eighth's differ by 4 px, and only the artwork's own 45 over 20 clears it.
 *
 * This pair is `FLOORS.accentOnPaper` over three quarters of a step, 20 over
 * 36, a difference of 16 px. So it is the first composed set to draw a pair a
 * reader can see the direction of - the seventh carries the artwork's own 45
 * over 20 unchanged, which clears the 12 px without having chosen to - and the
 * direction here is thin over thick, the artwork's own inverted, which is a
 * claim this record may make and the eighth's could not.
 *
 * Six steps long, against the artwork's nine and the eighth's eight. The
 * measure is the canvas less a bar and a gutter either side, so a shorter bar
 * is a longer measure: this one leaves 2832 px, which is 18.39 times the 154 px
 * cap where the artwork's 2544 is 18.04 times its 141. A title 13 px above the
 * artwork's own reads in very nearly the artwork's measure, and that is what
 * the short bar buys.
 */
const NINTH_BAR = { width: STEP * 6, gutter: STEP * 2 };

/**
 * The ninth composition's footer slot, derived the way the four before it are.
 *
 * It comes out at the recorded 3312 px. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const NINTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The ninth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the six composed records before it are,
 * and the one that moves fewest steps of any composition that moves one at all.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Heading band | 14 steps | 13 | one to the code field |
 * | Code band | 42 steps | 43 | the one the heading band gave |
 *
 * Every column is the artwork's own, so the rail, the panel and the right
 * margin sit where they have always sat, and the masthead, the divider and the
 * footer bands do too. The total holds at 75 steps either way.
 *
 * **One step is the whole of the grid's claim, and that is deliberate.** This
 * composition is told apart by its colour, by a head set at one cap and by the
 * first bar pair wide enough to read as a direction. A grid rearranged on top
 * of those would be a fourth change competing with the three, and the seventh
 * composition already settled that a set may move no step at all and still be
 * its own.
 */
const NINTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record. The catalog's first
  // teal ground, in the one hue family none of the eight before it uses: at a
  // hue of 194 it sits between the pine of the seventh at 150 and the slate of
  // the fourth at 227, and it is 14.8 by CIE76 from the pine, which is the
  // nearest ground drawn. That figure is the closest any two grounds here
  // stand, and it is stated rather than smoothed over: eight dark grounds in a
  // band twelve L* units wide is a crowded space, and the honest reading is
  // that the hue is new and the distance is modest.
  //
  // **It is a colour and not a neutral**, at a chroma of 17.5 - level with the
  // umber's 17.1, which **Neutral or colour, and the figure that decides it**
  // records as this catalog's first warm colour, and well clear of the
  // graphite's 7.4. It was the lightest ground the catalog drew until the
  // tenth's cerulean reached 23.2, at L* 20.9 against the pine's 14.9, which is
  // what buys the distance from it.
  //
  // The accent is a rose at a hue of 14, which is the teal's own complement to
  // within a degree, so the 60-30-10 split the guide asks for is a cool ground,
  // a white panel and a complementary hot accent exactly as it describes it.
  // The guide bars bright pinks from an accent and this is not one: at a chroma
  // of 38.6 it is the second least saturated accent the catalog has, after the
  // sixth's azure at 36.1, and it is 22.9 from the nearest accent drawn, the
  // fifth's coral. The display ink on paper takes the ground's cast.
  colors: {
    navy: "#003938",
    white: "#FFFFFF",
    green: "#E98A96",
    heading: "#1E2E2E",
    // The substitution, live here as it is in all six palettes before it: the
    // accent reaches 2.46:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same rose
    // darkened until it clears the text floor, at 5.29:1, and it keeps the
    // accent's own chroma to within four points rather than turning into a
    // crimson on the way down.
    greenOnWhite: "#AC4D5B",
  },
  // The six inks of the code panel, each measured on the teal. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to
  // the middle, so the panel still reads as one surface; plain is not
  // `#FFFFFF`, for the reason no composed set's is - a long listing set in pure
  // white on a dark ground haloes.
  //
  // The four coloured roles are built away from the accent, as the eighth's
  // are and for the same reason read the other way: the accent here is a rose,
  // and the guide keeps pink out of anything a reader has to read, so no ink
  // is drawn anywhere near it. They are a sky, a marigold, a lime and a lilac,
  // which puts the two pairs a reader tells apart most often - identifier
  // against keyword, string against number - on opposite sides of the wheel.
  // They spread over 5.54 to 11.40:1, and the closest pair of the six is
  // comment against identifier at 25.5 by CIE76.
  syntax: {
    plain: "#EAF4F2",
    comment: "#95B0AD",
    identifier: "#8ECBF2",
    keyword: "#F3C070",
    string: "#B5E68C",
    number: "#CDB6F5",
  },
  // The bands: the heading band gives one step and the code field takes it.
  // The masthead, the divider and the footer are the artwork's own.
  bands: {
    masthead: { y: 0, height: STEP * 11, steps: 11 },
    heading: { y: NINTH_HEADING.y, height: NINTH_HEADING.height, steps: 13 },
    code: { y: STEP * 24, height: STEP * 43, steps: 43 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns are the artwork's own, every one of them.
  divisions: { ...SHEET_LANGUAGE.divisions },
  rules: {
    width: NINTH_BAR.width,
    gap: STEP,
    // Thin over thick, 20 over 36, bracketing the title half a step above its
    // ink and half a step below its baseline, so both move with the title the
    // way the stack under it does. {@link NINTH_BAR} says why this is the first
    // composed pair a record may call a direction.
    upper: { height: FLOORS.accentOnPaper, y: NINTH_STACK.titleInkTop - STEP / 2 },
    lower: { height: STEP * 0.75, y: NINTH_STACK.titleBaseline + STEP / 2 },
    gutter: NINTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (NINTH_BAR.width + NINTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the third
  // composition's and the three after it are, and here that lands it centred in
  // a band nothing moved. The follow line keeps the artwork's baseline and its
  // inset: at 126 it is 28 px under the cap the artwork draws it at, so the run
  // fits the region the artwork leaves and no inset has to move for it.
  runs: {
    wordmark: {
      inkTop: NINTH_LOCKUP_TOP,
      cap: NINTH_SCALE.masthead.cap,
      baseline: NINTH_LOCKUP_TOP + NINTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: NINTH_STACK.titleInkTop,
      cap: NINTH_SCALE.title.cap,
      baseline: NINTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: NINTH_STACK.subtitleInkTop,
      cap: ANCHOR_CAP,
      baseline: NINTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: NINTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: NINTH_STACK.leadInBaseline,
      left: SHEET_LANGUAGE.divisions.spine.x + SHEET_LANGUAGE.divisions.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      // Derived from the baseline and this composition's own cap, as the third
      // and the twelfth derive theirs, and the one figure this correction moved:
      // the run is set at 126 under a baseline the artwork drew at 154, so its
      // ink starts 28 px below where the artwork's did and not level with it.
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - NINTH_SCALE.followLine.cap,
      cap: NINTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the artwork's own insets beside it.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: NINTH_LOCKUP_TOP },
    footer: NINTH_FOOTER_SLOT,
  },
  // No inset moves, which is the first composed record that can say so since
  // the seventh: the follow line is set under the artwork's own cap rather than
  // at it, so the run has room where it stands.
  insets: { ...INSETS },
  // The panel's own freedom, narrowed as the six before it are and to bounds of
  // its own. **The top padding starts at a step and a half**, which only
  // `javascript-statements` also does - three of the other five start at a step
  // and two above it - and the code field is why: at 43 steps it is a step taller
  // than the artwork's, so a short listing floats without the padding having to
  // reach the artwork's floor.
  //
  // The left inset is the artwork's own two steps to two and a half, measured
  // from the panel's left edge, and the line spacing is every other composed
  // set's, which is not a choice: the recorded range is 56 to 116 px, so the
  // only bounds that are whole half steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP * 1.5, max: STEP * 2 },
    leftInset: { min: STEP * 2, max: STEP * 2.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};
/**
 * The factor each role of the tenth composition's scale takes the anchor at.
 *
 * **The follow line over the title over the wordmark, which is the last of the
 * six orderings of the three display runs.** The ninth composition's record
 * named it as the one left unused, and this is it: the eighth leads with the
 * follow line and puts the wordmark second, so what was never drawn is the
 * follow line leading with the title under it.
 *
 * The set is why. Three subjects - **JS Classes**, **JS Regular Expressions**
 * and **JS Modules** - whose common subject is a declaration somebody else's
 * code has to fit: a class says what its instances carry, a pattern says what a
 * string must look like, a module says what is visible outside it. A sheet
 * about a declaration is one of a series before it is a claim of its own, so
 * the series' own line leads and the sheet's name sits under it.
 *
 * The scale spans 112 to 154, which the eighth and the ninth also span, and the
 * four sit at 112, 126, 140 and 154 - evenly spaced, an eighth of the anchor
 * apart at every step, which only the eighth is as well. That is deliberate:
 * two compositions lead with the follow line, they take the same four caps, and
 * which of the title and the wordmark sits under it is the whole of what tells
 * them apart.
 */
const TENTH_FACTORS = { leadIn: 1, masthead: 1.125, title: 1.25, followLine: 1.375 };

/**
 * The tenth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the six scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 */
const TENTH_SCALE = Object.fromEntries(
  Object.entries(TENTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    return [
      role,
      {
        cap,
        stem: Math.round(cap * TYPE_ROLES[role].stemShare),
        stemShare: TYPE_ROLES[role].stemShare,
        fontWeight: TYPE_ROLES[role].fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the tenth composition: the artwork's own fourteen steps.
 *
 * **Nothing here needed a step.** The title is set at 140, a single pixel under
 * the artwork's own 141, so the stack this band has to hold is the artwork's
 * stack to within a pixel and the band that held it still holds it. The step
 * this composition moves comes out of the masthead instead, where a wordmark at
 * 126 against the artwork's 220 leaves room that nothing is using.
 */
const TENTH_HEADING = { y: STEP * 10, height: STEP * 14 };

/**
 * Where the tenth composition's masthead lockup starts.
 *
 * **Two and a half steps, which centres the lockup to within 2 px in a band one
 * step shorter than the artwork's.** The band is 480 px and the lockup is 242
 * px tall, so there are 238 px of paper to divide: 120 above leaves 118 below.
 * The eighth composition centres its lockup in a band it shortened by two steps
 * and the ninth centres its in a band it did not move at all; this one takes the
 * single step a 126 px wordmark can spare and still centres what is left.
 */
const TENTH_LOCKUP_TOP = STEP * 2.5;

/**
 * The three display runs of the tenth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed two whole steps into the band.
 * That inset is the deepest any composition here draws, and it is the bar above
 * the title that asks for it: a bar of three quarters of a step, set a step
 * clear of the title's ink, needs 48 px of band above the ink top before it is
 * drawn at all, and **The bars flanking the title, and what a pair has to
 * differ by** in `DESIGN_LANGUAGE.md` asks for a half step of paper over it so
 * that it reads as the title's bracket rather than as the masthead's lower lip.
 * Two steps leaves a whole step of paper there and 33.12 px under the stack.
 */
const TENTH_STACK = (() => {
  const titleInkTop = TENTH_HEADING.y + STEP * 2;
  const titleBaseline = titleInkTop + TENTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(TENTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ANCHOR_CAP;
  const leadInInkTop = subtitleBaseline + GAP_BELOW(ANCHOR_CAP);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the tenth composition's title: the ninth's direction
 * inverted, and the artwork's own restored.
 *
 * The ninth composition is the first composed set to draw a pair a record may
 * call a direction, at `FLOORS.accentOnPaper` over three quarters of a step -
 * thin over thick, which is the artwork's own 45 over 20 the other way round.
 * This pair is 36 over 20, a difference of 16 px, so it clears the same 12 px
 * floor and reads the artwork's way: thick over thin.
 *
 * Seven steps long, which no composition here draws - the artwork's own is nine,
 * the eighth's eight and the ninth's six. The measure is the canvas less a bar
 * and a gutter either side, so a longer bar is a shorter measure: this one
 * leaves 2736 px, which is 19.54 times the 140 px cap where the artwork's 2544
 * is 18.04 times its 141. A title a pixel under the artwork's own is therefore
 * set in a measure four steps longer, and that is what the shorter bar buys.
 */
const TENTH_BAR = { width: STEP * 7, gutter: STEP * 2 };

/**
 * The inset the tenth composition's follow line is drawn from the mark square
 * at, and the third time a composition moves this one.
 *
 * **A display run may lead the scale only if the room for it is found**, which
 * is the lesson the eighth composition's record states at length: at the
 * artwork's own six steps the tagline is set in 2736 px and measures 2797.27 px
 * at a 154 px cap, so the composer steps it down and the set fails the clean
 * compose every composed set has to pass. The eighth brought the inset to four
 * steps, which leaves the run 2832 px.
 *
 * This composition leads with the same cap and brings the inset in to four and a
 * half steps instead, which leaves 2808 px - 10.73 px of slack over the run's
 * own measure. It is the only inset the catalog draws at a half step and the
 * smallest slack it draws one at, and the reason to take it rather than the
 * eighth's four is
 * that the two compositions that lead with this run should not share the figure
 * that lets them: the eighth's four steps is the room a 154 px tagline needs,
 * and four and a half is the room it fits in.
 */
const TENTH_FOLLOW_LINE_INSET = STEP * 4.5;

/**
 * The tenth composition's footer slot, derived the way the five before it are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const TENTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The tenth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the seven composed records before it are.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 10 | one to the code field |
 * | Code band | 42 steps | 43 | the one the masthead gave |
 *
 * **The one band that can spare a step is the one whose run came down
 * furthest.** The wordmark is at 126 against the artwork's 220, so the masthead
 * band is holding 94 px of cap it no longer carries; the heading band is holding
 * a title a single pixel under the artwork's own and cannot spare anything. The
 * sixth composition reads the same way at three times the size - it takes three
 * steps out of the masthead and leaves the heading band alone - and this is the
 * smallest move of that shape the catalog makes.
 *
 * Every column is the artwork's own, which the seventh and the ninth can also
 * say. The total holds at 75 steps either way.
 */
const TENTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record.
  //
  // **The first ground in the fifty-two degrees between the slate of the fourth
  // and the graphite of the fifth**, at a hue of 249, which is the widest arc
  // of the cool half the catalog leaves unoccupied - the sixth's midnight at
  // 281 sits two degrees past the graphite and closes nothing. It is 17.8 by
  // CIE76 from the nearest ground drawn, the sixth's midnight at 17.77, with
  // the fourth's slate the same figure at 17.80, which is roomier than four of
  // the seven nearest-neighbour distances already on record and tighter than
  // three.
  //
  // It is also **the lightest ground the catalog draws**, at L* 23.2 against
  // the ninth's 20.9, and the ninth's teal is the third nearest at 18.0, where
  // the lightness is not what buys the distance: with the 2.3 of L* between
  // them taken out the two still stand 17.8 apart on chroma and hue, so the
  // separation there is the hue's. A cerulean
  // is a cool colour and the guide's background rule allows it without
  // argument, so nothing here is held down the way the eighth's umber is.
  //
  // The accent is a tangerine at a hue of 57, twelve degrees off the ground's
  // exact complement rather than on it - the complement is a 69 degree amber
  // and the third composition already draws one at 77. At 28.1 from the nearest
  // accent drawn, the fifth's coral, it is sixth of the eight accents the
  // catalog can rank that way, and at a chroma of
  // 71.0 it is the most saturated of them all - above the arrays set's own
  // green at 61.6 and the seventh's citron at 59.7: the guide keeps a bright
  // pink and a neon out
  // of an accent and an orange at full chroma is neither, but the figure is
  // stated here rather than left to be measured, because it is the one place
  // this palette sits at an extreme of the catalog. The display ink on paper
  // takes the ground's cast.
  colors: {
    navy: "#003C54",
    white: "#FFFFFF",
    green: "#E87828",
    heading: "#1E2A32",
    // The substitution, live here as it is in all seven palettes before it: the
    // accent reaches 2.94:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same tangerine
    // darkened until it clears the text floor, at 4.66:1, and it keeps the
    // accent's own chroma to a tenth of a point rather than arriving as a brown.
    greenOnWhite: "#C05400",
  },
  // The six inks of the code panel, each measured on the cerulean. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to the
  // middle, so the panel still reads as one surface; plain is not `#FFFFFF`, for
  // the reason no composed set's is - a long listing set in pure white on a dark
  // ground haloes.
  //
  // The identifier is the accent's own light tint, as the eighth's is, and the
  // other three are a sky, a lime and a lilac. What that buys is the one thing
  // a six ink panel is for: identifier against keyword stands 174 degrees from
  // it and string against number the same 174, so both of the pairs a reader
  // tells apart most often are six degrees off a half turn of the wheel, which
  // no palette here has managed for both at once. They spread over 5.21 to
  // 10.38:1, and the closest pair of the six is plain against comment at 24.9
  // by CIE76.
  syntax: {
    plain: "#EAF1F6",
    comment: "#9CAFB8",
    identifier: "#F6BC8E",
    keyword: "#7CC8F7",
    string: "#A6E084",
    number: "#CBB2F6",
  },
  // The bands: the masthead gives one step and the code field takes it. The
  // heading, the divider and the footer are the artwork's own.
  bands: {
    masthead: { y: 0, height: STEP * 10, steps: 10 },
    heading: { y: TENTH_HEADING.y, height: TENTH_HEADING.height, steps: 14 },
    code: { y: STEP * 24, height: STEP * 43, steps: 43 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns are the artwork's own, every one of them.
  divisions: { ...SHEET_LANGUAGE.divisions },
  rules: {
    width: TENTH_BAR.width,
    gap: STEP,
    // Thick over thin, 36 over 20, which is the ninth's pair the other way round
    // and the artwork's own direction restored. The upper bar is set a whole
    // step above the title's ink top, so a 36 px bar still leaves 12 px of paper
    // between its underside and the ink; the lower sits half a step under the
    // baseline, as every composed pair but the third's and the seventh's does -
    // those two leave it above the baseline, the seventh by keeping the
    // artwork's own figure. {@link TENTH_BAR} says why the pair is a direction
    // and what the seven steps cost.
    upper: { height: STEP * 0.75, y: TENTH_STACK.titleInkTop - STEP },
    lower: { height: FLOORS.accentOnPaper, y: TENTH_STACK.titleBaseline + STEP / 2 },
    gutter: TENTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (TENTH_BAR.width + TENTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the five
  // compositions before it are, and here that lands it centred in a band one
  // step shorter than the artwork's. The follow line keeps the artwork's
  // baseline and the artwork's cap - the one figure of this scale that does not
  // move - and the inset below is brought in so that it is drawn at it.
  runs: {
    wordmark: {
      inkTop: TENTH_LOCKUP_TOP,
      cap: TENTH_SCALE.masthead.cap,
      baseline: TENTH_LOCKUP_TOP + TENTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: TENTH_STACK.titleInkTop,
      cap: TENTH_SCALE.title.cap,
      baseline: TENTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: TENTH_STACK.subtitleInkTop,
      cap: ANCHOR_CAP,
      baseline: TENTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: TENTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: TENTH_STACK.leadInBaseline,
      left: SHEET_LANGUAGE.divisions.spine.x + SHEET_LANGUAGE.divisions.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - TENTH_SCALE.followLine.cap,
      cap: TENTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + TENTH_FOLLOW_LINE_INSET,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the inset beside it brought in a step and a
  // half.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: TENTH_LOCKUP_TOP },
    footer: TENTH_FOOTER_SLOT,
  },
  // One inset moved, and {@link TENTH_FOLLOW_LINE_INSET} is the whole of why.
  insets: { ...INSETS, followLineFromMark: TENTH_FOLLOW_LINE_INSET },
  // The panel's own freedom, narrowed as the seven before it are and to bounds
  // of its own. **This is the only composition to leave both the padding and the
  // inset a whole step of freedom**, and the eight sheets of the set are why:
  // three subjects rather than one, so a pattern listing and a module's export
  // list are composed by the same set and do not want the same figure. The
  // eighth leaves its padding a whole step and its inset a half; the third
  // leaves its inset a whole step and its padding a half.
  //
  // The top padding runs from two steps to three, reaching the three steps that
  // only `javascript-elements` also reaches; the left inset runs from two and a
  // half to three and a half, measured from the panel's left edge, reaching the
  // three and a half `javascript-dom` also reaches from half a step shallower.
  // The line spacing is every other
  // composed set's, which is not a choice: the recorded range is 56 to 116 px,
  // so the only bounds that are whole half steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP * 2, max: STEP * 3 },
    leftInset: { min: STEP * 2.5, max: STEP * 3.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};
/**
 * The factor each role of the eleventh composition's scale takes the anchor at.
 *
 * **The title level with the follow line, which is the third and last of the
 * ties.** The tenth composition's record closed by naming what a later set here
 * still had: the orderings of the three display runs were used up, two of the
 * three ties had been drawn - the seventh levels its masthead with its follow
 * line, the ninth its title with its wordmark - and the one left was the title
 * level with the follow line. This is it.
 *
 * The set is why, and this set is one sheet. A master cheatsheet carries the
 * takeaway from every sibling in its section, so the sheet's own name and the
 * line the whole catalog follows are making the same claim: *this is the
 * category*. Two runs making one claim are set at one cap, and the wordmark
 * sits under them because a summary of fifty-nine sheets is the category's
 * statement rather than the brand's.
 *
 * The scale spans 112 to 154, which the eighth, the ninth and the tenth also
 * span, and the four sit at 112, 140, 154 and 154. The tie is what makes those
 * four runs three figures, which the seventh and the ninth also draw - the
 * difference is which two runs are levelled, and that is the whole treatment.
 *
 * **`subtitle` is written down from 2026.12.20, a sixteenth of the anchor above
 * it**, and the span and the count above are the four display roles rather than
 * the five. It was not a factor at all until then: {@link ELEVENTH_STACK} took
 * the subtitle from `ANCHOR_CAP` directly, so on `javascript/master` the sheet's
 * own subtitle - "Fourteen subjects, one rule each" - and the standing lead-in
 * were both drawn at a 155.77 px face in `#31272F`, 4 px apart, and read as one
 * two-line sentence. A master cheatsheet is the sheet this costs most: its
 * subtitle is the claim it makes about fourteen groups of sheets, and nothing
 * told it from the line the whole catalog carries.
 *
 * A sixteenth, which is the fourth composition's figure and not this band's
 * limit - fourteen steps hold an eighth, at 13.03 px of clearance, where the
 * fourth's thirteen hold 11.08 and so hold none. {@link FOURTH_FACTORS} has the
 * arithmetic. One figure across the two, because the distinction is one decision
 * and a reader meeting both sets should meet it drawn the same way.
 *
 * **The cap is kept and is no longer the carrier, from 2026.12.21**, for the
 * reason {@link FOURTH_FACTORS} records at length: the step is drawn and a
 * reader does not resolve it. What carries the distinction on this sheet now is
 * the paper under the subtitle, at {@link SUBTITLE_CLEARANCE_SHARE}, and
 * {@link ELEVENTH_HEADING} is where it is paid for. One figure across the two
 * sets still, as above.
 */
const ELEVENTH_FACTORS = { leadIn: 1, subtitle: 1.0625, masthead: 1.25, title: 1.375, followLine: 1.375 };

/**
 * The eleventh composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the seven scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 *
 * The `subtitle` entry is the composition's and not the theme's, exactly as
 * {@link FOURTH_SCALE}'s is: a theme's scale is built from the four measured
 * roles, so this entry is read by the language's own `runs.subtitle` and passed
 * over there.
 */
const ELEVENTH_SCALE = Object.fromEntries(
  Object.entries(ELEVENTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    const metrics = roleMetrics(role);
    return [
      role,
      {
        cap,
        stem: Math.round(cap * metrics.stemShare),
        stemShare: metrics.stemShare,
        fontWeight: metrics.fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the eleventh composition: fifteen steps, the deepest in
 * the catalog, where it was the artwork's own fourteen until 2026.12.21.
 *
 * **The band was not what paid for this title, and it is what pays for the
 * paper under the subtitle.** At 154 the title is 13 px over the artwork's own
 * 141, which the fifth composition also draws in a band it shortened to
 * thirteen steps - so fourteen was already roomier than a 154 px title has ever
 * been given here, and the two steps this composition moves came out of the
 * masthead, where a wordmark at 140 against the artwork's 220 leaves two steps
 * that nothing is using.
 *
 * The step added on 2026.12.21 is the gap under the subtitle leaving the
 * recorded {@link SUBTITLE_CLEARANCE_SHARE} of paper rather than the narrower
 * {@link CLEARANCE_SHARE}: 35.76 px more at a 119 px cap, against the 24.06 px
 * the fourteen step band left at the foot. One of the two steps the masthead
 * gave the code field therefore comes to the heading band instead, so the code
 * field is 43 steps rather than 44 and this band is the one region in the
 * catalog deeper than the artwork's.
 *
 * **Fifteen steps is the right place for it on this sheet.** A master
 * cheatsheet's subtitle is the claim it makes about fourteen groups of sheets,
 * so it is the one subtitle in the catalog that most has to be told from the
 * line every sheet carries - and the code field it is taken from is still 43
 * steps, which the third and the fifth compositions both draw.
 */
const ELEVENTH_HEADING = { y: STEP * 9, height: STEP * 15 };

/**
 * Where the eleventh composition's masthead lockup starts.
 *
 * **Two steps, which centres the lockup to within 2 px in a band two steps
 * shorter than the artwork's.** The band is 432 px and the lockup is 242 px
 * tall, so there are 190 px of paper to divide: 96 above leaves 94 below. The
 * eighth composition reaches the same two steps from the same nine step band,
 * and that is arithmetic rather than a borrowed figure - a 242 px lockup
 * centres in 432 px at one place and the grid's divisions put the nearest whole
 * half step at two.
 */
const ELEVENTH_LOCKUP_TOP = STEP * 2;

/**
 * The three display runs of the eleventh composition's heading band.
 *
 * The same stack {@link STACK} builds, placed a step and a half into the band,
 * with the gap under its subtitle at the recorded
 * {@link SUBTITLE_CLEARANCE_SHARE} rather than the narrower
 * {@link CLEARANCE_SHARE} every other gap in the catalog leaves.
 *
 * A step and a half is the inset a 154 px title needs: at fourteen steps the
 * lead-in's own descender reached 1079.94 against a band foot at 1104, so the
 * stack cleared by 24.06 px, and a second step of inset would have left 0.06 px.
 * At fifteen steps and the recorded gap the descender reaches 1115.71 against a
 * foot at 1152, so it clears by 36.29 px - roomier than every composed set but
 * the fifth and the tenth.
 *
 * **The gap is 2026.12.21's and it is what the stack reads by.** The two gaps
 * are now 41.56 px of clear paper under the title and 67.88 px under the
 * subtitle, so the sheet's own two runs sit nearer each other than the standing
 * lead-in sits to them, at a ratio of 1.63 to 1. Until that date both left
 * 0.2699 of a cap, and on `javascript/master` the subtitle - "Fourteen
 * subjects, one rule each" - and the lead-in read as one two-line sentence. The
 * cap step of 2026.12.20 did not change that: 11.02 px of the foot's clearance
 * went on a 6.25% step no reader resolves, which is why
 * {@link ELEVENTH_HEADING} buys the paper instead.
 */
const ELEVENTH_STACK = (() => {
  const titleInkTop = ELEVENTH_HEADING.y + STEP * 1.5;
  const titleBaseline = titleInkTop + ELEVENTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(ELEVENTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + ELEVENTH_SCALE.subtitle.cap;
  const leadInInkTop =
    subtitleBaseline + GAP_BELOW(ELEVENTH_SCALE.subtitle.cap, SUBTITLE_CLEARANCE_SHARE);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the eleventh composition's title: a matched pair at three
 * quarters of a step, and the measure the tie is really drawn in.
 *
 * **The pair is matched rather than a direction**, which is the third reading
 * **The bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` allows and the one this composition wants: two runs set
 * at one cap are bracketed by two bars of one weight. The third and the fourth
 * compositions also draw matched pairs, at a half step and at
 * `FLOORS.accentOnPaper`; this is the first at three quarters of one, 36 over
 * 36, and the heaviest matched pair the catalog draws.
 *
 * Five and a half steps long, which no composition here draws - the artwork's
 * own is nine, the third's five, the sixth's, the seventh's and the ninth's
 * six, the tenth's seven and the eighth's eight. The measure is the canvas less
 * a bar and a gutter either side, so this one leaves **2880 px**, and that
 * figure is the whole reason for the width: it is what the follow line is set
 * in too, per {@link ELEVENTH_FOLLOW_LINE_INSET}. A tie in the type scale is
 * two runs at one cap; a tie a reader actually meets is two runs at one cap in
 * one measure, and no composition before this one has drawn the second.
 */
const ELEVENTH_BAR = { width: STEP * 5.5, gutter: STEP * 2 };

/**
 * The inset the eleventh composition's follow line is drawn from the mark
 * square at, and the fourth time a composition moves this one.
 *
 * At the artwork's own six steps the follow line is set in 2736 px and measures
 * 2797.27 px at a 154 px cap, so a composition drawing it at that cap has to
 * find the room: the fourth and the eighth brought the inset to four steps,
 * which leaves 2832 px, and the tenth to four and a half, which leaves 2808.
 *
 * **This one brings it to three steps, which leaves exactly 2880 px** - the
 * measure {@link ELEVENTH_BAR} leaves the title, to the pixel. The other three
 * insets were each chosen as the room the run needs; this one is chosen as the
 * room the run shares, and it is 82.73 px of slack rather than the tenth's
 * 10.73 because the figure is the title's rather than the tagline's.
 */
const ELEVENTH_FOLLOW_LINE_INSET = STEP * 3;

/**
 * The eleventh composition's footer slot, derived the way the six before it are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const ELEVENTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The eleventh composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the eight composed records before it are.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 9 | two to the code field |
 * | Code band | 42 steps | 44 | the two the masthead gave |
 *
 * **Two steps out of the masthead is the largest move of that shape the catalog
 * makes but one**, and the wordmark is what pays for it: at 140 against the
 * artwork's 220 the masthead band is holding 80 px of cap it no longer draws,
 * and the heading band is holding a title 13 px over the artwork's own and
 * cannot spare anything. The sixth composition takes three steps out of the
 * masthead and the tenth takes one; this sits between them.
 *
 * The code field at 44 steps is a width no set has drawn - the catalog holds
 * 42, 43, 45 and 46 - and a master sheet is what wants it: its lines are the
 * one place in the category where fourteen subjects are written out one after
 * another, so the panel is the region to give a spare step to.
 *
 * Every column is the artwork's own, which the seventh, the ninth and the tenth
 * can also say. The total holds at 75 steps either way.
 */
const ELEVENTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record.
  //
  // **The first ground in the hundred and forty-one degrees between the indigo
  // of the first set and the umber of the eighth**, at a hue of 330. That arc
  // is the widest the grounds leave and the only one that crosses the red: the
  // other ten sit at 78, 150, 194, 227, 249, 279, 281, 296, 296 and 297, so
  // everything already drawn is cool but the umber, and nothing at all stands
  // between the indigo and it. It is 16.42 by CIE76 from the nearest ground
  // drawn, the third's navy, which is roomier than seven of the nine
  // nearest-neighbour distances already on record and tighter than two.
  //
  // It is a colour and not a neutral, at a chroma of 20.8 - level with the
  // tenth's cerulean at 20.7 and above every other ground but the indigo the
  // first two sets share and the navy of the third - and **Neutral or colour,
  // and the figure that decides it** carries its row, measured rather than
  // described.
  //
  // The accent is a teal at a hue of 212, which is not the ground's complement:
  // the complement of a 330 degree plum is a 150 degree green and the arrays
  // set's own green is already at 141, so the accent is taken to the middle of
  // the one wide arc the accents leave instead - they sit at 14, 41, 57, 77,
  // 98, 141, 141, 188, 257 and 300, and 188 to 257 is the only gap of them
  // wider than fifty degrees. It stands 26.4 by CIE76 from the two accents it
  // sits between, the fourth's cyan and the sixth's azure, to a tenth of a
  // point each way - and at a chroma of 26.0 it is the least saturated accent
  // the catalog draws, under the sixth's azure at 36.1, where the tenth's
  // tangerine at 71.0 is the most.
  // That is the composition rather than a compromise: a sheet that summarises
  // fifty-nine others is the calmest thing in the category and is drawn as one.
  // The display ink on paper takes the ground's cast.
  colors: {
    navy: "#3F233C",
    white: "#FFFFFF",
    green: "#51A5B1",
    heading: "#31272F",
    // The substitution, live here as it is in all eight palettes before it: the
    // accent reaches 2.85:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same teal
    // darkened until it clears the text floor, at 4.56:1, and it keeps the
    // accent's own chroma to two hundredths of a point rather than arriving as
    // a slate.
    greenOnWhite: "#26818C",
  },
  // The six inks of the code panel, each measured on the plum. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to
  // the middle, so the panel still reads as one surface; plain is not
  // `#FFFFFF`, for the reason no composed set's is - a long listing set in pure
  // white on a dark ground haloes.
  //
  // The identifier is the accent's own light tint, as the eighth's and the
  // tenth's are, and the other three are an apricot, a mint and an orchid.
  // **Both of the pairs a reader confuses stand at exactly a half turn of the
  // wheel**, which is what a six ink panel is for and what no palette here has
  // drawn: identifier against keyword is 212 against 32 and string against
  // number is 135 against 315, each 180 degrees to the degree, where the tenth
  // reaches 174 on both. They spread over 5.26 to 11.86:1, and the closest pair
  // of the six is comment against number at 27.0 by CIE76 - the widest closest
  // pair the catalog draws.
  syntax: {
    plain: "#F1ECF0",
    comment: "#A69DA4",
    identifier: "#84D1DD",
    keyword: "#FEB2A7",
    string: "#AEE19C",
    number: "#D4B4E6",
  },
  // The bands: the masthead gives two steps, and from 2026.12.21 the heading
  // band takes one of them and the code field the other. The divider and the
  // footer are the artwork's own. {@link ELEVENTH_HEADING} holds the trade.
  bands: {
    masthead: { y: 0, height: STEP * 9, steps: 9 },
    heading: { y: ELEVENTH_HEADING.y, height: ELEVENTH_HEADING.height, steps: 15 },
    code: { y: STEP * 24, height: STEP * 43, steps: 43 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns are the artwork's own, every one of them.
  divisions: { ...SHEET_LANGUAGE.divisions },
  rules: {
    width: ELEVENTH_BAR.width,
    gap: STEP,
    // A matched pair at three quarters of a step, 36 over 36. The upper bar is
    // set a whole step above the title's ink top, so it still leaves 12 px of
    // paper between its underside and the ink and a half step of paper over
    // itself; the lower sits half a step under the baseline, as every composed
    // pair but the third's and the seventh's does. {@link ELEVENTH_BAR} says
    // why the pair is matched and what the five and a half steps buy.
    upper: { height: STEP * 0.75, y: ELEVENTH_STACK.titleInkTop - STEP },
    lower: { height: STEP * 0.75, y: ELEVENTH_STACK.titleBaseline + STEP / 2 },
    gutter: ELEVENTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (ELEVENTH_BAR.width + ELEVENTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the six
  // compositions before it are, and here that lands it centred in a band two
  // steps shorter than the artwork's. The follow line keeps the artwork's
  // baseline and the artwork's cap, and the inset below is brought in so that
  // it is drawn in the title's own measure.
  runs: {
    wordmark: {
      inkTop: ELEVENTH_LOCKUP_TOP,
      cap: ELEVENTH_SCALE.masthead.cap,
      baseline: ELEVENTH_LOCKUP_TOP + ELEVENTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: ELEVENTH_STACK.titleInkTop,
      cap: ELEVENTH_SCALE.title.cap,
      baseline: ELEVENTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: ELEVENTH_STACK.subtitleInkTop,
      cap: ELEVENTH_SCALE.subtitle.cap,
      baseline: ELEVENTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: ELEVENTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: ELEVENTH_STACK.leadInBaseline,
      left: SHEET_LANGUAGE.divisions.spine.x + SHEET_LANGUAGE.divisions.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - ELEVENTH_SCALE.followLine.cap,
      cap: ELEVENTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + ELEVENTH_FOLLOW_LINE_INSET,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the inset beside it brought in three steps.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: ELEVENTH_LOCKUP_TOP },
    footer: ELEVENTH_FOOTER_SLOT,
  },
  // One inset moved, and {@link ELEVENTH_FOLLOW_LINE_INSET} is the whole of why.
  insets: { ...INSETS, followLineFromMark: ELEVENTH_FOLLOW_LINE_INSET },
  // The panel's own freedom, narrowed as the eight before it are and to bounds
  // of its own. The top padding runs from a step and a half to two and a half,
  // a whole step of freedom at bounds no set has taken; the left inset is held
  // at the shallowest pair the recorded range allows, two steps to two and a
  // half, because this set's lines are the longest in the category and the
  // inset is what a line's width is paid out of. The line spacing is every
  // other composed set's, which is not a choice: the recorded range is 56 to
  // 116 px, so the only bounds that are whole half steps inside it are 1.5
  // and 2.
  panelFreedom: {
    topPadding: { min: STEP * 1.5, max: STEP * 2.5 },
    leftInset: { min: STEP * 2, max: STEP * 2.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The twelfth composition's four factors, and the treatment they are chosen for.
 *
 * **The wordmark at the body anchor, which is the one move the three display
 * runs had left.** The eleventh composition's record closed by naming the last
 * of the ties between two display runs, and with it the catalog had drawn all
 * six orderings of the three and all three pairings of two: the seventh levels
 * its masthead with its follow line, the ninth its title with its wordmark, the
 * eleventh its title with its follow line. What no composition had done is take
 * a display run out of the display scale altogether, and that is this one. The
 * wordmark is set at `leadIn`'s own 112, so the sheet draws two display runs
 * over a brand set in body type.
 *
 * The set is why. These three sheets are about putting somebody else's map on
 * your own page, so each one's name is the claim it makes and the brand above
 * it is a label on the corner rather than a second claim. The sixth composition
 * put the wordmark last of the three and its record says so - *the one ordering
 * of the recorded four that leaves the brand below both of the other display
 * runs* - while keeping it a display run; this takes the step that record
 * stopped short of.
 *
 * The scale spans 112 to 168, which the fourth also spans, and the four sit at
 * 112, 112, 140 and 168. The tie leaves three caps rather than four, which the
 * eleventh also draws - the difference is which two runs are levelled, and
 * nothing else here levels a run with the body.
 *
 * **`subtitle` is written down, a sixteenth of the anchor above it**, as the
 * fourth's and the eleventh's are, and the span and the count above are the four
 * display roles rather than the five. The cap is not what carries the
 * distinction - {@link SUBTITLE_CLEARANCE_SHARE} records that 6.25% of a cap is
 * 1.75 px in the page's own 900 px box and no reader resolves it - but it is
 * what says the composition has undertaken to tell the sheet's own subtitle from
 * the line every sheet carries, and the paper under it follows from that.
 * `tools/test-set-composition-browser.mjs` holds the pair: a subtitle at the
 * lead-in's own cap takes the artwork's narrow gap, and one stepped above it
 * takes the wide one. This takes both, which is the state the fourth and the
 * eleventh were brought to on 2026.12.21 and the state a composition drawn
 * afterwards starts in.
 */
const TWELFTH_FACTORS = { leadIn: 1, subtitle: 1.0625, masthead: 1, followLine: 1.25, title: 1.5 };

/**
 * The twelfth composition's type scale: the anchor at the four factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the eight scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 */
const TWELFTH_SCALE = Object.fromEntries(
  Object.entries(TWELFTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    const metrics = roleMetrics(role);
    return [
      role,
      {
        cap,
        stem: Math.round(cap * metrics.stemShare),
        stemShare: metrics.stemShare,
        fontWeight: metrics.fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the twelfth composition: fifteen steps, and the step comes
 * out of the masthead.
 *
 * A 168 px title with the recorded paper under its subtitle reaches 693.75 px
 * from the band's own top row, inset and lead-in descender included, and
 * fourteen steps are 672. Fifteen leave that descender clearing the band's foot
 * by 26.25 px, which sits between the third composition's 16.95 and the
 * eighth's 31.16.
 *
 * **The step is the masthead's and not the code field's**, which is what the
 * treatment makes possible: a wordmark at 112 against the artwork's 220 is
 * holding 108 px of cap it no longer draws, so the band above has a step to give
 * before anything a reader reads is touched. The third and the eleventh both
 * take two steps out of the masthead and spend one of them on the code field;
 * this takes one and spends it here.
 */
const TWELFTH_HEADING = { y: STEP * 10, height: STEP * 15 };

/**
 * Where the twelfth composition's masthead lockup starts.
 *
 * **Two and a half steps, which centres the lockup to within 2 px in a band one
 * step shorter than the artwork's.** The band is 480 px and the lockup is 242 px
 * tall, so there are 238 px of paper to divide: 120 above leaves 118 below. The
 * figure is the band's arithmetic rather than a borrowed one, and the lockup's
 * height is the logo slot's rather than the wordmark's cap - which is why a
 * masthead set at the body anchor still places where a masthead at 220 does.
 */
const TWELFTH_LOCKUP_TOP = STEP * 2.5;

/**
 * The three display runs of the twelfth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed a step and a quarter into the
 * band, with the gap under its subtitle at the recorded
 * {@link SUBTITLE_CLEARANCE_SHARE} rather than the narrower
 * {@link CLEARANCE_SHARE}.
 *
 * **It is the first composition drawn with that gap rather than corrected to
 * it.** The fourth and the eleventh took it on 2026.12.21, after a reading found
 * their subtitles and the standing lead-in reading as one two-line sentence; the
 * figure was in the record from the first measurement of the artwork, so a
 * composition drawn afterwards has no reason to draw the narrower one. The two
 * gaps here are 45.34 px of clear paper under the title and 67.88 px under the
 * subtitle, a ratio of 1.50 to 1, so the sheet's own two runs sit nearer each
 * other than the catalog's line sits to them.
 *
 * **A step and a quarter is the inset the pair of them costs.** The stack is the
 * tallest any composition here builds - a 168 px title, a 119 px subtitle and
 * the recorded paper under both - and at a step and a half the lead-in's
 * descender cleared the band's foot by 14.25 px, tighter than anything in the
 * catalog. A quarter step back puts the clearance at 26.25 px, between the
 * third's 16.95 and the eighth's 31.16, and still leaves 16 px of paper between
 * the upper bar's underside and the title's ink.
 */
const TWELFTH_STACK = (() => {
  const titleInkTop = TWELFTH_HEADING.y + STEP * 1.25;
  const titleBaseline = titleInkTop + TWELFTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(TWELFTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + TWELFTH_SCALE.subtitle.cap;
  const leadInInkTop =
    subtitleBaseline + GAP_BELOW(TWELFTH_SCALE.subtitle.cap, SUBTITLE_CLEARANCE_SHARE);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the twelfth composition's title: the artwork's own two
 * weights, inverted.
 *
 * **The recorded pair is 45 over 20 and this is 20 over 45**, which is a
 * direction by the 12 px **The bars flanking the title, and what a pair has to
 * differ by** in `DESIGN_LANGUAGE.md` fixes - 25 px of difference - and the one
 * pairing of the two recorded weights no composition here draws. The third, the
 * fourth, the eleventh and the two recorded sets draw a matched pair or the
 * artwork's own order; the ninth draws thin over thick at 20 over 36 and the
 * tenth thick over thin at 36 over 20, both at a weight the artwork does not
 * hold. Nothing invents a figure here: both weights are the record's, and only
 * their order is this composition's.
 *
 * Thin over thick is the right order for a head whose brand has stepped down to
 * body type. The heavy bar sits under the title and reads as the floor the
 * sheet's own name stands on, where the artwork's heavy bar hangs the title from
 * the masthead above it - and this masthead is no longer the thing a title hangs
 * from.
 *
 * Four and a half steps long, which no composition here draws: the artwork's own
 * is nine, the fifth's four, the third's five, the eleventh's five and a half,
 * the sixth's, the seventh's and the ninth's six, the tenth's seven, the
 * eighth's eight. The measure is the canvas less a bar and a gutter either side,
 * so this one leaves **2976 px**, which is 17.71 times the 168 px cap where the
 * artwork's 2544 is 18.04 times its 141.
 */
const TWELFTH_BAR = { width: STEP * 4.5, gutter: STEP * 2 };

/**
 * The twelfth composition's footer slot, derived the way the seven before it are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const TWELFTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The twelfth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the nine composed records before it are.
 *
 * | Moved | Recorded | Here | Where the step went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 10 | one to the heading band |
 * | Heading band | 14 steps | 15 | the one the masthead gave |
 *
 * **One step moves, and the code field is left exactly where the artwork has
 * it** - 42 steps beginning at 1200 px. The fifth composition is the only other
 * composed set that can say that, and the two reach it from opposite
 * directions: the fifth gives a step of the heading band to the masthead, and
 * this gives a step of the masthead to the heading band. The seventh keeps the
 * whole grid rather than one step of it, moving nothing at all, and every other
 * composed set moves the code band's height, its row, or both.
 *
 * That is the decision worth naming rather than the arithmetic. A set about
 * third party embeds is a set whose panels hold call shapes and nothing longer,
 * so the field has no reason to grow - and the figure the band holds, 42 steps
 * at 1200, is the one every measurement in **How full the code panel is** was
 * taken against.
 *
 * Every column is the artwork's own, which the seventh, the ninth, the tenth and
 * the eleventh can also say. The total holds at 75 steps either way.
 */
const TWELFTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record.
  //
  // **The first warm red ground, in the widest arc the eleven grounds leave.**
  // They sit at 78, 150, 194, 227, 249, 279, 281, 296, 296, 297 and 330, so the
  // widest arc of them is the 108 between the plum of the eleventh and the
  // umber of the eighth, and it is the arc that crosses the red - the next
  // widest, the 72 from the umber to the seventh's pine, does not. This takes
  // the middle of the 108, at a hue of 23. It is 19.54 by CIE76 from the
  // nearest ground drawn, the eleventh's plum, with the eighth's umber 19.57
  // the other way, **so the two widest nearest-neighbour distances on record
  // are this ground's own 19.54 and the 19.57 it has just handed the umber**,
  // whose nearest was the pine at 21.0 until today. The next after those two is
  // the tenth's cerulean at 17.77, and the closest pair is the fourth and the
  // fifth at 7.35.
  //
  // It is a colour and not a neutral, at a chroma of 22.9, which is the most
  // coloured ground the catalog draws after the indigo the first two sets share
  // and the navy of the third - and **Neutral or colour, and the figure that
  // decides it** carries its row, measured rather than described.
  //
  // The accent is a jade at a hue of 159, set in the arc between the recorded
  // green at 141 and the fourth's cyan at 188: the accents sit at 14, 41, 57,
  // 77, 98, 141, 188, 212, 257 and 300, and that 47 degrees is the only gap of
  // them above forty-five apart from the one crossing the red, which the ground
  // has just taken. It is not the middle of the arc by degrees but the place the
  // two distances come out even by CIE76 - 22.73 from the cyan and 24.62 from
  // the green. At a chroma of 45.8 it sits in the middle of the accents' own
  // saturation, under the eighth's periwinkle at 48.2 and over the fourth's cyan
  // at 43.2. The display ink on paper takes the ground's cast.
  colors: {
    navy: "#4A1E20",
    white: "#FFFFFF",
    green: "#5AC592",
    heading: "#392928",
    // The substitution, live here as it is in all nine palettes before it: the
    // accent reaches 2.13:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same jade
    // darkened until it clears the text floor, at 4.61:1, and it keeps the
    // accent's own chroma to a tenth of a point rather than arriving as a
    // bottle green.
    greenOnWhite: "#068657",
  },
  // The six inks of the code panel, each measured on the oxblood. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to the
  // middle, so the panel still reads as one surface; plain is not `#FFFFFF`, for
  // the reason no composed set's is - a long listing set in pure white on a dark
  // ground haloes.
  //
  // **The four coloured inks are spread evenly through the arc the ground
  // leaves, which is this palette's own constraint rather than a preference.**
  // The ground is the first warm red here, so a red, an orange or a pink ink
  // would sit in the ground's own family and read as part of it. That leaves
  // 225 degrees for four inks, and they are set in three equal steps across it:
  // keyword at 61, string at 130, identifier at 198 and number at 268, which is
  // 69, 68 and 70 degrees apart. The two pairs a reader confuses come out 137
  // and 138 degrees apart as a consequence rather than as a target. They spread
  // over 5.60 to 12.00:1, and the closest pair of the six is plain against
  // comment at 27.0 by CIE76.
  syntax: {
    plain: "#F5EBEB",
    comment: "#B49F9E",
    identifier: "#43CFD1",
    keyword: "#FDB27B",
    string: "#B0DC8F",
    number: "#7AB9FD",
  },
  // The bands: the masthead gives one step and the heading band takes it. The
  // code field, the divider and the footer are the artwork's own, in the
  // artwork's own rows. {@link TWELFTH_HEADING} holds the trade.
  bands: {
    masthead: { y: 0, height: STEP * 10, steps: 10 },
    heading: { y: TWELFTH_HEADING.y, height: TWELFTH_HEADING.height, steps: 15 },
    code: { y: STEP * 25, height: STEP * 42, steps: 42 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns are the artwork's own, every one of them.
  divisions: { ...SHEET_LANGUAGE.divisions },
  rules: {
    width: TWELFTH_BAR.width,
    gap: STEP,
    // Thin over thick, at the artwork's own two weights inverted. The upper bar
    // is set half a step into the band, so it leaves a half step of paper under
    // the masthead and 16 px between its underside and the title's ink top; the
    // lower sits half a step under the baseline, as every composed pair but the
    // third's and the seventh's does. {@link TWELFTH_BAR} says why the order is
    // inverted and what the four and a half steps buy.
    upper: { height: FLOORS.accentOnPaper, y: TWELFTH_HEADING.y + STEP / 2 },
    lower: { height: SHEET_LANGUAGE.rules.upper.height, y: TWELFTH_STACK.titleBaseline + STEP / 2 },
    gutter: TWELFTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (TWELFTH_BAR.width + TWELFTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the seven
  // compositions before it are, and here that lands it centred in a band one
  // step shorter than the artwork's. The follow line keeps the artwork's
  // baseline and is set 14 px under the artwork's cap, so it has room where the
  // artwork puts it and no inset has to move for it.
  runs: {
    wordmark: {
      inkTop: TWELFTH_LOCKUP_TOP,
      cap: TWELFTH_SCALE.masthead.cap,
      baseline: TWELFTH_LOCKUP_TOP + TWELFTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: TWELFTH_STACK.titleInkTop,
      cap: TWELFTH_SCALE.title.cap,
      baseline: TWELFTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: TWELFTH_STACK.subtitleInkTop,
      cap: TWELFTH_SCALE.subtitle.cap,
      baseline: TWELFTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: TWELFTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: TWELFTH_STACK.leadInBaseline,
      left: SHEET_LANGUAGE.divisions.spine.x + SHEET_LANGUAGE.divisions.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      // Derived from the baseline and this composition's own cap, the way the
      // third composition derives it, because `baseline` is documented as
      // `inkTop + cap`: a run set at 140 under a baseline the artwork drew at
      // 154 has its ink top 14 px lower, not where the artwork's ink started.
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - TWELFTH_SCALE.followLine.cap,
      cap: TWELFTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the artwork's own insets beside it.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: TWELFTH_LOCKUP_TOP },
    footer: TWELFTH_FOOTER_SLOT,
  },
  // No inset moves, which the seventh and the ninth can also say.
  insets: { ...INSETS },
  // The panel's own freedom, narrowed as the nine before it are and to bounds of
  // its own. The top padding runs from a step to two, which is the eighth's pair
  // and is what a code field at the artwork's own 42 steps wants: it is the
  // shortest field any composed set draws, so the padding has to reach down for
  // a long listing and up for a short one. The left inset is the artwork's own
  // two steps to two and a half. The line spacing is every other composed set's,
  // which is not a choice: the recorded range is 56 to 116 px, so the only bounds
  // that are whole half steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP, max: STEP * 2 },
    leftInset: { min: STEP * 2, max: STEP * 2.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The thirteenth composition's five factors, and the treatment they are chosen for.
 *
 * **Every display run above the cap the artwork gives it, which no composition
 * before this one does.** The twelfth composition's record closed the ordering
 * question: all six orderings of the three display runs had been drawn, all
 * three pairings of two had been levelled, and the twelfth took one of them out
 * of the display scale altogether by setting the wordmark at the body anchor. So
 * the move left is not which run leads but how far the whole head stands off the
 * artwork's, and this is the one composition whose three display runs are each
 * set **above** the recorded cap for that run: the masthead at 224 against 220,
 * the follow line at 161 against 154 and the title at 154 against 141.
 *
 * The ordering that leaves is the artwork's own - masthead, follow line, title -
 * which the recorded composition and the fourth both draw. That is the point
 * rather than a repetition: a head drawn in the artwork's order and nowhere near
 * its size is the clearest way to say *louder, and otherwise the same*, and the
 * fourth is its opposite, the artwork's order with the four caps pulled closer
 * together than the artwork's own.
 *
 * The set is why. These four sheets are about the browser's own APIs - what a
 * page may ask the engine for and what the engine may refuse - so the sheet
 * speaks in its own voice rather than framing somebody else's, which is what the
 * twelfth's four sheets were doing when they brought the brand down to body
 * type. The swing from a 112 px wordmark to a 224 px one is the widest the
 * catalog makes between consecutive sets, and it is the swing the standing rule
 * asks for.
 *
 * The scale spans 112 to 224, which only the fifth also spans, and the four sit
 * at 112, 154, 161 and 224. The 63 px between the follow line and the masthead is
 * the third widest single step any scale here leaves, after the fifth's 70 and the
 * artwork's own 66, and the two runs under it sit a single sixteenth apart - the
 * narrowest gap the catalog draws between two runs it does not level outright.
 *
 * **The follow line is the one cap here that another figure settles.** 168 was the
 * first draft and the run would not take it: at 161 the line is drawn at the cap
 * the scale names, and {@link THIRTEENTH_FOLLOW_LINE_INSET} is what buys it the
 * measure.
 *
 * **`subtitle` is written down, a sixteenth of the anchor above it**, as the
 * fourth's, the eleventh's and the twelfth's are. It is not a treatment: the
 * twelfth's record states that a composition drawn after 2026.12.21 starts with
 * the sheet's own subtitle told from the standing lead-in, and the span and the
 * count above are the four display roles rather than the five.
 */
const THIRTEENTH_FACTORS = { leadIn: 1, subtitle: 1.0625, title: 1.375, followLine: 1.4375, masthead: 2 };

/**
 * The thirteenth composition's type scale: the anchor at the five factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the nine scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 */
const THIRTEENTH_SCALE = Object.fromEntries(
  Object.entries(THIRTEENTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    const metrics = roleMetrics(role);
    return [
      role,
      {
        cap,
        stem: Math.round(cap * metrics.stemShare),
        stemShare: metrics.stemShare,
        fontWeight: metrics.fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the thirteenth composition: fifteen steps, and the step
 * comes out of the code field.
 *
 * A 154 px title with the recorded paper under its subtitle reaches 695.71 px
 * from the band's own top row, inset and lead-in descender included, and
 * fourteen steps are 672. Fifteen leave that descender clearing the band's foot
 * by 24.29 px, which sits between the third composition's 16.95 and the eighth's
 * 31.16.
 *
 * **The step is the code field's, which is the one place this composition can
 * take one from.** The masthead is the largest in the catalog and takes a step
 * *in* rather than giving one, so the two steps the heading band and the
 * masthead want between them both come out of the field below. A set about the
 * browser's own APIs is a set whose panels hold call shapes and a refusal, never
 * a long listing, so the field is where the room is: forty steps is the
 * shortest code band the catalog draws, under the 42 the twelfth's record names
 * as the shortest before it.
 */
const THIRTEENTH_HEADING = { y: STEP * 12, height: STEP * 15 };

/**
 * Where the thirteenth composition's masthead lockup starts.
 *
 * **Three and a half steps, which centres the lockup to within 2 px in the
 * deepest masthead band the catalog draws.** The band is 576 px and the lockup
 * is 242 px tall, so there are 334 px of paper to divide: 168 above leaves 166
 * below. The figure is the band's arithmetic rather than a borrowed one, and the
 * lockup's height is the logo slot's rather than the wordmark's cap - which is
 * why a masthead set above the artwork's own cap still places by the same sum.
 */
const THIRTEENTH_LOCKUP_TOP = STEP * 3.5;

/**
 * How far the thirteenth composition's follow line sits from the mark square.
 *
 * **Two steps, where the artwork leaves six, and the measure is what asks for
 * it.** The follow line is set at 161 px here, seven above the artwork's own
 * cap, and a run set above the cap a line was measured at needs more room for
 * the same words: at the artwork's own inset the line steps itself down to 150
 * px to fit the 2736 px its region leaves, which is the run giving way rather
 * than the composition placing it. Two steps leave 2928 px, and the line is
 * drawn at the cap the scale names.
 *
 * It is the narrowest inset the catalog draws - the eleventh's is three steps,
 * the eighth's four, the tenth's four and a half - and it is the one figure of
 * this composition that follows from another rather than from the grid. The
 * mark square is the artwork's own 288 px, so what moves is the paper between
 * the square and the line and nothing else.
 */
const THIRTEENTH_FOLLOW_LINE_INSET = STEP * 2;

/**
 * The three display runs of the thirteenth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed a step and three quarters into the
 * band, with the gap under its subtitle at the recorded
 * {@link SUBTITLE_CLEARANCE_SHARE} rather than the narrower
 * {@link CLEARANCE_SHARE}.
 *
 * **A step and three quarters is what the bars cost.** This composition draws the
 * heaviest pair in the catalog, 45 px over 45 px, and the upper bar is set half a
 * step into the band, so its underside is at 645 px where a 20 px bar's would be
 * at 620. The title's ink cannot start above that, and at a step and a half it
 * would have: three quarters of a step further down leaves 15 px of paper between
 * the bar's underside and the title's ink, level with the twelfth's 16, and still
 * clears the band's foot by 24.29 px.
 */
const THIRTEENTH_STACK = (() => {
  const titleInkTop = THIRTEENTH_HEADING.y + STEP * 1.75;
  const titleBaseline = titleInkTop + THIRTEENTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(THIRTEENTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + THIRTEENTH_SCALE.subtitle.cap;
  const leadInInkTop =
    subtitleBaseline + GAP_BELOW(THIRTEENTH_SCALE.subtitle.cap, SUBTITLE_CLEARANCE_SHARE);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the thirteenth composition's title: the artwork's heavy
 * weight, matched.
 *
 * **45 px over 45 px, which is the heaviest pair the catalog draws and the one
 * matched pair at that weight no composition here has drawn.** The third matches
 * its pair at 24, the eleventh at 36, and the recorded composition and the
 * seventh draw 45 over 20. A matched pair is one of the three readings **The
 * bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` allows, and it is the honest one here: nothing about this
 * head is a direction, so the bars state no direction either.
 *
 * The weight is the treatment carried into the rules. A head whose three runs
 * all stand above the artwork's own caps is drawn with the artwork's own heaviest
 * bar twice over, and the two read as one frame rather than as a hierarchy.
 *
 * Three and a half steps long, which no composition here draws: the artwork's own
 * is nine, the twelfth's four and a half, the fifth's four, the third's and the
 * eleventh's five and five and a half, the sixth's, the seventh's and the ninth's
 * six, the tenth's seven, the eighth's eight. The measure is the canvas less a
 * bar and a gutter either side, so this one leaves **3072 px**, the widest any
 * composition here leaves, which is 19.95 times the 154 px cap where the artwork's
 * 2544 is 18.04 times its 141.
 */
const THIRTEENTH_BAR = { width: STEP * 3.5, gutter: STEP * 2 };

/**
 * The thirteenth composition's footer slot, derived the way the eight before it
 * are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const THIRTEENTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The thirteenth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the ten composed records before it are.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 12 | one taken from the code field |
 * | Heading band | 14 steps | 15 | one taken from the code field |
 * | Code band | 42 steps | 40 | the two the bands above took |
 *
 * **The masthead takes a step rather than giving one, which no composed set has
 * done.** Every composition before this either keeps the artwork's eleven steps
 * there or brings the band down - to ten, nine or eight - and spends what it
 * saves on the heading band or the field. This one is the other direction: the
 * wordmark is the largest thing on the sheet at 224 px, four above the
 * artwork's own, so the band that holds it is the deepest in the catalog at
 * twelve steps. The heading band takes its own step for the stack
 * {@link THIRTEENTH_HEADING} measures, and the field below pays for both.
 *
 * That is the decision worth naming rather than the arithmetic. A set about what
 * the browser will and will not grant is a set whose panels are a call, a guard
 * and a refusal: its four sheets run 22 to 24 rows, counting the blank ones, and
 * every one of them fills its panel above the 85% floor. So forty steps is not a
 * field under pressure, it is the field the content wants, and the room it
 * releases goes where a reader on a profile grid actually looks.
 *
 * Every column is the artwork's own, which the seventh, the ninth, the tenth, the
 * eleventh and the twelfth can also say. The total holds at 75 steps either way.
 */
const THIRTEENTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record.
  //
  // **The catalog's first olive, in the widest arc the twelve grounds leave.**
  // They sit at 23, 78, 150, 194, 227, 249, 279, 281, 296, 296, 297 and 330, so
  // the widest arc of them is the 72 between the umber of the eighth and the pine
  // of the seventh, and this takes the middle of it, at a hue of 112.
  //
  // **It is also the lightest ground the catalog draws, at L\* 27.1**, where the
  // tenth's cerulean held that at 23.2, and that is what buys it room: at 22.98
  // by CIE76 from the nearest ground drawn, the eighth's umber, it stands further
  // from its nearest neighbour than any ground here - over the 19.57 the twelfth
  // handed the umber and the 19.54 the twelfth itself took. A darker olive was
  // the first draft and is the reason the figure is stated: `#2A2E0D` at L\* 17.8
  // reads 12.10 from the umber and 13.94 from the pine, which would have been the
  // second closest pair on record. The lightness is what makes a third green-gold
  // ground possible at all.
  //
  // It is a colour and not a neutral, at a chroma of 30.7, which is the second
  // most coloured ground here after the indigo the first two sets share - and
  // **Neutral or colour, and the figure that decides it** carries its row,
  // measured rather than described.
  //
  // The accent is an orchid at a hue of 329, in the arc between the eighth's
  // periwinkle at 300 and the ninth's rose at 14 - the accents sit at 14, 41, 57,
  // 77, 98, 141, 159, 188, 212, 257 and 300, and that 74 degrees is the only arc
  // of them above fifty. At 23.88 by CIE76 from the periwinkle and 29.62 from the
  // rose it clears the 22.73 that is the closest any two accents here stand. The
  // guide keeps bright pinks out of an accent and this is not one: at a chroma of
  // 39.3 it is the third least saturated accent the catalog has, after the
  // eleventh's teal at 26.0 and the sixth's azure at 36.1. The display ink on
  // paper takes the ground's cast.
  colors: {
    navy: "#3C4411",
    white: "#FFFFFF",
    green: "#D08FC9",
    heading: "#2F3327",
    // The substitution, live here as it is in all ten palettes before it: the
    // accent reaches 2.48:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same orchid
    // darkened until it clears the text floor, at 4.55:1, and it keeps the
    // accent's own chroma to within 2.4 points rather than arriving as a plum.
    greenOnWhite: "#A85C92",
  },
  // The six inks of the code panel, each measured on the olive. Plain and comment
  // are the ground's own hue, one lightened to near-paper and one to three
  // quarters of the way there, so the panel still reads as one surface; plain is
  // not `#FFFFFF`, for the reason no composed set's is - a long listing set in
  // pure white on a dark ground haloes.
  //
  // **The four coloured inks are set in the arc between the ground and the
  // accent, at three equal steps across it**, which is this palette's own
  // constraint rather than a preference. The ground is a green-gold at 112 and
  // the accent an orchid at 329, so the two of them leave one wide arc of 217
  // degrees and one narrow one; the four inks take the wide arc at steps of 43.4
  // degrees, landing at 155, 199, 242 and 286. Nothing is in a yellow or a pink,
  // as the guide asks, and the two pairs a reader confuses - identifier against
  // keyword, string against number - come out 87 degrees apart each as a
  // consequence of the spacing rather than as a target. The mint sits 43 degrees
  // from the ground's own hue and 59 L\* units above it, which is what keeps the
  // two apart where hue alone would not. They spread over 4.99 to 7.21:1, a
  // narrower band than the composed sets before it because a ground at L\* 27.1
  // leaves 10.36:1 of headroom to white rather than 14 or 15, and the closest
  // pair of the six is plain against comment at 23.6 by CIE76.
  syntax: {
    plain: "#F6F7E7",
    comment: "#B4B69C",
    identifier: "#95E9B6",
    keyword: "#6ED0FD",
    string: "#48E3E6",
    number: "#B1BFFF",
  },
  // The bands: the masthead takes a step and the heading band takes a step, and
  // the code field gives both. The divider and the footer are the artwork's own,
  // in the artwork's own rows. {@link THIRTEENTH_HEADING} holds the trade.
  bands: {
    masthead: { y: 0, height: STEP * 12, steps: 12 },
    heading: { y: THIRTEENTH_HEADING.y, height: THIRTEENTH_HEADING.height, steps: 15 },
    code: { y: STEP * 27, height: STEP * 40, steps: 40 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The columns are the artwork's own, every one of them.
  divisions: { ...SHEET_LANGUAGE.divisions },
  rules: {
    width: THIRTEENTH_BAR.width,
    gap: STEP,
    // The artwork's heavy weight twice over. The upper bar is set half a step
    // into the band, so it leaves a half step of paper under the masthead and
    // 15 px between its underside and the title's ink top; the lower sits half a
    // step under the baseline, as every composed pair but the third's and the
    // seventh's does. {@link THIRTEENTH_BAR} says why the pair is matched and
    // what the three and a half steps buy.
    upper: { height: SHEET_LANGUAGE.rules.upper.height, y: THIRTEENTH_HEADING.y + STEP / 2 },
    lower: { height: SHEET_LANGUAGE.rules.upper.height, y: THIRTEENTH_STACK.titleBaseline + STEP / 2 },
    gutter: THIRTEENTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (THIRTEENTH_BAR.width + THIRTEENTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the nine
  // compositions before it are, and here that lands it centred in the deepest
  // masthead band the catalog draws. The follow line keeps the artwork's
  // baseline and is set 7 px above the artwork's cap, so it reaches further up
  // into the footer band than the artwork's does, and the inset beside the mark
  // square comes in to give it the measure that cap needs.
  runs: {
    wordmark: {
      inkTop: THIRTEENTH_LOCKUP_TOP,
      cap: THIRTEENTH_SCALE.masthead.cap,
      baseline: THIRTEENTH_LOCKUP_TOP + THIRTEENTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: THIRTEENTH_STACK.titleInkTop,
      cap: THIRTEENTH_SCALE.title.cap,
      baseline: THIRTEENTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: THIRTEENTH_STACK.subtitleInkTop,
      cap: THIRTEENTH_SCALE.subtitle.cap,
      baseline: THIRTEENTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: THIRTEENTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: THIRTEENTH_STACK.leadInBaseline,
      left: SHEET_LANGUAGE.divisions.spine.x + SHEET_LANGUAGE.divisions.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      // Derived from the baseline and this composition's own cap, as the third
      // and the twelfth derive theirs, because `baseline` is documented as
      // `inkTop + cap`: a run set at 161 under a baseline the artwork drew at
      // 154 has its ink top 7 px higher, not where the artwork's ink started.
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - THIRTEENTH_SCALE.followLine.cap,
      cap: THIRTEENTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      left: MARK_SQUARE.width + THIRTEENTH_FOLLOW_LINE_INSET,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the inset beside it brought in four steps.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: THIRTEENTH_LOCKUP_TOP },
    footer: THIRTEENTH_FOOTER_SLOT,
  },
  // One inset moved, and {@link THIRTEENTH_FOLLOW_LINE_INSET} is the whole of why.
  insets: { ...INSETS, followLineFromMark: THIRTEENTH_FOLLOW_LINE_INSET },
  // The panel's own freedom, narrowed as the ten before it are and to bounds of
  // its own. The top padding runs from a step to two and a half, the widest
  // window any composed set leaves, which is what a code field at forty steps
  // wants: it is the shortest field the catalog draws, so the padding has to
  // reach down for a sixteen line listing and up for a six line one. The left
  // inset runs from three steps to four, the deepest any composed set draws,
  // which is what keeps the shortest panel in the catalog from reading as a
  // block of text pushed against its own left edge. The line spacing is every
  // other composed set's, which is not a choice: the recorded range is 56 to
  // 116 px, so the only bounds that are whole half steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP, max: STEP * 2.5 },
    leftInset: { min: STEP * 3, max: STEP * 4 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The factor each role of the fourteenth composition's scale takes the anchor
 * at.
 *
 * **The three display runs sit a single sixteenth of the anchor apart at every
 * step, which is the tightest head the catalog draws without levelling two runs
 * outright.** The title is at 161, the wordmark at 154 and the follow line at
 * 147, so the three are 7 px apart twice over - and 7 px is a sixteenth of the
 * 112 px anchor, the finest division any scale here steps by. Three of the
 * thirteen compositions level a pair of runs and one takes a run out of the
 * display scale altogether; this one does neither and still draws a head a
 * reader meets as one block.
 *
 * The set is why. These three sheets are about the shadow boundary - a custom
 * element, the root it attaches, and what styling crosses between them - and
 * the thing a reader has to hold is that the two trees look alike from outside
 * and answer to different rules. A head whose three runs are a hair apart says
 * that before a word of the sheet is read, where the thirteenth's head, whose
 * every run stands above the artwork's own cap, says *louder and otherwise the
 * same*.
 *
 * The ordering that leaves is title, wordmark, follow line, which the third
 * composition also draws. The ordering is not the treatment and cannot be: the
 * twelfth closed that question, with all six orderings of the three display
 * runs drawn and all three pairings of two levelled. What is this
 * composition's is the spacing, and no scale here steps by a sixteenth twice -
 * the fourth, the eighth and the tenth step by an eighth twice, the third and
 * the twelfth by a quarter twice, and the thirteenth steps by a sixteenth once
 * and then by nine of them.
 *
 * **`subtitle` is written down, a sixteenth of the anchor above it**, as the
 * fourth's, the eleventh's, the twelfth's and the thirteenth's are, so the
 * sheet's own subtitle is told from the standing lead-in. It is not part of
 * the treatment: the span and the count above are the four display roles
 * rather than the five.
 */
const FOURTEENTH_FACTORS = { leadIn: 1, subtitle: 1.0625, followLine: 1.3125, masthead: 1.375, title: 1.4375 };

/**
 * The fourteenth composition's type scale: the anchor at the five factors
 * above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the ten scales after it are, for
 * the reason each of them gives: a cap written down beside a factor is a second
 * claim that can disagree with the first.
 */
const FOURTEENTH_SCALE = Object.fromEntries(
  Object.entries(FOURTEENTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    const metrics = roleMetrics(role);
    return [
      role,
      {
        cap,
        stem: Math.round(cap * metrics.stemShare),
        stemShare: metrics.stemShare,
        fontWeight: metrics.fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the fourteenth composition: sixteen steps, the deepest
 * in the catalog, and the step comes out of the masthead.
 *
 * A 161 px title with the recorded paper under its subtitle reaches 622.73 px
 * from its own ink top, descender included, and the stack is set two and a half
 * steps into the band, so 742.73 px of the band are spoken for. Fifteen steps
 * are 720 and sixteen are 768, which leaves the lead-in's descender clearing
 * the band's foot by 25.27 px - between the third composition's 16.95 and the
 * eighth's 31.16.
 *
 * **The step is the masthead's, which is where this composition can afford
 * one.** The wordmark comes down to 154 px here, 66 below the artwork's own, so
 * the band holding it does not need the artwork's eleven steps: nine centre a
 * 242 px lockup to within 2 px, per {@link FOURTEENTH_LOCKUP_TOP}. The two
 * steps that leaves pay for the heading band's one, and the code field keeps
 * the artwork's own forty-two.
 */
const FOURTEENTH_HEADING = { y: STEP * 9, height: STEP * 16 };

/**
 * Where the fourteenth composition's masthead lockup starts.
 *
 * **Two steps, which centres the lockup to within 2 px in the shallowest
 * masthead band this composition could give it.** The band is 432 px and the
 * lockup is 242 px tall, so there are 190 px of paper to divide: 96 above
 * leaves 94 below. The figure is the band's own arithmetic rather than a
 * borrowed one, and the lockup's height is the logo slot's rather than the
 * wordmark's cap - which is why a masthead set below the artwork's cap still
 * places by the same sum.
 */
const FOURTEENTH_LOCKUP_TOP = STEP * 2;

/** The rail, the panel and the right margin of the fourteenth composition. */
const FOURTEENTH_COLUMNS = {
  spine: { x: 0, width: STEP * 7, steps: 7 },
  panel: { x: STEP * 7, width: STEP * 62, steps: 62 },
  rightMargin: { x: STEP * 69, width: STEP * 6, steps: 6 },
};

/**
 * The three display runs of the fourteenth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed two and a half steps into the
 * band, with the gap under its subtitle at the recorded
 * {@link SUBTITLE_CLEARANCE_SHARE} rather than the narrower
 * {@link CLEARANCE_SHARE}.
 *
 * **Two and a half steps is what the upper bar costs.** The bar is the
 * artwork's own 45 px and is set three quarters of a step into the band, so its
 * underside is at 513 px; a title's ink cannot start above that, and at the
 * step and a half the third and the eleventh take it would have begun at 504.
 * Two and a half steps leave 39 px of paper between the bar's underside and the
 * title's ink, and still clear the band's foot by 25.27 px.
 */
const FOURTEENTH_STACK = (() => {
  const titleInkTop = FOURTEENTH_HEADING.y + STEP * 2.5;
  const titleBaseline = titleInkTop + FOURTEENTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(FOURTEENTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + FOURTEENTH_SCALE.subtitle.cap;
  const leadInInkTop =
    subtitleBaseline + GAP_BELOW(FOURTEENTH_SCALE.subtitle.cap, SUBTITLE_CLEARANCE_SHARE);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the fourteenth composition's title: the artwork's heavy
 * weight over a half step.
 *
 * 45 px over 24 px, a difference of 21 px, which is a direction by the floor
 * **The bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` derives - and it is the one direction at this pair of
 * weights nothing here has drawn. The artwork draws 45 over 20 and the
 * seventh draws the artwork's, the twelfth draws 20 over 45, the ninth 20 over
 * 36 and the tenth 36 over 20; the remaining heavy-over-medium reading was
 * free. It is read against a head whose three runs are a hair apart: the bars
 * are the one part of this head that states an order, so they state it plainly.
 *
 * Six and a half steps long, which nothing here draws: the artwork's own is
 * nine, the thirteenth's three and a half, the twelfth's four and a half, the
 * fifth's four, the third's five, the eleventh's five and a half, the sixth's,
 * the seventh's and the ninth's six, the tenth's seven and the eighth's eight.
 * The measure is the canvas less a bar and a gutter either side, so this one
 * leaves **2784 px**, which is 17.29 times the 161 px title cap where the
 * artwork's 2544 is 18.04 times its 141. That is the third tightest ratio here,
 * after the third composition's 14.94 and the sixth's 15.56, and it is what a
 * title above the artwork's own cap on a measure under the artwork's own
 * length comes to.
 */
const FOURTEENTH_BAR = { width: STEP * 6.5, gutter: STEP * 2 };

/**
 * The fourteenth composition's footer slot, derived the way the eleven before
 * it are.
 *
 * It comes out at the recorded 3312 px, because this composition keeps the
 * artwork's six step right margin. The derivation is kept rather than the
 * figure, for the reason {@link FOOTER_SLOT} gives at length: the mark sits
 * flush on the trim only while the slot is no wider in aspect than the strip,
 * and that is a property of the strip.
 */
const FOURTEENTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The fourteenth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the eleven composed records before it are.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 9 | two given to the heading band |
 * | Heading band | 14 steps | 16 | the two the masthead gave |
 * | Spine column | 5 steps | 7 | two taken from the panel |
 * | Panel column | 64 steps | 62 | the two the rail took |
 *
 * **The code field is the artwork's own forty-two steps, and the head pays for
 * itself.** Every composed set before this one settles its head by spending the
 * field or by giving to it: eight of the eleven move the code band, to 43, 45 or
 * 46 where the head gives and to 40 where it takes. This one trades inside the
 * head - the wordmark comes down 66 px, the band under it comes down two steps,
 * and the heading band takes both - so the panel is drawn on exactly the field
 * the artwork drew, which only the fifth, the seventh and the twelfth of the
 * composed sets can also say, and none of those reaches sixteen steps of head.
 *
 * **The rail is two steps wider, and that is the set read in the one column a
 * sheet draws in colour.** Seven steps is the widest rail the catalog draws,
 * which the fourth also draws, and these three sheets are about a boundary: the
 * shadow root is a line a page cannot see through, and the sheet that teaches it
 * draws its own boundary wider than any sheet beside it. The two steps come out
 * of the panel, so the columns total the artwork's 75 either way.
 */
const FOURTEENTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record.
  //
  // **The catalog's first bronze, in the widest arc the thirteen grounds
  // leave.** They sit at 23, 78, 112, 150, 194, 227, 249, 279, 281, 296, 296,
  // 297 and 330, so the widest arc of them is the 55 between the oxblood of the
  // twelfth and the umber of the eighth, and this takes the middle of it at a
  // hue of 57. It is placed by CIE76 rather than by degrees, as the jade and the
  // orchid were: 19.41 from the oxblood and 19.66 from the umber, the third
  // widest berth any ground here keeps from its own nearest neighbour, after the
  // thirteenth's 22.98 and the eighth's 19.57. It is also the pair those two
  // figures were measured against: the 19.41 is now the closest any two grounds
  // drawn after the ninth stand, where the oxblood's nearest was the umber at
  // 19.57 before it.
  //
  // At L\* 26.9 it is the second lightest ground the catalog draws, a fifth of
  // a point under the thirteenth's olive, and that is what buys it the room: a
  // bronze at the umber's own L\* 14.4 would read 9 or 10 from it. It is a
  // colour and not a neutral, at a chroma of 30.0, which makes it the third
  // most coloured ground here after the indigo the first two sets share and
  // the thirteenth's olive - **Neutral or colour, and the figure that decides
  // it** carries its row, measured rather than described.
  //
  // The accent is a cobalt at a hue of 274, in the 43 degree arc between the
  // sixth's azure at 257 and the eighth's periwinkle at 300, which was the
  // widest arc of the thirteen accents that is not a pink. At 24.50 by CIE76
  // from the azure and 24.52 from the periwinkle it clears the 22.73 that is
  // the closest any two accents here stand, and it is the only accent placed
  // level between its two neighbours to within 0.02. The display ink on paper
  // takes the ground's cast.
  colors: {
    navy: "#5F3519",
    white: "#FFFFFF",
    green: "#409EFE",
    heading: "#3A312C",
    // The substitution, live here as it is in all eleven palettes before it:
    // the accent reaches 2.79:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same cobalt
    // darkened until it clears the text floor, at 4.54:1, and it keeps the
    // accent's own chroma to within 0.8 of a point rather than arriving as a
    // navy.
    greenOnWhite: "#0078D3",
  },
  // The six inks of the code panel, each measured on the bronze. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to
  // three quarters of the way there, so the panel still reads as one surface;
  // plain is not `#FFFFFF`, for the reason no composed set's is - a long
  // listing set in pure white on a dark ground haloes.
  //
  // **The four coloured inks are two pairs of two, and each of the two pairs a
  // reader confuses straddles the gap between them rather than sitting inside
  // one.** Each pair is 36 degrees wide and the two sit 73 degrees apart:
  // identifier and string take 147 and 183, a mint and an aqua, and keyword and
  // number take 256 and 292, a sky and a periwinkle, bracketing the accent's own
  // 274 by 18 degrees either side. So identifier against keyword and string
  // against number come out 109 degrees apart each - the two readings that sit
  // side by side in a listing - while the two that share a family are the two
  // that never do. Nothing is in a yellow or a pink, as the guide asks. They
  // spread over 4.97 to 7.07:1 on a ground that leaves 10.45:1 of headroom to
  // white, and the closest pair of the six is plain against comment at 23.5 by
  // CIE76.
  syntax: {
    plain: "#FFEEE5",
    comment: "#CBAD9C",
    identifier: "#98E6A6",
    string: "#4AE2CF",
    keyword: "#7DC8FF",
    number: "#AFB3FF",
  },
  // The bands: the masthead gives two steps and the heading band takes them.
  // The code field, the divider and the footer are the artwork's own, in the
  // artwork's own rows. {@link FOURTEENTH_HEADING} holds the trade.
  bands: {
    masthead: { y: 0, height: STEP * 9, steps: 9 },
    heading: { y: FOURTEENTH_HEADING.y, height: FOURTEENTH_HEADING.height, steps: 16 },
    code: { y: STEP * 25, height: STEP * 42, steps: 42 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The rail two steps wider and the panel two narrower, which the record above
  // says why.
  divisions: FOURTEENTH_COLUMNS,
  rules: {
    width: FOURTEENTH_BAR.width,
    gap: STEP,
    // The artwork's heavy weight over a half step. The upper bar is set three
    // quarters of a step into the band, which is the figure **The paper over
    // the upper bar, set by set** asks a composition for and one no set here
    // draws, and the lower sits half a step under the baseline, as every
    // composed pair but the third's and the seventh's does.
    // {@link FOURTEENTH_BAR} says why the pair is a direction and what the six
    // and a half steps cost.
    upper: { height: SHEET_LANGUAGE.rules.upper.height, y: FOURTEENTH_HEADING.y + STEP * 0.75 },
    lower: { height: STEP / 2, y: FOURTEENTH_STACK.titleBaseline + STEP / 2 },
    gutter: FOURTEENTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (FOURTEENTH_BAR.width + FOURTEENTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the eleven
  // compositions before it are. The follow line is the one display run here set
  // at the artwork's own cap, so its ink top, its baseline and the inset beside
  // the mark square are all the artwork's and none of them has to move.
  runs: {
    wordmark: {
      inkTop: FOURTEENTH_LOCKUP_TOP,
      cap: FOURTEENTH_SCALE.masthead.cap,
      baseline: FOURTEENTH_LOCKUP_TOP + FOURTEENTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: FOURTEENTH_STACK.titleInkTop,
      cap: FOURTEENTH_SCALE.title.cap,
      baseline: FOURTEENTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: FOURTEENTH_STACK.subtitleInkTop,
      cap: FOURTEENTH_SCALE.subtitle.cap,
      baseline: FOURTEENTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: FOURTEENTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: FOURTEENTH_STACK.leadInBaseline,
      left: FOURTEENTH_COLUMNS.spine.x + FOURTEENTH_COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      // Derived from the artwork's own baseline and this composition's cap, as
      // the third, the twelfth and the thirteenth derive theirs, because
      // `baseline` is documented as `inkTop + cap`: a run set at 147 under a
      // baseline the artwork drew at 154 starts its ink 7 px lower, not where
      // the artwork's ink started.
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - FOURTEENTH_SCALE.followLine.cap,
      cap: FOURTEENTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      // The mark square and the artwork's own inset beside it, which is where
      // the run is placed rather than the 603 px the artwork was measured at:
      // `left` is derived from the square and the inset in every composed
      // record, and 603 is 27 px past the sum.
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the artwork's own inset beside it.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: FOURTEENTH_LOCKUP_TOP },
    footer: FOURTEENTH_FOOTER_SLOT,
  },
  // Not moved: the follow line is at the artwork's own cap, so the paper
  // between the mark square and the line is the artwork's too.
  insets: { ...INSETS },
  // The panel's own freedom, narrowed as the eleven before it are and to bounds
  // of its own. The top padding runs from a step and a half to three, level in
  // width with the thirteenth's step and a half and the widest window any
  // composed set leaves, but set higher in the recorded range: a forty-two step
  // field drawn on a 62 step panel column holds a long listing in fewer, longer
  // rows than a 64 step one, so the padding has to reach down for a twenty-six
  // row listing and up for an eighteen row one. The left inset runs from two
  // steps to three and a half, which is what a panel two steps narrower wants -
  // the thirteenth's three to four would spend a tenth of the measure on paper.
  // The line spacing is every other composed set's, which is not a choice: the
  // recorded range is 56 to 116 px, so the only bounds that are whole half
  // steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP * 1.5, max: STEP * 3 },
    leftInset: { min: STEP * 2, max: STEP * 3.5 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * The factor each role of the fifteenth composition's scale takes the anchor at.
 *
 * **The head tightens at the top and opens at the foot, which is the
 * treatment.** The title is at 168, the wordmark at 161 and the follow line at
 * 133, so the first step down is 7 px - a sixteenth of the 112 px anchor - and
 * the second is 28 px, a quarter of it. Every composition here that steps its
 * three display runs without levelling a pair steps wider at the top than at
 * the foot: the recorded head drops 66 then 13, the third and the twelfth drop
 * a quarter twice, the fourth, the eighth and the tenth an eighth twice, the
 * fifth 70 then 28, the sixth 42 then 14, the thirteenth 63 then 7, and the
 * fourteenth a sixteenth twice. A head whose lower step is the wider of the two
 * is the one shape of spacing the catalog had not drawn.
 *
 * The set is why. These three sheets are about a boundary nothing crosses but
 * a copy - a worker that shares no memory with the page, a clone that refuses
 * what it cannot copy, a channel that carries a message between two frames of
 * one document - and the head says it before a word of the sheet is read: the
 * title and the wordmark sit so close that a reader takes them for one thing,
 * and the line under them stands well clear of both. The pair that look alike
 * are not the pair that belong together, which is the lesson of every one of
 * the three.
 *
 * The ordering is title, wordmark, follow line, which the third and the
 * fourteenth also draw, and that is not the claim: the twelfth closed the
 * ordering question with all six drawn and all three pairings levelled, so what
 * a composition drawn after it can own is the spacing.
 *
 * **`subtitle` is written down, a sixteenth of the anchor above the lead-in**,
 * as the fourth's, the eleventh's, the twelfth's, the thirteenth's and the
 * fourteenth's are, so the sheet's own subtitle is told from the standing
 * lead-in. It is not part of the treatment: the span and the steps above are
 * the four display roles rather than the five.
 */
const FIFTEENTH_FACTORS = { leadIn: 1, subtitle: 1.0625, followLine: 1.1875, masthead: 1.4375, title: 1.5 };

/**
 * The fifteenth composition's type scale: the anchor at the five factors above.
 *
 * Derived exactly as {@link THIRD_SCALE} and the eleven scales after it are,
 * for the reason each of them gives: a cap written down beside a factor is a
 * second claim that can disagree with the first.
 */
const FIFTEENTH_SCALE = Object.fromEntries(
  Object.entries(FIFTEENTH_FACTORS).map(([role, factor]) => {
    const cap = ANCHOR_CAP * factor;
    const metrics = roleMetrics(role);
    return [
      role,
      {
        cap,
        stem: Math.round(cap * metrics.stemShare),
        stemShare: metrics.stemShare,
        fontWeight: metrics.fontWeight,
      },
    ];
  })
);

/**
 * The heading band of the fifteenth composition: sixteen steps, which the
 * fourteenth also draws, and the step comes out of the code field.
 *
 * A 168 px title with the recorded paper under its subtitle reaches 633.75 px
 * from its own ink top, descender included, and the stack is set two and a
 * quarter steps into the band, so 741.75 px of the band are spoken for.
 * Fifteen steps are 720 and sixteen are 768, which leaves the lead-in's
 * descender clearing the band's foot by 26.25 px - the figure the twelfth
 * leaves, between the fourteenth's 25.27 and the eighth's 31.16.
 *
 * **Where the fourteenth took its two steps from the masthead, this one takes
 * one from each of the two bands that can spare one.** The wordmark is 161 px
 * here against the artwork's 220, so a ten step masthead still centres the
 * 242 px lockup to within 2 px, per {@link FIFTEENTH_LOCKUP_TOP}; the other
 * step is the code field's, which comes down to forty-one. The field can
 * afford it because the panel is two steps wider than the artwork's, per
 * {@link FIFTEENTH_COLUMNS}: a row of this panel holds more of a line than a
 * row of the artwork's, so the listing that fits is the same listing in fewer
 * rows.
 */
const FIFTEENTH_HEADING = { y: STEP * 10, height: STEP * 16 };

/**
 * Where the fifteenth composition's masthead lockup starts.
 *
 * **Two and a half steps, which centres the lockup to within 2 px in a 480 px
 * band.** The lockup is 242 px tall, so there are 238 px of paper to divide:
 * 120 above leaves 118 below. The figure is the band's own arithmetic rather
 * than a borrowed one, and the lockup's height is the logo slot's rather than
 * the wordmark's cap - which is why a masthead set 59 px below the artwork's
 * own still places by the same sum.
 */
const FIFTEENTH_LOCKUP_TOP = STEP * 2.5;

/**
 * The rail, the panel and the right margin of the fifteenth composition.
 *
 * **Two steps of rail, the narrowest the catalog draws, and it is the subject
 * read into the one column a sheet draws in colour.** One of the fourteen
 * compositions before it draws three steps and the eighth draws eight,
 * so the spread was there; what a two step rail says is particular to these
 * three sheets. A worker, a clone and a channel are all a narrow way through
 * between two things that otherwise cannot reach each other, and the rail is
 * drawn as that rather than as the band a wider set gives it.
 *
 * The three steps it gives up go two to the panel and one to the right margin,
 * which is the first seven step margin here. The margin is paper and the rail
 * is colour, so widening the margin beside a narrowed rail is the same reading
 * twice: the sheet is mostly the channel's two sides and very little of the
 * channel. The columns total the artwork's 75 either way.
 */
const FIFTEENTH_COLUMNS = {
  spine: { x: 0, width: STEP * 2, steps: 2 },
  panel: { x: STEP * 2, width: STEP * 66, steps: 66 },
  rightMargin: { x: STEP * 68, width: STEP * 7, steps: 7 },
};

/**
 * The three display runs of the fifteenth composition's heading band.
 *
 * The same stack {@link STACK} builds, placed two and a quarter steps into the
 * band, with the gap under its subtitle at the recorded
 * {@link SUBTITLE_CLEARANCE_SHARE} rather than the narrower
 * {@link CLEARANCE_SHARE}.
 *
 * **Two and a quarter steps is what the upper bar costs.** The bar is a half
 * step and is set a step and a quarter into the band, so its underside is at
 * 564 px; at two steps the title's ink would begin at 576 and leave 12 px of
 * paper, which is one drawn row at the wide layout and none at the phone. Two
 * and a quarter leave 24 px, two rows and one, and still clear the band's foot
 * by 26.25 px.
 */
const FIFTEENTH_STACK = (() => {
  const titleInkTop = FIFTEENTH_HEADING.y + STEP * 2.25;
  const titleBaseline = titleInkTop + FIFTEENTH_SCALE.title.cap;
  const subtitleInkTop = titleBaseline + GAP_BELOW(FIFTEENTH_SCALE.title.cap);
  const subtitleBaseline = subtitleInkTop + FIFTEENTH_SCALE.subtitle.cap;
  const leadInInkTop =
    subtitleBaseline + GAP_BELOW(FIFTEENTH_SCALE.subtitle.cap, SUBTITLE_CLEARANCE_SHARE);
  return {
    titleInkTop,
    titleBaseline,
    subtitleInkTop,
    subtitleBaseline,
    leadInInkTop,
    leadInBaseline: leadInInkTop + ANCHOR_CAP,
  };
})();

/**
 * The bars flanking the fifteenth composition's title: a half step under three
 * quarters of one.
 *
 * 24 px over 36 px, a difference of 12 px, which is exactly the minimum the
 * floor **The bars flanking the title, and what a pair has to differ by** in
 * `DESIGN_LANGUAGE.md` derives - the finest division of the grid that still
 * clears a whole drawn row at the narrowest width the page draws. So it is a
 * direction rather than a near-matched pair, and the narrowest direction the
 * catalog can state. The thin bar over the thick one is the reading the
 * statements, the versions and the maps sets take from 20 px; at a half step
 * over three quarters of one it is the pair no composition here has drawn.
 *
 * Four and three quarter steps long, which is the first bar length here that is
 * neither a whole step nor a half: the artwork's own is nine, which the fourth
 * draws too; the thirteenth's is three and a half, the twelfth's four and a
 * half, the fifth's four, the third's five, the eleventh's five and a half, the
 * sixth's, the seventh's and the ninth's six, the fourteenth's six and a half,
 * the tenth's seven and the eighth's eight. The measure is the canvas less a
 * bar and a gutter either side, so this one leaves **2952 px**, which is 17.57
 * times the 168 px title cap where the artwork's 2544 is 18.04 times its 141.
 */
const FIFTEENTH_BAR = { width: STEP * 4.75, gutter: STEP * 2 };

/**
 * The fifteenth composition's footer slot, derived the way the twelve before it
 * are.
 *
 * It comes out at the recorded 3312 px, as every one of them does, because the
 * slot is the strip's own aspect at the band's height and not a column of the
 * grid - which is why a composition that widened its right margin to seven
 * steps still places the mark flush on the trim. {@link FOOTER_SLOT} gives the
 * derivation at length.
 */
const FIFTEENTH_FOOTER_SLOT = (() => {
  const height = STEP * 7;
  const aspect = FOOTER_LINKS.width / FOOTER_LINKS.height;
  return { x: 0, y: STEP * 68, width: Math.floor((aspect * height) / STEP) * STEP, height };
})();

/**
 * The fifteenth composition's design language record.
 *
 * A delta over `SHEET_LANGUAGE`, as the twelve composed records before it are.
 *
 * | Moved | Recorded | Here | Where the steps went |
 * | --- | --- | --- | --- |
 * | Masthead band | 11 steps | 10 | one given to the heading band |
 * | Heading band | 14 steps | 16 | the masthead's step and the code field's |
 * | Code band | 42 steps | 41 | one given to the heading band |
 * | Spine column | 5 steps | 2 | three given away |
 * | Panel column | 64 steps | 66 | two of the rail's three |
 * | Right margin | 6 steps | 7 | the rail's third |
 *
 * **The head is paid for from both sides, which no composition here does.**
 * Eight of the twelve composed sets settle the head by moving the code band
 * alone, and the fourteenth settles it inside the head by taking two steps from
 * the masthead; this one takes one step from each. The masthead can give one
 * because its wordmark is drawn at 161 px where the artwork's is 220, and the
 * code field can give one because the panel under it is two steps wider - so
 * the row a listing is set on is longer and the listing needs fewer of them.
 *
 * **The rail is three steps narrower, and that is the set read in the one
 * column a sheet draws in colour.** {@link FIFTEENTH_COLUMNS} says why a
 * channel is drawn narrow, and where its three steps went.
 */
const FIFTEENTH_LANGUAGE = {
  ...SHEET_LANGUAGE,
  // Chosen with the `html-css-style-color-guide` skill alongside
  // `graphic-designer`, as every composed set's is, and measured by
  // `assertReadable` before a sheet composes; the ratios are in
  // `DESIGN_LANGUAGE.md` under this composition's record.
  //
  // **The catalog's first garnet, and the first ground drawn in the arc the
  // plum and the oxblood leave.** The fourteen grounds sit at 23, 57, 78, 112,
  // 150, 194, 227, 249, 279, 281, 296, 296, 297 and 330 degrees, so the widest
  // arc of them is the 53 between the plum of the eleventh and the oxblood of
  // the twelfth, which every record since the ninth has named and none has
  // taken. This takes the middle of it, at a hue of 355.
  //
  // It is placed by CIE76, as the jade, the orchid and the bronze were: 17.89
  // from the plum and 17.88 from the oxblood, the closest this catalog's two
  // nearest figures have ever been to each other - a ground level between its
  // two neighbours to within 0.01, where the bronze was level to within 0.02.
  // The berth is narrower than the bronze's 19.41 and the umber's 19.57, and
  // far wider than the narrowest the catalog holds: the slate and the graphite
  // stand 7.35 apart.
  //
  // At a chroma of 32.9 it is the most coloured ground the catalog draws, half
  // a point above the indigo the first two sets share, and that is the trade a
  // narrow arc asks for. A garnet at the plum's own L* 18.3 would read 9 or 10
  // from it whatever its hue, so the lightness does the separating instead:
  // L* 24.8 sits between the oxblood's 17.9 and the olive's 27.1, leaving
  // 11.24:1 of headroom to white. **Neutral or colour, and the figure that
  // decides it** carries its row, measured rather than described.
  //
  // The accent is a sage at a hue of 109, which is the widest berth any colour
  // in the non-pink gamut keeps from the fourteen accents already drawn: 36.36
  // from the seventh's citron and 36.40 from the twelfth's jade, against the
  // 22.73 that is the closest any two accents here stand. At a chroma of 30.1
  // it is the second least saturated accent here, after the eleventh's teal at
  // 26.0, and that is what a colour placed between a yellow and a green has to
  // be - the gamut holds nothing more saturated at this lightness that is not
  // one of the two. On the garnet it reaches 4.02:1. The display ink on paper
  // takes the ground's cast.
  colors: {
    navy: "#652340",
    white: "#FFFFFF",
    green: "#9C9E67",
    heading: "#3D3135",
    // The substitution, live here as it is in all twelve palettes before it:
    // the accent reaches 2.80:1 on the paper, under both floors, so on white it
    // carries fills and nothing a reader has to read. This is the same sage
    // darkened until it clears the text floor, at 4.51:1, and it keeps the
    // accent's own chroma to within 0.1 of a point and its hue to within 0.3 of
    // a degree rather than arriving as an olive of its own.
    greenOnWhite: "#777A45",
  },
  // The six inks of the code panel, each measured on the garnet. Plain and
  // comment are the ground's own hue, one lightened to near-paper and one to
  // three quarters of the way there, so the panel still reads as one surface;
  // plain is not `#FFFFFF`, for the reason no composed set's is - a long
  // listing set in pure white on a dark ground haloes.
  //
  // **The four coloured inks are a right-angled cross, and each pair a reader
  // confuses sits at opposite ends of it.** Identifier takes 130 and keyword
  // 310, string takes 220 and number 40, so identifier against keyword and
  // string against number are 180 degrees apart each - the widest any pair can
  // be, and the two readings that sit side by side in a listing. The two axes
  // are 90 degrees apart, so no two of the four are nearer than a right angle.
  // The cross is turned so the two arms nearest the ground's own 355 stand 45
  // degrees from it on either side, which is what keeps the number ink off the
  // hue the plain and the comment inks carry. The thirteenth spread its four at
  // equal steps across one arc and the fourteenth drew them as two families of
  // two; this is the third answer to the same question and the only one of the
  // three in which no pair shares a family at all, which is the subject read
  // into the panel.
  //
  // Nothing is in a yellow or a pink, as the guide asks. They spread over 5.43
  // to 9.62:1 on a ground that leaves 11.24:1 of headroom to white, so the
  // lowest of the six sits 0.93 above the 4.5:1 text floor, and the closest
  // pair of the six is plain against comment at 21.46 by CIE76.
  syntax: {
    plain: "#FDE8EF",
    comment: "#CEABB7",
    identifier: "#AFDC8E",
    string: "#24D7F5",
    keyword: "#D0AAF8",
    number: "#FFA189",
  },
  // The bands: the masthead gives a step and the code field gives a step, and
  // the heading band takes both. The divider and the footer are the artwork's
  // own, in the artwork's own rows. {@link FIFTEENTH_HEADING} holds the trade.
  bands: {
    masthead: { y: 0, height: STEP * 10, steps: 10 },
    heading: { y: FIFTEENTH_HEADING.y, height: FIFTEENTH_HEADING.height, steps: 16 },
    code: { y: STEP * 26, height: STEP * 41, steps: 41 },
    divider: { y: STEP * 67, height: STEP, steps: 1 },
    footer: { y: STEP * 68, height: STEP * 7, steps: 7 },
  },
  // The rail three steps narrower, the panel two steps wider and the margin a
  // step wider, which the record above says why.
  divisions: FIFTEENTH_COLUMNS,
  rules: {
    width: FIFTEENTH_BAR.width,
    gap: STEP,
    // A half step over three quarters of one. The upper bar is set a step and a
    // quarter into the band, which is the deepest paper any set here leaves
    // over an upper bar and a figure no other draws; the lower sits half a step
    // under the baseline, as every composed pair but the third's and the
    // seventh's does. {@link FIFTEENTH_BAR} says why the pair is a direction
    // and what the four and three quarter steps cost.
    upper: { height: STEP / 2, y: FIFTEENTH_HEADING.y + STEP * 1.25 },
    lower: { height: STEP * 0.75, y: FIFTEENTH_STACK.titleBaseline + STEP / 2 },
    gutter: FIFTEENTH_BAR.gutter,
    measure: SHEET_LANGUAGE.canvas - 2 * (FIFTEENTH_BAR.width + FIFTEENTH_BAR.gutter),
  },
  // The five fixed runs. The lockup is placed from its own top, as the twelve
  // compositions before it are. The follow line comes down to 133, well inside
  // the artwork's own inset, so its ink top is the one figure of it that moves.
  runs: {
    wordmark: {
      inkTop: FIFTEENTH_LOCKUP_TOP,
      cap: FIFTEENTH_SCALE.masthead.cap,
      baseline: FIFTEENTH_LOCKUP_TOP + FIFTEENTH_SCALE.masthead.cap,
      left: SHEET_LANGUAGE.runs.wordmark.left,
      width: SHEET_LANGUAGE.runs.wordmark.width,
    },
    title: {
      inkTop: FIFTEENTH_STACK.titleInkTop,
      cap: FIFTEENTH_SCALE.title.cap,
      baseline: FIFTEENTH_STACK.titleBaseline,
      width: SHEET_LANGUAGE.runs.title.width,
    },
    subtitle: {
      inkTop: FIFTEENTH_STACK.subtitleInkTop,
      cap: FIFTEENTH_SCALE.subtitle.cap,
      baseline: FIFTEENTH_STACK.subtitleBaseline,
    },
    leadIn: {
      inkTop: FIFTEENTH_STACK.leadInInkTop,
      cap: ANCHOR_CAP,
      baseline: FIFTEENTH_STACK.leadInBaseline,
      left: FIFTEENTH_COLUMNS.spine.x + FIFTEENTH_COLUMNS.spine.width + INSETS.leadInFromSpine,
      width: SHEET_LANGUAGE.runs.leadIn.width,
    },
    followLine: {
      // Derived from the artwork's own baseline and this composition's cap, as
      // the third, the twelfth, the thirteenth and the fourteenth derive
      // theirs, because `baseline` is documented as `inkTop + cap`: a run set
      // at 133 under a baseline the artwork drew at 154 starts its ink 21 px
      // lower, not where the artwork's ink started.
      inkTop: SHEET_LANGUAGE.runs.followLine.baseline - FIFTEENTH_SCALE.followLine.cap,
      cap: FIFTEENTH_SCALE.followLine.cap,
      baseline: SHEET_LANGUAGE.runs.followLine.baseline,
      // The mark square and the artwork's own inset beside it, which is where
      // the run is placed rather than the 603 px the artwork was measured at.
      left: MARK_SQUARE.width + INSETS.followLineFromMark,
      width: SHEET_LANGUAGE.runs.followLine.width,
    },
  },
  // The artwork's own square, and the artwork's own inset beside it.
  markSquare: { ...MARK_SQUARE },
  brandSlots: {
    logo: { ...SHEET_LANGUAGE.brandSlots.logo, top: FIFTEENTH_LOCKUP_TOP },
    footer: FIFTEENTH_FOOTER_SLOT,
  },
  // Not moved: the follow line is well inside the artwork's own cap, so the
  // paper between the mark square and the line is the artwork's too.
  insets: { ...INSETS },
  // The panel's own freedom, narrowed as the twelve before it are and to bounds
  // of its own. The top padding runs from a step to three, two whole steps of
  // freedom, which is the widest window any composed set leaves and the lowest
  // any set sets it in: a forty-one step field on a 66 step panel column holds
  // its listing in fewer, longer rows than the fourteenth's 62 step one, so the
  // padding has to reach down to a whole step for a long listing where the
  // fourteenth stops at a step and a half, and up to the same three steps for a
  // short one. The left inset runs from two and a half steps to four, which is
  // what a panel two steps wider than the artwork's can afford - 192 px of a
  // 3168 px panel, so the widest this window opens still spends under a
  // sixteenth of the row on paper. The line spacing is every other composed
  // set's, which is not a choice: the recorded range is 56 to 116 px, so the
  // only bounds that are whole half steps inside it are 1.5 and 2.
  panelFreedom: {
    topPadding: { min: STEP, max: STEP * 3 },
    leftInset: { min: STEP * 2.5, max: STEP * 4 },
    lineSpacing: { min: STEP * 1.5, max: STEP * 2 },
  },
  // Not moved, and the header says why.
  floors: { ...FLOORS },
};

/**
 * A composition entry whose theme and layout are derived from its record.
 *
 * @param {{ id: string, title: string, set: string, drawn: string, language: typeof SHEET_LANGUAGE, scale?: Record<string, { cap: number, stem: number, fontWeight: number }> }} entry
 * @returns {SetComposition}
 */
function derived({ scale, ...entry }) {
  return {
    ...entry,
    theme: themeFrom(entry.language, { name: entry.id, ...(scale ? { scale } : {}) }),
    layout: layoutFor(entry.language, { name: entry.id }),
    right: rightOf(entry.language, entry.id),
  };
}

/**
 * Every set composition, by the id a document names it with.
 *
 * @type {Record<string, SetComposition>}
 */
export const SET_COMPOSITIONS = {
  "javascript-arrays": {
    id: "javascript-arrays",
    title: "The recorded composition",
    set: "The eleven javaScriptArrays sheets",
    drawn: "2026.09.16",
    language: SHEET_LANGUAGE,
    theme: SHEET_THEME,
    layout: SHEET_LAYOUT,
    right: RECORDED_RIGHT,
  },
  "html-css": {
    id: "html-css",
    title: "The recorded composition",
    set: "The seventeen html-css sheets",
    drawn: "2026.10.19",
    language: SHEET_LANGUAGE,
    theme: SHEET_THEME,
    layout: SHEET_LAYOUT,
    right: RECORDED_RIGHT,
  },
  "javascript-general": derived({
    id: "javascript-general",
    title: "Amber on navy, titled",
    set: "The nine General JavaScript Overview and JS Dates sheets",
    drawn: "2026.11.21",
    language: THIRD_LANGUAGE,
    scale: THIRD_SCALE,
  }),
  "javascript-elements": derived({
    id: "javascript-elements",
    title: "Cyan on slate, receding masthead",
    set: "The seven JS Elements and JS Math sheets",
    drawn: "2026.11.24",
    language: FOURTH_LANGUAGE,
    scale: FOURTH_SCALE,
  }),
  "javascript-statements": derived({
    id: "javascript-statements",
    title: "Coral on graphite, the title second",
    set: "The nine JS Statements and JS Objects sheets",
    drawn: "2026.11.27",
    language: FIFTH_LANGUAGE,
    scale: FIFTH_SCALE,
  }),
  "javascript-dom": derived({
    id: "javascript-dom",
    title: "Azure on midnight, the wordmark last",
    set: "The six JS DOM sheets",
    drawn: "2026.11.29",
    language: SIXTH_LANGUAGE,
    scale: SIXTH_SCALE,
  }),
  // The first set drawn in a shape: the `markdown` category's first set, in
  // shape C with its regions set as Markdown, per the rule for a new category.
  "markdown-writing": derived({
    id: "markdown-writing",
    title: "Citron on pine, set in Markdown",
    set: "The four Writing Markdown sheets",
    drawn: "2026.12.02",
    language: shaped(SEVENTH_LANGUAGE, "C", { markdown: true }),
    scale: SEVENTH_SCALE,
  }),
  "javascript-versions": derived({
    id: "javascript-versions",
    title: "Periwinkle on umber, the follow line leading",
    set: "The two JS Versions sheets",
    drawn: "2026.12.07",
    language: EIGHTH_LANGUAGE,
    scale: EIGHTH_SCALE,
  }),
  "javascript-async": derived({
    id: "javascript-async",
    title: "Rose on teal, the title level with the wordmark",
    set: "The seven JS Async and JS Collections sheets",
    drawn: "2026.12.15",
    language: NINTH_LANGUAGE,
    scale: NINTH_SCALE,
  }),
  "javascript-classes": derived({
    id: "javascript-classes",
    title: "Tangerine on cerulean, the follow line over the title",
    set: "The eight JS Classes, JS Regular Expressions and JS Modules sheets",
    drawn: "2026.12.17",
    language: TENTH_LANGUAGE,
    scale: TENTH_SCALE,
  }),
  "javascript-master": derived({
    id: "javascript-master",
    title: "Teal on plum, the title level with the follow line",
    set: "The one Master Cheatsheet: JavaScript sheet",
    drawn: "2026.12.19",
    language: ELEVENTH_LANGUAGE,
    scale: ELEVENTH_SCALE,
  }),
  "html-css-maps": derived({
    id: "html-css-maps",
    title: "Jade on oxblood, the wordmark at the body anchor",
    set: "The three Google Maps APIs sheets",
    drawn: "2026.12.22",
    language: TWELFTH_LANGUAGE,
    scale: TWELFTH_SCALE,
  }),
  "html-css-browser-apis": derived({
    id: "html-css-browser-apis",
    title: "Orchid on olive, every display run above the artwork's",
    set: "The four Geolocation and Permissions and History and Navigation sheets",
    drawn: "2026.12.25",
    language: THIRTEENTH_LANGUAGE,
    scale: THIRTEENTH_SCALE,
  }),
  "html-css-web-components": derived({
    id: "html-css-web-components",
    title: "Cobalt on bronze, the head at three consecutive sixteenths",
    set: "The three Web Components sheets",
    drawn: "2026.12.30",
    language: FOURTEENTH_LANGUAGE,
    scale: FOURTEENTH_SCALE,
  }),
  "html-css-workers": derived({
    id: "html-css-workers",
    title: "Sage on garnet, the head opening as it descends",
    set: "The three Workers and Channels sheets",
    drawn: "2027.01.01",
    language: FIFTEENTH_LANGUAGE,
    scale: FIFTEENTH_SCALE,
  }),
};

/**
 * The recorded composition in each shape, which no set is drawn in.
 *
 * **These are references, not sets.** A shape is drawn for the first set of a
 * new category, and until one is, the shapes have to be composable somewhere
 * so that a test can hold what each draws: the fixtures under
 * `fixtures/shapes/` name these by id. They are in the recorded palette and
 * the recorded type, so what they show is the shape and nothing else, and
 * they are kept apart from {@link SET_COMPOSITIONS} so that every check that
 * reads the sets - one design per set, a record section per set, every catalog
 * sheet naming a set - reads exactly the sets. A catalog sheet naming one is
 * refused by `tools/test-set-compositions.mjs`, which holds every catalog
 * sheet to a set.
 *
 * Its `layout` is the shape with every region filled. A document that leaves
 * a region empty composes the collapsed layout `composeSheet` derives.
 *
 * @type {Record<string, SetComposition>}
 */
export const SHAPE_COMPOSITIONS = Object.fromEntries(
  Object.keys(SHAPES).map((name) => {
    const id = `shape-${name.toLowerCase()}`;
    return [id, referenceIn(name, RECORDED_IN[name], id, `The recorded composition in shape ${name}`)];
  })
);

/** The ids of the reference shapes, in the order the shapes are lettered. */
export const SHAPE_COMPOSITION_IDS = Object.keys(SHAPE_COMPOSITIONS);

/**
 * The recorded composition in each shape with text regions, its regions set
 * as Markdown Flow (`markdown.mjs`). References, like {@link
 * SHAPE_COMPOSITIONS}: the fixtures `fixtures/shapes/shape-*-markdown.*.json`
 * name them, and what they hold is how a shape's regions take Markdown, in the
 * recorded palette and type. Shape D has no text region, so it has none.
 *
 * @type {Record<string, SetComposition>}
 */
export const MARKDOWN_SHAPE_COMPOSITIONS = Object.fromEntries(
  Object.keys(RECORDED_IN_MARKDOWN).map((name) => {
    const id = `shape-${name.toLowerCase()}-markdown`;
    return [
      id,
      referenceIn(name, RECORDED_IN_MARKDOWN[name], id, `The recorded composition in shape ${name}, set as Markdown`),
    ];
  })
);

/** The ids of the Markdown references, in the order the shapes are lettered. */
export const MARKDOWN_SHAPE_COMPOSITION_IDS = Object.keys(MARKDOWN_SHAPE_COMPOSITIONS);

/**
 * A reference composition: a shaped record with every region filled, so its
 * layout shows the whole shape.
 *
 * @param {string} name The shape's letter.
 * @param {typeof SHEET_LANGUAGE} language The record in that shape.
 * @param {string} id
 * @param {string} title
 * @returns {SetComposition}
 */
function referenceIn(name, language, id, title) {
  const filled = Object.fromEntries(SHAPES[name].regions.map((region) => [SHAPE_REGIONS[region].field, ""]));
  const full = drawnShape(language, filled, id);
  return {
    id,
    title,
    set: `The reference fixtures in shape ${name}`,
    drawn: "2026.12.01",
    language,
    theme: SHEET_THEME,
    layout: layoutFor(full, { name: id }),
    right: rightOf(full, id),
  };
}

/**
 * The ids a document may name, in the order the sets were drawn.
 *
 * @type {string[]}
 */
export const SET_COMPOSITION_IDS = Object.keys(SET_COMPOSITIONS);

/**
 * The composition an id names.
 *
 * @param {string} id
 * @returns {SetComposition}
 */
export function compositionNamed(id) {
  const found = Object.hasOwn(SET_COMPOSITIONS, id)
    ? SET_COMPOSITIONS[id]
    : Object.hasOwn(SHAPE_COMPOSITIONS, id)
      ? SHAPE_COMPOSITIONS[id]
      : Object.hasOwn(MARKDOWN_SHAPE_COMPOSITIONS, id)
        ? MARKDOWN_SHAPE_COMPOSITIONS[id]
        : undefined;
  if (found) return found;
  throw new Error(
    `cheatsheet: ${JSON.stringify(id)} is not a set composition this repository records. ` +
      `It has ${SET_COMPOSITION_IDS.join(", ")}, and the reference shapes ${SHAPE_COMPOSITION_IDS.join(", ")}` +
      ` and ${MARKDOWN_SHAPE_COMPOSITION_IDS.join(", ")}.`
  );
}

/**
 * The composition a document names, or `undefined` where it names none.
 *
 * **Naming none is not a fault and never will be.** Twenty-eight committed
 * documents name none and compose through the recorded theme and the recorded
 * layout, which is what they have always done; a set composition is a thing a
 * document may carry rather than a thing it must.
 *
 * @param {{ composition?: string }} doc
 * @returns {SetComposition | undefined}
 */
export function compositionOf(doc) {
  if (!doc || typeof doc !== "object") return undefined;
  const named = doc.composition;
  if (named === undefined || named === null) return undefined;
  return compositionNamed(String(named));
}

/**
 * The record and the layout a document's rail side draws it in, or
 * `undefined` on the recorded side.
 *
 * **Each sheet names its own side**, as `rail` in its own document, rather
 * than taking one from its place in the set. A side worked out from a sheet's
 * position would flip every sheet after one added to the middle of a set, and
 * a sheet already published would change what it draws because a neighbour
 * arrived. Named in the document, a sheet draws what it drew until its own
 * document changes.
 *
 * A document naming no composition is the recorded composition, on either
 * side, which is how a sheet of the arrays set takes the right while the
 * `html-css` sheets, which name no side, keep the left.
 *
 * @param {SetComposition | undefined} set What {@link compositionOf} resolved.
 * @param {string | undefined} rail The document's `rail`.
 * @returns {RailSide | undefined}
 */
export function sideOf(set, rail) {
  if (rail === undefined || rail === "left") return undefined;
  return set === undefined ? RECORDED_RIGHT : set.right;
}
