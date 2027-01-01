# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> 38 earlier entries in `CHANGELOG-2026.md`, newest first.

## The versioning changed on 2026.11.02

**Every version below `1.0.0-alpha.1.0.0` is a date, and every version from it is
semantic.** The repository recorded its changes by the date they were applied,
written `YYYY.MM.DD`, for as long as there was nothing to version: the
deliverable was a page and a folder of images, and a semantic version of those
would have been a number nobody could read a promise out of.

What changed is that there is an API. **Implement Cheatsheet API** is finished
as of 2026.11.02 - the document, theme and layout models, the configuration
surface, the five output formats, the command line, and the tests that render a
fixture document to every format and compare it against committed output - so
there is now a public surface a caller writes against, and a version is the
only honest way to say what moved under them.

`1.0.0-alpha` carries the pre-release suffix on purpose. The surface is whole
and its shape is settled, and `alpha` is the statement that it has not yet been
depended on from outside this repository.

**Every semantic version is written `1.0.0-alpha.X.Y.Z`, since 2026.11.10.**
The core `1.0.0` is the release being worked towards and holds while the stage
is `alpha`; the work moves the triple after it. The versions before that day
were written `X.Y.Z-alpha` and were relabelled to the same triple - `1.8.0-alpha`
is `1.0.0-alpha.1.8.0`, and `1.0.0-alpha`, the first, is `1.0.0-alpha.1.0.0` -
with their tags and their GitHub releases renamed to match.

**The dated sections stay exactly as they are.** They are the record of how the
design language was measured, how the catalog was built and how the API was
written, and renumbering them as versions would invent promises that were never
made. Read the heading form to know which kind you are looking at: a component
of four digits that scans as a year is a date.

## [1.0.0-alpha.1.38.0]

The two items the 2027.01.01 run held: the **Workers and Channels** subject, as
three sheets under **HTML APIs**, and the markup-shape claim the 1.37.1 review
left as a proposal. A minor - the catalog gains three cheatsheets and the design
language a fifteenth set composition, so a document may name an id it could not
name before, and nothing a caller already writes against changes meaning. The
suite runs 2,214 cases, 52 more than the version before it, with 2,212 passing,
one skipped, and one browser case that times out at its 30 second page wait when
the whole suite runs at once and passes with its own file run alone -
`tools/test-set-composition-bands-browser.mjs`, which takes 96 seconds on its own
and is contention rather than a defect.

**The fourteenth composition asked how far apart the three display runs stand;
this one asks whether the distance is the same at both steps.** Read from the
largest run down, this head opens - the title at 168, the wordmark at 161 and
the follow line at 133, a sixteenth of the anchor and then four of them - and no
composition in the catalog opens as it descends without levelling two of its
runs. Five narrow, six step evenly, and the two that open do it with a gap of
nothing at the top, which is the ninth's treatment and the eleventh's. The
subject is the reason: three sheets about a message leaving one context and
arriving in another as a copy are drawn as a widening.

### Added

- **The fifteenth set composition, `html-css-workers`: sage on garnet, the head
  opening as it descends.** The fourth composition drawn for the `html-css`
  category, recorded in full under **Set compositions** in `DESIGN_LANGUAGE.md`
  and derived in `api/cheatsheet/compositions.mjs` the way the twelve composed
  records before it are - a design language record, with its theme and its layout
  derived from it by `themeFrom` and `layoutFor`.
  - **The ground is the catalog's first garnet**, `#652340` at a hue of 355,
    which sits in the 53 degree arc crossing zero between the eleventh's plum and
    the twelfth's oxblood - the widest the fourteen grounds left. It keeps 17.88
    by CIE76 from the oxblood and 17.89 from the plum, the fourth widest berth any
    ground here keeps from its own nearest neighbour, and it moves one of the
    readings above it: the oxblood's nearest was the bronze at 19.41 and is now
    this ground. At a chroma of 32.9 it is the most coloured ground the catalog
    draws, above the indigo the first two sets share at 32.4.
  - **The accent is a sage**, `#9C9E67` at a hue of 109, and it keeps 36.36 from
    the seventh's citron and 36.40 from the twelfth's jade - **the widest berth
    any accent in the catalog keeps from its own nearest neighbour**, eight points
    clear of the next. It is placed by colour rather than by degrees, and the
    record carries why: the widest arc of degrees the fourteen accents leave that
    is not a pink holds nothing with a berth at all, reaching 24.14 at best and
    16.55 at a hue of 253, under the closest pair the catalog already has. The
    substitution on paper is the same sage darkened to 4.51:1, within a tenth of a
    chroma point and three tenths of a degree of it.
  - **The panel's four coloured inks are a right-angled cross**, at 130.1, 220.0,
    310.2 and 40.0, so the two pairs a reader confuses - `identifier` against
    `keyword` and `string` against `number` - come out 180 degrees apart each,
    which is the widest the wheel allows and the last answer to a question the
    thirteenth answered at 87 degrees and the fourteenth at 109.
  - **The head is paid for from both sides**, which no composition before it
    does: the masthead band gives one step and the code field gives one, and the
    heading band reaches sixteen, level with the fourteenth's and the deepest the
    catalog draws. The rail comes down to two steps, the narrowest column here,
    because a worker is reached by a name and a message and holds no part of the
    page; two of its three steps go to the panel and the third to the right
    margin, which is seven steps and the widest the catalog draws. The bars
    flanking the title are 24 px over 36, a difference of 12 px - **the floor the
    rule derives, and the first pair drawn at it** - and the upper bar leaves a
    step and a quarter of paper under the masthead, the deepest any set leaves.
- **Three `html-css/html-apis/` cheatsheets, a subject of that group rather than
  a group of its own**, spread as siblings inside it by the path rule that stops at three levels:
  `workers-dedicated`, `workers-structured-clone` and `workers-broadcast-channel`.
  Each carries a `sheet.json` composed through the API, a `meta.json` and an
  `embed` payload at `demo/index.html`. The three are 22 rows each, composing at
  77.42 to 80.75 px of spacing and 0.851 to 0.887 of fill, with every title at 168
  and no display run stepped down.
  - **Dedicated Workers** builds its worker from a blob URL, because a worker
    needs a file of its own and a demo page is one file, and walks `postMessage`,
    the `message` handler, the transfer list and `terminate`. Its demo reports the
    thread the answer came back on and the byte length the transferred buffer was
    left with, rather than describing either. Its transfer line reads
    `new Uint8Array(8).buffer` and not `new ArrayBuffer(8)`, for a measured reason
    rather than a stylistic one: a token accent draws each run of a line as its own
    element, the engine kerns a whole line and cannot kern across two elements, and
    in the sheet face a space before a capital `A` is worth 3.78 composition units -
    1.26 page pixels - which is over the one page pixel floor
    `tools/test-sheet-accent-ink-browser.mjs` holds every glyph of a split line to.
    **Draw a split code line at the kern the unsplit line is drawn at** under
    **Rendering and Conversion** in `TODO.md` is the queued answer, with the two
    ways of giving it; until one lands, a sheet keeps the pair off a split boundary.
  - **Structured Clone** is the copy itself: a `Map` and a `Date` surviving, a
    cycle surviving, the copy and the original moving apart under a write, a
    function refused with the `DataCloneError` the engine gives, a buffer moved
    rather than copied, and the cycle asked of `JSON.stringify` beside it, which
    refuses what `structuredClone` had just taken.
  - **Broadcast Channel** posts on a name rather than to a handle, and the page
    carries two frames of its own listening on the same name so a reader can see
    one message arrive twice. Closing the channel and posting again is a control,
    because the refusal is the lesson. The two frames are `tabindex="-1"`: each
    holds one line of output and nothing to operate, and measured on 2027.01.01
    Chromium makes a frame `document.activeElement` when Tab moves into it while
    matching it with none of `:focus`, `:focus-visible` or `:focus-within` - so a
    frame left in the Tab order is a Tab stop no stylesheet can draw a ring on.
- **A demo document closes `body` once and `html` once, in that order, with
  nothing but whitespace after the `</html>`**, held over every `demoEntry` the
  catalog records by `tools/test-demo-pages-browser.mjs`. This is the guard the
  1.37.1 fix did not come with: the doubled pair on the three Web Components
  demos was found by reading the source, and nothing in `tools/` would have found
  it, because a parser folds a second closing pair into whitespace at the end of
  `body` and every case that reads the rendered page stays green. The claim is
  read off the file for that reason, and it takes script and style blocks out
  before counting so a document nested in a template literal for a `srcdoc` -
  which the Broadcast Channel demo carries, for its two witness frames - is read
  as a script's data rather than as this document's markup. It is the one case in
  the file that does not skip when no browser is installed, since it reads bytes.
  **One document, closed once** in `CONTRIBUTING.md` is the rule for a contributor.

## [1.0.0-alpha.1.37.1]

The two findings the 2026.12.30 review left under **UI/UX Override - the rule
that outranks the property**: two lines in **Styling The Boundary** that its own
document did not bear out, and a second `</body>` and `</html>` on each of the
three Web Components demos. A patch - nothing a caller writes against changes
meaning and nothing is added to or taken from the API surface, and what moved is
three `demo/index.html` pages and two claims in the file that holds every demo to
what it says. The suite runs 2,162 cases, the same count as the version before
it, with 2,161 passing and one skipped.

**A line can be wrong without naming a figure, and until now nothing read one
that way.** The three claims the narration walk has held since 2026.11.24 all
read a line against something the document measures - a width, a count - and both
lines below named something real and measured it correctly. What they got wrong
was the rule they credited it to and the press they credited it to, on the one
sheet of the three whose subject is which selector reaches across the boundary.
All fifteen claims were green over them.

### Fixed

- **`#warn-state` names the rule the state it just wrote makes apply.** The
  control is a toggle and its wording was fixed, so it interpolated
  `getComputedStyle(host).borderTopColor` into a sentence naming
  `:host([state="warn"])` whichever state the press had written. Off the warn
  state the host stops matching that selector and the border is the base
  `:host { border: 1px solid var(--chip-edge, #6F6F8C) }` again, so the panel
  credited a rule that cannot have drawn what it was reporting. The rule is now
  read off `host.matches('[state="warn"]')` and the colour reading, which was
  always right, stays.
- **`#reach` says when the property it set was outranked, or was already in
  place.** It is the control for the sheet's own closing lines - an inherited
  property crosses the boundary and nothing else does, so a custom property is
  how a page reaches in - and `:host([state="warn"]) { border-color: #FDC83A }`
  outranks the base rule that reads `--chip-edge`. In the row's own left-to-right
  order the state is already on two buttons earlier, so the one control that
  shows a property crossing the boundary reported an amber the reader had not
  sent, with no word that the value was waiting under a rule that comes after it.
  Both cases are now said in the demo's own refusal tone: the rule that is
  holding the border, and a press that asked for the value already there. The
  row's order is unchanged - the cascade is the lesson, not a button's place in
  a line.
- **The three Web Components demos close `body` and `html` once.** All three
  ended `</script></body></html></body></html>`, two of each, and all three
  arrived with the 1.37.0 change - 3 of 3 of the documents it added and 0 of the
  24 that stood before it. It costs a reader nothing at runtime, since the parser
  folds the second pair into whitespace at the end of `body`, and it is markup
  the repository would not accept anywhere else, on three pages whose own subject
  is an HTML API and whose source a reader opens to learn from.

### Added

- **Two claims in the narration walk, held per press at both of the frame's
  widths.** Both read a press rather than a figure, which is why they sit beside
  the walk rather than in a file of their own.
  - **A line naming a selector is drawn while the element it is read against
    matches it.** The quoted selector is read out of the line and run against the
    root's own host, which is what `:host()` and `:host-context()` are read
    against. A selector the engine cannot parse is read as holding: the claim is
    about the host's state, not about syntax. Driven wrong it reports
    `warn-state press 2 says "and :host([state="warn"]) draws its border in
    rgb(111, 111, 140)", and no root's host matches :host([state="warn"])`.
  - **A press that reports a computed colour moved one**, or the panel says it
    did not. Read off the colours every element computes, the open roots
    included, before and after the press - the same before-and-after pair the
    width claims already take, so it costs no extra reading. Geometry is left
    out, and so is the panel itself: a panel filling moves its own height and
    rebuilds its own lines on every press, so a reading carrying either could
    never be equal and the claim would pass the first press of everything without
    looking at the document. The escape is a line saying the value was outranked
    or already in place, drawn from the closed class in `UNMOVED` - which carries
    `still`, because that is the word a reading control uses for a value that did
    not move, and `#inline` in **Measuring and Styling** closes with "the panel is
    still green". Driven wrong it reports `reach press 2 says "and the border the
    root draws computes rgb(76, 174, 80)", and nothing in the document - the open
    roots included - computes a different colour than it did before the press`.
- **What follows for a new demo**, recorded under **Say only what the page did**
  in `CONTRIBUTING.md` beside the three rules the 2026.11.24 defects left:
  **name the rule the state the press just wrote makes apply**, which on a toggle
  is not the rule the control is about, and **say when a press moved nothing**
  through the demo's own `warn`.

## [1.0.0-alpha.1.37.0]

The two items the 2026.12.30 run held: the **Web Components** subject, as three
sheets under **HTML APIs**, and the reading the `create-misuse-check` feedback
item asked for. A minor - the catalog gains three cheatsheets and the design
language a fourteenth set composition, so a document may name an id it could not
name before, and nothing a caller already writes against changes meaning. The
suite runs 2,162 cases, 51 more than the version before it, with 2,161 passing
and one skipped.

**All six orderings of the three display runs had been drawn and all three
pairings of two had been levelled, so what was left was the spacing.** The
twelfth composition closed the ordering question and the eleventh closed the
ties, and the thirteenth answered by standing its whole head above the artwork's
own caps. This one answers by standing its three display runs a single sixteenth
of the anchor apart at every step - the title at 161, the wordmark at 154 and the
follow line at 147 - which is the tightest head the catalog draws without
levelling two runs outright, and the first treatment here that is a distance
rather than a rank.

### Added

- **The fourteenth set composition, `html-css-web-components`: cobalt on bronze,
  the head at three consecutive sixteenths.** The third composition drawn for the
  `html-css` category, recorded in full under **Set compositions** in
  `DESIGN_LANGUAGE.md` and derived in `api/cheatsheet/compositions.mjs` the way
  the eleven composed records before it are - a design language record, with its
  theme and its layout derived from it by `themeFrom` and `layoutFor`.
  - **The ground is the catalog's first bronze**, `#5F3519` at a hue of 57, which
    is the middle of the 55 degree arc between the twelfth's oxblood and the
    eighth's umber - the widest the thirteen grounds left. It is placed by CIE76
    rather than by degrees: 19.41 from the oxblood and 19.66 from the umber, the
    third widest berth any ground here keeps from its own nearest neighbour. At
    L\* 26.9 it is the second lightest ground drawn, and the lightness is what
    buys the berth rather than a preference: eleven of the catalog's thirteen
    distinct grounds sit under L\* 24, and a colour put inside that band has
    nowhere to stand.
  - **The accent is a cobalt**, `#409EFE` at a hue of 274, in the 43 degree arc
    between the sixth's azure and the eighth's periwinkle - the widest arc of the
    thirteen accents that is not a pink. At 24.50 from the azure and 24.52 from
    the periwinkle it is the only accent in the catalog placed level between its
    two neighbours to within 0.02. The substitution on paper is the same cobalt
    darkened to 4.54:1, within 0.8 of a chroma point of it.
  - **The panel is drawn in two hue families of two**, which is the subject read
    into the palette: a sheet about two trees is coloured as two. Each family is
    36 degrees wide and the two sit 73 degrees apart - `identifier` and `string`
    at 147 and 183, `keyword` and `number` at 256 and 292, bracketing the accent's
    own hue by 18 degrees either side - so the two pairs a reader confuses,
    `identifier` against `keyword` and `string` against `number`, come out 109
    degrees apart each and the two that share a family are the two that never sit
    side by side in a listing.
  - **The grid trades inside the head and leaves the code field alone.** The
    masthead band gives two steps to the heading band, which reaches sixteen -
    the deepest in the catalog, and what a 161 px title with the recorded paper
    under its subtitle asks for - and the code band keeps the artwork's own
    forty-two, which only three composed sets before it can say. The rail is two
    steps wider at seven, the widest the catalog draws, because these three
    sheets are about a boundary. The bars flanking the title are 45 px over 24,
    the one direction at that pair of weights nothing here had drawn, and the
    upper bar leaves three quarters of a step of paper under the masthead, a
    figure no set here draws.
- **Three `html-css/html-apis/` cheatsheets, the seventh subject of that group**,
  spread as siblings inside it by the path rule that stops at three levels:
  `web-components-custom-elements`, `web-components-shadow-root` and
  `web-components-styling`. Each carries a `sheet.json` composed through the API,
  a `meta.json` and an `embed` payload at `demo/index.html`. The three are 22
  rows each, composing at 79.79 to 82.19 px of spacing and 0.855 to 0.881 of
  fill, with every title at 161 and no display run stepped down.
  - **Custom Elements** walks the class, the hyphenated name, `observedAttributes`
    and the four lifecycle callbacks, and its demo reports which of them the
    engine ran for each press rather than describing them.
  - **The Shadow Root** is `attachShadow`, the named and nameless slots, and the
    reading that matters most: a slotted node never leaves the light tree, so its
    `parentElement` is still the host and the root only borrowed it where it
    stood.
  - **Styling The Boundary** is a constructed `CSSStyleSheet` adopted by the
    root, `:host`, `:host-context`, `::slotted` and `::part`, and the one thing
    that crosses a shadow boundary on its own - an inherited property - which is
    why a custom property is how a page reaches in.

### Changed

- **The `create-misuse-check` feedback item is closed by the reading it asked
  for.** `user-feedback.mjs --scan` lists the notice mcp-todo's create route sent
  on 2026.12.24 under its own term, in `.user-feedback/TODO.md` under **Miscellaneous
  Feedback**, with intake having written it into `TODO.md` on 2026.12.25. The item
  named a reading as the whole of its work and carries no change to source,
  documentation, configuration or tests.
- **Two measured figures that a fourteenth palette moved**, in
  `api/cheatsheet/theme.mjs`, `CONTRIBUTING.md` and the two **History And Session
  Entries** and **The Navigation API** demo documents, which state the same range
  over the fill they mark a row with. A set's near-paper ink on its own middle
  tone now runs 1.86:1 to 2.84:1 rather than 1.89:1 to 2.84:1, the low
  end being this set's own `#FFEEE5` on its `#CBAD9C`, and the ground that reads
  on that fill instead reaches 4.97:1 at the closest rather than 4.99:1. Neither
  figure changes what `demoPalette` sends; both are the range the comment states
  it over.

## [1.0.0-alpha.1.36.2]

The two items the UI/UX override held, from the review the 2026.12.28 run queued
against the gutter the version before it moved the scroll cue into. A patch -
nothing a caller writes against changes meaning and nothing is added to or taken
from the API surface, and what moved is one `demo/index.html` and two claims in
the file that holds every demo to its frame. The suite runs 2,111 cases, the
same count as the version before it, with 2,110 passing and one skipped.

**A pass that stops early is not a pass that found nothing - said once already,
and true one step further on.** 1.36.1 taught the pressing pass to watch the
document as well as the panel, because a control that clears the panel and
appends to the document grew nothing the line count could see. What it still did
was break the first round a control moved neither box, and a control can leave
both standing still for several presses and then move one: `#markup` in
**Creating and Inserting** lengthens a row inside a capped list and reports that
row's whole text, so the document only hears about it when the report line wraps.
It grew neither box on presses 1 to 4 and took the document 6.34px past its
narrow frame on press 7, while the pass broke at press 2 and reported the demo
32px inside its box.

### Fixed

- **The pressing pass presses on past a round that grew neither box**, in
  `tools/test-demo-pages-browser.mjs`. A round that grows neither the panel's
  lines nor the document's own bottom is counted now rather than fatal, and only
  a run of `FILL_PATIENCE` of them gives up - six, read off the engine against the
  run of four `#markup` has to clear, with two rounds of margin for a wrap
  boundary that moves whenever a demo's words or a frame's width do. `pinned`
  still breaks at once, which is what bounds the cost: a panel whose content is
  past its own cap can never take the document higher, so the patience only
  spends presses on a control whose boxes are both standing still and whose panel
  is not yet full.
- **Creating and Inserting is back inside its narrow frame.** Read at 286 by 830
  with every control pressed eight times, the demo reached 836.34px in its 830px
  box from the seventh press of `#markup`, 6.34px over. The gutter 1.36.1 gave
  `ul#basket` cost it the 10px already recorded at that version - 146px drawn at
  its 8rem cap before, 128px of content under 8px of padding a side and a 1px
  border, against 156px after, the same content under a 14px gutter a side and no
  padding - and spending those 10px is the whole of the crossing. The 26px and
  810.3px the override item carries are a different reading, taken with the 1px
  border put back and the 8px of padding left off, so they measure the box against
  a state the repository never held. The cap on `ul#basket` goes from `8rem` to
  `6rem`: four rows where it held six, which `show` already costs a reader, and the
  room comes out of the list rather than the panel because the panel is where this
  demo's answers are read. It reaches 816px narrow and 496px wide now, 14px and
  174px inside the two boxes.
- **And its panel is capped, which is what the longer pass found.** Nothing
  bounded `pre#log` in that demo: `#markup`'s report line gains five words a
  press and wraps one line further every second press, so the panel grew for as
  long as a reader kept pressing and the demo reached 971px in its 832px box by
  the nineteenth press - a state no reading could get to while the pass broke at
  the second. It carries `max-height: 9rem` now, with the transparent gutter, the
  outline and the two bands every capped panel in the catalog draws, which makes
  it the ninth of the twenty-four.
- **The case that drives the backdrop claim wrong searches for its witness.**
  Whether a band inside the scrollport puts a reader's ink under the 4.5:1 floor
  is the palette's arithmetic rather than the demo's: the `javascript-elements`
  palette draws its edge at `#8FA3A9` and a report line on that band reads
  5.86:1. It is still a defect there, in the other half of the trade the gutter
  exists for - a band a reader's ink clears misses the 3:1 the band owes the
  ground - but it is not one this reading can name, so that pairing is no witness
  for the claim being able to fail at all. The case took whichever clean panel
  came first off the tally, so it depended on catalog order, and capping the
  panel above moved a non-witness to the front and failed a case with nothing
  wrong with it. Every clean panel is driven wrong in turn now, each has to show
  the band at all - a figure below the one it read with the band in its gutter -
  and the floor-miss is asserted of the first whose palette can produce one, with
  a failure naming every pairing tried where the catalog holds none.

## [1.0.0-alpha.1.36.1]

The three items the UI/UX override held, from the review the 2026.12.27 run
queued against the same bounded lists the version before it bounded. A patch -
nothing a caller writes against changes meaning and nothing is added to or taken
from the API surface, and what moved is nine `demo/index.html` pages, the recipe
the suite holds them to, and two comments that described a reading nothing takes.
The suite runs 2,111 cases, one more than the version before it, with 2,110
passing and one skipped.

**A cue drawn behind the content is a cue the content is read on, and no colour
answers it.** The scroll shadow the three lists took on at 1.36.0 is the standing
CSS one - two covers in the ground colour attached `local`, listed over two bands
pinned to the box - and it is conditional with nothing but a background, which is
what recommended it. Its band is therefore a background layer of the box the rows
are in, so a row's own text paints over `--edge`: a boundary colour, held to 3:1
on the ground rather than to the text floor. Measured on 2026.12.27 the lists drew
`#F6F7E7` on `#B2B49A` at **1.96:1** and the eight capped panels drew a report
line as low as **1.36:1**. Lowering the band's opacity does not resolve it and the
arithmetic says so: across all fourteen palettes the page can send, a band a
reader's ink clears 4.5:1 on misses the 3:1 floor against the ground it is drawn
over. The cue had to move somewhere content cannot reach, and there is one such
place in a scrolling box.

### Fixed

- **The cue is drawn in a gutter outside the scrollport**, in the three bounded
  lists and the eight capped panels that carry it. `overflow` clips content to the
  padding box, so a transparent border is the one part of a scrolling box no line
  of text is ever drawn over: each box now carries a `0.875rem` transparent border
  at its head and foot, with its 1px edge moved to an `outline` at
  `outline-offset: -1px` because a border has one width a side and that width is
  the gutter. The two bands are positioned from the border box, `0.875rem` into the
  `0.875rem` gutter, in the colour the outline draws. Read off the engine at three
  scroll positions and both frame boxes, the worst pairing in the lists is now the
  marked row on its own measured fill at 4.99:1, where the plain rows read 9.56:1
  and 15.03:1, and a panel's report line reads 6.61:1 against the 1.36:1 it drew
  before.
- **The condition is the document's, because no background layer can carry it
  there.** A layer attached `local` is clipped to the padding box whatever
  `background-clip` asks for - measured in the engine on 2026.12.28, with the
  identical layer pinned painting the gutter and `local` painting none of it - so
  the covers that used to uncover a band by scroll position cannot reach a band in
  the gutter. Each box writes `data-more` from its own `scrollTop` after every
  write and every scroll, and two rules give each band its height from it. The cue
  itself is unchanged in what it says: a band at an edge with something past it,
  and at neither edge that has none.
- **A press that writes into a bounded list brings that row into view**, in all
  four demos that have one. The cap keeps a demo inside its frame and cost the
  reader the row a press just wrote: no demo moved its list after writing to it,
  and the two history demos rebuild theirs from nothing, which returns `scrollTop`
  to 0. Measured on 2026.12.27 the appended row was 0px of its own height from the
  fifth press in **The Navigation API** and **History And Session Entries** at the
  narrow box and from the sixth in **Creating and Inserting**, and in both history
  demos the row that went off screen was the one carrying `aria-current="page"` -
  the current entry, which is the subject of both sheets. Each now moves the list's
  own `scrollTop` and nothing else: `scrollIntoView` answers the same question and
  is free to scroll an ancestor with it, and the one thing a framed demo may never
  move is the page framing it. `#list` in **Element Observers** was in the same
  state from its third press and is fixed with them.
- **Two comments that described a reading `demoPalette` does not take.** Its own
  header read the ink branch of `marked` as what the recorded theme takes, at
  "4.57:1 against the ground's 4.05:1" - those are a `demo/index.html`'s own
  `:root` values, `#020433` on `#6F6F8C`, and on `SHEET_THEME` the same function
  answers 1.89:1 for the ink against 10.61:1 for the ground and returns the ground
  for all fourteen themes it is run on. `catalogDemos` in
  `tools/test-demo-pages-browser.mjs` carried the mirror of it, that the `"none"`
  palette "is the site's own dark table and the value a demo's `:root` already
  holds, so sending it changes nothing a reader sees": it replaces every one of a
  demo's six values, the edge from `#6F6F8C` to `#B4BEC8` most of all, for the five
  demos in the catalog that name no composition. Both now say what is measured.

### Added

- **Every line a bounded box draws is scored against the backdrop painted behind
  it** - a claim in `tools/test-demo-pages-browser.mjs`, and the half the
  text-on-fill claim added at 1.36.0 cannot do. That one walks `background-color`
  up the ancestors, which for one of these boxes finds its final `var(--ground)`
  layer and never the gradient above it, so it passed over the band entirely. The
  reading is taken off the engine: the box's text is made transparent by a
  stylesheet the reading adds and removes, the scrollport is screenshotted, each
  device-pixel row of it is averaged, and every line box is scored against the
  colour behind its own glyphs - the middle 55% of it, because a line at either end
  of a scroll is routinely cut by the scrollport and half-leading carries no ink.
  Read at three scroll positions, at both frame boxes, under the palette the page
  sends.
- **A press that writes into a bounded list shows the row it wrote** - the claim
  the defect above is measured against, held per press at both boxes for every
  bounded list in the catalog. The row is the one the list marks where it marks
  one and the one the press appended otherwise, and the press is one this is asked
  of only where the list grew: `#markup` in **Creating and Inserting** edits the
  first row and the demo brings that row back, which puts the last row out of view
  and is the right answer.
- **A case that drives the backdrop claim wrong**, because a run in which every
  band sits in its gutter meets the claim with nothing to find. The band is put
  back inside the scrollport and the reading has to name it - 7.13:1 with the band
  in its gutter against 1.65:1 with it inside - and the same case asserts that the
  declared-fill reading still passes the same document, which is why the two exist
  apart.

### Changed

- **The cue's recipe is the behaviour rather than the mechanism**, in
  `tools/test-demo-pages-browser.mjs`. It read the layers, their attachments,
  their colours and their order, which described one way of making a cue
  conditional and is the way that drew the band on the content. What is held now
  is a band pinned to the box, positioned from its border box, no taller than the
  transparent gutter that keeps content out of it, drawn in the colour the box's
  own edge is drawn in - an outline now - taller than that edge, clearing 3:1 on
  the ground, and drawn at exactly the edges the box's own scroll position owes
  one. Each half is still driven wrong against a real engine: eight defects now
  rather than four, two of them about where the box stands rather than what it
  draws.
- **The cue is read on every box that draws it**, rather than on `#log` alone, and
  once a box has content past an edge rather than at rest. A box at rest owes no
  band at all now that the condition is the document's, so a reading taken before a
  press is a reading of nothing - and the three bounded lists were never read for
  it at all.

## [1.0.0-alpha.1.36.0]

The three items `## Current` held, from the UI/UX override the 2026.12.26 review
queued against the same demo the version before it fixed. A minor - nothing a
caller writes against changes meaning, and one function and one constant are added
to the API surface. The suite runs 2,110 cases, two more than the version before
it and both of them guards on the new claim, with 2,109 passing and one skipped.

**A pass that stops early is not a pass that found nothing, and that is the whole
of this entry.** Two of the three items are one defect read from its two ends. The
list in **History And Session Entries** grew a row per press and nothing bounded
it, so the document went 36px past its frame on the fifth press - and the claim
written to catch exactly that had been green over it every day since it was
written, because it stopped pressing the moment the log panel stopped gaining
lines and every control in that demo opens by emptying the panel. One press is
what the pass could reach; twenty is what a reader gets to. Widening it to watch
the document as well failed three demos at once on its first run, two of which
nothing had ever looked at in that state.

### Fixed

- **A list a control grows is bounded, in three demos.** `ol#entries` in
  `html-css/html-apis/history-session` and in
  `html-css/html-apis/history-navigation-api`, and `ul#basket` in
  `javascript/elements/creating-and-inserting`, each gained a row per press with no
  height of their own: 866px narrow against the 830px the page gives a demo there,
  1108px wide against 670px, and 1731px wide against the same 670px. Each now
  carries the `max-height` and `overflow: auto` its own log panel carries, with the
  standing scroll shadow in four background layers, because a list that scrolls
  owes a reader the same cue a panel that scrolls does. **History And Session
  Entries** reaches 767px narrow for it and **Creating and Inserting** 788px, where
  it read 817px with its basket unbounded.
- **The row a demo marks is read in a colour measured for the fill under it.**
  `li[aria-current="page"]` in the two history demos fills with `--edge` and set
  its text in `--ink`, and the page maps those onto a set composition's middle tone
  and its near-paper ink - a pairing measured at 1.92:1 for `html-css-browser-apis`
  against the 4.5:1 text floor this repository holds, at every width the page
  frames a demo at. The edge is a boundary colour, held to the 3:1 floor rather
  than the text floor, so which row is current still read and the row's own text
  did not. A sixth role, `--marked`, now carries what sits on that fill, and the
  ground reads on it at 4.99:1 at the closest across the thirteen compositions.
  Opened in its own tab a demo is unaffected: there the ink reaches 4.57:1 and is
  what the same measurement picks.

### Added

- **`demoPalette` and `DEMO_PALETTE_ROLES`**, exported from
  `api/cheatsheet/theme.mjs` through `api/cheatsheet/index.mjs`. The six roles the
  page sends a framed demo, derived from the theme its cheatsheet names, with the
  two that are measured rather than mapped measured in one place: `report`, what a
  report line is set in, and `marked`, what text on the `edge` fill is read in.
  `paletteFor` in `index.html` was where this lived and is now a call to it - moved
  rather than copied, so the suite that holds a framed demo to the text floor sends
  the palette the page sends instead of a second reading of the same rule.
- **Every ink-on-fill pairing a framed demo draws reaches the text floor** - a
  claim in `tools/test-demo-pages-browser.mjs`, read off the engine on the framed
  walk after the presses that put a row, a line or a dialog in the document. For
  each run of type it walks up to the first box behind it that paints, the
  element's own included, so a span in a log panel is measured on the panel and a
  marked row on its own fill. The frame harness now sends the palette the way the
  page sends it, keyed by the set composition the sheet holding that demo is drawn
  in, which is what makes the claim a reading of the colours a reader meets rather
  than of a demo's own defaults.
- **Two guards on that claim**, because it asserts that a list came back empty and
  a reader that found nothing to measure returns the same thing. One requires that
  every demo resolved the edge the harness sent, that none was read as drawing no
  type at all, and that some demo in the catalog draws text on a fill of its own;
  one drives the defect back in - the near-paper ink put onto the middle tone - and
  requires the judge to name it.

### Changed

- **The filling pass continues while the document grows as well as while the panel
  does**, in `tools/test-demo-pages-browser.mjs`. `now.content > held.content`
  beside the line count, with the twenty-press limit and the pinned-panel break
  unmoved. `content` is the document's own bottom and the reader was already taking
  it; nothing in the loop looked at it, so a control that writes to the document
  rather than to the panel was pressed once and passed over.

## [1.0.0-alpha.1.35.1]

The one item `## Current` held, from the UI/UX override the 2026.12.25 review
queued against the thirteenth composition's four sheets: a modelled entry row was
cut by the list holding it at the narrow frame, and nothing drew a cue to say so.
A patch - no output format moves, no figure of any composition moves, and nothing
a caller writes against changes. What moves is one demo's stylesheet and one claim
the suite was not making. The suite runs 2,108 cases, the same count as the
version before it - the new claim is a reading inside a case that already pressed
every control at both boxes - with 2,107 passing and one skipped.

**Two readings of "it fits" were both clean while a reader was losing text.** The
walk over the demos has held the document against the frame's height since
2026.12.01 and the page against a 320px window since 2026.10.26, and both are
about the page as a whole. An ancestor carrying `overflow: hidden` absorbs an
overrun before it ever reaches the document, so neither figure moves when an
element inside the page is cut - which makes the clean reading the defect's own
cover. `#entries` in **History And Session Entries** is the case: the list clips
to keep its rounded corners, so the one 32 character token the demo exists to
show was taken away at the edge of a box that measured as fitting.

### Fixed

- **A modelled entry row wraps inside the list instead of being cut by it**, in
  `html-css/html-apis/history-session`. The rows are set in a monospace font and
  carried no wrapping rule, so `{"view":"orders","sort":"price"}` - the state
  object `replaceState` exists to change, and a token no engine may break - ran
  20px past a 236px list in the frame the page gives the demo and 18px past a
  238px one in the harness's. A reader saw `{"view":"orders","sort":"pric` with
  the tail gone, no scrollbar and no cue: the demo's scroll shadow is on its log
  panel and this clip was horizontal and on the list. `overflow-wrap: anywhere`,
  which the same file's log panel already carried, brings every row inside its
  box. The demo is 21px taller at the narrow frame for it, 775px against the
  830px it is given.

### Added

- **Nothing inside a demo is cut off sideways** - the twelfth claim in
  `tools/test-demo-pages-browser.mjs`, written against every demo in the catalog
  rather than against the one that failed it. No element may hold content wider
  than the box drawn for it while that element, or the one holding it, clips the
  overflow away, read at both of the frame's boxes after the presses that put the
  content there - which is where the reading has to be taken, since a list drawn
  from an array the controls grow is empty on a freshly loaded frame. It costs no
  page load: the narration walk already visits both boxes and already loads the
  three frames a demo's three states need. The failure names the element, its
  box, the overrun, which of the two clips it, and the text that was being read,
  because the answer is almost always a wrapping rule on the child.
- **An element that scrolls, and a control the engine scrolls, are both left
  out.** `overflow-x` resolving to `auto` or `scroll` gives a reader a scrollbar
  and the eleventh claim's cue, so only `hidden` and `clip` are read; and a text
  input computes `hidden`, holds as long a value as it is given and is scrolled
  by the caret on every form on the web. `#address` in **URL and Query Strings**
  opens with a 432px address in a 238px box at the narrow frame and is the
  catalog's only other answer to this claim, found on the run that added it - so
  the exclusion is drawn from what twenty-four demos actually do rather than from
  what one of them needed.

### Changed

- **`CONTRIBUTING.md` records the sideways reading beside the height one**, under
  **Fit the frame**: why a page that fits can still cut a row, which element and
  which token were cut, what the walk now reads, and which control is left out of
  it. `docs/viewing-the-examples.html` gains the reader's half in one sentence -
  anything a demo writes that is wider than its box wraps inside the box - and the
  Cheatsheets API parse file was rebuilt from it, its **Viewing the examples**
  section the only one that moved.

## [1.0.0-alpha.1.35.0]

The fifth and sixth subjects of **HTML APIs**, drawn as one set of four sheets in
the thirteenth set composition, and the one carried-over figure `## Current` held
from the day the twelfth composition was written. A minor: the catalog gains four
cheatsheets and a `composition` id a caller may name, and nothing a caller already
writes against changes.

**A set is the batch a run makes, not the heading the work was queued under.**
**Geolocation and Permissions** and **History and Navigation** were queued as two
items from one proposal on 2026.12.22 and drawn in one run, so they are one set
and carry one composition between them. That is the reading five of the twelve
sets before them already hold - the third, the fourth, the fifth, the ninth and
the tenth each span more than one subject - and it is worth stating because the
standing rule reads *every new set is drawn in a design of its own* and a run that
read *set* as *subject* would have owed the catalog two compositions for one
morning's work.

### Added

- **Four cheatsheets under `html-css/html-apis/`**, spread as siblings inside the
  group by the path rule that stopped the Google Maps subject opening a folder of
  its own: `geolocation-position` and `geolocation-permissions`, then
  `history-session` and `history-navigation-api`. All four are `kind: embed`, all
  four write JavaScript, and each carries a `demo/index.html` the page frames
  under the sheet.
- **Neither geolocation demo asks for anything a headless run cannot refuse.**
  Every button reports the call it would make before it makes it, the position
  demo runs the real `getCurrentPosition` and `watchPosition` behind a 5 s timeout
  and reads all three error codes back, and the permissions demo only ever
  queries: a query never prompts, which is the whole reason a page would call one.
  The secure-context check is a button of its own, because that gate is the one a
  developer meets before the permission and the object is present either way.
- **Neither history demo touches the history of the document holding it.** Both
  model a session's entries in an array and redraw it, so a press reports the call
  it stands for and moves the model: a real `pushState` or `navigation.navigate()`
  would move the history of the page framing the demo. The one live reading in
  each is the support check, which prints this frame's own `history.length` and
  `navigation.entries().length` beside a line saying nothing above it moved them.
  A push past the current entry drops what is in front of it, which both demos
  draw, because it is the part of the API nobody expects until they meet it.
- **The thirteenth set composition, `html-css-browser-apis`: orchid on olive,
  every display run above the artwork's own cap for it.** The masthead is set at
  224 against the artwork's 220, the follow line at 161 against 154 and the title
  at 154 against 141, which is the treatment, and it is a comparison rather than
  an ordering because the twelfth composition closed the ordering question: all
  six orderings of the three display runs had been drawn and all three pairings of
  two levelled. The ordering that leaves is the artwork's own, which is the point
  rather than a repetition - a head in the artwork's order and nowhere near its
  size says *louder, and otherwise the same*.
- **The ground is the catalog's first olive and its lightest ground**, at a hue of
  112, L\* 27.1 and a chroma of 30.7. The hue is the middle of the 72 degree arc
  between the eighth's umber and the seventh's pine, the widest the twelve grounds
  left. The lightness is what makes a third green-gold ground possible at all: at
  22.98 by CIE76 from the umber it stands further from its nearest neighbour than
  any ground here, where a darker olive at L\* 17.8 reads 12.10 from the same
  umber and would have been the second closest pair on record. The accent is an
  orchid at 329, in the 74 degree arc between the eighth's periwinkle and the
  ninth's rose, placed by CIE76 at 23.88 and 29.62 from the two.
- **A case holding every run of every composition to `inkTop + cap === baseline`**,
  in `tools/test-set-compositions.mjs`, among the rules rather than among the
  figures: no table states an ink top and none should, because a figure a sum
  settles is checked against the sum.

### Fixed

- **The ninth composition's follow line records the ink top its own cap gives it**,
  3353 rather than the artwork's 3325. `language.mjs` documents `baseline` as
  `inkTop + cap`, and a run set at 126 under a baseline drawn for 154 starts its
  ink 28 px lower than the artwork's did. **Only the ninth was actually out**: the
  eleventh, which the item named beside it, sets its follow line at 154 and not the
  140 the item read, so its carried-over figure was already the one its cap gives.
  The eighth and the tenth carried the same literal and were right for the same
  reason. All four are written as `baseline - cap` now, which is the form the third
  and the twelfth use, and the case above is what stops a fifth being written.
- **Nothing a reader meets changes.** The follow line is drawn only where the brand
  footer strip is not, per **A `followLine` cap is the drawn route's figure, not
  the sheet's** in `DESIGN_LANGUAGE.md`, and the page and the command line both
  fetch the strip. That is why a figure 28 px out survived from the day the ninth
  set was drawn, and it is the reason the case is worth more than the four edits.

### Changed

- **The record carries the thirteenth composition in full**, under **Set
  compositions** in `DESIGN_LANGUAGE.md`: the palette and every measured ratio, the
  type scale against the artwork's own caps, the grid, the matched bars, the
  display stack, the lockup and the panel's freedom. Three of the document's
  catalog-wide tables take a row for it - the listing, the chroma reading and the
  paper over the upper bar - and the statement about the follow line's cap lists
  thirteen now.
- **The masthead band takes its step from the code field**, which no composed set
  had done: twelve steps, level with the fifth's and the deepest the catalog
  draws, because the wordmark is the largest thing on the sheet. The fifth is the
  one set before this that deepened its masthead at all, and it took the step off
  its own heading band; here the heading band takes a step too, for the stack, and
  the code field pays for both at forty steps, the shortest field the catalog
  draws.
  The panel's own freedom is widened to match - a step and a half of top padding,
  the widest window any composed set leaves - because the shortest field has to
  reach down for a twenty-four row listing and up for an eighteen row one.
- **One inset moves, and it is the only figure here that follows from another.**
  The follow line's inset beside the mark square comes in from the artwork's six
  steps to two, which is the narrowest the catalog draws. 168 was the first draft
  of that cap and the run stepped itself down to 150 to fit the measure the
  artwork's inset left; two steps leave 2928 px and the line is drawn at the 161 the
  scale names.

## [1.0.0-alpha.1.34.2]

The one found issue `## Current` held, from the UI/UX override the 2026.12.23
review queued against the cue the version before this one drew: the claim that
held the four capped panels to drawing it could not fail. A patch, and a
narrower one than its parent - no demo page changes, no output format moves, no
figure of any composition moves, and nothing a caller writes against changes.
What moves is one test file and the one document that describes what it reads.

**A detector is worth the failures it can produce.** `1.0.0-alpha.1.34.1` added
the eleventh claim and read it off the computed `background-attachment` alone,
where `local` beside any one other value satisfied it. That is the pair the cue
is built from and not the cue: three ways of losing the drawn band leave the
value reading `local, local, scroll, scroll, scroll` exactly as it does now, and
each of the three is an ordinary edit to a demo's stylesheet away. A band
written in `var(--ground)` instead of `var(--edge)` paints nothing a reader can
see. A band whose size falls to the border's own `1px` reads as the border it
sits against. And listing the covers after the bands rather than before them pins
a band at both edges at every scroll position - the state the demos' own comment
warns of, because the first layer paints on top. All three would have passed, on
all four panels, at both widths, in silence.

### Fixed

- **The cue is read as the whole recipe**, in `tools/test-demo-pages-browser.mjs`,
  and each half is a claim of its own: a cover resolves to the panel's
  `background-color`, a band to its `border-top-color`, the bands are listed
  after the covers in `background-image`, each band is drawn taller than
  `border-top-width`, and the band clears `CONTRAST.boundary` - the 3:1 floor
  `tools/test-contrast.mjs` holds the page's own non-text marks to, imported from
  `api/cheatsheet/language.mjs` rather than restated. Measured on the four panels:
  four painted layers in `local, local, scroll, scroll, scroll`, the bands at 14px
  against a 1px border, in `rgb(111, 111, 140)` on `rgb(2, 4, 51)` at 4.06:1 - the
  demos' own dark theme, because the harness frames a demo and sends no palette.
  The review's hand reading inside `index.html` took the same four panels at 5.3:1
  on the twelfth composition's oxblood and 9.8:1 on `element-observers`, which is
  the point of reading the pair rather than the colours: both clear the floor and
  neither figure is written down anywhere.
- **Still read off the computed style rather than off a screenshot**, and for the
  reason the first version gave: none of the five claims names a colour. Each is
  one value the engine resolved against another, so the palette a set composition
  sends a demo over the channel is measured and never written down, and a palette
  change cannot fail the suite. The reading walks the layers by splitting on the
  commas that separate them and not on a gradient's own, pairs each image with its
  attachment and size cyclically as CSS does, and drops the shorthand's trailing
  colour, which is a fifth layer that paints nothing.
- **The failure names what was read**, per layer, rather than quoting one
  property: which layer is drawn in which colour against which the panel declares,
  which band is how many pixels high against the border, which layer is listed
  before its own cover, and the ratio against the floor. The diagnostic reports
  the layer count, the band's colour and the ground beside the overflow.

### Added

- **Two cases that keep the claim honest**, at the foot of the same file. The
  first is the guard the gesture pass already had and this claim did not: some
  demo in the catalog draws the recipe, so a catalog whose demos all fit the
  panel cannot meet the claim with nothing - it reports 8 of 40 readings drawing
  it, with 5 reaching the condition that asks for it. The second drives the three
  defects above into a real engine, along with the pinned covers the first reading
  did catch, and requires the recipe to name whichever half was broken - after
  restating the stylesheet's own recipe inline and requiring that to read clean.
  The defects are written in the panel's own `var(--ground)` and `var(--edge)` for
  the same reason the claims are. The suite runs 2,047 cases against 2,045, 2,046
  passing with one skipped.

### Changed

- **`CONTRIBUTING.md` records the recipe beside the cap**, under **Fit the
  frame**: what the first reading asked for, the three stylesheets that
  satisfied it with no band to see, the five claims that replaced it, and the
  two cases that keep them failable. The paragraph above it now names the band's
  14px against the 1px border and the order the layers are listed in, which were
  the two figures the cue was described without.

## [1.0.0-alpha.1.34.1]

The one item `## Current` held, from the UI/UX override the 2026.12.22 review
queued against the three Google Maps demos: a capped log panel took the end of
what a press wrote behind a scroll and drew nothing to say so. A patch - no
output format moves, no figure of any composition moves, and nothing a caller
writes against changes. What moves is four demo pages, one of their listings,
and one claim the suite was not making. The suite runs 2,045 cases, the same
count as the version before it - the new claim is a reading inside a case that
already pressed every control - with 2,044 passing and one skipped.

**The cue was the engine's, and the engine is not the same one everywhere.** A
log panel is capped so that a control which appends cannot push a demo past the
frame the page gives it - the bound **Element Observers** was given on 2026.12.03
and the three maps demos were written with. The cost of the cap is that a press
writing past it leaves the rest behind a scroll, and on a press the rest is the
last line, which is the line that answers the control. Nothing was lost -
`overflow: auto` scrolls and a wheel reaches every hidden pixel - but whether a
reader is told rests entirely on the scrollbar, and headed desktop Chromium
draws a 15px classic one where headless Chromium and every phone engine draw an
overlay, measured at a 0px gutter on all four panels. At 286px the only signal
left is whatever sliver of the next line shows, and where that line opens with
indentation none does. `scrollbar-gutter: stable` is not the answer either: it
reserves blank space rather than drawing anything, and the specification gives
it no effect on an overlay scrollbar at all.

### Fixed

- **A capped log panel now says what is behind its scroll**, in
  `google-maps-embed`, `google-maps-geocoding`, `google-maps-markers` and
  `element-observers` - the four demos of twenty that cap. Four background
  layers do it: two covers in the ground colour attached `local`, so they scroll
  with the content, over two bands pinned to the box, so a band is drawn at
  exactly the edge that still has something past it and at neither edge that
  does not. It is the page's own drawing rather than the engine's, which is what
  makes it the same on a phone as on a desktop, and it follows a palette the
  page sends over the demo channel because the layers are written in
  `var(--ground)` and `var(--edge)`.
- **Show the iframe lists the tag the way a reader pastes it**, five lines
  instead of one attribute to a line. Ten lines went into a box drawn to hold
  six and a half, so `referrerpolicy`, `title`, `src` and the closing tag sat
  below the fold at every width - `src` being the attribute that sheet is about
  and the control being named for showing the tag. Measured at the wide box:
  248px of listing in a 168px panel before, 136px after. **This is the case the
  cue alone could not answer**: nothing wrapped at that width, so the listing was
  simply longer than the box, and the embed had 39px of document slack against
  the 80px a raised cap would have needed.

### Added

- **A press shows what it wrote, or the panel says it does not** - the eleventh
  claim in `tools/test-demo-pages-browser.mjs`, written against every demo in the
  catalog rather than against these four. Both of its passes already read the
  panel and neither had ever asked whether the panel was showing what it had
  just read: after the pressing walk and the filling pass, the press that left
  the most of its own answer behind the scroll at each box is held to the panel
  advertising it, read off the computed `background-attachment` rather than off a
  screenshot. The failure names the press, the two heights, the overflow and the
  gutter the engine left. It fails on each of the three maps demos with the cue
  removed and passes with it.

### Changed

- **`CONTRIBUTING.md` records the cap's cost beside the cap**, under **Fit the
  frame**: which four demos cap, why the engine's scrollbar is not the cue, and
  the reading taken on 2026.12.23 - nothing behind the scroll at the wide box on
  any demo, and four presses across the three maps demos still behind it at
  286px, each cued. `docs/viewing-the-examples.html` gains the reader's half of
  it in one sentence, and the Cheatsheets API parse file was rebuilt from it.

## [1.0.0-alpha.1.34.0]

The two items `## Current` held, both of them from **New Cheatsheets** ->
**HTML/CSS**. The **Google Maps APIs** subject lands as three cheatsheets with
the twelfth set composition drawn for them, and the proposal queued beside it
accepts four more subjects for the **HTML APIs** group. A minor on two counts
that move: `api/cheatsheet/compositions.mjs` records a composition a document may
name that nothing could name before, and the rail alternation is read off a
sheet's composition rather than off its category. No output format changed and no
figure of any composition already drawn moves. The suite runs 2,045 cases
against 1,994, 2,044 passing with one skipped.

**The subject could not become a group, and that is the thing this entry would
be read for.** A subject whose sheet count is above 1 becomes a group and its
areas of focus become the cheatsheets under it, which is what **General HTML
Overview** did. **Google Maps APIs** was queued at
`html-css/html-apis/google-maps-apis/`, which is already three levels deep, and
the path rule stops there - so the folder that would have held the three could
not exist. Its areas of focus are siblings inside the group instead, each named
with the subject as a prefix, and what carries the batch is the set composition
the three share rather than a folder. `TODO.md` records the rule under **Where a
subject's areas of focus go inside a group**, with the three names it produced.

### Added

- **The twelfth set composition, `html-css-maps`**: jade on oxblood, with the
  wordmark set at the lead-in's own 112 px cap. That is the one move the three
  display runs had left - all six orderings of them and all three pairings of two
  were drawn by the eleventh - and it takes a display run out of the display
  scale altogether rather than ordering it against the others. The ground is the
  catalog's first warm red, in the 108 degrees between the eleventh's plum and
  the eighth's umber, and it stands 19.54 by CIE76 from its nearest neighbour -
  second of the grounds for that figure behind the 19.57 it has just handed the
  umber, whose own nearest was the pine at 21.0. One step of the grid
  moves, out of the masthead and into the heading band, which leaves the code
  field exactly where the artwork has it - 42 steps beginning at 1200 px, which
  only the fifth composition can also say. Recorded in full under **Set
  compositions** in `DESIGN_LANGUAGE.md`: the palette with every ratio, the type
  scale, the grid, the display stack, the masthead lockup and the panel's
  freedom.
- **Three Google Maps APIs cheatsheets**, at
  `html-css/html-apis/google-maps-embed`, `google-maps-markers` and
  `google-maps-geocoding`, each `kind: embed` and each drawn in the new
  composition. **No key ships with any of them**: the embed sheet builds the
  Embed API's own address with `KEY` where a reader's goes, the markers sheet
  loads the library the page's bootstrap script holds the key for, and the
  geocoding sheet's demo answers from a gazetteer of four made up addresses
  inside the page. Nothing in the three reaches the network, which is also what
  lets the demos answer the same way in a headless run as in a reader's browser.
- **Four more subjects for the HTML APIs group**, queued into `TODO.md` by the
  proposal item: **Geolocation and Permissions**, **Web Components**, **History
  and Navigation** and **Workers and Channels**, each with its sheet count, the
  sibling naming the path rule forces, and the one thing about its demo that a
  headless run constrains.

### Changed

- **The rail alternation is read off a sheet's composition, not off its
  category.** `tools/test-set-compositions.mjs` exempted every `html-css` sheet
  from the alternation, which was right while the category held one set and the
  set was drawn before the rail could move. A second `html-css` set made it
  wrong twice over: the new sheets would have been exempt from the pattern, and
  the set's id stood in the list of sets read for their turns with no sheets
  under it. The exemption is now the twenty-eight sheets that name no
  composition at all, which is what the recorded set actually is.
- **The record of the twelfth composition states the pair the subtitle's paper
  depends on**, which the fourth and the eleventh were brought to on 2026.12.21
  and a composition drawn afterwards starts in: a subtitle stepped a sixteenth of
  the anchor above the lead-in takes the artwork's wider clear-paper share, and
  one at the lead-in's own cap takes the narrow one. The cap is not what a reader
  resolves - 6.25% of a cap is 1.75 px in the page's own 900 px box - and it is
  what says the composition has undertaken to tell the sheet's own subtitle from
  the line every sheet carries.
- **`CONTRIBUTING.md` and the documentation site carry the new set**: its 19 to
  26 row window beside the other nine, its treatment in the list of what leads
  each scale, and the rail exemption named as the recorded set rather than as the
  category. The site's Cheatsheets API parse file was rebuilt from `docs/` and
  its **Adding to the catalog** section updated with it.

### Fixed

- **The eleventh composition's record called its closest ink pair the widest in
  the catalog, and it never was.** `comment` against `number` at 27.0 by CIE76 is
  the figure, and it was right; the ranking beside it was not, because the eighth
  set's own closest pair is 32.5, the sixth's 30.8 and the third's 30.3. Three
  panels already stood further apart on the day it was written. The correction
  states those figures rather than putting a second superlative in its place,
  which is what **state a figure rather than a ranking** in `CONTRIBUTING.md`
  already asks of a record.
- **A new set's example cap is now on record as something a glyph's drift is a
  property of.** At 22 rows the markers sheet composed its example at a 51 px cap
  and `tools/test-sheet-accent-ink-browser.mjs` found two glyphs of
  `const pin = new AdvancedMarkerElement({` drawn 1.002 px right of where an
  unsplit line puts them. Three rewritings of the line each stayed within a
  hundredth of the 1 px floor, one of them moving the drift onto a different line
  of the same sheet, so the sheet is written at 25 rows and a 45 px cap instead,
  where the worst glyph sits 0.964 px out. **A line's run count is bounded and so
  is its cap** - the pair is recorded beside the run count figure it joins.
- **The markers demo stopped rotating its four places at the fifth press.** The
  next place was taken as `PLACES[placed.length % PLACES.length]`, and the list
  stops growing at four, so from the fifth press the index was always 0: the
  eighth press left four pins that were all Acme Corp, stacked on one point and
  reading as a single marker, with the reported `position:` line repeating the
  same pair of coordinates. The index is the press count now, reset when the
  markers come off the map, so the four distinct places stay on the stand-in and
  the comment's *twenty presses leave four markers* is true of what they show as
  well as of how many there are.
- **The geocoding demo read a bare comma as the coordinates 0, 0.** `readWhere`
  mapped each part through `Number` before testing it, and `Number("")` is 0
  rather than `NaN`, so `,` and `39.7901,` passed the two-number check and were
  answered from the gazetteer instead of refused. The empty part is tested
  first now; an explicit `0, 0` still reads as coordinates.
- **Four figures in the new composition's own record did not survive being
  checked against it.** Its title cap at 168 was called the second largest in the
  catalog where `javascript-general` is 196 and `javascript-dom` 182, so it is
  third; its heading band's arithmetic was written as 692.63 px and a 27.37 px
  descender clearance where the band reaches 693.75 px and clears by 26.25, the
  figure the same record states correctly twice elsewhere; the grounds were said
  to leave one arc wider than fifty degrees where the 72 between the umber and
  the pine is a second; and the oxblood's 19.54 from its nearest neighbour was
  called the widest any ground stands from its own, which it is not, because
  arriving between the plum and the umber moves the umber's own nearest from the
  pine at 21.0 to this ground at 19.57 - so the two of them hold the widest pair
  of such distances rather than this one holding the widest. **The correction is
  the same one this entry makes above for the eleventh set** - a composition's
  record stating a figure in place of a ranking it cannot support - and it was
  made in the same week that record's own defect was found.

## [1.0.0-alpha.1.33.0]

The one item a UI/UX review left under `## Current`, and it is the reading the
entry below this one left open. The subtitle step of 2026.12.20 is drawn on all
eight sheets of the two compositions that took it and a reader does not resolve
it, so the distinction moves from the cap to the paper: the gap under those two
subtitles now leaves the clear paper the recorded composition leaves under its
own, and each band takes a step to hold it. A minor on what moves under a
caller: two compositions' step tables change and every sheet of either set is
drawn to a different stack. No output format changed, the theme's four-role scale
is untouched, and no figure of either composition's code panel moves. The suite
runs 1,994 cases against 1,985, 1,993 passing with one skipped.

**The figure was in the record before it was in the code, and that is the whole
shape of this.** The recorded composition leaves two different clearances below
a display run - 0.2699 of the title's cap under the title, 0.5704 of the
subtitle's under the subtitle - and a generated stack took the narrower of them
at every gap, because one rule was wanted where the artwork held two figures.
That reading is still right for the gap under a title. It was never right for
the gap under a subtitle that has to be told from the standing lead-in: both are
the same size of paper then, so the three runs are one block however the caps are
set, and 6.25% of a cap is 1.75 px in the page's own 900 px box and 0.25 px on a
profile thumbnail. The wider figure is what a reader groups by, and the entry
above this one recorded the cost of restoring it before anything could pay it.

### Changed

- **The fourth and the eleventh set compositions leave 0.5704 of the subtitle's
  cap of clear paper under it**, where every gap in every composition here left
  0.2699 before. On `javascript-elements` that is 67.88 px against 32.12 and on
  `javascript-master` the same, so the sheet's own title and subtitle sit nearer
  each other than the standing lead-in sits to them - at 1.80 to 1 of paper and
  1.63 to 1 respectively, where both were 1 to 1 by construction. The cap step of
  the entry above is kept alongside it: a sheet's own line a touch larger than
  the catalog's is the right order, and taking it out would hand each band back a
  step it now wants.
- **`GAP_BELOW` takes the clearance as an argument**, so a composition that has
  measured a reason to leave more paper under one run says which figure that gap
  takes without any composition that has not changing. Both figures are still
  read off the recorded composition's own runs; neither is written down beside
  them. The nine other compositions are unmoved at every gap.
- **The fourth composition's heading band is the artwork's own fourteen steps and
  its masthead a step under the artwork's eleven.** The band was thirteen and had
  lent the code field a step when a receding masthead paid for itself; it is
  fourteen again, which is the 35.76 px the wider gap costs at a 119 px cap, and
  the step comes out of the masthead rather than back out of the field. The field
  is what this set was given a step for and the masthead is the band whose run came
  down furthest - a wordmark at 168 against the artwork's 220, holding 52 px of cap
  it no longer draws - which is the test the eleventh composition's record already
  applies to the same question. At ten steps the brand lockup clears the band's
  foot by 105 px and the wordmark's own descender by 75.83, where eleven left 153
  and 123.83. The stack clears the heading band's foot by 34.34 px against 22.10
  before, and every figure of the code panel - the 43 steps, the 2.5 to 3 steps of
  top padding, the 74.34 to 76.01 px of spacing and the 0.851 to 0.870 of fill the
  seven sheets compose at - is where 2026.11.24 left it.
- **The eleventh composition's heading band is fifteen steps**, the only region
  anywhere in the catalog deeper than the artwork's own. One of the two steps its
  masthead gave up now goes to the band rather than both to the code field, which
  is 43 steps where it was a 44 no set had drawn. Its one sheet composes at 86.0%
  of the panel filled against 86.1, and the stack clears the foot by 36.29 px
  against 24.06.

### Added

- **A browser case holding the clear paper under each display run as a share of
  that run's own cap**, in `tools/test-set-composition-browser.mjs`. The
  collision case beside it is satisfied the moment two runs do not touch, which
  is what let a pair 30 px apart read as one sentence through two passes. This
  one reads the drawn baselines back out of the page, divides each gap by the cap
  above it, and holds the result to one of the artwork's own two clearances -
  the narrow figure everywhere, and the wide one under the subtitle of a
  composition that steps its subtitle above the lead-in and has therefore
  undertaken to tell the two apart. Which of the two a set takes is read off its
  own caps and both figures off the recorded composition, so a later set is
  covered by existing; a composition that keeps the artwork's baselines rather
  than building a stack is held to those baselines instead.

### Fixed

- **Four records cited a clearance the fourth composition had stopped
  leaving.** The fifth, the sixth and the seventh compositions' entries each
  compare their own band clearance against `javascript-elements`' 33.12 px and
  the tenth's says the figure is the one that composition leaves; it has been
  22.10 since the subtitle step of 2026.12.20 and is 34.34 now. All four read
  34.34, and the tenth's says which day its own 33.12 stopped being shared.

## [1.0.0-alpha.1.32.0]

The two items a UI/UX review left under `## Current`, both of them about what a
reader can tell apart. A chart and the control that moves it now share a phone
screen, and the sheet's own subtitle is set above the line every sheet in the
catalog carries. A minor on one count that moves: a layout's text slot takes an
optional `cap`, which is how a composition sets a run at a size its role does not
name. The two compositions that use it are the fourth and the eleventh; the nine
others are unmoved, as is every figure of the theme's four-role scale. The suite
runs 1,985 cases against 1,984, 1,984 passing with one skipped.

**One reading ends here, and it is about where a run's cap comes from.** A
composition has always carried a cap on each of its runs - a baseline is an ink
top plus a cap - and the type was set from the theme's scale instead, which holds
the four sizes **The faces** measured off the artwork. For three of the four runs
those are the same number. For the subtitle they were the same number only because
no composition had ever moved it: the subtitle borrowed the lead-in's role, since
the artwork sets the two at one cap, so `runs.subtitle.cap` sat beside the drawn
figure able to disagree with it. It is now what the subtitle is drawn at.

### Added

- **An optional `cap` on a layout's text slot**, which overrides the cap its
  `size` role carries and leaves the weight and the stem share to that role. The
  subtitle slot is the one slot that carries it, from its own run. A layout
  written without it validates and draws exactly as before.
- **A browser case holding the frame and the chart on one screen at the phone
  width**, in `tools/test-demo-pages-browser.mjs`: with the chart's own top at the
  top of a 390x844 viewport, the plotted dot, the slider and the slider's label
  are each whole inside it, and at 1400x1000 the frame is still left of the chart
  with the two level at their tops. One case over both widths, because a layout
  that is wrong at either would pass half of it.

### Changed

- **The fourth and the eleventh set compositions draw the sheet's own subtitle a
  sixteenth of the anchor above the standing lead-in** - a 119 px cap against 112.
  Both drew the two runs at one cap, one weight and one ink, which is what the
  artwork does, and on a master cheatsheet it cost the most: the claim the sheet
  makes about fourteen groups of sheets read as one sentence with the line the
  whole catalog carries. A sixteenth rather than the eighth the rest of either
  scale moves by, because the fourth's thirteen-step heading band holds no more -
  `DESIGN_LANGUAGE.md` carries the arithmetic, what the step does not reach, and
  the figure a band with the room would answer it with.
- **The subtitle is a factor in those two compositions' own tables** rather than a
  lookup that happened to land on the anchor. The theme's scale is still the four
  measured roles and no composition adds a fifth: a factor the four do not name
  takes its stem share and its weight from the lead-in's role, which is what the
  artwork measures for this run.

### Fixed

- **The chart and the control that moves it did not share a phone screen.** At
  390x844 the pair stacked frame first, and with the frame a fixed 832px there the
  chart sat 599px below the slider: one scroll position held both, with the
  slider's label clipped by the viewport's top edge, 245px of the chart's 269 on
  screen and both axis captions below the fold - and a device's browser chrome
  takes 60px to 100px more of the 844. `div.demo .demo-pair` now wraps
  `wrap-reverse`, so the chart leads once the two stack and the frame's empty band
  falls below the controls where it costs nothing. The cross axis is what reverses
  and the main axis is untouched, so every width at which the two fit side by side
  is unmoved; `align-items` is read from the other end to keep them level at their
  tops.

## [1.0.0-alpha.1.31.0]

The last item **New Cheatsheets** held directly, and the two the feedback inbox
added on 2026.12.15. The `javascript` category's master cheatsheet lands, with
the eleventh set composition drawn for it; a demo stops being the same fact as a
kind, so any cheatsheet may carry one; and a document may declare a chart a
demo's controls move, which is the first thing this layer composes that changes
after it is drawn. A minor on three counts that move - the document model gains
a `chart` field, `api/cheatsheet/` gains `composeChart`, and a manifest entry
gains `demoEntry` where it had none. An eleventh set composition is added
beside the ten; no composition already on record moves a figure, and no output
format changed. The suite runs 1,984 cases against 1,946, 1,983 passing with
one skipped.

**One reading ends here and it is worth naming.** `detectPayload` read a
`demo/` folder as proof of `embed` from the day demos landed, which was right
while a demo *was* a payload and stopped being right the moment a sheet wanted
controls beside something else: a folder holding a script and a demo became an
`embed`, so its script was never injected and the three console lines were
hidden on a sheet whose payload still logged. Nothing caught it, because the
catalog held no such folder - choosing `embed` to get controls was the only way
to have them, and it cost the payload.

### Added

- **The Master Cheatsheet: JavaScript**, at `javascript/master/`, titled
  `The JavaScript Master Sheet`. It carries one imperative from each of the
  fourteen groups above it over 24 rows, and it is the first `kind: none` sheet
  in the catalog - no payload at all, so the page draws the graphic and nothing
  else. It is also the one cheatsheet sitting directly under its category rather
  than in a group, which is why its `meta.json` orders it 15 against the groups'
  1 to 14 and why the page offers it under the category's own heading.
- **The eleventh set composition, `javascript-master`** - teal on plum, the
  title level with the follow line. A batch of one is a set of one, so the
  master earned a design of its own like every batch before it. The tie is the
  third and last of the three the ninth and the tenth compositions left: the
  seventh levels its masthead with its follow line and the ninth its title with
  its wordmark, and this levels the title with the follow line, at 154 each over
  a 140 px wordmark. **A tie a reader meets is two runs at one cap in one
  measure**, which no composition before it draws: the bars leave the title 2880
  px and the follow line's inset is brought to three steps so that it is set in
  2880 px too, to the pixel. The ground is the first in the 141 degrees between
  the indigo of the first set and the umber of the eighth - the widest arc the
  grounds leave, and the only one that crosses the red - and the accent is the
  least saturated in the catalog at a chroma of 26.0, which is what a sheet
  summarising fifty-nine others is drawn as. Its record is in
  `DESIGN_LANGUAGE.md` with the other ten.
- **A cheatsheet of any kind but `none` may carry a `demo/index.html`**, and the
  page frames it beside whatever the kind already puts under the sheet: a `run`
  sheet shows its console output and its controls, a `read` sheet its source and
  its controls, and an `embed` the controls alone, which is what a folder whose
  only payload is its demo detects as. A declared `kind: none` is the one that
  may not carry one, and that did not change: the gate still refuses a `demo/`
  folder beside it, because a folder holding a demo and nothing else is an
  `embed`. The grant is unchanged -
  `sandbox="allow-scripts allow-forms"`, settled once for the catalog - and so
  is the teardown.
- **A manifest entry records `demoEntry`**, the path of the document the frame
  loads, apart from the `kind` and apart from the `payload`. An `embed` records
  the same path twice, which is the honest shape: the payload is what the page
  does with the folder and the entry is the document the frame loads.
- **Two `run` cheatsheets gain demos**, which are the first written under the
  new reading: **Rounding and Precision** takes a value slider and a digits
  select and asks the four rounding calls what they make of them, and **Powers
  and Logs** takes a base and an exponent and reports what the pair comes to.
  Both still inject their payloads and still ask for a console.
- **A framed demo is drawn in its sheet's own colours.** The page sends the set
  composition's ground, its near-paper ink, its accent and its middle tone over
  a channel named `cheatsheet-demo`, and every demo applies them to the four
  custom properties its `:root` already declared. A fifth value, `--report`, is
  what a report line is set in: the accent where the accent clears the text floor
  on that set's own ground, and the panel's string ink where it does not, because
  reporting is text and `javascript-classes` draws its tangerine at 4.03:1 on its
  cerulean. A demo opened in its own tab receives nothing and keeps the site's
  dark theme, so the seventeen `:root` blocks are defaults rather than
  duplication.
- **A document may declare a `chart`** - a name, two axes and where its one point
  starts - and `composeChart` in the new `api/cheatsheet/chart.mjs` draws it, in
  the set composition the sheet names, 640 by 480 units with its width and height
  attributes taken off so it scales to the column the row leaves it. **Powers and
  Logs** declares the first: the exponent against the number of digits the result
  has, which is what a base ten log counts.
- **The page draws that chart beside the demo frame and redraws it from the
  demo's own controls.** The demo posts `{ x, y }` on every `input` and the page
  composes the figure again, so a reader moves a slider and the point follows.
  The channel carries two finite numbers and drops anything else - a string, an
  object, a function - because what arrives from a sandboxed document is not
  trusted to be a coordinate, and the page accepts a message only from the window
  of the frame the current selection put in the document. It comes down with that
  frame: `clearDemo` nulls it, so a message from a frame the reader has moved on
  from is dropped by the first line of the handler.

### Changed

- **`detectPayload` reads the payload as what decides a kind**, and a `demo/`
  folder decides it only where there is no payload. A folder whose only payload
  is its demo is still an `embed`, which is every `embed` in the catalog; a
  folder holding a script and a demo is a `run` sheet with controls, which is
  what it always should have been.
- **`tools/test-demo-pages-browser.mjs` enumerates demos off `demoEntry`**
  rather than off `kind === "embed"`, so the ten claims a demo answers reach
  every demo in the catalog whatever its sheet's kind. The two new ones answer
  all ten, at both of the frame's widths, without a figure in **Fit the frame**
  moving.
- **The example page lays the frame and the chart as one row**, splitting at
  320px so neither half is ever narrower than a demo has been measured at. A
  sheet declaring no chart gets the frame alone, exactly as before.

### Fixed

- **The sheet count in `docs/generating-from-a-source.html`**, which read 65 and
  is 81.

## [1.0.0-alpha.1.30.0]

The two findings the tenth set's UI/UX review left under **UI/UX Override - the
tenth set on the page**, both of them about a thing the repository already knew
and nothing read. The example list drops the grouping the catalog records, and
no case reads the paper between a composition's masthead band and the bar over
its title. A minor on the one count that moves - a category's `meta.json` gains
a pair of fields the builder reads and a manifest entry gains a `groupTitle`
where it had none - and no document model, theme, layout or output format
changed. The suite runs 1,943 cases against 1,930, 1,942 passing with one
skipped.

Neither finding is a regression. The page has read `groupTitle` zero times since
the manifest pipeline started writing it, so the eleven JavaScript groups before
the tenth set were as invisible as the fourteen are; what changed is the depth,
51 options to 59, and the list takes a new group every release or two. The
clearance was a figure per set from the first composition and the record stated
only the flush case, so `javascript-classes` leaving a whole step of paper is
what made the rest of the table worth writing down.

### Added

- **A category may name the one group its sheets belong to**, as `group` and
  `groupTitle` in its own `meta.json`. A sheet under a group folder takes the
  group from its path and the heading from that folder's title; a sheet sitting
  directly under its category has no such folder, which is why the four
  `markdown` sheets carried no group at all and the page had nothing to head
  them with. Naming the pair on the category keeps the title in one file rather
  than in every sheet that belongs to it. A group folder's own title still wins
  where a path has one, and a category naming a `group` and no `groupTitle` is
  headed with the id - a label a reader can still read, which is why the chain
  ends there and not at `undefined`.
- **`markdown` declares `markdown-basics`, titled Markdown Basics**, so its four
  sheets are offered under a group like every other sheet in the catalog. It is
  the category's only group, and the name leaves room for a second.
- **The paper over a composition's upper bar is held, set by set**, by a case in
  `tools/test-set-composition-bands-browser.mjs`. The band's bottom edge was
  already read and the bar's top edge was already read; the distance between
  them was the one figure in the head nothing named, so an edit to a heading's
  `y` or to a stack's inset could have moved a set into the flush group and left
  its record saying the opposite. The case holds the arithmetic off the
  composition and the raster off the page at both widths, counting rows of paper
  across the bar's own columns between `Math.ceil` of the band's exact bottom
  and `Math.floor` of the bar's exact top - rounding either to the nearest row
  starts the scan on the blend the two make and reports a zero belonging to the
  scan.

### Fixed

- **The example list draws the groups the catalog records.** `buildDropdowns`
  built one `optgroup` per category and appended every sheet of it as a plain
  option, so the only heading a reader ever saw was the category's own and the
  fourteen JavaScript groups arrived as one run of 59 options. It now draws one
  per run of `groupTitle`, keeping `dataset.category` so `selectCheatsheet`
  hides by category exactly as before. `optgroup` does not nest, so the group is
  the heading rather than a second level under the category's - the category is
  named by the control beside it. 18 headings across the three categories where
  there were 3.

### Changed

- **`DESIGN_LANGUAGE.md` records the clearance per set**, under **The bars
  flanking the title, and what a pair has to differ by**, with what each figure
  survives as at the two widths the page draws a sheet. The recorded head's 4 px
  is 1.0 and 0.4 of a device row, so it reads as flush even though it is not; a
  quarter step is the first figure a reader is shown at the wide layout and a
  half step the first at the phone, which is the figure the record already asks
  a composition for.
- The request that queued the second finding read `markdown-writing` as drawing
  no upper bar. It draws one, on the far trim - shape C runs its list the height
  of the sheet, so the near pair is not drawn and the column frames the band on
  that side - and that bar sits on the recorded 4 px like the head it inherits.
  The table records it as such.

## [1.0.0-alpha.1.29.0]

The next three subjects of **New Cheatsheets** `->` **JavaScript**: **JS
Classes** as three sheets, **JS Regular Expressions** as three and **JS
Modules** as two, taken as one batch and so as one set, drawn in a tenth set
composition. A minor on the one count that moves - a new entry in the public
`SET_COMPOSITIONS` record - and no document model, theme, layout or output
format changed. The catalog grows from 72 sheets to 80 and the `javascript`
category gains its twelfth, thirteenth and fourteenth groups. The suite runs
1,930 cases against 1,855, 1,929 passing with one skipped.

Three subjects at once is the most this section has taken in one batch, and the
batch is still one set: `## Design Composition per Set` counts a set by the
batch, which is what the section's own text meant in saying that a subject taken
alongside one already drawn names the same composition id rather than earning
one of its own. Eight sheets, against the seven of the batch before it. **JS
Classes**, **JS Regular Expressions** and **JS Modules** were the last three
subjects the section held beyond its master cheatsheet, so the only item under
**JavaScript** that is not now drawn is the master itself.

### Added

- **The JS Classes cheatsheets, at `javascript/classes/`**, as three `run`
  sheets: **Fields and Statics**, which shows a field arriving without a
  constructor, a `#private` that `in` cannot see and a `static` every instance
  reads one copy of; **Extending a Class**, which puts `super()` beside the
  parent constructor it runs and reaches past an override through
  `Base.prototype.label.call(...)`, because `super.<name>` is the kerning shape
  below that no rewrite can pay for;
  and **What instanceof Answers**, which swaps a prototype and watches the
  answer swap with it. Nothing in them restates **JS Objects**, which holds the
  object model and every descriptor.
- **The JS Regular Expressions cheatsheets, at
  `javascript/regular-expressions/`**, as three `run` sheets: **Matching and
  Testing**, which sets `test` against `match` and then shows a `g` pattern
  carrying `lastIndex` from call to call; **Groups and Captures**, which reads a
  match by number, by name and through `matchAll`; and **Replacing a Match**,
  which writes one back with `$1`, with `$&`, with `$<name>` and with a function
  that is handed the match and its offset. Every output claim in all six is
  compared against what the line actually logs, by
  `tools/test-example-comments.mjs`.
- **The JS Modules cheatsheets, at `javascript/modules/`**, as two `read`
  sheets: **Exporting from a Module**, which runs from a named export to a
  default to a re-export; and **Importing into a Module**, which names the same
  binding three ways and closes on `import()`. They are the second `read`
  subject the `javascript` category carries, after **JS Versions**, and for the
  same reason: `import` and `export` are a syntax error in the page's sandbox,
  so each payload opens by saying it is read rather than run and the page shows
  its source.
- **`javascript-classes`, the tenth set composition** - tangerine on cerulean,
  with the follow line over the title. Its full record is under **Set
  compositions** in `DESIGN_LANGUAGE.md`: the palette and every ratio, the
  scale, the grid, the display stack and the panel's window, each figure read
  back by `tools/test-set-compositions.mjs`. The ground is the first in the
  fifty-two degrees between the slate of the fourth composition and the graphite
  of the fifth, at a hue of 249, and at L\* 23.2 it is the lightest the catalog
  draws, which retires that claim from the ninth's record. It stands 17.8 by
  CIE76 from the nearest ground, the sixth's midnight, and 18.0 from the ninth's
  teal, where the separation is the hue's rather than the lightness's - with the
  2.3 of L\* between those two taken out the figure is still 17.8. The accent is a
  tangerine taken twelve degrees off the ground's exact complement, because the
  complement is an amber and the third composition already draws one, and at a
  chroma of 71.0 it is the most saturated accent here. And the six panel inks
  put **both** of the pairs a reader confuses most often 174 degrees apart -
  `identifier` against `keyword` and `string` against `number`, six degrees off
  a half turn of the wheel each - which no palette here had managed for both at
  once.
- **The last of the six orderings of the three display runs.** The ninth set's
  record named the follow line over the title over the wordmark as the one left
  unused, and this is it: at 112, 126, 140 and 154 the scale is the eighth's
  four caps with the title and the wordmark swapped, so two compositions now
  lead with the follow line and which run sits under it is the whole of what
  tells them apart. `tools/test-set-compositions.mjs` holds that as this set's
  own and fails if a second composition ever draws the same ranking. The
  orderings are now used up, and `TODO.md` records what is left to a later set:
  the third tie, all three at one cap, or a treatment that is not the ordering.

### Changed

- **The audit of whether `## Code Reviews` predicts a multi-phase turn's review
  level is closed as answered**, recorded under `## Repository Records` in
  `TODO.md`. It was opened as an agent note on 2026.11.14, outlived the
  automation's 30-day limit on 2026.12.15, and was queued as an override asking
  which of three endings it should take. Two readings settle it. The automation's
  own reviewer documentation now states the derivation - the strictest of the
  phases that apply, and `strict` for a phase the file does not name - so the
  level of any combination follows from this repository's three named levels
  without watching a turn produce one. And the turn the audit waited for does not
  occur here: all 25 reviews on record, 2026.11.16 to 2026.12.15, name exactly
  one phase, which is structural, since an override header makes a run ignore the
  regular queue and a turn is therefore one kind or the other. The record names
  the two things the closure cannot reach, both in files a run here may not
  write.
- **A code line's budget is recorded as a width, where it was recorded as a
  character count.** **What a `kind: run` payload may rely on** in
  `CONTRIBUTING.md` named the ninth set's 93 characters as *the* figure; this
  set's is 75, and the two differ for two reasons that were not written down.
  The panel's measure is the composition's - the column less twice the leftmost
  line's inset, so 2832 px at the ninth's deepest inset against 2736 px at this
  one's - and the glyph mix is the author's, since 75 repeated letters are
  3073.90 px at a 53 px cap where 74 characters of ordinary JavaScript are
  2368.00 and the widest line the new set holds is 80 characters at 2628.10. The
  section now carries both, with `drawnWidth` named as the probe, so an author
  measures a long line instead of counting it.
- **`CONTRIBUTING.md`'s two per-set lists name every set again.** The line-count
  window list and the treatment list both stopped at `javascript-versions`, so
  `javascript-async` had been missing from each since 2026.12.15; both now run
  to `javascript-classes`.
- **Two sentences in the eighth composition's record are corrected where this
  set contradicted them.** It called its follow line's inset *the one inset of
  the eight that moves*, and the fourth composition had moved the same inset to
  four steps for the same reason two sections above it; the tenth is the third
  to move it, and the sentence now says so. And it said four steps was the
  widest inset that draws a leading follow line, where it meant four whole
  steps: the tenth takes
  four and a half, which leaves the run 2808 px against the 2797.27 px the
  tagline measures at 154 - 10.73 px of slack where four steps leave 34.73 - so
  a half step is the finest division of the grid that still clears it. The
  sentence as it stood would have refused a figure the catalog now draws, and it
  now carries the qualifier and the arithmetic for both. Neither correction
  moves a colour, a cap or a step: both are sentences the record got wrong about
  figures that were already right.
- **The ninth composition's record stops calling its teal the lightest ground
  the catalog draws.** That was true of the nine, at L\* 20.9 against the
  seventh's pine at 14.9; this set's cerulean is at 23.2, so the superlative now
  names the tenth and the ninth's record says which set took it. The figure in
  the released `1.0.0-alpha.1.28.0` entry stands as the reading of its own day.
- **A third kerning shape is recorded, and it is the first one no rewrite can
  avoid.** The **JS DOM** batch recorded two pairs that a run boundary separates
  and the composer's per-run arithmetic cannot kern - an identifier beginning
  `A`, `T` or `Y` after a space, and a property access on an identifier ending
  `y` or `r` - and both were written around. `super.<name>` is the third, and it
  cannot be: the highlighter makes `super` a keyword run, so the dot after it is
  always a boundary and the `"r."` pair always costs 3.98 sheet px at this set's
  53 px cap, which an engine draws as 1.012 page px against a one page pixel
  floor. **Extending a Class** therefore teaches `super` as `super(...)` in a
  constructor, where the pair is `"r("` and costs nothing, and reaches past an
  override through `Base.prototype.label.call(...)`. The reading is in `TODO.md`
  under **New Cheatsheets** `->` **JavaScript**, with the figure a later set
  would have to bring its code cap under to draw the call at all.

## [1.0.0-alpha.1.28.0]

The next two subjects of **New Cheatsheets** `->` **JavaScript**: **JS Async**
as four sheets and **JS Collections** as three, taken as one batch and so as one
set, drawn in a ninth set composition. A minor on both counts that move - a new
entry in the public `SET_COMPOSITIONS` record, and a harness that now holds a
claim it used to skip - and no document model, theme, layout or output format
changed. The catalog grows from 65 sheets to 72 and the `javascript` category
gains its tenth and eleventh groups. The suite runs 1,855 cases against 1,784,
1,854 passing with one skipped.

The batch is what it is because of a rule rather than a preference: five
subjects were left in the section and `## Design Composition per Set` counts a
set by the batch, so taking all five would have been one composition over fifteen
sheets, twice anything this section has drawn at once. **JS Classes**, **JS
Regular Expressions** and **JS Modules** are the batch after.

### Added

- **The JS Async cheatsheets, at `javascript/async/`**, as four `run` sheets:
  **Making a Promise**, which shows that the executor runs at once and the
  handler never does; **Awaiting a Value**, which puts `await` beside the
  assignment it stands in for and the `try`/`catch` beside the `throw`; **Work
  at the Same Time**, which sets `all`, `allSettled`, `race` and `any` against
  one list of three calls; and **Giving Up on a Call**, which races the work
  against a token somebody else rejects and then shows that the abandoned call
  ran anyway.
- **The JS Collections cheatsheets, at `javascript/collections/`**, as three
  `run` sheets: **A Map over an Object**, which starts from the key collision an
  object cannot avoid; **A Set over an Array**, which answers membership without
  a scan and deduplicates in a round trip; and **Choosing a Collection**, which
  asks the four containers the five questions that tell them apart. Neither
  subject restates **JS Objects** or **Arrays**: each sheet says which to reach
  for instead.
- **`javascript-async`, the ninth set composition** - rose on teal, with the
  title set level with the wordmark. Its full record is under **Set
  compositions** in `DESIGN_LANGUAGE.md`: the palette and every ratio, the
  scale, the grid, the display stack and the panel's window, each figure read
  back by `tools/test-set-compositions.mjs`. Three things in it are the
  catalog's first. The ground is a teal, the one hue family none of the eight
  before it uses, and at L\* 20.9 it is the lightest ground drawn; its distance
  from the nearest ground is 14.8 by CIE76, which is the closest any two grounds
  here stand and is recorded as such rather than smoothed over. The accent is
  the ground's own complement to within a degree, which is the guide's
  60-30-10 split read literally. And the bars flanking the title are 20 over 36,
  a difference of 16 px, so this is the first composed set to draw a pair that
  clears the 12 px a record needs before it may call a pair a direction - the
  seventh clears it on the artwork's own 45 over 20, which it kept rather than
  chose.
- **A tie across the top of a type scale, between the title and the wordmark.**
  Five of the six orderings of the three display runs had been drawn and one tie
  had - the seventh levels its masthead with its follow line - so what was left
  was a tie across the two runs a reader meets first. At 154 each the head is one
  line of type rather than a ladder, and the title is 13 px above the artwork's
  own 141. `tools/test-set-compositions.mjs` holds the tie as this set's own: it
  fails if a second composition ever levels the same pair.

### Fixed

- **An async example's output claims were compared against nothing, and the file
  passed having checked them.** `runExample` in
  `tools/test-example-comments.mjs` returned as soon as the script's synchronous
  run ended, so a line logging from a `then` handler or from the body after an
  `await` had not logged yet, was absent from the map the comparison walks, and
  its trailing comment was skipped in silence. No example in the catalog logged
  that way before this batch, which is why nothing noticed; four of these seven
  do, and the claim they most need held was exactly the one being dropped.
  `runExample` now waits one `setImmediate` before it answers, which is a
  macrotask and so drains the whole queue the script left behind, chains of
  awaits included. The 32 examples that were already synchronous are unaffected,
  and the file now holds 35 claims over these seven sheets alongside them.

### Changed

- **The `kind: run` contract is written down**, as **What a `kind: run` payload
  may rely on** in `CONTRIBUTING.md`, beside the two sections that already did
  the same for `embed` and `read`. It names the one thing an author cannot see
  from the page: the suite runs every `run` payload in a context carrying
  `console` and the language's own built-ins and nothing else, so `setTimeout`,
  `AbortController` and `queueMicrotask` are absent, top-level `await` is a
  syntax error because a payload is compiled as a script where the page injects
  it as a module, and an unhandled rejection fails the case it was left in rather
  than warning. Each of the four was found by writing these sheets rather than by
  reading the harness.

## [1.0.0-alpha.1.27.0]

The last three items of **AI Helper API**, which finishes the section: a page, a
section written into a site somebody else keeps, and a folder that is a small
site. A minor, for the reason the two versions before it were - what landed is a
surface rather than a change to one, and nothing already published moved. No
document model, theme, layout or output format changed, `index.html` is
untouched, the catalog still holds 65 sheets and `cheatsheets.json` regenerates
byte for byte. The suite runs 1,784 cases, 64 of them over the helper against 48
before, 1,783 passing with one skipped.

The three were held behind two things, and both were already settled. The
validator landed on 2026.12.13. And the page's own precondition - *once the media
file output is settled* - was answered by the SVG item: a media file is a render
of that SVG rather than an output of its own, so a page was never waiting on a
raster. It was waiting on a decision about what a page is that a fragment is not,
and the answer is a head: a figure that a browser will open as a document.

### Added

- **`page`, the sheet as a document a browser opens.** One file,
  `{ path, text, mediaType, bytes }`, with the composition inside it as the
  surface's own fragment - the XML declaration off, the root's width and height
  off, the scaling inline and a wrapper naming the image. The head carries a
  charset, a viewport, the title, the generator and one `cheatsheet-source` per
  source, under the same metadata names `tools/cheatsheet-site.mjs` writes, so a
  reader who knows how to find out where one generator's page came from knows how
  to find out about the other's. It carries no stylesheet, because it carries no
  site markup to keep inside the page.
- **`section`, a composed sheet written into a page the caller already has.**
  The item asked for the scripted tool's insertion points rather than a second
  mechanism, and that is what it got: a place marked `data-cheatsheet-section`,
  found by the same scan that finds a `data-cheatsheet-menu`, signed with the
  same comment pair under this generator's own name, refused or refilled by the
  same three-way reading of whose the content between the tags is, and applied by
  the same splice. What comes back is `edits`, each
  `{ path, inner, markup, holds, marked }`, which `spliceSpans` applies.
- **`assertInto`, which refuses a `section` with no page to write into**, read
  from the option list beside the two checks that refuse `into` and `level` on
  an output that reads neither - so a caller who forgot the option is told
  before a byte is fetched, and told the same thing whatever the source turns
  out to carry.
- **An answer for a page that marked nothing**, which is the half the scripted
  tool never had to give. A site owner running that tool marked their material,
  so they are the kind of person who will mark a place for a menu; somebody
  generating a sheet from a URL and putting it on their own page may well have
  marked nothing. The section goes at the end of that page's readable region -
  `<main>`, else `<article>`, else `<body>`, the same ladder `html.mjs` reads a
  page's material out of, asked in the other direction - and a finding names the
  element it chose and how to choose another.
- **A signature read on the unmarked route too, so a run a day does not double
  its own output.** The marked route recognises its earlier fill by the element
  it sits in; the unmarked route has no element, so it reads the signature out of
  the markup and writes over the span it wraps. Without that, every run would
  append another section and nothing would say so - which is the failure the
  signature exists to prevent in the first place. A section of this helper's
  standing outside every marking once a marking has been added is reported rather
  than removed: it is markup on somebody else's page.
- **`site`, the one document in each of the three forms it has.** One source is
  one document, so a site from one source is not several documents:
  `index.html` is the page, so the folder opens at the sheet; `<slug>.svg` is the
  composition as a file, which is the export route taken once; and `sheet.json`
  is the document itself, in the shape the catalog's own sheets are written in,
  so the folder can be composed again without this helper. Nothing was invented
  to make it look bigger - no index prose, no navigation the source never asked
  for, no second sheet.
- **`signatureFor`, `heldBy` and `spliceSpans` on the published surface.** The
  vocabulary of writing into somebody else's page, in the module that already
  declares the markings for the same reason: more than one generator writes into
  one page now, so what marks a place, how a run recognises a fill as its own and
  in what order spans are spliced are one answer rather than one per tool.
  `CHEATSHEET_SECTION_MARKER` is the fourth marking and the second that marks a
  place to write rather than material to read.
- **An `insert` act on the helper's plugin**, which is how the helper reaches all
  of that - the fourth act beside `compose`, `render` and `measure`, and an act
  rather than a model because nothing in it reads or refuses content. The model
  names stay closed at three.
- **`regionSpan` in the helper's HTML reader**, the offsets `readableRegion` is
  now built on. The reading side wants the string and the writing side wants the
  span, and one scan is what keeps "where the material is" and "where a section
  goes" the same question rather than two readings that agree until one is
  edited.

### Changed

- **`menuElements` is `markedSpans` with this tool's own marker and signature.**
  The scan takes the attribute and the signature as parameters now, because the
  hard parts of it are not worth duplicating: a void element encloses nothing, a
  marker inside a comment or a `<script>` is not a marker, a `>` inside an
  attribute value does not end a tag, and a longer attribute whose name starts
  the same way is a different attribute. Every one of those is silent when a
  second scan gets it wrong, and the one that gets it wrong writes over a
  person's markup. `menuElements` is the same function with the value read as the
  mode, and the 169 cases over that tool pass unchanged.
- **`writeMenus` splices through the surface rather than in place**, and
  `escapeHtml` is exported from the tool for the same reason the scan took a
  parameter.
- **The planned-output sentences for `html` and `media` name the new outputs**, so
  a caller asking for a fragment or a raster is told where one is now put rather
  than only what to render it with.

## [1.0.0-alpha.1.26.0]

Four more items of **AI Helper API**: the validator, the cache, what the
documentation says the helper will not do, and the fixture driven tests. A minor,
for the reason the version before it was one - what landed is a surface rather
than a change to one, and nothing already published moved. No document model,
theme, layout or output format changed, `index.html` is untouched, the catalog
still holds 65 sheets and `cheatsheets.json` regenerates byte for byte. The suite
runs 1,767 cases, 48 of them over the helper against 35 before, 1,766 passing
with one skipped.

Two of the four were queued with a note that they might be mostly answered
already, and the repository was checked first as that note asked. Both needed
real work in the end, and what they needed was narrower than building them from
nothing: the documentation carried every sentence but the item's own, and the
tests were fixture driven but drove a fetch whose headers were synthesised.

### Added

- **A validator, and the sentence it exists to act on.** `validate.mjs` holds a
  generation to what the design language and the drawing surface will actually
  draw, before anything is composed. `language.mjs` already said the hard part -
  *a document carrying more code than the panel holds, or less than fills it, is
  a fault in the document, and the report is what says so* - and that is exactly
  right for a committed `sheet.json`, where a person reads the report. It is not
  enough for a **generated** document, where nobody reads it and the next step is
  a picture: a source of 200 options composed at a 9.3 px line spacing against
  the 56 px minimum the eleven were measured at, and a 400-character listing line
  was stepped to the cap floor, reported as still overrunning, and drawn anyway.
  So the floors stay what they are - the bound on what a **seed** may do - and
  the validator is the bound on what a **document** may ask for.
- **Five refusals, each on a named authority.** Over 31 rows, the catalog's own
  top. A row no inset and no cap can fit, measured in the composition's own width
  table at the widest the panel gets and the cap floor a line may be stepped down
  to - which is the only overrun a validator can honestly refuse, since a row
  that fits at one inset and not another is a seed's business. A gradient, a
  `url()` paint and an effect named as a paint, each with its own sentence,
  because naming a gradient is a design decision this language has no way to
  carry and misspelling a hex colour is a slip, and one "unreadable paint" would
  have told neither caller anything. And a theme or a layout the models refuse.
- **A theme and a layout are read whatever output was asked for**, which is the
  gap the validator closed rather than added. `output: "document"` reaches no
  composition, so both were carried into a successful call and read by nothing:
  `generateCheatsheet(src, { output: "document", theme: { colors: { ink: "#123456" } } })`
  returned a document and never looked at the theme. That is the same silent
  acceptance `composeSheet` refuses for a retired option and `generateCheatsheet`
  refuses for an option nothing reads, applied at last to the two that were
  exempt from it because something further on usually read them.
- **A fetched source is cached by URL, in memory, for five minutes.** The item
  was deferred on the day the readers landed, and what deferred it was two
  questions rather than the code. **Where it lives**: in memory and nowhere else,
  because a call writing no file is worth more than a cache on disk, which would
  bring a directory to choose, bytes to clean up and a second process to race
  with for a saving a caller can have by holding the store themselves. **How long
  an entry lives**: five minutes, stated rather than forever, since a cache with
  no lifetime generates from a page that has since changed indefinitely with
  nothing saying why. `cache: false` turns it off, a `Map` of your own is used
  instead of the helper's, anything that is neither is refused by name, and the
  cap is 32 URLs - this documentation site is fourteen pages and the fixture site
  is six, so it covers either twice over. A cached read says so on
  `source.cached` and in a finding carrying its age, and an entry is cloned on
  the way out, so a caller holding a source cannot edit the copy the next
  generation will read.
- **`measure`, a third act on the plugin.** Whether a row can be drawn at all is
  a measurement rather than a character count, so the validator makes it with
  `measureRun` at `sizeForCap` in `CODE_FACE` - the same three `compose.mjs` fits
  the panel with. A width worked out from a character count would have been a
  second answer to that measurement and would have disagreed the first time a row
  carried a wide glyph. It sits beside `compose` and `render` rather than inside
  `models`, because it reads and refuses nothing and the models stay closed at
  three; `rowSlot` and `boxOf` joined the layout model with it, since how wide a
  row may be is the box a layout keeps for its rows and not the design language's
  panel.
- **`fixtures/responses/`, six whole recorded responses** - a status line, its
  headers, a blank line and a body - replayed by `responseFetch`. A page and a
  response are different things, which is why these are not pages in
  `fixtures/site/`: the stub that answers out of that folder synthesises one
  `content-type` from a parameter, which is enough to drive the readers and
  cannot produce the two header shapes that decide the most. A vendor media type
  ending `+json` is JSON, and reading only `application/json` would have sniffed
  it instead - the same answer here and a different one for a JSON body opening
  with a stray brace. And no `Content-Type` at all is the case where the kind is
  sniffed and **nothing is reported**, because the source declared nothing to
  disagree with, which is what makes the finding on a declared
  `application/octet-stream` mean something.
- **Thirteen cases, 48 over the helper against 35.** The validator's three
  refusal families, the `measure` act against the composition's own table, the
  cache read twice and off and brought by the caller and expired and capped, a
  recorded response per header shape, a recorded 404, and the reduction's new
  panel fit. The cache cases count fetches rather than trusting them, because the
  cache is the one thing in this folder that is state between calls.

### Changed

- **A listing line the panel can never draw is left off the sheet rather than
  refused.** `fitToPanel` is a reduction step beside the trim, and it is a
  finding rather than a throw for the division `helper.mjs` already states: a
  throw is kept for something the caller can fix, and a reference page whose
  listing carries a 400-character line is a page, so a caller handed a throw for
  it can do nothing but stop asking. Dropped rather than re-wrapped, for the
  reason prose is wrapped and a listing is not - its line breaks are its content.
  A section whose own title is too wide carries its content untitled. What is
  left is a document every row of which the composition can fit, so a refusal
  from the validator means a document that came from somewhere other than the
  reduction, which `svgOf` being published is the route for.
- **`documentFrom` and `trimToSheet` take the layout the sheet will be composed
  under**, defaulting to the recorded one. Reducing against the recorded layout
  and composing under a narrower one would have handed the validator a document
  the reduction believed it had already fitted.
- `Source` carries `cached`, and the result's `source` carries it too.
- The documentation says in the item's own words what the helper does not do -
  **it composes what the source carries, and does not invent reference content** -
  and draws the consequence the previous wording left implicit: it is not a
  writer and not an editor, so it will not summarise a page, fill a gap in one,
  turn a heading into a better heading, or reach for a second source to finish a
  thin first one. A thin source makes a thin sheet and a finding saying so.
  `docs/generating-from-a-source.html` carries that, the cache, and a table of
  what is refused rather than reported; `ai-helper/cheatsheet-helper/README.md`,
  `CHEATSHEET.md`, `docs/cheatsheet.html` and `README.md` say the same where they
  restate it, and `README.md` is still 299 lines.
- `CONTRIBUTING.md` records the fifth fixture folder and when to add to it - a
  response when a case is about what a server *said*, a page when it is about
  what a page *holds*.
- The header of `source.mjs` no longer says the fetch does not cache, and the
  helper's own list no longer says it writes no cache. Both were true and are the
  kind of sentence that outlives what it described.

### Fixed

- **An elliptical arc is named as unreachable rather than checked for.** It is
  the third thing the package draws and this design language has none of, and the
  obvious reading of the item was to refuse it beside the gradient and the
  effect. Nothing can ask for one: path data is not a field of the document, the
  theme or the layout, and `brand` - the one compose option carrying artwork - is
  not an option of this helper. A check for it would have been cover the helper
  does not give, reported as cover it does, so `validate.mjs`, the README and the
  page all say why there is none and what keeps it true, which is the option list
  and the test that pins it.

## [1.0.0-alpha.1.25.0]

The first five items of **AI Helper API**, worked as the one phase they were
queued as: a source goes in and a composed SVG comes out. A minor, because what
landed is a surface rather than a change to one - `ai-helper/cheatsheet-helper/`,
seven modules and a README of its own - and nothing already published moved. No
document model, theme, layout or output format changed, `index.html` is
untouched, the catalog still holds 65 sheets and `cheatsheets.json` regenerates
byte for byte. The suite runs 1,754 cases, 35 of them new, 1,753 passing with
one skipped.

### Added

- **One entry point, and it returns a document.** `generateCheatsheet(source,
  options)` takes a URL or raw data and a requested output, and hands back a
  result whose `document` is the cheatsheet document **whatever output was asked
  for**. That is the section's own intent made visible in the signature rather
  than stated in a comment: the helper produces documents and a render is a view
  of one, so a call that asked for `svg` gets the markup and the document it was
  composed from. `document` is `null` where the source carried no sheet, with a
  finding saying which of the two reasons it was, and a throw is kept for a
  caller's own mistake - a source that is not a source, an option nothing reads,
  an output that is not an output, a URL that answered 404.
- **Text, HTML and JSON as kinds of one source type.** `readSource` accepts a
  URL string, a `URL`, `{ url }`, `{ html }`, `{ text }`, `{ json }`,
  `{ data, mediaType }` or a bare run of data, and every one of them comes back
  as the same `Source`: a kind, a media type, the URL it was read from, the title
  it calls itself, its bytes, its parts and its findings. The three differ in how
  their content is *found* - markup has elements, JSON has keys, text has blank
  lines - and not at all in what is found, so the difference sits in a reader and
  the sameness sits in the type. A fourth kind is a reader added beside them
  rather than a second path through everything after. A `file:` URL is refused by
  name rather than read as two words of text, because a caller who wrote one
  meant a file and nothing here reads files.
- **An HTML reader that reads elements rather than text.** The scanner is the
  scripted tool's own - `opaqueRanges` and `textLines` imported from
  `tools/cheatsheet-site.mjs`, so this repository has one scanner and not two
  that agree until one is edited - and what the helper adds is the two things a
  marked site never needs. It **chooses the region**, `<main>` then `<article>`
  then `<body>` then the whole string, narrowest first, because a page's
  navigation and footer are readable text and are not what the page is about;
  reading the whole body is reported every time rather than only when it goes
  wrong, since what it costs is invisible on the result. And it **reads the
  shapes**: a definition list as terms and their descriptions, a table row as a
  term and its columns with the header row dropped, a `<pre>` as a listing whose
  line breaks and indent are content. The fixture site's chart, whose script
  holds a `</div>` in a string, is read past rather than into, which is the
  fixture's own reason for carrying it.
- **A reduction to the document model, and nothing but it.** Every document
  leaves through the model's own reader, so one that would not validate never
  leaves the helper. A heading becomes a section title, a term and its
  description become an entry, a bullet becomes an entry with a term alone, a
  paragraph and a listing line become lines - painted `plain`, or `comment` where
  the line's own opener says so, which is reading rather than highlighting. A
  section carries entries or lines and never both, so a page section holding a
  paragraph and then a listing becomes two sheet sections with the heading on the
  first. Two headings in a row are told apart by **level**: a deeper one is a
  sub-heading and is carried into the section as content, a sibling replaces the
  one held and the finding names what headed nothing. Nothing is invented - a
  term with no description gets none, and a source with no title, no heading and
  no URL to read a name off gets no document at all, because naming it would be
  the helper writing content.
- **The plugin, which is a boundary and an exclusivity rather than a copy.** The
  three models are already public from `api/cheatsheet/index.mjs`, so
  `plugin.mjs` restates none of them: it exposes the readers, the schemas, the
  recorded theme and layout as the API's own objects, the layout's row
  projection, and the compose and render acts. Every other module in the folder
  reaches the models through it and through nothing else, which makes *nothing
  bypasses the models* something a test reads - it reads each module's import
  list and fails if anything but `plugin.mjs` names `api/`. `pluginFor` answers
  for one tool and refuses every other name, and a plugin a caller passes is
  checked on **identity**: an object carrying three functions called `read` is
  exactly the substitution this refuses, and a duck-typed check would have taken
  it and held a generated sheet to somebody else's schema.
- **A composed SVG as the first output.** `output: "svg"` composes the reduced
  document and renders it through the API's own export surface, so what comes
  back is a `SheetRender` - the route that drew it, whether the face is the one
  the design language measured, the variation, and anything the composition gave
  way on - rather than a bare string. An SVG is first because it needs no
  renderer and no encoder behind it: the markup is the composition. The four
  raster and markup formats and the three larger outputs the roadmap names are
  **refused by name with what to ask for instead**, which is a different answer
  from the one `pdf` gets, and listing them is what makes the two different.
- **Two figures that bound a generated sheet, measured off the catalog rather
  than chosen.** Rows are held to 31 - the 65 committed sheets run 15 to 31, and
  `compose.mjs` records that 32 rows is already below the minimum line spacing
  the originals were measured at - and a line to 84 characters, the longest any
  committed sheet carries. A longer source is trimmed by whole sections from the
  end, because half a section reads as a sheet that is wrong rather than one that
  is short, and the finding says how many sections the sheet carries out of how
  many the source had. Prose is wrapped on words and never inside one; a listing
  is never re-wrapped, because its line breaks are its content.
- **One list of findings, and it is where everything given way on goes.** A page
  with no `<main>`, a heading with nothing under it, a media type naming none of
  the three kinds, a redirect, content left off because the sheet filled up, a
  title read off a URL, and the composition's own notes - labelled `composing: `
  so a reader knows which half they came from. None of them is a throw: a page
  with a missing `<main>` is a sheet worth having and a sentence worth printing.
- **`tools/test-ai-helper.mjs` and `tools/test-ai-helper-source.mjs`**, 35
  cases over the entry point, the plugin, the outputs, the three readers and the
  reduction - two of them a review's, over a page with no `<title>` and a
  heading whose content starts on the next line, which are the two shapes the
  readers were wrong about. **No case reaches the network**: every case that
  reads a URL passes a fetch answering out of the committed `fixtures/site/`,
  which is how this repository already tests its site tooling, and an explicit
  `fetch: null` is now refused rather than quietly answered by the platform's
  own. That last one was not a precaution - it is what `??` did until a case
  asserting the refusal fetched a live host and got a 404 back.

### Changed

- `docs/` carries a fourteenth page,
  [Generating from a source](https://isocialpractice.github.io/cheatsheets/docs/generating-from-a-source.html),
  reached from a renamed **Generating cheatsheets** menu group that now holds
  both ways in - the scripted tool for a site that marked its material, the
  helper for a source that marked nothing. `docs/index.html` names the helper in
  its table of the parts, `CHEATSHEET.md` and `docs/cheatsheet.html` carry its
  entry point, its sources and its options, and `README.md` has a stand-in
  section at 299 lines, still inside the 300 the site exists to keep it under.
- `CONTRIBUTING.md` says fourteen pages and fourteen menus rather than thirteen,
  and records that `fixtures/site/` is now read twice: by the scripted tool
  through its markings, and by the helper as pages that marked nothing.

### Fixed

Both found by the code review of this version, before it was tagged, and both
in a reader rather than in the reduction: a source the reader read wrongly is a
document the reduction never sees.

- **Markup with no `<title>` threw rather than falling to its first heading.**
  `titleOf` in `tools/cheatsheet-site.mjs` answers `null` where a page carries
  no `<title>`, and `readMarkup` passed that straight out as the source's title
  against its own documented `string` - so `titleFor` called `.trim()` on
  `null` and `generateCheatsheet({ html: "<main><h1>Exit codes</h1>..." })`
  raised a `TypeError`. A fragment handed over as `{ html }` has no `<head>` to
  carry a name in and is the commonest raw source there is, and the three
  places a title is looked for exist exactly so that a source with no name of
  its own still gets one. The reader holds it to `""`, which is what a `Source`
  says it carries where the source says nothing.
- **A heading whose content started on the very next line was read as the
  opening words of a paragraph.** The text reader took an ATX heading only
  where it was its block's one line and a setext heading only where the block
  was exactly two, so `# Options` with its first term under it reduced to the
  single sentence `# Options folder: which folder is read` - no heading, so no
  title, so no document at all, and a finding saying the source carried no
  heading about a source that plainly carried one. The same went for
  `Options\n=======\nfolder: ...` and for two headings with nothing between
  them. A heading ends its own line in the conventions this reader reads, so a
  leading one is taken off and what is left is read as the block it is, which
  also gives the lines under a heading back their own shape: a run of bullets
  under one is items again rather than prose.

## [1.0.0-alpha.1.24.2]

One found issue a UI/UX review of `1.0.0-alpha.1.24.1` queued against the
browser cases in `tools/test-example-selection.mjs`, not against the page. A
patch, and a patch to test diagnostics alone: no document model, theme, layout
or output format moved, `index.html` is untouched, and the catalog still holds
65 sheets. The suite runs 1,719 cases, 1,718 passing with one skipped, exactly
as it did before.

### Fixed

- **A browser case that loses a catalog wait now reports what the page had got
  to, rather than the name of a selector.** Every wait on
  `html[data-catalog="ready"]` in `tools/test-example-selection.mjs` went
  through `page.waitForSelector` with no handling, so Playwright's default 30s
  ceiling produced a bare `TimeoutError`: the page's own state was never read,
  and a page fault and a busy machine arrived looking identical. On 2026.12.09
  that cost a reading rather than a run - *the console guidance follows the
  selected cheatsheet's kind* failed at 30,052.67 ms while the same file passed
  69 of 69 twice either side of it, minutes apart, against a byte-identical
  `index.html`, which is a red suite nobody can reproduce. The four waits now
  share one `waitForCatalog` helper that keeps the ceiling and, when it is
  reached, reads `data-catalog`, the number of category options and the
  manifest's own `responseEnd` back off the page and fails with those three,
  naming which opening it was. A manifest that answered beside a catalog still
  not ready is the page's fault; a manifest never requested is a page that got
  nowhere near ready; neither of them reaching the page is the wait having been
  too short for the machine. The original timeout is carried on the new error's
  `cause`, so its call log survives, and a page that cannot be read at all
  reports the arrival that failed with the reason the read failed beside it
  instead of a `Target closed` in place of the diagnosis.
- **Raising the ceiling was turned down again, for the reason it was turned
  down the first time.** This is the shape
  `Size the accent-arrival wait against a loaded machine rather than an idle
  one` settled for `tools/test-sheet-accent-arrival-browser.mjs`, where a
  generous timeout was rejected as treating contention as the page's problem
  while still saying nothing on failure. `tools/test-example-selection.mjs`
  never took that remedy, which left the file most exposed to suite contention
  - 40 openings behind one wait, across four engines - the one that said least
  when it lost. Verified by forcing the wait to expire against a healthy page:
  the failure reads `openPage("") did not report its catalog ready.
  data-catalog=ready, 4 category options, manifest answered at 49.2 ms`, which
  is the too-short-a-wait case naming itself.

### Changed

- `docs/tests.html` says what a browser case reports when a catalog wait
  expires, so a contributor meeting a red suite knows the three readings to
  look at and that the timeout is still on the error's `cause`.

## [1.0.0-alpha.1.24.1]

One found issue a UI/UX review of `1.0.0-alpha.1.24.0` queued against the
source listing that version added: the box is read by scrolling, and on Safari
no keyboard could scroll it. A patch, because the listing's content, its two
height caps and its overflow are exactly what they were and what changed is who
can reach them. No document model, theme, layout or output format moved, and
the catalog still holds 65 sheets.

### Fixed

- **The source listing is in the tab order, so a reader with no pointer gets
  the whole payload.** `#sheetSourcePre` is a scroll container in both axes and
  carried no `tabindex`, and a scroll box is focusable by default in Chromium
  and Firefox and is not in WebKit. Measured on 2026.12.08 at 390x844 with
  Playwright 1.62.1 on the catalog's longest payload, chromium and firefox land
  on the box with Tab, and webkit cycles the two dropdowns and the body and
  never reaches it. What that cost a reader with no pointer was 39 of the
  payload's 81 lines and 46 of its 79 columns at 390x844, and 31 of 81 lines at
  1400x1000. The box now carries `tabindex="0"`, with `role="region"` and an
  `aria-labelledby` naming the heading already above it, so a screen reader
  meets a named region rather than a bare focusable box; and the page's one
  focus ring, the rule the two dropdowns already use, draws on it, because a
  focusable element the page draws no ring for is a keyboard trap of its own
  kind. `docs/docs.css` settled the same question for `.table-scroll` on
  2026.11.13, in a comment naming this engine and this reason, and **What a
  generated page carries** in `docs/generating-from-a-site.html` settled it for
  the site generator's wrappers while leaving a `pre` to its markup's owner;
  this is the repository's own page taking that remedy, on the first scroll
  container `index.html` has had. Nothing else about the box moved: the caps,
  the overflow and the font stack are as they were.
- **And four cases hold the box rather than only its contents.**
  `tools/test-example-selection.mjs` reads the attribute off the source text, so
  a bare clone with no browser fails when it goes; reaches the box from the
  keyboard within a bounded run of Tab presses and scrolls it with the arrow
  keys; measures `clientHeight` against each of the two caps, read off the
  stylesheet rather than retyped, with `scrollHeight` past them so the cap is
  measured where it binds; and asserts that scrolling the box to its end in both
  axes leaves the document the height and the width it was, which is the claim
  the caps are for. The last two were read by hand on 2026.12.08 and nothing in
  the suite held them, and a cap nothing measures is a cap that stops being
  true. Each takes its subject from `cheatsheets.json` by kind, as the section's
  cases already did, which on this claim means the longest `read` payload in the
  catalog: a shorter one never reaches the cap, so the geometry it measured
  would be decorative.
- **The contrast suite reads a selector list, because the ring is declared in
  one.** `tools/test-contrast.mjs` maps each measured pair to the rule that
  declares it and looked that rule up by its whole selector, so one ring
  declared once - `select:focus-visible` and `div.source pre:focus-visible`
  sharing a block - read as the rule having been taken away. A named selector
  is now looked for among a rule's comma separated parts as well, with the
  exact match preferred: `label` is named by two rules, `select, label` for the
  layout and `label` alone for the colour, and the list is the earlier of them,
  so taking the first rule naming a selector would have handed the layout block
  to a pair measured on a colour. Every pair reads the rule it always read.
- **`CONTRIBUTING.md` and the documentation record the reach as a decision
  rather than an attribute.** **What a `kind: read` payload may rely on**
  carries the three engines' readings, what the attribute owes a screen reader
  in return, and the two documents that had already answered the same question
  elsewhere; **Viewing the examples** tells a reader that the listing is
  bounded, scrolls in both directions where the file is wide, and is reachable
  from the keyboard with a focus ring of its own.

## [1.0.0-alpha.1.24.0]

Four found issues a UI/UX review of the eighth set composition queued, one of
them a reader-facing gap in the page and three of them records that disagreed
with what is drawn. A minor on the first - the page now does something with a
kind of payload it had ignored since the first one landed - and the other three
move no figure at all: every colour, cap, inset and bar height in
`SET_COMPOSITIONS` is exactly what it was, and what changed is the prose beside
them and the cases that hold it. No document model, theme, layout or output
format moved, and the catalog still holds 65 sheets.

### Added

- **A `read` cheatsheet's payload is listed under the sheet as source.** The
  page branched on `run` and on `embed` and on nothing else, so the payload of
  all eighteen `read` sheets was fetched by nobody: measured on 2026.12.07 at
  1400x1000 and 390x844, a `read` sheet differed from a `run` sheet by four
  absences and no additions, and was identical to an `embed` sheet but for the
  frame. Both `.js` files of **JS Versions** open on a comment that says they
  are read rather than run, and that comment is in the payload rather than in
  the sheet's `code`, so it reached neither the page nor the graphic. From this
  version the payload is fetched and set as `textContent` - escaped by
  definition, so a `.html` payload is listed as the markup it is rather than
  parsed - in a box below the row where an `embed` demo is framed, with a line
  saying the sheet is read rather than run and a link opening the file in a tab
  of its own. The box is monospace so a payload's own columns line up, bounded
  at the demo frame's two heights of 672px and 832px, and a payload that cannot
  be read says so rather than leaving a heading with nothing under it.
- **`CONTRIBUTING.md` records what a `read` payload may rely on**, beside what
  an `embed` demo may: nothing runs, so nothing has to be safe to run; the
  listing is text and never parsed; 79 columns is what the box draws without
  scrolling sideways on a phone; and the page writes the sentence that
  introduces the kind, so a payload does not introduce itself.
  `tools/test-example-selection.mjs` holds this kind's destination and teardown
  as it already held the other two's, and one case asserts the page shows
  something for `read` that it shows for neither `run` nor `embed` - which is
  the case that fails if the surface is ever taken away again. Every other case
  about a non-`run` payload asserts an absence, which is why "the page ignores
  this kind" passed in silence for as long as it did.

### Fixed

- **The eighth composition's umber is recorded as a colour, which is what its
  chroma makes it.** `#30220B` was recorded as *a dark warm neutral rather than
  a brown* and as the warm counterpart of the fifth composition's graphite,
  *the only other ground that is a neutral rather than a colour*. It is L\* 14.4
  at a chroma of 17.1 - 2.30 times the graphite's 7.4, which is the lowest of
  the eight, and level with `javascript-dom`'s 18.9 and `markdown-writing`'s
  18.5, both of which the record treats as colours - and 17.08 by CIE76 from
  the grey of its own lightness where the graphite stands 7.41. The distance
  the old sentence gave from the graphite, 19.7, was 24.3. The colour is
  unchanged and is the point of the set: **Neutral or colour, and the figure
  that decides it** in `DESIGN_LANGUAGE.md` now carries every ground's
  lightness, chroma, hue and distance from grey, and
  `tools/test-set-compositions.mjs` holds each figure against the colour
  written beside it.
- **A `followLine` cap is recorded as the drawn route's figure rather than the
  sheet's.** All eight compositions record a cap for the follow line and none
  of them draws one: `compose.mjs` draws `follow-line` only under
  `brandModes.footer === "drawn"`, and every caller that fetches
  `assets/footer.png` places the strip instead, so the foot of a sheet a reader
  meets is a 3312 x 336 raster that no cap and no inset reaches. It mattered to
  the eighth set because it is the first composition whose other three runs
  were sized *from* that cap. Those three are drawn - 140, 126 and 112 on the
  page - so the treatment holds; the record now says plainly that the run it
  was measured from is not, names the three cases the cap does govern, and
  justifies the 126 px title on its own terms along with what it costs, which
  is the flattest head of the eight at a 1.125 step. `EIGHTH_FOLLOW_LINE_INSET`
  is kept, with its scope stated: it is what makes a sheet composed with no
  brand compose with nothing stepped down.
- **A bar pair is recorded as a direction only where it draws as one.** Three
  composed sets described a 4 px difference as a direction -
  `javascript-statements` at *thin over thick*, `javascript-dom` at *thick over
  thin*, `javascript-versions` at *the artwork's own direction inverted, which
  no composition before this one does* - and the last of those was false on the
  record's own enumeration three sentences earlier, since the fifth composition
  draws the same two figures in the same order. The floor is now derived and
  recorded: a drawn row at the narrowest width the page draws is 3600 / 356 =
  10.11 sheet px, so a quarter step is the finest division of the grid that
  clears one and **12 px** is what a pair has to differ by. All three are
  recorded as near-matched pairs, the artwork's own 45 over 20 stays the
  catalog's only direction, and what the upper bar's abutting the masthead does
  to the bracket is recorded too - it reads as the dark band's lower lip, and
  the row where the two meet is a grey. No bar moved; widening one is left as a
  design decision with the arithmetic beside it.
  `tools/test-set-composition-bands-browser.mjs` reads the floor back off the
  record, derives it from the grid and the page's narrowest column, and
  measures every set's pair at that width.

## [1.0.0-alpha.1.23.0]

Three queued items: the export command's publishable destination moved to the
gitignored `images/`, the **JS Versions** subject landed as two sheets in an
eighth set composition, and five more JavaScript subjects were proposed and
queued. A minor on both counts that move - a changed default on the command
line, and a new entry in the public `SET_COMPOSITIONS` record - and no document
model, theme, layout or output format moved. The catalog grows from 63 sheets to
65 and the `javascript` category gains its ninth group and its first `read`
sheets.

### Changed

- **A publishable render goes to `images/<id>/sheet.<ext>` rather than beside
  its own `sheet.json`.** The rule existed because the social recipe globs the
  working tree for `**/*.{jpg,webp}` and drafts a post for every new match, so
  whatever lands where a render lands is a thing somebody may publish. What
  changed is that there is now one such place: `/images/` is in `.gitignore`, so
  a render is never committed and is made again from `sheet.json` whenever it is
  wanted, while the recipe still finds it because it globs the tree rather than
  asking git what is tracked. The run that posts a sheet every morning has
  passed `--out images/<id>/` since 2026.12.04 to move the render off the old
  default, which left the default naming a *second* publishable path for the
  same sheet - untracked, outside `.gitignore`, and one the recipe would draft a
  second post from the moment a caller forgot the flag. Nothing that consumed
  the default loses a path: the only caller was already writing to the new one.
- **`--out` is unchanged and still obeyed**, and `sheet.webp`, `sheet.png`,
  `sheet.jpg` and `sheet.svg` stay reserved names inside a cheatsheet folder, so
  `--out <that folder>` still works and `node tools/build-manifest.mjs --check`
  still passes a render there by name rather than reporting it as a stray. An
  unpublishable render still goes to `.tmp/`, and a `--document` render still
  goes there whether it is publishable or not, because it has no catalog slug to
  be published under.
- **The destination rule is stated in five places and all five moved together**:
  the header of `tools/cheatsheet.mjs`, its `--help`, the `destinationFor`
  documentation, `CONTRIBUTING.md` and `CHEATSHEET.md` with `docs/cheatsheet.html`
  beside it. `tools/test-cheatsheet-cli.mjs` holds the new path twice - once on
  `destinationFor` directly, and once end to end through `--dry-run --json`,
  which is what the item's acceptance asked for - and asserts the old path is
  *not* what comes back, so a rule that merely gained a prefix somewhere would
  still fail.

### Added

- **The JS Versions cheatsheets, at `javascript/versions/`**, as two `read`
  sheets: **ES2015 and What It Replaced**, which sets each ES5 form beside the
  2015 one that replaced it, and **Yearly Additions**, one release per section
  from ES2016 to ES2024. A version comparison is a table rather than a
  demonstration, so neither payload is injected into the page. What the page
  shows a reader of a `read` sheet in place of a run is queued by the
  2026.12.07 UI/UX override, because today it shows nothing: `selectExample` in
  `index.html` branches on `run` and on `embed` and fetches no other kind's
  payload.
- **`read` in the `javascript` category, carried by the declared kind.**
  `tools/build-manifest.mjs` detects a `.js` payload as `run`, so a sheet whose
  payload is JavaScript the page should show rather than run says
  `"kind": "read"` in its own document; a declared kind wins over the detected
  one and `read` beside a browser script raises no contradiction. Both payloads
  open by saying they are read rather than run, for a reason of their own: the
  ES2015 one holds lines that are deliberately the old form, and the yearly one
  holds sections that need a runtime new enough to have shipped them.
- **`javascript-versions`, the eighth set composition** - periwinkle on umber,
  with the follow line leading the type scale. Its full record is under **Set
  compositions** in `DESIGN_LANGUAGE.md`: the palette and every ratio, the
  scale, the grid, the display stack, the masthead lockup, the follow line's
  inset, the footer and the panel's freedom.
  - **The follow line leads the scale, and the title is last of the three
    display runs**, which is an ordering no set has taken. A `read` sheet's
    subject is the source on it, so the head recedes and the one display run
    with work left to do at the foot of the sheet is the line that says where to
    read more. The scale spans 112 to 154 and its four caps sit an eighth of the
    anchor apart at every step, which is the only even scale on record.
  - **One inset moved, and promoting the follow line is the whole of why.** At
    the artwork's own six steps from the mark square the tagline measures
    2797.27 px in the 2736 px its region leaves, so the composer stepped the run
    down to 150 and the set would have failed the clean-compose check every
    composed set has to pass. Four steps is the widest inset that draws it: five
    leaves 2784 px, 13.27 short, and four leaves 2832 and 34.73 px of slack.
  - **Both head bands give two steps and the code field takes all four**, which
    no composition before this one does - 46 steps against the sixth's 45 and the
    artwork's 42, the largest any set has been given. The rail is eight steps,
    the widest any set draws, with the three steps coming out of the panel and
    the right margin keeping the artwork's six. Both totals still hold at 75
    steps.
  - **The palette is the first warm ground**, an umber at 21.0 by CIE76 from the
    nearest ground drawn and 19.7 from the fifth's graphite, the only other
    neutral ground, with a periwinkle accent at 32.7 from the nearest accent.
    The accent reaches 2.43:1 on paper, so the `greenOnWhite` substitution is
    live as it is in every palette before it, at 6.52:1.
  - **The window is 20 to 28 rows**, measured by composing a probe at every
    length from twelve to thirty-four: at nineteen the 85% fill floor stops being
    reachable and at twenty-nine the lines fall to 69.98 px, under the 72 px
    spacing floor. That is the sixth set's window reached by different
    arithmetic - a code field a step taller, and half a step more padding at the
    deep end, which spends it. Both sheets are written at 24 rows and compose at
    83.16 to 86.95 px of spacing and 0.889 to 0.930 of fill, with nothing stepped
    down.
- **Five JavaScript subjects proposed and queued**, all five accepted: **JS
  Async** as four sheets, **JS Collections**, **JS Classes** and **JS Regular
  Expressions** as three each, and **JS Modules** as two. Each names the gap it
  fills and what it does not repeat, so none overlaps **JS Objects** on the
  object model or **JS Statements** on control flow.

### Fixed

- **The catalog-wide repaint measurement is re-read at 65 sheets.** The claim in
  `api/cheatsheet/contrast.mjs`, `DESIGN_LANGUAGE.md` and
  `tools/test-set-compositions.mjs` was measured over 63 sheets on 2026.12.06;
  composing all 65 on 2026.12.07 still gives 0 repaint notes, 0 runs of any
  set's accent on paper, and 24 runs of a set's `greenOnWhite`, every one of
  them in the four `markdown-writing` sheets by the Markdown route.
- **Two set-wide counts that go stale by arithmetic** were moved with the set:
  the JavaScript sets a mirror is read over, now six, and the right-hand sheets
  it reads, now 20 of the 44 JavaScript sheets plus 2 of the 4 markdown ones.

## [1.0.0-alpha.1.22.0]

Five findings from the colour method's own surfaces, queued by the 2026.12.05
UI/UX review. A minor: a new floor on the design language's public `FLOORS`, a
breakpoint moved on the app page, three set compositions drawing one bar
thicker, and three heading levels the documentation site had never sized. No
document model, theme, layout or command line surface moved, and four of the
seven compositions draw byte for byte as before. The variation report gains the
new floor beside the other three, so `tools/fixtures/sheet.variation.json` moved
by those two lines and the SVG and PNG pinned beside it did not move at all.

### Changed

- **The app page's row splits at its own measure, 1324px, rather than at
  768px.** The panel's 360px basis and a `space-4` gap come out of the measure
  before the sheet's column gets any, so a split row draws the sheet 424px
  narrower than a stacked one at the same viewport - which made widening the
  window shrink the drawing. Measured on 2026.12.05 in Chromium at 1:1 device
  pixels: a 760px viewport drew the sheet at 728px and its code at 13.78 page
  px, and 768px drew it at 344px and 6.51 page px, smaller even than the 358px
  a 390px phone gets, and it did not reach 728px again until about 1150px. The
  arithmetic holds at every width and not only at the step: stacked is
  `min(viewport less the gutter, 900)` and split is the viewport less 424, and
  the two are equal at 1324 and nowhere below it. Each column now takes its own
  measure while stacked - `min(100%, 360px)` and `min(100%, 900px)` - so the
  panel does not hand `select { width: 100% }` a 1257px control at 1323px and
  the sheet still ends exactly where its own column ends at every width. Both
  caps resolve to 100% under about 392px, so nothing on a phone changed.
- **The two rules that stayed at 767px are the phone's**, not the row's: the
  tools panel's tighter padding, justified at 375px, and the demo frame's 832px
  height, justified at the 288px frame. The frame is below the row at either
  width, so neither figure moved.
- **`FLOORS.accentOnPaper`, a floor on how thin an accent shape crossing the
  white body may be drawn.** 20 sheet pixels, which is the artwork's own lower
  flanking bar and therefore the thinnest the record has ever drawn on paper.
  The accent is deliberately under both contrast floors there so that
  `greenOnWhite` stays live, so what the shapes owe a reader is thickness
  rather than contrast. The page draws a 3600px sheet in whatever its column
  leaves, so at the narrowest width the suite draws one - a 390px phone, where
  the artwork is 356px inside a 358px box - a quarter step is 1.19 device
  pixels. Measured off a raster on 2026.12.05, all three compositions drawing a
  quarter step lost the colour: `javascript-dom`'s lower pair rastered
  `#D8ECFA` at 1.21:1 against the azure's 2.28, `javascript-elements`' at 1.65
  against 1.85 and `javascript-statements`' upper at 1.51 against 2.43.
- **Those three bars are drawn at the floor instead**, each keeping the `y` the
  record gives it so the edge it brackets the title with is where it was: the
  fourth composition is a matched pair at the floor, the fifth is the floor over
  a half step, and the sixth a half step over the floor. All five pairs on
  record stay distinct and every set keeps its own direction. At the floor they
  read as the eleven read, because it is the eleven's figure.
- **The documentation site sizes `h4` to `h6`.** They took the brand green and
  nothing else, so the user agent drew them at 16px, 13.28px and 10.72px - an
  `h4` exactly the body size, an `h5` and `h6` smaller than both the 16px prose
  and the 14px menu group labels, each with symmetric 21 to 25px margins so it
  sat equidistant from the text above and below instead of belonging to what
  follows. The scale continues instead: its steps halve, 32 to 24 to 20 to 18,
  and then meet the 16px body size, which is the floor because a heading set
  smaller than its own prose is not a heading - so the last two steps are a
  pixel each and `h6` is the body size. Line heights carry on toward the body's
  1.6, and the margin pair stops at a `space-2` over a `space-1`.

### Fixed

- **The dark theme's note about its own greens.** `docs/docs.css` recorded that
  the accent "leaves the headings the only green on the page". It does not: the
  dark `--text-secondary` `#9EBEA7` is CIELCh hue 152 at chroma 17.3 and sits
  18.4 from `#4CAF50`, nearer than the accent's 29.9, and it draws `p.lead` and
  the footer - so the first two things a reader meets on a dark page are a
  saturated green heading and a quiet green paragraph. On light the order is the
  other way, `#414566` being a violet-blue 39.1 away. The token is kept and the
  note corrected: `#9EBEA7` is the record's own **Sage**, drawn on the sheets as
  well, and every token the two stylesheets share carries the app page's value
  by rule, so moving it on one page would give that half a theme of its own to
  settle which green is nearest a third. Neither green misses a floor.
- **The accent's distance from the green is 29.9, not 30.0.** Both records
  carried 30.0, measured before anything here could compute a CIEDE2000. It is
  29.946 - 30.0 at two decimals, 29.9 at the one the record writes.
- **What `readableInk` actually guards.** `contrast.mjs` described it as what
  turns the sheets' green into `greenOnWhite` on a light ground, and composing
  all 63 catalog sheets on 2026.12.06 gives 0 repaint notes and no run of any
  set's accent asked for on the white ground. The 24 runs of a set's
  `greenOnWhite` a reader does see, all four `markdown-writing` sheets, get
  there because `markdownInks` names it outright for inline code, the list
  markers and links. Both files now say which route is which, and that
  `readableInk` is the guard for a set that puts its accent on the white body,
  which none does yet.

### Added

- **A case that walks the viewport from 320px to 1400px** with a sheet chosen
  and asserts the drawn width of `#curCheatSheet` never decreases, in
  `tools/test-page-structure-browser.mjs`. It fails at the 767 to 768 step on
  the old breakpoint. The scan beside it asked where the row changes shape,
  which a correct breakpoint and a costly one look identical under.
- **A case per composition holding every accent shape on the white body to the
  floor**, in `tools/test-set-composition-bands-browser.mjs`, read off the real
  page at the narrow width rather than computed from the sheet's own figures.
- **CIEDE2000, held to the Sharma, Wu and Dalal (2005) test data**, in
  `tools/test-docs-site.mjs`, with cases that measure every neighbour figure in
  the record's new ordering table and every figure in the stylesheet's dark
  comment from the tokens beside them. The repository's only colour difference
  before this was a CIE76 in the bands suite, a different metric, so the
  CIEDE2000 figures in both records were quoted rather than measured.
- **Cases for the heading scale**, holding every level to a size, a line height
  and a step margin pair, no level under the body size, the six descending, and
  the whole scale against the table in `DESIGN_LANGUAGE.md`.
- **A case composing a document that puts a set's accent on the paper**, in
  `tools/test-set-compositions.mjs`, asserting the repaint note names both
  colours and that the drawn element and the measured pairing carry the
  substituted ink. Every other hold on `readableInk` is a direct call.
- **The record**, in `DESIGN_LANGUAGE.md`: **The accent's drawn thickness** with
  the readings, the floor and what a sub-two-pixel bar does to the pixel grid;
  the heading scale table and the green's neighbour ordering per theme under
  **The documentation site**; which of the two routes carries `greenOnWhite` to
  paper; the new floors row; and the app page's breakpoint wherever it was
  stated as 768px.

## [1.0.0-alpha.1.21.2]

The demo walk drives the two observers a button cannot reach. A patch: one
addition to one test file, and the record beside it. No demo changed, nothing a
caller writes against moved, and every sheet composes byte for byte as before.

**Element Observers** teaches three observers and two of them answer the
reader's hand rather than a control - an `IntersectionObserver` rooted at its
scrolling strip, which reports once half its panel is inside it, and a
`ResizeObserver` reading `entry.contentRect` as the box's own grabber is
dragged. Nothing in `tools/` drove either: the walk collected
`button:not(dialog button)` and pressed those, and `scroller`, `ResizeObserver`,
`IntersectionObserver`, `resize` and `mouse.` matched nothing in the folder at
all. So a change to the threshold, the `contentRect` read, the `resize` rule or
the class the crossing toggles would have left all 46 cases green with two
thirds of what that sheet teaches broken - the fault the walk's own header was
written about, one step further in: there the demos were never opened, here they
were opened and the half a mouse reaches was never touched.

### Changed

- **The walk steps what a reader scrolls and drags what a reader resizes.** A
  tenth claim, beside the filling pass at the foot of the narration walk and on
  a frame loaded fresh after it, because `#stop` disconnects all three observers
  and the filling pass presses it. The crossing has to write a line **and** leave
  something in the frame drawn differently, since those are the two halves of an
  observer's answer and a class that stopped toggling takes only the second. The
  drag has to write a line naming a figure, narrow the element, report figures
  that fall with it, and end on a figure the element's **content** box measures -
  which is what `entry.contentRect` carries - with the border box named in the
  failure beside it, because the two differ by the padding and the border and a
  figure matching the wrong one is the whole of the diagnosis.
- **The targets are found by computed style, not by id**, so a new demo offering
  a gesture is covered by being written rather than by editing the walk: a
  scroll container is an `overflow-y` of `auto` or `scroll` with content taller
  than its box, and a resizable element is a `resize` of anything but `none`
  under an `overflow` that lets it take effect. The log panel is excluded by
  name - it scrolls once it is full, and it is the thing read rather than a
  thing driven. Fourteen of the fifteen demos offer neither and are skipped, and
  the reading is taken on a demo at rest: `#list` is bounded with
  `overflow: auto`, so a list the filling pass has grown answers to the scroll
  container rule itself with nothing rooted at it.
- **Two traps are written down rather than left to be found again.** An
  IntersectionObserver fires on a crossing and not on a position, so the strip is
  stepped 8px at a time instead of having a `scrollTop` written straight to the
  target, which can carry the whole element past the root between two frames; and
  a sandboxed frame answers `null` for `window.frameElement`, so the drag's
  origin is the frame's own `boundingBox()` taken on the page, in page
  coordinates. Both cost a run on 2026.12.01, and both read as the page
  reporting nothing.
- **A guard keeps the pass from falling silent.** A gesture found by style can
  stop being found - take `resize: horizontal` off `#box` and the drag asserts
  nothing - so one case holds that each gesture was found somewhere in the
  catalog. Counting demos would be the wrong guard, as it is for the catalog test
  at the head of the file: one is the right answer today and zero is the right
  answer for a catalog that teaches no observer by gesture.
- **The record:** **Fit the frame** in `CONTRIBUTING.md` carries what the pass
  drives, how its targets are found, the guard, and the one thing none of it
  pins. The two heights in its table are unchanged - the presses are still the
  tallest each demo reaches, and the gestures are reported beside them as
  diagnostics: the strip crosses in two steps wide and four narrow, and the box
  goes from 370px to 248px across wide and 146px to 98px narrow.
- **The observer's `root` is not pinned by any of this, and cannot be.** Dropping
  `root: document.querySelector("#scroller")` was measured as changing nothing:
  an IntersectionObserver clips its target against every scrolling ancestor
  whether or not one is named as the root, and the strip is such an ancestor, so
  the crossing fires at the same position and the suite reports identical
  figures. The option still earns its place in what the sheet teaches and would
  matter the moment the strip stopped clipping, but it is not a thing a test
  observes from outside. **Fit the frame** says so, so a green suite is not read
  as having checked it.

## [1.0.0-alpha.1.21.1]

The **Element Observers** demo fits the frame once its own log panel is full. A
patch: one declaration in one demo, the check that reaches the state it was
missing, and the record restated. Nothing a caller writes against moves, and
every sheet composes byte for byte as before.

`pre` in that demo declared `max-height: 10rem` under the default content-box
rule, so the 0.75rem of padding and the 1px border were added to it and the
panel was drawn 186px - 26px of height nobody had declared. `#add` writes a line
to the panel and a row to the list on every press, and with both of them at
their caps the demo reached 686px in the 670px the wide frame gives it. Neither
bound overflows alone: ten lines written straight into the panel with one row in
the list is inside the box, and the list at its cap with a two-line panel is the
622px the record already held, so the 16px was the two together.

### Fixed

- **`box-sizing: border-box` on the demo's log panel**, so the declared 10rem
  cap is the height the panel is drawn at: 660px, 10px of slack, with the
  panel's cap and the list's bound left exactly as they read.

### Changed

- **The demo walk reaches a filled panel.** `tools/test-demo-pages-browser.mjs`
  empties the log panel before each press, which is what makes a line in it that
  press's line - and is why two rounds could never leave the panel holding more
  than one press's lines. A filling pass now presses every control again with
  the panel left as it stood, on a freshly loaded frame after both rounds, and a
  control that writes a line per press until the panel stops growing, holding
  each press to leaving the document no taller than the frame. It runs after the
  rounds so a press cannot take away the count crossing 1 that the walk reads,
  and on a fresh frame because `#stop` disconnects the observers the panel the
  pass fills is written by.
- **The suite reports the figure the record keeps.** Each demo's case emits a
  diagnostic per box naming the tallest the document reached and the slack it
  left, against the box the page gives a demo rather than the two pixels larger
  one the harness frames at, so the table in **Fit the frame** is read off a run
  rather than measured by hand.
- **The record:** **Fit the frame** in `CONTRIBUTING.md` carries the re-read
  figures for all fifteen demos, the method that produced them, and why two
  presses was not every state. `element-observers` still sets the wide height,
  at 660px against the 622px two presses read.

## [1.0.0-alpha.1.21.0]

A third category, `markdown`, titled **Writing Markdown**, and its first set:
four sheets drawn in the `markdown-writing` composition, the first set drawn in
a composition shape. A minor version, because the catalog and the published
surface gained what a reader and a caller meet: a category, four sheets and a
seventh composition. Every sheet drawn before it composes byte for byte as
before.

**The set shows what a region can carry.** Each sheet is drawn in shape C with
its regions set as Markdown, so the opening paragraph, the column the full
height under the masthead and the footnotes are Markdown texts drawn by
napkin-sketch's Markdown Flow, beside the same marks as source in the code
panel: headings and emphasis, lists and tables, code and links, front matter.

### Added

- **The `markdown` category,** `markdown/meta.json`, with its design language
  `DESIGN_LANGUAGE-markdown.md`, measured from the composed asset as the
  `html-css` one is, and what the category adds: its sets drawn in a shape
  with Markdown regions, a `.md` payload that is the example, how highlight.js
  reads Markdown into the six roles, and the per-line roles a line falls back
  to.
- **Four sheets,** `headings-and-emphasis`, `lists-and-tables`,
  `code-and-links` and `front-matter`, each 15 rows, `kind: read`, the rail
  alternating from the left.
- **The `markdown-writing` composition, citron on pine, set in Markdown,** in
  shape C with Markdown regions: the first green ground, a citron accent with
  an olive substitution on paper at 6.28:1, a head of 112 to 140, the narrowest
  of any set, title bars six steps long so a title of the set fits shape C's
  band at the scale's cap, and a panel window of 13 to 17 rows. Recorded under
  **Set compositions** in `DESIGN_LANGUAGE.md`.
- **`tools/markdown-line-roles.mjs`** and **`tools/test-sheet-markdown-roles.mjs`**:
  the per-line rule, and every sheet of the category held to it, with the
  record's table read against the rule.

### Changed

- **The set checks read a set drawn in a shape.** A Markdown region's own fit
  is not a run giving way, so `tools/test-set-compositions.mjs` and the bands
  browser file read past exactly those notes for such a set and still fail on
  every other. The bands file reads shape C's title band as it is drawn: the
  far pair of hairlines only, and the title between the column and the far bar.
  The set check composes with the reader loaded, as the page does.
- **The rail check reads every set but `html-css`,** so the new set is held to
  its turns: 21 sheets draw their rail on the right, 2 of them this set's.
- **The record:** **Composition shapes** says one set is drawn in a shape, and
  `CONTRIBUTING.md` carries the set's window and the category's arrival.

## [1.0.0-alpha.1.20.0]

A composition shape's text regions can be set as Markdown, drawn by
napkin-sketch's Markdown Flow. A minor version, because the published surface
gained what a caller writes against: `shaped(record, name, { markdown: true })`,
the reference compositions `shape-a-markdown` to `shape-c-markdown`, an
`infoList` that may be one Markdown text, and a `markdown` field in the report
of a composition that sets Markdown. No catalog sheet changes: every one, and
the eight plain shape fixtures, compose byte for byte as before, and
`SET_COMPOSITIONS` gains no entry.

**Drawn whole and placed.** The drawing surface has no Markdown text element,
so a region's Markdown is drawn by `drawMarkdown` at the region's width and
placed in the region as a vector, the way the masthead mark is. The words stay
text, one run per styled stretch.

### Added

- **Markdown regions,** in `api/cheatsheet/markdown.mjs`.
  - **Fitted like a plain region:** the size steps down from the lead-in's role
    until the page Markdown Flow sets fits the region, never under the display
    floor; footnotes start at the floor. A list given as items keeps the plain
    list's rule of two lines an item. A region still over at the floor is
    reported and not placed, since a placed drawing is not clipped.
  - **Measured in the sheet's face,** bold on a bold table of its own, so a
    strong run leaves no gap after it. Drawn in Chromium, two runs of one line
    meet within 0.14 px of where the face put the second.
  - **Inked from the theme:** text and headings in `heading`, inline code, list
    markers and links in `greenOnWhite`, the heading rule in `green`, a code
    block on `navy` in the six syntax roles. Each pairing is measured into the
    report's contrast.
  - **Waits for its reader:** Markdown Flow comes from the entry
    `prepareAccents` loads, and a region composed before it lands is noted and
    not drawn. The page already redraws when it lands.
- **`SHEET_BOLD_FACE`**, the stack's bold advances and pairs, read by
  `tools/measure-font-widths.mjs`, which now measures the bold weight beside
  the families and emits both tables.
- **Six fixtures,** `fixtures/shapes/shape-*-markdown.*.json`: shapes A to C on
  each side, shape C's list one Markdown text with headings, a list, a code
  block and a table.
- **`tools/test-sheet-markdown.mjs`**, for the record's choice, the fitting,
  the item rule, the overflow, the inks under two palettes, text kept as text,
  the measure, the wait, and the plain regions unchanged. The shapes browser
  file draws the six in Chromium and holds every run to its page and paper and
  every seam to its pair's kerning.

### Changed

- **`infoList` may be one Markdown text** where the composition's regions take
  Markdown. Its refusals are reworded, since the field is now items or a text.
- **The record:** **Markdown regions** under **Composition shapes** in
  `DESIGN_LANGUAGE.md`, the document fields in `CONTRIBUTING.md` and
  `docs/cheatsheet.html`, and the fixtures' `README.md`.

## [1.0.0-alpha.1.19.1]

The drawing surface is vendored at napkin-sketch `1.2.0`, the release with the
expanded Markdown Flow. A patch rather than a minor, because nothing this
repository publishes changed: every catalog sheet and every shape fixture draws
byte for byte what it drew at `1.1.0`, the coloured code panels included, and
no sheet sets prose through the flow yet.

### Changed

- **`api/napkin-sketch/` is `1.2.0`,** written by `napkin-sketch vendor` from
  the registry's tarball, the same four parts as before. `VENDOR.json` records
  the package as its source and carries the registry's SHA-512, and
  `VENDOR-CHECK.mjs` finds its 21 files matching. Eight chunks were replaced
  by eight under new names; the notices it carries are the same four.
- **What a page loads, re-measured.** The first paint is still four files,
  134,042 bytes and 51,700 gzipped (2.1% more). A reader who draws a sheet
  ends up with twelve files, 1,002,480 bytes and 347,057 gzipped (1.6% more).
  `napkin-sketch vendor --list` gives `markdown` 333.5 KB gzipped,
  `graphic-design` 50.6 KB and `main` 271.5 KB.
- **The records follow the pin:** the version in `README.md`,
  `docs/drawing-surface.html` and `tools/test-vendored-surface.mjs`, the
  weights under **Depend on the `napkin-sketch` Package** in `TODO.md`, and
  the figures four code comments quote.

## [1.0.0-alpha.1.19.0]

Composition shapes C and D land beside A and B, along with the rule for how a
new language category draws from all four. A minor version, because the
published surface gained what a caller writes against: `openingParagraph` and
`footnotes` in both document shapes, the reference compositions `shape-c` and
`shape-d`, and a `centre` a layout's centred slot may name. As before, no
catalog sheet changes and `SET_COMPOSITIONS` gains no entry.

**Shape C runs the list the full height.** Its column starts at the foot of the
masthead and runs to the divider, so the title band gives it a side. The two
bars on that side are not drawn, because the column frames the band there, and
the title and the subtitle centre between the column and the far bars: a 2064
px measure, where the recorded band's is 2544.

**Shape D draws no new region.** It sets the masthead's mark before the
wordmark, and the footer's mark square takes the rail's side. On the left the
strip is placed as it always is. On the right the sheet draws its footer,
because the strip's mark is baked into its left end and a reflected raster
would reverse its words.

### Added

- **Shape C.**
  - **Its bands:** an opening paragraph in an 8 step band off the top of the
    code band, under the lead-in, and numbered footnotes in a 6 step band off
    its foot. Both are set on the paper in the panel's column.
  - **The footnotes sit at the display floor**, the 48 px cap no display run
    goes under. Fitted down from the lead-in like the rest, a short note set
    larger than the paragraph that opens the sheet.
  - **The fixtures** set the title at 141, the subtitle at 90, the opening at
    62, the list at 60, the code at 50 and the footnotes at 48, which is the
    order a reader is meant to take them in.
- **Shape D**, with the lockup about the same centre either way round. The
  fixtures start it at 495 px, the mark there and the wordmark at 1252.
- **`openingParagraph` and `footnotes`** in `api/cheatsheet/document.mjs`. An
  opening is a non-empty run of prose, and footnotes are one to four non-empty
  notes. A footnote carries its number, set in the same ink.
- **The rule.** The first set of a new language category draws from the four
  shapes, adding design and data elements as it needs them, and each later set
  in that category applies the element changes: the rail's side, the list's
  side, the masthead's order and the mark's side. It is recorded under **Set
  compositions** and **Composition shapes** in `DESIGN_LANGUAGE.md`, in two
  sections of `CONTRIBUTING.md`, under **Conventions for every item in this
  section** in `TODO.md`, and on `docs/adding-to-the-catalog.html`.
- **Four fixtures**, `shape-c` and `shape-d` on each side, which brings
  `fixtures/shapes/` to eight. Four cases in `tools/test-sheet-shapes.mjs` cover
  C's fields and refusal, C's column and title band on both sides and its
  collapse, C's two bands, and D's lockup, footer and refusal.
  `tools/test-sheet-shapes-browser.mjs` now draws all eight with the page's
  brand assets and reads every region, D's lockup order and D's footer back.

### Changed

- **Lists and prose share one setter each.** The info list and the footnotes
  are set by one routine, and the info paragraph and the opening by another,
  so the four regions fit their caps and report their notes the same way.
- **A refusal lists the shapes that would draw a region** as a sentence lists
  them: "A, B or C".
- **The records.** **Composition shapes** in `DESIGN_LANGUAGE.md` records C and
  D with every figure. `CONTRIBUTING.md` and `docs/cheatsheet.html` document
  the two new fields.

## [1.0.0-alpha.1.18.0]

A composition can now be drawn in a **shape**: text regions beside the code
panel, which a document fills. Two shapes land here, A and B, with the two
document fields their regions draw. A minor version, because the published
surface gained what a caller writes against: `infoList` and `infoParagraph` in
both document shapes, the reference compositions `shape-a` and `shape-b`, and
`shaped`, `SHAPES` and `SHAPE_REGIONS` in the barrel. No catalog sheet changes,
and `SET_COMPOSITIONS` gains no entry: no set is drawn in a shape until one is,
and every sheet in no shape draws exactly what it drew.

**The composition names the shape, and the document carries the data.** That is
the division the panel already makes, a code band in the record and code in the
document, so the two are held against each other before anything is drawn:

- **Absent data collapses.** A region whose data a document leaves out is not
  drawn, and the panel takes its room back.
- **Data with nowhere to go is refused.** A document carrying data its
  composition has no region for is refused, with a message naming the
  composition and the shapes that would draw it.

Dropping the data would compose a sheet that looks finished and says less than
its document does.

### Added

- **Shape A, an info list on the rail's side.**
  - **The column:** the list's paper is 17 steps wide and the rail's colour
    pads it a step on every side, so the rail's column is 19 steps and the
    panel gives up the 14 it took.
  - **The items:** they are set in the heading ink at the lead-in's role,
    stepped down to one cap at which every item takes at most two lines and the
    list fits. A square marker sits before each.
- **Shape B, A and a paragraph under the panel.** The paragraph band is 10
  steps taken off the code band's foot, in the rail's colour. The paper inside
  it meets the rail's column on the rail's side and keeps a step's pad on the
  others. The prose wraps at spaces and is fitted the same way.
- **Both regions follow the rail.** They are placed against the divisions, so a
  right-hand sheet reflects them with the columns: the mirror
  `1.0.0-alpha.1.17.0` added carries them with no code of their own.
- **`infoList` and `infoParagraph`** in `api/cheatsheet/document.mjs`. A list is
  one to eight non-empty phrases, and a paragraph is a non-empty string.
  `api/cheatsheet/shapes.mjs` holds the shapes, their geometry and
  `drawnShape`, which resolves a record against what a document fills.
- **Four fixtures under `fixtures/shapes/`**, one per shape per side, a pair
  differing only in `rail`, with a README. They set their four list items as
  eight lines at a 60 px cap and their paragraph as three lines at a 62 px cap,
  `#414143` on `#FFFFFF` at 10.18:1.
- **`tools/test-sheet-shapes.mjs`**, twelve cases:
  - the two fields and their refusals;
  - the refusal by composition and by layout, and the reference shapes;
  - each region's geometry, the collapse, and the mirror;
  - every line of every region inside its paper, at one cap, over its floor;
  - the fixtures as a set.

  **`tools/test-sheet-shapes-browser.mjs`** draws the four fixtures in a real
  engine and reads every line back with `getBBox`.

### Changed

- **`compositionNamed` resolves the reference shapes** after the sets, and its
  refusal lists both. A catalog sheet naming a shape is still refused, because
  `tools/test-set-compositions.mjs` holds every catalog sheet to a set.
- **The records.** **Composition shapes** in `DESIGN_LANGUAGE.md` records both
  shapes, every figure their regions are drawn to, the collapse, the refusal
  and the mirror. `CONTRIBUTING.md` documents the two fields with the document
  shapes and lists `fixtures/shapes/` with the other fixtures.
  `docs/cheatsheet.html` says the same.

## [1.0.0-alpha.1.17.0]

A sheet document may name the side its rail is drawn on. Every JavaScript set
now alternates its rail sheet by sheet, so a set laid out on a profile grid
varies within itself as well as against the sets beside it. A minor version,
because the published surface gained something a caller can write against:
`rail`, a new optional field of both document shapes, which `composeSheet`
draws and the schema validates. Every sheet that names no side draws exactly
what it drew, down to the element, and the seventeen `html-css` sheets name
none.

**Only the columns move.** A right-hand sheet draws its composition's three
divisions reflected across the canvas: the rail down the right trim, the column
the record calls the right margin at the left trim, and the panel between them
at its own width. The lead-in is placed against the panel rather than against
the spine, so it comes along. The masthead, the title band and its four bars,
the divider, the footer's mark square and the follow line stay where they are,
which is what keeps a right-hand sheet the same set as the left-hand one
beside it.

### Added

- **`rail` in the document model**, `"left"` or `"right"`, in the compact shape
  and the formal one. Leaving it out is the recorded left, and any other value
  is refused by name. `RAIL_SIDES` in `api/cheatsheet/document.mjs` is the list,
  so the document model still imports nothing but its validator.
- **`railed(language, side)` in `api/cheatsheet/layout.mjs`**, which mirrors a
  design language's columns once and returns the language itself for the left.
  Each set composition carries its right-hand side, the mirrored record and
  the layout it derives, as `right`, and `sideOf` in
  `api/cheatsheet/compositions.mjs` resolves a document's side. A theme laid
  over a right-hand sheet repaints it without moving the rail back, and a
  `layout` option is still drawn exactly as given.
- **`"rail": "right"` on 19 of the 42 JavaScript sheets**, every second sheet
  of each set in catalog order: 5 of the arrays set, 4 of `javascript-general`,
  3 of `javascript-elements`, 4 of `javascript-statements` and 3 of
  `javascript-dom`.
- **Six cases.**
  - `tools/test-set-compositions.mjs` reads every JavaScript set in catalog
    order, fails a sheet whose side is not its turn, and fails any other sheet
    that names a side.
  - `tools/test-sheet-models.mjs` holds the field in both shapes. It also
    holds that the left is the record's own objects, that the mirror moves the
    columns and nothing else, and that a right-hand document draws its rail on
    the right through the page's own path.
  - `tools/test-set-composition-browser.mjs` draws all 19 right-hand sheets in
    a real engine, arrays included. Each is checked against its set's first,
    left-hand sheet: the rail at the right trim, the panel reflected at its own
    width, the lead-in at the same inset from the panel, and every unmoved slot
    on the same box.

### Changed

- **The lead-in is placed against the panel.** `layoutFor` derives it from the
  panel's near edge and fits it to the panel's width. On every composition the
  columns tile and the panel starts where the spine ends, so every left-hand
  sheet's lead-in is at the same `x` and measure as before.
- **The browser suites read each sheet's side.**
  `tools/test-set-composition-browser.mjs` and
  `tools/test-set-composition-bands-browser.mjs` hold a right-hand rail to the
  right trim and its panel to stopping where the rail begins. Every left-hand
  assertion is as it was.
- **The records state both sides.** **Composition regions** in
  `DESIGN_LANGUAGE.md` says a sheet may draw the measured divisions reflected,
  and what does and does not move with them. **Set compositions** says a set's
  sheets alternate, which ones take the right, and why each sheet names its
  own side. `CONTRIBUTING.md` documents the field with the two document shapes
  and in the steps for adding a sheet, and says a new set's sheets alternate.
  `docs/cheatsheet.html` and `docs/adding-to-the-catalog.html` say the same.

## [1.0.0-alpha.1.16.6]

The app page's example list opens below its control rather than upward over
the heading and the instructions. A patch rather than a minor, because nothing
was added to the published surface: the catalog, the API and the two controls
are what they were, both placeholders and the `disabled` on the first
included. What moved is the order of three things in the first column.

**The list could not be styled, so the page made room for it.** A native
select's list is drawn by the browser. The engine opens it below the control
when it fits there, or when there is more room below than above, and upward
otherwise. Chromium and Firefox draw twenty rows before it scrolls. Measured as
a listbox of the control's own options, that is 422px in Chromium, 458px in
Firefox and 377px in WebKit. With the steps above the controls, the example
control sat 392px down a 1280x900 viewport. Once a `run` sheet was chosen, the
console guidance appeared above the row and pushed it further, leaving 366px
below it against 498px above. So the second time a reader opened it, the list
went up.

### Changed

- **The controls lead the instructions panel.** The two labelled controls come
  first and the Instructions heading and its steps follow them, and the
  console guidance sits under the panel rather than above the row. The example
  control's top moves from 355px to 254px at 1280x900, and choosing a sheet no
  longer moves it. At every 900px tall viewport, at 375x812 and at 390x844, the
  room below it is larger than the whole list in all three engines. At 390x664
  the room below is larger than the room above, so the list opens downward and
  scrolls in the space it has.
- **The record states the room.** **Layout** in `DESIGN_LANGUAGE.md` gives
  the list heights and the room at each viewport, and the gaps
  `tools/test-theme-rendering-browser.mjs` holds to the 8px step are named in
  the new order.

### Added

- **`the example list has room to open below its control`** in
  `tools/test-page-structure-browser.mjs` reads every viewport that suite
  drives, in both layouts, before and after a sheet is chosen. It holds the
  room below the control against the room above it everywhere, and against the
  list's own height wherever the viewport is tall enough for the whole list.

### Fixed

- **Two figures in Layout.** The record put the sheet's cap at 600px and the
  page at 1024px. `index.html` has capped them at 900px and 1324px since the
  sheet's cap was raised.

## [1.0.0-alpha.1.16.5]

The documentation site draws its headings and its menu's group labels in the
brand green, its links in an accent of their own, and its menu's head as a
block. A patch rather than a minor, because nothing was added to the published
surface. The API, the catalog and the app page are untouched, and the thirteen
pages under `docs/` carry exactly the markup they carried. What changed is
`docs/docs.css`, the record it reads from, and one table on the cheatsheet
page.

**The green moved from the links to the headings.** On the dark theme the
documentation drew its links, its menu entries and its focus ring in the
mark's green, and its headings in the body ink, so a heading was found by size
alone. It now gives the green to the headings and the group labels, as a token
of its own. The links take a pale accent that sits 30.0 from that green by
CIEDE2000, so the two never compete.

### Added

- **`--brand-green`** in `docs/docs.css`, drawn by `h1` to `h6` and
  `nav.menu p.menu-group`: `#4CAF50` on dark at 7.08:1, and `#2E7534` on light
  at 5.33:1. The light value is the mark's green darkened, because `#4CAF50`
  reaches only 2.62:1 on the off white page.
- **The menu's head as a block.** `p.menu-title` is drawn inverted, in the page
  ground on a block of the body ink at 18.53:1, with a brand green rail a step
  wide down its left edge and `--radius` at its corners. It reads as the sheets'
  title band at the size of a menu, in the fixed column and in the block below
  the breakpoint alike. No markup changed, so the thirteen pages' menus are
  still byte for byte the same.
- **Nine pairs in `tools/test-docs-site.mjs`**, each held in both themes: a
  heading, a group label and the brand green on the code surface; the menu's
  title on its block, the block's edge and its rail. Two new cases go with them:
  one reads the documentation site's own token values against its record
  table, and one holds every heading level and the group labels to the token.

### Changed

- **`--accent` on the documentation site** is `#DCE4DE` on dark at 15.17:1 and
  `#2D3A31` on light at 11.23:1, the same hue and saturation at the mirrored
  lightness. It is the one shared token name the documentation draws in values
  of its own. The app page keeps the green it frames its sheets in, so
  `tools/test-docs-site.mjs` no longer holds `--accent` equal across the two
  stylesheets, and reads it against the record instead.
- **The Palette table on the cheatsheet page** lists the documentation's link
  and heading colours beside the app page's.
- **The documentation site** in `DESIGN_LANGUAGE.md` records both tokens, every
  pairing they imply on both grounds in both themes, the reason the two halves
  of the site differ in one token, and the menu's head. `CONTRIBUTING.md` says
  which shared token the documentation draws in values of its own.

### Fixed

- **The menu's measured heights.** The record put the menu below the breakpoint
  at 500px and its entries stacked at 820px. Measured at 390x844 they are 527px
  with the new head, and 873px stacked. The heights before the head was added
  were 511px and 857px, so the first figure was stale before this change.

## [1.0.0-alpha.1.16.4]

The **General JavaScript Overview**, **JS Dates**, **JS Elements** and **JS
Math** sheets are drawn in their new palettes, which completes the four chosen
together in `1.0.0-alpha.1.16.3`. A patch rather than a minor, because nothing
was added to the published surface: `SET_COMPOSITIONS` still holds six entries,
every sheet still names the composition it named, and only the colour two
compositions draw in moved.

**The four now read as one repository.** Rendered side by side with an arrays
sheet in the recorded composition, they share dark cool grounds between 193
and 238 degrees on white paper. Their accents alternate hot and cool in the
order the sets were drawn: amber, cyan, coral and azure. Each panel is built
across its accent, and no ink is a yellow or a pink. The masthead logo's navy
panel now reads as part of the ground on `javascript-general` and
`javascript-dom`, whose grounds sit 5.9 and 7.9 from `#000133` by CIEDE2000.

### Changed

- **`javascript-general` is amber on navy**, retitled from amber on indigo.
  The ground moves from an indigo at 257 degrees to `#18193E`, a navy at 238
  that sits 5.9 from the brand rasters' navy by CIEDE2000. The accent becomes
  `#E9AC4C`, a slightly less saturated amber at 2.01:1 on paper, with its
  substitution `#8A5210` at 6.37:1 and its display ink `#27283F` at 14.37:1.
  The panel's pink string becomes a mint, and its number becomes a lavender.
  The four coloured inks spread over 9.12 to 11.87:1, with the closest pair 19.2
  apart by CIEDE2000.
- **`javascript-elements` keeps its ground, its accent and five of its inks.**
  Read against the colour guide, the one thing it broke was a pink string ink.
  That ink becomes `#BDB8FF`, a periwinkle at 9.18:1.
- **The cross-references move with the figures.** The `javascript-statements`
  and `javascript-dom` records name the third's amber at 2.01:1 now, as the
  `javascript-elements` record does. The `elements` code comment states its
  panels' row count rather than a ranking.

## [1.0.0-alpha.1.16.3]

The **JS Statements** and **JS DOM** sets are drawn in new palettes, chosen with
the `html-css-style-color-guide` skill alongside `graphic-designer`, the method
`1.0.0-alpha.1.16.2` recorded. All four composed palettes were chosen together,
against the published site's tokens and against each other; these are the
first two applied, and the other two follow. A patch rather than a minor,
because nothing was added to the published surface: `SET_COMPOSITIONS` still
holds six entries, every sheet still names the composition it named, and only
the colour each composition draws in moved.

**Why these two first.** Read against the guide, `javascript-dom` broke three
of its rules: a ground at a pink hue, a bright pink accent, and an identifier
ink that read pink. `javascript-statements` broke two: a fully saturated violet accent,
and a number ink that read yellow. The sixth composition's four coloured inks
also sat at one lightness, within a tenth of a ratio of one another, so hue
alone told them apart.

### Changed

- **`javascript-statements` is coral on graphite**, retitled from violet on
  graphite. The accent `#F28A6E` is a coral at 13 degrees, short of full
  saturation, on a graphite ground `#1B1F29` with a blue cast at 223 degrees.
  Its substitution on paper is `#A3361F` at 6.76:1, and its display ink is
  `#282C36` at 13.96:1. The panel is built across the accent: a salmon
  identifier, an aqua keyword, a lime string and a lavender number, spread over
  9.64 to 12.24:1. Its closest pair of the six inks is 20.0 apart by CIEDE2000.
- **`javascript-dom` is azure on midnight**, retitled from rose on mulberry.
  The accent `#66B3EB` sits at 205 degrees on a midnight ground `#0A1A33`. That
  ground is within 7.9 by CIEDE2000 of the `#000133` the masthead logo and the
  footer's mark square are baked on, so both read on a ground close to their
  own. Its substitution on paper is `#1F5F9A` at 6.64:1, and its display ink is
  `#1F2A3E` at 14.39:1. The panel's coloured inks now spread over 8.77 to
  12.48:1, where they sat at 10.94 to 11.04:1: a sky identifier, an apricot
  keyword, a mint string and a salmon number. Its closest pair is 19.2 apart.
- **Both records move with their code.** Each set's section under **Set
  compositions** in `DESIGN_LANGUAGE.md` carries the new palette, every
  measured ratio, the new title and the accent word wherever the record says
  what the accent draws. `tools/test-set-compositions.mjs` reads the two
  against each other.

## [1.0.0-alpha.1.16.2]

The published site and a new set now choose colour by a recorded method rather
than by eye. A colour added to or changed on the site, in `index.html` or
`docs/docs.css`, is chosen with the `html-css-style-color-guide` skill and then
held to its floor by the suite that already measures that stylesheet, and a new
set's palette is chosen with the same skill alongside `graphic-designer`. A
patch rather than a minor, because nothing was added to the published surface:
the catalog still holds 59 cheatsheets in two categories, `SET_COMPOSITIONS`
still holds six entries drawing exactly what they drew before, and no token on
the site moved.

**The method was read against the site before it was recorded.** Every token
the two stylesheets declare was read against each of the guide's rules - the
grounds, the text inks, the place of hot colours, the 60-30-10 split, gradients
and contrast - and none needed to move. The guide's 60-30-10 names a hot
accent, and the site keeps the mark's green in that role, because its palette
is sampled from `mark.png`. Measuring every pairing again for the reading found
three ratios in the record 0.01 off, which are corrected here.

### Added

- **The site's colour method.** **The documentation site** in
  `DESIGN_LANGUAGE.md` states that a colour on either half of the site is
  chosen with the colour guide, written into the record with its measured
  ratio, and only then put in the stylesheet, where `tools/test-contrast.mjs`
  or `tools/test-docs-site.mjs` holds it to its floor. A table beside it reads
  the tokens as they stood on 2026.12.01 against each of the guide's rules.
  **A colour goes in the record before it goes in the stylesheet** in
  `CONTRIBUTING.md` names the skill for the same choice.
- **A new set's colour method.** **Set compositions** in `DESIGN_LANGUAGE.md`
  states that the colour half of a new set's composition is chosen with the
  colour guide alongside `graphic-designer`, against the site's tokens and the
  sets already drawn, and how the guide's rules map onto a sheet: its ground
  rules bind the ground and the paper, its text rules every ink set on them, and
  its 60-30-10 split is the ground, the panel and the accent. **A new set names
  the composition it is drawn in** in `CONTRIBUTING.md` says the same where a
  contributor meets the set rules. No floor moves: a palette still clears
  `assertReadable` before it is recorded.

### Fixed

- **Three code surface ratios in The documentation site.** `#020433` on
  `#EEEEF1` is 16.98:1 rather than 16.99:1, `#414566` on `#EEEEF1` is 8.00:1
  rather than 7.99:1, and `#9EBEA7` on `#0A0C44` is 9.03:1 rather than 9.04:1,
  by the WCAG formula `tools/test-docs-site.mjs` measures with. The comment
  beside `--code` in `docs/docs.css` carried the first and is corrected with
  it. All three clear their floors at either figure, which is why no check saw
  them.

## [1.0.0-alpha.1.16.1]

The UI/UX review of `1.0.0-alpha.1.16.0` read the six **JS DOM** demos a reader
presses rather than the sheets that describe them, and filed four defects. All
four are here, and none of them is in the API: three are in the demo pages the
catalog frames and one is in the catalog page itself. A patch rather than a
minor, because nothing was added to the published surface - the catalog still
holds 59 cheatsheets in two categories, and `SET_COMPOSITIONS` still holds six
entries drawing exactly what they drew before.

**What the four have in common is that the whole suite was green over every one
of them.** Forty-nine test files, 1,542 cases, pressed those controls, measured
those frames and read those records on the day they landed. So each fix below
carries the check that would have caught it, and the three new claims under
**Added** are written as claims about any demo rather than about these ones.

**One of those claims then found a fifth, in a demo nobody had asked about.**
`element-observers` has been in the catalog since 2026.10.26 and sits exactly on
the wide frame's inner height with no slack at all, and its `#add` control
appends a row to a list that nothing bounded - so two presses put it 22px over.
It is fixed here, because a check that is switched off for the one demo it
catches is not a check. The two records this version corrects, in
`CONTRIBUTING.md` and `DESIGN_LANGUAGE.md`, are listed with the code.

### Fixed

- **The two scripted popover controls keep their own answers.** In
  `javascript/dom/dialogs-and-popovers/demo/index.html`, `#pop` and `#toggle`
  each cleared the panel and wrote three lines naming the popover API they had
  just called, and both were then overwritten by the `toggle` listener that
  reports for the declarative `popovertarget` button below them. The demo tried
  to hold that listener off with a `scripted` flag raised around the call and
  lowered in a `finally`, and a flag cannot do it: a popover's `toggle` event is
  queued rather than dispatched during `showPopover`, so it arrives after the
  call has returned and after the flag is already down. Read at 0, 60, 200, 600
  and 1500 ms, both controls left only the listener's two lines, so
  `the popover attribute reads "auto"`, `open now: true`, `toggled on: true` and
  `toggled off: false` were written and never seen. What survives the queue is
  the press, which is over before the event lands, so the listener now reads
  which control was pressed and stands down for those two. The declarative
  button's own two lines are exactly what they were, which is the point of the
  sheet.
- **Forms and Validity fits the frame the page gives it, with every control
  pressed.** The narrow frame is 288 by 832 with a 1px border under a
  border-box rule, so a demo gets 286 by 830. `#send` took the document to
  858px, 28px over, which put `valid as sent: true` - the last line of the
  submit's own answer - below the fold of the thing that had just answered;
  `#data` took it to 836px. The room came out of the demo rather than out of the
  frame, whose height is one decision for all fifteen demos: the opening
  paragraph goes from four lines to three, and three panel lines lose a line
  each. It now reaches 790px at its tallest, 40px inside the box.
- **Element Observers bounds the list its own control grows.** `#add` appends an
  `li` to `#list` on every press, which is what the demo's MutationObserver is
  there to report, and nothing capped the list - so the document grew 24px per
  press with no limit. In the wide box the demo already stood at exactly 670px,
  the whole of what the frame gives it, so two presses put it 22px over and any
  number of presses puts it as far over as the reader likes. `#list` now carries
  `max-height` and `overflow: auto`, which is what `#log` in the same demo has
  carried from the start for the same reason: it is the one panel here that
  appends rather than clearing. Its opening paragraph goes from four lines to
  two as well, so the demo reads 622px at its tallest rather than sitting on the
  limit. Nothing about the three observers changes, and the list still grows -
  it scrolls inside its own box past two rows, as the log does past its own
  height.

- **The sixth composition's rail no longer claims the mark square's width.**
  `SIXTH_COLUMNS` in `api/cheatsheet/compositions.mjs` set the `javascript-dom`
  rail to six steps on the grounds that this is "the mark square's own width",
  so that "the left edge of the sheet [is] one column from the top of the code
  field to the bottom of the footer". The rail draws 288px and the square the
  footer lockup draws measures about 390px - the 799 by 81 strip is scaled into
  the 3312 by 336 footer slot every composition sizes - so the left edge steps
  about 100px outward where the two meet, and no rail of whole steps matches
  390 in any case. The rail is unchanged, at the six steps the panel and the
  listing's inset are set against; what goes is the claim, in the header and in
  the set's record in `DESIGN_LANGUAGE.md`, which
  `tools/test-set-compositions.mjs` reads against each other.
  `MARK_SQUARE.width` is left at `STEP * 6`: `layout.mjs` and two compositions
  build the follow line from it, so raising it would move that line on every
  sheet of several sets to change a slot that draws nothing a reader sees.
- **The catalog's demo note names no capability only some demos reach.**
  `p.demo-note` in `index.html` read "storage and the clipboard are refused
  inside it", which was true of the five `html-apis` demos it was written for,
  two of which reach those two. Thirteen of the fifteen demos in the catalog now
  touch neither, so on those thirteen a reader was told to expect a refusal the
  demo had nothing to refuse. It is still one sentence of markup for the whole
  catalog, which is the decision its own comment records - the frame has no
  origin of its own, so anything needing one is refused inside it and reported
  rather than failing quietly.
- **The record's demo heights are read with the controls pressed, twice.**
  **Fit the frame** in `CONTRIBUTING.md` recorded 753px narrow for the four **JS
  Elements** demos and 775px for the six **JS DOM** ones, and both were read at
  rest - the one state a demo is never in while a reader is using it, since a
  panel holding three wrapped answers is taller than an empty one and a control
  that appends leaves it taller again on the second press. Read at the page's own
  boxes of 734 by 670 and 286 by 830, each control pressed twice, the figures are
  523px wide and 817px narrow for **JS Elements**, 561px and 819px for **JS
  DOM**, and 622px and 744px for the five of `html-apis`. All fifteen are inside
  the two frame heights; `element-observers` still sets the wide one and **Text
  and Templates** now sets the narrow one, where the record had
  `element-observers` setting both. The section also records the two pixels the
  frame's border takes off each dimension, which nothing had stated, and the rule
  that a control which appends to the document is bounded by its own demo.

### Added

- **Nothing takes a control's own lines away from it.** The narration walk in
  `tools/test-demo-pages-browser.mjs` reads the panel twice per press: once at
  the end of the click's own dispatch, from a bubble-phase listener at the
  window, and once when the press has settled. What the control wrote for itself
  has to still be there in the second reading. That is the popover defect stated
  without naming a demo - anything a page listens to that is queued rather than
  dispatched, a `toggle`, a `close`, a mutation record, can clear the panel after
  the control has finished writing and leave it answering for a control nobody
  pressed - and both existing walks were green over it, because a press that
  leaves somebody else's lines has still written a line, in the accent, with
  nothing thrown. An `async` handler leaves the first reading empty and is held
  to nothing, which is correct: it had not written anything yet.
- **Nothing scrolls inside the box the page gives the frame.** After every press,
  at both of `FRAME_BOXES`, the document is no taller than the viewport the
  frame hands it. The header of that constant has said "nothing should scroll
  inside either" since the narrow box landed and left it to the record; the
  record was measured by hand and at rest. The same header now also records that
  the harness frames two pixels larger each way than the page does, since its
  frame carries no border.
- **The demo note's wording is held.** `tools/test-page-structure.mjs` reads the
  note out of `index.html` and holds it to the claim that is true of every demo
  while refusing the named capabilities. It is in the source-text file rather
  than the browser one so that it runs on a bare clone, where Playwright is
  absent and every browser case skips.

## [1.0.0-alpha.1.16.0]

The next content item of **New Cheatsheets** `->` **JavaScript**: **JS DOM** at
`javascript/dom/` as six cheatsheets, all of them `kind: embed`, so each one
ships a `demo/index.html` the page frames and a reader presses. The catalog goes
from 53 cheatsheets in two categories to 59. The record correction and the check
below under **Fixed** were written on 2026.11.28 and held for the next version
that moved; this is it, and they ship with it.

A minor rather than a patch, for the reason `1.0.0-alpha.1.15.0`,
`1.0.0-alpha.1.14.0` and `1.0.0-alpha.1.13.0` were: a batch is a **set**, and
the repository is maintained under a standing rule that every new set is drawn
in a design of its own rather than in the one the set before it used. So there
is a sixth entry in `SET_COMPOSITIONS` - `javascript-dom`, rose on mulberry -
and it is published surface in the same sense the three before it were: a caller
naming that id in a document gets that design.

**A batch is a set whether it holds one subject or two**, which is the one thing
this release settles that none of the three before it could. Each of those took
two subjects at once, so two looked like the shape of a batch; this is a single
subject of six sheets, and it is still one set under one composition. What makes
a batch is the run of work rather than the number of subjects in it.

### Fixed

- **The `javascript-elements` record no longer ranks its own panels.** The
  palette section of **javascript-elements: cyan on slate, receding masthead**
  in `DESIGN_LANGUAGE.md` closed *"the panels of this set are the longest of the
  three at 24 rows each"*, and the ranking was false on either reading of it. By
  rows, the nine sheets of `javascript-general` are 25 and 26 against this set's
  24; by panel height, both sets' code bands are 43 steps, so the figure was a
  tie rather than a maximum. The clause now states this set's own length without
  ranking it, which is what the fifth set's record already does; the third set's
  record states no row count at all. The figure was always right and is kept;
  every table in the section is untouched.

### Added

- **The record's row counts are read back off the sheets that carry them.**
  `tools/test-set-compositions.mjs` holds a second claim that is not a figure in
  a table, for the reason it already holds the accent word: a sentence can be
  wrong while every table either side of it is right, and nothing read a
  sentence. Each composed set's record section is scanned for its own row count,
  in the two forms the record states it in, and for a count it attributes to
  another set by the order that set was drawn in - *the third set's run 25 to
  26 and the fourth's 24* - and every figure is compared with the `code` length
  of the documents the set actually holds. Window arithmetic and type scale
  spans are figures of the same shape and are read out by clause, so neither is
  mistaken for a row count. Two guards keep it from passing on nothing: at
  least two composed sets must state their own count, and at least one record
  must compare with another set's, so a record reworded past either pattern
  fails rather than reporting counts it never read.
- **`javascript-dom`, the sixth set composition: rose on mulberry, the wordmark
  last.** Its own palette, type scale, grid and panel freedom, recorded in full
  under **Set compositions** in `DESIGN_LANGUAGE.md` with the measured contrast
  ratio of every pairing. The accent is a rose at 2.15:1 on paper, so the
  substitution is live as it is in all four palettes before it - `#B01E46` is
  that rose darkened to 6.73:1. **The four accents already on record are what
  chose it**: they sit at 34, 122, 176 and 263 degrees of hue, which cuts the
  wheel into arcs of 88, 54, 87 and 131 degrees, so the widest gap the
  repository had left itself was the one from the violet round to the amber and
  `#FF8FAB` at 345 degrees is inside it, 82 degrees past the violet and 49 short
  of the amber. The ground is a mulberry carrying that rose's own cast.
- **The four coloured panel inks are a square on the wheel at one lightness.**
  The accent at 345 degrees and the three hues ninety degrees from it, each
  tuned until it reaches the same ratio on the ground: they come out at 10.94 to
  11.04:1, a span of a tenth, where the third's four coloured inks spread over
  10.47 to 13.61, the fourth's over 9.06 to 12.33 and the fifth's over 10.06 to
  13.93. So hue alone tells them apart and lightness tells nothing, which is
  what makes this panel read as one flat surface - the right reading for a
  sheet a reader opens a demo from, and the wrong one for a sheet a reader
  studies.
- **The title leads, the follow line is second and the wordmark is last.** Every
  cap is the lead-in's 112 at a stated factor - 1, 1.125, 1.25, 1.625 - so
  nothing in the scale is chosen. The recorded order is masthead, follow line,
  title, lead-in, and this is the first composition to put the brand wordmark
  *below* both of the other display runs: the title names the subject, the
  follow line carries the domain, and that leaves the wordmark as the one
  display run whose job another run on the same sheet is already doing. It is
  the second shortest scale of the five at the top, spanning 112 to 182, behind
  the fourth's 112 to 168.
- **The masthead gives three steps to the code field, which is the largest delta
  any composition has made.** A wordmark at 1.125 of the anchor is 126 px of cap
  in a band the artwork sized for 220, so eight steps still hold the 242 px
  lockup with paper either side; the heading band stays at the artwork's own
  fourteen, which no composed set before this one can say, and the code field
  reaches 45 steps. The rail widens to six steps - the mark square's own width -
  so the left edge of the sheet is one column from the top of the panel to the
  bottom of the footer. Every figure in `INSETS` is unmoved.
- **Six `embed` demos, each held to the nine claims a demo answers.** The
  controls of **Events and Listeners**, **Bubbling and Delegation**, **Forms and
  Validity**, **Text and Templates**, **Observing the Tree** and **Dialogs and
  Popovers** are each written to answer the same way however many times they are
  pressed - every one adds its own listeners, fires its own events and takes the
  listeners off again - which is what `tools/test-demo-pages-browser.mjs` reads
  when it presses each control twice at each of the frame's two widths. The six
  reach 569 px wide and 775 px narrow at their tallest, inside the frame's 672
  and 832, so `element-observers` is still the demo those figures were measured
  from.

### Changed

- **The order the catalog teaches is extended by hand, as it has to be.** The
  `javascript` entry of the taught order in `tools/test-example-selection.mjs`
  carries the six new titles in the order their `meta.json` files give. The list
  is written out rather than derived on purpose - it is what pins the manifest's
  own `order` fields, which no fixture covers - so a batch that adds sheets adds
  its titles or the case fails.
- **Two code lines were rewritten rather than excused, and the reason is in the
  record.** `tools/test-sheet-accent-ink-browser.mjs` fails a line whose glyphs
  are drawn a page pixel from where an unsplit line would put them, and two of
  these six crossed it on the first writing: `const held = new
  AbortController();` at 1.030 px and `report(email.validity.typeMismatch,
  email.validity.valueMissing);` at 2.699. Both sit well inside every margin, so
  the width said nothing; what costs is a pair the face kerns across a run
  boundary, `" A"` at 55 units of the em and `"y."` at 74. **Where a new sheet
  meets it** is now written down under **JavaScript** in `TODO.md`, as the two
  shapes to write around rather than to measure afterwards.
- **`CONTRIBUTING.md` carries this set's line-count window and its treatment.**
  20 to 28 rows, the widest of the four composed sets, measured by composing a
  probe document at every length from fourteen rows to thirty-four and reading
  `variation.notes` rather than carried over from the set before it.

## [1.0.0-alpha.1.15.0]

The next two content items of **New Cheatsheets** `->` **JavaScript**, taken
together because they are one batch: **JS Statements** at
`javascript/statements/` as four cheatsheets, and **JS Objects** at
`javascript/objects/` as five. The catalog goes from 44 cheatsheets in two
categories to 53, and all nine are `kind: run`, so every output claim in them is
checked against what the example logs.

A minor rather than a patch, for the reason `1.0.0-alpha.1.14.0` and
`1.0.0-alpha.1.13.0` were: a batch is a **set**, and the repository is
maintained under a standing rule that every new set is drawn in a design of its
own rather than in the one the set before it used. So there is a fifth entry in
`SET_COMPOSITIONS` - `javascript-statements`, violet on graphite - and it is
published surface in the same sense the third and fourth were: a caller naming
that id in a document gets that design.

**The two checks the fourth set generalised were generalised correctly**, which
is the part of this release with nothing to report. `tools/test-set-compositions.mjs`
reached the fifth composition by its existence, read its whole record section, and
needed two lines: the count of sheets the set was drawn as, and the claim its
factors are chosen to make. Nothing in either file had to be widened.

### Added

- **`javascript-statements`, the fifth set composition: violet on graphite, the
  title second.** Its own palette, type scale, grid and panel freedom, recorded
  in full under **Set compositions** in `DESIGN_LANGUAGE.md` with the measured
  contrast ratio of every pairing. The accent is a violet at 2.54:1 on paper, so
  the substitution is live as it is in all three palettes before it - `#6B3FC4`
  is that violet darkened to 6.70:1. **It is not a fourth temperature.** The
  three sets before it divide the wheel by warmth - the recorded green its
  warm-neutral middle, the third's amber its warm end, the fourth's cyan its
  cool one - and there is no fourth end to go to, so this one takes the far side
  of the first: `#B98CFF` is where the recorded green's complement lands. The
  ground is a graphite carrying that violet's own cast, and the six panel inks
  are built across the accent rather than outward from it, the lowest of them
  reaching 6.03:1 against the 4.5:1 text floor.
- **The masthead leads and the title is second, which is the treatment.** Every
  cap is the lead-in's 112 at a stated factor - 1, 1.125, 1.375, 2 - so nothing
  in the scale is chosen; the title comes out at the artwork's own 154 as the
  arithmetic of sitting above a follow line at 1.125 and below a masthead at 2.
  The recorded order is masthead, follow line, title, lead-in, and this is the
  one reordering of it neither composed set before it makes: the brand stays
  where the artwork has it and the title is promoted past the follow line. It is
  also the widest of the four scales - 112 to 224, against the recorded 112 to
  220, the third's 112 to 196 and the fourth's 112 to 168 - so the two ends move
  apart where the fourth's move together.
- **A set may take a step rather than give one.** Both composed sets before this
  moved a step into the code field, so the direction looked like the rule. A
  wordmark at twice the anchor is 224 px of cap in a band the artwork sized for
  220, and a run that does not fit its band is a run stepped down - so the step
  goes to the masthead instead, the heading band gives it, and the code field
  stays at the artwork's own 42 steps. The rail comes in a step and the panel
  takes it, which makes this the smallest grid delta of the three: one step
  vertically and one horizontally, against the third's two and three and the
  fourth's one and two.
- **The lockup is centred in the band it was given**, at three and a half steps,
  which leaves 168 px of paper above it and 166 below. It is placed from its own
  top rather than from a baseline carried out of the record, as the third
  composition's is, and here that is unavoidable rather than tidy: this masthead
  is taller than the artwork's rather than shorter, so a baseline held at the
  recorded 353 would start 224 px of cap at 129 and climb towards the trim.
- **The footer needs nothing moved, and no inset moves at all.** `Follow along
  at practicing.xyz` measures 2288.68 px at this composition's 126 px cap, in
  the 2736 px the recorded footer leaves it, so it fits with 447 px to spare -
  where the same line at the artwork's own 154 measures 2797.27 and does not fit
  2736 at all. Every sheet of the first two sets carries a note saying it was
  stepped down to 150 to get in, and the fourth composition bought the room by
  taking four steps off the mark rather than six; this one is handed it by a
  follow line that is the smallest thing on the sheet after the lead-in. It is
  the first composition that leaves every figure in `INSETS` as the artwork has
  it.
- **The hairlines flanking the title are thin over thick**, which is the
  recorded pair inverted: a quarter step over a half, against 45 px over 20, so
  the weight gathers under the title rather than over it. Both bracket the title
  half a step above its ink and half a step below its baseline, so they move with
  it the way the display stack does, and at four steps long with a two step
  gutter the title's measure comes out at 3024 px - 19.6 times the 154 px cap
  where the artwork's 2544 is 18.0 times its 141, which is what a title promoted
  above the follow line needs.
- **Four cheatsheets under JS Statements** - *Conditionals*, *Loops*, *Jumps and
  Labels* and *Declarations and Blocks* - and **five under JS Objects** -
  *Making an Object*, *Reading and Writing*, *Keys and Values*, *Copying and
  Merging* and *Property Descriptors*. Control flow and the object model were
  deliberately kept out of **General JavaScript Overview**, so each is a subject
  of its own. All nine are `kind: run`: the 52 output claims across them are
  compared against what each example logs, and every line's syntax role is the
  one the `javascript` per-line rule gives it rather than one written by hand.
- **Every one of the nine is 22 rows, and the set is written in the middle of
  its window rather than at the top of it.** The window is 19 to 26 - at the
  step and a half end of this composition's top padding the 2016 px code field
  has 1872 px for the block, so 26 rows sit at 72.19 px of spacing and 27 fall
  under the 72 px floor, while nineteen is where two steps of padding leave 1824
  px and the 85% fill floor stops being reachable below that count. Measured on
  2026.11.27 the nine compose at 79.31 to 85.52 px of spacing - a span of 6.21
  px against the half step the set-wide check allows - and 0.850 to 0.917 of
  fill, with every title at the 154 px cap the scale names and no display run
  stepped down anywhere in the set.

### Changed

- **The catalog's taught order carries the two new groups.**
  `tools/test-example-selection.mjs` holds the order the page offers its
  examples in, group by group, and `javascript/statements/` and
  `javascript/objects/` are ordered sixth and seventh in the category by their
  own `meta.json`.
- **`CONTRIBUTING.md` names the fifth set's window and its treatment** where it
  tells a contributor to write a sheet to its set's line count and to add a
  `TREATMENT` entry for a new set, so neither list reads as though the fourth
  set were the last one.

## [1.0.0-alpha.1.14.2]

A demo's two tones carry the meaning a reader reads a line by - the accent
reports, the amber refuses - and nothing in the suite held a refusal to the
amber. The 28 cases over the nine demos were green with that question entirely
open.

A patch, for the reason `1.0.0-alpha.1.14.1` was one: what moves is the ground a
reader stands on. No published surface changes shape, no demo behaves
differently, and no sheet is drawn differently - the one line in the committed
catalog that names a clamp was already correct, and the fix is to the check that
could not see it.

### Added

- **A ninth claim a demo answers: a line that names the clamp is drawn as a
  refusal.** `READ_CLAIMS` in `tools/test-demo-pages-browser.mjs` now carries
  each line's tone beside its text, as `READ_LOG` beside it always has, and the
  narration walk holds every line matching `CLAMPED` to `REFUSED` rather than
  `REPORTED`. What was missing is that the two walks read a line's tone and its
  wording in different places and never together. The pressing pass collects
  `unreported` against both colours at once, so what it rules out is a line
  drawn in the body ink - a page writing into the panel from somewhere other
  than its own two reporters - and nothing about which of the two a given line
  should be. The narration walk reads what a line *says*, and takes a line
  naming the clamp as the excuse that lets a width the layout did not take pass
  both of its width claims. So that excuse was granted on wording alone, and a
  clamp reported in the accent - a refusal drawn as a report of a width that
  took - was green in all 28. The regex deciding what counts as naming the
  clamp, both colour constants and the tone reader were already in the file, so
  the claim adds no vocabulary; the assertion sits ahead of the two width claims
  it underwrites, because that is what makes their excuse honest. Measured
  against the defect by writing the line through `report`: it fails twice at the
  288px frame with *`grow press 1 says "asked for 256.00px and got 240.00px:
  max-width clamped it" in rgb(76, 174, 80) - a line naming the clamp is a
  refusal, so it is drawn in rgb(253, 200, 58) and not the accent rgb(76, 174,
  80)`*, and through `warn` as `#grow` in
  `javascript/elements/measuring-and-styling/demo/index.html` writes it the file
  is 28 of 28 again. That is the one line in the committed catalog the regex
  matches, and it is the clamp the narration walk excused on its first day.

### Changed

- **The brief now says what a new demo does with a refusal, not only that it
  reports one.** **Say only what the page did** in `CONTRIBUTING.md` carries the
  third claim the narration walk makes and a third thing that follows for a new
  demo: write the refusal through the demo's own `warn` rather than its
  `report`, so the line a reader reads as a refusal is one. The claim count
  moves from eight to nine where it is stated - the list at the head of
  `tools/test-demo-pages-browser.mjs`, the narration walk's own list further
  down it, and **New Cheatsheets** in `TODO.md`, which now names the tone beside
  the document as what a demo's lines are read against.

## [1.0.0-alpha.1.14.1]

Two of the four **JS Elements** demos printed a line the document did not bear
out, and the 19 cases over them were green because each pressed every control
once, at one width.

A patch, for the reason `1.0.0-alpha.1.13.2` was one: a reader was told
something untrue. No published surface moves, nothing a caller writes against
changes shape, and no sheet is drawn differently. What is new is that a demo's
log panel is now read against the document it describes, where before a line
was held only to existing, in one of the two tones, with nothing thrown.

### Fixed

- **"Grow, then measure" reported a width `max-width: 100%` had clamped away.**
  `#panel` in `javascript/elements/measuring-and-styling/demo/index.html` is
  `width: 17.5rem` with `max-width: 100%`, and `#grow` read the box, wrote
  sixteen pixels onto it and read it back. Once the write passed the body's
  content box the used width stopped following it, and because the next press
  read `before` off the clamped box, `before + 16` was the same figure every
  time: at a 390px viewport press 2 reported `width 296.00px then 308.00px`
  under `the write landed: "312px"`, and from press 3 it printed `width 308.00px
  then 308.00px` with the inline width stuck at `324px`, still closing on *each
  read after a write lays the page out again*. At 320px it was wrong on the
  first press. The control's lesson - read, write, read, and the second read
  cannot be served from the last layout - read as a demonstration that a write
  changes nothing. The next width is now asked for from the last value asked
  for rather than from the box just measured, and where the two part company the
  panel says so in the refusal amber: `asked for 254.00px and got 238.00px:
  max-width clamped it`. A clamp reported is worth more than a clamp avoided,
  since the used width not being the specified width is the same lesson one
  layer in and the reason a rect is being read there at all. Measured at all
  four widths the page frames the demo at, six presses each: no press reports a
  figure it did not measure, and `#restore` still recovers the panel.
- **"Insert markup" reported `2 child element`.** `#markup` in
  `javascript/elements/creating-and-inserting/demo/index.html` hardcoded the
  singular, so press 1 read `and holds 1 child element` and was right while
  press 2 read `and holds 2 child element` and press 3 `and holds 3 child
  element`. The noun is read off the count.

### Added

- **`tools/test-demo-pages-browser.mjs` presses twice, at both of the frame's
  widths, and reads the panel against the document.** The eighth claim a demo
  answers, and the first that is about what a press *said* rather than that it
  answered at all. Neither defect above was reachable from the two walks already
  there: both frame a demo at `736` by `672`, the wide layout's box, and press
  each control once. The file now carries both boxes the page produces - the
  wide one and `288` by `832`, which is the frame below the 768px breakpoint on
  the smallest phone the page is drawn for - with the box named in the harness
  route's query, so one route serves both and a request naming none still gets
  the wide layout the framed walk has always used. Each control is pressed twice
  at each box and held to two claims, neither of them about a particular demo:
  a width a line says landed is a width something in the document measures,
  within half a pixel, or a line says the write was clamped; and where one
  press's count is 1 and the next press's is not, the words after the figure
  have to have changed. The widths are read off whichever element bears an
  inline pixel width rather than off a selector the file names, and only off an
  element this press wrote, so a clamped width an earlier control left behind is
  not reported once per control after it. The count is read across two presses
  rather than against the document because `and holds 2 child element` reports
  the count the document holds: what was wrong was the agreement, and watching
  one line's count cross 1 is the only way to see that without a dictionary of
  every noun a demo might count. Against the two defects it fails with
  *`grow press 1 says "the write landed: \"256px\"", and nothing in the document
  measures 256px`* and *`markup reports "and holds 1 child element" then "and
  holds 2 child element", so the count went from 1 to 2 and "child" did not
  follow it`*, and with them fixed the file is 28 of 28. Two more page loads per
  demo, both in series and each closed, which took this file from 47s to 128s;
  the contention recorded further up it was pages open at once rather than a
  file's length, so what the rest of the suite sees is unchanged.

## [1.0.0-alpha.1.14.0]

The next two content items of **New Cheatsheets** `->` **JavaScript**, taken
together because they are one batch: **JS Elements** at `javascript/elements/`
as four cheatsheets, and **JS Math** at `javascript/math/` as three. The catalog
goes from 37 cheatsheets in two categories to 44, and the `javascript` category
carries its first `embed` payloads.

A minor rather than a patch, for the reason `1.0.0-alpha.1.13.0` was one: a
batch is a **set**, and the repository is maintained under a standing rule that
every new set is drawn in a design of its own rather than in the one the set
before it used. So there is a fourth entry in `SET_COMPOSITIONS` -
`javascript-elements`, cyan on slate - and it is published surface in the same
sense the third was: a caller naming that id in a document gets that design.

**Two of the three checks over a composition were the third composition's
rather than any composition's**, and a fourth set is what made that visible.
Neither was wrong about the third; both would have passed the fourth while
reading nothing of it, or failed it for being a different design. Both are now
generated per composed set.

### Added

- **`javascript-elements`, the fourth set composition: cyan on slate, receding
  masthead.** Its own palette, type scale, grid and panel freedom, recorded in
  full under **Set compositions** in `DESIGN_LANGUAGE.md` with the measured
  contrast ratio of every pairing. The accent is a cyan at 1.85:1 on paper, so
  the substitution is live as it is in both palettes before it - `#0A6B64` is
  that cyan darkened to 6.36:1. The ground is a slate of the accent's own
  temperature, which puts the three designs at three temperatures rather than
  three hues: the recorded green is the warm-neutral middle of the wheel, the
  third's amber its warm end, and this its cool one. The six panel inks are
  built outward from the accent rather than across it, the lowest of them
  reaching 6.39:1 against the 4.5:1 text floor.
- **The masthead recedes in its type scale, which is the treatment.** Every cap
  is the lead-in's 112 at a stated factor - 1, 1.25, 1.375, 1.5 - so nothing in
  the scale is chosen. The order is the artwork's own, masthead to lead-in, and
  what changes is the span: the recorded scale runs 112 to 220 and the third 112
  to 196, where this runs 112 to 168. The brand wordmark stops being the largest
  thing on the sheet by a margin, which is what a reference sheet wants - these
  are gone to for a call signature rather than read at a glance.
- **A wider rail, and one step more code field.** The rail takes two steps from
  the panel, to seven, and is the one region in this composition that gains
  anything: a reference sheet is read down its left edge. The heading band gives
  a step to the code field rather than taking two from the masthead as the third
  did, because a title below the follow line needs less room than the artwork's
  fourteen steps rather than more - so the masthead band, the divider, the
  footer and the right margin are all the artwork's, untouched.
- **The footer band does not move at all, and one inset does.** The follow line
  is set at the artwork's own 154 px cap, where the third sets it at 140, so it
  is the one run on the sheet with no room to give: six steps between the mark
  square and the follow line leaves 2736 px of measure, the line measures
  2797.27 at that cap, and every sheet of the first two sets carries a note
  saying it was stepped down to 150 to get in. This composition keeps the cap and buys the room - four steps
  off the mark rather than six, which is 2832 px and fits. Narrowing the mark
  square was the alternative and is the wrong one: the square is the footer's
  own link area, so a sheet whose follow line fitted would be a sheet whose
  brand was harder to press.
- **Four cheatsheets under JS Elements** - *Creating and Inserting*,
  *Attributes and Properties*, *Finding and Traversing* and *Measuring and
  Styling* - and **three under JS Math** - *Rounding and Precision*, *Random and
  Ranges* and *Powers and Logs*. The four are `kind: embed`, which this category
  had none of: each carries a `demo/index.html` a reader presses, held by
  `tools/test-demo-pages-browser.mjs` to the seven claims a demo answers,
  directly and again inside the sandbox the page frames one in. The three are
  `kind: run`, so every output claim in them is checked against what the example
  logs.
- **Every one of the seven is 24 rows, and the figure is the composition's.** At
  the widest top padding a seed may choose, this panel has 1776 px for the
  block: 24 rows sit at 74.6 px of spacing and 25 fall under the 72 px floor,
  while nineteen is the other end of the window, where the 85% fill floor stops
  being reachable. The seven compose at 74.34 to 76.01 px of spacing and 0.851 to
  0.870 of fill, with every title at the 140 px cap the scale names and no
  display run stepped down anywhere in the set.

### Changed

- **`tools/test-set-compositions.mjs` reads every composed set's record, not
  one set's.** It held a `THIRD` constant and every figure case read that one
  composition's section, so a fourth set arrived carrying a full record of its
  own that nothing read - the one state a record check must not reach, because
  the figures look held while the cases that are green are over the set before
  them. The composed sets are now derived from `SET_COMPOSITIONS` and the cases
  are generated per set, so a fifth reaches them by existing.
- **And it resolves each heading inside that set's own record section.** Two
  compositions head their palette table with the same words, so a heading looked
  up across the whole document finds the first: the fourth composition's palette
  would have been checked against the third's table and reported correct.
  Passing by reading the wrong half of a document is worse than failing, so the
  composition's section is found first, by the id and title it is headed with,
  and every figure is read within it.
- **`tools/test-set-composition-browser.mjs` reads the display order off the
  set's own scale.** It asserted that the title leads the wordmark, which is the
  third composition's treatment and not a property of a composition - so it
  failed the fourth for bringing its masthead down to second, which is that
  set's whole point. What generalises is that the drawn sizes follow the scale
  the set records, pairwise, which still catches a run stepped down to fit its
  measure or a scale that reached the page half applied.
- **A treatment is held per set rather than dropped.** The factors are the whole
  of why either composed composition exists, and a scale that lost its treatment
  would pass every figure in the table above it. So the record check carries one
  entry per composed set naming the claim that set's factors make, and a new set
  adds one: without it the case fails rather than passing a scale nothing states
  a treatment for. `CONTRIBUTING.md` and `docs/adding-to-the-catalog.html` say
  so where a contributor reads them.
- **The record's listing heading no longer counts the compositions.** It read
  *The three*, and it is the heading the record check finds that table by, so a
  count in it is a figure that goes stale in the one place where going stale
  also breaks the check. The table below it is what says how many there are.
- **The frame heights are recorded as measured from the five demos that set
  them, and a demo added since is measured against them.** `index.html` and
  `CONTRIBUTING.md` both read as though every committed demo had been measured
  for the figures, which was true of five and is not of nine. The four new ones
  reach 514 px wide and 753 px narrow at their tallest, both inside the 672 and
  832 the frame is fixed at, so `element-observers` is still the demo that set
  them and neither figure moves.

## [1.0.0-alpha.1.13.2]

The word `green` in the section that defines the amber set, and the reason
nothing in 47 cases over that section noticed it.

A patch, and for a plainer reason than the two before it: a reader of the
record was told the wrong colour for one sheet element. No published surface
moves, nothing a caller writes against changes shape, and no sheet is drawn
differently. What is new is that the record's prose is now read against the
composition, where before only its tables were.

### Fixed

- **The third composition's record calls its rail amber, which is the colour
  it is drawn in.** Under `### javascript-general: amber on indigo, titled` in
  `DESIGN_LANGUAGE.md`, the paragraph that divides the 75 steps closed on *"So
  the sheet is a narrower green rail beside a wider panel"*. The rail is the
  spine, the spine is painted the `green` role, and that role is `#F2A33C` in
  this composition - so the one sentence a reader of that section reaches for
  to know what the sheet looks like named the colour of a different set. The
  word is a carry-over: the paragraph was written by editing the recorded
  composition's, where the rail is `#4DAE51` and *green* is right. The role
  token keeps its name, since it is the accent slot rather than a claim about a
  hue, so `api/cheatsheet/compositions.mjs` and `api/cheatsheet/theme.mjs` are
  untouched and the palette table in the same section already gave the hex.

### Added

- **`tools/test-set-compositions.mjs` reads the record's prose where it says
  what the accent draws.** Every case in that file compares a figure against a
  table, which is why all 47 passed over a section whose palette table was
  right and whose paragraph was wrong: a table holds the hex and a paragraph
  holds the word, and nothing read the word. The new case takes each region of
  the record that has an accent of its own - everything above `## Set
  compositions` for the recorded composition, and each set composition's own
  record section - and holds every accent word the record attaches to a shape
  the accent fills, the rail or spine, the divider and the rules flanking the
  title, to that region's own accent. The word for a set composition comes from
  its title, which already states it; the recorded composition's is the palette
  role's own name, which is the one composition where the token and the colour
  are the same string. A backticked `green` is skipped, being the role every
  composition carries. The words it looks for are the accents the repository
  has, because a carry-over can only bring a word that is already one of them,
  and it asserts that both regions were matched, so a pattern gone stale
  against how the record words these sentences cannot report a clean record it
  never read. Against the sentence as it stood it fails with *`javascript-general:
  a green rail, where its accent is amber`*.

## [1.0.0-alpha.1.13.1]

The two faults the UI/UX tester found in `javascript-general` the day it
shipped, and the check that found them, promoted out of a working folder and
into the suite.

Both were differences between a figure and what an engine draws from it, which
is why `tools/test-set-compositions.mjs` passed 47 of 47 against a composition
that was collapsing its own title into its own subtitle on two of nine sheets.
That file reads the record against `DESIGN_LANGUAGE.md`, and the record was
right. A patch rather than a minor: no published surface moves, nothing a
caller writes against changes shape, and what is new is what the repository can
see when a set is composed.

### Fixed

- **A display run is stepped by the descender it has to clear, not by a flat
  step.** The three runs of the third composition's heading band are a stack,
  and each sat a `STEP` of 48 px under the baseline above it - a constant, where
  the thing it has to clear is a share of the cap above it. At that set's 196 px
  title cap a descender reaches 59.70 px, so whether a sheet's title collided
  with its own subtitle was decided by whether that title happened to carry a
  `g`, `y`, `p` or `j`. Measured off the raster at the sheet's own 3600 px, with
  each run drawn alone and scanned column by column, **Errors and Debugging**
  ran 8 px of descender into the ascenders below it over 14 columns and
  **Comparing Values** touched over 4; the seven that cleared did so by 18 to 46
  px against the recorded composition's 75 to 96. The gap is now the descent the
  run's own cap implies - the face's 219 unit descender over its 719 unit cap
  height, so 0.3046 of any cap - plus 0.2699 of that cap of clear paper, which
  is the narrower of the two clearances the recorded stack leaves below a display
  run and therefore the one the artwork proves is enough. 112.60 px under the
  title and 64.34 px under the subtitle, and the clearance now holds whatever a
  title says and whatever cap a later composition puts it at.
- **The heading band takes the two steps that stack needs, and the masthead pays
  for them.** The band was 13 steps and the stack now reaches 1135.05 px from a
  band starting at 432, so it is 15. The alternative was stepping the title down
  to fit, and all nine titles drawn at one cap is the treatment the set exists
  for. The masthead gives up two of its ten - it holds a 242 px lockup in what
  the artwork gives 528 - one to the heading band and one to the code field,
  which goes from 44 steps to 43. Both totals still hold at 75 steps, so the
  bands tile the canvas and the columns do. The masthead's lockup comes up half a
  step, to `2.5`, so the paper above and below it keeps very nearly the
  proportion it had: 120 px and 70 against 144 and 94. Where the steps came from
  was measured rather than chosen - at 42 steps of code field five of the nine
  set their lines at 68.8 to 71.6 px, under the 72 px floor the set's own panel
  freedom allows, and at 41 all nine do. The nine now measure 72.2 to 74.4 px of
  line spacing and 0.863 to 0.899 of panel fill, with nothing stepped down.
- **The footer slot's width is the brand strip's own aspect, not a column of the
  grid.** `placeBrand` draws every brand raster `xMidYMid meet`, so a slot whose
  aspect is wider than the strip's centres the strip and leaves bare paper down
  the trim. The slot was the canvas less a right margin this composition had
  narrowed from six steps to five, which widened it to 3360 x 336 against the
  799 x 81 strip's 9.8642 and stood the brand mark 22.81 px off the left trim -
  a notch of paper under a divider that runs 0 to 3600 and beside a rail that
  starts at 0, on all nine sheets. Sampled off the raster at (8, 3400) it read
  `#FFFFFF` on a sheet of this set against `#000133` on a recorded one. The width
  is now the strip's aspect at the band's height rounded **down** to the step,
  which comes to the same 3312 the recorded composition arrives at from its own
  six step margin and is why the artwork's footer sits flush. Down rather than
  nearest because the mark sits on the trim only while the slot is no wider in
  aspect than the strip. `footerLinkAreas` reads the same letterbox off the same
  slot, so the four footer links followed the strip and needed no change.

### Added

- **`tools/test-set-composition-browser.mjs`**, which composes every sheet
  naming a set composition in a real engine and measures what was drawn. Four
  claims per set: that no two display runs' ink shares a column, and that the
  record's own gaps clear the descent of the run above them; that a brand
  raster's drawn left edge sits on the trim with the divider and the rail; that
  the title leads the wordmark and every title of the set is drawn at one cap;
  and that the panel's top padding, leftmost inset and line spacing all stay
  inside the set's own `panelFreedom`. It takes its subjects from
  `cheatsheets.json` rather than from a list, so a new set reaches it by
  existing.
- **The ink is read off a raster, because the boxes cannot see a collision.**
  Each display run is serialised alone over the paper, rasterised at the sheet's
  own 3600 px and scanned for the topmost and bottommost inked row in all 3600
  columns, and the answer per pair is the narrowest gap in any column where both
  runs have ink. Neither `getBBox` nor `getExtentOfChar` can answer it: both
  report the face's full ascent and descent, so both said the title and the
  subtitle overlapped by the same 40.4 px on all nine sheets whatever words were
  set, and that constancy is the tell. Reverting either fix puts the case red
  with the figure the tester reported - 22.81 px of letterbox, and
  **Comparing Values** touching over 4 columns at x=1974.
- The record carries both in `DESIGN_LANGUAGE.md` under **javascript-general**:
  **The display stack, and the descender each gap clears**, and **The footer
  slot, which the strip's aspect sets**, each with the table of figures it was
  measured at. `CONTRIBUTING.md` and `docs/adding-to-the-catalog.html` name the
  second check beside the first, with what a new set finds out from it.

## [1.0.0-alpha.1.13.0]

The first two content items of **New Cheatsheets** `->` **JavaScript**, taken
together because they are one batch: **General JavaScript Overview** at
`javascript/general-javascript-overview/` as six cheatsheets, and **JS Dates**
at `javascript/dates/` as three. The catalog goes from 28 cheatsheets in two
categories to 37.

A minor rather than a patch, because nine new documents are not what is new
here. A batch is a **set**, and the repository is maintained under a standing
rule that every new set is drawn in a design of its own - its own layout, type
treatment and colour - rather than in the one the set before it used. There was
nowhere to put that: `composeSheet` took a theme and a layout from its
**caller**, and the two callers that matter pass neither, so a design could be
handed to one sheet from a command line and to no sheet from the page. A sheet
now names its composition in its own document and `api/cheatsheet/compositions.mjs`
is what the name resolves to, which is new published surface -
`SET_COMPOSITIONS`, `SET_COMPOSITION_IDS`, `compositionNamed` and
`compositionOf`, with `composition` added to both document shapes.

### Added

- **A document may name the set composition it is drawn in**, as `composition`,
  by the id `api/cheatsheet/compositions.mjs` records it under. `composeSheet`
  resolves it to that set's own theme and layout, so a sheet is drawn in its
  set's design wherever it is composed rather than wherever a caller remembered
  to pass one. **A document naming none is the recorded composition**, which is
  what the twenty-eight sheets written before this carry, and they still take
  the path they always took - the shared `SHEET_THEME` and `SHEET_LAYOUT`
  objects, not a fresh derivation of them.
- **An entry is a design language record, and its theme and layout are derived
  from it** by `themeFrom` and `layoutFor`, which is how `SHEET_THEME` and
  `SHEET_LAYOUT` are derived. A theme object beside a layout object was the
  obvious shape and the wrong one: a band moved in one and not the other is a
  row at the wrong height with the runs still placed against the old one. Held
  this way a composition cannot be internally inconsistent, because there is
  one statement of where that band is.
- **`javascript-general`, the third set composition: amber on indigo, titled.**
  Its own palette, type scale, grid and panel freedom, recorded in full under
  **Set compositions** in `DESIGN_LANGUAGE.md` with the measured contrast ratio
  of every pairing. The accent moves from the recorded green to an amber at
  2.08:1 on paper, which puts the substitution live for exactly the reason it is
  live in the recorded palette - `#8A4B06` is that amber darkened to 6.80:1 and
  `readableInk` swaps it in for any accent run set on white. The six panel inks
  are a tint of the accent and a tint of its complement either side of a
  near-white plain, the lowest of them reaching 6.23:1 against the 4.5:1 text
  floor.
- **The title leads its type scale, which is the treatment.** Every cap is the
  lead-in's 112 at a stated factor - 1, 1.25, 1.5, 1.75 - and every stem is that
  cap at the share the recorded role already carries, so nothing in the scale is
  chosen. The recorded scale is led by the masthead at 220 because artwork is
  read one sheet at a time; this set is read three to a row on a profile grid,
  where what has to carry at a thumbnail's size is which cheatsheet a tile is.
- **Six cheatsheets under General JavaScript Overview** - *Values and Types*,
  *Comparing Values*, *Functions and Scope*, *Strings and Templates*,
  *Destructuring* and *Errors and Debugging* - and **three under JS Dates** -
  *Making a Date*, *Reading a Date* and *Date Arithmetic*. All nine are
  `kind: run`, so each carries a payload a browser injects, and every output
  claim in every one of them is checked against what the example logs.
- **The dates sheets are written in UTC throughout**, which is the subject
  rather than a caution about the suite: a date is a count of milliseconds, and
  `Date.UTC`, `toISOString` and the UTC getters are the parts of the API that
  mean the same thing in every zone. The three claims that could only be made
  about the reader's own zone are marked as remarks instead of being made.
- **`cheatsheets.json` carries `composition` on an entry that names one**, for
  the reason it carries `seed`: it is a property of the document that decides
  what the picture looks like, so a reader of the catalog can see which set a
  sheet belongs to without opening nine files.
- **`tools/test-set-compositions.mjs`** reads the record and the module against
  each other - every colour, every measured ratio, every cap, every stem and
  both step tables - and holds the two rules the record states rather than
  measures: every composition carries the recorded floors, and a composition
  drawn after the mechanism landed is not one an earlier set already used. It
  also pins the count of sheets naming no composition at twenty-eight, so a new
  sheet that forgot the field fails rather than composing in a design another
  set already used.
- **`tools/test-javascript-sheet-roles.mjs`** holds every composed `javascript`
  sheet to the per-line role rule its own language fixes, which nothing was
  doing: `tools/test-sheet-syntax-roles.mjs` reads `html-css` only, and the rule
  belongs to a language rather than to a category. The eleven
  `javaScriptArrays` sheets are on record as the one exemption, with the figure
  that makes the case - against the rule they report 146 departures across 238
  non-blank lines, because they transcribe artwork that predates the mapping by
  a month.

### Changed

- **The panel's freedom is narrowed for the set, and that is where its
  consistency is bought.** The recorded ranges are what eleven hand composed
  sheets happened to span - a top padding anywhere from 37 to 152 px - and
  reproducing that span is right for reproducing the artwork and wrong for a
  batch meant to read as one set. Every bound of `javascript-general` is a
  multiple of the step and inside the recorded range, so it is a narrowing of
  what the artwork left free rather than a new freedom. Measured across the nine
  sheets: line spacing 73.1 to 76.0 px, panel fill 0.858 to 0.899, and not one
  display run stepped down.
- **A `theme` or `layout` option is laid over the set's rather than over the
  recorded one.** This is what makes an option and a composition compose rather
  than compete: a `--theme` naming one colour over a sheet of the third set
  moves that colour and leaves the other ten where that set put them. Laid over
  the recorded theme it would silently hand back the recorded palette for
  everything the caller did not name, which is the failure `composeSheet`
  refuses `options.language` to avoid, arriving by a different door.
- **The bars flanking the title are short, and that followed from the scale
  rather than being a second opinion about it.** A bar and the title's measure
  come out of the same 3600, so a longer bar is a narrower measure and a
  narrower measure is a title stepped down to fit it. The first draft had them
  at ten steps and every title of the set but two was stepped down from the 196
  cap the scale had just put at the top, one of them to 145 - the treatment and
  the geometry were arguing and the geometry was winning on every sheet. At five
  steps the measure is 2928 and nothing is stepped down anywhere in the set.

### Fixed

- **The code panel's ink is checked against the sheet's own six, not against one
  list.** `tools/test-sheet-accent-ink-browser.mjs` held every sheet in the
  catalog to the recorded palette, so the nine sheets of a set with a palette of
  its own reported six unknown inks each and the assertion named a colour drift
  that was the design. The palette is resolved per document now, and the
  coverage claim with it: every one of a composition's six has to be drawn by
  some sheet drawn in it, which is the claim that was being made about the
  catalog and is only ever true of a set. The recorded six it pins as literals
  are held against `SYNTAX` by a case of their own, so the pin cannot drift
  either.
- **Three lines of the new sheets were shortened rather than excused.**
  `Number.isInteger(total)` and `Number.isNaN(NaN)` inside a `console.log` with
  a trailing comment, and a ternary guard carrying `Number` three times, each
  drew a glyph more than a page pixel from where an unsplit line would put it -
  1.060, 1.039 and 1.046 px. The design language says the fix is to write fewer
  runs and never to raise the floor, so each was split or rewritten and all nine
  sheets now measure under it.

## [1.0.0-alpha.1.12.0]

Three items that each close the last open question of a section. Two of them are
what was left of **Dedicated cheatsheet website** `->` **Building on the API** -
the two formats a data file may also be written in, and the decision about where
a generated folder is published - and the third is the one open item of
**Cheatsheet Composition Language** `->` **The Composition Algorithm**, which is
how a new cheatsheet's picture is produced.

A minor rather than a patch, for the reason `1.0.0-alpha.1.11.0` was: there is
new published surface. `DATA_FORMATS`, `formatOf`, `readData` and
`WRAPPER_ELEMENTS` on the data route, `--format` on its command line, `--all` on
`tools/cheatsheet.mjs`, and `composeEach` and `reportOfAll` exported for it.

### Added

- **A data file may be written in XML or in HTML as well as JSON**, read from
  the file's extension or named with `--format`. The whole of what a format
  decides is *where a value is written*: a property is the same word in all
  three, means the same thing, takes the same values, and is reported with the
  same path in a finding. `readData` hands back one record whichever file it
  read, so the contract, the findings, the pages, the render, the manifest and
  the menu are still reached by one path - *the three formats read the same
  material into the same record*, *and therefore into the same pages*, and *a
  run reads xml and html, and writes the same folder the json writes* are the
  three cases that hold it, the last of them comparing the generated folders
  file by file rather than by count.
- **In the two markup formats the shape follows from what an attribute can
  hold**, which is what makes it a decision rather than a preference: a
  property that holds a list is an element carrying one child per item, and
  every other property is an attribute. A list of records has nowhere to go in
  an attribute and neither has markup. **The element one item of a list is
  written as is named by the contract too** - `entries` is `[ <entry>, ... ]`
  and `material` is `[ <block>, ... ]` - so `<entries>` holding `<entry>` is
  read off `DATA_PROPERTIES` rather than chosen beside it, which is the same
  reading `heading`, `group` and `name` already get from `COMMENT_PROPERTIES`.
  A value written the other way round is reported with the shape it should
  have had and the file is still read.
- **HTML is the one format where a block of material needs no escaping at
  all**, which is the reason it is worth having beside XML: a block *is*
  markup, so XML carries it escaped or in a CDATA section and HTML carries it
  exactly as written, trimmed at its ends and never re-indented. The markup
  inside a block is never scanned, so an `<entry>` in a code sample is a code
  sample - and in XML a CDATA section may hold the closing tag of the element
  holding it, which is what a cheatsheet about data files would carry and what
  an `indexOf` would have closed the block on.
- **The outermost element is the file itself and its name is the writer's**,
  since nothing in the contract names a file. HTML steps over `<html>`,
  `<head>` and `<body>` on the way to it, so a fragment and a whole page read
  identically; `<head>` is the one wrapper never descended into, or a page's
  `<title>` would be read as the file element.
- **`tools/cheatsheet.mjs --all` composes every cheatsheet in the catalog from
  its own `sheet.json`.** `--generate <slug>` has composed one through this
  layer since 2026.10.27 and `--check` has read all of them since the same day,
  but there was no way to *write* all of them - so the answer to how a new
  sheet's picture is produced was 28 invocations or a screenshot taken by hand,
  and for a catalog meant to grow from one category to ten that figure is what
  decides the cost of writing one sheet. It composes by the path a single
  `--generate` takes - `compose`, then `renderSubject`, with one settings object
  for the call - and *and composes each of them exactly as --generate of that
  slug would* holds the two together across the whole catalog rather than a
  sample. One sheet that cannot be composed is reported against its own id and
  the rest still run, the exit code saying some failed. `--out`, `--seed` and
  `--data-only` are refused with it rather than ranked: each means one sheet,
  and a batch has one of each per cheatsheet.
- **Where a generated folder is published is written down.** Both ways are
  supported and the default is decided by the route rather than by taste,
  because the two routes promise different things: a crawled site's folder is a
  section of that site - resolved under the site root, menu spliced into the
  site's own pages, carried URLs rewritten relative to it - and a data file
  site's folder is a site of its own, which is why `cheatsheet-menu.html` is
  written as its front door. Either may be published the other way on one
  condition, and the condition is checkable rather than advice: a generated page
  is self-contained - one stylesheet in its own head, one inline `<svg>` per
  cheatsheet, no script, and every link between generated pages a bare file name
  - so the only thing tying a folder to a host is a URL the source material
  carried, and those are the only references in the folder written with `../`.
  `grep -r '="\.\./' cheatsheets/` lists them, and an empty result means the
  folder can be served from anywhere. It is under **Where the generated folder
  is published** in `docs/generating-from-a-site.html`, and both tools' `--help`
  names it, which a case holds so the record and the pointers cannot come apart.

### Fixed

- **A record read out of a markup format is built on a null prototype**, which
  is the one place those two formats need care that `JSON.parse` does not:
  `JSON.parse` makes a `__proto__` key an ordinary own property, and assigning
  the same name onto an object literal sets that object's prototype instead - so
  the property would vanish from the reading that reports a property the contract
  does not know, and the file's fault would be invisible rather than named.
- **The file element of an HTML data file is the element holding `<entries>`**,
  rather than the first thing in the body that is not a wrapper. A document with
  a heading above its data - `<h1>The cheatsheets this folder is written from</h1>`
  and then the file element, which is the habit stepping over `<html>`, `<head>`
  and `<body>` exists to accommodate - read the heading as the file and reported
  that `entries` was not set, about a file that set it on the next line. The
  first non-wrapper element is now the fallback instead, so a document holding no
  list at all still reports the contract against the element its writer meant as
  the file.
- **A closing tag that opened nothing is reported rather than quietly ending the
  list it is in.** A mismatched `</wrong>` between two `<entry>` elements left
  the second one unread, with no finding and no refusal - a page missing from the
  generated site, and a run that exited 0 having written a site with a hole in
  it. It is the same loss an element that is never closed causes, and that one
  has reported itself with its line since the day it was written. A block's own
  markup is still never read as structure, so a cheatsheet carrying an HTML
  sample is a cheatsheet carrying an HTML sample.

## [1.0.0-alpha.1.11.0]

The data file route, which is the two items of **Dedicated cheatsheet website**
`->` **Building on the API** that the section's own order put last and that this
run took together: the contract a data file is written against, and the
generator that reads one. A site that already publishes its material marks the
pages it has; a site that is not written yet has no page to mark, which was the
one case the scanner could never serve.

A minor rather than a patch, for the reason `1.0.0-alpha.1.10.0` was: there is
new published surface - `tools/cheatsheet-data.mjs` with its `DATA_PROPERTIES`
contract, and `cheatsheetDocument` exported from the scanner for the one page
the new route writes that the old one has no equivalent of.

### Added

- **`tools/cheatsheet-data.mjs` writes a whole cheatsheet site out of one JSON
  file**: a page per entry, `all-cheatsheets.html` carrying all of them,
  `cheatsheet-menu.html` to move between them, and the manifest. It is a second
  front end and emphatically not a second generator - everything past the read
  is imported, so `renderCheatsheet` and `renderMaster` write the pages,
  `plannedPages` says what a run writes, `manifestFor` records it, `renderMenu`
  builds the menu, and `resolveOutput` and `readManifest` settle which folder
  they go in. *A data file site and a marked up site write the same cheatsheet,
  byte for byte* is the case that holds it: the same material through both front
  ends, and the two renders compared. Every other case in that file would still
  pass on the day the two routes started writing different pages.
- **`DATA_PROPERTIES` is the contract, and it is one object rather than a
  passage of prose.** Nine properties, three of the file's and six of an
  entry's, each saying what it maps onto in a marked up page - which is the
  mapping itself. The read decides what a property is from it, a finding for a
  property it does not know reads the same list to say what the vocabulary is,
  `--help` prints the table, and `docs/generating-from-a-site.html` tabulates
  it. **Three of the nine are not defined there at all**: `heading`, `group` and
  `name` take their values and their descriptions from `COMMENT_PROPERTIES`,
  which takes `heading` from the published `HEADING_SOURCES` the DOM route
  reads. The item's own words for why - a third vocabulary that drifts from
  either of the two that exist is the failure to avoid - and the chain is what
  makes it one reading rather than three that agree today. Two cases hold both
  links of it.
- **A data file is the comment method, said in JSON**, which is the sentence the
  whole mapping follows from. A comment is the marking that can say several
  things at once and so is a record with several fields, so the three properties
  a comment carries are the three an entry carries, and they are carried on
  every block of the entry rather than the first - `commentOption` answers the
  same whichever block it looks at, since a page says one thing about its own
  heading however many elements it marked. The attribute is still in the mapping
  for the two markings that have no comment form: `material` is what a
  `data-cheatsheet` element wraps, and `menu` is `data-cheatsheet-menu`.
- **The preset half of the mapping is the element.** A crawled page has an
  element whether or not it meant to choose one, and a data file has none, so
  one is supplied: a block written as markup alone is recorded as a
  `<section>`, and a block that names its own element keeps it. The name is
  written onto the generated page as `data-cheatsheet-block`, the same place the
  scanner records the real element it found, and is read by nothing else.
- **The menu is a page here, and that is the one thing the new route writes that
  the old one has no shape for.** A crawled site has pages of its own for a menu
  to be spliced into; a data file site is nothing but the generated folder. So
  `cheatsheet-menu.html` is the front door - the same `<details>` a marked page
  would have been filled with, in the shared document shell, linking its
  siblings - and it claims its name the way `all-cheatsheets.html` does, an
  entry that wants it being told rather than written over. `cheatsheetDocument`
  is exported from `tools/cheatsheet-site.mjs` for it, so the menu page is not a
  second kind of document in the same folder.
- **A finding names the property's path in the file**, as `entries[2].heading`,
  because that is what a reader has to go and edit. The judgement is the
  markings' own: a property the contract does not hold, or a value it does not
  take, is reported and ignored, and the pages that could be read are still
  written. An entry that names no page, names a path outside the site, names a
  page another entry already stands for, or carries no material is reported and
  writes nothing. **A path is read one segment at a time**, so an empty segment
  and a `.` are refused beside a leading slash and a `..`: `guide//arrays.html`
  is what string concatenation produces when the folder it joined was already
  empty, and the folder both of those resolve to is no folder at all. A file
  that is not a record, holds no `entries`, or declares a
  version this tool does not read is refused whole - the asymmetry being
  deliberate, since a file written against a later vocabulary holds properties
  this one would drop in silence.
- **The two numbers the fixture gate turns on are written down, in
  `tools/test-fixture-expected.mjs`.** The expectation tree is held to 160 KB
  and 64 KB a file, against the 124,381 bytes over 11 files it was on
  2026.11.19 - room for two or three more composed pages, which is what adding a
  marked up fixture page costs, and no more. The clock is the gate's own: the
  three files `.github/workflows/pages.yml` runs are read off the workflow,
  timed in a child, and held to 8 seconds against the 215 ms they take. That
  figure is loose on purpose - wall time on a shared runner is not a figure
  anything can be held to within a factor, so the budget is against a change of
  kind rather than against drift, and everything it exists to catch costs
  seconds at minimum. Which three files are in the gate is pinned in a case of
  its own, so a browser driven file added there fails by name rather than by how
  long it took. That is the sixth and last item of **Cliche
  Tutorial/Documentation Site to Test Cheatsheet API and Script**, and the one
  that was waiting for the gate rather than for the fixture.

### Fixed

- **The browser cases that select a cheatsheet wait for the one they asked for
  rather than for any sheet at all.** `#curCheatSheet` keeps the outgoing
  graphic while the next document is in flight - deliberately, and *nothing
  below the sheet moves while the graphic is still in flight* is the case that
  holds the page to it - so `waitForSelector("#curCheatSheet > svg")` was
  satisfied by the previous sheet's graphic the instant it was called, on every
  selection but the first. Under load the evaluate after one could therefore
  read the sheet the reader had moved on from, which is how *a committed unrun
  cheatsheet draws, injects nothing and asks for no console* reported `Colors
  and Backgrounds` against the selected `Typography and Text` once in three full
  sweeps on 2026.11.14: the sheet one place along from the one asked for, while
  the page was behaving exactly as written. All twenty wait sites in
  `tools/test-example-selection.mjs` now wait on the graphic's own `<title>`
  matching the sheet that was selected, which the drawn assertions already read.
  A flake is worse than a failure - it names a defect that is not there, on the
  day somebody is reading the log for a different reason - and the fix is in the
  wait rather than in the page, because clearing the box before selecting would
  cost the page the reservation that other case exists for.
- **The gate's clock counts what the gate ran.** Node's test runner sets
  `NODE_TEST_CONTEXT` in every file it loads, and a `node --test` that sees it
  in its own environment reports *run() is being called recursively within a
  test file*, runs nothing and exits 0 - so the timing case above measured
  node's start-up, read 33 ms, and passed for as long as it existed, which was
  the hour between writing it and counting what the child ran. It comes off the
  child's environment now, and the case reads the child's own passing tally
  before it believes the measurement.

## [1.0.0-alpha.1.10.2]

The five fixture items, which is the last of **Cliche Tutorial/Documentation
Site to Test Cheatsheet API and Script**. `fixtures/site/` now carries every
marking the site tooling reads, a folder inside a folder, and both menu modes;
`fixtures/site-taken/` is a second root where everything is already the site
owner's; and what a run writes against either one is committed under
`fixtures/expected/` and compared in the Pages gate.

A patch rather than a minor, for the reason `1.0.0-alpha.1.10.1` was: there is
no new published surface, and nothing a generated page or the API does changes.
What changes is what the repository can say when either of them moves - until
now nothing in it stated what a generated page is supposed to look like, so a
page that composed its figure at half the size or linked a menu one folder too
high would have passed every case there was.

It also carries the two names the suite prints that `## [Unreleased]` had been
holding since 2026.11.14, which is the release they ship with.

### Changed

- **The containment case is named for the promise both its branches keep.** *A
  carried table that declared a width wider than the page is clamped* is now *a
  carried table that declared a width wider than the page is contained in its
  box, not the page*, which is the shape the content-wide case beside it already
  used. The old name was true in two of the three engines the case has run over
  since `1.0.0-alpha.1.10.1`: Chromium 151 and Firefox 153 clamp the declared
  800 to the 374px box, while WebKit 26.5 leaves the table at 800 and scrolls
  the wrapper the remaining 426px. Both branches pin a number rather than
  falling through, so the case was sound and only its name was not - what the
  suite printed was a tick beside *is clamped > webkit* for the one engine where
  the table is not clamped. The body and the fifteen lines of comment above it
  are untouched.
- **`tools/test-docs-pages-browser.mjs` opens on the cases it actually holds.**
  Its multi engine paragraph counted three where the file has four - the focus
  ring case joined it the same day that paragraph was written - and gave one of
  the two readings the three launches are paid for. It now gives both: the tab
  order WebKit puts no scroll box in, and the `:focus-visible` match that no
  engine makes on a programmatic `focus()`, which is why that case drives a real
  Tab press and reads the ring off all three. The count is left to be read off
  the `test(` lines rather than written down again, since writing it down is
  what went stale.
- **`tools/test-fixture-site.mjs` reads what the two roots carry rather than
  what they lack.** Its fourth section listed five things that belonged to later
  items and held them absent, so that a fixture which quietly grew one would not
  make the item adding it read as done. All five landed here, so the section is
  gone and the cases that replace it read the markings, the nesting, the two
  menu modes and the variant off the fixtures - and the README check asks where
  each one is instead of that it is missing. Twelve cases where there were
  eight.
- **`tools/test-site-pages-browser.mjs` reads five generated pages.** The
  fixture writes `reference.html` now, so the page list and the master page's
  sheet ids carry it. Nothing else about that file changed: four sheets on one
  page is still what the `id` option exists for, and it is still what the case
  measures.

### Added

- **Both authoring methods have a fixture, in one folder.**
  `docs/commands.html` is `docs/reference/commands.html` and is marked with the
  comment syntax rather than the attribute, standing in front of its `<section>`
  with nothing but whitespace between the two - which the page's own prose
  outside the marking is what exercises, since a directive carried forward to
  the next element it could find would be one applied to the wrong material. Its
  sibling `exit-codes.html` is marked with the attribute, so `reference.html` is
  one cheatsheet written out of both methods. The comment asks for
  `heading: page` and the page's `<title>` is a sentence, so the heading read
  off the file name is visibly the file name.
- **A folder inside a folder, which is what says which name a cheatsheet
  takes.** `docs/reference/` is three segments deep, so `pageFolder` reading the
  **immediate** parent is the difference between `reference.html` and
  `docs.html` - and two folders at the root could never have asked that. `docs/`
  is left holding one page on purpose: one page in a folder is a cheatsheet with
  one section, and the tempting other reading is to group only at two or more.
- **Both menu modes, each in the page a site would mark it on.** `index.html`
  asks for the `page` mode, one link to the page carrying every cheatsheet;
  `commands.html` asks for the `dropdown`, an entry per generated page, from two
  folders down - so the link walk that mode raised is exercised rather than
  assumed, and a run fills `../../cheatsheets/reference.html` rather than a path
  that works from the folder the tool resolved.
- **`fixtures/site-taken/`, a second root where everything is already the site
  owner's.** A `cheatsheets/` folder of their own, so the output ladder resolves
  past it and writes into `cheatsheets/cheatsheets/` - the case the ladder's unit
  tests cannot reach, since resolving is a question about a disk. And a `<nav>`
  holding a menu somebody wrote by hand, which a run refuses rather than writes
  over, because it recognises only its own fill. That is the one expected finding
  of the root and the reason it is a second root: `fixtures/site/` reads clean,
  and a root with an expected finding cannot be asserted to have none.

### Tested

- **`fixtures/expected/`, the output a run writes, committed.** Every file a run
  creates or changes in either root, at the path it lands at: the five generated
  pages and their manifest, the two pages whose menus were filled, and the
  variant's two pages in the folder the ladder resolved. Until now nothing in
  the repository said what a generated page is supposed to look like, which is
  the same gap `tools/test-render-fixture.mjs` was written for one layer down.
- **`tools/test-fixture-expected.mjs` runs the tool against both roots and
  compares the two.** A diff of the tree rather than a read of the output
  folder, because a run writes into pages the site owner keeps as well - so a
  file it deleted, or one it started writing somewhere new, is part of what is
  pinned. It also pins the exit code each root ends on, and holds every file the
  first run wrote byte identical over a second run. What that second run does
  not reach is the folder it resolves: a run that stopped reading the name its
  manifest recorded would write a third folder beside the first and leave the
  first one's files untouched, so the recorded name being read at all is held by
  `tools/test-cheatsheet-site.mjs` rather than here.
- **The API is pinned with it.** A generated page is the tool's page shape
  wrapped around `api/cheatsheet/` composing material read off the fixture, so
  the `<svg>` in every expected page moves when the layout, the type
  measurement, the theme or the seed does. The browser route reading a live
  document is still `tools/test-site-pages-browser.mjs` through an engine and
  `tools/test-browser-entry.mjs` against a hand written DOM.
- **The Pages gate runs the site tooling against the fixtures.** Three files in
  the job that already checks the vendored surface and the catalog, so a change
  that moved a generated page cannot reach the published site with nothing
  having read it. Three rather than the whole suite, because this is the gate in
  front of a deploy and what belongs in it is what the deploy would otherwise
  publish wrong - and, like the two checks beside it, it installs nothing.

## [1.0.0-alpha.1.10.1]

The same defect as the release before it, in the second file that was carrying
it: `docs/docs.css` put `display: block; overflow-x: auto` on every
documentation table, which is the pair `1.0.0-alpha.1.10.0` had just moved off a
carried `<table>` and onto a wrapper. Unlike the generated-page case this one
was not hypothetical - it was live on the published site, where it had been
since the documentation moved out of `README.md` on 2026.11.08.

A patch rather than a minor: there is no new surface a caller writes against,
and nothing a generated page or the API does changes. What changes is how this
repository's own documentation reads, and which engines the suite reads it in.

### Fixed

- **Every documentation table lays its rows out to the width its stylesheet
  declares.** A `<table>` at `display: block` is not a table box, so its rows
  are laid out in an **anonymous table box** that has no width of its own and
  shrinks to fit - the `width: 100%` beside it sized the block that scrolled and
  never reached the columns. Measured at 1280x900 in a 768px column, in Chromium
  151 and WebKit 26.5, over the four tables on `docs/cheatsheet.html`: the
  palette table drew its rows at **288.2**, the property table at **489.5**, the
  export table at **647.4** and the model table at **740.1**, so one page showed
  four tables at four widths where its stylesheet asked for one. The five tables
  on the other pages measured 767 against a 768 box, which is their content
  being wider than the column rather than the rule being honoured - restoring
  `display: table` draws all nine at 768. At 390x844 the palette table was still
  288.2 in a 358px column.
- **The table is left a table and the box around it scrolls.** `table` keeps
  `width: 100%` with `max-width: 100%` beside it, and `div.table-scroll` carries
  `max-width: 100%; overflow-x: auto`. Each of the nine tables on the site -
  four on `docs/cheatsheet.html`, two on `docs/rendering-outside-the-page.html`,
  one each on `docs/drawing-a-sheet.html`, `docs/generating-from-a-site.html`
  and `docs/index.html` - is written inside one. A class here and an attribute
  on the generated pages, because those write into a site owner's folder where a
  class name can collide and these pages are the repository's own.
- **A documentation table wider than a phone can be scrolled from a
  keyboard.** Each wrapper carries `tabindex="0"`, for the reason the carried
  table's wrapper does: WebKit puts no scroll box in the tab order itself, so
  without it the surface table on `docs/index.html` - 378.3px wide in a 358px
  column at 390x844, in Chromium and WebKit both - was unreachable in Safari
  without a pointer. No `role="region"` and no `aria-label`, because no
  documentation table has a `<caption>` to be named from and a region a screen
  reader announces and cannot name is worse than no region.

### Changed

- **The suite reads three engines where one is not an answer.**
  `tools/test-site-pages-browser.mjs` resolved `chromium` and nothing else, so
  the keyboard case added in the previous release passed on one of the two
  engines that never needed the attribute it was written for. It now launches
  whichever of Chromium, Firefox and WebKit are installed and skips per engine,
  with that engine's install command as the reason, over the cases that measure
  containment and keyboard reach.
- **The clamp is asserted only where the engine clamps.** *A carried table that
  declared a width wider than the page is clamped* was engine specific as
  written. At 390x844 Chromium 151 and Firefox 153 clamp `#declared-wide` from
  800 to the 374px box; **WebKit 26.5 leaves the table at 800 and scrolls the
  wrapper the remaining 426px**. That is not a regression - WebKit reads the same
  800 with the style block removed entirely - and the promise holds either way,
  since the page scrolls sideways in none of the three. So the box and the page
  are asserted over every engine, the clamp only where it happens, and WebKit's
  scroll is recorded as the other way the same promise is kept.
- **`docs/tests.html` says why a few cases want three browsers**, and
  `docs/generating-from-a-site.html` records that the engine the carried
  wrapper's `tabindex` was written for is now the engine it is measured in.

### Tested

- **`tools/test-docs-pages-browser.mjs`** is new, named the way the other
  browser driven files in `tools/` are, and reads every `<table>` on every page
  in `docs/` at 1280x900 and at 390x844 over all three engines. Four cases:
  the rows span the table's own width with `display: table` on it, a table wider
  than its box has something hidden in it while the page never scrolls sideways,
  every box takes focus and scrolls with an ArrowRight, and every box reached by
  a real Tab press draws the site's focus ring without widening the page. The
  first two fail on the stylesheet as it stood, in all three engines; the third
  passed vacuously against markup carrying no wrapper at all, so it counts the
  boxes against the tables before it asserts anything about them. The fourth
  counts the rings it read against the boxes the site carries, both read off the
  pages, so the nine boxes standing today are a measurement rather than a figure
  a tenth table would contradict.
- **The structural half is checked without a browser too.**
  `tools/test-docs-site.mjs` is dependency free and reads the pages as text,
  which is why it watched this site for five days without noticing - a column
  width is a layout result. *Is the table in a box at all* is not, so it now
  holds that every `<table>` is wrapped in a focusable `div.table-scroll`, one
  box per table, and that the stylesheet puts neither `display: block` nor an
  `overflow-x` on the table itself. That is the case that runs on a bare clone,
  and the way this comes back is a table added to a page without a wrapper.

## [1.0.0-alpha.1.10.0]

The containment that shipped in `1.0.0-alpha.1.9.0`, measured a second time and
found to cost more than it said. `display: block` on a carried `<table>`
contains it and takes it out of the table formatting context, so a width the
site owner declared sized the box that scrolled rather than the table that laid
out - and `width: 100%`, which is the commonest thing an author writes on a
table, drew every column at content width on an ordinary page. The containment
moves onto a `<div>` the tool writes around the table, which leaves the table a
table and makes the keyboard remedy the previous release had refused available
on an element the tool owns.

It is a minor rather than a patch for the reason the previous one was: there is
new published surface - `wrapCarriedTables` and `SCROLL_WRAPPER` - and it
changes what a generated page says for every site whose material carries a
table.

### Fixed

- **A width declared on a carried table lays out its columns again.** A
  `<table>` at `display: block` is not a table box, so its `<caption>`,
  `<thead>` and `<tbody>` are wrapped in an **anonymous table box** that has no
  width of its own and shrinks to fit: the declared width reached the block that
  scrolled and the columns were laid out as though nothing had been declared.
  Measured on a generated page, read as written and again with the style block
  disabled - a `<table style="width: 100%">` was a 1264px box at 1280px with its
  rows drawn at **152.9**, against 1258 with no block at all, and 374 against
  368 at 390px; a `<table style="width: 50%">` drew its rows at **64.7** against
  628 and 183. The `<caption>` shrank with the rows, so a caption that sat on
  one line across the table wrapped into a column of one and two word lines. A
  table that declared nothing was untouched at either width, which is why both
  fixture tables and all four cases watching them passed throughout.
- **The containment is a wrapper the tool wrote.** Each carried `<table>` is
  written inside `<div data-cheatsheet-scroll>`, and the style block contains
  the wrapper instead: `[data-cheatsheet-block] [data-cheatsheet-scroll]
  { max-width: 100%; overflow-x: auto; }` with `table { max-width: 100%; }`
  beside it. The table keeps its table box, so `<caption>`, `<thead>` and the
  column sizing algorithm apply as the owner wrote them, and the wrapper is what
  scrolls. `width: fit-content` is gone with the block box that needed it - a
  table box shrinks to fit on its own, and the two fixture tables measure 439.1
  and 512.1 at 1280px, which is what they measured before any of this existed.
- **A carried table that overflows can be scrolled from a keyboard on Safari.**
  The previous release wrote down that neither box that scrolls carries a
  `tabindex` and rested on the browser's own behaviour. Measured at 390x844 on a
  generated page carrying a table 2586px wide in a 374px column and the wide
  listing: **Chromium 151** puts both boxes in the tab order and moves
  `scrollLeft` 40px per ArrowRight, **Firefox 153** the same at 32px and 36px,
  and **WebKit 605.1.15, reporting Safari 26.5**, reaches neither box in
  fourteen presses - so 2212px inside the table and 156px inside the listing
  were unreachable without a pointer, the listing since `1.0.0-alpha.1.8.1` and
  the table since `1.0.0-alpha.1.9.0`. Both objections that ruled the remedy out
  fall away on the wrapper: it is not the site owner's element, and a table's
  `<caption>` is the owner's own words rather than a name the tool invented. The
  wrapper carries `tabindex="0"`, with `role="region"` and an `aria-label` from
  the caption where there is one - and neither where there is none, because a
  region a screen reader announces and cannot name is worse than no region.
- **The carried listing is said rather than fixed, and that is the whole of
  it.** A `<pre>` is the owner's own element and has no caption to be named
  from, so the only remedies are an attribute written into their markup or a
  wrapper under an invented name. `docs/generating-from-a-site.html` states the
  three engine measurement, says plainly that a carried listing wider than the
  page cannot be scrolled from a keyboard on Safari, and names the two levers a
  site owner has - including that a `tabindex="0"` they write on their own
  `<pre>` is carried onto the generated page with everything else.

### Changed

- **A second thing in carried material no longer survives untouched.** The
  first was a relative URL; a carried table now arrives inside a wrapper that
  was not in the owner's markup. Nothing about the table itself is changed, and
  the wrapper is written where the URLs have already been rewritten, so it sits
  around the table as it will be read. Only the outermost table of a nest is
  wrapped, a table inside a comment or a carried `<script>` is not a table, and
  a table this scan cannot close is carried exactly as written rather than
  closed at a guess.
- **`data-cheatsheet-scroll` cannot be read as a marking**, which is what makes
  it safe to write into a folder the next run walks over. The marker scan
  requires the character after `data-cheatsheet` to end the attribute name, so a
  longer name is a different attribute - the same thing that already keeps
  `data-cheatsheet-menu` and `data-cheatsheet-block` out of the collector - and
  the browser route asks `querySelectorAll` for `[data-cheatsheet]`, which does
  not match a longer name either.
- **The browser route writes no wrapper.** `api/cheatsheet/site.mjs` builds its
  section inside a page that already carries the owner's stylesheet, so there is
  no style block there for a wrapper to pair with and a `<div>` written on that
  route would change the carried shape for no containment at all.
- **`docs/generating-from-a-site.html` records the second reading**, with the
  measurements that found it, what an anonymous table box does to a declared
  width, the wrapper and its attributes, the one line of CSS that turns the
  scrolling off, the three engine keyboard table, and the tab stop the attribute
  costs on a table that fits.

### Tested

- **The row is measured, not the box.** `tools/test-site-pages-browser.mjs`
  gains a `<table style="width: 100%">` on the wide-material page and asserts
  the last row's span against the table's width at 1280px and at 390px, with the
  caption's width beside it. The box was 1264 either way, which is what made the
  defect invisible to a measurement for a day; the row and the caption are the
  two things that said which of the two had happened.
- **The existing content-wide case watches the wrapper.** The finding is
  unchanged - the page does not scroll sideways - but the box that scrolls is
  the wrapper now, so the case asserts the wrapper's `overflow-x` and its
  scroll, the table overflowing it, and `display: table` on the table itself,
  which is the half that says nothing was re-laid out to fit.
- **The keyboard fix is asserted as text and exercised in a browser.** The
  attribute and the name from the caption are pinned in
  `tools/test-cheatsheet-site.mjs`, since the engine the suite drives is one of
  the two that never needed them; the browser case focuses the wrapper, waits
  for the animated scroll rather than reading it in the turn after the press,
  and watches `scrollLeft` move.
- **What the wrapper is not written around.** A carried listing, a carried
  list, a table inside a table, a commented-out table, a table in a script
  string, an unclosed table and a self-closing one - each silent when it is
  wrong, which is why each is a case rather than a comment. With the two the
  naming decision turns on: a table with a caption is a named region, and a
  table without one is reachable and claims no role.

## [1.0.0-alpha.1.9.0]

The two halves of the previous release that were reasoned rather than measured,
measured - and the one that was wrong, fixed. `1.0.0-alpha.1.8.1` contained a
carried `<pre>`, and wrote the `img` and `table` rules beside it on the argument
that they were the same defect from the two other elements that carry an
intrinsic width. That is true of `img` and was not true of `table`, and a page
carrying a seven column table scrolled sideways exactly as it had before. Beside
it, an older defect found while building the case for the image rule: a relative
URL in carried material pointed at nothing once the material was carried onto a
page in another folder, so the image rule was a rule for images that on such a
site never loaded.

It is a minor rather than a patch because the URL fix is new published surface -
`carryUrls` and `carriedUrlFindings`, and an output folder parameter on
`writePages`, `renderCheatsheet` and `renderMaster` - and because it changes
what a generated page says for every site whose material is not written with
root relative URLs.

### Fixed

- **A table made wide by its own content is contained, which `max-width: 100%`
  never did.** A table's used width is never lower than its min-content width -
  the sum of each column's longest unbreakable run - and `max-width` does not
  lower that, so the rule computed, `getComputedStyle(table).maxWidth` reading
  `100%`, and changed nothing. Measured at a 390x844 viewport over a generated
  page carrying a seven column table: the table stayed at 413.6 in a 374 column
  and the page measured 422 against a `clientWidth` of 390, with and without the
  rule. It is contained the way the listing is instead, by scrolling itself:
  `[data-cheatsheet-block] table { max-width: 100%; width: fit-content;
  display: block; overflow-x: auto; }` gives 374 and 390. Of the four candidates
  measured, `table-layout: fixed; width: 100%` also contains it and reflows
  every column to an equal share, which changes what the carried record looks
  like; `max-width: 100%; overflow-x: auto` is the one that looks like the fix
  and changes nothing at all, because a `display: table` box ignores `overflow`.
- **`width: fit-content` is what keeps that to the tables that needed it**, and
  it was measured rather than assumed. A table box shrinks to fit and a block
  box fills its container, and `max-width: 100%` does not stop that because 100%
  of the container is the container - so `display: block` on its own took the two
  fixture tables from 439.1 and 512.1 wide at 1280px to 1264, stretching every
  carried table across the page for a rule that only had business reaching one
  too wide to fit. With `fit-content` they measure 439.1 and 512.1 again, as
  they did before the style block existed, and only a table wider than the page
  is contained. A browser too old for `fit-content` falls back to `width: auto`,
  which is the stretch: still contained, which is the half that matters.
- **A relative URL in carried material points at what it pointed at.** Material
  is collected out of a page in one folder and written onto a page in another,
  and until now every `src`, `href`, `srcset` and `poster` in it was carried
  byte for byte - so `<img src="badge.svg">` on `guide/using-it.html` became a
  request for `cheatsheets/badge.svg`, and a link to a sibling page became a
  request for a name beside the generated page. Measured against a server that
  logs what was asked for, both 404'd and only a root relative `/badge.svg`
  survived the carry. Each is now rewritten through `linkFrom`, which already
  walks two site relative paths for the menu links: resolve the URL against the
  folder the source page sits in, then walk from the generated page to it, so
  `badge.svg` becomes `../guide/badge.svg`. The tool already knew the hazard by
  name - `menuMessage`'s `nested` case refuses to fill a menu inside marked
  material because its links would be relative to the wrong page - and said
  nothing about the same URLs in the material itself.
- **Nothing else about the material is changed**, which is most of what the fix
  had to get right. An absolute URL, a protocol relative `//host`, a path that
  was already root relative and a bare fragment all already mean what they
  meant; a path that walked above the site root was leaving the site and has no
  site relative form to rewrite into; a URL in a comment or in what a carried
  `<script>` says is text rather than markup. The query and the fragment ride
  along untouched, a path naming a folder keeps its trailing separator, and the
  quoting the site chose is the quoting that goes back. `<form action>` and
  `<base href>` are left alone on purpose: rewriting the first points a form at
  a handler nobody expected, and rewriting the second changes how every other
  URL on the page resolves rather than one of them. A bare `?query` meant the
  page it was written on and now means the page carrying it, which is the one
  shape still carried as written and is recorded as such rather than guessed at.
- **An attribute is only rewritten where it is an attribute.** The values are
  found by walking the start tag rather than by pattern, for the reason
  `startTagAt` is a scan: a pattern looking for `\shref\s*=` finds one inside
  `<div title="see href=x">`, and rewriting there corrupts a site owner's own
  prose. A carried `<script src>` is rewritten and what the script says is not.

### Changed

- **The output folder is a parameter of the write rather than of the manifest
  alone.** `writePages`, `renderCheatsheet` and `renderMaster` take the folder
  as a page of the site names it, because carried material holds URLs and a
  relative URL has to be walked from somewhere. All three default to the folder
  the ladder resolves first, which is what every caller but `main` means.
- **An output folder outside the site reports the URLs it could not rewrite.**
  There is no site relative path from a generated page to anything there, so the
  material is carried as written and is broken exactly as it was before - said
  per page and with a count, rather than left silent, which is what the menu's
  own outside-the-site refusal already does.
- **Neither box that scrolls carries a `tabindex`, and that is now written
  down.** A scrollable region with no focusable child is reachable from a
  keyboard only where the browser makes scroll containers focusable itself, and
  the usual remedy - `tabindex="0"` with an accessible name - is an attribute
  written into a site owner's own element and a name invented for material the
  tool only read. It would also land on every carried listing and table rather
  than on the ones that actually scroll, since whether a box overflows is a
  layout result. The rule relies on the browser, and a site owner has the two
  levers that always win here: their own CSS after the block, and their own
  markup. The listing rule shipped in `1.0.0-alpha.1.8.1` under the same
  constraint without saying so, and this closes that for both.
- **`docs/generating-from-a-site.html` records all of it**, with what the table
  rule costs a table box, why scrolling was preferred to reflowing it, the
  example of a URL before and after the carry, the list of what is deliberately
  left alone, and the keyboard decision above. `docs/tests.html` gains the one thing a reader of a red suite needs:
  that `node --test` sweeps git-ignored working folders too, and which cases
  name the files when it does.

### Tested

- **A carried image, a declared-width table and a content-wide table are
  measured in a browser**, promoted into `tools/test-site-pages-browser.mjs`
  from the UI/UX verification that found the defect. The fixture carries no
  `<img>` at all and both its tables fit 390px, which is why the two rules went
  in on reasoning in the first place, so the material is written into a second
  copy of the fixture rather than into `fixtures/site/` - the five queued items
  that edit those five pages do not need a sixth landing among them.
- **The tables that already fitted are watched against their own content, not
  against a figure.** The drawn width is compared with the same table at
  `width: max-content`, which is what a table box would have shrunk to, so the
  case says "shrink to fit, not stretched" without hard-coding a font
  measurement - and it is the case that caught `display: block` stretching them.
  Their caption and their rows are asserted too, as the first two things a block
  box could have taken away.
- **Nothing a generated page asks for comes back 404.** A browser case over a
  second generated site whose material carries an image beside its source page,
  a link to its sibling and a path that was already root relative - the case
  that would have caught the URL defect on its own, whichever of the three
  remedies had been taken. Without the rewrite it reports
  `/cheatsheets/badge.svg -> 404`.
- **Every shape a site writes is pinned as text.**
  `tools/test-cheatsheet-site.mjs` asserts what a sibling file, a sibling page,
  a walk upwards, a root relative path, an absolute URL, a protocol relative
  one, a `mailto:`, a bare fragment, an empty value, a query, a folder, a
  `srcset`, a `poster`, each quoting style and a self-closing tag become - and
  the three places a rewrite must not reach, which are a comment, a script's
  body, and an attribute whose value merely contains the text of one.
- **The documentation link check no longer reads an example as a link.** Both
  link cases in `tools/test-docs-site.mjs` scan the raw source for `href="..."`
  and `src="..."`, which is what keeps them dependency free and what made them
  wrong the first time a page documented markup carrying one. Listings are
  blanked before the scan, offsets preserved, because nothing on the site links
  from inside a `<pre>` and a `<pre>` is the one place a documentation page
  writes somebody else's markup.
- **The suite is one command again, and the record of why it was not says
  where the fix belonged.** On 2026-11-10 a browser profile signed in under
  `mcp-todo/state/chrome/` brought 38 `*.test.js` files from an installed
  extension into the sweep, every one of them failing, and both discovery
  invariants in `tools/test-suite-invocation.mjs` failed with them. Nothing in
  this repository could fix it - the files were inside a third-party bundle, so
  the remedy the cases name in their own message was unavailable, and the levers
  that would have worked were the operator's - and it was fixed where it
  belonged, the tool now keeping its profile in a per-user folder outside any
  workspace. `node --test` from the root is green again at 1053 cases with one
  skipped, the invocation never changed, and what the guard cases bought was the
  day's notice rather than a week of it.

## [1.0.0-alpha.1.8.1]

A generated page stopped scrolling sideways on a phone. It is a patch, and the
whole of it is three CSS rules and the two cases that hold them: the found issue
the UI/UX verification of 2026.11.10 raised, resolved from the plan it left
behind. The composed sheet was never what did it - every sheet on those pages
measured 374x374 inside a 390px viewport, which is the half that run changed and
the half that worked.

### Fixed

- **A generated page carries three rules about its own layout, as
  `BLOCK_STYLE`.** It was written whole with an empty `<head>` - no `<link>`,
  no `<style>` - so a `<pre>` carried off a site was `white-space: pre` and
  `overflow-x: visible` by the browser's own default, and one long line anywhere
  in the material set the width of the whole document. Measured at a 390px
  viewport over `fixtures/site/`, `tutorial.html` and `all-cheatsheets.html`
  reported a `scrollWidth` of 494 against a `clientWidth` of 390, pushed by a
  single carried template literal; `index.html` and `docs.html` held at 390 only
  because their longest line was shorter, so it was a property of the material
  rather than of the page. `[data-cheatsheet-block] pre { overflow-x: auto; }`
  is the rule that closes it, and it is the one `docs/docs.css` already proved
  on this repository's own pages. It was inherited rather than introduced: the
  same fixture through the previous release writes the same empty head and
  measures the same 494px.
- **A carried image or table is contained in the same breath.** Both set a page
  width the way a `<pre>` does and neither was exercised by the fixture, so
  `img` and `table` are held to `max-width: 100%` with the same scope rather
  than waiting to be told the same thing twice.
- **Not `white-space: pre-wrap`**, which would have been the smaller change and
  the wrong one. A line break inserted into a carried listing changes what the
  listing says, and the material under the figure is described to a site owner
  as the record the lossy reading came from. Scrolling a listing is what this
  repository's own documentation chose for itself.

### Changed

- **Every selector is scoped to `data-cheatsheet-block`, and nothing styles the
  figure.** The constraint the tool runs under is that the folder it writes into
  belongs to somebody else, so the rules reach the blocks it wrote and nothing
  the owner's markup carries outside them, they sit in the head where anything
  added afterwards wins on cascade order, and they say nothing about type, colour
  or spacing. The figure keeps its own inline style and gets no second opinion,
  which is how the two would come to disagree. An HTML comment above the block
  names what it is for, because an unexplained `<style>` block in generated
  output is one a site owner deletes.
- **The browser route carries no style block**, and now says so. A section built
  by `api/cheatsheet/site.mjs` is appended to a page that already has a
  stylesheet, so a site wanting the listing rule on that route writes it into
  their own CSS. `docs/generating-from-a-site.html` records the block, the
  reasoning and that asymmetry.

### Tested

- **A generated page does not scroll sideways at 390px, and scrolls its listing
  instead.** Promoted into `tools/test-site-pages-browser.mjs` from the
  verification that found it, and asserted on all four generated pages rather
  than the two that failed - the two that passed are the guard for anyone who
  later widens the fixture's material. It asserts the document fits and that a
  listing wider than the page computes `overflow-x: auto`, because a page that
  fitted because the material had been wrapped would pass the first assertion
  and change what the listing says.
- **The rule is pinned as text as well as behaviour.**
  `tools/test-cheatsheet-site.mjs` reads the written head of both a cheatsheet
  page and the master page for the block, the three rules, and the comment above
  them, and asserts that *every* selector in it starts with
  `[data-cheatsheet-block]` rather than that the three known ones are there -
  what makes generated CSS safe in somebody else's folder is its scope, and a
  scope is text.

## [1.0.0-alpha.1.8.0]

A sheet's footer links out. The strip's mark goes to practicing.xyz and its
three icons to Mastodon, Instagram and X, and the footer stopped naming GitHub to
do it: Mastodon's logo is drawn where the GitHub mark was, and the X mark where
the Twitter bird was. A minor version, because a sheet that links is something a
reader of every format but the rasters can now do. The two plans this came from,
and the one beside it, ship in the same entry; both are under `.claude/prompts/`,
which is ignored like the rest of `.claude/`, so a clone has the record of them
here and not the files.

### Added

- **The composition reports where a sheet links out, as `variation.links`.**
  The drawing surface has no anchor element, so a composition cannot hold a
  link, and the areas come back beside it in sheet pixels. The strip's are
  measured on `assets/footer.png` in its own 799 x 81 pixels and kept with its
  loader as `FOOTER_LINKS` in `api/cheatsheet/brand.mjs`, then carried through
  the same `xMidYMid meet` placement the strip is given. A raster asset now
  carries its own `width` and `height`, read from the PNG header by `pngSize`,
  and a strip of any other size is placed with no links and a note saying so,
  because areas measured on one image land on the wrong parts of another.
- **The drawn footer links too.** A sheet with no strip, which is every page
  `tools/cheatsheet-site.mjs` generates, links its navy mark square to the site,
  and its follow line to the same place while that line is the default one. A
  follow line a document wrote is its own words and gets no link.
- **`withLinks` is the one place a link reaches markup.** It writes the areas
  after `toSVG()` as a final `<g data-name="links">`, one `<a>` per destination
  holding a rect per area, `fill="none"` and `pointer-events="all"`, so the
  sheet looks exactly as composed. `withoutLinks` takes the group off and leaves
  `toSVG()` byte for byte, and `linksIn` reads it back. `renderSVG`,
  `renderFragment`, `renderOf` and `index.html` all write through it, and the
  full size tab carries the links as well.
- **A fragment lifts the links out of the picture.** Everything inside
  `role="img"` is presentational, so a link left in the SVG would be focusable
  with no name. A fragment of a sheet that links out is now an outer box holding
  the named picture and a `<nav>` from `linkLayerFor`, its anchors laid over the
  sheet in percentages of the viewBox. A destination with two areas is one tab
  stop, the second `aria-hidden` and there for a pointer only. A sheet with no
  links is the one `role="img"` box it was.
- **`index.html` repeats the four links as text under the sheet.** On a phone
  the icons are about 15 x 20 CSS px, under the 24 px WCAG 2.2 asks a target to
  reach (2.5.8), and the same links elsewhere on the page at a passing size are
  that criterion's own equivalent. Each is held to at least 24 x 24, and the
  Mastodon link carries `rel="me"`, in markup rather than script so a verifier
  reading the page finds it. Generated pages carry neither: they are somebody
  else's site.
- **`.claude/prompts/links.prompt.md`**, the plan this entry carries out. Its
  fifth phase, a Cheatsheet API page on the practicing.xyz site converted from
  this repository's documentation, ran on that site the same day. Nothing of it
  lands here, and the plan's own record is where it is described.
- **`.claude/prompts/update-extract-html.prompt.md` plans teaching a local HTML
  extraction tool to recognize a GitHub Pages documentation site.** It is
  written to be moved to the workspace that tool lives in and run there with
  `/handle-big-tasks`. The extractor and the page builder never call each other
  today, so the one call is built rather than reused: a check that verifies a
  layout profile before anything is written, a Markdown writer beside the XML
  one, and a switch on the page builder that runs both around the page it
  makes. Its acceptance case is reproducing the page the first plan makes.

### Changed

- **`assets/footer.png` draws Mastodon's logo and the X mark.** Mastodon's is
  its own purple file, a bubble in a gradient from `#6364FF` to `#563ACC` with a
  white "m" painted on it, sized to the GitHub glyph's 23 rows; the X is the
  outline X's own site serves, fitted to the bird's 23 x 21. Both were drawn at
  8x and averaged down, and 930 pixels changed, every one inside the two old
  icons' boxes, so the navy block and every figure **The footer is one strip**
  records still hold. The eleven reference JPEGs keep the GitHub mark and the
  bird: the design language is re-measured against their bytes, and
  `DESIGN_LANGUAGE.md` now says which of the two footers each figure is about.
- **A fragment of a sheet that links out has a new outer shape.** It was one
  `<div class="cheatsheet" role="img">`; it is now that class on a positioned box
  holding a `<div role="img">` and the `<nav>`. A stylesheet reaching
  `.cheatsheet > svg` reaches nothing now, and `.cheatsheet svg` still does.
  `{ wrap: false }` still returns the element as handed over, its link group
  included, for a caller whose box is not an image.
- **`CHEATSHEET.md` and `docs/cheatsheet.html` name the links under
  Rendering**, in step with each other: where `variation.links` comes from,
  `withoutLinks`, the fragment's `<nav>`, `linkLayerFor`, and that a raster
  carries none. `CONTRIBUTING.md`, `docs/drawing-a-sheet.html` and
  `docs/rendering-outside-the-page.html` carry the longer account.
- **Four pins moved, each read before it was regenerated.**
  `tools/fixtures/sheet.variation.json` gained the drawn footer's two links,
  `sheet.fragment.html` the new shape, and `sheet.renders.json` the bytes of
  both. `tools/fixtures/sheet.svg` and the PNG digest did not move, which is the
  evidence the composition itself is untouched.

### Tested

- `tools/test-sheet-brand.mjs`: the asset's header size, the strip's four links
  and no GitHub, the placement arithmetic and no overlap, a 2 x 1 strip placed
  with none, and the drawn footer both ways.
- `tools/test-sheet-render.mjs`: the links on both routes, that they paint
  nothing, the fragment's layer and its one stop per destination, writing twice
  as once, and escaping once each way.
- `tools/test-render-formats.mjs`: a raster is the same bytes with the links and
  without them.
- `tools/test-sheet-footer-browser.mjs`: at 1400 and 390 px, a pointer on each
  mark the strip draws - found in the strip's own pixels, not read from the
  areas - lands on that mark's link, and the comma between two icons on none.
  Moving one area off its icon fails both widths.
- `tools/test-page-structure-browser.mjs`: on `index.html` the sheet's four
  links are named tab stops in the strip's order, outside the image, with the
  text row after them; on a phone the row's links reach 24 x 24, Mastodon's
  carries `rel="me"`, and both go when the sheet does.
- `tools/test-cheatsheet-site.mjs` and `tools/test-site-pages-browser.mjs`: a
  generated page links its drawn footer to the site once, in markup and in a
  real engine, and links no account.

## [1.0.0-alpha.1.7.0]

The generated page stopped being string concatenation, and the half of the site
tooling a build step cannot reach arrived beside it. Both are items of
**Building on the API**, and taking them together is what settled the vocabulary
question underneath them: there are two readers of `data-cheatsheet` now, so the
attribute names belong to one of them rather than to both.

### Added

- **A generated page is a render of a composition.** `siteDocument` builds a
  document of the three models out of what the collector found, `renderFragment`
  composes it, and `sheetLines` splices the result in above the material - so a
  media file of the same cheatsheet is `renderSheet` of the same object rather
  than a second code path that happens to agree today. The figure is spliced in
  by the function that writes one cheatsheet rather than by its two callers,
  which is what makes this one replacement covering every page the tool writes:
  the master page concatenates that function, so a cheatsheet page and the same
  cheatsheet inside the master carry the same render.
- **The material stays, and the reading above it is lossy on purpose.** A sheet
  is a picture of text, so a table becomes rows, a chart's `<script>`
  contributes nothing and a `<pre>` listing loses its indentation - which is
  stated in `textLines` rather than discovered, along with the one it cannot
  keep: an indent is a level, and dedenting a listing against its own shallowest
  line needs a reading of where a listing starts that a scan has not got. The
  markup is written onto the page underneath, untouched, because a reader who
  wants the table rather than a picture of it has nowhere else to get it.
- **A heading keeps its role on the composed sheet.** `<h2>`, a table's `<th>`,
  a `<caption>`, a `<figcaption>` and a `<summary>` are labels for what follows
  them, and the design language sets a label as a comment row. Two roles of the
  six, deliberately: markup says what a run of text is **structurally** and
  nothing about what it is lexically, so a `keyword` read off a `<code>` element
  would be this tool guessing at a language nobody told it.
- **`api/cheatsheet/site.mjs`, the browser entry point.** A page that can run a
  `<script type="module">` builds its own cheatsheet section from the elements
  it already has - no checkout, no Node and nothing installed.
  `cheatsheetSection(document)` hands back a `<section>` in the shape the
  scripted tool writes: a heading, the composed figure, and a `<main>` per block.
  It is handed back rather than inserted, because where it goes is the page's
  decision, and the material is **cloned rather than moved** - moving the nodes
  would take the material out of the page it was published on, which is the
  failure that looks like working, since the section would be right.
- **Which is the half a scan cannot do.** The first limit
  `tools/cheatsheet-site.mjs` states in its own header is that it reads the
  markup as written, so a marker a script wrote at run time is invisible to it.
  A site built from a template at load time, or one whose content arrives from a
  fetch, has markings the file on disk does not carry. `collectFromDocument` is
  the same five answers as data for a caller that wants the document and not the
  markup, and `linesOf` is the DOM's own answer to what `textLines` does with a
  pattern - the better half of the pair, since the walk knows which element a
  run of text sits in rather than keeping a list of exceptions standing in for a
  tree.
- **`renderFragment` takes an `id`.** A composition carries `id="cheatsheet"` on
  its root, which is right for the one sheet a standalone SVG is and is the same
  id twice on a page holding two - invalid markup, and whichever came first for
  a stylesheet or a script reaching for it. The master page is the case that
  raised it, so it is an option of the surface rather than a rewrite in the
  tool: a page embedding several sheets is the API's question as much as the
  site tool's. `format: "svg"` says it has no effect there rather than ignoring
  it, the markup being the composition itself, id and all. Both callers name
  their fragment through `slugFor`, the derivation the surface already uses for
  a render's file name: the names they read are a site owner's file or folder
  name and a page's own `<title>`, and an `id` may hold no ASCII whitespace, so
  `getting started.html` would otherwise write an id no selector can reach.
- **`fixtures/site/`, a placeholder site the tooling can be run against.** Five
  pages, half tutorial and half documentation for a tool, carrying every page
  shape the item names: prose sections, a definition list, code examples, a
  table with a caption and header cells, and a chart. The chart is the one worth
  naming, because it is not only content - it brings a `<script>` with it, and
  that script holds a `</div>` in a string. Both readers treat a script as an
  opaque span, so that closing tag is not a close; a reader that counted it
  would end the marked element early and carry half a page onto the generated
  cheatsheet with nothing said about it.
- **Everything in the fixture is placeholder content**, and that is held rather
  than intended: `tools/test-fixture-site.mjs` reads every address in it and
  requires a reserved domain, checks the one phone number is the reserved
  exchange, and measures the whole folder against a byte budget so the day
  somebody pastes a real page in is the day a case says so. It is also the only
  marked up folder in this repository, which is why the suite runs the tool
  against a **copy** in the temporary folder and why `CONTRIBUTING.md` now says
  never to run it against the repository root.
- **29 cases over the three, and two new files.**
  `tools/test-cheatsheet-site.mjs` is at 157 with the composition, the refusal
  and the slugged name; `tools/test-browser-entry.mjs` is 11 against a hand
  written stub of the DOM, which doubles as the statement of how small a surface
  the module needs; and `tools/test-fixture-site.mjs` is 8 over the fixture
  itself, including the five things its README says are deliberately absent, so
  a fixture that quietly grew one would not make the item that adds it read as
  already done. The suite is 1019 cases.

### Changed

- **A menu element is never written over.** A fill is wrapped in
  `<!-- cheatsheet-site:menu -->` and its closing pair, so a run can tell its own
  work from a site owner's: an element carrying that signature is filled again,
  and one carrying anything else is left exactly as it was. The signature is
  what made the refusal possible at all, and it is the thing an empty check
  cannot answer - a menu element is not empty on the second run either, so a
  refusal reading emptiness would fill once and never again, while filling
  everything non-empty deletes a hand written menu the first time it runs. It is
  read as a pair wrapping the **whole** span, because the one thing worse than
  refusing to fill is filling over markup on the strength of a word. A menu
  element can now get nine things wrong rather than eight, and the new one names
  both ways out: empty the element, or keep the markup and drop the attribute.
  This reverses what `1.0.0-alpha.1.6.0` recorded as a hazard in this file, in the
  tool's own header and on the documentation page.
- **The two markings, the heading sources, the element lists and `prose` moved
  to the published surface.** They are declared in `api/cheatsheet/site.mjs` and
  re-exported by `tools/cheatsheet-site.mjs` under the names they already had,
  so nothing that imported them changed. The reason is the browser entry point:
  with two readers of one vocabulary, a copy in each is two vocabularies that
  agree until one of them is edited - and `prose` was already one function for
  exactly that argument, a page headed from its own file name and a folder
  headed from its own name being one answer read off two names. There are three
  names now.
- **"Dependency free" is now "installs nothing".** The site tool imports
  `api/cheatsheet/index.mjs`, which is this repository's own code, published
  with it and loaded by a relative path. A bare specifier is still an install
  and there is still not one, and the case that held the old spelling was
  written so that the day the surface was imported would be a deliberate edit to
  it rather than a drift - which is what happened. It now allows a builtin or a
  path inside the repository, names the one non-builtin import exactly, and
  reads a multi-line import, the previous pattern having been able to find none.
- **`docs/generating-from-a-site.html` gained the two routes and what a page
  carries**, with `CHEATSHEET.md` and `docs/cheatsheet.html` kept in step down
  to their listings, which is what the parity case holds them to.

## [1.0.0-alpha.1.6.0]

The menu element, and the documentation site folded in with it. The site landed
on 2026.11.08 and carried no version of its own - the work was documentation,
its one piece of code was the test that guards it, and the site's version is
whatever the default branch holds - so it waited here for the next release to
fold it in, which this is.

### Added

- **A site can say where its cheatsheet menu goes, and both menus are now
  filled.** `data-cheatsheet-menu="page"` is a link to the page carrying every
  cheatsheet and `data-cheatsheet-menu="dropdown"` is an entry per page of the
  generated folder. The attribute is the one `collectMarked` has passed over by
  name since it was written - an attribute whose name merely starts the same way
  as the marker is a different attribute - so a site has been able to write this
  since before there was anything to put in one. It is also the only marking
  this tool writes **into** a page the site owner keeps rather than reading out
  of it, which is why the page is spliced rather than rebuilt: its indentation,
  its line endings and everything the scan does not understand come back exactly
  as they went in, and a page marking two menus is read and written once with
  the splices applied from the end backwards.
- **A master page, `all-cheatsheets.html`, composed by the same function that
  writes the individual pages.** `sheetLines` writes one cheatsheet at the
  heading level it is handed, so a cheatsheet page is that at level 1 and the
  master is every cheatsheet at level 2 under a heading of its own, each in a
  `<section data-cheatsheet-sheet>` naming the file it is also written as. A
  second renderer was the obvious shape and is what the item ruled out: the two
  pages would have shown the same material differently the first time either was
  changed, with nothing to say which was right. It is a page of the generated
  folder like any other - in the plan, in the manifest and in the name check -
  and it claims its name **before** any cheatsheet is offered one, so the page
  every menu links to cannot be written over. That is also why it is not called
  `index.html`: a site's own root `index.html` is the commonest marked page
  there is, and a master page of that name would collide on nearly every site.
- **A link is relative to the page it is written into, not to the folder the
  tool resolved.** Everything else a run writes goes into that folder, so a
  marked page two folders down is the case the menu had to answer rather than
  discover: `linkFrom` walks the two site relative paths apart, over their own
  segments rather than through `relative()` from `node:path`, which answers in
  this platform's separators and resolves a relative path against a working
  folder that has nothing to do with either path. An output folder outside the
  site has no such link and is reported rather than written as an absolute path
  that works on one machine.
- **An entry's text is the prose form of the generated file's name**, so
  `base64Utils.html` reads `Base 64 Utils` in a menu by the same conversion that
  heads a page from its own name. Not the cheatsheet's heading, which may have
  been read off a `<title>` and be a sentence a site wrote to be read - the
  wrong length for a menu, and the one thing not every entry's source has in
  common.
- **Six things a menu element can get wrong, each reported with the page and the
  line.** A value naming neither menu, and no value at all - neither is given a
  default, unlike the marker's, because the two menus are a link and a list and
  guessing writes markup nobody asked for into somebody else's page. An element
  that can enclose nothing and one that is never closed, which are the answers
  the marker already had. An element carrying both markings, where the material
  was read out of it and a menu written in would replace what was just
  collected. And a menu element **inside** marked material, which is the one
  case neither scan sees alone: filling it would put the menu on the generated
  cheatsheet the next run writes, where its links are relative to the wrong
  page, and it is the only marking that would make a second run write a
  different cheatsheet than the first.
- **The two authoring methods documented side by side, with the trade-off
  argued rather than described.** `docs/generating-from-a-site.html` had a
  paragraph each; it now has a table of five rows and the argument the table is
  for - an attribute carries one value and nothing to learn, a comment carries
  as much as the page has to say and a syntax to get right with five more ways
  to write it wrong, so the question is not which is better but how much the
  page has to say. With a note that nothing is lost by starting with the
  attribute, since a page changes method by having a comment written in front of
  the element it already marked.
- **16 cases over the menu and the master page**, taking
  `tools/test-cheatsheet-site.mjs` to 145. The ones worth naming are the ones
  about what is **not** written: a page keeping its CRLF and its indentation, a
  page whose material and whose prose outside the two marked spans are untouched,
  a dry run that reports the menus and fills none of them, and a second run that
  leaves a filled page byte for byte as the first one left it - the fill is
  composed from the manifest rather than from what is in the element, so it
  converges after one run instead of growing.

- **A documentation site at `docs/`, and a `README.md` that is a front door.**
  The README crossed 300 lines on 2026.11.07 and was 310 by the time it was
  measured, which is the point at which one file is carrying more than one file
  should. Its eleven sections are now thirteen hand written pages - ten section
  pages, since the two about viewing the examples share one, plus an overview
  and the two short records below - and the README keeps a stand-in per section
  whose level 2 heading links to the page carrying the rest. Nothing was summarized into existence on the way: the pages carry
  the text the README had, word for word, and the README is 192 lines.
- **`QUICKSTART.md` and `CHEATSHEET.md`.** The first is the essentials for a
  reader who wants a sheet on screen now; the second is the commands, the
  flags, the model shapes and the palette, dense and scannable, for someone who
  has read the rest. Each is a file in the repository and a page on the site,
  because a reader on github.com gets the file rendered and a reader on the
  site gets the page.
- **`tools/test-docs-site.mjs`, 31 cases over the site.** The menu is static
  markup repeated on thirteen pages - which is what lets the whole site read
  with JavaScript off, and exactly the shape that drifts - so it is compared
  across the pages byte for byte, with `aria-current` normalised away and then
  asserted to be the one entry naming the page that carries it. Every entry
  names a file that exists and every file is named by an entry, every relative
  link resolves, every fragment is an id its own page carries, and the README's
  links back at the site are held the same way.
- **A link to the documentation on the example page.** The pages link back at
  it, and without this the pair was reachable from one end only: a reader who
  arrived at the composed sheet had no route to the documentation that explains
  how it got there.
- **`docs/docs.css`, recorded in `DESIGN_LANGUAGE.md`.** The stylesheet opens on the same token block `index.html` carries,
  token for token, and the test holds the shared ones equal across the two. The
  three it adds are recorded with their measured ratios: an `h2` step the app
  page never needed, a monospace stack for examples that are text rather than
  artwork, and a code surface per theme - `#EEEEF1` and `#0A0C44` - carrying
  body ink at 16.99:1 and 17.22:1, the accent link at 4.89:1 and 6.51:1, and a
  boundary at 4.19:1 and 3.77:1. The one substitution holds there too: the
  mark's green reaches 2.42:1 on the light code surface, so `#2E7534` carries
  the link inside a listing as well as outside one.

### Changed

- **The manifest's shape moved to `3`.** `pages` now carries the master page
  first and the site's cheatsheets after it, told apart by `master` in
  `headingSource`. No field was added and none was renamed, so a reader looking
  a page up by name is unaffected - but one that counted the entries to count
  the site's cheatsheets is off by one, which is a meaning changed in silence
  and what the number is raised for. `readManifest` reads every shape the tool
  has written, as before, because the folder is taken from where the file is.
- **The menu element's plain content is written over.** A hand written menu
  left in the element as a fallback is replaced; leaving such an element alone
  is the item queued behind this one, and until it lands a menu element whose
  content is plain is an element this tool owns. It is stated in the file's own
  header and on the documentation page rather than left to be discovered.
- **Content that is not plain is refused instead.** A menu element holding
  material marked with `data-cheatsheet`, or holding a second menu element, is
  reported with the page and the line and left alone. Neither is a fallback
  somebody loses the look of: the first would delete the site's only copy of
  material the collector had just read out of that page, since the next run
  finds nothing marked there to write again, and the second cut the page's
  markup apart, because the fills are applied back to front and the inner one
  had already moved the offset the outer one was measured with. A menu element
  can now get eight things wrong rather than six.
- **The menu wraps below 900px rather than stacking.** Thirteen entries in a
  column is 820px measured at 390x844, which is most of a phone screen standing
  between a reader and the page they opened. Below the breakpoint each group's
  list is a wrapped inline row and the whole menu is 500px with the page's own
  title on screen beneath it; above it the menu is a 280px fixed column that
  scrolls in its own right. Either way the page being read is marked with
  `aria-current="page"` and a border or an underline, never by colour alone.
- **`tools/test-theme-rendering-browser.mjs` names the gaps it measures.** It
  took the paragraph under the rule as `body > p`, which matched the
  documentation link the moment that landed above it, and read one gap as
  spanning two paragraphs - 74px, which the 8px step does not divide, with
  every declaration on the page still on it. The three gaps are now named for
  the elements they are between.

## [1.0.0-alpha.1.5.0]

### Added

- **A second way for a site to mark its material: a comment.**
  `tools/cheatsheet-site.mjs` read one attribute, which carries one value, so a
  page with several things to say about its material had nowhere to put them.
  `<!-- {% cheatsheet: [heading: page, group: page, name: splice] %} -->` is
  where: it applies to the element that follows it, with nothing but whitespace
  in between, and it is a comment rather than a second attribute because it says
  something about the content after it rather than about an element it sits on.
  The element's extent is read with the same depth walk `closingTagOf` gives the
  attribute, so nesting, an unclosed element and a void element all answer the
  way they already did.
- **A cheatsheet comment stays opaque**, which is the decision the parse turns
  on. It is still a comment, so a `data-cheatsheet` written inside one is still
  not a marker - that is the whole of what a commented-out section means, and
  making the comment transparent instead would have turned every marker a site
  owner had decided against back on. `commentDirectives` reads the directives
  out of the comment ranges `opaqueRanges` already found, filtered by their
  opener so there is one walk of the document rather than two readings of it that
  could disagree about where a comment ends.
- **Three properties, recorded as data in `COMMENT_PROPERTIES`.** `heading`
  names the source the heading is read from, `group` says whether the page joins
  its folder's cheatsheet or is one of its own, and `name` says what file the
  cheatsheet is written as - every option the tool has to set rather than every
  property a syntax could carry. It is data for the reason `HEADING_SOURCES` is:
  the parse reads the list to decide what a property is and the finding reads it
  to say what the vocabulary is, so the two cannot disagree about it. `group:
  page` is the one thing a page inside a folder had no way to ask for, and
  `name` belongs to the cheatsheet rather than to the page, because a folder of
  four pages is one file and any of the four can say what it is called.
- **More than one property per comment**, which is what the brackets are for.
  The list is split on the commas that are not inside a quoted value and each
  pair on its first colon, so the three shapes a hand written list has all read:
  a trailing comma is a trailing comma rather than a property with no name, a
  value may hold a colon, and a quoted value may hold a space or a comma. A
  property written twice with two values keeps the first and says which it
  dropped; written twice with one value it is a repeat and says nothing, which
  is the silence a page naming one heading source twice already got.
- **A comment is reported with the page and the line it was written on**, which
  nothing else in this tool is. Every finding before this named an element a
  reader could search their page for, and the words of the wrong comment on a
  page of several are the same words - so the offset the scan already carried is
  turned into a line by `lineAt` rather than thrown away. Eight things a comment
  can be wrong about have a sentence each, in `COMMENT_PROBLEMS`: a body that is
  not a bracketed list, a property the vocabulary does not hold, a value a
  property does not take, a property with no value, a property written twice, a
  name that is not a file name, a comment with no element after it, and a
  comment sitting inside material already collected. Each says what was ignored
  and what happened instead, and the content after the comment is still
  collected with the defaults - a finding is the site's to fix and not a reason
  to drop the page.
- **A comment that marked nothing sets nothing.** The properties belong to the
  material, so the last two of those eight reach neither the page's heading nor
  its grouping nor the file its cheatsheet is written as, and the finding names
  which of them was dropped. The alternative contradicts itself: a comment left
  in front of prose would be reported as having marked nothing and then rename
  the cheatsheet anyway, and because the first answer in source order wins it
  would outrank the comment that did mark the material.
- **A name is refused rather than sanitised.** `NAME_PATTERN` is stricter than
  any filesystem involved, because the value becomes a path under the generated
  folder: a `/`, a `\` or a leading dot in it is either a folder this tool does
  not create or a way out of the one it resolved, and a site owner who wrote
  `name: ../out` meant something. `namingFindings` is the opposite shape of
  `nameCollisions` and is kept separate from it for that reason - a collision is
  two cheatsheets wanting one name, and this is one cheatsheet being given two.

### Changed

- **The two methods are one collector, and marked material is collected once
  whichever method marked it.** `collectMarked` gathers candidates from both and
  one merge decides between them, which is what makes that a rule about the
  material rather than a rule about the attribute: a comment whose element also
  carries `data-cheatsheet` is one block carrying both answers, and either method
  written inside the other's element is part of it. The two are not treated alike
  when one is dropped, and the asymmetry is deliberate - a nested attribute adds
  nothing to what its parent already said and goes in silence as it always has,
  while a nested comment carries properties that are being ignored, which is the
  kind of silence this tool spends its findings on. A block now carries the
  `method` that marked it, the `line` it was marked on, and the `properties` and
  `problems` a comment read.
- **Where a comment and the attribute both speak, the comment wins**, and
  `headingFor` is the one place that is stated rather than wherever the two
  readings happen to meet. A comment is the more specific of the two: it was
  written about this material, while an attribute sits on an element and may have
  been there first. The disagreement is reported either way, which is the same
  judgement a page naming two heading sources in one method already got, and the
  finding names the markup the page actually wrote rather than the method it
  could have used instead.
- **`groupCheatsheets` is two passes**, because a name belongs to a cheatsheet
  and not to a page: which name a folder's cheatsheet wants is not knowable until
  its pages are all in hand. The pass that claims names runs over the groups in
  the order they were first seen, which is page order, so the winner of a name
  collision is the one it always was. A cheatsheet that was dropped for a
  collision reports no naming disagreement - nothing named it in the end, so a
  sentence saying which name was used would describe a file that is not there.
- **`README.md` states the comment syntax beside the attribute**: what a comment
  applies to, the three properties and what each sets, that a comment is still a
  comment, and which of the two methods wins where both speak.

## [1.0.0-alpha.1.4.0]

### Added

- **A folder of a site is a cheatsheet.** `tools/cheatsheet-site.mjs` wrote one
  page per source page, named for that page's own file; it now groups every
  marked page of a folder into one page named and headed for the folder, with a
  `<section data-cheatsheet-page>` and an `<h2>` per source so each page keeps
  the heading it asked for. A page at the site root has no folder to be named
  for and is written under its own name, as before. `pageFolder` answers the
  immediate parent, which is what makes one folder one cheatsheet rather than
  one top-level section with everything below it in it, and `groupCheatsheets`
  is the one function the write, the plan, the manifest and the collisions all
  read - the same argument `carryingPages` makes one step earlier.
- **A heading read off a name is read as prose**, through `prose`:
  `somePageName.html` is headed `Some Page Name` and the folder `base64Utils/`
  heads its cheatsheet `Base 64 Utils`. Four breaks, each a shape a real file
  name has - a separator the name already carried, a case change, an acronym run
  before a capitalised word, and either side of a digit run - so
  `parseHTMLString` is `Parse HTML String` rather than `Parse H T M L String` or
  `Parse HTMLString`. Only the first letter of a word is touched, because a site
  that wrote `HTML` meant it and lower casing the rest would answer `Html`. A
  `<title>` is left exactly as the site wrote it: a file name is written for a
  filesystem and a title was written to be read.
- **A folder's sections read in the order the site reads.** The `Map` the
  grouping is built on iterates in insertion order and pages are pushed in the
  order `crawlSite` hands them over, which is sorted by path, so there is no
  second sort to disagree with the first. The case holds the grouped page
  against `crawlSite` itself rather than against a list written beside it, which
  is the only form in which the claim - that the two agree - is actually
  asserted.

### Fixed

- **A name is no longer the one thing the collision report could not settle.**
  `index.html` in two folders was the case the flat output folder collided on
  most, and it was reported rather than resolved because naming belonged to this
  item: `guide/index.html` and `reference/index.html` are now `guide.html` and
  `reference.html`. What is left is the two the grouping cannot settle - a
  repeated folder name under different parents, and a root page named for a
  folder beside it - and those are still refused rather than overwritten, now
  one finding per dropped cheatsheet instead of one per page, so a folder of
  four pages that lost a name is one sentence. A finding writes a folder with a
  trailing `/`, which is the whole of what tells `docs/` from `docs.html` in a
  sentence naming both.
- **A name is claimed without case**, so the check cannot be walked through on
  the filesystems most site owners have. `a/Guide/` and `b/guide/` want
  `Guide.html` and `guide.html`, which are two files on Linux and one file on
  Windows and macOS: comparing the names as written wrote both there, left the
  first one's material overwritten by the second, and reported and recorded two
  cheatsheets with one file on disk and an exit code of `0` - the exact outcome
  the collision check exists to rule out, reached through the check itself. The
  second is now dropped and reported like any other collision, and the finding
  names both spellings, since one of them printed twice would read as a plain
  repeat rather than as the two names a case collision is made of.

### Changed

- **The manifest's shape is `2`**, because a page entry's `source` became
  `sources`: a cheatsheet named for a folder is made of every marked page in it,
  and a scalar field left pointing at the first is a field whose meaning changed
  in silence. `headingSource` gained the value `folder`, which no marker names -
  `HEADING_SOURCES` is still the two values a site writes.
  **`readManifest` reads every shape this tool has written**, per
  `MANIFEST_READABLE`, rather than only the current one. The folder is taken
  from where the file is rather than from anything inside it, so an older
  manifest answers that question as well as a current one - while refusing a
  version-1 file would make an existing `cheatsheets/` folder invisible and
  cause exactly the second section beside the first that the manifest exists to
  prevent. The run rewrites the file, so one run heals the shape, and a version
  this tool has never written is still passed over.
- **`renderPage` is `renderCheatsheet`** and takes a cheatsheet rather than a
  page, since a cheatsheet is what is written. `pageFilename` answers the
  folder's name, `plannedPages` carries `sources` and a `headingSource` instead
  of one `id` and one `source`, `writePages` carries a `name` and `sources`
  instead of one `id`, and the report line names every source of a grouped page
  - one naming only the first would read as the others having been dropped,
  which is what a collision finding means.
- **A generated page's file name moves for every page that sits in a folder.**
  A site owner who committed `cheatsheets/install.html` from `guide/install.html`
  gets `cheatsheets/guide.html` on the next run, with the old file left where it
  was: the tool writes what the site has and removes nothing it did not write.
  The project version is a minor step because the versioned public surface is
  `api/cheatsheet/` and nothing in it moved; the tool's own artifact carries its
  own compatibility number, and that is the one that was raised.
- **`README.md` states the naming and the grouping**, which is what a site owner
  reads before pointing the tool at their own checkout: a folder as a subject, a
  root page under its own name, the prose conversion, and the two collisions that
  are left.

## [1.0.0-alpha.1.3.0]

### Added

- **`tools/cheatsheet-site.mjs` records the folder it resolved**, in
  `cheatsheet-site.json` inside that folder, and a later run reads it through
  `readManifest` before the ladder is consulted. The manifest names the folder's
  own site relative path and, per generated page, its source, its file name, its
  heading and which source that heading came from - everything a reader needs to
  find the generated section without recomputing the ladder, **The Menu Element**
  being the one in `TODO.md` that will. Written from the answer rather than
  during the resolution, so `resolveOutput` still creates nothing, which is the
  only reason its second candidate is reachable at all. Where the file sits
  outranks what its `output` field says, so a renamed or copied folder is the
  folder a site owner has, and this run rewrites the field, so a stale one heals.
- **`--dry-run` reports the folder and the pages a run would write, and touches
  nothing** - no folder created, no page written, no manifest. It is nearly free
  for the reason the manifest is careful: resolving already creates nothing, so
  what is left is not calling `writePages`. Both modes report from one plan,
  `plannedPages`, so what a dry run promises and what a real run does cannot
  drift - held by comparing the two reports line for line rather than by
  comparing the plan with itself.
- **The marker's value chooses the page's heading**, through `headingFor`:
  `data-cheatsheet="title"` reads the page's own `<title>` and
  `data-cheatsheet="page"` reads its file name, trimmed and matched without
  regard to case because an attribute value is written by hand. The file name is
  taken verbatim - **Convert a camel case file name to prose** is the next item
  under the same header. A value naming neither source is a finding against the
  page it was written on, naming the source that did answer, and a value a page
  cannot honour is a finding too: an explicit `title` on a page with no `<title>`
  is reported where the default on the same page is not, because the default has
  a documented fallback and the ask does not. Two sources named on one page is a
  page asking for two headings, so the first in source order wins and the
  disagreement is reported rather than left to the last write.

### Fixed

- **A second run over an unchanged site writes the same bytes into the same
  folder.** It did neither. Run one found `cheatsheets/` free and wrote there, so
  run two found that name taken - by its own output - and resolved
  `cheatsheets/cheatsheets/`: a site owner who ran the tool twice had two
  cheatsheet sections, one of them stale, nothing overwritten and nothing said
  about it. The manifest is what closes it, and the case that pins it deletes the
  manifest and watches the second run land in the second folder, so what the
  file buys is asserted rather than described. Byte identity is held over three
  runs with the manifest included in the comparison, and paired with the case
  that keeps it from meaning frozen: a page the site changed is the only
  generated page that changes.
- **A generated page's heading no longer ignores what the page asked for.**
  `collectMarked` had carried the marker's value through without judging it since
  the collector was written, and `renderPage` took the `<title>` with the file
  name behind it whatever the value said - so a page marked
  `data-cheatsheet="page"` was headed from its title, in silence, and the two
  values the attribute accepts meant nothing.

### Changed

- **`README.md` states the heading values, the dry run and the manifest**, which
  is where a site owner pointing the tool at their own checkout reads what it
  will leave behind. The generated folder now carries `cheatsheet-site.json`
  beside the pages, and four cases in `tools/test-cheatsheet-site.mjs` that
  asserted the folder's contents were updated to expect it.

## [1.0.0-alpha.1.2.0]

### Added

- **`rowSlot` and `sectionSlots` in `api/cheatsheet/layout.mjs`**, both on the
  published surface through `api/cheatsheet/index.mjs`. `sectionSlots` is the
  subset of a layout's holding slots a section can reach - the title, the
  subtitle and the footer lockup hold a kind each and are filled from named
  fields of the document, so counting every slot carrying `holds` would count
  three places a section can never go. `rowSlot` is the one of them a
  composition sets its rows in, and it is what `composeSheet` now places from.

### Fixed

- **The resolved slot is what the rows are placed from**, which closes the
  limitation the `1.0.0-alpha.1.1.0` note below records in its own words: *"what
  resolution buys, for now, is the refusal and not the placement"*. `rowsFor`
  called `slotForSection` for its refusal and threw the answer away, and
  `composeSheet` took every figure of the code block - the padding ceiling, the
  two usable measures, the spacing the fill floor allows, the fill it reports,
  and the `x` and `y` of every row - from the design language's `bands.code` and
  `divisions.panel` instead. The same region was written in two places and only
  one of them was read, so a layout that moved its panel moved the ground and
  left the rows behind, and a layout keeping a slot per kind drew both streams
  in the code panel while the slot the document had resolved stayed empty.
  Measured 2026.11.03 against a layout with a second `listing-panel`: six rows,
  all at the code panel's own `x`, and the resolved slot never filled.
  `composeSheet` now measures and places against `boxOf(layout,
  rowSlot(layout))`, for a compact document as well as a formal one. On the
  recorded layout that box is the language's panel to the pixel, so the eleven
  sheets and every committed fixture reproduce byte for byte.
- **A layout that keeps nowhere for a section is refused at the layout's own
  path**, where the schema used to accept it and the composition used to blame
  the document for it. `holds` is optional per slot and most slots hold nothing,
  so a layout omitting it everywhere - which every layout written before the
  field existed does - passed `readLayout`, composed a compact document, and
  refused a formal one with `document.sections[0].slot asks for "entries"`. The
  schema said optional, the composition said required, and the message named the
  wrong file. The requirement is now counted once, over the whole layout, beside
  the other cross references `readLayout` makes: `layout.slots: keep nowhere for
  the content of a section ... One slot has to hold "entries" or "listing"`. Both
  document shapes get that one answer.
- **And a layout that keeps two of them is refused by the same count.** A
  composition sets one stream of rows, so which slot a section goes in stops
  being a choice the moment a layout offers two - `slotForSection` already
  refused two slots holding *one* kind and said so, and the kinds split across
  two slots went through. Named back with both slots, so the file that is wrong
  says which lines are wrong. The refusals are kept on `rowSlot` as well, since
  `rowsFor` takes a layout nothing read and a placement from `undefined` draws
  every row at `NaN`.

### Changed

- **`README.md` and `CONTRIBUTING.md` state the one-slot rule**, which is where
  a caller writing a layout for `--layout <path>` reads it. Neither said how
  many slots a layout keeps for a section, and the answer had been "one" since
  the field was added and enforced nowhere.

## [1.0.0-alpha.1.1.0]

### Added

- **A section's `slot` is resolved against the layout, by `slotForSection` in
  `api/cheatsheet/layout.mjs`.** `SECTION_KINDS` names the two kinds a section
  may ask for, `kindOfSection` reports the kind a section asks for, and `rowsFor`
  takes an optional second argument: handed a layout it resolves every section
  before it projects a row, and handed none it projects exactly what it always
  did. `composeSheet` passes one, so the resolution is on the composition path
  and the three names are on the published surface through
  `api/cheatsheet/index.mjs`.
- **The site collector scans a start tag rather than searching it**, through a
  private `startTagAt` in `tools/cheatsheet-site.mjs` that walks from the `<`
  tracking whether the cursor is inside a single or double quoted value. Where
  the tag begins, where it ends and the text an attribute is read out of now all
  come off one scan, so the three cannot disagree with each other.

### Fixed

- **A section naming a `slot` this layout cannot answer is refused by name,
  rather than drawn in the code panel regardless.** `SheetSection.slot` is documented as
  the field that points outward and `slotsHolding` is the query that answers it,
  and nothing on the composition path called it: `rowsFor` concatenated every
  section's rows into one stream regardless, so
  `{ title, sections: [{ slot: "brand", entries: [...] }] }` validated, composed
  and drew its entries in the code panel with no refusal and no note. The model
  said one thing and the drawing did another, which is the one failure a document
  model defined to be independent of the layout cannot afford. Four answers now,
  each a different mistake: a kind that is no kind at all, a real kind a section
  may not ask for - `heading` and `brand` are filled from the document's own
  title, subtitle and brand assets - a kind this layout holds no slot of, and a
  kind more than one slot holds, which a composition placing one row stream
  cannot choose between. Every refusal carries the section's own path, so
  `document.sections[1].slot` names the one that is wrong rather than the
  document. The field stays a plain string in the document schema on purpose:
  the kinds are the layout's, and validating against them in `document.mjs`
  would be the model reading a layout. What resolution buys, for now, is the
  refusal and not the placement: the projection is still one stream of rows and
  the code panel still draws it, so a layout keeping a separate slot per kind
  resolves two slots and fills one. On this repository's sheet the two resolve
  to the same panel, which is why the distinction does not show here.
- **A `>` inside an attribute value is no longer read as the end of a start
  tag**, which failed two silent ways on markup that needs no escaping to be
  written. Before the marker, `<div title="a>b" data-cheatsheet><pre>x</pre></div>`
  collected **nothing**: the `>` in the value looked like the end of the tag, so
  the marker read as sitting outside one, the candidate was dropped, and the page
  contributed no block and raised no finding. Inside the marker's own value,
  `<div data-cheatsheet="a>b"><pre>x</pre></div>` collected the **wrong** thing:
  the tag was cut at that `>`, so the value came back as `"a` and the remainder
  of the start tag was carried onto the generated page as content.
- **And the same boundary is read when counting to the closing tag.**
  `<div title="a/>b">` is a plain open, and taking the first `>` ended the tag
  early and left a `/` in front of it, so the XHTML self-close test read it as
  one, the depth never rose, the first `</div>` closed the marked element, and
  everything after it was dropped. Silently: the count reached zero, so the page
  looked cleanly closed. Found while fixing the two above, from the same cause.

### Changed

- **`.claude/constants.md` records semantic versioning**, which the
  `1.0.0-alpha.1.0.0` note below listed as deliberately outstanding. The standing note
  put that rewrite after the **release** of the first semantic version rather
  than after the switch, and `v1.0.0-alpha` was tagged and published on
  2026.11.02, so it fired. The **Versioning and releases** rule is replaced and
  carries the stage suffix; the other five rules in the file are untouched.
- **`TODO.md` opens by saying the project is in released mode**, where it had
  said dated. A roadmap section still states its intent rather than naming a
  size, and every changelog entry below `1.0.0-alpha.1.0.0` is still keyed by the date
  it was applied.
- **`CONTRIBUTING.md` documents `slot`**, which it had not: what a kind is, why
  a document names a kind rather than a slot, and the refusal a section gets for
  asking to be put where nothing reads a section from.

### Notes

- **One scanning limit is kept rather than closed, and is stated in the file's
  header.** A *closing* tag spelled inside an attribute value - a
  `title="</div>"` on some other element inside a marked `<div>` - still closes
  the marked element there, because the depth count looks for one name rather
  than tokenizing every tag it passes. It is one step past the markup a site may
  legally write, since an unescaped `<` in an attribute value is a parse error
  where the `>` this version fixed is not, and closing it needs the walk to pass
  over whole start tags: a tokenizer rather than a patch. It is silent when it
  happens and there is a case measuring that, so a later fix has an expectation
  to flip instead of a behaviour to discover.
- **`cross-os-social` is still refusing every call**, measured again on
  2026.11.03 with the same `The build is older than the source it came from`
  that 2026.10.15, 2026.10.27 and 2026.11.02 met. No route record and no drift
  reading could be taken. Nothing was owed a draft this run in any case: the
  watch pattern matched the eleven original JPEGs, all already in the ledger,
  and no image was created.

## [1.0.0-alpha.1.0.0]

### Added

- **A formal section can carry a code listing.** A section holds `entries` or
  `lines`, exactly one of the two, and `lines` is the same line shape the
  compact `code` array has always carried - a text and an optional syntax role.
  `rowsFor` in `api/cheatsheet/layout.mjs` passes a listing through as rows
  unchanged, which is the only correct projection for one: its indentation means
  a nesting level and its role means a syntax colour, so a layout that re-wrapped
  or re-indented it would be changing what the document says rather than how it
  is set. `SLOT_KINDS` gained `listing` beside `heading`, `entries` and `brand`,
  and a slot's `holds` may now name one kind or several - this sheet's own
  `code-panel` names both, because entries become rows and a listing already is
  rows.
- **`tools/test-render-formats.mjs` pins the output surface against committed
  output, one render per format.** The SVG is the committed `sheet.svg` byte for
  byte, which is the claim worth making about that format: the surface adds
  nothing to the composition's own markup. The fragment is committed in full as
  `tools/fixtures/sheet.fragment.html`, the built-in raster at scale 1 is the
  committed digest reached through the door, and every render's report -
  media type, extension, route, pixels, `publishable`, family, notes - is
  committed as `tools/fixtures/sheet.renders.json`. `jpeg` and `webp` pin their
  declared surface rather than their bytes, and skip with the install command on
  a clone with no browser: an engine's raster moves with its build, its platform
  font stack and its codec, none of which is this repository's change, and a
  digest over them would fail on somebody else's release schedule. A case holds
  that there is an expectation for every format the surface names, so a sixth
  arrives with a pin or with a stated reason it has none.
- **`tools/fixtures/sheet.mjs`** holds the fixture document and its seed, beside
  the files it is pinned as. Two test files now pin that sheet at two layers -
  the composition in `test-render-fixture.mjs`, the output surface in
  `test-render-formats.mjs` - and a copy in each would drift silently, because
  the two pin different artifacts and nothing compares them.
- **`tools/cheatsheet-site.mjs`**, a dependency free script that crawls a site
  tree, collects the content it has marked with `data-cheatsheet`, and writes a
  cheatsheet page per source page that carried any. It runs against somebody
  else's checkout, so every import is a Node builtin and nothing assumes this
  repository's layout. With no parser available the collector scans: it counts
  tags of the same name to find where a marked element ends, refuses a name that
  merely starts the same way on both the opening and the closing side, ignores a
  comment and a `<script>` and a `<style>` on both counts - a marker inside one
  is not a marker and a tag inside one is not a nesting level, so a `</div>`
  written in a script string does not end the element early - and reports markup
  it could not read as a finding against its page rather than writing a page
  with the rest of the file in it.
- **The output folder is resolved before anything is written.** `cheatsheets/`
  under the site root, then `cheatsheets/cheatsheets/`, then
  `cheatsheets/cheatsheets_0/` counting upward until a name is free, bounded at a
  hundred tries. Resolving creates nothing, which is what makes the ladder
  reachable at all - a resolution that created the folder as it tested it would
  find its first candidate taken by the time it considered the second. A file
  with the folder's name counts as taken, and every name after the first sits
  inside the first, so a site ends up with one `cheatsheets/` however many runs
  have resolved a name under it.
- **Two pages wanting one output name is reported rather than resolved.** The
  output folder is flat and a generated page takes its source file's base name,
  so a site with `guide/index.html` and `reference/index.html` marked has two
  pages asking for `index.html`. Neither is overwritten: the first in page order
  is written, the second is a finding naming both, and the run exits non-zero
  like any other finding. Qualifying the name instead would be a naming scheme,
  and naming belongs to the parent tag method.
- **`tools/test-drawing-credit.mjs`** holds the drawing-credit rule: the exact
  trailer, the refusal of the dangerous reading, and a case that fails any queued
  item listing the collaborator among its own steps.

### Changed

- **The compact document shape is no longer called provisional, because both
  shapes are permanent.** The word carried a promise - that the twenty-eight
  committed `sheet.json` documents would be ported to `sections` and the word
  retired with them - and the port would lose information rather than move it.
  With a listing kind in the formal model the port is available and lossless,
  and the compact shape is what it always was: the shorthand for a document of
  one listing, since `{ title, code }` says exactly what
  `{ title, sections: [{ lines: code }] }` says. A case composes both through the
  whole algorithm and compares the markup, which is where that claim would break
  if it were only a claim. `PROVISIONAL_SCHEMA` is `COMPACT_SCHEMA`,
  `ProvisionalDocument` is `CompactDocument`, and
  `tools/cheatsheet.mjs --data-only` reports `shape: "compact"` rather than
  `"provisional"` - a marker that says which shape a consumer is holding instead
  of how long it has left. Not one document was rewritten.
- **"Add `graphic-designer` as a collaborator" means a `Co-Authored-By` trailer,
  and the exact text is in `CONTRIBUTING.md`.** The rule was stated in three
  places and satisfied in none, and the reason was that it read two ways. The
  repository-collaborator reading is not merely unintended: `graphic-designer` is
  a real GitHub account registered in 2014 and belonging to someone with no
  connection to this project, so acting on that reading would hand push access to
  a stranger. The trailer's email is the address this repository already credits
  agent work to, because GitHub attributes a co-author by email and never by
  name. Whoever writes the commit adds it; it is not a step the work carries out,
  which is why the conventions under **New Cheatsheets** now point at the rule
  instead of asking more than fifty queued items to do something a run cannot.
- **`themePairings` resolves the rowed slots through `slotsHolding`** rather than
  by comparing `holds` for equality. The equality test measured nothing the day a
  slot could hold two kinds, and what it stopped measuring was the six syntax
  inks on the code panel - the only pairings on the sheet that are not on a slot
  of their own.
- **This repository versions semantically from here**, which is what finishing
  **Implement Cheatsheet API** was the condition for. See **The versioning
  changed on 2026.11.02** above for what that means and what it leaves alone;
  this is the first version under it, and the dated sections below are
  untouched.

### Notes

- **`.claude/constants.md` still records the policy this version replaces.** Its
  **Versioning and releases** rule says the repository cuts no releases and
  bumps no semantic version, and a run does not edit that file - it is the
  operator's. The standing note that asked for this switch anticipated the
  collision and put the constant's rewrite after the **release** of the first
  semantic version rather than after the switch, so it is deliberately still
  outstanding. The one line that needs changing is the rule's opening sentence.
- **The drawing-credit rule is now checkable but still not automatic.** A commit
  that creates a `sheet.json` or writes a render out carries
  `Co-Authored-By: graphic-designer <noreply@anthropic.com>`, and whoever writes
  the commit adds it: a run records a commit mode in a two-line file and does not
  call `git`, so nothing in the work itself can.
- **`cross-os-social` is still refusing every call**, measured again on
  2026.11.02 with the same `The build is older than the source it came from`
  that 2026.10.15 and 2026.10.27 met. No route record and no drift reading could
  be taken. The watch pattern is not the fault: it matched the eleven original
  JPEGs, all already in the ledger, which is a quiet day rather than a stale
  recipe.

## [2026.11.01]

### Added

- **A document can be read from a file.** `readDocumentFile` in
  `api/cheatsheet/files.mjs` takes a path, parses the JSON, and holds it to
  whichever of the two document schemas it is written in - reporting which one
  did. It is in `files.mjs` rather than in `document.mjs` because reading a file
  is `node:fs`, and `document.mjs` is in the static graph of `index.mjs`, which
  the page loads with a bare `import`. `readDocument` beside it is still the
  plain-object form, and the file route calls it rather than repeating the
  refusals, so a bad field comes back as
  `document.sections[2].entries[1].term` either way.
- **JSON is the only input format, and another one is refused by name.** A path
  ending in `.yaml`, `.yml`, `.toml`, `.json5`, `.jsonc`, `.md` or a module
  extension is turned down with what to do instead - a parser this repository
  does not install, or a plain object a caller imports and hands over - before
  the disk is touched. `JSON.parse` on a YAML file reports a syntax error at
  character 1, which says the file is broken when what is true is that it is a
  file this reader was never going to open. A folder is refused as well: which
  file in a folder is the document is a catalog convention, and nothing in this
  layer may assume this repository's layout.
- **`tools/cheatsheet.mjs --document <path>` composes a document that is not in
  the catalog.** Every route into the command was a manifest slug until now, so
  a sheet `tools/build-manifest.mjs` had never seen could not be rendered at any
  format - which made the command a catalog tool with a renderer behind it
  rather than an entry point for a document. Both routes report the same fields,
  with a new `source` saying which flag named the sheet, because a consumer
  parsing `--json` should not have to branch on which was typed.
- **`examples/render-formats.mjs`, one worked example per output format.** It
  composes the document the other two examples compose, once, and renders it to
  all five formats through `renderOf`, reporting which route answered, which
  family drew, the pixels, the bytes and whether the result may be shown to a
  reader. Three of the five need nothing installed; `jpeg` and `webp` are
  browser only and come back with the reason rather than bringing the run down,
  which is what lets the whole example run on a bare clone.

### Changed

- **The static import walk crosses the folder boundary**, in
  `tools/test-sheet-render.mjs`. It followed only `./` specifiers inside
  `api/cheatsheet/`, so "the published surface reaches no Node builtin" was
  true of thirteen files and silent about everything past them - including the
  vendored drawing surface the page actually draws through. A specifier is now
  resolved against the directory of the file that wrote it, the way the runtime
  resolves one, which takes the walk into `graphic-design/index.js` and down
  through its chunks. It also reports a bare specifier, which is the
  module-level form of "nothing to install", and the two entries the accent
  reader loads on demand are walked as roots of their own, because the page does
  load them. Seventeen modules in the static graph and eleven in the on-demand
  one, with no builtin and no bare name in either.
- **The worked examples write through `api/cheatsheet/` rather than through the
  drawing surface underneath.** `reproduce-sheet.mjs` and `restyle-sheet.mjs`
  both called `writeComposition` from `graphic-design/files`, which worked and
  was a hand copy of the route this layer published on 2026.10.31 - so the
  published route had no example at all. Both render with `renderOf` and write
  with `writeRender` now. One visible consequence: the restyled sheet is
  `splicing-arrays-ember.svg` rather than `splicing-arrays.ember.svg`, because a
  derived filename is slugged. Both report the file repository relative, the way
  `render-formats.mjs` does - `writeRender` hands back a resolved path, and an
  absolute one is the single figure in these reports nobody can compare against
  anything, besides carrying the reader's own home folder on Windows.
