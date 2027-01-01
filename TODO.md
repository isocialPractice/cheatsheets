# TODO

Planned work for this cheatsheet example repository. `## Current` holds the
next items to complete, in order; the level 2 sections below it are the
roadmap those items are drawn from.

This project is in **released mode** as of 2026.11.02, when its first version
was tagged and published - `1.0.0-alpha` then, `1.0.0-alpha.1.0.0` now. It was dated for as long as the deliverable was a page
and a folder of images; what changed is that there is an API a caller writes
against, so a version is the only honest way to say what moved under them. A
roadmap section still states its intent rather than naming a major, minor or
patch update, and **Version Priority** resolves the size from that. Every entry
in `CHANGELOG.md` below `1.0.0-alpha.1.0.0` is keyed by the date it was
applied, written `YYYY.MM.DD`, and stays exactly as it is. Every version from
it is written `1.0.0-alpha.X.Y.Z`: the core holds at `1.0.0` while the stage is
`alpha`, and the work moves the triple after it.

## Current

- [ ] `card-graphics-and-essential-data`: Compose a row of cards, each a small drawn graphic over a term and a short line
  - **Issue**: A composed sheet can only say something two ways. `SLOT_KINDS` in `api/cheatsheet/layout.mjs` offers entries, which draw a term, a signature and a description as rows down one panel, and `listing`, which draws code lines. Neither draws a short idea as a unit a reader takes in at a glance, so a subject whose shape is four parallel ideas rather than one sequence has to be written as a listing and read line by line.
  - **Goal**: A new slot kind composes a row of cards across the panel, each card a drawn graphic over a heading and one or two lines of text, sized from the theme's step so three or four fit the panel's width. The graphic is composed through the API's own element builders rather than loaded, which is the rule every sheet here follows: no folder commits a raster. A document says what the cards hold and the layout decides how they divide the panel, so the same document composes at any set's measure.
  - **Done when**: A sheet document naming the new kind composes through `node tools/cheatsheet.mjs --generate`, `tools/test-sheet-composition.mjs` holds the card row's divisions and gaps against the theme's step, and `tools/test-contrast.mjs` measures each card's ink on its own ground.
  - **Evidence**: `.user-feedback/img/card-graphics-and-essential-data.png` (local only; four cards in a row, each a small diagram over a bold term and one sentence, with the cards sharing a tinted ground against the page)
  - From: Implement Cheatsheet API `->` The Core Model
- [ ] `categories-in-a-subject`: Compose a sheet out of nested compositions, one per category of its subject
  - **Issue**: A sheet composes as one panel over one grid. `composeSheet` in `api/cheatsheet/compose.mjs` draws the document's sections down a single code panel, and `layoutFor` divides the canvas into the nine structural rectangles once, so there is no way to draw a subject as several self contained blocks, each with a heading and content of its own. A subject that divides into categories is written today as one listing with comment lines standing in for the divisions, which says the divisions are remarks rather than structure.
  - **Goal**: A document may nest a composition inside a slot, so a panel carries two, three or four blocks laid out on the parent's grid, each block composing its own heading and its own content through the same code path the whole sheet uses. The nested block inherits the parent's theme, so one sheet reads as one design, and the layout decides how the panel divides rather than the document naming pixels.
  - **Done when**: A document carrying nested compositions composes through `node tools/cheatsheet.mjs --generate`, each block's regions tile the parent slot with no overlap in `tools/test-sheet-composition.mjs`, and `tools/test-sheet-render.mjs` finds the nested text as `text` elements in the markup as it does the top level runs.
  - **Evidence**: `.user-feedback/img/categories-in-a-subject.png` (local only; four blocks in a row, each a small drawn mark over a category name, a sentence defining it and a bolded example line, the four together covering one subject)
  - From: Implement Cheatsheet API `->` The Core Model
- [ ] `difference-between-two-area-of-subject`: Draw two matched blocks side by side so a sheet can contrast two areas of one field
  - **Issue**: Nothing in the composition model pairs two blocks and holds them to the same measure. A sheet drawn to contrast two approaches has to repeat the structure by hand in one listing, so the two halves drift apart in length and in treatment and a reader cannot line up what each says against the other. `layoutFor` divides the canvas into one column of content, so there is no slot that is one of a matched pair.
  - **Goal**: A document may name two blocks as a pair, and the layout draws them as equal halves of the panel on a shared baseline grid, with each half carrying its own heading, its own list of points and its own closing line. Matched means measured: both halves take the same type scale, the same inner padding and the same row positions, so the first point of one sits level with the first point of the other. It builds on the nested composition of `categories-in-a-subject` rather than repeating it, the pair being two nested blocks held to one measure.
  - **Done when**: A paired document composes through `node tools/cheatsheet.mjs --generate`, and `tools/test-sheet-composition.mjs` asserts the two halves share their row baselines and their inner padding to the pixel.
  - **Evidence**: `.user-feedback/img/difference-between-two-area-of-subject.png` (local only; two blocks side by side, each a drawn mark over a heading, a boxed list of three points and two closing lines, the two halves level row for row)
  - From: Implement Cheatsheet API `->` The Core Model
- [ ] Hold a demo's own `srcdoc` document to answering, in `tools/test-demo-pages-browser.mjs`
  - **Issue**: `workers-broadcast-channel` is the first demo in the catalog to write a document of its own - two `srcdoc` witness frames, each opening the channel and echoing the page's post - and no claim in the suite reads one. The page's only evidence that the frames are on the bus is the echo it reports on **Broadcast a row**, and the handler is written to say `nothing came back, so nothing else is on this name` in the refusal amber when none arrives. That line satisfies every committed claim: the control answered, the line is one of the two tones, and no count in it crosses one while its wording stands still. So a witness document that stopped parsing, or stopped opening the name, leaves all 100 cases of `tools/test-demo-pages-browser.mjs` green while the demo teaches the opposite of its subject - the same shape as the doubled `</body></html>` the claim added this turn was written for, where what hid the defect was the engine rather than the panel. Read in the engine on 2027.01.01, both frames answer and the demo is right today: they read `Frame one: heard 3 row(s)` and `Frame two: heard 3 row(s)` in the accent and the panel reports `heard back from: frame one, frame two`, at 1280x900 and at 390x844 alike
  - **Goal**: A proposal to evaluate, not a defect. One claim beside the ones already in `tools/test-demo-pages-browser.mjs`, and of their shape - about any demo rather than about this one: after the pressing pass, every frame the demo document carries a `srcdoc` on has a reachable `contentDocument` whose `body` holds text. The frames are read off the page rather than from a list here, so the next demo to write one is covered by existing. A frame with a remote `src` is left alone, which is what keeps **Google Maps Embed** out of it: that frame holds a third party's document and is unreachable by definition
  - From: New Cheatsheets `->` HTML/CSS

### Create and Deploy GitHub Pages Override

## GitHub Pages Deployment

Publish the example page as a GitHub Pages project site, deployed from an
Actions workflow on the default branch rather than from a branch or folder.
The page is a single hand written HTML file that already serves from the
repository root, so the root is the site and no generator is needed. Work
this section through the automation's GitHub Pages instructions, which own
site work however it was raised.

**Intent**: stand up the deployment that the repository has never had.

Nothing is outstanding here. The deployment was stood up on 2026.10.14, and the
last open question closed on 2026.10.26: the eleven reference JPEGs do not ship
in the artifact, which is 88.5% of its bytes removed for files nothing on the
site asks for. The step is in the `build` job, the reasoning is **What the site
does not carry** in `CONTRIBUTING.md`, and `tools/test-pages-media-type.mjs`
holds both the step and the absence of any reference to the folder from a file
that does ship.

## Preview Links and Example Loading

The README points readers at a third party HTML preview service, and
`selectExample()` in `index.html` branches on that service's URL to load
examples and images from a CDN instead of from the repository. A published
Pages site makes both unnecessary: the page is served from the repository,
so relative paths resolve on their own.

**Intent**: replace the preview workaround with the real site.

**The image loading states this section spent three days measuring no longer
exist**, and the dates are worth keeping because they are what the change of
course was decided against. The probe was patched on 2026.09.08 to read
`this.status` rather than the reason phrase, which HTTP/2 does not carry; the
`file://` measurement on 09.09 found `fetch` and `XMLHttpRequest` refused
alike, so the element was handed the sheet rather than told about it; and the
09.10 measurement found a shown element with nothing decoded holding a zero
height box until a stalled request timed out. On 2026.09.24 the page began
composing its sheet from a document instead of fetching a raster, which
removed the request all three were about.

Nothing is outstanding here either, as of 2026.10.16: the site link is the
first thing under the README's level 1 heading, where a reader meets it before
anything else the file has to say. One thing was outstanding about how the
loading is **watched**, found on 2026.11.14, and it closed three days later.

The watching was settled on 2026.11.19. The flake found on 2026.11.14 was the
wait rather than the page: `#curCheatSheet` keeps the outgoing graphic while the
next document is in flight, so `waitForSelector("#curCheatSheet > svg")` was
answered by the previous sheet on every selection but the first, and under load
the evaluate after one could read the sheet the reader had moved on from. All
twenty wait sites in `tools/test-example-selection.mjs` now wait on the
graphic's own `<title>` matching the sheet that was selected. The page is
unchanged, deliberately: clearing the box before selecting would answer the same
question and cost the page the reservation *nothing below the sheet moves while
the graphic is still in flight* exists for.

## Page Structure and Responsiveness

`index.html` declares its language, carries a viewport tag, links the
repository favicon, lays its two columns out as a wrapping flex row that
becomes a single column below 768px, draws itself in the design language, and
names the selected example in the image's alt text. Every text and background
pair it renders has been measured against its contrast floor, and the layout
is asserted in a real engine as well as in the source text.

**Intent**: make the published page readable on the devices that will reach
it once it is public.

Nothing is outstanding here. Two suites hold what the section settled:
`tools/test-contrast.mjs` for the pairings, and
`tools/test-page-structure-browser.mjs` for what the rules render. The last
open case closed on 2026.10.27: the one wait in
`tools/test-sheet-accent-arrival-browser.mjs` that covers a deliberately held
dependency is sized for a loaded machine rather than an idle one, at
`HELD_ARRIVAL` of 60 s with the reason in that file's header, and on reaching
the ceiling it reports where the page had got to rather than timing out bare.

One further item was taken in here on 2026.12.01,
`dropdown-for-select-example-to-bottom`, which gave the example control room
below it for the list the catalog now hands it. It is finished and was archived
into `## Complete` on 2026.12.03.

## Cheatsheet Catalog

The page builds both dropdowns from `cheatsheets.json` and composes the chosen
sheet into a reserved box, so a cheatsheet is added by committing a folder and
regenerating the manifest rather than by editing the markup. The category is
selected on arrival only while exactly one exists; the `testEnvironment` block
and the placeholder `src` beside it are both gone.

**Intent**: let the page carry more than one cheatsheet without hand editing
the configuration block for each.

The manifest pipeline is the one prerequisite for every item in **New
Cheatsheets**, and as of 2026.09.24 it is in place end to end.
`tools/build-manifest.mjs` walks the tree, composes every `sheet.json` for its
box, writes the committed `cheatsheets.json`, and gates the Pages deploy with
`--check`; the eleven array examples are migrated into `javascript/arrays/` and
are what the walk finds; and `index.html` reads the file, keying each option by
its slug id and taking every label from a manifest title, so no path is derived
from display text anywhere. The page is a module and fetches its own catalog,
which is what ended the `file://` route - **Repository Records** holds the
README item that says so.

### The Manifest Pipeline

Nothing is outstanding here. The pipeline was in place end to end on
2026.09.24, and 2026.10.16 added the last thing it was missing as a reader
facing feature: a cheatsheet is addressable by the slug its option already
carried, so `index.html#javascript/arrays/splicing-arrays` opens the page with
that sheet drawn. `tools/test-example-selection.mjs` holds the cases.

### What the Page Does With a Payload

Nothing is outstanding here. The page injected a `run` payload and ignored
every other kind, which was right while `run` was the only kind committed and
stopped being right on 2026.10.26 when the first `embed` payloads landed. From
2026.10.27 an `embed` sheet's `demo/index.html` is framed under the sheet,
under a grant decided once for the catalog rather than per sheet, and the frame
comes down on the next selection and on a category change. The grant is
`sandbox="allow-scripts allow-forms"` since 2026.10.28: `allow-scripts` alone
withheld form submission, which is how a `dialog` is closed from inside itself,
so the **Clipboard and Dialogs** demo shipped with both of its in-dialog
buttons dead in the frame. `CONTRIBUTING.md` records what a demo may rely on
there, `tools/test-example-selection.mjs` holds the grant, the destination and
the teardown, and `tools/test-demo-pages-browser.mjs` presses every control
through a frame carrying the page's own token, which is what makes "the demo
works" and "the demo works framed" two claims rather than one.

The same sentence was owed to the third kind and was paid on 2026.12.08. The
page branched on `run` and on `embed` and on nothing else until then, so the
payload of all eighteen `read` sheets was fetched by nobody: measured on
2026.12.07, a `read` sheet differed from a `run` sheet by four absences and no
additions and was identical to an `embed` sheet but for the frame, and every
case in this file about a non-`run` payload asserted an absence, so "the page
ignores this kind" passed in silence. From 2026.12.08 a `read` sheet's payload
is fetched and listed under the sheet as escaped source, in the box below the
row where a demo is framed, with the file offered in a tab of its own and a
line that says the sheet is read rather than run - the page's own sentence, so
the graphic and the `code` array are unaffected. `CONTRIBUTING.md` records what
a `read` payload may rely on beside what a demo may, and
`tools/test-example-selection.mjs` holds this kind's destination and teardown as
it holds the other two's, plus the one case neither of them can satisfy: that
the page shows something for `read` which it shows for neither `run` nor
`embed`.

Both of the items the feedback inbox added on 2026.12.15 landed on 2026.12.19,
and between them they ended the reading that a demo and a kind are one fact. **A
demo belongs to the folder**: `tools/build-manifest.mjs` records `demoEntry`
apart from the kind and reads a payload as what decides the kind, so a `demo/`
folder is no longer proof of `embed`, and the page frames whatever the catalog
records beside whatever the kind already puts under the sheet - a `run` sheet
shows its console output and its controls, a `read` sheet its source and its
controls. Two `run` sheets, **Rounding and Precision** and **Powers and Logs**,
carry the first demos written that way. **A framed demo is drawn in its sheet's
own colours**, which is the second half: the page sends the set composition's
ground, ink, accent and middle tone over a channel named `cheatsheet-demo`, and
all seventeen demos apply them to the properties their own `:root` already
declared, so a demo opened in its own tab still keeps the site's dark theme.

**And a chart is the first thing this layer composes that changes after it is
drawn.** A document may declare one - two axes, a name and where its point
starts - and `api/cheatsheet/chart.mjs` draws it in the set composition the
sheet names, beside the frame rather than inside it, because the frame has no
origin and the figure is the page's. The demo posts the numbers its controls
hold and the page redraws from them; the channel carries two finite numbers and
drops everything else, and the page accepts a message only from the window of
the frame the current selection put in the document, so neither end can reach
the other's. `tools/test-example-selection.mjs` holds the channel and the
teardown, and `tools/test-demo-pages-browser.mjs` moves a slider through the
frame and reads the drawn point before and after. Nothing else is outstanding
here.

### Catalog Cleanup

Nothing is outstanding here. The `testEnvironment` block and the placeholder
`src` went with the manifest work, and on 2026.10.16 the three lines telling the
reader to open a console stopped being hard wired: the heading blurb, the third
step in the panel and the footnote are now shown together from the selected
entry's `kind`, so only a cheatsheet with a payload to inject asks for a
console.

## Example Script Quality

The example scripts are the repository's product: someone reads them to
learn the method being demonstrated, so a wrong comment teaches the wrong
thing. The undeclared loop counters are fixed: the page injects every payload
as a module, and module scope is strict mode, so an undeclared counter stopped
being a leak and became a failure.

**Intent**: make the examples correct as teaching material.

Nothing is outstanding here as of 2026.10.19, and the section's own claim is
now held by a test rather than by reading. `tools/test-example-comments.mjs`
runs every `kind: run` payload and compares each trailing comment against what
the call logged: 48 of 87 claims were wrong when it was first pointed at them,
22 substantively and 26 by an invisible character. The header comment went
rather than being made uniform, which the item offered as the alternative, and
all eleven files are plain ASCII with a case per file holding them there.

Two faults were measured here on 2026.10.19 and left for later, because the
four items queued then named neither. Both closed on 2026.10.23:
`javascript/arrays/sort-numbers-array` had a `console. log` with a space after
the dot, which parsed and ran and was the only call in the eleven written that
way, and `javascript/arrays/splicing-arrays` held `"Orage"` as a data value,
which took four lines to correct rather than one - the array, the claim that
faithfully reported it, and both again in that cheatsheet's `sheet.json`.
Nothing is outstanding here.

## Raster Export and Example Images

No cheatsheet serves a raster any more. The page composes its sheet in the
browser, so the page weight this section was written to cut is not carried at
all rather than carried more cheaply. What is left is the other half of the
graphic: a rendered media file, produced on demand for something outside the
page, and the eleven hand composed images the design language was measured
from.

**Intent**: keep raster output available where it is still wanted, and say what
the eleven existing images are now for.

The figures the old budget was sized against are worth keeping, because they
are what the change of course was decided on. The eleven images total roughly
20 MB, between 1.5 MB and 2.3 MB each, and at that average the roughly 120
planned cheatsheets would have come to about 250 MB, a quarter of the 1 GB
GitHub Pages limit and unreadable on a phone connection. A composed sheet
commits none of it.

**Both halves about the eleven closed on 2026.10.23.** What they are now is
written at `javaScriptArrays/README.md`, with a pointer from `README.md`:
reference rather than any cheatsheet's deliverable, the evidence
`DESIGN_LANGUAGE.md` was measured off and what a composed sheet is aimed at
reproducing, kept as JPEG because `tools/test-sheet-composition.mjs`
re-measures them against those tables. The collaborator record went into
`CONTRIBUTING.md` beside how a category is added, which is where its item
asked for it: a commit that creates a `sheet.json` adds `graphic-designer`, and
one that only moves or regenerates what is there does not. A render is not in a
commit at all, since `images/` is gitignored.

Its one outstanding item was queued into `## Current` on 2026.12.05 and closed
on 2026.12.07 - a publishable render goes to `images/<id>/sheet.<ext>` by
default - which leaves this section with no items of its own. The render itself
landed on 2026.10.27 as `tools/cheatsheet.mjs`, which composes through the same
layer the page does and takes one of two routes, reporting which answered.
Where it writes is a rule rather than a default - `images/<id>/` when the render
is publishable, and `.tmp/` when it is not - because the social recipe globs the
working tree and drafts a post for whatever lands in `images/`. The
PNG-then-convert pipeline this section expected is not there and needs no
ImageMagick: the browser route encodes WebP directly. Its defaults are the
preset in `CONTRIBUTING.md`, read off that document by a case rather than
copied into the tool.

## Repository Records

The repository has its contributing guidance as of 2026.10.23. The README leads
with the published site link, describes the published site and a local server
as two routes for two different readers, says plainly that `file://` gives a
blank page rather than a degraded one, points at the contributing record, and
carries a **Licence** paragraph naming CC0 1.0 and the two directories scoped
out of the waiver. `CONTRIBUTING.md` holds the rest: what a cheatsheet folder
may hold and which names are reserved, the three commands a category's design
language is derived with, where the generated skill goes and why it is not
committed, that a category whose examples are in a new language needs both a
role table and a derivation of it, the collaborator a drawing commit carries,
and the three checks to run before committing. It was written while the steps
were being taken rather than remembered, which is why it waited for a second
category to exist and then for a second subject going into one.

**Intent**: give the repository the records the automation and a reader both
expect to find.

What is left here is two items whose fix is outside this repository: a standing
constant nothing can currently follow, and a trailer the rule for it asks a
committer to add that no commit carries. Measured again on 2026.11.02: every
`cross-os-social` call, `--version` included, still exits with `The build is
older than the source it came from`. `doctor`, the drift check and
`run --dry-run` have all been attempted on 2026.10.15, 2026.10.27 and
2026.11.02, and all three refused each time, so no route record and no drift
reading has been taken on any of them. The watch pattern itself is still live
and not the fault: it matched the eleven original JPEGs on 2026.11.02, all of
them already in the ledger, which is the quiet day rather than the stale
recipe.

The commit trailer question closed on 2026.11.02, and the answer was neither of
the two readings the item weighed. "Collaborator" means a `Co-Authored-By`
trailer, whose exact text is now in `CONTRIBUTING.md` under **What
"collaborator" means here**; the repository-collaborator reading is refused in
writing, because `graphic-designer` is a real GitHub account belonging to
someone unconnected to this project and acting on it would hand a stranger push
access. Whoever writes the commit adds the trailer, so no item asks for it any
more - the conventions under **New Cheatsheets** point at the rule instead, and
`tools/test-drawing-credit.mjs` fails any queued item that lists it as a step.

The third item closed on 2026.10.27. `node --test` sweeps `test-results/`,
which `tools/test-suite-invocation.mjs` excluded from its own walk, so both
discovery invariants were blind to the one folder the real command does sweep.
The walk now sweeps what the command sweeps and `.gitignore` answers what the
repository owns rather than what is in the suite, with a third case failing on
any discovered file that is a working artifact and naming the remedy.

Recorded 2026.12.07: the day's render and the way it goes out changed in the
git-ignored constants (**Render one sheet, every run** and **Publishing** under
`## Social Media Posting`), and the recipe did not: `cross-os-social recipes
--workspace mcp-todo --from .claude/constants.md --heading "Recipe:
cheatsheet-post" --json` read `drift.differs: false` before and after. A sheet
now renders as JPG, `node tools/cheatsheet.mjs --generate <id> --format jpg
--renderer browser --json`, with no `--out`, because the tool's own default
since 2026.12.07 writes a publishable render to `images/<id>/sheet.jpg` and an
unpublishable one to `.tmp/`; the next sheet is the first in `--list` order with
no `images/<id>/sheet.*` in any format. The reason is Instagram: every post it
took was a JPEG, and the first WebP render, drafted 2026.12.05, was refused
there on three runs while X and Mastodon took it. A draft is now published
through the toolbox smart task `cheatsheet-post`: `cross-os-smart run
cheatsheet-post --dry-run --input draft=<id> --input sites=owed --json` with
that day's draft, then the same without `--dry-run` within 15 minutes. When the
smart task refuses or stops before publishing - not on `PATH`, not approved, its
hash changed, the dry run not ready, or the operator's own Chrome not open with
its bridge, which a scheduled run cannot open itself - the run falls back to
`cross-os-social publish <id> --workspace mcp-todo` and raises a found issue
naming the refusal; after a real run that changed a receipt there is no
fallback that day. A `ready` or `failed` draft is still the day's post, so no
new sheet starts until a failed site is finished.

Recorded 2026.12.07: the 2026.12.05 post of the "Values and Types" sheet, which
reached X and Mastodon and was refused on Instagram as a WebP on three runs, is
finished. The sheet rendered again as JPG, `node tools/cheatsheet.mjs --generate
javascript/general-javascript-overview/values-and-types --format jpg --renderer
browser --json`: 1400 x 1400, 175,947 bytes, `publishable: true`. Left at
`images/<id>/sheet.jpg`, the recipe would have drafted it as a new post to all
three sites (`cross-os-social run cheatsheet-post --workspace mcp-todo --dry-run
--json` read `handled: 1`), so the JPG moved to
`.tmp/social/values-and-types/sheet.jpg`, which the recipe ignores, and the same
dry run read `handled: 0`; the WebP stays in `images/` as that sheet's turn.
Only the draft's `media:` line changed, to that JPG, and `cross-os-social check`
still read `failed` with no violation. The draft went out through the smart
task, Instagram only: `cross-os-smart run cheatsheet-post --dry-run --input
draft=20261205-1134-cheatsheet-post-sheet --input sites=instagram` was ready,
planning "instagram by everyday, then cdp", and the same without `--dry-run`
posted it on the everyday route, with no fallback. The draft reads `published`,
so the next run renders a new sheet. Its Instagram caption carries six
hashtags, one inline and the recipe's line of five, where the global
`social-media-manager` skill allows five; the eleven earlier Instagram posts
carried the same six, and the recipe changes only by the operator's hand.

Recorded 2026.12.16: the audit of whether `## Code Reviews` predicts the review
level of a turn occupying two or more phases is closed as answered, which is the
first of the three endings the 2026.12.15 code review left for it. Two readings
settle it, and both are in the tree rather than in the note's own account. The
automation tool's `agents/code-review.agent.md` now carries the derivation in
writing - "More than one phase applies, or you cannot tell which did: take the
strictest of them", and "A rule that names some phases but not others: the
unnamed ones are `strict`" - so the level of any combination of phases follows
from this repository's three named levels without anyone having to watch a turn
produce one. And the turn the audit was waiting for does not happen here: the 25
code review reports on record, 2026.11.16 to 2026.12.15, each name exactly one
phase. The nearest miss, 2026.11.28, named two as alternatives for a phase it
could not place, derived `light` as the stricter of `Review: none` and `Review:
light`, and applied `light` - derived and applied agreeing on the one reading
there has been. That base rate of zero is structural rather than accidental: an
override header makes a run ignore the regular queue, so a turn is an override
run or a queue run and never both, and the remaining route into two phases is a
user note beside either, which this repository's note has not carried since the
audit opened. So re-opening the check on a weaker condition - the second ending -
would re-open a question whose weak form has already been answered once with
agreement and whose strong form the automation's own rules prevent.

Two things the closure does not reach, both outside this repository. The third
ending's one step - naming the `Applying User Notes` phase in `## Code Reviews`,
which would make every phase's level readable from the block alone instead of
from the block plus the unnamed-phase rule - is the operator's, because a run
never edits a constants file; it is queued in the automation tool's own
`TODO.md`. And `agents/code-review.agent.md` still cites this repository's
`.claude/agent-note.md` as carrying "a check on how many phases a report names",
which was true until the section was closed at the tool's 30-day limit on
2026.12.15 and is stale now. Neither is a file a run here may write.

- [ ] Get the drawing commit's `Co-Authored-By` trailer actually written
  - **Issue**: measured 2026.11.24, and it is the one half of **What "collaborator" means here** nothing closed. That section settles the text - `Co-Authored-By: graphic-designer <noreply@anthropic.com>` - and says whoever writes the commit adds it, "a contributor committing by hand, or the automation that commits on a run's behalf". `git log --grep=graphic-designer -i` returns **0 commits**, which is the same figure the section was written to fix on 2026.11.02: the commit that created the nine `javascript-general` sheets on 2026.11.21 carries no trailer, and neither will the one carrying the seven of `javascript-elements`. So 44 sheet documents have been drawn and credited nowhere
  - **Goal**: give the automation somewhere to put it, or record that it will not have one. `.claude/commit-mode.request` is two lines, a mode and a description, with nowhere to carry a trailer - which `CONTRIBUTING.md` already says - so a run cannot close this from inside this repository however the rule is worded. Either the commit step gains a trailer it adds when the run's diff creates or rewrites a `sheet.json`, or the constant and the CONTRIBUTING section are rewritten to say the trailer is a hand committer's and the automation's commits carry none. The second is a smaller change and is honest; the first is what the section as written promises
  - Filed here rather than as a found issue under `## Current` for the reason the item below it is, and it is the same reason: the fix is outside this repository, so an override header carrying it would suppress the regular queue every run until someone changed a tool this repository does not own
  - `tools/test-drawing-credit.mjs` is not what is short. It holds the trailer's exact text against the section, refuses the collaborator reading, and fails any queued item that lists adding the collaborator among its own steps - all three of which pass. What it cannot read is the commit log, because a test that failed on the trailer's absence would fail on every clone before the commit it is about was written
  - From: version.control = null

## New Cheatsheets

Ten new cheatsheet categories, queued from the user note. Each level 3
section below is one category and becomes one folder at the repository root.
Today the repository holds a single category, so this section is the bulk of
its future content.

**Intent**: grow the catalog from one category to ten without hand editing
the page for each addition.

### Conventions for every item in this section

These hold for every item below, and are repeated on each item only where an
item would otherwise be ambiguous once it is copied into `## Current`.

- **The prerequisite**: the manifest pipeline under **Cheatsheet Catalog**
  must be working before any item here is started. Until then, adding a
  cheatsheet means hand editing `index.html`.
- **Paths** are lower case kebab ASCII, at most three levels deep:
  `<category>/<cheatsheet>/` or `<category>/<group>/<cheatsheet>/`. The human
  readable title lives in `meta.json` and is never derived from a path, which
  is why `HTML/CSS` becomes `html-css` and `C++` becomes `c-plus-plus`.
- **Where a subject's areas of focus go inside a group.** A subject whose sheet
  count is above 1 becomes a group and its areas of focus become the cheatsheets
  under it - except where the subject is already inside a group, because the
  path rule above stops at three levels and `<category>/<group>/<subject>/` has
  used all three. Its areas of focus are then **sibling folders inside the same
  group**, each named with the subject as a prefix, which is what **Google Maps
  APIs** became on 2026.12.22: `google-maps-embed`, `google-maps-markers` and
  `google-maps-geocoding` under `html-css/html-apis/`, rather than three folders
  under a `google-maps-apis` that could not exist. The subject survives in the
  prefix and in the set composition the three share, so a reader of the catalog
  still meets them as one batch.
- **Every cheatsheet folder holds a `sheet.json`**, the cheatsheet document
  the API composes the graphic from. The document is required; the demo
  payload is not. No folder commits a raster: the page composes its sheet in
  the browser through the napkin-sketch package vendored under
  `api/napkin-sketch/`, and a raster is rendered on demand only when
  something outside the page asks for one, per **Raster Export and Example
  Images**.
- **A category's design language is generated once and archived once.** The
  first item in a category composes the temporary SVG, measures it into
  `DESIGN_LANGUAGE-<category>.md`, and generates the skill that draws every
  cheatsheet in that category to it. The last item moves that skill to
  `.claude/archived-skills/<category>/` and records the path on the completed
  item, so a correction to a finished cheatsheet is drawn in the same
  language as its siblings rather than in a regenerated approximation of it.
- **The sheet count** on an item says how many cheatsheets that subject
  becomes, between 1 and 8, each taking a different area of focus. It is
  scaled to the depth of the subject: a narrow one that documents in a page
  gets 1, a language that documents in a book gets 8. Three kinds of item
  carry no count - a master cheatsheet, which is one sheet by definition; a
  group heading, which makes a folder rather than a cheatsheet; and a
  `Propose` item, which already names its own number and gives each accepted
  idea a count of its own when that idea is queued.
- **`kind`** selects what the page does with the payload: `run` injects a
  browser script, `read` renders the source as text, `embed` loads
  `demo/index.html` in a sandboxed frame, `none` is graphic only.
- **`graphic-designer` is credited on the commit, not by the item.** A sheet
  composed as SVG is drawn rather than captured, so the collaborators constant
  in `.claude/constants.md` binds on the composition as much as on a render -
  but what it asks for is a `Co-Authored-By` trailer, and whoever writes the
  commit is the only one who can add one. No item below lists it as a step,
  because a run records a commit mode and does not call `git`. The exact
  trailer and why the name is not a GitHub collaborator are under **What
  "collaborator" means here** in `CONTRIBUTING.md`.
- **Build order**: JavaScript first, because it absorbs the existing eleven
  array examples and proves the pipeline on `kind: run` alone. Then HTML/CSS,
  which forces `embed` and the first sub group. Then Programming, which
  forces `read` and the second sub group. After those three every structural
  unknown is settled and the remaining seven are content only.
- **A new category's sets draw from the composition shapes.** The first set
  of a new language category draws from the four shapes under **Composition
  shapes** in `DESIGN_LANGUAGE.md`, adding design and data elements as it
  needs them. Each later set in that category applies the element changes:
  the rail's side, the list's side, the masthead's order and the mark's
  side.

### HTML/CSS

The `html-css/` category. Forces the first `embed` payloads and the first sub
group, so it is built second.

**The category exists as of 2026.10.19**, and three things it settled hold for
every item left in it. Its design language is recorded at
`DESIGN_LANGUAGE-html-css.md`, derived from the global record by
`tools/compose-language-asset.mjs` rather than measured off artwork, and every
sheet here is drawn to it; the generated skill is at `.claude/skills/html-css/`
and is an artifact, so the committed record is the one to read. A subject's
sheet count makes that subject a group and its areas of focus the cheatsheets
under it, which is what `general-html-overview` became - so the first sub group
arrived with the first item rather than with **HTML APIs**. And a `sheet.json`
declares a role per line by the rule the design language fixes, which from
2026.10.20 is the fallback rather than what draws: a sheet names the
`language` its example is written in and the panel is coloured token by token,
with the per-line role standing in only where no grammar reads it.

**The second subject landed on 2026.10.23**, and it settled two more things
every item left here inherits. A role table belongs to a **language**, not to
the category: `general-css-overview` writes CSS rather than markup, so
`DESIGN_LANGUAGE-html-css.md` now carries two tables whose structure and
configuration rows are in opposite orders, and
`tools/test-sheet-syntax-roles.mjs` dispatches on the declared `language` and
fails a sheet naming one it has no table for rather than skipping it. An item
here whose examples are in a third language writes both the table and the
derivation. And an `order` in a `meta.json` ranks a folder among its own
siblings only, so a sheet's place inside the category is the group's order and
then its own - which the catalog now reads as a chain. Two groups may number
their sheets from 1 without colliding, and a group needs an `order` of its
own.

**The third subject landed on 2026.10.26**, as the five sheets of **HTML
APIs**, and it settled the two things the `embed` items left here were waiting
on. A demo is decided by the folder and not by the document: a sheet carries one
by creating `demo/`, the entry is fixed at `demo/index.html`, `--check` holds
the declared `kind` to what is on disk, and everything the demo needs goes
inside `demo/` because a stray file beside one is a hard error. **What a demo no
longer decides is the kind**, which it did until 2026.12.19: `detectPayload`
reads the payload as what settles that and the folder only where there is no
payload, so an `embed` is a sheet whose only payload is its demo - which is
every `embed` in this category - and a sheet of any other kind may carry one
beside the payload it already has. And the
category's third language is `javascript`, whose per-line table and derivation
are now written, so an item here whose examples are JavaScript needs neither -
only one in a **fourth** language does. Both are recorded in
`DESIGN_LANGUAGE-html-css.md`.

**The fourth subject landed on 2026.12.22**, as the three **Google Maps APIs**
sheets, and it settled two things every item left here inherits. **A subject
inside a group spreads its areas of focus as siblings of that group**, because
the path rule stops at three levels - recorded under **Where a subject's areas of
focus go inside a group** above, with the three folder names it produced. And
**this category now carries a set composition of its own**: `html-css-maps`, jade
on oxblood with the wordmark set at the body anchor, recorded in full under **Set
compositions** in `DESIGN_LANGUAGE.md`. The seventeen sheets drawn in 2026.10.19
are still the recorded composition and still keep their rail on the left, and
they are the only sheets here that do - a later set in this category alternates
its rail like any other, which `tools/test-set-compositions.mjs` now reads off
the composition rather than off the category.

**The fifth and sixth subjects landed on 2026.12.25**, as the two **Geolocation
and Permissions** and two **History and Navigation** sheets, and they settled one
thing every item left here inherits. **A set is the batch a run makes, not the
heading the work was queued under**: these four were queued as two subjects from
one proposal and drawn in one run, so they are one set and carry one composition,
`html-css-browser-apis`. Five of the twelve sets before them span more than one
subject already - the third, the fourth, the fifth, the ninth and the tenth - so
an item here that lands beside another in the same run does not owe the catalog a
composition of its own. That composition is orchid on olive, every display run set
above the artwork's own cap for it, and it is recorded in full under **Set
compositions** in `DESIGN_LANGUAGE.md`.

**The seventh subject landed on 2026.12.30**, as the three **Web Components**
sheets, and it settled one thing every item left in this category inherits. **A
set's composition may be a spacing rather than an ordering or a tie**: the
twelfth closed the ordering question and the eleventh closed the ties, so the
fourteenth composition's treatment is how far apart its three display runs
stand - a single sixteenth of the anchor at every step, the tightest head the
catalog draws without levelling two runs outright. An item here that lands as a
set of its own has that reading available to it and no longer has to find a
sixth ordering or a fourth tie. That composition is `html-css-web-components`,
cobalt on bronze, recorded in full under **Set compositions** in
`DESIGN_LANGUAGE.md`.

Two things an item here should know rather than rediscover. **An `embed`
payload is framed** - it was not when the five demos landed, and this paragraph
said so until 2026.11.21; from 2026.10.27 the page frames `demo/index.html`
under the sheet, per **What the Page Does With a Payload** under **Cheatsheet
Catalog**, which also holds the grant a demo may rely on. And **a code line's
run count is bounded**, per the limit measured into `DESIGN_LANGUAGE.md` on the
same day: a line split into six accent runs drew 1.026 px out of place and had
to be shortened, while every seam in it measured clean.

- **HTML APIs** is a group at `html-css/html-apis/`, carrying its own `meta.json`. Its cheatsheets follow
  - The **Google Maps APIs** subject landed on 2026.12.22 as three sheets, and the proposal queued with it accepted four more subjects for this group. Two of the four - **Geolocation and Permissions** and **History and Navigation** - were queued into `## Current` the same day and landed on 2026.12.25 as one set of four sheets. **Web Components**, the third, landed on 2026.12.30 as three sheets and one set of its own; **Workers and Channels**, the fourth, was queued into `## Current` the same day, left for a turn of its own so that it is one set of three rather than half of a set of six. It finishes the group, and what is left in this category opens folders of its own

- [ ] Add the **HTML/CSS Draw SVG** cheatsheet at `html-css/draw-svg/`, `kind: embed`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **HTML/CSS Use Canvas** cheatsheet at `html-css/use-canvas/`, `kind: embed`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Advanced HTML** cheatsheet at `html-css/advanced-html/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Advanced CSS** cheatsheet at `html-css/advanced-css/`, `kind: embed`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 3 new HTML/CSS cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- **Two master cheatsheets** belong to this category, because it covers two languages

- [ ] Add the **Master Cheatsheet: HTML** at `html-css/master-html/`, `kind: none`, carrying the imperative takeaways from every HTML item in this section
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Master Cheatsheet: CSS** at `html-css/master-css/`, `kind: none`, carrying the imperative takeaways from every CSS item in this section
  - Graphic: `sheet.json` required, composed through the API

### JavaScript

The `javascript/` category. Built first: the existing eleven array examples
migrate into it as the `arrays` sub group, so building this category is the
migration and the pipeline's acceptance test.

**Its first two subjects landed together on 2026.11.21** - **General
JavaScript Overview** as six cheatsheets and **JS Dates** as three - because
they are one batch, and `## Design Composition per Set` counts a set by the
batch rather than by the subject. Three things they settled hold for every item
left in this section.

**A set names the composition it is drawn in**, and there was nowhere to put
that before: `composeSheet` took a theme and a layout from its caller and the
page passes neither, so a design could reach one sheet from a command line and
no sheet from the catalog. `api/cheatsheet/compositions.mjs` holds the record, a
`sheet.json` names an id out of it, and `tools/test-set-compositions.mjs` fails
a sheet that names none. The third composition is `javascript-general` - amber
on indigo with the title leading its type scale - recorded in full under **Set
compositions** in `DESIGN_LANGUAGE.md`. **A new batch here is a new set and
needs a composition of its own**; a further subject taken alongside one already
drawn is more of that set and names the same id.

**A composition narrows the panel's freedom, so a sheet is written to its set's
line count.** `javascript-general` runs its code panel at 72 to 96 px of line
spacing against the recorded 56 to 116, which is what makes nine sheets read as
one batch, and it means an example of 20 to 26 lines composes clean while 28
does not. Write the example to that rather than to whatever length it came out
at.

**Its next two subjects landed together on 2026.11.24** - **JS Elements** as
four cheatsheets and **JS Math** as three - and they are the second batch here
and so the second set. Their composition is `javascript-elements`, cyan on slate
with the masthead receding, and three further things they settled hold for every
item left in this section.

**Each set has a line-count window of its own, and the window is its top
padding's doing.** `javascript-elements` composes clean at 19 to 24 rows where
`javascript-general` does at 20 to 26, because this one sets its top padding at
2.5 to 3 steps against the third's 2 to 2.5 - and the two bounds of a window are
where the fill floor stops being reachable and where the spacing floor is
crossed, so a padding that moves moves both. Measure a new set's window by
composing a document at each length and reading `variation.notes`; do not carry
the set before it over.

**The `javascript` category now carries `embed` payloads.** The four **JS
Elements** sheets are the first, so a sheet here may bring a `demo/index.html`
and is then held by `tools/test-demo-pages-browser.mjs` to the ten claims a
demo answers - directly, inside the sandbox the page frames one in, twice at
each of the frame's two widths against the document its lines describe and the
tone each line is drawn in, and once more by the gesture a control cannot make
where the demo offers one.
**What a demo may rely on** in `CONTRIBUTING.md` is the brief; the frame's two
fixed heights are recorded there too, and a demo added since they were measured
is measured against them rather than reopening them.

**A check that names a treatment is held per set.** Which display run leads a
scale is the composition's decision, so `tools/test-set-composition-browser.mjs`
reads the order off the set's own scale and `tools/test-set-compositions.mjs`
carries one entry per composed set naming the claim that set's factors make. A
new set adds that entry, and reads its own record section rather than a heading
looked up across the whole document - two sections head their palette table with
the same words.

**Every sheet here is held to the `javascript` per-line role rule**, by
`tools/test-javascript-sheet-roles.mjs`, which is new and was the gap this batch
found: `tools/test-sheet-syntax-roles.mjs` reads `html-css` only, and the rule
belongs to a language. The eleven `javaScriptArrays` sheets are the one
exemption on record, because they transcribe artwork that predates the mapping.

**Its next two subjects landed together on 2026.11.27** - **JS Statements** as
four cheatsheets and **JS Objects** as five - the third batch here and so the
third set. Control flow and the object model were deliberately kept out of the
overview, so each is a subject of its own, and the two were taken as one batch
for the reason every batch here is taken as one: nine sheets is a set, and a set
is one composition. Theirs is `javascript-statements`, violet on graphite with
the masthead leading and the title promoted to second, and two further things
they settled hold for every item left in this section.

**A set may take a step rather than give one, and the type scale is what
decides.** Both batches before this one moved a step into the code field, so the
direction looked like the rule; this one has a masthead at twice the lead-in's
cap, which is 224 px in a band the artwork sized for 220, so its step goes there
instead and the code field stays at the artwork's own 42. What follows for an
item here is that a new set's line-count window is read off the set it belongs
to and never off the trend - `javascript-statements` composes clean at 19 to 26
rows, against the fourth set's 19 to 24 and the third's 20 to 26.

**The nine are `kind: run`, so every output claim in them is checked.** A line
holding a `console.log` with a trailing comment is compared against what the
example actually logs, by `tools/test-example-comments.mjs` - 52 claims over
this batch - while a comment opening `NOTE` is a remark and is compared against
nothing. An item here writing a runnable example writes the comment it can
defend rather than the one that reads well, and runs the check before committing
it: the sandbox the examples run in has `console` and the language's own
built-ins and nothing else, so a browser global reads as a failure rather than
as a skip.

**Its next subject landed on its own on 2026.11.29** - **JS DOM** as six
cheatsheets, the fourth batch here and so the fourth set. Their composition is
`javascript-dom`, rose on mulberry with the title leading and the wordmark last
of the three display runs, and three further things they settled hold for every
item left in this section.

**A batch is a set whether it holds one subject or two.** The three batches
before this one each took two subjects, so two looked like the shape of a batch;
this one is a single subject of six sheets and is still one set and still needs
one composition. What makes a batch is the run of work, not the number of
subjects in it - which means an item here taken on its own is as much a new set
as a pair of items taken together, and the `## Design Composition per Set`
constant applies to it in full.

**A code line's run count is bounded before its width is, and this batch is
where that stopped being theory.** `tools/test-sheet-accent-ink-browser.mjs`
fails a line whose glyphs are drawn a page pixel from where an unsplit line
would put them, and two of these six crossed it on the first writing:
`const held = new AbortController();` at 1.030 px and
`report(email.validity.typeMismatch, email.validity.valueMissing);` at 2.699.
Both are well inside every margin, so the width said nothing. The cause is in
**Where the text sits** in `DESIGN_LANGUAGE.md`: a pair the face kerns and a run
boundary separates is a kern the engine applies to the whole line and the
composer's per-run arithmetic cannot, so the residual accumulates to the end of
the line. Two shapes produce it in JavaScript, and an item here writes around
both rather than measuring afterwards:

- **An identifier beginning `A`, `T` or `Y` after a space** - `new
  AbortController()` is the one met first, and `" A"` is 55 units of the em.
- **A property access on an identifier ending `y`, `r`, `v`, `w`, `F`, `P`, `T`,
  `V`, `W` or `Y`** - `email.validity.typeMismatch` pays `"y."` twice, at 74
  units each.

Both were rewritten rather than excused, which is the rule the record states:
the floor is a page pixel because a page pixel is what a reader can see.

**A third shape was met on 2026.12.17, and it is the one that cannot be written
around: `super.<name>`.** The highlighter makes `super` a keyword run, so the
dot after it is always a run boundary and the `"r."` pair is always paid - 3.98
sheet px at the tenth set's 53 px cap, which the engine measured as 1.012 page
px and the floor refuses. There is no spelling of the call that avoids it, so
**JS Classes** teaches `super` as `super(...)` in a constructor, where the pair
is `"r("` and costs nothing, and teaches reaching past an override through
`Base.prototype.<name>.call(...)` instead. An item here that wants
`super.<name>` on a sheet needs a set whose code cap is small enough to bring
the pair under a page pixel, and that is a figure to measure before the
examples are written rather than after.

**An `embed` demo is measured against the frame's two heights before it is
committed.** **Fit the frame** in `CONTRIBUTING.md` fixes them at 672 px on the
wide layout and 832 px below the breakpoint, and two of these six were over the
narrow figure when they were first written. What came out was the opening
paragraph: at 288 px a sentence costs eight lines and teaches nothing a control
cannot, so it is the first thing to shorten and the last thing to lengthen.

One more thing an item here owes a check rather than a composition.
`tools/test-example-selection.mjs` pins the order the catalog teaches its
examples in as a list of titles per category, written by hand, so a batch that
adds sheets adds its titles to the `javascript` entry in the order its
`meta.json` files give - and the case fails rather than drifting if it does not.

**Its next subject landed on its own on 2026.12.07** - **JS Versions** as two
cheatsheets, the fifth batch here and so the fifth set. Their composition is
`javascript-versions`, periwinkle on umber with the follow line leading the type
scale, and three further things they settled hold for every item left in this
section.

**A set of two is a set.** The batch before this one proved a single subject is
one, and this one is the smallest batch the repository has taken: two sheets,
one composition, a full record section and an entry in
`tools/test-set-compositions.mjs` naming the claim its factors make. What makes a
batch is the run of work and not its size, so an item here taken on its own with
two sheets under it owes a composition exactly as a nine sheet pair does.

**`read` arrived in the `javascript` category, and the declared kind is what
carries it.** `tools/build-manifest.mjs` detects a `.js` payload as `run`,
because `RUNNABLE` holds `.js` and `.mjs`, so a sheet whose payload is
JavaScript the page should *show* rather than inject has to say `"kind": "read"`
in its own document - a declared kind wins over the detected one, and `read`
beside a browser script raises no contradiction. An item here whose subject is a
comparison rather than a demonstration declares it, and writes a payload that is
honest about never being run: the two **JS Versions** payloads both open by
saying so, because each holds lines that are deliberately the old form.

**A display run may lead the scale only if the room for it is found.** This is
the first composition to put the follow line at the top of its scale, and at the
artwork's own inset of six steps from the mark square the tagline measures
2797.27 px in the 2736 px its region leaves - so the composer stepped it down to
150 and the set would have failed the clean-compose check that every composed set
has to pass. The inset came in to four steps, which gives the run 2832 px. What
follows for an item here is that a scale is not finished when its factors are
chosen: compose a sheet and read `variation.notes` before writing the record,
because a run promoted to the top of a scale may have no region to be drawn in.

The rest of the section follows in the order below. **JS Versions** landed on
2026.12.07 and the proposal item queued the five subjects under it on the same
day, all five accepted: the gaps a reader of the eleven existing groups is
likeliest to fall into, with no overlap on **JS Objects** for the object model
or on **JS Statements** for control flow. The master cheatsheet stays last,
because it carries the takeaways from every sibling and now has five more to
carry.

**Its next two subjects landed together on 2026.12.15** - **JS Async** as four
cheatsheets and **JS Collections** as three - the sixth batch here and so the
ninth set composition on record. Two subjects rather than the five left because a
batch is what `## Design Composition per Set` counts a set by: taking all five
would be one set of fifteen sheets, which is twice anything this section has
drawn at once. Their composition is `javascript-async`, rose on teal with the
title set level with the wordmark, and three further things they settled hold for
every item left in this section.

**A tie in the type scale is a treatment, and the pair of runs it is drawn
across is what makes it one.** The seventh composition already levels two runs,
its masthead and its follow line, so a tie was not new; what is new here is which
two. At 154 each the title and the wordmark are the two runs a reader meets at
the top of a sheet, so the head reads as one line of type rather than as a
ladder, and the item that earns that treatment is one whose sheets are
comparisons - the title is the claim the sheet makes. The window is 19 to 26
rows, against the eighth set's 24 and the fifth's 22, and all seven of these are
written at 22.

**A `run` example is held to the microtask queue now, and it was not before.**
`tools/test-example-comments.mjs` compared a trailing comment only against what
a line logged during the script's own synchronous run, so a claim on a line
logging from a `then` handler or after an `await` was skipped in silence and the
file passed having checked it. These four async sheets are the first examples
whose whole subject is what happens after that point, so the harness now waits
for the queue before it compares. An item here writing an async example gets the
same gate every other example has had.

**The sandbox the suite runs an example in has no host at all**, which decides
what an async sheet may teach. `setTimeout`, `AbortController` and
`queueMicrotask` are all absent - it carries `console` and the language's own
built-ins and nothing else - so asynchrony in an example is promises and
microtasks, a cancellation is a promise somebody else rejects rather than an
`AbortController`, and top-level `await` is a syntax error because the suite
compiles a payload as a script where the page injects it as a module. **What a
`kind: run` payload may rely on** in `CONTRIBUTING.md` is the brief, and it
carries the 93 character line width this set's panel allows alongside it.

**Its next three subjects landed together on 2026.12.17** - **JS Classes** as
three cheatsheets, **JS Regular Expressions** as three and **JS Modules** as two
- the seventh batch here and so the tenth set composition on record. Three
subjects at once is the most this section has taken in one batch and is still
one composition, which is what the paragraph this one replaces meant: a subject
taken alongside one already drawn names the same id rather than earning one of
its own, and what the batch as a whole earns is the next id in the record.
Theirs is `javascript-classes`, tangerine on cerulean with the follow line over
the title, and three further things they settled hold for every item left in
this section.

**The orderings of the three display runs are used up, so a later set here has
to be told apart by something else.** There are six ways of ranking the
masthead, the title and the follow line and all six are now drawn - this batch
took the last, the follow line over the title over the wordmark, which the
ninth set's record named as the one left - and two of the three ties have been
drawn as well, the seventh's masthead with its follow line and the ninth's
title with its wordmark. What is left to a new set is the third tie, the title
level with the follow line, or all three at one cap, or a treatment that is not
the ordering at all: the eighth is told apart by an inset it had to move, this
one by a bar pair and a padding window as much as by its scale. An item here
that reaches for *which run leads* will find the answer taken.

**A code line's budget is a width, and the character figure every record states
is a shorthand for it.** The ninth set's panel allows 93 characters and this
one's allows 75, and the two differ for two reasons that have to be kept apart:
the panel's own measure, which is the column less twice the leftmost line's
inset and so is the composition's, and the glyph mix, which is the author's. At
a 53 px cap, 75 repeated letters measure 3073.90 px where 74 characters of
ordinary JavaScript measure 2368.00, because a third of real code is punctuation
and spaces - the widest line the tenth set holds is 80 characters at 2628.10 px.
So an item here writes to the stated figure and measures its long
lines rather than counting them - **What a `kind: run` payload may rely on** in
`CONTRIBUTING.md` carries the arithmetic and the two-line probe for it.

**The rail alternates across the set and not within a group, which is visible
for the first time here.** Every batch before this one divided into groups whose
first sheet fell on an odd place in the set, so a fresh left and the set's own
turn were the same side and nothing told them apart. This set is three, three
and two, so `javascript/regular-expressions`'s first sheet is the fourth of the
set and draws on the **right** - where a group starting over would have put it
on the left. `tools/test-set-compositions.mjs` reads the catalog in order and
fails a sheet whose side is not its turn, so an item here that adds a group to
an existing set takes the next turn in the set's order rather than starting
again.

Every subject this section named is now drawn, and **the master cheatsheet that
carries the takeaways from all of them landed on 2026.12.19** - the last item the
section held directly, and the one that was waiting for its siblings to exist.
It sits at `javascript/master/` as the one cheatsheet in the catalog directly
under its category rather than in a group, `kind: none` and so the first sheet
with no payload at all, and its panel carries fourteen imperatives, one for each
group above it. A batch of one is a set of one, so it earned the eleventh
composition: `javascript-master`, teal on plum with the title level with the
follow line, which is the third and last of the ties the ninth and the tenth
left. Nothing is left here until a reader of the category asks for more.

### Miscellaneous

The `miscellaneous/` category. The heaviest `embed` work in the roadmap, since
four of its items are complete small applications rather than snippets. Build
it once `embed` is proven elsewhere.

- [ ] Add the **Rotating Clock** cheatsheet at `miscellaneous/rotating-clock/`, `kind: embed`, built in vanilla HTML, CSS and JavaScript
  - Create `1` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Tic-Tac-Toe** cheatsheet at `miscellaneous/tic-tac-toe/`, `kind: embed`, built in vanilla HTML, CSS and JavaScript
  - Create `1` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Canvas Platformer Game** cheatsheet at `miscellaneous/canvas-platformer/`, `kind: embed`, built on `canvas` in vanilla HTML, CSS and JavaScript
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Interactive Chart and Data Tool** cheatsheet at `miscellaneous/interactive-chart-tool/`, `kind: embed`, built in vanilla HTML, CSS and JavaScript with a graph library
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Vendor the graph library into the demo folder rather than loading it from a CDN, so the site keeps its no third party guarantee
- [ ] Add the **VS Code Extension Essentials** cheatsheet at `miscellaneous/vs-code-extension/`, `kind: read`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- **MCP Essentials** is a group at `miscellaneous/mcp/`, carrying its own `meta.json`. Its cheatsheets follow

- [ ] Add the **MCP Server** cheatsheet at `miscellaneous/mcp/server/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **MCP Client** cheatsheet at `miscellaneous/mcp/client/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **MCP Host** cheatsheet at `miscellaneous/mcp/host/`, `kind: read`, covering the host or wrapper role
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API

### XML

The `xml/` category. Content only once the pipeline is proven.

- [ ] Add the **General XML Overview** cheatsheet at `xml/general-xml-overview/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **XML AJAX** cheatsheet at `xml/ajax/`, `kind: embed`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **XML DOM** cheatsheet at `xml/dom/`, `kind: run`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **XML Languages** cheatsheet at `xml/languages/`, `kind: read`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **XML Data** cheatsheet at `xml/data/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 2 new XML cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **Master Cheatsheet: XML** at `xml/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API

### Web Templates

The `web-templates/` category. Every item is a static site generator, so each
payload is configuration and templating read as text rather than run.

- [ ] Add the **Hugo** cheatsheet at `web-templates/hugo/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Eleventy** cheatsheet at `web-templates/eleventy/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Astro** cheatsheet at `web-templates/astro/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Jekyll** cheatsheet at `web-templates/jekyll/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Jekyll template syntax in a payload can be eaten by a site generator. The repository publishes with `.nojekyll`, so this is safe here, but keep the sample fenced
- [ ] Add the **Wordpress** cheatsheet at `web-templates/wordpress/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 2 new web template cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **Master Cheatsheet: Web Templates** at `web-templates/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API

### Electronics

The `electronics/` category. Mostly `none` and `read`: a breadboard cannot be
embedded, so the graphic carries nearly all the value here. Build it late,
since it blocks nothing.

- [ ] Add the **Electronic Components** cheatsheet at `electronics/components/`, `kind: none`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API. This item is graphic only, so the sheet is the entire deliverable
- [ ] Add the **555 Timer** cheatsheet at `electronics/555-timer/`, `kind: none`
  - Create `1` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API. This item is graphic only, so the sheet is the entire deliverable
- [ ] Add the **Arduino** cheatsheet at `electronics/arduino/`, `kind: read`, with a `demo.ino` payload
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Arduino Command Line Tool** cheatsheet at `electronics/arduino-cli/`, `kind: read`
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 4 new electronics cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **Master Cheatsheet: Electronics** at `electronics/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API

### Hardware

The `hardware/` category. The smallest section, and like Electronics it is
`read` and `none` only, so it blocks nothing and is built last.

- [ ] Add the **Chip: 65c02** cheatsheet at `hardware/65c02/`, `kind: read`, with an assembly payload
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Dev Board: ESP32** cheatsheet at `hardware/esp32/`, `kind: read`, with a `demo.ino` payload
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 2 new hardware cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **Master Cheatsheet: Hardware** at `hardware/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API
  - The source list named a master cheatsheet twice for this category. It is written once here, which is what two identical entries can only have meant

### Server

The `server/` category. Every item is a language that does not run in a
browser, so all of them read their payload as text.

- [ ] Add the **PHP** cheatsheet at `server/php/`, `kind: read`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Java** cheatsheet at `server/java/`, `kind: read`
  - Create `7` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Python** cheatsheet at `server/python/`, `kind: read`
  - Create `7` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **SQL** cheatsheet at `server/sql/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **JSON** cheatsheet at `server/json/`, `kind: read`
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **NodeJS** cheatsheet at `server/nodejs/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Node runs JavaScript but not in the browser, so this reads rather than runs. Anything that genuinely runs in the page belongs under the JavaScript category
- [ ] Add the **Perl** cheatsheet at `server/perl/`, `kind: read`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **TypeScript** cheatsheet at `server/typescript/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 6 new server cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **Master Cheatsheet: Server** at `server/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API

### Frameworks

The `frameworks/` category. The largest by item count once its twelve
proposed ideas land. Mostly `embed`, since a framework is best shown running.

- [ ] Add the **Bootstrap CSS** cheatsheet at `frameworks/bootstrap/`, `kind: embed`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **jQuery** cheatsheet at `frameworks/jquery/`, `kind: embed`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **React** cheatsheet at `frameworks/react/`, `kind: embed`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Vendor the library into the demo folder and use a build free form, so the site keeps working with no toolchain
- [ ] Add the **AngularJS** cheatsheet at `frameworks/angularjs/`, `kind: embed`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **AppML** cheatsheet at `frameworks/appml/`, `kind: embed`
  - Create `1` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Sass for CSS** cheatsheet at `frameworks/sass/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Sass compiles before it reaches a browser, so this reads rather than embeds. Show the source beside the CSS it produces
- [ ] Add the **Django** cheatsheet at `frameworks/django/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 12 new framework cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
  - Twelve is the largest batch in this roadmap. Queue them in groups rather than all at once, so the category stays reviewable
- [ ] Add the **Master Cheatsheet: Frameworks** at `frameworks/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API

### Programming

The `programming/` category. Built third, because it forces the `read` payload
across compiled languages and the second sub group.

- [ ] Add the **C++** cheatsheet at `programming/c-plus-plus/`, `kind: read`
  - Create `8` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - The folder name spells the operator out, because `+` in a path is decoded as a space by some servers. The title in `meta.json` stays `C++`
- [ ] Add the **C#** cheatsheet at `programming/c-sharp/`, `kind: read`
  - Create `7` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - The folder name spells the symbol out, because `#` in a path starts a URL fragment. The title in `meta.json` stays `C#`
- [ ] Add the **Kotlin** cheatsheet at `programming/kotlin/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Go** cheatsheet at `programming/go/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **R** cheatsheet at `programming/r/`, `kind: read`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **git Command Line Tool** cheatsheet at `programming/git/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- **Command Line** is a group at `programming/command-line/`, carrying its own `meta.json`. Its cheatsheets follow

- [ ] Add the **Linux Command Line** cheatsheet at `programming/command-line/linux/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Windows DOS Command Line** cheatsheet at `programming/command-line/windows-dos/`, `kind: read`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **Windows PowerShell Command Line** cheatsheet at `programming/command-line/powershell/`, `kind: read`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Add the **MacOS Command Line** cheatsheet at `programming/command-line/macos/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 1 new command line cheatsheet idea and queue an item for it if accepted
  - Graphic: the accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **curl Command Line Tool** cheatsheet at `programming/curl/`, `kind: read`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
- [ ] Propose 9 new programming cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
- [ ] Add the **Master Cheatsheet: Programming** at `programming/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API

## Cheatsheet Composition Language

The eleven cheatsheet images in `javaScriptArrays/` were composed by hand and
share a look that has never been written down. `DESIGN_LANGUAGE.md` records
the site's palette, sampled from `mark.png`, but nothing yet records the
language of the sheets themselves. Reading it out of the images is what turns
a hand composed sheet into a generated one.

**Intent**: recover the design language from the existing sheets, then build
the algorithms that draw new sheets to it.

Everything below feeds `DESIGN_LANGUAGE.md`, which stays the single record of
what the sheets and the site both look like.

The one item this section held directly was queued into `## Current` on
2026.11.29: `new-cheatsheet-color-change-list`, which re-chose the colour half of
the four composed sets. It and the two items taken in on 2026.12.01 -
`element-position-variety` and `new-design-compositions` - are finished, and all
three were archived into `## Complete` on 2026.12.03, so the section holds no
items directly and everything still open is under the nested headers below.

### Extracting the Language from the Images

The extraction itself is done and recorded under **The sheets** in
`DESIGN_LANGUAGE.md`, measured by `tools/measure-sheet-composition.mjs`, and
the page is now drawn to what it settled. Nothing is outstanding here; the
two sections below are the algorithms that draw a new sheet to the same
record.

### The Composition Algorithm

**The floors are in and no seed can cross one.** `FLOORS` in `language.mjs`
carries three, each derived from something already measured rather than chosen:
a display cap of one step, a code cap of the minimum measured spacing at the cap
share, and a panel fill of 0.85, which is the least filled panel of the eleven.
The fill floor narrows the margin as well as the spacing, because the padding is
drawn first and the two can be chosen into a corner. Contrast is checked rather
than assumed: every run is measured against the ground it was placed on through
`contrast.mjs`, and the one substitution the design language nominated is
applied. A floor is never a clamp - a run that still does not fit is left at the
floor and reported, since the floors bound what a seed may do and a document
carrying too much or too little is the document's fault.

**A category with no artwork has an asset now**, composed rather than relaxed
for. `tools/compose-language-asset.mjs` draws the regions exactly as
`language.mjs` records them and the ink to the new `CENSUS`, and writes to
`.tmp/` because it is an input to a measurement rather than an artifact.

The proportions are the point and not the colors. A role is decided from area,
so an asset carrying the right colors over the wrong areas produces a palette
that is right about its swatches and wrong about which one is the ground, and
nothing downstream can tell. The regions alone put navy at 63.2% and white at
30.9%; the census puts them at 60.97% and 28.96%, and the difference is the type
drawn over them.

**What the record could not supply is stated rather than invented.** The census
folds each ground colour together with the ink set in it - the wordmark is "in
white and green", plain code is white, the follow line is navy - so none of the
three can be drawn without splitting a figure the record does not split. They
are carried as type records and no ink, navy lands 1.27 points high as a result,
and `--report` prints the comparison. The three colours the census quantifies as
ink and nothing else land within 0.03 points. No role moves, which is what the
asset is measured for.

The type is carried as `text` with no fill, which is how one file holds both
halves: an element is a letterform or an area and not both. Without it the
analyzer measures no sizes and the generator invents a type scale, which is the
failure the asset exists to prevent.

Nothing is outstanding here. The last item closed on 2026.11.20, and it is what
the algorithms above were for: `node tools/cheatsheet.mjs --all` composes every
cheatsheet in the catalog from its own `sheet.json`, by the path a single
`--generate` takes, so a new sheet costs writing a `sheet.json` and nothing
else. Nothing a batch writes is committed - the page composes its own sheet in
the browser, so a render is on demand here as it is anywhere else - and the
eleven original JPEGs are untouched by it, being reference rather than output.

### Brand Rasters on a New Set's Ground

The two brand assets a sheet carries are rasters baked in the brand's own navy
`#000133`: the masthead logo and the footer strip. A composition chooses its own
ground, so the first set drawn on a ground that is not that navy reads them as a
slightly different dark - visible at the logo's panel in the masthead and at the
mark square in the footer of the nine `javascript-general` sheets, on their
`#1A1033` indigo.

**It is a fixed asset meeting a new ground rather than a fault in the
composition**, which is why it is queued here and not as an issue. Both assets
are named under **Brand Resouces** in `.claude/constants.md` and are drawn by
the other twenty-eight sheets, so neither can be edited in place.

- [ ] **User only**: decide whether the third set wants a footer strip and a
  masthead mark of its own, drawn on its own ground, or keeps the committed
  pair. Raised by the UI/UX tester on 2026.11.21 while it was finding the
  letterbox beside it, and a design decision for the operator with
  `graphic-designer` per `## Collaborators`. A set of its own means a second
  pair of assets and a composition that names which pair it draws, which is
  work to queue once the decision is made; keeping the pair means the shift is
  accepted and this item closes

### A Composition's Own Figures, Against the Record They Derive From

A composition is a design language record, so every figure in it is either the
artwork's own or derived from a figure of its own. This header holds the places
where one was carried over instead, which is a different fault from a figure
being wrong: the figure reads as the record's and nothing composes differently
for it until something starts reading it.

**Intent**: keep each composition's record internally consistent, so a figure
read out of one is a figure that composition actually draws.

The one item this header held was queued into `## Current` on 2026.12.22, the day
it was found, and was finished on 2026.12.25. **Only the ninth was actually out**,
by 28 px: the eleventh's follow line is set at 154 and not the 140 the item read,
so its carried-over ink top was already the figure its own cap gives. The eighth
and the tenth carried the same literal and were consistent for the same reason, and
all four are written as `baseline - cap` now. What closed the header is the case
rather than the four edits: `tools/test-set-compositions.mjs` holds every run of
every composition to `inkTop + cap === baseline`, so a carry-over cannot be drawn
again without failing. Nothing is outstanding here.

### Rendering and Conversion

**Both routes are in `api/cheatsheet/raster.mjs`**, which is Node only and kept
out of the barrel for the same reason the package keeps `writeComposition`
behind its own Node entry. The caller names the route, the scale, the background
and the format, and what comes back carries a `publishable` field: never true
for the built-in route, which has no font file and strokes its own alphabet, and
true for the browser route only at or above the scale floor. `auto` prefers the
browser and records the reason when it falls back. PNG, JPEG and WebP only; GIF
and TIFF are refused rather than substituted.

One figure was read carefully rather than copied. "A scale of 2 or 3" is device
pixels per **display** pixel, and `scale` counts composition pixels, of which
there are six per display pixel - so the floor is `2 / DISPLAY_SCALE`, near a
third, and taking the roadmap figure straight would have made every published
sheet a 7200 px square.

**Text stays text**, and that is now an acceptance check rather than a property
nobody was testing. The sheet's runs reach the SVG as `text` elements, the words
are recoverable from the markup, no element in the document is a path, and a
title full of characters XML cannot carry is escaped rather than outlined.

**The algorithm is recorded**, under **Composing a sheet** in
`DESIGN_LANGUAGE.md`: what a seed moves and why those three figures are the
three the artwork left free, the order the choices are made in, the three
floors with the derivation of each, what a floor does instead of clamping, the
fitting rule, and the contrast pass. It went there rather than into
`.claude/agent-note.md`, which is transient by design - a run leaves it for the
next run and deletes it once the check is resolved.

The figures in it are read against `language.mjs` by
`tools/test-composition-algorithm.mjs`, including the worked example of the
padding ceiling, so a figure edited in one record and not the other fails
rather than drifts.

- [ ] Draw a split code line at the kern the unsplit line is drawn at, or refuse the pairs a split cannot carry
  - **Issue**: A code line carrying a token accent is drawn as one `text` element per run, and each run is placed at an `x` the composer sums from the runs before it. The engine kerns a whole line and cannot kern across two elements, so wherever a split falls on a kern pair the face applies, every glyph after it is drawn by the pair's own amount. In the sheet face the worst pair is a space before a capital `A`: `new ArrayBuffer(8)` drew its `ArrayBuffer` 3.78 composition units - 1.26 page pixels - right of where the unsplit line puts it, which is over the one page pixel floor `tools/test-sheet-accent-ink-browser.mjs` holds every glyph to. A space before a capital `T` draws 1.25 units out the same way, and the catalog already stands at 0.99 px on `javascript/dates/making-a-date`, so the floor is reached by an ordinary line rather than by an unusual one.
  - **Goal**: A sheet author never has to know which letter pairs the face kerns. Either the composer draws every run at the `x` the engine's own layout of the whole line gives, which is the measurement the test already takes and would make the two agree by construction, or the panel is drawn with kerning suppressed so a split line and an unsplit line are laid out the same way - in which case the test's reference has to be drawn the same way, and the record has to say the code panel is unkerned. The first keeps the drawn ink as it is and moves the arithmetic; the second moves the ink on all 94 sheets and is the smaller change to the arithmetic. Read both against the committed output before choosing.
  - **Done when**: A line holding a space before a capital `A` at a split boundary composes with every glyph inside a fifth of a page pixel of its unsplit place, `tools/test-sheet-accent-ink-browser.mjs` passes over the catalog with the floor it has, and whichever answer is taken is written into **Composing a sheet** in `DESIGN_LANGUAGE.md`.
  - **Evidence**: `html-css/html-apis/workers-dedicated/sheet.json` line 15, which reads `new Uint8Array(8).buffer` rather than `new ArrayBuffer(8)` for this reason alone and would be written the shorter way once the pair is carried.

## Port the napkin-sketch Graphic Design API

This section is finished and superseded. Between 2026.09.15 and 2026.09.21 the
graphic design API of the sibling `napkin-sketch` repository was hand ported
into `api/graphic-design/` as dependency free `.mjs`, verified against a bundle
of the upstream TypeScript, recorded in `api/graphic-design/API.md`, pinned
against committed fixtures, and followed in by the design language helper at
`ai-helper/graphic-designer/`. Three behaviours were changed locally on the
way, in this order: the SVG writer refuses a paint it cannot read, from
2026.09.16; text is measured in an optional face, from 2026.09.17; and an
elliptical arc in path data is refused, from 2026.09.20. The port stands at
6,240 lines in thirteen modules, and the fourteen items that made it are
archived under `## Complete` with this section's name on them.

The port was the interim reading of the user todo it fired on. On 2026.10.12
the same API was published as `@isocialpractice/napkin-sketch`, and **Depend
on the napkin-sketch Package** below replaced the port with that package,
moved the three local changes into `api/cheatsheet/` or upstream, and deleted
this directory on 2026.10.14. Nothing is queued here and nothing will be.

**Intent**: closed. The record of how the surface arrived is in the archived
items; the record of how it is used now is the section below.

## Depend on the `napkin-sketch` Package

This section is finished. Between 2026.10.13 and 2026.10.14 the hand port of
the graphic design API was replaced by the published package it was a copy of,
and on 2026.10.20 the pin moved to `1.1.0` and the vendoring mechanism became
the package's own. On 2026.12.01 it moved to `1.2.0`, the release with the
expanded Markdown Flow. `@isocialpractice/napkin-sketch@1.2.0` is written into
`api/napkin-sketch/` by `napkin-sketch vendor`, verified against the registry's
own SHA-512, recorded in `VENDOR.json` and checked by the `VENDOR-CHECK.mjs`
beside it; every importer draws through it. Nothing is installed:
`php -S localhost:8000` is still the whole local workflow, a bare clone still
passes `node --test`, and the Pages workflow still runs the check after a
checkout with no install step.

The three behaviours the port had changed locally went two ways. The paint
refusal and the text measuring became this repository's own, in
`api/cheatsheet/contrast.mjs` and `api/cheatsheet/faces.mjs`, because a
published release cannot carry them; the arc went upstream as a report, with
the helper's font-family reading and a request for a composition-only entry.
`api/graphic-design/` and its 537 line test were deleted on 2026.10.14.

The weight is what the upstream request is about and it is re-measured on every
pin. At `1.0.0` the page downloaded five files, 772,665 bytes and 273,169
gzipped at level 6, against 144,760 and 47,135 for the ten port modules it
loaded before: the composition chunk alone was 112,842 and 41,985, and the rest
was the editor the root entry pulled in with it. `1.1.0` ships the
composition-only entry [#10](https://github.com/isocialPractice/napkin-sketch/issues/10)
asked for, and the page's own module graph is now that entry alone - four
files, 131,291 bytes and 50,622 gzipped, a 5.4x cut on what loads before the
first paint.

What grew instead is a second wave, loaded on demand. Token colouring needs the
`markdown` entry and the accent functions the whole API exports, which
`api/cheatsheet/accents.mjs` imports dynamically and `index.html` asks for
beside the catalog rather than in front of it: eight more files, 856,291 bytes
and 290,824 gzipped. A reader who draws a sheet therefore ends up with twelve
files, 987,582 bytes and 341,446 gzipped - 25% more than `1.0.0` in total, on a
critical path a fifth the size. Reading code is what costs it: highlight.js's
common set of 36 grammars is the bulk of that second wave.

`1.2.0` keeps the same shape, file for file. Re-measured on 2026.12.01, the
first paint is still four files, now 134,042 bytes and 51,700 gzipped (2.1%
more), and the second wave still eight, 868,438 bytes and 295,357 gzipped; a
reader who draws a sheet ends up with twelve files, 1,002,480 bytes and 347,057
gzipped, 1.6% more than `1.1.0`. The growth is what `1.2.0` adds to the same
entries: the expanded Markdown Flow in `markdown` and `main`, and a placed
SVG's text runs kept as text in `graphic-design`. Every catalog sheet and
shape fixture drawn before it draws byte for byte what it drew at `1.1.0`.

The plan the item below wrote was carried out from 2026.12.01 to 2026.12.02
as the `cheatsheets-markdown-flow` round of the `agents-align` room, with this
workspace as the master and the `napkin-sketch` workspace answering how a
region takes Markdown. Its answer was to draw a region's Markdown whole and
place it as a vector, and the three fixes that needed - a placed SVG's styled
text kept as text, and Markdown Flow taking a caller's measure, inks and code
face - went into `1.2.0` before the owner released it. Here it landed in three
local versions:

- `1.0.0-alpha.1.19.1`: the pin above, vendored from the registry and checked
  against its integrity.
- `1.0.0-alpha.1.20.0`: `api/cheatsheet/markdown.mjs`, which sets a
  composition shape's text regions as Markdown Flow, fitted and measured in the
  sheet's face with a bold table of its own, inked from the theme, and held by
  six fixtures under `fixtures/shapes/`.
- `1.0.0-alpha.1.21.0`: the `markdown` category, **Writing Markdown**, whose
  four sheets are the first set drawn in a shape: `markdown-writing`, shape C
  with its regions set as Markdown.

None of the three was pushed or tagged here; the scheduled run releases the
newest local version, as it always does.

**Intent**: closed. What reopens it is another release to pin, which is a
re-vendor and a re-measure rather than a section. The one item it held,
`napkin-sketch-markdown-plan`, wrote the plan for using `1.2.0` and was archived
into `## Complete` on 2026.12.03; the paragraphs above say what the plan landed.

## Implement Cheatsheet API

A cheatsheet is currently a screenshot someone took. This section replaces
that with an API: a caller describes the content and the design, and the API
composes the sheet. It has to work outside this repository as well as inside
it, so nothing in it may assume this page, this folder layout or this
category.

**Intent**: make a cheatsheet something a program composes rather than
something a person captures.

The drawing surface is this section's prerequisite, along with the
composition algorithm under **Cheatsheet Composition Language**. The surface
is the napkin-sketch package, per **Depend on the `napkin-sketch` Package**,
and what this section builds is the cheatsheet layer over it: the document,
theme and layout models the package knows nothing about. `createComposition`
and its element builders draw shapes; they have no notion of a term, a
signature or a section.

### The Core Model

The three models are the API's only public input surface as of 2026.10.30:
`composeSheet` takes a document, a theme, a layout, a seed and the two brand
assets, and refuses the design language record and the two width tables by
name, each pointing at the model that replaced it. So a caller composes a sheet
without naming anything a renderer owns.

Finished on 2026.11.02, when the decision the narrowing turned up was settled:
**both document shapes are permanent, and a formal section can carry a code
listing.** A section holds `entries` or `lines`, exactly one of the two, and
`lines` is the same line shape the compact `code` array has always carried - so
the formal model can say everything the catalog says, and a port off the
shorthand is available and lossless. It is not taken, because the shorthand is
not a draft: `{ title, code }` says exactly what
`{ title, sections: [{ lines: code }] }` says, and a case composes both through
the whole algorithm and compares the markup rather than asserting it. Not one of
the twenty-eight committed documents was rewritten, and the word "provisional"
is gone - `PROVISIONAL_SCHEMA` is `COMPACT_SCHEMA` and `--data-only` reports
`shape: "compact"`, which says which shape a consumer holds instead of how long
it has left. `SLOT_KINDS` gained `listing`, and a slot's `holds` may name one
kind or several, because on this layout entries and a listing land in the same
panel.

The three models landed on 2026.10.29, in `api/cheatsheet/document.mjs`,
`theme.mjs` and `layout.mjs`, with `schema.mjs` behind all three. A document is
a title and ordered sections of entries, each carrying a term, a signature and
a description, and it says nothing about how any of it is drawn: the projection
from sections to the rows a panel carries is the layout's, which is what lets
one document be set to two layouts. A theme is the palette roles, the type
stack and scale, the spacing step, the curve and shape tokens and the stroke
weights, derived from `language.mjs` rather than restated, with every role
resolved through the colour parser `contrast.mjs` carries. A layout is a named composition, the row
and column grid, and the slots on it; the sheet's nine structural rectangles
and its five fixed runs are drawn from those slots, and the committed SVG
fixture is byte for byte what it was, which is the evidence it is the same
composition expressed differently. A bad model is refused with the path to the
field - `document.sections[2].entries[1].term` - and every offending field at
once. `tools/cheatsheet.mjs --layout` is satisfied, and `--script` is still
refused by name.

**Its three remaining items were queued into `## Current` on 2027.01.01**, in the
order they have to be worked: `card-graphics-and-essential-data`,
`categories-in-a-subject`, and `difference-between-two-area-of-subject`, which
builds on the nested composition the second one adds. They are the three shapes a
composed sheet cannot say anything in yet - a row of cards, a panel of nested
blocks, and a matched pair of them - and the section keeps its record above
because every figure in it is what those three are built on.

### Configuration

Finished on 2026.11.01, when the last of the five - where a document may be read
from - landed as `readDocumentFile` in `api/cheatsheet/files.mjs`. It is there
rather than in `document.mjs` because reading a file is `node:fs`, and
`document.mjs` is in the static graph of `index.mjs`. **JSON is the only input
format**: a path naming YAML, TOML, JSON5 or a module is refused by name, with
what to do instead, rather than handed to `JSON.parse` to fail at character 1.
A folder is refused too - which file in a folder is the document is a catalog
convention, and nothing in this layer may assume this repository's layout.
`readDocument` beside it is still the plain-object half, and the file route calls
it rather than repeating the refusals, so a bad field is reported by path either
way.

Four of these landed on 2026.10.30. A theme may arrive partial and is laid over
the recorded theme before it is validated, so omission is filled and error is
not. Every pairing of ink and ground a theme and a layout imply is measured
against the text floor and refused up front rather than annotated afterwards -
the structural fills stay out of it, because the green bars are 2.80:1 on the
sheets' white and the record calls that a reading rather than a defect. The
type stack is a list of families and a render reports which of them the
renderer actually resolved. And shape and curve are named tokens on the theme
beside the type sizes and the stroke weights, so a layout slot carries no
geometry of its own.

### Renderers and Output

All five landed on 2026.10.31, and the asymmetry this header was queued to close
is closed: the input surface was narrowed to the three models on 2026.10.30 and
the output surface was not, so a caller still reached
`composeSheet(doc, options).composition.toSVG()` for markup and imported
`api/cheatsheet/raster.mjs` by path for pixels. `render.mjs` is the door both go
through now. `renderSVG` is the canonical output and the only format with nothing
behind it, `renderFragment` is that markup made embeddable - the declaration off,
the size attributes off, the scaling rules inline, the wrapper named - and
`renderSheet` names any of the five formats and takes the raster route from the
call. Every one returns its bytes with the route, the family that drew and
whether it may be shown to a reader on the result.

Writing is `files.mjs`, which is the one module in the folder that reads
`node:fs`, the way the drawing surface keeps its own writer behind
`graphic-design/files`. One argument covers a named path, a directory under a
filename derived from the sheet's title, standard output and nowhere at all. The
page loads `index.mjs` with a bare `import`, so what makes that split a rule
rather than a preference is that a Node builtin in the static graph of that file
would fail a browser at load; `tools/test-sheet-render.mjs` walks the graph and
holds it.

Two things the five turned up are worth carrying forward rather than queuing.
`index.html` and `tools/cheatsheet.mjs` are both consumers of the surface now
instead of hand copies of it, which is what stops the page's fragment and the
command's render from drifting while both keep working. And the command has no
`--format html`: `sheet.html` is not a reserved name in a cheatsheet folder, so
writing one beside a `sheet.json` would fail `tools/build-manifest.mjs --check`,
and the reserved set is **Cheatsheet Catalog**'s to change rather than this
header's. A fragment is a library answer, and nothing has asked for it as a file.

### Embedding the API

Four of these landed on 2026.11.01, and what they close is the gap between a
layer that composes any document and a command that could only reach the
twenty-eight in `cheatsheets.json`. `tools/cheatsheet.mjs --document <path>`
reads a JSON document from anywhere and composes it, through the reader under
**Configuration** above, so the command is an entry point for a document rather
than for this repository's own index. Both routes report the same fields - a
consumer parsing `--json` should not have to branch on which flag was typed -
with `source` saying which named the sheet, and `path` meaning the cheatsheet's
folder on one and the file on the other.

Three things about that are decisions rather than details. A `--document`
render always goes to `.tmp/`, publishable or not: the folder a publishable
render lands in is a catalog fact, and a document named by path has no entry,
no slug and no folder the social recipe knows about. `--document` with
`--generate` is refused rather than ranked, since each pairing would have to
drop one of the two things asked for, and so is `--document` with `--list` or
`--check`, which are questions about the catalog. And the refusals are the
reader's, reached through the flag, so the command gained the layer's messages
instead of a second set of its own.

The acceptance check for the vendored reach is the one that found something.
`tools/test-sheet-render.mjs` walked the static import graph of `index.mjs` and
failed on a Node builtin in it, but followed only `./` inside
`api/cheatsheet/` - so it was true of thirteen files and silent about
everything past them, which is where the drawing surface the page actually
draws through lives. The walk resolves a specifier against the directory of the
file that wrote it now, the way the runtime does, which takes it into
`graphic-design/index.js` and down through its chunks; it also reports a bare
specifier, which is the module-level form of "no install between". The two
entries the accent reader loads on demand are walked as roots of their own,
because the page does load them, with the first `sheet.json` rather than in
front of it. Seventeen modules in the static graph, eleven in the on-demand
one, no builtin and nothing to install in either.

The format examples are `examples/render-formats.mjs`: one composition rendered
five times, reporting which route answered, which family drew, and whether the
result may be shown to a reader. Three of the five need nothing installed -
`svg` and `html` are markup, and `png` is the one raster the built-in route can
encode - and `jpeg` and `webp` come back with the reason rather than bringing
the run down, which is what lets the example be an example on a bare clone. The
other two examples moved onto the published route at the same time: both wrote
through the drawing surface's own `writeComposition`, which worked and was a
hand copy of `renderOf` and `writeRender`, so the surface published on
2026.10.31 had no example at all.

**Finished on 2026.11.02, and with it the whole of this section.** The last item
was the committed output half, and it is `tools/test-render-formats.mjs`: one
render per format through the published surface, compared against files on disk
rather than against a property. Two of those files are the ones
`test-render-fixture.mjs` already commits, which is the claim worth making about
`svg` and `png` - the surface adds nothing to the composition's own markup, and
nothing to the built-in route's bytes. The fragment is committed in full, and
every render's report is committed as `sheet.renders.json`, because a caller
reads the media type, the extension and `publishable` off the result and never
looks at the bytes at all. `jpeg` and `webp` pin their declared surface and skip
with the install command without an engine: their bytes are the engine's and
move with its build, its platform font stack and its codec, so a digest over
them would fail on somebody else's release schedule. The fixture document moved
to `tools/fixtures/sheet.mjs`, beside the files it is pinned as, because two test
files pin that sheet at two layers now and a copy in each would drift in silence.

## Dedicated cheatsheet website

A site that already carries code examples, tables and explanatory sections
holds everything a cheatsheet needs; what it lacks is a way to say so. This
section builds the tool that reads those markings and writes the cheatsheet
pages, and the routes by which an existing site or a new one uses the API
directly.

**Intent**: let a site generate its own cheatsheet section from the content
it already publishes.

Two authoring methods are planned deliberately: a parent tag for the simple
case, and a comment syntax for the case that needs options. Both feed one
collector, so a page may use either and a site may use both.

### The Scripted Tool

The tool exists as of 2026.11.02: `tools/cheatsheet-site.mjs` crawls a site
tree, collects what it has marked with `data-cheatsheet`, and writes a
cheatsheet page per source page that carried any. It imports nothing but Node
builtins, because it runs against somebody else's checkout - which rules out a
parser, so the collector scans and the limits of scanning are stated in the
file's own header rather than discovered. The output folder is resolved before
anything is written: `cheatsheets/`, then inside it, then numbered inside it,
and resolving creates nothing, which is what makes the second name reachable at
all.

Finished on 2026.11.05, with the three items a second run needs. The tool
records the folder it resolved in `cheatsheet-site.json` inside that folder, and
a later run reads that before the ladder is consulted - which is what the
manifest is for, because run one's own output is what makes `cheatsheets/` taken
for run two. Without it a second run wrote a second section beside the first,
overwrote nothing and said nothing about it, and that is the case the tests pin
by deleting the manifest and watching it happen. `--dry-run` reports the folder
and the pages and touches nothing, from the same plan a real run writes, and the
byte identical rerun is held over three runs with the manifest in the comparison:
it carries no timestamp, because that one field is the whole of what would put a
diff in front of somebody every time the tool ran.

### The Parent Tag Method

The simple authoring method: one attribute on the element wrapping the material,
and no syntax to learn. The collector and the attribute's two heading values
landed with **The Scripted Tool** on 2026.11.05 - `data-cheatsheet="title"` heads
a page from its `<title>` and `data-cheatsheet="page"` from its file name, with a
finding for a value naming neither and for an ask a page cannot honour.

Finished on 2026.11.06, with the naming and the grouping. **A folder of a site
is a cheatsheet**: every marked page in one is a section of a page named and
headed for the folder, in the order `crawlSite` hands them over, and a page at
the site root is written under its own name. A heading read off a name rather
than off a `<title>` is read as prose, so `somePageName.html` is headed
`Some Page Name` - one conversion, because a page headed from its own file name
and a folder headed from its own name are the same answer read off two names.

Two decisions inside the grouping are recorded rather than discovered, because
the other reading of each is the tempting one. Neither the name nor the markup
depends on **how many** pages a folder holds: grouping at two or more would make
the day a second page arrived the day the first page's output changed its name,
and these files are meant to be committed and diffed. And the grouping settled
the collision the flat folder used to have most of - `guide/index.html` and
`reference/index.html` are now the two folders' names rather than `index.html`
twice - leaving the two it cannot settle, a repeated folder name under different
parents and a root page named for a folder beside it, reported as before.

The fourth item closed by verification, which is what it asked for.
`carryingPages` already decided it in all three places, and grouping is where
that could have stopped being true, since a folder's cheatsheet is built from
the folder rather than from one page. The case that pins it puts an unmarked
page and a page marking a void element beside a marked one in one folder, and
holds the cheatsheet to one section.

### The Comment Syntax Method

The second authoring method, for the case the parent tag cannot express: an
attribute carries one value, and a page that wants to say several things about
its material needs somewhere to put them. A comment is where, and it is a
comment rather than a second attribute because it says something about the
content that follows it rather than about an element it sits on. Both methods
feed one collector, so a page may use either and a site may use both - which is
what makes the precedence between them an item of its own rather than an
accident of the scan order.

The method landed on 2026.11.07.
`<!-- {% cheatsheet: [heading: page, group: page, name: splice] %} -->` applies
to the element that follows it, with nothing but whitespace in between, and
the element's extent is read with the same depth walk `closingTagOf` gives the
attribute. **A cheatsheet comment stays opaque**, which is the decision the
parse turned on: it is still a comment, so a `data-cheatsheet` written inside
one is still not a marker, and making the comment transparent instead would
have turned every marker a site owner had decided against back on.

The vocabulary is three properties in `COMMENT_PROPERTIES` - the heading
source, whether the page joins its folder's cheatsheet, and the file the
cheatsheet is written as - which is every option the tool has to set rather
than every property a syntax could carry. It is data for the reason
`HEADING_SOURCES` is: the parse reads the list to decide what a property is
and the finding reads it to say what the vocabulary is, so neither can
describe a vocabulary the other has not got.

Two things the comment can say that the attribute could not. `group: page`
takes a page back out of its folder's cheatsheet, and `name` belongs to the
cheatsheet rather than to the page - a folder of four pages is one file, so
any of the four can name it, the first in source order wins, and a second
name is reported. `namingFindings` is kept apart from `nameCollisions`
because they are opposite shapes of one subject: a collision is two
cheatsheets wanting one name, and this is one cheatsheet being given two.

The last two items closed as the questions they were asked as. A comment is
reported with the page **and the line**, which nothing else in this tool is,
because the words of the wrong comment on a page of several are the same
words - eight things a comment can be wrong about have a sentence each. And
where both methods name a heading the comment wins, stated once in
`headingFor` rather than wherever the two readings meet: it was written about
the material, while an attribute sits on an element and may have been there
first. The disagreement is reported either way, which is the judgement a page
naming two sources in one method already got.

The section closed on 2026.11.09 with the side by side, which is the one thing
a reader deciding between the two methods could not get from two paragraphs
describing each. `docs/generating-from-a-site.html` carries a table of five
rows - where each is written, what it can say, what there is to learn, what
there is to get wrong, and what a finding names - and then the argument the
table is for: an attribute carries one value and nothing beyond spelling it, a
comment carries as much as the page has to say and a syntax with five more ways
to write it wrong, so the question is not which is better but how much the page
has to say. With a note that nothing is lost by starting with the attribute,
since a page changes method by having a comment written in front of the element
it already marked.

### The Menu Element

The third marking, and the only one that writes **into** a page the site owner
keeps rather than into a page this tool owns. `data-cheatsheet-menu` is the
attribute `collectMarked` already passes over by name - an attribute whose name
merely starts the same way as the marker is a different attribute - so the site
has been able to say where its menu goes since before there was anything to put
in one. What it needs is the two modes filled: a link to one master page, and an
entry per page in the resolved folder.

It is the first part of the tool that reads the generated folder as data rather
than writing it, which is what `cheatsheet-site.json` is for.

Both modes landed on 2026.11.09, with the master page they point at.
`all-cheatsheets.html` is written in the resolved folder by `sheetLines`, the
function that writes an individual cheatsheet, at one heading level down - which
is what "cannot drift apart" asked for, since a second renderer would have shown
the same material differently the first time either changed. It is a page of the
folder like any other, so it is in the plan, in the manifest and in the name
check, and it claims its name before any cheatsheet is offered one: the page
every menu links to cannot be written over. The name is not `index.html` for
that reason - a site's own root `index.html` is the commonest marked page there
is, and a master of that name would collide on nearly every site it ran against.

The link was the open question and it is answered: relative to the page being
written into rather than to the folder the tool resolved, walked over the two
site relative paths' own segments, so a marked page two folders down gets
`../../cheatsheets/arrays.html` and an output folder outside the site is
reported rather than written as an absolute path. An entry's text is the prose
form of the generated file's name rather than the cheatsheet's heading, which
may have been read off a `<title>` and be a sentence; the dropdown is a
`<details>` with no class, no style and no script, so it works with JavaScript
off. The eight things a menu element can get wrong are reported with the page
and the line, including the three neither scan sees alone: a menu inside marked
material, which a later run would collect onto the cheatsheet with its links
relative to the wrong page, and the two the code review added on 2026.11.09 -
a menu holding marked material, and a menu holding a second menu.

The section closed on 2026.11.10 with the refusal, and the question it turned on
was the one an empty check cannot answer: a menu element is **not empty on the
second run either**, so a refusal reading emptiness would fill once and never
again, while filling everything non-empty deletes a hand written menu the first
time it runs. What decides instead is ownership. A fill is wrapped in
`<!-- cheatsheet-site:menu -->` and its closing pair, so a run recognises its own
work and writes over that and nothing else.

A comment rather than an attribute or a class, for two reasons worth recording:
the site owner's own start tag is left exactly as they wrote it, and a comment is
already an opaque span, so a marking written inside generated markup is not a
second marking for the next run to trip over. It is read as a pair wrapping the
whole span, because the one thing worse than refusing to fill is filling over
markup on the strength of a word. Nine things a menu element can get wrong now,
and the new one names both ways out - empty the element, or keep the markup and
drop the attribute.

### Building on the API

The first two items landed together on 2026.11.10, and taking them together is
what settled the vocabulary question underneath them.

**A generated page is a render of a composition.** `siteDocument` builds a
document of the three models out of what the collector found, `renderFragment`
composes it, and `sheetLines` splices the result in above the material - so a
media file of the same cheatsheet is `renderSheet` of the same object. The
figure is spliced in by the function that writes one cheatsheet rather than by
its two callers, which is what made this one replacement covering every page the
tool writes. The material stays underneath, untouched, because the reading above
it is lossy: a sheet is a picture of text, so a table becomes rows and a `<pre>`
listing loses its indentation, and a reader who wants the table rather than a
picture of it has nowhere else to get it. The one thing the API gained for it is
an `id` on a fragment, since a page holding several sheets would otherwise carry
one id several times.

**The browser entry point is `api/cheatsheet/site.mjs`.** It reads the same two
markings off a loaded document with `querySelectorAll`, so it finds a marker a
script wrote at run time - the first limit the scanner's own header states, and
the half no scan can cover. The section it builds is the shape the scripted tool
writes, handed back rather than inserted, with the material cloned rather than
moved. And because there are two readers of one vocabulary now, the attribute
names, the heading sources, the element lists and `prose` moved into that module
and the scripted tool re-exports them: a copy in each is two vocabularies that
agree until one of them is edited.

**The data file route landed on 2026.11.19**, the contract and the generator in
one run because the contract is what the generator reads: written after it, a
contract describes what was built. `tools/cheatsheet-data.mjs` is a second front
end and not a second generator - everything past the read is imported, so the
pages, the plan, the manifest and the menu are the scanner's own, and the suite
holds that by running one piece of material through both front ends and
comparing the two renders byte for byte. `DATA_PROPERTIES` is the contract, nine
properties each saying what it maps onto in a marked up page, and three of them
take their values and their descriptions from `COMMENT_PROPERTIES` rather than
having a copy: a data file is the comment method said in JSON, which is why
those three and not some other set. The one thing the route adds is a page -
`cheatsheet-menu.html`, since a data file site is nothing but the generated
folder and has no page of the site's own for a menu to be spliced into.

**The last two items closed on 2026.11.20**, and nothing is outstanding here.
The data file route reads XML and HTML beside JSON - one contract under all
three, a format deciding only where a value is written, and `readData` handing
back one record whichever file it read, so there is still one back end below it.
And where a generated folder is published is written down rather than left to be
inferred: a crawled site's folder is a section of that site, a data file site's
folder is a site of its own, and either may be published the other way as long
as nothing in it points out of it. The rule is under **Where the generated
folder is published** in `docs/generating-from-a-site.html`, with both tools'
`--help` pointing at it.

## AI Helper API

A wrapper that takes a URL or raw data and returns a cheatsheet, through a
plugin exclusive to this tool. It is the shortest path from something a
reader already has to something the API can compose, and it produces
documents rather than pictures, so nothing here bypasses the models.

**Intent**: let a source become a cheatsheet without anyone writing the
document by hand.

Its first five items were queued into `## Current` on 2026.12.07 and finished on
2026.12.12 as `1.0.0-alpha.1.25.0` - the entry point, the source reader, the
reduction to the document model, the plugin, and the composed SVG that is the
first output. They were one phase rather than five errands: together they are a
source going in and an SVG coming out, and none of the rest could be judged
until that path existed. `ai-helper/cheatsheet-helper/` is the path, and
[Generating from a source](https://isocialpractice.github.io/cheatsheets/docs/generating-from-a-source.html)
is what it does.

**Four of the remaining seven were queued into `## Current` on 2026.12.12 and
finished on 2026.12.13 as `1.0.0-alpha.1.26.0`** - validation, the cache, what
the documentation says the helper will not do, and the fixture driven tests. Two
of the four were queued with a note that they were mostly answered already, and
the repository was checked first as that note asked; both needed real work in the
end, and what they needed was narrower than building them from nothing. The
documentation carried every sentence but the item's own, so the item's words went
in verbatim with the consequence they imply - the helper is not a writer and not
an editor. The tests were fixture driven and drove a fetch whose headers were
synthesised, so `fixtures/responses/` holds whole recorded responses now and the
two header shapes that decide the most are read from them.

`ai-helper/cheatsheet-helper/validate.mjs` is the validator, and what it acts on
is a sentence `language.mjs` already carried: *a document carrying more code than
the panel holds, or less than fills it, is a fault in the document, and the
report is what says so*. True for a committed sheet, where a person reads the
report; not enough for a generated one, where nobody does. The floors still bound
what a **seed** may do and the validator bounds what a **document** may ask for.
One thing the item asked for is deliberately not there: an elliptical arc is
unreachable rather than unchecked, because path data is not a field of any of the
three models and `brand` is not an option of this helper.

**The three further outputs closed on 2026.12.14 as `1.0.0-alpha.1.27.0`, which
finishes this section** - a webpage, a section written into a site somebody else
keeps, and a folder that is a small site. They were the same document taken
further and were held behind the validator, which existed by then, and behind a
media file decision that the SVG item had already settled: a media file is a
render of that SVG rather than an output of its own, so a page was never waiting
on a raster. What it was waiting on was a decision about what a page is that a
fragment is not, and the answer was a head.

`ai-helper/cheatsheet-helper/pages.mjs` owns the three, and the section is the
one that earned its item's wording. *Reusing the scripted tool's insertion points
rather than a second mechanism* meant moving `signatureFor`, `heldBy` and
`spliceSpans` down to `api/cheatsheet/site.mjs`, where the markings already live
for the same reason, and giving the scan its attribute and its signature as
parameters - so `menuElements` is `markedSpans` with this tool's own marker, and
one scan answers for both generators. The half the scripted tool never had to
answer is where a section goes in a page that marked nothing, and that is
`regionSpan`: the same `<main>`, else `<article>`, else `<body>` ladder the reader
reads a page's material out of, asked in the other direction. On that route the
signature is read out of the markup rather than off an element, which is what
stops a run a day appending another section forever.

## Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script

A small fixture site, half tutorial and half tool documentation, existing
only so the scripted tool and the API have something to run against. It is
deliberately unremarkable: the point is to carry every page shape the tool
has to handle, not to be interesting.

**Intent**: give the site tooling a target that fails loudly when the tooling
breaks.

Its content is placeholder throughout - Acme Corp, `demo-app`,
`jane.doe@example.com` - so nothing real can leak into a fixture that is read
as an example of how to mark a site up.

The site was built on 2026.11.10, with the shapes in the same run because the
shapes are what make it a test rather than a sample. Six pages now - a handbook
index, two tutorial pages, one documentation page and two reference pages in a
folder of their own - carrying prose sections, a definition list, code examples,
a table with a caption and header cells, and a chart. The chart is the one worth
naming: it brings a `<script>` with it and that script holds a `</div>` in a
string, so a reader that counted it would end the marked element early and carry
half a page onto the generated cheatsheet with nothing said about it.

Everything in it is placeholder content, and that is held rather than intended -
`tools/test-fixture-site.mjs` requires every address in it to be at a reserved
domain, holds the one phone number to the reserved exchange, and measures the
folder against a byte budget. It is also the only marked up folder in this
repository, so the suite runs the tool against a copy in the temporary folder
and `CONTRIBUTING.md` says never to run it against the repository root.

The five items that stood here closed on 2026.11.16, and what they left is
worth stating so a later run does not look for them again. The fixture carries
both authoring methods - the comment syntax on `docs/reference/commands.html`
and the attribute on its sibling, so one cheatsheet is written out of the two -
a folder inside a folder, which is what says that the name a cheatsheet takes is
read off the immediate parent, and both menu modes, the dropdown from two
folders down so the link walk is exercised. `fixtures/site-taken/` is a second
root where everything is already the site owner's: a `cheatsheets/` folder the
output ladder resolves past, and a hand written menu a run refuses. What a run
writes against either is committed under `fixtures/expected/` and compared by
`tools/test-fixture-expected.mjs`, which the Pages gate runs before it
publishes.

The sixth closed on 2026.11.19, which finishes the section: both of the figures
the fixture work turns on are now written down beside the regeneration that
moves them. The expectation tree is held to 160 KB and 64 KB a file in
`tools/test-fixture-expected.mjs`, against the 124,381 bytes over 11 files it
was that day - room for two or three more composed pages, which is what one more
marked up fixture page costs, and no more. The gate's own cost is held beside
it: the three files `.github/workflows/pages.yml` runs are read off the workflow
and timed in a child, at 8 seconds against the 215 ms they take, which is loose
against a shared runner and far below anything that installs, fetches or
launches a browser. Which three files those are is pinned in a case of its own,
so a browser driven file added to the gate fails by name rather than by the
clock.

## Create New Ideas

One item per roadmap section, each asking for a stated number of new ideas
for that section. It is the last section to be worked: an idea is only worth
generating once the section it belongs to has been built far enough to show
what it is missing.

**Intent**: refill the roadmap from what the finished work reveals, rather
than from what was imagined at the start.

An accepted idea becomes an item in the section it was generated for, not in
this one. This section carries no item for itself, which would only ever
generate ideas about generating ideas.

- [ ] Create 3 new ideas for **GitHub Pages Deployment**
- [ ] Create 3 new ideas for **Preview Links and Example Loading**
- [ ] Create 4 new ideas for **Page Structure and Responsiveness**
- [ ] Create 5 new ideas for **Cheatsheet Catalog**
- [ ] Create 4 new ideas for **Example Script Quality**
- [ ] Create 4 new ideas for **Raster Export and Example Images**
- [ ] Create 2 new ideas for **Repository Records**
- [ ] Create 9 new ideas for **New Cheatsheets**
- [ ] Create 6 new ideas for **Cheatsheet Composition Language**
- [ ] Create 3 new ideas for **Depend on the `napkin-sketch` Package**
- [ ] Create 7 new ideas for **Implement Cheatsheet API**
- [ ] Create 8 new ideas for **Dedicated cheatsheet website**
- [ ] Create 5 new ideas for **AI Helper API**
- [ ] Create 3 new ideas for **Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script**

## User Feedback

Feedback from this repository's `.user-feedback` inbox that no other section
of the roadmap holds, each item rewritten as work a run can do. Completing
items in this section applies a patch version update.

The one item it held before 2026.12.25, `improve-side-menu`, is finished and was
archived into `## Complete` on 2026.12.03, and the four items this section queued
into `## Current` on 2026.11.28 and 2026.12.01 were archived the same day. Intake
wrote one more on 2026.12.25, `create-misuse-check`, for a create request mcp-todo
routed here: it asks for a reading and names its own closing, so it carries no
change to this repository. It was queued into `## Current` the same day and
archived on 2026.12.30, when the scan found the notice in the inbox under its own
term. Nothing is outstanding here.

## Complete

<details>
<summary>Show Details</summary>

- [x] Create `.github/workflows/pages.yml` deploying the repository root on push to the default branch and on `workflow_dispatch`
  - From: GitHub Pages Deployment
- [x] Enable GitHub Pages for the repository with its source set to GitHub Actions
  - From: GitHub Pages Deployment
- [x] Add a `.nojekyll` file at the published root
  - From: GitHub Pages Deployment
- [x] Force add both `.github/workflows/pages.yml` and `.nojekyll` when they are committed
  - Both paths match `.*` in this machine's global ignore file, so a plain `git add <path>` exits 1 and `git add -A` skips them without a word. Neither file reaches GitHub without `git add -f`, and the two items above are checked off either way
  - From: GitHub Pages Deployment
- [x] Replace the `htmlpreview` link in `README.md` with the repository's own GitHub Pages URL
  - From: Preview Links and Example Loading
- [x] Remove the `htmlpreview` and CDN branch from `selectExample()` in `index.html` so examples load by relative path
  - From: Preview Links and Example Loading
- [x] Give the workflow `contents: read`, `pages: write`, and `id-token: write` permissions, and a concurrency group so overlapping deploys cannot race
  - From: GitHub Pages Deployment
- [x] Use the Pages action sequence: configure the environment, upload the site directory as the Pages artifact, then deploy it in a job bound to the `github-pages` environment
  - From: GitHub Pages Deployment
- [x] Confirm every asset path resolves under the project site base path rather than the domain root
  - Verified by serving the tracked site under a `/cheatsheets/` prefix: `index.html`, the example `.js` and `.jpg`, `.nojekyll` and `favicon.ico` all answered 200 under the prefix, and the same example path answered 404 at the domain root
  - From: Preview Links and Example Loading
- [x] Create `CHANGELOG.md` declaring dated release mode on the line beneath its title
  - From: Repository Records
- [x] Verify the documentation site deployed
  - The `Deploy GitHub Pages` run for commit `3157813` concluded `success`, so the site published at <https://isocialpractice.github.io/cheatsheets/>
  - From: GitHub Pages Deployment
- [x] Add `lang="en"` to the `<html>` element
  - From: Page Structure and Responsiveness
- [x] Add a `<meta name="viewport" content="width=device-width, initial-scale=1">` tag
  - From: Page Structure and Responsiveness
- [x] Link `favicon.ico` from the document head
  - From: Page Structure and Responsiveness
- [x] Replace the fixed `margin-left` offset and pinned tools panel with a layout that reflows to a single column on narrow screens
  - The two columns are a wrapping flex row that becomes one column below 768px, and the image scales to the column instead of sitting behind a 500 pixel offset
  - From: Page Structure and Responsiveness
- [x] The footnote beneath the columns stays hidden until the second selection
  - The footnote is now set from the selection being made, where the new image location is already known, rather than read back off `curCheatSheetImg.src`, which still held the previous selection at that point
  - From: UI/UX Override - page reflow
- [x] `favicon.ico` carries a PNG payload rather than an icon
  - `favicon.ico` is now a real ICO carrying 16, 32 and 48 pixel square frames, the head link declares the matching type and sizes, and `mark.png`, the artwork it is derived from, is kept beside it
  - From: UI/UX Override - page reflow
- [x] The two items this run completed were archived in `## Complete` with their `**Issue**` and `**Goal**` properties instead of a result line
  - Both property blocks were replaced with the one line result the rest of `## Complete` uses, each keeping its `From:` line
  - From: Code Review Override - the icon and footnote fix
- [x] **Status Probe**: `selectExample()` decides a missing cheatsheet image from the server's reason phrase, which the published site never sends
  - The handler now branches on the numeric `this.status`, treating `0` as found so a `file://` page still shows its sheet, and an `onerror` handler covers the blocked or dropped request that never reached `onload` at all. `tools/test-example-selection.mjs` stubs `status` with an empty phrase, as HTTP/2 sends, and adds cases for a phraseless 404, a 404 with a phrase, a `file://` read and a failed request
  - From: Code Review Override - the icon and footnote fix
- [x] The two source text tests in `tools/test-example-selection.mjs` each copy the same brittle slice instead of sharing one
  - Both now call one `selectExampleSource()` helper, which throws naming the marker that moved when either `function selectExample` or the `// SUPORT FUNCTION` heading is absent, so correcting the misspelling fails the tests instead of widening them to the whole script. A third test holds that failure open, asserting both markers are present and that the slice stops short of `removeSpaceInVariable`
  - From: Code Review Override - the file scheme branch
- [x] **Status Probe 1**: settle what a `file://` page actually does, then make the comments, the test names and the changelog agree with it
  - Chromium was driven against `index.html` as a `file://` URL: `send()` does not throw, `onload` never fires, and `onerror` runs at `readyState` 4 with status 0, the console naming the CORS rule that refused it. So `onerror` is the branch that case reaches, and the `status === 0` clause inside `onload` was never the `file://` case at all. The `<img>` element is not refused the same read - it decodes the sheet from disk at 3601x3601 - and the example script still logs its 17 console lines, one for every `console.log` call in `SortingArrays.js`, so a refused probe should hide neither the sheet nor the footnote. An unanswered probe now hands the sheet to the element, the element's own `onerror` hides it when it cannot decode one, the probe rules a sheet out only on a definite non-2xx status, and the comments, both test names and the 2026.09.08 `CHANGELOG.md` entry say all of that
  - From: Code Review Override - the icon and footnote fix
- [x] Status Probe 2: the changelog credits the example script with 31 console lines it does not log
  - **Issue**: The interface half of the item is right and was verified route by route. The record of it is not. The 2026.09.09 `CHANGELOG.md` entry closes "the example logs its 31 lines with the footnote showing", and the archived **Status Probe 1** item says "the example script still logs its 31 console lines". Driving Chromium against `index.html` as a `file://` URL and selecting **Sorting Arrays**, the example logs 17 lines - every one of the 17 `console.log` calls `javaScriptArrays/SortingArrays.js` contains, counted from the source and matched against the console. 31 is the whole console after a *second* selection: 25 logged lines from two different examples, plus 2 `console.clear` markers and the 4 errors Chromium writes when it refuses the probe. Eight of those lines belong to **Slicing Arrays** and six are not output at all, so the figure names neither the example nor a single selection
  - **Goal**: Put the measured figure in both records - 17 lines from `SortingArrays.js`, which is every `console.log` in the file - rather than a session total the example did not produce. Nothing else in the entry changes: the behaviour it reports was verified and holds
  - From: Code Review Override - the icon and footnote fix
- [x] Status Probe 3: an unanswered probe leaves the image element on screen for as long as its own request takes to fail
  - **Issue**: `xhttp.onerror` now calls `settleImage(true)`, which sets `curCheatSheetImg.src` to the sheet path and `display: block` in the same breath, and the element's own `onerror` is the only thing that takes it back down. That handler runs only once the element's request has finished failing. Serve `index.html` over HTTP and stall the image request rather than dropping it - a throttled or offline network, a proxy holding the connection open, an extension blackholing the path - and the probe errors first while the element's request never completes, so `onerror` never fires and the image column sits at `display: block` showing the `cheat sheet image` alt text, with the footnote beside it. Before 2026.09.09 that state was hidden the instant the probe failed. The 2026.09.09 verification aborted the request in flight, which fails at once, so it measured the fast case only; even there the element is visible from the probe's failure until its own, which is the broken icon the probe exists to prevent shown briefly rather than not at all
  - **Goal**: Show the element only once it has decoded something on the unanswered-probe path. Give `curCheatSheetImg` an `onload` handler that sets `display: block`, and have the `xhttp.onerror` branch set the `src` while leaving the element hidden, so nothing renders until there is a sheet to render. Keep what 2026.09.09 settled - the sheet still appears on a `file://` page and the footnote still stays - and verify it in a browser, since neither the pending state nor the broken icon is a property the stub DOM can read. Add the load handler to `tools/test-example-selection.mjs` beside the failure case already there
  - From: Code Review Override - the icon and footnote fix
- [x] The probe replacement item states a constraint the code no longer meets
  - **Issue**: Under **Replace the `XMLHttpRequest` probe that decides a missing image from the response status** in **Preview Links and Example Loading**, the constraint bullet reads "a missing sheet hides the image and the footnote rather than showing a broken icon, and a page opened as a `file://` URL still works. `tools/test-example-selection.mjs` holds those as tests". As of 2026.09.09 the footnote half holds only when the probe answers. On the unanswered-probe path the footnote deliberately stays, and the test `an unanswered probe leaves the sheet to the image element` asserts exactly that. A run implementing the item from that bullet either recouples the footnote to the image, undoing this turn's fix, or reads the tests it cites and finds them contradicting the constraint they are said to hold
  - **Goal**: Split the constraint by path: a probe that answers a non-2xx hides the image and the footnote together, while a probe that never answers hides neither, leaving the sheet to the element and the footnote to the example script that loads separately. Name the test holding each half
  - From: Code Review Override - the window before the element gives up
- [x] The 2026.09.10 changelog entry credits the stall with a symptom only a finished failure produces
  - **Issue**: The entry says the pre-change page left "the empty box and its `cheat sheet image` alt text ... on screen for as long as the stall lasted". Driving Chromium against a server that drops the probe and holds the image element's request open, the pre-change page paints nothing at all for the whole stall: `#curCheatSheetImg` sits at `display: block` in a 600x0 box, 358x0 at 390px wide, because `height: auto` on a request still in flight has no intrinsic size to resolve against. No alt text and no broken icon is drawn, and its column stays 0 tall, so full page captures of the pre and post change pages under the same stall are byte identical at 1280x900 and at 390x844. The 600x18 with alt text this describes is the state after the element's request has finished failing, which is the 2026.09.08 measurement recorded under **Page Structure and Responsiveness**, not the window the fix addresses. The same paragraph's own `display: block` at 600x0 is exact and contradicts its alt text sentence, since a 0 tall box has nothing to draw text in
  - **Goal**: Rewrite that one sentence to the state that was measured - the element stayed shown having decoded nothing, holding a 600x0 box for as long as the stall lasted - and drop the claim that a reader saw alt text, keeping the rest of the entry as it stands
  - From: UI/UX Override - the stalled sheet paints nothing
- [x] The test named for the image element hiding itself no longer has anything to hide
  - **Issue**: `the image element hides itself when it cannot decode what got through` in `tools/test-example-selection.mjs` calls `fail(page)` and then the element's own `onerror`, and asserts `display` is `none`. Before 2026.09.10 `fail(page)` left the element at `block`, so the assertion measured the handler taking it down. It now leaves the element at `none`, so the same assertion holds whatever the handler does short of showing the element: emptying `curCheatSheetImg.onerror` to `function() {}` in `index.html` and running the file leaves all 13 cases passing, measured on 2026.09.10. The path where the handler still decides the outcome has no case at all - the probe answers 200, `settleImage(true)` shows the element before anything is decoded, and what arrives is not an image, which a truncated `.jpg` and the 200 HTML a single page host answers an unknown path with both produce
  - **Goal**: Add a case that answers the probe with `respond(page, 200)`, asserts the element is shown, then calls its `onerror` and asserts it is hidden, so the handler is measured on the branch that still shows the element first. Keep the unanswered branch case, and give it an assertion that fails when the handler stops hiding rather than one the starting state already satisfies
  - From: Code Review Override - the same symptom in the code comments
- [x] The stall symptom the changelog is being corrected for was written into two code comments as well
  - **Issue**: The queued **UI/UX Override - the stalled sheet paints nothing** corrects one sentence of the 2026.09.10 `CHANGELOG.md` entry, but the same claim went into the code in the same turn and no item reaches it. `index.html` says of the branch it replaced "Showing it here put the alt text on screen from the moment the probe failed until the element's own request finished failing", and `tools/test-example-selection.mjs` says "Showing it at this point left the alt text on screen for as long as the element's own request took to fail". Both describe the in flight window, and both name a symptom it does not produce: the run's own measurement in `.tmp/ui-ux/log-entry-0910.txt` is that a request still in flight leaves the element no intrinsic size, so `height: auto` resolves to 0 and the pre-change page held a 600x0 box that painted nothing - no alt text, no broken icon, the captures byte identical to the fixed page. Correcting the changelog alone leaves the claim standing in the two files a reader checks first, and the source comment is the one a later run copies from
  - **Goal**: Rewrite both comments to the state that was measured - the element stayed shown having decoded nothing, holding a zero height box for as long as the stall lasted - in the same terms the changelog sentence is rewritten to, so the three records say one thing. Change nothing else in either comment: what each says about which branch shows the element, and when, was verified and holds
  - From: Code Review Override - the same symptom in the code comments
- [x] Extract the repeating composition patterns from the eleven `javaScriptArrays` images and record them in `DESIGN_LANGUAGE.md`
  - Name each region the sheets reuse - title band, code block, annotation, footer - and give each its measured position and proportion
  - From: Cheatsheet Composition Language `->` Extracting the Language from the Images
- [x] Count the colors across the eleven images and record the repeating ones with each color's share, beside the palette already sampled from `mark.png`
  - Say plainly where a sheet color and a site color disagree, rather than averaging them into one value
  - From: Cheatsheet Composition Language `->` Extracting the Language from the Images
- [x] Extract the text from the images and identify the repeating font families, recording each with the role it carries
  - From: Cheatsheet Composition Language `->` Extracting the Language from the Images
- [x] Extract the text placement from the images and record which composition region each run of text falls into
  - From: Cheatsheet Composition Language `->` Extracting the Language from the Images
- [x] Turn the measured placement into the margin and padding tokens future cheatsheets are drawn to
  - One token set, expressed in the same 8px step the site already uses, so a generated sheet and the page around it agree
  - From: Cheatsheet Composition Language `->` Extracting the Language from the Images
- [x] Apply what the extraction settles to the site's own stylesheet, so the page and the sheets it displays read as one design
  - The sheets' own palette is not the site's: their heading grey `#414143` is 35 units from the site's slate, and their green reaches only 2.80:1 on white, which is the pairing **The one substitution** already forbids. The stylesheet takes the site values, not the sheets'
  - The 8px step is common ground. The sheets' five vertical bands land on it and close exactly at the display width, so the page's spacing and a sheet's bands can share one rhythm
  - Applied as custom properties: the five palette roles, the four type steps, `--space-1` through `--space-4` and the 4px radius, with a `prefers-color-scheme: dark` block restating the four colors that change. Two layout facts came out of it that a source text test could not have found - a padded control given `max-width: 100%` overflows its container without `box-sizing: border-box`, and the panel column's 360px flex basis is not a minimum, so the widest dropdown option can wrap the row before the breakpoint has decided
  - From: Cheatsheet Composition Language `->` Extracting the Language from the Images
- [x] Check every text and background pair in the stylesheet reaches 4.5:1 contrast, or 3:1 for large headings
  - Twenty four pairings, twelve in each theme, every one clearing its floor. `tools/test-contrast.mjs` is the audit and re-runs it: it reads the tokens out of the stylesheet's own custom properties, makes each pair name the rule that declares it, and refuses a hex that appears in no table in `DESIGN_LANGUAGE.md`
  - One figure came out of it that the design language had not recorded: `#6F6F8C` reaches 4.05:1 on the navy ground against 4.57:1 on the off white, so it draws every edge in both themes and no glyph on the dark one
  - From: Page Structure and Responsiveness
- [x] Give the cheatsheet image an `alt` value naming the selected example rather than the generic `cheat sheet image`
  - The alt is taken from the chosen option's label rather than from its value. The two are not the same string on every option - "Shift And Unshift" is selected by the value "shift And Unshift" - because the value is what the file path is built from, and announcing it would read a file name out
  - The markup ships an empty alt. Nothing is selected on a fresh load, so there is no example for it to name
  - From: Page Structure and Responsiveness
- [x] Decide whether a browser driven layout test belongs beside `tools/test-page-structure.mjs`, and add it if so
  - **Decided yes**, and added as `tools/test-page-structure-browser.mjs`. The dependency question is answered rather than traded off: nothing is added to the repository, Playwright is resolved at run time from a local install, from `PLAYWRIGHT_MODULE`, or from the user scope global, and every case is skipped with the install command as its reason when none of the three answers. A bare clone still passes the suite, and a machine with a browser gets the assertions. The page is served from a throwaway `node:http` server on an ephemeral port, so the run needs no `php -S` and no network
  - It asserts both column tops equal at 1280px with the image starting 32px past the panel column; exactly one change of shape between 1280px and 360px, at 768px to 767px; `scrollWidth` equal to `clientWidth` at 390px; and the tools panel travelling the full distance of a scroll rather than holding its place. The scan found no width between 1280 and 360 where the image leaves its column or the page scrolls sideways. It also settles the two states the 2026.09.07 verification named: `#showFootNote` computing to `display: block` on the first selection of a freshly loaded page, and `favicon.ico` decoding 48x48 square at 36.89% navy, 30.60% green and 12.72% white
  - The three image loading states are deliberately not in it. Each needs its own origin, scheme or stalling server rather than a viewport, so each is recorded against the probe replacement item that changes the code they describe
  - From: Page Structure and Responsiveness
- [x] The page's body face and the sheets' face are two different typographic systems
  - **Issue**: `DESIGN_LANGUAGE.md` loads no family, so `body` falls to the browser default and `getComputedStyle(document.body).fontFamily` resolves to `"Times New Roman"` - the page renders with serifs, including both `<select>` controls through `font: inherit`. The sheets beside it are set throughout in what the record itself calls a bold condensed grotesque. The color and the 8px rhythm carry the pairing; the type does not, and the page reads as a different document from the artwork it displays
  - **Goal**: Resolve to [page-face-decision.prompt.md](.claude/prompts/page-face-decision.prompt.md)
  - From: UI/UX Override - the visual surface of index.html
- [x] The framed sheet stops up to 176px short of its own column between 1025px and 1280px
  - **Issue**: `div.col:last-child` is `flex: 1 1 320px` and grows to the remaining width while `div.col img` is capped at `max-width: 600px` and left aligned, so the page's visible content ends well left of its measure and the composition sits off centre. It is worst at exactly 1200px, the width `body { max-width }` is set to. The geometry predates this run - `git show HEAD:index.html` carries both rules - but the 1px frame the run added is what makes the column's real extent legible, so the frame surfaced it rather than caused it and should stay
  - **Goal**: Resolve to [sheet-column-measure.prompt.md](.claude/prompts/sheet-column-measure.prompt.md)
  - From: UI/UX Override - the visual surface of index.html
- [x] Verify GitHub Pages answers a `.mjs` request with a JavaScript media type before the page depends on importing one
  - First, and before a line is ported. A module script served as `application/octet-stream` is refused, and the whole in browser route fails after the port is written. The fallback renames every ported file, so measuring it afterwards means renaming thousands of lines rather than choosing an extension
  - Measured 2026.09.15 against this repository's own published site: `tools/test-contrast.mjs` and `tools/measure-sheet-composition.mjs` both answer `200` with `content-type: text/javascript; charset=utf-8`, which is a JavaScript MIME type under the HTML specification. `.mjs` stands, and the `.js` rename with `api/package.json` is not needed. `tools/test-pages-media-type.mjs` holds the measurement and skips with its reason when there is no network
  - From: Port the napkin-sketch Graphic Design API
- [x] Port the surface to `api/graphic-design/` as dependency free `.mjs`, with no build step and no `package.json`
  - A top level `api/` rather than `tools/`, because the page imports this at run time and everything in `tools/` is a Node only script the published site never loads. No build step, so the local `php -S localhost:8000` workflow keeps working without Node
  - `tools/test-graphic-design-port.mjs` holds the three properties porting cost rather than the drawing upstream already settled: every import is a sibling with its extension, nothing reads `node:`, `require` or `process`, and there is no `package.json` or build output in the tree
  - From: Port the napkin-sketch Graphic Design API
- [x] Port `types`, `units`, `color`, `geometry`, `font`, `svg`, `compose`, `raster`, `png`, `deflate` and `brand`, and leave `canvas` behind
  - `brand.mjs` carries `parseResources`, `descriptorFromFilename`, `placeBrand`, `brandMark` and `inlineSvg`, which the design language helper calls at run time, so it is the brand resource convention rather than logo detection. `canvas.ts` is the only drop
  - `types.ts` and `raster.ts` import `toPx` from `../units.js`, one folder above the tree being ported, so the port is not self contained as the folder listing suggests
  - Landed as 5,899 lines of `.mjs` from 5,041 lines of TypeScript, rather than the 4,400 to 4,700 the estimate carried. The port is larger than its source rather than smaller, because a JSDoc typedef and a `@param` per argument cost more lines than the inline annotations they replace; `types.mjs` alone is 335 lines of documentation and five constants
  - Verified against the source rather than against a reading of it: the sibling repository's own esbuild bundles `src/core/graphic-design/index.ts` into a module with the same surface, and 131 comparisons across every module agree, including two identical SVG strings and two identical 37,450 byte PNG files
  - From: Port the napkin-sketch Graphic Design API
- [x] **Upstream Notice**: Carry the upstream license notice into the port
  - `napkin-sketch` is MIT and this repository is CC0 1.0. Copied source keeps its notice
  - Carried per file rather than as a single notice at the root, because a module read on its own is the way any of these will actually be read. Every one of the twelve opens by naming the upstream file it came from and `napkin-sketch (MIT, isocialPractice)`, and `tools/test-graphic-design-port.mjs` fails if one of them stops saying so
  - From: Port the napkin-sketch Graphic Design API
- [x] Record the source commit the port was taken from, so a later run can diff the two rather than guess
  - `d43caac191b2dfd532b3311f4ca1ea6969bb002f`, `update: version 4.2.2-alpha`, dated 2026.09.14. It sits in the same header line as the licence notice in all twelve modules, and the same test holds it there, so the commit is recorded beside the code it describes rather than in a file that can drift from it
  - From: Port the napkin-sketch Graphic Design API
- [x] Upstream Notice 1
  - **Issue**: what landed is an attribution line, not a notice. Every module opens with ``Ported from `src/core/graphic-design/<file>.ts` in napkin-sketch (MIT, isocialPractice), commit d43caac191b2dfd532b3311f4ca1ea6969bb002f``, which records provenance and the diff point but carries neither the copyright line nor the permission text. MIT asks for both in "all copies or substantial portions", and 5,899 lines is a substantial portion. Meanwhile the repository's own `LICENSE` is CC0 1.0 with nothing scoping it, so the file that governs the tree waives rights over code held under different terms. The failing state is concrete: a reader, or GitHub's own licence detector, takes `LICENSE` at its word and redistributes `api/graphic-design/` as public domain
  - **Goal**: carry the notice itself, not a pointer to it. Decide where it lives before writing it, because the obvious spot is closed: `tools/test-graphic-design-port.mjs` asserts `readdirSync(portDir)` equals the twelve module names exactly, so an `api/graphic-design/LICENSE` fails the suite on arrival. A root `NOTICE`, or a scoping paragraph in `LICENSE`, avoids that and says the same thing. Whichever is chosen, the per-file headers stay - they are what makes a later diff against upstream possible, and that is a separate job from licensing
  - From: Port the napkin-sketch Graphic Design API
- [x] The suite forbids the next file the roadmap asks for
  - **Issue**: `tools/test-graphic-design-port.mjs` line 63 asserts `assert.deepEqual(files, PORTED)`, where `PORTED` is the twelve names on disk today. **Keep the Node only helpers in `api/graphic-design/files.mjs`** sits four items below this one under the same heading, so the run that works it creates the thirteenth file and turns the suite red on a case that has nothing to do with what it changed. The test's own comment names `files` as "the Node-only half and is its own queued item", so the collision was foreseen and left in
  - **Goal**: settle whether that is a tripwire or an oversight, and make the file say which. If the exact list is deliberate, add a line to the case saying that a new module is expected to update `PORTED` by hand. If it is not, assert that `PORTED` is a subset of what is there and that every extra entry is a `.mjs` - the neighbouring cases already forbid `canvas`, a `package.json` and build output, which is most of what the exact match was buying
  - From: Code Review Override - what the port carried in with it
- [x] The colour guarantee holds in the renderer this repository will not use
  - **Issue**: `tools/test-graphic-design-port.mjs` titles a case "an unrecognised colour fails where the swatch is written" and then asserts only that `api.parseColor("nosuchcolour")` raises in isolation. In a composition it does not fail where the swatch is written. `design.rect({ fill: "nosuchcolour" })` returns normally, and `toSVG()` returns normally with `fill="nosuchcolour"` in the markup, which a browser drops on the floor and paints black. Only `toPNG()` raises, because only the rasterizer has to turn the name into numbers. That is upstream's deliberate design - `color.mjs` says the SVG writer passes colours through because a browser is the better parser - but it lands badly here, because the page composes its sheet as inline SVG in the browser, so the one renderer this repository ships is the one that never checks a swatch. A misspelled token in a generated sheet is a black region and no error anywhere
  - **Goal**: either give the case a name that matches what it asserts, or give the claim something that makes it true - a validation pass over a document's paints, called before `toSVG`, that raises the same error the rasterizer would. The second is the useful one and it is cheap: `parsePaint` already exists and the element walk already exists. Settle it before **Write the composition algorithm**, which is what will start generating paints rather than writing them by hand
  - From: Code Review Override - what the port carried in with it
- [x] Give the ported `font.mjs` the sheets' own metrics rather than the built in alphabet's
  - The display face is not nameable from the artwork - it matches none of the 481 fonts surveyed - so the generator is given the four measured cap heights rather than a family. The code face is proportional, not monospaced, so its code must not be set to a grid
  - Upstream `measureText` measures the built in alphabet, not the named family, so text laid out run beside run in a proportional family overprints in the SVG while looking right in the raster. Settle which of the two routes answers it before the composition algorithm depends on either
  - From: Port the napkin-sketch Graphic Design API
- [x] Write the composition algorithm: given a cheatsheet document and the extracted language, produce a composition variation
  - The language is recorded under **The sheets** in `DESIGN_LANGUAGE.md`: six regions down the canvas, three across it, one token set at the 8px step, and four measured type sizes that are not a scale. A generated sheet composes at 3600, not 3601 - 3600 is 75 whole steps and the extra pixel is export rounding
  - From: Cheatsheet Composition Language `->` The Composition Algorithm
- [x] Make every variation deterministic from a seed, so one can be reproduced, reviewed and regenerated identically
  - The ported renderers are pure: one document renders to identical bytes every time, in both formats. So the seed is the only thing a variation turns on, and determinism is a property of the composition rather than of the renderer
  - From: Cheatsheet Composition Language `->` The Composition Algorithm
- [x] Constrain every variation to the extracted margins, spacing and contrast floors, so no seed can produce an unreadable sheet
  - The algorithm and the seed landed on 09.17 and left two things for this item. A short example fills under half the panel and the composition only reports it, as `variation.panelFill`; and a run that overflows is stepped down with no floor under how small it may get
  - The contrast half is already data rather than work: `language.mjs` carries the floors and the green that may carry text on a white ground, and nothing yet checks a composed pairing against them
  - From: Cheatsheet Composition Language `->` The Composition Algorithm
- [x] Keep the Node only helpers in `api/graphic-design/files.mjs`, separate from everything the page imports, so no renderer drags `node:fs` into a browser
  - Keep `writeComposition`. Drop `imageDataUrl` and `mediaTypeOf`, which exist for placed bitmaps, and the design language allows none
  - From: Port the napkin-sketch Graphic Design API
- [x] Cover the port with a test that renders a fixture document twice and compares byte for byte
  - Upstream rendering is pure and deterministic in both formats, and that property is what makes a generated sheet reviewable and a seeded variation reproducible
  - There is a fixture now that there was not before: a composed sheet at a named seed. `tools/test-composition-algorithm.mjs` already compares two renders of one document in the same process, so what is left here is the committed expected output that survives a process
  - From: Port the napkin-sketch Graphic Design API
- [x] Render a composed SVG to a raster, taking the route, the scale and the background from the call
  - Two routes exist and only one is publishable. The ported `toPNG()` is dependency free and draws its text in a built in single stroke alphabet, so it is a shape level regression target rather than a sheet anyone sees. A published or posted raster goes through a real engine, in the face the design language measured
  - Small raster text needs a scale of 2 or 3. A stroke thinner than a device pixel anti-aliases to grey
  - GIF and TIFF are dropped. Neither has a consumer here, and the social recipe in `.claude/constants.md` publishes `jpg` and `webp`
  - The face the real engine draws in is settled now, and `tools/test-sheet-faces-browser.mjs` already resolves a browser at run time and skips with the install command as its reason, which is the pattern the route selection wants
  - From: Cheatsheet Composition Language `->` Rendering and Conversion
- [x] Keep reference text as real characters in the SVG rather than converting it to paths, so a sheet stays selectable, searchable and translatable
  - The ported `svg.mjs` emits live `text` already, so this is a constraint on how the composition calls the API rather than something to write
  - `compose.mjs` calls only `text` for every run, so this is an acceptance check and a case that fails if a later change starts emitting outlines
  - From: Cheatsheet Composition Language `->` Rendering and Conversion
- [x] Record the ported surface and every limit it carries where a caller will read it
  - The limits are load bearing: no gradients, filters or patterns; solid paint, opacity and clipping masks only; and an elliptical arc `A` in path data is refused rather than quietly losing a corner
  - The sheets' 4px radius is a rounded rectangle, which `rect` draws with `rx`, so nothing composed so far needs an arc
  - Two limits landed since the item was written and belong in the same record: the port refuses a paint it cannot read where upstream passes it through, and `files.mjs` is Node only and deliberately absent from the barrel
  - From: Port the napkin-sketch Graphic Design API
- [x] Record the algorithm each of the steps above settles on, where the next run will read it
  - Unblocked now. The item names "each of the steps above" and the raster step was the one still queued; with the routes in `api/cheatsheet/raster.mjs` all three are settled, so this is the one pass the roadmap held it for rather than two halves
  - The renderer half and the font route half are already recorded. What is left is the composition's own record: what a seed moves, what it may not, the three floors and why each is the figure it is, and why the three free figures are the three the artwork left free
  - It belongs in `DESIGN_LANGUAGE.md`, not in `.claude/agent-note.md`, which is transient by design
  - From: Cheatsheet Composition Language `->` Rendering and Conversion
- [x] Settle how the suite runs once tests live outside `tools/`, and fix or correct the invocation the test files document
  - That invocation is still broken. `tools/test-page-structure-browser.mjs` records the constraint that `node --test tools/` "has to work on a clone with nothing installed", and on Node 24.1.0 it resolves `tools` as a CommonJS module and exits with `Cannot find module`. `node --test tools/*.mjs` passes all 217 cases, so it is the documented invocation that is wrong rather than the tests
  - More pressing than it was. `tools/fixtures/` now holds a folder of non-test modules inside the folder the glob sweeps, and the suite carries a full size raster encode, so what the invocation includes and what it costs both matter
  - Whatever replaces it keeps what that file settled: a bare clone with nothing installed still runs the suite, and a case needing a browser skips with the install command as its reason
  - From: Port the napkin-sketch Graphic Design API
- [x] Build the worked examples that show what the port produces and how it is reconfigured
  - Reproduce one existing `javaScriptArrays` sheet from a document, then restyle that same document through a second theme. That pair is what the eleven kept images are for, per **Raster Export and Example Images**
  - Unblocked by the raster route: an example that reproduces a sheet has to be able to produce a comparable raster, and `rasterizeSheet` is what produces one in the face the design language measured
  - From: Port the napkin-sketch Graphic Design API
- [x] Bridge the brand resources recorded in `.claude/constants.md` to the `resources.md` the helper reads
  - Nothing reads the constants section today. The helper reads a `resources.md`, and this repository has none, so the bridge is work rather than an assumption
  - Three faults to handle: the heading is misspelled, so anything matching the correct spelling finds nothing; the footer asset is declared under a key that normalizes to a descriptor no composition asks for, which declaring the folder instead fixes by making the file name the slot; and pointing the parser at the constants file directly would also read every other `- key: value` line in it as a brand slot
  - Register the helper against a folder inside `.claude/`, which is ignored. Its default is a tracked folder at the repository root, and the brand values are a real domain, a real name and a real tagline
  - Queued ahead of the helper itself, which cannot be configured until the bridge exists
  - From: Port the napkin-sketch Graphic Design API
- [x] Port the design language helper: its two skills, its command and its contract file
  - It is prose apart from four scripts, and those four are what make it work. They measure an asset, resolve a `resources.md` into placeable assets, and generate a per asset skill
  - Three edits are needed on the way in. Re-point the API loader in the two scripts that resolve the drawing API by package name, since no package exists here. Correct the two paths that address the scripts through a folder this repository does not have. Do not port the installer, which can only write into a dot folder of its own repository
  - The helper depends on the ported `brand.mjs` at run time. A loader that cannot find the API must say so, because an unconfigured brand is filled with a mark drawn in the design language rather than left as a hole, so a broken path looks like a result
  - Unblocked now. `tools/build-brand-resources.mjs` writes the `resources.md` the helper reads, to `.claude/references/`, and prints the `NAPKIN_BRAND_RESOURCES` assignment that points it there. Configure the port against that rather than against the tracked folder the helper defaults to
  - This is the last item in its section. Closing it is what settles **Add links to `napkin-sketch`** in `.claude/user-note.md`, which has been waiting on the port being complete since 09.15
  - Landed at `ai-helper/graphic-designer/`, mirroring the upstream layout, which is what keeps the one path in the `graphic-design-api` skill that already addressed a script correct. The three edits were made and a fourth was needed: the registration's own root, which reads one folder too deep when the file sits in `.claude/references/`
  - From: Port the napkin-sketch Graphic Design API
- [x] Compose a temporary SVG from the recorded tokens, so a category with no artwork still has something to measure a design language from
  - The helper measures an asset and refuses to invent a value the asset did not give it. A category that has not been built has no asset, so one is composed from **The sheets** in `DESIGN_LANGUAGE.md` and measured back. The per category language is then a derivation of the global record rather than a second opinion about it
  - It must reproduce the recorded region proportions, not only the recorded colors. A vector palette is weighted by usage and a raster palette by area, and roles are decided from area, so the right colors in the wrong proportions produce the right palette with the wrong roles and nothing downstream can tell
  - Write it to `.tmp/`. It is an input to a measurement rather than an artifact
  - Queued with the helper rather than with the rest of its own section, because the helper is what consumes it and neither can be checked without the other
  - `tools/compose-language-asset.mjs`, drawn to the new `CENSUS` in `language.mjs`. Composing it also turned up the one thing the record could not supply: the census folds each ground colour together with the ink set in it, so three runs are carried as type and no ink and the drift that leaves is stated rather than closed with an invented split
  - From: Cheatsheet Composition Language `->` The Composition Algorithm
- [x] `--report` prints at one scale and the figures it prints contradict the file it is in
  - **Issue**: `tools/compose-language-asset.mjs` documents `--report` as printing "the comparison at any scale", and `run()` calls `reportShares(composition)` with no scale, so the flag only ever prints the 0.25 default. `node tools/compose-language-asset.mjs --report` reports the heading grey 0.09 points off the census and the comment grey 0.06, where the same file's header and the `2026.09.21` changelog entry both say the three ink colours land "within 0.03 points". Both sets of numbers are right - 0.03 is the full size reading - but the only command a reader has prints the ones that read as a three-fold drift
  - **Goal**: give the CLI a `--scale` flag that reaches the argument `reportShares` already takes, default it to the scale the documented figures were measured at, and have the report name the scale it used so the two records cannot be compared at cross purposes
  - From: Code Review Override - the language asset and the helper port
- [x] `NOTICE` credits a port note to a file that does not carry one
  - **Issue**: the `ai-helper/graphic-designer/` paragraph says "The four scripts name the upstream file they came from and record what changed on the way in". Three do. The fourth entry in `scripts/` is `template.md`, which is a fill-in procedure and carries no port header, so a reader checking the licence scoping against the tree finds the claim short by one
  - **Goal**: either count the three `.mjs` scripts the sentence is actually true of, or give `template.md` the same upstream-and-commit line the other three carry. `NOTICE` is the file the CC0 waiver is scoped by, so the claim in it should be checkable
  - From: Code Review Override - the language asset and the helper port
- [x] A theme inherits the sheets' census and nothing says it is stale
  - **Issue**: `CENSUS` joined `SHEET_LANGUAGE` in `api/cheatsheet/language.mjs`, and a theme is built by spreading that object. `examples/ember-theme.mjs` replaces `colors` and `syntax` and inherits `census`, so `emberTheme.census` names `#000132`, `#4DAE51`, `#B4BEC8` and `#ADF8B7` - four colours the ember theme never draws - while declaring itself `@type {typeof SHEET_LANGUAGE}`. Nothing reads `language.census` today, so nothing fails yet; `tools/compose-language-asset.mjs` reads the module level `CENSUS` rather than a language it was handed, which is why the first consumer to compose an asset for a themed category gets the sheets' palette back
  - **Goal**: decide which of the two a census belongs to and make the code say so - either derive the shares from the language passed in, so a theme's census follows its own palette, or move `CENSUS` out of `SHEET_LANGUAGE` and leave it a record of the eleven sheets alone. Have `tools/compose-language-asset.mjs` take its census from wherever that lands rather than from the module
  - From: Code Review Override - the language asset and the helper port
- [x] Write `tools/build-manifest.mjs`, a dependency free Node script that walks the cheatsheet tree and emits `cheatsheets.json` at the repository root
  - Treat any folder holding `sheet.json` as a cheatsheet, read the `meta.json` at each level for its title and order, detect the payload by extension, and record each document's composed width and height
  - The recorded dimensions are what stops layout shift. The page reserves the composed box from the manifest before it composes the sheet into it, which is the job the image's `width` and `height` used to do when a sheet was a file the page fetched
  - Commit `cheatsheets.json` rather than building it at deploy time, so the local `php -S localhost:8000` workflow keeps working without Node
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Add a `--check` mode to the same script that exits non zero on a broken tree
  - Fail on: a missing, unparsable or invalid `sheet.json`, or a missing title; a `kind` that contradicts what is on disk; a path segment that is not lower case kebab ASCII, or whose on disk casing differs byte for byte; depth greater than three; a duplicate id; a `sheet.json` whose composition falls outside the extracted margins; an unreferenced file in a cheatsheet folder; and a committed `cheatsheets.json` that differs from freshly generated output
  - The unreferenced file rule has to let a rendered raster through, or it fails a tree the export command line just wrote into. Either name a render as expected output or write it outside the cheatsheet folder, and say which under **Raster Export and Example Images**
  - The casing check is the one that matters most: Pages serves from a case sensitive filesystem while the work happens on Windows, so a casing mismatch passes locally and 404s only in production
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Run `--check` from a CI workflow that the Pages deploy job depends on, so a broken manifest cannot publish
  - Any new file under `.github/` needs `git add -f` on this machine, for the reason recorded in the archived Pages items
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Migrate the eleven array examples to `javascript/arrays/` under the new convention, as the acceptance test for the manifest pipeline
  - The existing eleven must render with no hand edited HTML before any new category is added
  - Each becomes `javascript/arrays/<kebab-name>/` holding a `sheet.json` and the example script the folder already has, with `meta.json` carrying the title at the category and group levels. `node tools/build-manifest.mjs --check` is what says the tree is right
  - Watch the panel fill warning. Each of the eleven is a full sheet, so each should clear the 85% floor the eleven were measured at, and a migrated document that warns is a document that lost content on the way in
  - From: Cheatsheet Catalog `->` Catalog Cleanup
- [x] Build both dropdowns in `index.html` from `cheatsheets.json` rather than from a hand maintained `optgroup`
  - Fetch the manifest by relative path so it resolves under the `/cheatsheets/` project base path
  - Key each `option` by its slug id and take its label from the manifest title, so no path is ever derived from display text
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Hide the previously shown `optgroup` when the category changes
  - `selectCheatsheet()` only ever sets one to `display: block`, so with more than one category the example dropdown accumulates stale groups
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Remove the injected `script` element from the previous selection before appending the next one, and inject with `type="module"`
  - Each selection currently appends another `script` and never removes the last, so globals leak and collide between examples. `console.clear()` hides the symptom rather than the cause
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Remove the `javaScriptArrays/.jpg` initial `src` the markup still ships, and the `javaScriptArrays/.js` reference beside it
  - Both files were deleted on 2026.09.09 in `cec3805`, the image at 11,859 bytes, while `index.html` kept pointing at one. What the markup calls a placeholder is a live 404 on the published site, carried at `index.html` line 217
  - The endpoint is no `src` attribute at all rather than an empty one, because the composed sheet replaces this element with a container the page injects an inline `svg` into. Doing both in one change is one edit rather than two, and there is no raster left for a `src` to name
  - This is the item that makes the page import `api/cheatsheet/` for the first time. The composed box comes from the manifest entry's `width` and `height`, reserved before the sheet is composed into it
  - From: Cheatsheet Catalog `->` Catalog Cleanup
- [x] Replace the `XMLHttpRequest` probe that decides a missing image from the response status with an `img.onerror` handler or a `fetch` response check
  - Closed by deletion rather than by replacement, which this item's own last bullet named as the likelier ending: composing the sheet in the page removed the image request, so there is no response status to read and nothing for a probe to rule out. The `img` element the handler belonged to is gone with it
  - What the probe was patched for is settled the same way. There is no broken icon, because nothing is fetched; no `file://` refusal, because the page does not run from `file://` at all; and no stalled request to leave an empty box, because the box is reserved from the manifest and filled by a synchronous composition
  - From: Preview Links and Example Loading
- [x] Select the category automatically only while exactly one exists, rather than naming it in the script
  - Closed by **Build both dropdowns in `index.html` from `cheatsheets.json`**, which took the named category out and had to decide what replaced it. One category is selected on arrival because there is nothing to choose between; a second makes the choice the reader's
  - From: Cheatsheet Catalog `->` Catalog Cleanup
- [x] Remove the `testEnvironment` block, or reduce it to the one behavior that differs between its branches
  - Removed rather than reduced. The one behavior that differed was presetting an example, and it differed by naming a literal the manifest now supplies, so there was nothing left in the block to keep
  - From: Cheatsheet Catalog `->` Catalog Cleanup
- [x] Declare the loop counter with `let` in the `optgroup` loop in `index.html` and in the `for (i in cars)` loop in `MaxandMinFunctionandSortObject.js`
  - Forced by **Remove the injected `script` element from the previous selection**, which injects every payload with `type="module"`. Module scope is strict mode, so an undeclared counter is a `ReferenceError` at run time rather than a global leak
  - Four counters rather than the two this item names. `max-and-min-value-array.js` carries two more, at `for (i in one)` and `for (i in tempArr)`, and the `optgroup` loop in `index.html` went out with the hand maintained `optgroup` itself
  - One more strict mode refusal turned up beside them, and it is a parse error rather than a run time one: `sort-numbers-array.js` carried the legacy octal literal `01`, which a module refuses outright. It already evaluated to `1` in sloppy mode, so `1` is what it says now, in the payload and in the document transcribed from it
  - From: Example Script Quality
- [x] The assets are not being included in the cheatsheet composition
  - **Issue**: The logo and footer asset are excluded
  - **Goal**: Use the [`logo.svg`](assets/logo.svg) and [`footer`](assets/footer.png) assets in the cheatsheet composition
  - From: UI/UX Override - the catalog driven page
- [x] The longest example label is cut off in the control on a phone
  - **Issue**: At 375px the example dropdown reads "Max and Min Function and Sort Obje", cut mid word with nothing to mark the cut, because a `select` computes `text-overflow: clip`. Measured in Chromium at 375x812: the control is 293px wide and spends 38px on its own padding, border and dropdown arrow, leaving 255px of text room against a label that needs 273px. At 1280px the control is 310px, which leaves 272px against the same 273px: within a pixel of the boundary, and the capture shows it rendering in full, so this is the phone alone. It predates the catalog work - the same eleven labels sat in the hand maintained `optgroup` under the same `select` rules - so nothing regressed here, but nothing covers it either. Captured in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.09.24-light-phone-375x812-example-control.png`
  - **Goal**: Give the control a legible way to run out of room. `text-overflow: ellipsis` on `select` at least marks the cut as a cut; letting the control take the panel's full measure below the breakpoint would avoid the cut outright. Pin whichever is chosen with the measurement above: at 1280px and at 375px, the widest option's text width must not exceed the control's own width less its padding, border and arrow. `tools/test-page-structure-browser.mjs` is where that belongs, beside the width scans it already runs
  - From: UI/UX Override - the catalog driven page
- [x] The sheet's code is too small to read below the 768px breakpoint
  - **Issue**: The code is drawn at 65.4 sheet pixels in a 3600px square composition, so a reader gets whatever the column scales that to. Measured at 1:1 device pixels: a 1280px viewport gives a 600px sheet and 10.89 CSS px of code, small but readable; 900px gives 476px and 8.64 CSS px; 768px gives 344px and 6.25 CSS px; 375px gives 343px and 6.23 CSS px, which reads as grey texture rather than as text. Captured in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.09.24-light-phone-375x812-sheet-code-1x.png`
  - **Goal**: The queued **Raise the displayed sheet cap from 600 pixels to `min(100%, 900px)`** does not reach this, and that is the point of recording it here: `min(100%, 900px)` resolves to 100% at every width under 900px, so the phone gets exactly what it gets today. What the phone needs is the full size route that item already mentions, reachable from the sheet itself. Decide it alongside that item rather than after it
  - From: UI/UX Override - the catalog driven page
- [x] The eleven examples are offered alphabetically rather than in the order the page taught them
  - **Issue**: The hand maintained `optgroup` listed them Shift And Unshift, Changing Elements, Splicing Arrays, Concating Arrays, Slicing Arrays, Sorting Arrays, Sort Numbers Array, Compare Array Function, Random Sort Array, Max and Min Value Array, Max and Min Function and Sort Object: a progression from the simplest array edit to sorting objects by property. Built from `cheatsheets.json` they come out Changing Elements, Compare Array Function, Concating Arrays, Max and Min Function and Sort Object, Max and Min Value Array, Random Sort Array, Shift And Unshift, Slicing Arrays, Sort Numbers Array, Sorting Arrays, Splicing Arrays. All eleven labels are present and correct, so the migration held its own terms; what changed is that the first sheet a reader meets is now Changing Elements and the teaching order is gone
  - **Goal**: No code change is needed. `byOrder` in `tools/build-manifest.mjs` already sorts by a declared `order` before falling back to the id, and `readLevel` already reads `order` from a folder's own `meta.json`; none of the eleven cheatsheet folders carries one, which is why the fallback decides. Add a `meta.json` holding `{ "order": n }` to each of the eleven in the order above, regenerate, and confirm with `node tools/build-manifest.mjs --check`
  - From: UI/UX Override - the catalog driven page
- [x] Give `api/cheatsheet/` its own run measurement, so no sheet run is measured or placed by the drawing API
  - `compose.mjs` calls the port's `measureText` with a `face`, and the package's ignores it: at a 100 px size the lead-in measures 1573.33 through the package with or without the sheet face, and 1389.40 through the port with it. `MeasureOptions` in the package's `font.d.ts` is `fontSize`, `letterSpacing` and `wordSpacing`, and `layoutText` takes no face either
  - Measure a run from the committed table in `faces.mjs` in a function the layer exports, with the arithmetic the port's `measureText` uses: each character's advance over units per em times the size, plus letter and word spacing, less the trailing letter space. `capThatFits` and `widestLine` read it, the `Face` typedef moves into `faces.mjs` because the package's types carry none, and nothing in the layer imports a measuring call from the drawing API
  - Set `fontFamily` on every run from its face, place the wordmark, the title and the subtitle at `x` equal to the centre less half the measured width with `align: "left"`, and stop passing `face` on the element: the port's `svg.mjs` read `el.face` for the centring and for the `font-family` fallback, and the package's writer reads neither
  - Measured on 2026.10.13 by doing exactly that to the fixture sheet's document by hand: 20 runs carry a face and 3 are centred, the centre less half the width agrees with the port's own layout on all 3, and the SVG matches `tools/fixtures/sheet.svg` byte for byte whether the port or the package writes it
  - Acceptance: `tools/fixtures/sheet.svg` is byte-identical before and after, with the port still in place, and `tools/test-sheet-faces-browser.mjs` still draws every run within 0.29% of the table. `tools/fixtures/sheet.png.sha256` moves here and is re-pinned with `MCP_FIXTURE_UPDATE=1` once the diff is read: the port's rasterizer advanced its built-in glyphs by the face's widths and scaled them to its cap, no face reaches it after this, and the built-in route was never publishable. `tools/test-sheet-faces.mjs` keeps its cases about the table, moved onto the layer's function, and loses the ones about the built-in alphabet, which belong to the port and go with it
  - From: Depend on the `napkin-sketch` Package
- [x] Carry the paint refusal in `api/cheatsheet/`, since the package's SVG writer does not
  - Measured: `fill: "ofwhite"` is written into the markup by the package's `toSVG()` and refused only by `toPNG()`, with `unsupported color "ofwhite"`. The port refused it in both, and the reason stands: the page composes inline SVG and the rasterizer never runs there, so an unreadable paint is a black region with no error anywhere
  - `composeSheet` checks every fill and stroke in the document it composed with the layer's own colour parser, and raises the message the port raised. `contrast.mjs` needs that parser too, because the package's root entry exports no `parseColor`. It reads the hex forms, since the 22 paints the design language and the worked example's theme declare are all hex, measured on 2026.10.13; it passes an unset paint and the do-not-paint values the port passed; and it refuses everything else
  - Acceptance: `tools/fixtures/sheet.svg` is byte-identical, and a test composes a sheet through a theme carrying an unreadable paint and asserts the refusal names the paint
  - From: Depend on the `napkin-sketch` Package
- [x] Vendor the published build into `api/napkin-sketch/` with `tools/vendor-napkin-sketch.mjs`, pinned by version and integrity
  - `--pin <version>` reads the registry document, verifies the tarball's sha512 against `dist.integrity` with `node:crypto` before reading it, gunzips with `node:zlib`, reads the tar with a minimal ustar reader, and copies the root entry `dist/api/index.js`, the Node only `dist/graphic-design/files.js`, every chunk either imports transitively, the three `package.json` scope markers beside them, `LICENSE` and `THIRD-PARTY-NOTICES.md`, with the `dist/` prefix dropped so the entries' own relative imports resolve unchanged. Chunks are read from the entries' import specifiers rather than from a list, because their names are build hashes; at `1.0.0` that is five chunks, four for the root entry and one more for the files entry. Anything in the folder the pin did not write is deleted
  - It records `api/napkin-sketch/PIN.json`: name, version, tarball URL, integrity, the two entry paths and a sha256 per vendored file. `--check` hashes the folder against that record with no network and exits non-zero on a file that differs, is missing or is unrecorded; the Pages manifest job runs it beside `build-manifest.mjs --check`, with no install step added
  - Nothing is installed and nothing is shelled out to, so `php -S localhost:8000` and a bare clone's `node --test` keep working. Measured on 2026.10.13 with the `1.0.0` files laid out this way in a scratch folder: both entries load from relative paths with nothing installed. The scope markers sit under `api/napkin-sketch/`, never at `api/package.json`, which `tools/test-graphic-design-port.mjs` refuses while the port is present
  - The alternatives were measured against the recorded decisions and refused: a `package.json` with `npm ci` makes Node mandatory and adds an install step; a CDN import reintroduces the kind of dependency the page shed on 2026.09.05; copying one chunk behind a hand written entry is a fork, since the chunk's exports are mangled names that change per build
  - Record the weight on this item when it lands, gzipped at level 6: five files, 772,665 bytes and 273,169 gzipped at `1.0.0`, against 144,760 and 47,135 for the ten port modules the page loads today. The composition chunk alone is 112,842 and 41,985. That gap is what the upstream request below exists to close, and the figure is re-measured on every pin
  - From: Depend on the `napkin-sketch` Package
- [x] Re-point every importer at the vendored entry, and keep the ported helper
  - Measured on 2026.10.13: 38 tracked files name `api/graphic-design` outside the port, `TODO.md` and `CHANGELOG.md`, and 19 of them resolve it when they run. Re-point 18 of those: `api/cheatsheet/compose.mjs` and `contrast.mjs`; `examples/reproduce-sheet.mjs` and `restyle-sheet.mjs`; `tools/build-brand-resources.mjs`, `compose-language-asset.mjs`, `fixtures/shapes.mjs`, `measure-font-widths.mjs`, `test-brand-bridge.mjs`, `test-composition-algorithm.mjs`, `test-design-language-helper.mjs`, `test-render-fixture.mjs`, `test-sheet-faces.mjs`, `test-sheet-faces-browser.mjs` and `test-sheet-raster.mjs`; and the three scripts under `ai-helper/graphic-designer/skills/design-language/scripts/`. The nineteenth, `tools/test-graphic-design-port.mjs`, tests the port itself and goes with it in the next item. Grep before and after, for the path and for the path built from segments, rather than trusting this list
  - Browser safe code imports `api/napkin-sketch/api/index.js` by relative path; Node only code imports `writeComposition` from `api/napkin-sketch/graphic-design/files.js` by relative path, and the page never reaches the second, which is the same boundary the port drew around `files.mjs`. No bare specifier anywhere, because nothing resolves one without `node_modules`
  - Three names the package's root entry does not export are replaced rather than reached for: `parseColor` by the layer's parser from the paint item, and `escapeXml` and `isPng` by a line each in the tests that use them. The measuring calls that took a face are replaced by the layer's function from the measuring item, since the package's take none
  - The ported helper stays and the package's copy is not used: the package resolves the API by package name with a clone's `dist/` as the fallback, and the port carries the walk-up loader, the brand bridge registration root and the `font-family` fix the package still lacks. `analyze-media.mjs` and `brand-resources.mjs` walk up for `api/napkin-sketch/api/index.js` instead, `CHEATSHEET_GRAPHIC_DESIGN_API` names it from outside the tree, and `tools/test-design-language-helper.mjs` asserts the new path where it asserted the old. The helper's eleven calls are all on the root entry: `createComposition`, `rasterizeComposition`, `renderPng`, `decodePng`, `layoutText`, `inlineSvg`, `placeBrand`, `brandMark`, `findBrandSlots`, `parseResources` and `descriptorFromFilename`
  - The seven import lines in the helper's docs move in the same change, because a generated script copies them: two in `skills/design-language/SKILL.md`, two in `skills/design-language/scripts/template.md`, one in `skills/graphic-design-api/SKILL.md` and two in `skills/graphic-design-api/references/composition.md`
  - Pin `actions/setup-node@v4` with `node-version: 22` in the Pages manifest job, because the package declares Node 22.12 or later and that job composes every sheet through it. `tools/test-build-manifest.mjs` already allows a setup-node step and refuses only an install
  - Acceptance: `tools/fixtures/sheet.svg` and `sheet.png.sha256` hold, since the face left the renderer in the measuring item and the two renderers agree once it has; `shapes.svg` and `shapes.png` hold as well, measured on 2026.10.13 by building the shape fixture through the package's own `createComposition`; `node --test` is green on a bare clone with the port still present
  - From: Depend on the `napkin-sketch` Package
- [x] Delete the port and rescope the records to the package
  - Remove `api/graphic-design/`, thirteen modules of 6,240 lines and its `API.md`, and `tools/test-graphic-design-port.mjs`, 537 lines, in a commit of their own after the item above is green. The reference becomes the package's own composition pages on its documentation site, linked from the README
  - `NOTICE` scopes `api/napkin-sketch/` out of the CC0 waiver as MIT, carrying the package's `LICENSE` text in full, and beside it the en-US hyphenation patterns notice from the package's `THIRD-PARTY-NOTICES.md`, because the chunks the page loads bundle those patterns. The same notices place `marked`, `marked-highlight` and `highlight.js` in the Markdown and Node entries, which are not vendored, so they are not carried. `ai-helper/graphic-designer/` keeps its paragraph as it stands
  - `README.md` says the drawing surface is the published package at the pinned version, that `api/napkin-sketch/` is a vendored copy nothing here edits, how the pin is moved, and that nothing has to be installed; its **Where the Drawing Surface Came From**, **Drawing a Sheet** and **Licence** paragraphs change to match
  - Every other tracked line that names `api/graphic-design`, or calls the drawing surface the port or ported, is rewritten: the files the re-point item leaves naming it in prose, a typedef or a comment, among them `DESIGN_LANGUAGE.md`, `examples/README.md`, `index.html`, the headers in `api/cheatsheet/`, the comments in `tools/` and the helper's own docs. A typedef that named a port module is dropped, since the vendored build carries no types. The helper's docs state the port's limits as the API's, and `skills/graphic-design-api/SKILL.md` says there are no gradients, filters or patterns; the package draws gradients and effects, so a limit that stays is stated as the design language's
  - Verification: `git grep -n api/graphic-design` returns only `TODO.md` and `CHANGELOG.md`; `git grep -n -i -w -e ported -e "the port"` returns only those two and lines about the helper, which stays ported; `node --test` is green; the published site composes a sheet after the deploy
  - From: Depend on the `napkin-sketch` Package
- [x] Take the barrel request and the two local corrections upstream
  - Ask the upstream repository for a composition-only subpath entry, `./graphic-design` beside the existing `./graphic-design/files`, exporting what `dist/core/graphic-design/index.d.ts` already lists, so a browser that imports the composition API stops fetching the editor. It would also give back `parseColor`, `escapeXml` and `isPng`, which that list carries and the root entry leaves out. The measured difference is 273,169 bytes gzipped against 41,985 for the composition chunk alone. Record the issue URL on this item, and when a release carries the entry, move the pin, vendor that entry instead of the root, and re-measure
  - Report the arc: upstream's path tokenizer does not list `A`, so `M 0 0 A 5 5 0 0 1 10 10 A 5 5 0 0 1 20 0` passes `toSVG()` with the arc in the markup and draws through `toPNG()` as a polyline of its parameters with no error, where the composition reference says arcs are unsupported. The port's `PATH_TOKEN` correction is the fix, and it is a one line change to `geometry.ts`
  - Report the family: `analyze-media.mjs` matches a `font-family` attribute and a declaration with one pattern, so an escaped spaced family such as `&quot;Helvetica Neue&quot;` is reported as `&quot`. The `1.0.0` copy still carries the single pattern, read on 2026.10.13, and the port's correction is recorded in the ported helper's README
  - These are reports and not patches to the vendored copy. Nothing under `api/napkin-sketch/` is ever edited; a fix arrives by moving the pin
  - From: Depend on the `napkin-sketch` Package
  - Filed 2026.10.14 against `isocialPractice/napkin-sketch`: the subpath entry is [#10](https://github.com/isocialPractice/napkin-sketch/issues/10), the arc is [#11](https://github.com/isocialPractice/napkin-sketch/issues/11), the family pattern is [#12](https://github.com/isocialPractice/napkin-sketch/issues/12). Each was re-measured against the vendored `1.0.0` before it was filed
- [x] The 2026.09.20 changelog entry counts the arc refusal as the second local change to a ported module, and it was the third
  - **Issue**: `CHANGELOG.md` under `2026.09.20` says `PATH_TOKEN` matching `A` and `a` "is the second local change to a ported module after `font.mjs`". Measured with `git log` on `api/graphic-design/` on 2026.10.13: `23d9239` made `svg.mjs` refuse a paint it cannot read on 2026.09.16, `81a5602` made `font.mjs` measure in a face on 2026.09.17, and `ae977a5` made `geometry.mjs` refuse the arc on 2026.09.20, so the arc was the third. The port section's prose carried the same count until **Depend on the `napkin-sketch` Package** replaced it with the measured order, and `api/graphic-design/API.md` still calls the face "the one local change to a ported module" but goes with the port, so this changelog sentence is the record left to correct
  - **Goal**: The 2026.09.20 entry names the arc refusal as the third local change to a ported module, after the paint refusal of 2026.09.16 and the face of 2026.09.17. Nothing else in the entry changes
  - From: User Override - the napkin-sketch dependency
- [x] Raise the displayed sheet cap from 600 pixels to `min(100%, 900px)` and give the composed sheet a route to full size
  - 600 pixels is too small to read code in, which is the whole purpose of the sheet
  - An inline `svg` scales without the file size penalty that made 600 pixels a compromise, so this is now about the column's measure rather than about what a larger file costs
  - From: Raster Export and Example Images
- [x] Verify the published site composes a sheet through the vendored package
  - The last line of **Delete the port and rescope the records to the package** acceptance, and the one half of it this run could not do: the deploy runs on the server after the push, minutes after the run that made it ends
  - Open <https://isocialpractice.github.io/cheatsheets/>, choose an example, and confirm a sheet is drawn. The surface it draws through is `api/napkin-sketch/`, so a failure here is a fetch or a media type rather than a composition: the vendored files are `.js` where everything else the page loads is `.mjs`, and Pages has never been measured on that extension
  - Check the browser console for a module that would not load, and `api/napkin-sketch/api/index.js` in the network panel for the media type it came back as
  - From: Depend on the `napkin-sketch` Package
- [x] Stop six source lines naming the deleted port as something a reader can still go and look at
  - **Issue**: **Delete the port and rescope the records to the package** set its own verification as `git grep -n -i -w -e ported -e "the port"` returning only `TODO.md`, `CHANGELOG.md` and lines about the helper, which stays ported. Six lines fail it, and the grep passed because it cannot see any of them: four sit in files that are still untracked, and two use `port's`, which `-w "the port"` does not match. `api/cheatsheet/brand.mjs` line 39 calls the `BrandAsset` typedef "the port's own `BrandSource`" and line 92 explains a guard by "the two halves of the port"; `tools/test-sheet-brand.mjs` line 103 says both renderers draw "the port's inlined vector" and line 217 offers "a vector the port can parse"; `tools/test-sheet-raster.mjs` line 5 describes one raster route as "the port's built-in single stroke alphabet", and that file is named in the re-point item's own list; and `tools/vendor-napkin-sketch.mjs` lines 46-47 with `tools/test-vendor-napkin-sketch.mjs` lines 301-302 both say the scope markers sit inside the folder because `tools/test-graphic-design-port.mjs` "refuses" one above it - a file the same turn deleted, so the stated reason for a live decision now points at nothing
  - **Goal**: Rewrite each to name the vendored surface, in the terms the rest of the layer now uses: a typedef restated from the package, a guard explained on its own terms, the surface's built-in alphabet. For the two scope marker comments the decision stands and only its reason has expired - the markers belong with the copy they scope - so state that rather than citing a deleted test. Re-run the item's own verification with a grep that can see what the first one could not: `git grep` plus the untracked files, and `port's` as well as `the port`
  - From: UI/UX Override - the footer mark sits on the sheet's trim edge
- [x] Correct the claim that `raster.mjs` carries the encoder guard `brand.mjs` is explaining
  - **Issue**: `api/cheatsheet/brand.mjs` lines 90-92 justify picking `btoa` or `Buffer` with "which is the same guard `raster.mjs` carries for the decode side and for the same reason", and `tools/test-sheet-brand.mjs` line 75 repeats it as "which is the guard `raster.mjs` carries on the decode side". No `raster.mjs` in the tree carries one: `grep -n "btoa\|atob\|Buffer" api/cheatsheet/raster.mjs` is empty. The guard was real and was at `api/graphic-design/raster.mjs` lines 279-281, deleted in the same turn that wrote these two comments, so what is left is a reader being sent to the only `raster.mjs` there is - the one in the same folder - to read something that is not in it
  - **Goal**: Explain the two encoders on their own terms, which need no second file to stand up: a browser has `btoa` and no `Buffer`, and this module composes in both runtimes. Worth measuring while the comment is being rewritten, because it decides how much of it survives: the manifest job now pins Node 22 and the package declares 22.12 or later, and `btoa` has been a Node global since 16, so the `Buffer` arm may be a branch nothing reaches any more. If the symmetry with the decode side is worth keeping, name where it actually lives now - the vendored surface's own rasterizer - rather than a path in this folder
  - From: UI/UX Override - the footer mark sits on the sheet's trim edge
- [x] Give the footer strip the left margin the artwork gives it
  - **Issue**: the brand strip reaches the sheet and is drawn at the artwork's own size, but it starts one pixel further left than the artwork does. Measured off the green bar of the mark at the strip's left end, scanned in a canvas at 3600 square from both the composed sheet and `javaScriptArrays/SplicingArrays.jpg`: the artwork sets that bar at x 192 to 291, inside a navy block that bleeds to the canvas edge behind it, while the composed sheet sets it at x 0 to 105 with page white around it. The mark therefore touches the sheet's left edge, where every other element on the sheet holds a margin, and at the page's 900px render it meets the frame's own border. The size is not the fault: the mark stands 213 px against the artwork's 199 and the follow line 215 against 205, so the strip is within seven percent of the artwork it was measured off, and it is centred in its band with 55 px above and 56 below
  - **Goal**: either give `BRAND_SLOTS.footer` an `x` inset so the asset clears the edge - it is `x: 0` today, and the asset is a tight crop of the lockup that starts at the mark - or carry the artwork's navy block in `assets/footer.png` so that what bleeds to the edge is a shape rather than the mark itself. The second keeps the slot arithmetic as it is and is the closer reading of the artwork
  - From: UI/UX Override - the footer mark sits on the sheet's trim edge
- [x] Add hash routing so a cheatsheet has a shareable link and preselects on load
  - The page keys every option by its slug id now, so the fragment is that slug and needs no second naming scheme. `javascript/arrays/splicing-arrays` is what an option carries and what a link should carry
  - Both dropdowns are built from the manifest before anything is selected, so a fragment read on load has a catalog to resolve against. Resolve it after the build rather than before, and fall back to the single category preselection when the fragment names nothing in the catalog
  - Write the fragment on selection as well as read it on load, and leave the reader's own history usable: replacing the entry rather than pushing one keeps the back button on the page they arrived from
  - From: Cheatsheet Catalog `->` The Manifest Pipeline
- [x] Show the console instructions only for a cheatsheet whose payload actually runs in the browser
  - The heading blurb, the "Press F12" step and `#showFootNote` are hard wired, and most of the new catalog is not a runnable browser script
  - The page reads `entry.kind` already and shows the footnote for `run` alone, so what is left here is the hard wired heading blurb and the "Press F12" step
  - From: Cheatsheet Catalog `->` Catalog Cleanup
- [x] Add the site link directly beneath the README's level 1 heading
  - From: Preview Links and Example Loading
- [x] Note the CC0 1.0 license in `README.md`
  - Check before working it. The README carries a **Licence** paragraph naming CC0 1.0 and the directories scoped out of the waiver, which **Depend on the `napkin-sketch` Package** changes from two ports to the vendored package and the ported helper, so this wants checking against the file as it stands when it is worked rather than writing
  - From: Repository Records
- [x] Describe both ways to view the examples in `README.md`: the published site, and a local server for anyone working on the page
  - Say plainly that opening `index.html` as a `file://` URL will stop working once the page fetches its manifest, so a local server stops being optional
  - That sub-bullet came true on 2026.09.24 and the false sentence it was written against is already corrected, so what is left is whether the two routes read as two routes rather than as one paragraph with a warning bolted on
  - From: Repository Records
- [x] A dead fragment stays in the address bar once the catalog holds a second category
  - **Issue**: `index.html` clears a fragment that resolved to nothing only as a side effect of the single category preselection - `writeFragment("")` is reached from `selectCheatsheet()`, which the start up block calls only when `applyFragment()` failed **and** `categorySelect.options.length === 2`. Measured in Chromium on 2026.10.16 against the catalog served with one extra category appended in memory: `#javascript/arrays/no-such-sheet` arrives with no category chosen, no example and no sheet, all correct, but keeps `#javascript/arrays/no-such-sheet` in the address bar instead of emptying it. A live link still resolves and draws with two categories, so the routing scales; only the refusal leaks. The committed one category catalog clears it correctly, which is why the suite is green today and why this activates silently on the first run that adds a category. `tools/test-example-selection.mjs` already states the requirement this breaks, in the comment on **a fragment naming nothing in the catalog arrives as if it were absent**: a reader who copied the address bar from there would pass the dead link on
  - **Goal**: Resolve to [dead-fragment-survives-a-second-category.prompt.md](.claude/prompts/dead-fragment-survives-a-second-category.prompt.md)
  - From: UI/UX Override - hash routing and the console guidance
- [x] Correct the "Cheatsheat" misspelling in the first instruction in `index.html`
  - **Issue**: `index.html:259` reads `<li>Select Cheatsheat from dropdown.</li>`. It is the first line of the Instructions panel and the first instruction a reader is given, on screen from the moment the page opens and in every capture this verification took. The word is "Cheatsheet", as the `<label for="category">Select Cheatsheet</label>` four lines below it already has it. Measured 2026.10.16: `Cheatsheat` appears once in the repository and in no todo item, so nothing queued reaches it - the two misspelling items under `## Current` name a different file and a comment that no longer exists
  - **Goal**: Change the one occurrence to "Cheatsheet" so the step and the label beneath it agree. `tools/test-page-structure.mjs` reads the page source and is where an assertion pinning the two spellings to each other would sit, if one is wanted
  - From: UI/UX Override - hash routing and the console guidance
- [x] The refusal's `location.hash` guard is credited with preventing a history entry it could never write
  - **Issue**: `applyFragment()` guards its `writeFragment("")` with `if (location.hash)`, and the comment above it gives the reason as "so an ordinary arrival, which had nothing to refuse, still writes no history entry at all". `writeFragment` records through `history.replaceState`, which replaces the current entry and never pushes one, so there is no entry for the guard to prevent. Measured 2026.10.17 by serving `index.html` twice, once as committed and once with the guard removed so the clearing is unconditional: both arrivals take `history.length` from 1 to 2, both leave the address bar with no fragment, and both land on `about:blank` after one press of back. The behaviour the guard is credited with holds without it
  - **Goal**: Keep the guard, which still saves a pointless `replaceState` on every bare arrival, and reword the comment to claim that rather than a history entry it prevents. The measurement is recorded in `tools/test-example-selection.mjs` under "an arrival with no fragment writes nothing to the address bar", which says what it does and does not pin; keep the two statements in agreement
  - From: UI/UX Override - refused fragment and instruction spelling
- [x] **Wrapped Attribute Colour**: Add the **General HTML Overview** cheatsheet at `html-css/general-html-overview/`, `kind: read`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - This is the first item in a new category, so it is the one that generates that category's design language and skill, per **Conventions for every item in this section**: compose the temporary SVG with `tools/compose-language-asset.mjs`, measure it into `DESIGN_LANGUAGE-html-css.md`, and generate the skill that every later `html-css/` sheet is drawn to
  - `kind: read` renders the source as text, so this item needs no `demo/` folder. The first `embed` payload in the category is the **Common Browser Built-in APIs** item further down it
  - Regenerate `cheatsheets.json` with `node tools/build-manifest.mjs` and gate it with `--check`, which fails a missing title, a path that is not lower case kebab, a `kind` that disagrees with the folder and a sheet whose composition will not fit its own margins
  - Add `graphic-designer` as a collaborator on the commit, per the collaborators constant: a sheet composed as SVG is drawn rather than captured, so the constant binds on the composition
  - From: New Cheatsheets `->` HTML/CSS
- [x] Correct the misspelled words in the commented output in `javascript/arrays/shift-and-unshift/shift-and-unshift.js`
  - The item named `shiftAndUnshift.js` at the repository root until 2026.10.16, which is where the file sat before the catalog migration moved it on 2026.09.24. The path above is the one that exists
  - From: Example Script Quality
- [x] Fix the `CONGIF` misspelling in the `index.html` configuration comment
  - Check before working it. Measured 2026.10.16: `CONGIF` appears nowhere in the repository, and `index.html` has no configuration comment left to carry it - it went out with the `testEnvironment` block when the page began reading `cheatsheets.json` on 2026.09.24. If that still holds, close this by verification rather than by writing
  - From: Example Script Quality
- [x] Give every example file the same header comment, or drop it from all of them
  - Eleven files, now at `javascript/arrays/<slug>/<slug>.js`. Each is injected as a module, so whatever is chosen has to survive module scope and strict mode
  - From: Example Script Quality
- [x] Check each example's commented output against what the script actually logs
  - `tools/test-example-selection.mjs` selects all eleven in turn and fails on a page error, so the scripts run; what nothing checks is whether the commented output beside each call is what the console receives
  - From: Example Script Quality
- [x] Re-vendor `@isocialpractice/napkin-sketch` at `1.1.0` with the package's own `vendor` command
  - **Issue**: `api/napkin-sketch/` holds `1.0.0`, copied on 2026.10.14 by
    this repository's own `tools/vendor-napkin-sketch.mjs` and recorded in
    `PIN.json`. The three issues reported from here that day are fixed and
    released upstream in `1.1.0`, on 2026.10.19:
    [#10](https://github.com/isocialPractice/napkin-sketch/issues/10) a
    `graphic-design` entry of its own,
    [#11](https://github.com/isocialPractice/napkin-sketch/issues/11) an
    elliptical arc refused rather than drawn as a polyline, and
    [#12](https://github.com/isocialPractice/napkin-sketch/issues/12) a quoted
    font family read as its name rather than as `&quot`. The same release adds
    `napkin-sketch vendor`, made for re-vendoring a copy like this one. There is
    no `1.0.1`: npm holds `1.0.0` and `1.1.0`, and `1.1.0` carries the fixes.
  - **Goal**: `api/napkin-sketch/` is written by `napkin-sketch vendor` at
    `1.1.0`, recorded in its `VENDOR.json` and checked by its
    `VENDOR-CHECK.mjs`, and holds the parts this repository uses:
    `graphic-design` - the entry #10 was filed for, about 49 KB gzipped against
    the main entry's 270 KB - `graphic-design/files`, and `markdown` for the
    item below. The imports in `api/cheatsheet/` move from
    `napkin-sketch/api/index.js` to the `graphic-design` entry wherever it
    exports what they import.
  - **`vendor` never writes into a folder it did not write**, and this one was
    written by `tools/vendor-napkin-sketch.mjs`. Remove the old folder first
    rather than vendoring over it. `napkin-sketch vendor --list` names every
    part and what it costs a page.
  - The old mechanism goes with the old folder: `tools/vendor-napkin-sketch.mjs`,
    `tools/test-vendor-napkin-sketch.mjs`, the `--check` step in
    `.github/workflows/pages.yml` - which becomes
    `node api/napkin-sketch/VENDOR-CHECK.mjs`, plain node with no install - the
    vendoring lines in `README.md`, and every other place that names `PIN.json`
    or `vendor-napkin-sketch` outside `.tmp/`.
  - `ai-helper/graphic-designer/skills/design-language/scripts/analyze-media.mjs`
    reads a quoted font family itself, which is the fix #12 made upstream.
    Compare it with the helper `vendor --ai-helper` copies, and keep one reading,
    not two.
  - Every test passes and the site composes as it did.
    `tools/test-pages-media-type.mjs` reads the vendored copy, so it is the
    first to say whether the layout moved.
  - From: Depend on the `napkin-sketch` Package
- [x] **Token Accents**: Color code by token with napkin-sketch's Clean Language Accents
  - **Issue**: Code syntax highlighting is incorrect. A code line in a composed
    sheet takes one `role` for the whole line - `plain`, `comment`,
    `identifier`, `keyword`, `string` or `number` - set by hand in `sheet.json`
    and drawn by `roleColor()` in `api/cheatsheet/compose.mjs`. So a line
    holding a keyword, an identifier and a string is drawn in one color, and a
    line given the wrong role is wrong from end to end.
    `Wrapped Attribute Colour 1`, in the UI/UX override below, is one such
    line.
  - **Goal**: Code in a composed sheet is colored token by token with
    [Clean Language Accents](https://isocialpractice.github.io/napkin-sketch/api/markdown/index.html#for-agents),
    from the `markdown` part the item above vendors, in the colors
    `DESIGN_LANGUAGE.md` already gives each role. The palette stays; only how
    a token's color is chosen changes.
  - Per the page's **For agents**: import the `markdown` entry once before
    drawing, name languages by id, install a language before the text using it
    is drawn, and read `missing` from `accentRuns`, so a sheet in a language
    nobody installed says so rather than drawing plain.
  - Decide whether the per-line `role` stays as the fallback for a language
    with no grammar, or goes; 17 sheets set one today. Record the decision in
    `DESIGN_LANGUAGE.md`, where the **General CSS Overview** item in the
    regular queue will read it before writing its own per-line mapping.
  - **The UI/UX override below is about the per-line rule this replaces.**
    Work its items against the result: say whether token colors settle
    `Wrapped Attribute Colour 1` and the per-role counts, and what still
    applies where they do not.
  - Depends on the item above, which brings the `markdown` part in.
  - From: Depend on the `napkin-sketch` Package
- [x] Wrapped Attribute Colour 1
  - **Issue**: One line of one cheatsheet takes a syntax role the category's own rule does not give it, and the inconsistency is visible in the rendered panel. `html-css/general-html-overview/forms-and-inputs/sheet.json` row 15, `                  checked> Free</label>`, declares no role and so draws `plain` white. It continues the `<label><input` opened on row 14, which carries no closing `>`, so the rule in `DESIGN_LANGUAGE-html-css.md` reaches "is a wrapped attribute, continuing a tag opened above it" before it reaches the prose test and gives the line `string`, which is amber. The same panel draws two lines of exactly that shape amber, the `autocomplete="email" required>` and `minlength="12" required>` continuations, so a reader scanning for where a tag carries on gets two of three and the attribute `checked` is set in the colour the sheet reserves for prose. A sibling sheet settles which colour was meant: `links-and-navigation` row 16 is the same construction - wrapped attributes, the `>` that closes the tag, then prose and a closing tag - and is declared `string`. Measured 2026.10.19 over `php -S localhost:8000` at the page's 900px cap, by applying the rule's own table to all 130 non-blank lines in the six sheets: 129 agree and this one does not. Captured in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.10.19-crop-html-wrapped-attributes-1x.png`
  - **Goal**: Resolve to [wrapped-attribute-colour.prompt.md](.claude/prompts/wrapped-attribute-colour.prompt.md)
  - From: New Cheatsheets `->` HTML/CSS
- [x] The design language's count of lines per role holds for one role of the three it names
  - **Issue**: `DESIGN_LANGUAGE-html-css.md` says under **What this category adds on top of the global record** that "Structure comes out yellow, configuration green, content white, and the six sheets in the category land between three and sixteen lines of each". Counted across the six on 2026.10.19, that holds for yellow alone: `keyword` runs 3, 3, 3, 5, 12, 16, which is where both ends of the quoted range come from. Green runs 1, 5, 5, 8, 9, 10 and white runs 1, 1, 3, 4, 4, 14, so both fall below three - Text Content carries one green line, and Links and Navigation and Images and Media carry one white line each. Two roles are absent from a sheet altogether: Text Content has no comment and no `string` line. The figure reads as a measurement of all three and is a measurement of one
  - **Goal**: Replace the single range with the three the sheets actually land in, or state the range per role, so the next category measured against this document is held to a figure that was taken rather than to one that fits only yellow. The **General CSS Overview** item under `## Current` says it is drawn to this document, so it is the item that would inherit the wrong figure
  - From: UI/UX Override - the markup panel and the bare arrival
- [x] The first dropdown arrives blank, which is also what a dropdown looks like when it failed to load
  - **Issue**: The catalog holds two categories, so nothing is preselected and `#category` sits on its `<option value="" style="display:none">`. The control renders as a bordered box with a chevron and no text in it, and it is the first interactive thing on the page. Observed 2026.10.19 at 1400x1000 and at 375x812 in `arrival-1400x1000.png` and `arrival-375x812.png`. A reader is not stuck - the `Select Cheatsheet` label sits above it and step 1 beside it - but the control itself is the one element that could name the choice and says nothing, and a blank control is the same shape a control takes when its options never arrived. The right-hand column is 0px high rather than an empty frame, so nothing there reads as a failure; this is the only part of the arrival that can be misread. Noted beside it: `#category` hides its blank option and `#example` does not, so the second dropdown offers a selectable empty row and the first does not
  - **Goal**: Give the first control a placeholder its closed state can show - a `disabled selected` option reading something like `Choose a category` - rather than a hidden empty one, and settle whether the two controls should treat their blank option alike. `tools/test-page-structure.mjs` reads the page source and is where an assertion over the placeholder would sit
  - From: UI/UX Override - the markup panel and the bare arrival
- [x] Token Accents 1
  - **Issue**: A code line is now several `<text>` elements placed at `x + measureRun(prefix)`, and `measureRun` sums per-character advances with no kerning while the engine kerns the glyphs it draws. While a line was one element the engine laid it out end to end and absorbed its own kerning; now the table decides where every run starts, so the difference opens as a gap at the boundary. Measured in Chromium over `php -S localhost:8000`, all seventeen sheets drawn at the page's 900px cap, taking each gap as `drawn_x(next) - drawn_x(current) - engineWidth(text between them)`: 1,791 boundaries, 32 at or over one page pixel against the request's own expectation of under one, worst 2.50 px after ` A = [` on `javascript/arrays/slicing-arrays` row 0. Fifteen of the 32 are mid-token, where the two runs have no whitespace between them and the gap opens inside the code: `nestArrayToChange[` before its index on 13 lines of `javascript/arrays/changing-elements` at 1.75-1.78 px, `Term` before `</dt>` on `text-content` row 22 at 1.65 px, and `Total` before `</th>` on `tables-and-data` row 24 at 1.43 px. Isolated at the sheets' code size, `" "`, `"A"` and `"="` each agree with the engine to within 0.04 units while `" A = ["` disagrees by 6.86, which is the kerning. `forms-and-inputs`, the panel the original report was written against, is the cleanest in the catalog at 0.04 px, so the defect is not where it was looked for. Captured in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.10.20-panel-changing-token-6x.png`, against `-panel-changing-fallback-6x.png` where the same lines draw tight
  - **Goal**: Resolve to [token-accent-seams.prompt.md](.claude/prompts/token-accent-seams.prompt.md)
  - From: Depend on the `napkin-sketch` Package
- [x] Token Accents 2
  - **Issue**: `index.html` puts `prepareAccents()` in the same `Promise.all` as the catalog fetch, and `Promise.all` settles on its slowest member, so `buildDropdowns` is gated behind the heaviest thing the page loads. The comment above the call says "nothing waits on it" and `api/cheatsheet/accents.mjs` says the reader "arrives alongside the first `sheet.json` rather than in front of it"; the code does the opposite. Timed in Chromium throttled to 1.5 Mbps and 150 ms latency, watching when `#category` gains its options: 7,182 ms as the page ships against 2,543 ms with the accent entry blocked, so the first interactive control arrives 4,639 ms later than it needs to. On loopback the ordering is the same and the cost is hidden, the catalog at 53.4 ms after the wave finished at 29.6 ms. On a host that compresses, the wave is about 335 KB gzipped and still sits roughly 1.5 s in front of the control. The same line drops the third result, so the `{ ready, reason }` that `prepareAccents` is written not to throw is never read and a page that cannot load the reader draws per-line and says so nowhere
  - **Goal**: Resolve to [token-accent-wave-blocks-catalog.prompt.md](.claude/prompts/token-accent-wave-blocks-catalog.prompt.md)
  - From: Depend on the `napkin-sketch` Package
- [x] The manifest asks the accent reader to load and never reads its answer
  - **Issue**: `tools/build-manifest.mjs:967` is `const accents = await prepareAccents();` and `accents` is never read again. `prepareAccents` is written not to throw and to hand back `{ ready, reason }` for exactly this reason - its own doc says "a composition that fell back silently is the case this repository has been bitten by before, so the reason comes back to be reported" - and this is the second of the layer's two callers to drop it, after the `index.html` line **Token Accents 2** covers. The two modes fail differently. Under `--check`, rule `accents` in `checkCatalog` warns once per sheet, so seventeen warnings appear and the gate still exits 0. Under a plain `node tools/build-manifest.mjs`, `findings` is `catalog.findings`, which rule 6a never reaches, so a reader that failed to load leaves no trace at all: the tool prints `wrote cheatsheets.json` and `cheatsheets 17 in 2 categories` exactly as it does on a good run. Reachable by deleting or renaming `api/napkin-sketch/markdown/`, which `VENDOR-CHECK.mjs` would catch and `build-manifest.mjs` would not
  - **Goal**: Read the result and say so when it is `false` - the `reason` on stderr before the catalog is read is enough, since it is one line per run and not one per sheet. Decide at the same time whether a failed reader should fail `--check` rather than warn seventeen times: the manifest's own bytes do not depend on accents, so a warning may be the right level, but it should be one warning about the reader rather than seventeen about its consequences
  - From: UI/UX Override - token accents, measured in a browser
- [x] `forgetAccents` is exported for a test that says it does not call it
  - **Issue**: `api/cheatsheet/accents.mjs` exports `forgetAccents`, `api/cheatsheet/index.mjs` re-exports it, and nothing in the repository calls it. Its own docstring says it is "For tests that need the un-prepared path back", and the one case that needs that path - `nothing is coloured token by token before the reader is prepared` in `tools/test-sheet-accents.mjs` - says in its comment that `forgetAccents` "is not called here", relying on being ordered first in the file instead. So the reset exists for a caller that chose not to use it, and nothing exercises it: a `forgetAccents` that stopped working would fail no case
  - **Goal**: Either call it where it was written to be called - which would also free that case from depending on its position in the file - or drop it from both modules. Not both ways: an exported reset nothing calls is a third state of this module that nothing holds to anything
  - From: UI/UX Override - token accents, measured in a browser
- [x] A wrong-typed `language` leaves the layer as a minified third-party crash
  - **Issue**: `composeSheet` checks the shape of every document field it had before this run - `doc.title` raises `cheatsheet: a sheet document needs a title`, and `codeLines` returns `[]` rather than throwing when `doc.code` is neither a string nor an array - and `doc.language` is checked nowhere. `accentRoles` guards only `!language`, so a truthy non-string is handed to `accentRuns`, and `composeSheet({ title: "x", language: 123, code: [{ text: "a" }] })` throws `TypeError: t.trim is not a function` from inside the vendored bundle. Same for `true`, an array or an object. `node tools/build-manifest.mjs --check` catches it and reports `the document does not compose, so it has no box to reserve: t.trim is not a function`, which names neither the field nor the file's own layer, and `selectExample()` in `index.html` does not catch it at all
  - **Goal**: Refuse a non-string `language` where the document's other fields are refused, in the layer's own words, or coerce it the way `codeLines` coerces `code`. One line either way, and it keeps the rule the rest of `composeSheet` already follows: a document this layer cannot read is this layer's error to name
  - From: UI/UX Override - token accents, measured in a browser
- [x] A test case reports its own source as the thing it forbids, and has since it was written
  - **Issue**: `tools/test-vendored-surface.mjs` greps the tree for `PIN.json|vendor-napkin-sketch`, the vendoring mechanism retired with `1.0.0`, and excludes four paths that keep the old names as a record. Its own path is not among them, and the case cannot name what it looks for without matching itself - the regex is in its source and so is the word in the comment above it. So it has failed every run since it landed on 2026.10.20, which is why `node --test` was at 434 of 435 on a clean tree. Found by running the suite before touching anything this run, not by a review
  - **Goal**: Exclude `tools/test-vendored-surface.mjs` alongside the four already there, for the same reason they are there, and say in the comment why a fifth was needed
  - From: UI/UX Override - token accents, measured in a browser
- [x] A centred run is centred on a width the engine does not draw
  - **Issue**: `centredAt` in `api/cheatsheet/faces.mjs` puts the middle of a run on the point it is given, and it measures that run with `measureRun`, which sums advances and carries no kerning. The engine that draws the glyphs kerns, so a run holding a kerned pair is drawn narrower than it was centred as, and sits off centre by half the kerning. Measured against the committed pair table on 2026.10.21, 16 runs across the seventeen sheets are affected: worst `javascript/arrays/max-and-min-value-array`'s title, "Max and Min Value Array", 25.30 units of kerning and so 12.65 composition units off centre, which is 3.16 px at the page's 900px cap; then `text-content` and `tables-and-data` at 10.88 units each, nine `javascript` titles at 5.39, and four subtitles between 1.40 and 4.28. **Where it does not reach**: the wordmark, the lead-in and the follow line hold no kerned pair at all, so the four fixed-text widths `DESIGN_LANGUAGE.md` records - 2084, 2595, 1481 and 2723 - are exactly as measured and the heading band's recorded geometry is untouched. Only a run carrying the sheet's own subject moves. **How it was found**: not by a review. It falls out of the pair table landing for **Token Accents 1**, which is what made a kerning error measurable anywhere in the layer for the first time; the same run declined to fix it, because `measureRun` is the ruler every recorded coordinate was matched against and changing it moves every centred run on every sheet to fix a defect in sixteen of them
  - **Goal**: Decide whether `centredAt` should measure with `drawnWidth` instead, and land it as its own change rather than as a rider. Three things have to be settled together: the committed fixtures in `tools/fixtures/` that `tools/test-render-fixture.mjs` pins byte for byte, whether `runsFit` and `codeFits` should stay on the unkerned ruler - they currently over-measure, which is conservative and safe - and whether **What a generated sheet is measured in** in `DESIGN_LANGUAGE.md` should state one ruler for placement and one for fitting rather than the split it states now. A browser case belongs with it, measuring a drawn title's ink box against the canvas axis, which is the only check that would have caught this
  - From: Depend on the `napkin-sketch` Package
- [x] **Padded Continuation**: Add the **General CSS Overview** cheatsheet at `html-css/general-css-overview/`, `kind: read`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - The category exists, so this item generates no design language and no skill. It is drawn to `DESIGN_LANGUAGE-html-css.md`, which `General HTML Overview` recorded on 2026.10.19, and the skill at `.claude/skills/html-css/` is already generated and ignored
  - The sheet count makes the subject a group and its six areas the cheatsheets under it, at `html-css/general-css-overview/<area>/`, which is the shape the first item settled
  - Each sheet names its `language` as `css`, which is what colours the panel token by token - the six sheets of **General HTML Overview** name `html`. The per-line `role` is the fallback and is still declared, per **How a token takes its colour** in `DESIGN_LANGUAGE.md`. For CSS that reads as: a comment is `comment`, a selector or an at-rule is `keyword`, a declaration is `identifier`, and a wrapped value line is `string`. The HTML mapping is recorded in the design language; add the CSS one beside it rather than leaving it to be re-derived
  - `tools/test-sheet-syntax-roles.mjs` derives the expected role from the HTML mapping only. Extend it to read the CSS mapping for a sheet whose `language` is `css`, or those six sheets are the only ones in the category nothing holds to a rule
  - Regenerate `cheatsheets.json` with `node tools/build-manifest.mjs` and gate it with `--check`
  - Add `graphic-designer` as a collaborator on the commit, per the collaborators constant
  - From: New Cheatsheets `->` HTML/CSS
- [x] Record how a new cheatsheet category is added, once the catalog work settles the shape
  - Unblocked on 2026.10.19: `html-css` is a category that was really added, so the record is written from what was actually done rather than from the rule. The item above adds a second subject to it, which is what exercises the record while it is being written
  - The steps that are easy to lose, in the order they were taken: compose the category's asset with `node tools/compose-language-asset.mjs --category <id>`, measure it into `DESIGN_LANGUAGE-<id>.md` with the analyzer under `ai-helper/graphic-designer/`, generate the skill into `.claude/skills/`, write `meta.json` at every level, write one `sheet.json` and one payload per cheatsheet, then regenerate and gate the manifest
  - `javascript` is the exception worth stating: its language is the global `DESIGN_LANGUAGE.md`, because that was measured off its own eleven images
  - `node --test tools/test-build-manifest.mjs` already fails a category with no design language, so the record describes a gate rather than a convention nobody checks
  - From: Repository Records
- [x] Close the two sloppy spellings the comment check measured but did not cover
  - `console. log(` in `javascript/arrays/sort-numbers-array/sort-numbers-array.js` parses and runs; it is the only call in the eleven written that way
  - `"Orage"` in `javascript/arrays/splicing-arrays/splicing-arrays.js` is a data value, so correcting it means correcting the four claims that faithfully report it, and `sheet.json` for that cheatsheet as well. That is the same shape as the `bannana` correction on 2026.10.19, which is the precedent to follow
  - `node --test tools/test-example-comments.mjs` is what says the claims still match afterwards
  - From: Example Script Quality
- [x] Keep the eleven `javaScriptArrays` images as reference examples and say in the repository what they are
  - They are what a composed sheet is aimed at reproducing, and the record of what a hand composed sheet looked like before one was generated. They are no longer any cheatsheet's deliverable
  - They stay as JPEG. Converting them buys nothing once no page weight depends on them, and re-encoding them re-keys the social ledger for eleven files that are not new content
  - `tools/test-sheet-composition.mjs` re-measures these exact files against the tables in `DESIGN_LANGUAGE.md`, so converting them would break the suite that holds the extraction
  - Unblocked on 2026.10.19: the roadmap held this until a second category existed, because what the eleven are for reads differently once a category is drawn rather than captured. One is
  - From: Raster Export and Example Images
- [x] Add a `graphic-designer` collaborator when a sheet composition or a rendered image is created
  - Required by the collaborators constant in `.claude/constants.md`. A composed sheet is drawn rather than captured, so the constant binds on the composition as much as on the render
  - A run records the commit mode and the automation commits, so the deliverable here is the record a committer reads rather than a commit this run makes. Write it where the item above is writing how a category is added
  - From: Raster Export and Example Images
- [x] Padded Continuation 1 - the `box-shadow` continuation on **Colors and Backgrounds** is drawn well left of the value it is padded to sit under
  - **Issue**: `html-css/general-css-overview/colors-and-backgrounds/sheet.json` writes its two-line `box-shadow` as `"  box-shadow: 0 1px 2px rgb(0 1 51 / 24%),"` followed by `"              0 8px 24px rgb(0 1 51 / 32%);"` - fourteen spaces, padded so the second value sits under the first. That alignment holds only in a monospace face, and the code panel is set in the sheet's own `"Helvetica Neue", Arial, system-ui, sans-serif`. Measured in a real engine on 2026.10.23 with `getStartPositionOfChar` on each line's first visible glyph: the `0` of `0 1px 2px` is set at x 880.736 and the `0` of `0 8px 24px` at x 739.110, so the continuation lands **141.626 composition units left** of the value above it - 35.4 px at the page's 900px cap, and visible as such in the capture. Fourteen spaces are worth 211.1 units at 15.079 each, while `  box-shadow: ` measures 352.7. Nothing else on the six is affected: every other line sits in its column to within 0.07 units, and the `linear-gradient(` block on this same sheet indents its three wrapped values by four spaces rather than padding them, which is why that block reads correctly
  - **Goal**: Indent the continuation by the convention the gradient block on this sheet already uses - four spaces, `"    0 8px 24px rgb(0 1 51 / 32%);"` - rather than padding it to a column a proportional face cannot land on. That also makes the sheet's two multi-value continuations agree with each other. Then pin it: no case in the suite compares where one line's first glyph is set against where the line above it set its own, which is why this reached the catalog. A case belongs beside `tools/test-sheet-accent-ink-browser.mjs`, reading each committed sheet's `sheet.json` for the indent each line declares and asserting that every line sharing an indent begins within a page pixel of one column, and that a line indented deeper begins right of the one above it. It has to read the first *visible* glyph, not the tspan's `x`: a run's leading spaces are folded into it on some lines and skipped on others, so comparing pen positions reports a correctly indented `"  );"` as thirty units out of column
  - From: New Cheatsheets `->` HTML/CSS
- [x] Nine more lines across six sheets pad an indent to a column a proportional face cannot land on
  - **Issue**: **Padded Continuation 1** was fixed as filed and its measurement was exact, but the claim beside it - "nothing else on the six is affected" - held only for the six `general-css-overview` sheets and only for the weaker test of whether a line sits in its own column. Measured on 2026.10.24 in Chromium at the page's 900px cap, against the character each padded line was written to sit under: `html-css/general-html-overview/forms-and-inputs` rows 4 and 8 pad an attribute under the `id=` of the `<input` above them and draw 16.584 px left of it, and row 14 pads `checked>` under a `type=` eighteen characters along and draws **36.993 px** left of it, which is wider than the 35.407 px the filed issue was raised for; `images-and-media` rows 2, 9 and 16 each pad an attribute under a `src=` and draw 17.322 px left of it; `document-structure` row 5 pads `content=` under a `name=` and draws 21.679 px left of it; `links-and-navigation` row 15 pads `target=` under an `href=` and draws 8.326 px left of it; and `javascript/arrays/sort-numbers-array` row 13 pads `b.sort` under the `a.sort` above it and draws 16.113 px left of it. `javascript/arrays/max-and-min-function-and-sort-object` breaks the same rule without padding a column: it nests array rows by one space and a sort body by three, so it has two indent units rather than one
  - **Goal**: Decide what the two transcriptions do, then make the catalog hold the rule without a record. The four `html-css` sheets are this repository's own writing and are straightforward: indent each continuation one level past the line it continues, in the `sheet.json` and in the payload file together, since the two carry the same text. The two `javascript/arrays` sheets transcribe one of the eleven original images, where re-indenting the panel makes it disagree with the artwork it reproduces and `javaScriptArrays/README.md` says what the eleven are for - so that half is a judgment call rather than an edit, and either answer needs writing down where a reader meets it. Whichever way each goes, delete its row from `NOT_A_LADDER` in `tools/test-sheet-indent-columns-browser.mjs`; the case already fails on a stale row, so the list cannot be left behind. The rule itself is recorded and needs no restating - **An indent is a level, and a column is not addressable** in `DESIGN_LANGUAGE.md`, and the fourth note on the `code` lines in `CONTRIBUTING.md`
  - From: New Cheatsheets `->` HTML/CSS
- [x] The artwork aligns the column `sort-numbers-array` pads, so faithfulness argues for re-indenting it rather than against
  - **Issue**: the found issue above leaves the two `javascript/arrays` sheets open on the grounds that re-indenting the panel "makes it disagree with the artwork it reproduces". Measured on 2026.10.24 off `javaScriptArrays/SortNumbersArray.jpg` at its own 3601px scale, that is the wrong way round for `sort-numbers-array`. In the artwork the `b.sort(` of row 13 begins at x=637 and the `a.sort(` it was padded to sit under begins at x=640 - **3 units apart, 0.75 px at the page's 900px cap**, under the floor a reader can see - and the pair tracks in parallel for the whole line, the `.` at 673 against 679 and the `(` at 800 against 805. The composed panel draws that same pair **16.102 px apart**. So the panel already disagrees with the artwork on exactly the line the padding was kept for: the eight spaces are what break the artwork's column in a proportional face, not what preserve it. The sheet has diverged from the artwork in text as well, so "a faithful copy" does not describe it today - row 2 drops the artwork's `// (9) [1, 2, 3, 8, 12, 25, 33, 50, 73]`, row 9 corrects the artwork's `01` to `1`, rows 5 and 6 merge two artwork lines into one reworded line ending `// no change`, the artwork's typographic quotes are straight quotes here, and the artwork's second `IMPORTANT` block and its `/* */` comment style are gone entirely. `max-and-min-function-and-sort-object` is the opposite case and the premise holds for it: the artwork nests its `cars` rows by one space and its sort body by three, which is exactly what the sheet declares, so re-indenting that one really would move it off the artwork
  - **Goal**: settle the `javascript/arrays` half of the found issue above against this measurement rather than against the premise written into it. `sort-numbers-array` row 13 has no artwork column left to lose, so indent it one level like any other continuation and delete its row from `NOT_A_LADDER` in `tools/test-sheet-indent-columns-browser.mjs`. `max-and-min-function-and-sort-object` is the one sheet where the artwork argument is real, so decide that one on its own terms and write the reason into `javaScriptArrays/README.md` beside what the eleven images are for, since that is where a reader meets the question. The measurements and the crops they were read off are in `test-results/ui-ux-tester.agent/`, stamped `ui-ux-tester.2026.10.24-`
  - From: UI/UX Override - the artwork answers the transcription question
- [x] Add the **Common Browser Built-in APIs** cheatsheet at `html-css/html-apis/common-browser-apis/`, `kind: embed`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - **This is the repository's first `embed` payload**, and the one payload kind no committed cheatsheet exercises. `detectPayload` in `tools/build-manifest.mjs` reports `embed` from the presence of a `demo/` folder alone, and `--check` holds the declared `kind` to what is on disk, so the folder is what decides and the document only has to agree with it
  - The unreferenced-files rule lets through `demo/` and the one folder a named payload sits in, and nothing else. Everything the demo needs goes inside `demo/`, whose entry is `demo/index.html` - the walk stops at a cheatsheet folder, so nothing accounts for a stray file beside one
  - `html-apis` is a group at `html-css/html-apis/` and needs a `meta.json` with an `order` of its own, which is what places its five sheets after the twelve already in the category. Since 2026.10.23 the catalog orders a sheet by the chain of orders down its path, so this group numbering its sheets from 1 does not collide with the two groups that already do
  - The category exists, so this item generates no design language and no skill, exactly as **General CSS Overview** did not. It is drawn to `DESIGN_LANGUAGE-html-css.md`
  - **Decide what language the code panel shows before writing the sheets, because the suite now holds it.** `tools/test-sheet-syntax-roles.mjs` dispatches on the declared `language` and **fails** a sheet naming one it has no table for rather than skipping it, and it holds tables for `html` and `css` only. A panel showing the demo's markup is `language: html` and needs nothing new; a panel showing the demo's script is a third language, and that means writing both its per-line table into `DESIGN_LANGUAGE-html-css.md` and its derivation into that test
  - `DESIGN_LANGUAGE-html-css.md` already names this item as the category's first `embed` payload, under **What this category adds on top of the global record**. Record there what the kind turned out to add, the way the two `read` groups did
  - Regenerate `cheatsheets.json` with `node tools/build-manifest.mjs` and gate it with `--check`
  - Add `graphic-designer` as a collaborator on the commit, per the collaborators constant and the record now in `CONTRIBUTING.md`
  - From: New Cheatsheets `->` HTML/CSS
- [x] Decide whether the eleven `javaScriptArrays` example images ship in the published artifact, now that no cheatsheet serves a raster
  - They total roughly 20 MB and are kept as reference for what the API produces, not as any cheatsheet's graphic. The page composes its sheet in the browser, so nothing in the artifact needs them except a page that shows them as examples
  - The choice is between excluding them from the upload step and linking them from the repository, or publishing them and paying the 20 MB once rather than the 250 MB the old budget was sized against
  - Unblocked on 2026.10.23: what the eleven are for is written down now, at `javaScriptArrays/README.md`, so the decision is taken against a stated purpose rather than against a guess at one. Nothing on the published page references them
  - Whichever way it goes, say so where a contributor reads it. An exclusion is a step in `.github/workflows/pages.yml`, and a workflow that quietly drops 20 MB of tracked files is the kind of thing that reads as a fault later
  - From: GitHub Pages Deployment
- [x] Set the export preset for a rendered post image and record it where a contributor will read it: WebP, quality 80, 1400 pixel maximum long edge, 200 KB target, 300 KB hard cap
  - This is a preset for a file something outside the page asked for, not a per cheatsheet deliverable. Nothing in the repository is measured against it, because nothing is committed to measure
  - WebP rather than JPEG specifically because these are text dense code renders, where WebP holds small glyph edges better at the same weight
  - Raise an individual render to quality 90 when its code is not legible, rather than raising its dimensions past 1400 pixels
  - `CONTRIBUTING.md` is the file the item's "where a contributor will read it" now names, as of 2026.10.23. A render is already described there as a `sheet.*` the tree rule lets through by name and never commits; the preset belongs beside that rather than in a section of its own
  - From: Raster Export and Example Images
- [x] **Sandboxed Demo Frame**: Load an `embed` cheatsheet's `demo/index.html` in a sandboxed frame, so the five committed demos are reachable from the page
  - **Issue**: found 2026.10.26, while adding the **HTML APIs** group. `selectExample()` in `index.html` branches on `entry.kind === "run"` alone, so an `embed` sheet composes its graphic and loads nothing. `cheatsheets.json` records a payload for each of the five - `html-css/html-apis/<sheet>/demo/index.html` - and no route on the page requests it, so the manifest names a file the reader cannot reach
  - **Goal**: frame the payload for `kind: embed` the way the conventions in **New Cheatsheets** already describe it - `embed` loads `demo/index.html` in a sandboxed frame. Take the frame down on the next selection the way the injected script element already is, and leave the console guidance down, since an embed writes to its own frame rather than to the reader's console
  - The five demos were each driven in Chromium before they were committed and all 17 of their controls work, so what is missing is the page's side only. They are self-contained single pages that degrade where a permission is withheld, which is the behaviour a sandboxed frame will exercise: `localStorage` throws on an opaque origin and the clipboard is refused without `allow-same-origin`, and both are already reported rather than thrown
  - Decide the `sandbox` attribute deliberately rather than by what makes the demos pass. `allow-scripts` alone gives an opaque origin, which is the safest frame and the one that disables storage; adding `allow-same-origin` restores it and weakens the isolation. Whichever is chosen, say so where a demo author reads it, because it decides what a demo may rely on
  - `tools/test-example-selection.mjs` holds the behaviour that exists today in "a committed unrun cheatsheet draws, injects nothing and asks for no console", which covers every kind but `run`. An embed that frames something will need that case split rather than widened
  - From: Cheatsheet Catalog `->` What the Page Does With a Payload
- [x] Hold the padded continuation directly, so the one sheet exempt from the ladder is not exempt from the defect
  - **Issue**: observed on 2026.10.25 while verifying the nine re-indented lines, and it is a gap rather than a fault - nothing is drawn wrongly today. `tools/test-sheet-indent-columns-browser.mjs` catches a padded continuation by proxy: its own header says the ladder "stands proxy for" the defect, because the two drawn cases cannot see a line that is out of column with a value *inside* the line above. The proxy has one hole, and `NOT_A_LADDER` is it. `javascript/arrays/max-and-min-function-and-sort-object` is exempt from the ladder case by a row whose note asserts "no padded column: measured on 2026.10.24, not one of its lines aims at a position inside the line above" - a measured claim that no case checks. So on the one sheet in the catalog the ladder does not cover, the defect the whole file exists to catch is held by a comment
  - **Goal**: add a document-only case beside the ladder case in that file, asserting no sheet indents a line to the first character of a token in the line above. Two conditions, and both are needed: the line above has to leave a construct open - an unterminated tag, or a trailing binary operator - so the line below is a continuation rather than a child, and the indent has to land on a token start in it. Without the first condition a short CSS selector reads as a pad: `p {` over `  max-width: 66ch;` puts the `{` at character 2 against an indent of 2, and `html-css/general-css-overview/typography-and-text` row 17 and `responsive-design` row 25 are both reported as pads until it goes in. Prove the case rather than trusting a zero - run the same walk over the sheets as of `89a11d5` and it has to report exactly the nine the 2026.10.24 measurement found, token for token; run it over the catalog today and it reports none. A working implementation and that before/after proof are in `test-results/ui-ux-tester.agent/`, stamped `ui-ux-tester.2026.10.25-`
  - Proposed rather than promoted on purpose: the file it belongs in was still uncommitted in the working tree when this was written, so adding the case here would have folded the main call's own edits to it into a test commit
  - From: Cheatsheet Composition Language `->` The Composition Algorithm
- [x] Size the accent-arrival wait against a loaded machine rather than an idle one
  - **Issue**: observed on 2026.10.25. `the catalog arrives with the accent reader still in flight` in `tools/test-sheet-accent-arrival-browser.mjs` failed once in three consecutive full-suite runs, at 15214.66 ms against the `waitForSelector('html[data-catalog="ready"]', { timeout: 15000 })` on its first line - a timeout, not an assertion. The file passes on its own every time, and the whole suite passed either side of it. The case deliberately holds the accent reader so the page has to arrive without it, and `node --test` runs several browser files at once, so on a contended machine the held page can take longer to report ready than the wait allows. Nothing about the page is wrong: it is the only wait in the file that has to cover a deliberately stalled dependency, and it is the shortest thing standing between a clean suite and a red one nobody can reproduce
  - **Goal**: make the wait proportionate to what it is waiting for, rather than raising every timeout in the file. Either give this one case a longer wait with the reason written beside it, or wait on the signal rather than the clock - the page already sets `data-catalog="ready"`, so the case can poll that without a ceiling and fail on a page that never sets it. Whichever it is, record in the file's header that this case runs against a held dependency under suite contention, so the next person reading a flake here does not re-derive it
  - From: Page Structure and Responsiveness
- [x] Hold the documented suite invocation to what it sweeps on a working machine, not only in a clone
  - **Issue**: found 2026.10.26. `node --test` from the repository root is the documented whole-suite command, and Node's default patterns match `test-results/**/*.test.mjs` - `test-results` is not a dot directory and Node knows nothing about `.gitignore`. So a UI/UX tester's leftover artifact joins the suite on the machine that produced it. One does today: the untracked `test-results/ui-ux-tester.agent/ui-ux-tester.2026.10.25-indent-on-the-page.test.mjs` asserts its walk finds nine padded continuations in HEAD, which the 2026.10.25 run then fixed, so it fails permanently and takes `node --test` to 1 failure of 590 on this machine while the 589 tracked cases pass
  - **Issue**: `tools/test-suite-invocation.mjs` cannot see any of that. Its `ignoredDirectories()` reads `.gitignore` and so excludes `test-results/` from its own walk, which means both discovery invariants - "finds every file that holds tests" and "runs nothing that is not a test" - are blind to exactly the folder the real command does sweep. The header's claim that the walk "excludes what `.gitignore` excludes" is a statement about that walk being read as one about the suite
  - **Goal**: decide which of the two is wrong and make them agree. Either the documented invocation grows an exclusion so the command matches the invariant, or the invariant stops excluding gitignored folders so it reports what the command will actually run. Do not fix it by deleting the artifact: it is untracked, it is a tester's own record, and the next tester writes another one
  - A tester's artifact asserting a pre-fix state is the recurring shape rather than a one-off. It is written to prove a walk finds the defect it was sent to measure, which is the right thing to assert on the day and a permanent failure the day after the fix lands
  - From: version.control = null
- [x] Write `tools/cheatsheet.mjs`, the command line that composes a sheet and renders it to a media file
  - The flags, the two renderers and the three rules they carry are specified in `.claude/prompts/current-plan.prompt.md`
  - Resolve the browser at run time from a local install, from `PLAYWRIGHT_MODULE`, or from the user scope global, and skip with the install command as the reason when none answers, which is the pattern `tools/test-page-structure-browser.mjs` settled
  - Write the PNG into `.tmp/` and convert it to `<name>.webp` beside the cheatsheet, so `Watch: **/*.{jpg,webp}` in `.claude/constants.md` needs no change. Widening the watch to `png` sweeps in the favicon working set, measured at 46 files
  - Renders are untracked. Confirm the social tool globs the working tree rather than the commit before relying on that, since a pattern matching nothing reads exactly like a quiet day
  - **The render is named as expected output, rather than written outside the folder.** That is the answer to the question the `--check` item asks here: `sheet.*` is reserved in a cheatsheet folder, so `sheet.json` is the document and `sheet.webp`, `sheet.png`, `sheet.jpg` and `sheet.svg` are renders the tree rule lets through by name. Naming them is what makes the rule give the same answer everywhere - a render is untracked, so a rule that asked git what was committed would pass on the machine that rendered it and fail on the runner. `<name>` is therefore `sheet` for a cheatsheet folder, which is also what `.claude/constants.md` already expects of `<category>/<cheatsheet>/sheet.webp`
  - Seed the social ledger before the first bulk render, for the reason the constants give for a bulk conversion: the ledger is keyed by path, so a first run over the whole catalog would draft one post per sheet
  - **The preset this writes at is settled as of 2026.10.26** and is recorded under **The preset a render is written at** in `CONTRIBUTING.md`: WebP, quality 80, a 1400 px long edge, a 200 KB target and a 300 KB cap. Take the defaults from there rather than choosing new ones, and let a flag override each. The long edge is a scale of `1400 / 3600`, which the document notes clears `MIN_PUBLISH_SCALE` in `api/cheatsheet/raster.mjs` - that floor works out at 1200 px on this canvas, so a smaller render comes back marked unpublishable and the CLI should say so rather than write it silently
  - From: Raster Export and Example Images
- [x] Sandboxed Demo Frame 1: the framed dialog cannot be closed by either of its own buttons
  - **Issue**: found 2026.10.27, driving the five demos through the frame in Chromium over HTTP. `sandbox="allow-scripts"` withholds form submission, and `html-css/html-apis/clipboard-and-dialog/demo/index.html` closes its dialog with `<form method="dialog">`. Framed, **Keep** and **Discard** do nothing: the dialog stays open, `returnValue` stays `""`, no line is written, and Chromium logs `Blocked form submission to '' because the form's frame is sandboxed and the 'allow-forms' permission is not set.` on each press. Escape is the only way out and reports `that was Escape, which chose nothing` - to a reader who just pressed **Keep**. The same two buttons work in the demo's own tab and work framed under `allow-scripts allow-forms`, so the demo is right and the grant is what is short. The sheet above the frame teaches the form it blocks: row 17 of that sheet's `sheet.json` is `form.method = "dialog";`. The other 16 controls across the five demos all answer through the frame, `showModal()` keeps its backdrop and its focus trap, and both clipboard buttons report `NotAllowedError` rather than throwing
  - **Goal**: Resolve to [sandboxed-demo-frame-forms.prompt.md](.claude/prompts/sandboxed-demo-frame-forms.prompt.md)
  - From: Cheatsheet Catalog `->` What the Page Does With a Payload
- [x] No test presses a demo's controls through the frame the page puts it in
  - **Issue**: `tools/test-demo-pages-browser.mjs` opens each `demo/index.html` directly and presses everything on it; `tools/test-example-selection.mjs` drives the page and holds what a selection leaves in the document. Neither drives a control *through* the frame, so "the demo works" and "the demo works framed" are different claims and only the first is held. Both files were green on the day the dialog stopped closing, and the whole suite - 639 cases - passed with the defect in it
  - **Goal**: covered by the fix above, section 4 of its prompt file: add the framed walk to `tools/test-demo-pages-browser.mjs`, reading the sandbox token from `index.html` rather than repeating it, so the test follows the grant when it next changes. The implementation is in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.10.27-embed-demo-frame.cases.mjs`
  - From: UI/UX Override - the framed demo's dialog
- [x] Define the cheatsheet document model: a title, ordered sections, and entries carrying a term, a signature and a description, independent of how any of it is drawn
  - Thirty-three readers of the provisional shape exist as of 2026.10.27, and five of them are not regenerable: `index.html`, `api/cheatsheet/compose.mjs`, `tools/test-render-fixture.mjs`, `tools/cheatsheet.mjs` and `tools/test-cheatsheet-cli.mjs`. The other twenty-eight are the `sheet.json` documents and can be rewritten by a script. The page is the one with no marker saying its shape may change; `tools/cheatsheet.mjs --data-only` already emits `shape: "provisional"` beside the document it returns, which is the migration point to keep
  - The provisional shape has two validated fields to inherit rather than invent: `title` must be a non-empty string and `language` must be a string, `null` or absent, both refused by `composeSheet` in this layer's own words. A `kind` has a reader outside the document - `detectPayload` reports `embed` from a `demo/` folder alone and `--check` fails a document that disagrees - so the model inherits one field whose authority is the filesystem
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Define the theme model: palette roles, type stack and scale, spacing step, radius and stroke weight, read from `DESIGN_LANGUAGE.md` rather than hard coded
  - The roles resolve to concrete values through the color parser `api/cheatsheet/contrast.mjs` carries, since the package's root entry exports none, so a theme and a rendered fill cannot disagree about what a color is
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Define the layout model: a named composition, its column and row grid, and the slots a section may occupy
  - Two rulers, not one, per **What a generated sheet is measured in** in `DESIGN_LANGUAGE.md`: a width that decides where ink goes is `drawnWidth` and a width that decides whether ink fits is `measureRun`. Every run the model places inherits that division
  - Ordering takes a chain rather than a number, since 2026.10.23: an `order` in a `meta.json` ranks a folder among its own siblings only, so a sheet's place is its group's order and then its own
  - An indent inside a `code` line is a nesting level and never a column, per **An indent is a level, and a column is not addressable** in `DESIGN_LANGUAGE.md`. The rule governs the drawn panel and not the payload file beside it, which is read in a monospace editor - so a model that owns whitespace owns it for one of the two artifacts, which is a thing to decide rather than discover
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Map the layout model onto the package's element builders, so a slot becomes `rect`, `text` and `line` calls rather than a string of SVG
  - `tools/cheatsheet.mjs` holds `--layout` open for this: it recognises the flag and refuses it, saying a named layout is this model's. Satisfying the flag is part of the item
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Validate a document and a theme against their schemas, failing with the path to the offending field rather than a generic error
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Publish those three models as the API's only public input surface, so a caller composes a sheet without ever naming a renderer
  - The models landed on 2026.10.29 and are additive: `composeSheet` takes a formal document or the provisional shape, and a theme or a whole design language as `options.language`. Narrowing it to the three means the twenty-eight committed `sheet.json` documents and `index.html` move off the provisional shape, which is the migration the readers' count in `.claude/user-note.md` has been measuring the cost of since 2026.09.24
  - `tools/cheatsheet.mjs --data-only` emits `shape: "provisional"` beside the document, and that marker is the migration point to keep rather than remove: it is what tells a consumer which shape its reader was written against. The page has no such marker and still does not
  - **Done 2026.10.30, and the first note above was wrong about what it entailed.** The surface is narrowed: `options.language`, `options.face` and `options.codeFace` are refused by name and the three models are all a caller passes. The twenty-eight documents did **not** move off the provisional shape, because each is a worked code listing and a formal entry is a term, a signature and a description - rewriting one as the other loses the per-line roles, the indent rule and the committed fixture. Both shapes stay the document model's, and whether the formal one should learn to carry a listing is queued under **The Core Model** as its own item
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Accept a partial theme and merge it over the default, so a caller overrides one color without restating the palette
  - `readTheme` refuses a theme missing a role, which is right for a whole theme and is exactly what a partial one is not. The merge has to happen before the validation rather than instead of it, or a partial theme is the one input the model cannot refuse
  - From: Implement Cheatsheet API `->` Configuration
- [x] Resolve every color role to a concrete value and reject any pairing below the contrast floor the design language sets
  - Half of this is done: `resolvePalette` in `api/cheatsheet/theme.mjs` resolves every role through the parser `contrast.mjs` carries, and the schema refuses a colour the renderer cannot read. What is open is the rejection - `checkPairings` measures what a composition actually drew and reports it, so a theme that cannot be read is composed and noted rather than refused up front
  - From: Implement Cheatsheet API `->` Configuration
- [x] Accept a font family list with fallbacks, and record which family a rendered sheet actually used
  - The SVG names a family it cannot guarantee, and the browser raster route resolves it to whatever that machine has. Recording what a render actually used is the only way the two are comparable
  - The theme model carries the stack as `theme.stack.family`, one string in CSS form. A list with fallbacks is a change to that field's shape, so it moves `THEME_SCHEMA` and the `face.fontFamily` the composition hands to every text element
  - From: Implement Cheatsheet API `->` Configuration
- [x] Take design element choices - shape, curve, size, weight - as named tokens rather than raw CSS, so one document renders the same on every backend
  - The theme already carries the spacing tokens, the radius and the stroke weights as numbers in sheet pixels rather than as CSS, so what is open is shape and curve. `RADIUS` is the only curve the record gives and the mark's square corners are why it is small, per **Spacing and radius** in `DESIGN_LANGUAGE.md`
  - From: Implement Cheatsheet API `->` Configuration
- [x] Compose a document into a napkin-sketch `Composition` and render it with `toSVG()`, the one canonical output every other format is derived from
  - A caller does this today by reaching past the layer: `composeSheet(doc, options).composition.toSVG()` names the drawing surface's own method, which is the same leak `options.language` was on the way in. The input surface was narrowed to the three models on 2026.10.30 and the output surface was not
  - From: Implement Cheatsheet API `->` Renderers and Output
- [x] Render a document to an HTML fragment for embedding in a page
  - `toSVG()` already returns the string the page injects, so the fragment is a wrapper around it rather than a second renderer
  - `index.html` is that wrapper written out by hand, which is what makes this worth publishing rather than inventing: whatever the page does to the markup before it sets it is the behaviour to lift
  - From: Implement Cheatsheet API `->` Renderers and Output
- [x] Return every render as raw data as well as writing a file, so a caller can embed the result without touching disk
  - The package already splits this way: `toSVG`, `toPNG` and `rasterize` return data, and only its `graphic-design/files` entry touches disk
  - `rasterizeSheet` in `api/cheatsheet/raster.mjs` returns data and is not exported from `api/cheatsheet/index.mjs` at all, so the split exists and is unreachable through the published surface
  - From: Implement Cheatsheet API `->` Renderers and Output
- [x] Take the raster route from the call rather than assuming one, and say which route produced a given file
  - The package's `toPNG()` is dependency free and draws the built in alphabet; the browser route draws the real face. A file that does not say which one made it cannot be reviewed against the design language
  - Most of this is done inside `raster.mjs`: `route` takes `auto`, `browser` or `builtin`, the result names the route that actually ran, marks whether it may be published, and since 2026.10.30 names which font family drew it. What is open is the same thing as the item above - it is reached by importing a module rather than through the surface
  - From: Implement Cheatsheet API `->` Renderers and Output
- [x] Write output to a named path, to a directory with a derived filename, or to an in-memory buffer
  - The package's `writeComposition(source, dir, name, options)`, from its `graphic-design/files` entry, already covers the second and third
  - `tools/cheatsheet.mjs` covers all three for the command line, including `--out -` for standard output, so what is open is the library form rather than the behaviour. Nothing published may touch disk on import: the page loads this folder with a bare `import`, and `graphic-design/files` is the one entry that reads `node:fs`
  - From: Implement Cheatsheet API `->` Renderers and Output
- [x] Load a document from JSON and from a plain object, and assume no other input format
  - `readDocument` already takes a plain object and holds it to whichever of the two schemas it is written in, so what is open is reading one off disk - and the command line entry point directly below is the caller that wants it
  - It reads a file, so it belongs in `api/cheatsheet/files.mjs` beside `writeRender` rather than in `document.mjs`. Nothing in the static graph of `index.mjs` may touch `node:fs`, and `tools/test-sheet-render.mjs` walks that graph and fails on one
  - From: Implement Cheatsheet API `->` Configuration
- [x] Expose a command line entry point that reads a document file and writes an output file, with the raster backend optional
  - SVG needs no browser and a raster does, which is the whole reason the backend is optional. `tools/cheatsheet.mjs` under **Raster Export and Example Images** is that entry point, and its flags are specified in `.claude/prompts/current-plan.prompt.md`
  - What is open is the input: every route into it today is a catalog slug, so a document that is not in `cheatsheets.json` cannot be rendered at all. The output half is done - it renders and writes through the surface as of 2026.10.31
  - From: Implement Cheatsheet API `->` Embedding the API
- [x] Give the command line a data only mode that structures and orders cheatsheet content without rendering it, for callers that want the organized data rather than the picture
  - `--data-only` does this now, emitting the document, which shape it is in, which theme and layout answered, and the variation. What is left is the acceptance check, and the one thing to settle with it is whether a document read from a file rather than from the catalog reports the same fields
  - From: Implement Cheatsheet API `->` Embedding the API
- [x] Confirm the page reaches the vendored `api/napkin-sketch/api/index.js` through `api/cheatsheet/`, with no build step and no install between
  - The vendored build is the dependency free ES module this item used to ask for, so what is left is the acceptance check rather than the work
  - Half of it is written: `tools/test-sheet-render.mjs` walks the static import graph of `index.mjs` and fails on a Node builtin anywhere in it. What that walk stops at is this folder, so the half still open is the hop from here into the vendored surface and down through its chunks
  - From: Implement Cheatsheet API `->` Embedding the API
- [x] Document the public API surface with one worked example per output format
  - Five formats rather than the two this item's note predates: `svg`, `html`, `png`, `jpeg` and `webp` are what `renderSheet` renders, and `html` has no example anywhere yet
  - `examples/` holds two scripts over one document and writes through the package's own `writeComposition`. The surface has `renderToFile` now, so an example that demonstrates the published route is also an example that stops being a hand copy of it
  - From: Implement Cheatsheet API `->` Embedding the API
- [x] Decide whether the formal document should learn to carry a code listing, and settle the two shapes either way
  - **Issue**: the item that published the three models assumed the twenty-eight committed `sheet.json` documents would move off the provisional shape first, and they should not. Each is a worked code listing with a syntax role per line and meaningful indentation; a formal entry is a term, a signature and a description. Rewriting a listing as entries loses the per-line roles the three role tables colour, loses the indent-is-a-level rule under **An indent is a level, and a column is not addressable** in `DESIGN_LANGUAGE.md`, changes every rendered sheet and breaks the committed fixture
  - **Goal**: either give a section an alternative to `entries` that carries lines, which makes the formal model able to say everything the catalog says and the migration a port rather than a loss - or state that the two shapes are permanent alternatives, which is what the code does today, and stop calling one of them provisional. The second is cheaper and the first is what "independent of how any of it is drawn" asked for, so it is a decision rather than a task
  - A section's `slot` already names a **kind** of slot rather than a slot, and `SLOT_KINDS` holds `heading`, `entries` and `brand`. A listing kind is the shape of the first answer, and `rowsFor` in `layout.mjs` is the one function that would change
  - First of the five, because it is the only item left that can move what a committed render looks like - and the item below it commits one
  - From: Implement Cheatsheet API `->` The Core Model
- [x] Cover the API with tests that render a fixture document to every format and compare against committed output
  - Rendering is deterministic in both formats, so the comparison is byte for byte rather than approximate
  - `examples/render-formats.mjs` renders a fixture document to all five formats now and `tools/test-worked-examples.mjs` asserts the three that need nothing installed, so what is open is the committed output half rather than the rendering
  - `tools/fixtures/sheet.svg` and `tools/fixtures/sheet.png.sha256` are the pattern to follow, including the `MCP_FIXTURE_UPDATE=1` route that regenerates them. `jpeg` and `webp` are browser only, so a bare clone cannot compare those two and the case has to say so rather than fail
  - From: Implement Cheatsheet API `->` Embedding the API
- [x] Settle what "add `graphic-designer` as a collaborator" means, because no commit has ever done it
  - **Issue**: found 2026.10.26. The `## Collaborators` constant asks for it on any commit that creates an image, `CONTRIBUTING.md` restates it as a rule a drawing commit follows, and every cheatsheet item in **New Cheatsheets** carries it as a line of its own. `git log --grep=graphic-designer -i` returns nothing, and no commit in the history carries a trailer naming it - including `1aaf579`, which added the six **General CSS Overview** sheets. So the rule is stated in three places and satisfied in none
  - **Issue**: it is not clear which of two things it asks for, which is probably why. A commit trailer naming a co-author is one reading; a GitHub repository collaborator, added once in the repository's settings rather than per commit, is the other. "Add as a collaborator" is the vocabulary of the second and "on a commit" is the vocabulary of the first, and `CONTRIBUTING.md` currently reads as both at once
  - **Goal**: decide which it is and make it true. If it is a trailer, it has to be something the committing step can add, since a run records a commit mode and does not run `git` - so either the mode file carries it or the automation learns the rule, and `CONTRIBUTING.md` should name the exact trailer. If it is a repository collaborator, check whether the account is already one and reword the constant and `CONTRIBUTING.md` to stop implying a per-commit act. Either way, drop the line from the remaining cheatsheet items in **New Cheatsheets** if it is not something an item can carry out
  - Queued before the next cheatsheet item rather than after, which is what the roadmap section asks for: more than fifty items still carry the line, and each records an intention no commit fulfils
  - From: version.control = null
- [x] **Marked Tag Boundary**: Write `tools/cheatsheet-site.mjs`, a dependency free Node script that crawls a site tree, collects marked content and writes cheatsheet pages
  - Unblocked as of 2026.11.01: what held this section back was an undocumented API surface, and both halves of it are published and have a worked example per output format now
  - It crawls and emits rather than composing, so it is clear of the listing decision above - rendering a generated page through the API is `### Building on the API`'s item rather than this one's
  - From: Dedicated cheatsheet website `->` The Scripted Tool
- [x] Resolve the output folder before writing anything: use `cheatsheets/`, and when that exists fall back to `cheatsheets/cheatsheets/`, then `cheatsheets/cheatsheets_0/` and upward until a free name is found
  - The same half of the tool as the item above it, and the half that touches disk, so the two belong in one run
  - From: Dedicated cheatsheet website `->` The Scripted Tool
- [x] Marked Tag Boundary 1
  - **Issue**: the collector finds a start tag's edges with bare `indexOf` on `<` and `>`, so a `>` inside an attribute **value** is read as the end of the tag. Two inputs, both silent, both measured 2026.11.02. `<div title="a>b" data-cheatsheet><pre>REAL</pre></div>` collects **nothing**: `tagStartBefore` sees a `>` between the `<` and the marker, concludes the attribute is not in that tag and drops the candidate, so a marked page contributes no block, is written nowhere and raises no finding. `<div data-cheatsheet="a>b"><pre>REAL</pre></div>` collects the wrong thing: `tagEnd` lands on the `>` inside the value, so the block's `value` comes back as `"a` and its content as `b"><pre>REAL</pre>` - stray markup carried onto the generated page. A `>` in an attribute value is legal HTML and needs no escaping, so neither page is malformed
  - **Goal**: find the end of a start tag by scanning it rather than by searching for a character - walk from the `<` tracking whether the cursor is inside a single or double quoted value, and treat only an unquoted `>` as the end. Then `tagStartBefore`, `tagEnd` and `attributeValue` all read the same boundary. Reach `attributeValue` from the scanned tag rather than from a slice, so the three cannot disagree. The limits list in the file's header states what scanning cannot do, and should name this once it is fixed or state it if it is not
  - Not fixed in review because it is a tokenizer rather than a patch: the three functions share the assumption and the existing boundary cases around void elements, XHTML style closes and prefix names all read the same slices, so changing it under them needs its own cases rather than a smallest fix
  - From: Dedicated cheatsheet website `->` The Scripted Tool
- [x] **Slot Kind Resolution**: A section's `slot` kind is validated and never resolved, so a document that names one is drawn as though it had not
  - **Issue**: `SheetSection.slot` is documented as the field that points outward - "a section asks for somewhere that holds entries, or somewhere that holds a listing, and the layout decides which of its slots that is" - and `slotsHolding` is the query that would answer it. Nothing on the composition path calls it. `rowsFor` concatenates every section's rows into one stream regardless of `slot`, and `composeSheet` places that stream in the code panel, so `{ title, sections: [{ slot: "brand", entries: [...] }] }` validates, composes and draws its entries in the code panel with no refusal and no note. The only caller of `slotsHolding` is `themePairings`, which uses it to measure contrast rather than to place anything
  - **Goal**: decide which of the two it is and make the document say it. Either resolve the kind - `slotsHolding(layout, section.slot ?? default)`, with a named refusal when the layout holds no slot of that kind - or state in the typedef and in `rowsFor` that a single-panel layout ignores `slot` and that it is recorded for a layout that has somewhere else to put a section. The second is honest and cheap; the first is what the field's own documentation currently promises
  - Pre-existing rather than introduced on 2026.11.02, but this run widened the prose describing it, added `listing` to `SLOT_KINDS` and made `holds` name several kinds, so the gap between what the model says and what the composition does is wider than it was
  - From: Code Review Override - the scanner's tag boundaries, and an unresolved slot kind
- [x] Slot Kind Resolution 1
  - **Issue**: the resolution is a gate and never a placement, so the failure the item was closed on survives wherever a layout keeps a separate slot per kind. `rowsFor` in `api/cheatsheet/layout.mjs:907` calls `slotForSection` for its refusal and throws the answer away, and `composeSheet` draws the one row stream at `divisions.panel` and `bands.code` from the design language rather than at the slot that was resolved. Measured 2026.11.03 against `SHEET_LAYOUT` with `code-panel` narrowed to `holds: "entries"` and a second slot `listing-panel` added holding `"listing"`: a document whose first section carries `entries` and whose second carries `lines` resolves to `code-panel` and `listing-panel`, is refused nowhere, and draws **both** streams in the code panel - the listing row lands at x 624, which is `divisions.panel.x` plus the panel inset, while `listing-panel` is never filled. The document says one thing and the drawing does another, which is the sentence the item was filed on
  - **Goal**: decide whether the resolved slot places anything, and make one of the two true. Either place by it - a row stream per resolved slot, which is a composition change rather than a patch because `composeSheet` measures one block against one panel's freedom - or state the limit where a caller reads it and refuse what cannot be honoured, by narrowing `slotForSection` to the slot the panel actually draws so a layout separating the kinds is refused rather than silently flattened. Whichever way it goes, the first line of `slotForSection`'s own docblock reads "The slot a section is placed in", which nothing places by; it is left alone here because correcting it either way pre-judges this decision
  - From: Code Review Override - the resolved slot is discarded, and `holds` is optional in one file and required in another
- [x] A layout with no `holds` validates and then refuses every formal document, so the schema and the composition disagree about whether the field is optional
  - **Issue**: `holds` is `{ type: "any", optional: true, check: holdsKinds }` in `LAYOUT_SCHEMA` at `api/cheatsheet/layout.mjs:454`, and `readLayout` accepts a layout that omits it on every slot. Since 2026.11.03 `composeSheet` of a **formal** document against that same layout throws `document.sections[0].slot asks for "entries", and the "sheet" layout holds nothing: none of its slots names a kind`. Measured 2026.11.03: `SHEET_LAYOUT` cloned with `holds` deleted from every slot passes `readLayout`, draws a compact document, and refuses a formal one - two document shapes the repository calls permanent, one layout, two answers. It is reachable from the documented CLI, `cheatsheet.mjs --layout <path>`, which takes a path to a JSON layout, and the layout model's own header calls replacing it the contract that flag was holding open. `tools/test-sheet-models.mjs:1002` names the state it refuses in its own comment - "Every layout written before `holds` existed is one of those" - and asserts the refusal five lines below it, so the break is deliberate and the inconsistency with the schema is what was not noticed
  - **Goal**: put the requirement in one place. Either make `holds` required by `LAYOUT_SCHEMA` for at least the kinds a section may ask for, so `readLayout` refuses the layout by its own path and a caller is told which file is wrong, or have `slotForSection` read a layout that names no kind at all as one that predates the field and skip resolution, which is the behaviour every such layout had until 2026.11.03. The present state is the one combination that helps nobody: the schema says optional, the composition says required, and the message blames `document.sections[0]` for a defect in the layout
  - From: Code Review Override - the resolved slot is discarded, and `holds` is optional in one file and required in another
- [x] Record the resolved output folder in a generated manifest, so the menu builder and a second run read the same location rather than resolving it again
  - Write it from the answer rather than during the resolution. `resolveOutput` in `tools/cheatsheet-site.mjs` deliberately creates nothing, which is what makes its second candidate reachable at all - a resolution that wrote as it tested would find the first name taken by the time it considered the second
  - From: Dedicated cheatsheet website `->` The Scripted Tool
- [x] Add a `--dry-run` mode reporting the pages it would write and the folder it resolved, without touching disk
  - Nearly free for the same reason the item above is careful: resolving already touches nothing, so what is left is not calling `writePages`. The case to write is that the site's tree is unchanged afterwards, which `resolving creates nothing, which is what makes the ladder reachable` already asserts for the folder and is the pattern to copy
  - From: Dedicated cheatsheet website `->` The Scripted Tool
- [x] Make a second run over an unchanged site produce byte identical output, so the generated pages can be committed and diffed
  - The crawl is already sorted by path, which is a precondition rather than part of this: `readdir` answers in filesystem order, and a walk that reordered itself between two machines would make a committed page undiffable
  - Third of the three because it is the comparison that reads what the other two write
  - From: Dedicated cheatsheet website `->` The Scripted Tool
- [x] Collect every element carrying `data-cheatsheet` and take its content as that page's cheatsheet reference material
  - Check before working it. Measured 2026.11.02: `collectMarked` in `tools/cheatsheet-site.mjs` collects every element carrying the attribute and hands back the inner markup of each, and `collectSite` attaches that to the page it came from - which is this item in its own words. If that still holds, close it by verification rather than by writing
  - From: Dedicated cheatsheet website `->` The Parent Tag Method
- [x] Read the attribute value: `title` takes the heading from the page's `<title>` element, `page` takes it from the page's file name
  - The collector already carries the value through without judging it, and `renderPage` takes the `<title>` with the file name as its fallback. So this item is the judging: which value means which source, and what an unrecognised value does
  - From: Dedicated cheatsheet website `->` The Parent Tag Method
- [x] Convert a camel case file name to prose for the heading, so `somePageName.html` becomes `Some Page Name`, splitting on case changes and digit boundaries
  - Smallest of the four and first because the grouping needs it. `data-cheatsheet="page"` takes the file name verbatim today, so `someLongName.html` is headed `someLongName`, and a folder grouped under its own name wants the same conversion - writing it once, before there are two callers, is what keeps it one function
  - From: Dedicated cheatsheet website `->` The Parent Tag Method
- [x] Group the pages of a folder into one cheatsheet page named for that folder, so `sectionName/1.html` and `sectionName/2.html` produce `sectionName.html` in the resolved output folder
  - The one with reach: it changes which files are written and what `pageFilename` answers, so `nameCollisions`, the manifest's `pages` array and the byte identical rerun all read it. Decide the manifest shape deliberately - a folder's pages collapsing into one page is an entry with several sources - and raise `MANIFEST_VERSION` only if a field changes meaning rather than gains a sibling
  - From: Dedicated cheatsheet website `->` The Parent Tag Method
- [x] Preserve the source order of the pages within a folder, so a generated cheatsheet reads in the order the site does
  - A property of the grouping rather than a second job. `crawlSite` is already sorted by path, which is the precondition; what is left is a case holding the grouped page to it, since a `Map` iteration or a second sort is how the order would be lost without failing anything else
  - From: Dedicated cheatsheet website `->` The Parent Tag Method
- [x] Skip a page carrying no marked element rather than emitting an empty section for it
  - Check before working it. Measured 2026.11.05: `carryingPages` in `tools/cheatsheet-site.mjs` is the one predicate deciding this, and it already decides it in all three places - which pages are written, whether the output folder is created at all, and which pages can collide over a name. If that still holds after the grouping above, close it by verification rather than by writing
  - From: Dedicated cheatsheet website `->` The Parent Tag Method
- [x] Parse `<!-- {% cheatsheet: [<property>: <value>] %} -->` and apply it to the content that follows it
  - First because nothing else in the method exists without it, and the scan is where the cost is. `opaqueRanges` already finds every comment in a document and `collectMarked` already drops markers inside one, so the range this has to read is a range the collector is currently throwing away - which makes the first decision whether a cheatsheet comment stops being opaque or stays opaque and is read separately. "The content that follows it" wants defining against the same depth walk `closingTagOf` uses: a comment has no closing tag, so what it applies to is the next element rather than something it encloses
  - From: Dedicated cheatsheet website `->` The Comment Syntax Method
- [x] Define the property vocabulary the comment accepts and map each property onto the scripted tool's options
  - The parse above answers nothing without this, which is why the two are queued together: a syntax that reads properties into nothing is a syntax with no effect. The options to map onto are the ones that exist - the heading source `HEADING_SOURCES` already names, and the folder grouping and output name `pageFilename` answers - and the vocabulary is better short and extended later than wide and half honoured. Record it where `HEADING_SOURCES` is recorded, as data rather than as a chain of comparisons, because the unknown property finding below reads the same list
  - From: Dedicated cheatsheet website `->` The Comment Syntax Method
- [x] Accept more than one property per comment, as an array of property and value pairs
  - A property of the parse rather than a second parse, and the reason the syntax carries brackets at all. Worth a case per separator a person actually writes - a trailing comma, a value holding a colon, a quoted value with a space in it - since this is hand written markup and the attribute reader already learned that lesson
  - From: Dedicated cheatsheet website `->` The Comment Syntax Method
- [x] Report an unknown property with the file and line it appeared on rather than ignoring it
  - The same judgement `headingFor` makes about an unrecognised attribute value, and for the same reason: a site owner who wrote something meant it, and silence is how they come to believe the tool read their page. The line number is the new part - every finding so far names a page and none names a position, so the scan has to carry an offset far enough to be turned into one
  - From: Dedicated cheatsheet website `->` The Comment Syntax Method
- [x] Let a comment override the parent tag method's defaults on the same page, so the two methods can be mixed
  - Last because it is the only one that cannot be decided from this method alone. The parent tag's defaults are now whole - the two heading values, the folder grouping, the prose naming - so what is left is stating which wins where both speak, and stating it in one place rather than wherever the two readings meet. A page naming two heading sources is already reported rather than silently resolved; this is the same question asked across methods instead of within one
  - From: Dedicated cheatsheet website `->` The Comment Syntax Method
- [x] Settle the documentation plan: which page each README section becomes, where it sits, and where the menu goes
  - From: Create and Deploy GitHub Pages Override
- [x] Write the site's stylesheet and its fixed side menu from `DESIGN_LANGUAGE.md`
  - From: Create and Deploy GitHub Pages Override
- [x] Write one page per README section into `docs/`, moving the full text across rather than summarizing it into existence
  - From: Create and Deploy GitHub Pages Override
- [x] Write `QUICKSTART.md` and `CHEATSHEET.md`, and give each a page on the site
  - From: Create and Deploy GitHub Pages Override
- [x] Trim `README.md` to a front door, each section keeping a stand-in whose heading links to its page
  - From: Create and Deploy GitHub Pages Override
- [x] Hold the menu, the pages and the README's links together with a test
  - From: Create and Deploy GitHub Pages Override
- [x] Document both methods side by side, with the trade-off between them stated plainly
  - Earliest remaining item and the one that closes **The Comment Syntax Method**. `README.md` describes both as of 2026.11.07, so what is left is the argument rather than the behaviour: an attribute is one value and nothing to learn, a comment is several values and a syntax to get right, and which one a page wants depends on how much it has to say. Side by side means a reader deciding between them can see both in one place, which the two paragraphs it has now do not quite do
  - The target moved on 2026.11.08: the detail about both methods is now on `docs/generating-from-a-site.html`, and `README.md` keeps a stand-in whose heading links to it. The argument belongs on that page, beside the two descriptions it already carries
  - From: Dedicated cheatsheet website `->` The Comment Syntax Method
- [x] Generate the master page from the same collected data as the individual pages, so the two cannot drift apart
  - Pulled ahead of the two fill items it is written after, because the artifact has to exist before anything can link to it. Built from the same cheatsheets `plannedPages` already carries and through `renderCheatsheet`'s own composition rather than a second renderer, which is the whole of what "cannot drift apart" asks for. Decide where it is written and what it is called deliberately: it goes in the resolved folder like every other generated page, so it is one more name that can collide
  - From: Dedicated cheatsheet website `->` The Menu Element
- [x] Fill `<div data-cheatsheet-menu="page"></div>` with a link to one master page concatenating every cheatsheet's data
  - The simpler of the two modes, and it depends on the item above. The collector already passes this attribute over by name, so the marking exists and only the filling is missing. The new question is the link: it is relative to the page being written into rather than to the folder this tool resolved, and everything written so far went into that folder - so a site whose marked page sits two folders down is the case to answer rather than discover
  - From: Dedicated cheatsheet website `->` The Menu Element
- [x] Fill `<div data-cheatsheet-menu="dropdown"></div>` with one entry per page in the resolved cheatsheets folder
  - The second mode, and the first part of this tool that reads the generated folder as data rather than writing it. Read `cheatsheet-site.json` rather than the disk: a mode listing what was generated should list what the manifest says was generated, and `readManifest` already finds the folder wherever on the ladder it sits
  - From: Dedicated cheatsheet website `->` The Menu Element
- [x] Derive each dropdown entry's link from the page path and its text from the prose form of the page name
  - Refines the item above rather than standing beside it, which is why the two are queued together. `prose` already answers the text half, so a `base64Utils.html` entry reads `Base 64 Utils` - the same conversion the headings use, and one function rather than a second that could disagree with it. What is left is the link, which is the same relative question the page mode asks
  - From: Dedicated cheatsheet website `->` The Menu Element
- [x] Verify the documentation site deployed
  - The documentation site at `docs/` was written and pushed on 2026.11.08; the Pages workflow builds it on the server for minutes after the push, so this run could not know whether it arrived. `.claude/agent-note.md` carries the branch, the workflow and the URL to ask about
  - Answered 2026.11.09: the `Deploy GitHub Pages` run for commit `f600d45` concluded `success`, and the three paths worth telling apart from a stale site all answered 200 - `docs/index.html`, `docs/generating-from-a-site.html` and `docs/docs.css`. The second of those is the point: a failed build leaves the previous site up, so a 200 at the root proves nothing while a 200 at a page only this deploy added proves the deploy
  - From: Create and Deploy GitHub Pages Override
- [x] Leave the menu element's content untouched when it is not empty, so a hand written menu is never overwritten
  - The last item of **The Menu Element**, and the one the two fills made urgent rather than optional: as of 2026.11.09 the content between the tags is written over, so a hand written menu left there as a fallback goes. `menuElements` already records the span it would fill, so this is a refusal and a ninth finding beside the eight the element has, not a new reading of the markup
  - Narrowed by the code review of 2026.11.09 to plain content: content holding a marking of its own already refuses, because filling over collected material deleted it from the site's own page and filling two nested menus cut the page's markup apart. What is left is the harder half - telling a hand written menu from the one this tool wrote on the last run, since the element is not empty either way
  - From: Dedicated cheatsheet website `->` The Menu Element
- [x] Render each generated page through the cheatsheet API rather than by string concatenation, so the site and the media files share one composition
  - The mechanism is now concrete: one document composes to `toSVG()`, and the page and the media file are two renders of it rather than two code paths
  - Queued now rather than later because it is the last thing that changes the **shape** of a generated page, and the fixture site's committed expected output is what it would invalidate. `sheetLines` and `cheatsheetDocument` are where the concatenation lives as of 2026.11.09, and the master page composes through the same two - so one replacement covers every page this tool writes
  - From: Dedicated cheatsheet website `->` Building on the API
- [x] Expose a browser entry point that builds a cheatsheet section from elements found with ordinary DOM methods, for a site that will not run a build step
  - The package's root entry imports nothing from Node, measured on the five files the page loads, so this is satisfied by the dependency rather than needing a second build of the API. It was speculative before the port settled it
  - Sits beside the item above because both answer "what composes a page", and the browser route is the one the scan cannot serve: a marker written by a script at run time is invisible to a file read, which the tool's own header states as its first limit
  - From: Dedicated cheatsheet website `->` Building on the API
- [x] Build the fixture site under `fixtures/site/`, half tutorial and half tool documentation, using placeholder content only
  - Worth more now than when it was written: there are three markings to exercise rather than two, and the menu is the one that writes into the site's own pages, which no test outside a temporary folder has yet watched happen
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Give it the page shapes the scripted tool must handle: code examples, prose sections, tables and a chart
  - Refines the item above rather than standing beside it. The shapes are what make the fixture a test rather than a sample: a table and a chart are the markup the collector carries through untouched, and a chart is the one that brings a script tag with it - which the scan treats as an opaque range, so a `</div>` inside it is not a close
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Write the plan at `.claude/prompts/links.prompt.md` that links the footer's mark and social icons, replaces the GitHub mark and the Twitter bird with the Mastodon and X marks, and adds `ExercisesCheatsheetsAPI.html` to the local practicing.xyz site
  - **Issue**: The footer every cheatsheet carries - the mark square, then "Follow Me = ( GitHub, Instagram, Twitter ) => @isocialpractice" - links nowhere, and it still draws the old Twitter bird. Read on 2026.11.10: `assets/footer.png` (799x81) shows the bird, and so does `javaScriptArrays/SlicingArrays.jpg`, one of the eleven reference JPEGs that draw the footer into their own pixels. A composed sheet places that asset as one `<image data-name="footer-lockup">` and holds no `<a>` anywhere, so a composed SVG has nowhere for a link to go yet
  - **Goal**: `.claude/prompts/links.prompt.md` exists, divided into phases so that `/handle-big-tasks @.claude/prompts/links.prompt.md` runs from this workspace without another question, and it covers three things:
    - **The links**: the mark square goes to `https://practicing.xyz`, and the three icons after "Follow Me = (" go to `https://mastodon.social/@isocialPractice`, `https://www.instagram.com/isocialpractice/` and `https://x.com/isocialpractice`. The footer stops naming GitHub: the first icon becomes Mastodon's logo, amended 2026.11.10 before the plan was written. The plan covers both footer routes in `api/cheatsheet/compose.mjs` - the placed strip, where a link is an area over pixels, and the drawn follow line, where it is the text itself - and says which outputs carry a link and how. SVG and the HTML fragment can hold one; a PNG, JPEG or WebP cannot, so a page showing one of those needs the link over or beside it
    - **The Mastodon and X marks**: `assets/footer.png` and every committed sheet image that draws the GitHub mark and the bird carry Mastodon's logo and the current X mark instead. The plan inventories those images rather than assuming the two above are all of them, and says whether a reference JPEG is repainted or kept as the artwork it records
    - **The site page**: `D:\Users\johnh\Creative Cloud Files\Web - Practicing` gains `ExercisesCheatsheetsAPI.html`, served as `https://practicing.xyz/ExercisesCheatsheetsAPI.html` beside the existing `Exercises*.html` pages and drawn from this repository's documentation site at `https://isocialpractice.github.io/cheatsheets/docs/`. The plan says how the page is created and exactly what it holds, because that page is what the next item's plan has to reproduce
  - The plan file is the deliverable. This run writes it and does not carry it out, and the file stays after the item is archived - it is not a `Resolve to` plan, so the rule that deletes one on completion does not apply to it
  - From: User Override - the footer links and the X mark
- [x] Write the plan at `.claude/prompts/update-extract-html.prompt.md` that teaches `extractHTML` to recognize a GitHub Pages documentation site and build a page from one with a single `newWebPage` call
  - **Goal**: `.claude/prompts/update-extract-html.prompt.md` exists and is ready to be moved to `C:\Users\johnh\Batch Files` and run there as `/handle-big-tasks @.claude/prompts/update-extract-html.prompt.md` without another question. The change it plans:
    - `C:\Users\johnh\Batch Files\extractHTML` checks a source against the common GitHub Pages documentation site layouts, the way it is already configured for w3schools.com, and a verified match produces a new page from one call of `C:\Users\johnh\Batch Files\newWebPage`. `newWebPage` changes only where that one call needs it to
    - The plan names the layouts it covers and how a match is verified rather than guessed. A Jekyll theme such as Just the Docs, MkDocs Material, Docusaurus, VitePress, Docsify, and this repository's own hand written `docs/` are the usual candidates
    - The acceptance case is this repository's documentation site: one call reproduces the `ExercisesCheatsheetsAPI.html` that the item above specifies
  - Taken after the item above, because its acceptance case is the page that plan specifies
  - The plan is read in the other workspace, so it stands on its own: no links relative to this repository, every path absolute or relative to `C:\Users\johnh\Batch Files`, commands in `cmd` syntax, and its phases stated at the top the way `handle-big-tasks` expects. This run reads both tools to write it and edits neither
  - Like the item above, the plan file is the deliverable and stays after the item is archived
  - From: User Override - the footer links and the X mark
- [x] A generated page scrolls sideways on a phone when a carried listing holds one long line
  - **Issue**: At a 390px viewport `tutorial.html` and `all-cheatsheets.html` report a `documentElement.scrollWidth` of 494 against a `clientWidth` of 390, so the whole page scrolls horizontally. The element reaching 494px is a carried `<code>` from `tutorial/getting-started.html` at `white-space: pre` and `overflow-x: visible`, because a generated page carries no stylesheet - no `<link>` and no `<style>`. `index.html` and `docs.html` hold at 390/390 only because their longest carried line is shorter, so any site with one long line anywhere gets a page that scrolls sideways. The composed sheet is **not** what does it: on the same pages at the same width every sheet is drawn 374x374, square to within a pixel, which is the half the 2026.11.10 items changed and the half that works. `git show HEAD:tools/cheatsheet-site.mjs` over the same fixture writes the same empty `<head>` and measures the same 494px, so this is inherited rather than a regression - which is why it is here rather than under Resolve Issues
  - **Goal**: Resolve to [generated-page-wide-listing.prompt.md](.claude/prompts/generated-page-wide-listing.prompt.md)
  - From: UI/UX Override - a generated page scrolls sideways
- [x] Bare `node --test` runs 38 third-party test files out of the social tool's Chrome profile
  - **Issue**: `node --test` from the repository root is the whole suite, per `docs/tests.html` and the header of `tools/test-suite-invocation.mjs`. It now walks into `mcp-todo/state/chrome/Default/Extensions/<extension id>/` and runs 38 `*.test.js` files belonging to a browser extension in that profile. They are written for another runner, so every one of them fails, and the two cases that guard this - *and runs nothing that is not a test* and *and nothing it runs is a working artifact rather than the repository's own* - fail with them. Measured 2026.11.11: `node --test tools/test-*.mjs` reports 1041 cases, 1038 passing, 1 skipped, and those two as the only failures; bare `node --test` adds 38 failing files on top. Nothing in the repository's own code regressed - the profile was created 2026-11-10 21:14 by the `cross-os-social login` the **Social Media Posting** constant asks a person to run once per site. The remedy those two cases name in their own failure message, *rename each to `<name>.cases.mjs`*, cannot be applied here: the files are inside a third-party extension's bundle, in a folder the constants say the tool owns and a run keeps out of
  - **Goal**: Decide what the invocation is now that a gitignored working folder can hold test-named files neither the repository nor a run may rename. The header of `tools/test-suite-invocation.mjs` has already ruled out the obvious lever - there is no file-level exclusion flag on `node --test`, and `--test-skip-pattern` filters by test name while still loading the file - and names the only mechanism that works: a leading dot, which Node's default patterns do not match into. So the lever is the workspace's name or its location, both of which are the operator's: `.mcp-todo/` instead of `mcp-todo/`, or the workspace moved out of the repository tree through `root` in `mcp-todo/config.json`. Either is an edit to `.claude/constants.md`, which no run makes. Nothing is decided here, and the suite is read with `node --test tools/test-*.mjs` until it is
  - **Resolved elsewhere, verified here 2026.11.12**: the tool moved its browser profile to a per-user folder outside any workspace, so `find mcp-todo -name "*.test.js"` is `0` and `cross-os-social doctor` resolves `C:\Users\<user>\AppData\Local\cross-os-social\profiles\<workspace>`. Bare `node --test` from the root reports 1053 cases, 1052 passing, 1 skipped, 0 failing - identical to `node --test tools/test-*.mjs` - and both guard cases in `tools/test-suite-invocation.mjs` pass. The invocation is unchanged and stays `node --test`; what happened, and why the lever was never this repository's, is recorded in that file's header and in `docs/tests.html`
  - From: Run Override 2026.11.11 - found while testing and posting
- [x] A site that posted leaves no receipt, so nothing records what went out
  - **Issue**: `cross-os-social publish` posted this run's draft to X - `https://x.com/isocialpractice/status/2120533093194875094`, reported `ok` in the command's own JSON - and nothing in the workspace records it. `mcp-todo/state/drafts/20261111-1501-cheatsheet-post-shift-and-unshift.md` still reads `## Receipts` / `None yet.`, `cross-os-social drafts --json` reports `receipts: []`, and `published` in `mcp-todo/state/ledger.json` is `[]`. Only `lastPostAt.x` moved, which is a rate limit and not a record of what went out. The **Social Media Posting** constant rests two separate decisions on that record - the backlog's *oldest never posted*, and *a retry revisits only the sites that failed, so a post that reached two sites is finished on the third and never posted twice* - and with the record empty both read a draft that posted to one site as a draft that posted to none. Which way that cuts the next run is not knowable from here and both ways are wrong: either the sheet is posted to X a second time, or Instagram and Mastodon are never retried because the backlog has moved on to the next sheet and the draft that holds them is no longer *the one this run drafted*. It was not retried here to find out, because the way to find out is a duplicate public post
  - **Goal**: Establish what the next run will do with this draft before it runs, and make the receipt match what went out. The draft and the ledger are the tool's own memory and a run keeps out of them, so this is the operator's: either record X's receipt by hand before the next scheduled run, or retire the draft and let the backlog redraft the sheet. The lasting half is the toolbox at `D:\Users\johnh\Documents\GitHub\mcp-tasks` - a per-site receipt written at the moment a site reports `ok`, rather than when a whole draft succeeds - and the constants are explicit that it is never built from here
  - **Resolved elsewhere, verified here 2026.11.12**: this run's publish wrote one receipt per site into `mcp-todo/state/drafts/`, each naming its route and its URL, with `status: published` and the ledger's `published` list advanced. The 11-11 draft was settled by hand before this run and reads `published` with an `x [manual]` receipt, so neither of the two ways an empty record could have cut the backlog happened
  - From: Run Override 2026.11.11 - found while testing and posting
- [x] Instagram and Mastodon both failed for reasons that are not a signed-out profile
  - **Issue**: The same publish reached all three sites and two refused the post for their own reasons, neither of which is the signed-out case the **Social Media Posting** constant describes as the expected end of a day. Instagram: `locator.click: Timeout 30000ms exceeded` waiting on `a[href="#"][role="link"]:has(svg[aria-label="New post"])` - the element resolved and was visible, and a sibling `<div>` intercepted the pointer for 30 seconds, so the profile is signed in and an overlay is in front of the button. Mastodon: `Media upload was refused: Validation failed: File has contents that are not what they are reported to be`, from the API route `doctor` reports as `API route ready as @isocialPractice`. The file is not at fault - `javaScriptArrays/shiftAndUnshift.jpg` opens `ff d8 ff e0` with a JFIF header and closes `ff d9`, 1,512,230 bytes, and every one of the eleven original sheets has the same header - so what is reported wrongly is reported by the uploader. Screenshots of both are in `mcp-todo/state/screenshots/`. One more observation worth keeping: the first `publish` of this draft reported *the browser route did not complete, so assist mode took over* for all three sites and posted nothing, and an immediately following identical call drove the browser and got X through
  - **Goal**: Report all three to the toolbox - the Instagram adapter needs the overlay dismissed or a selector that is not behind one, the Mastodon adapter's multipart upload needs the content type it is actually sending, and the browser route needs to say why it did not complete rather than falling through to a mode that cannot run unattended. Nothing is fixed from this repository: the constants forbid building the toolbox here, and a found issue quoting what it printed is the whole of what this repository can contribute
  - **Resolved elsewhere, verified here 2026.11.12**: all three sites published. Instagram through `cdp`, after the everyday route reported `No current window`, with no `Timeout 30000ms exceeded` on the create button; Mastodon through `api`, with no `contents that are not what they are reported to be` on the media upload
  - From: Run Override 2026.11.11 - found while testing and posting
- [x] **Content Wide Table**: A table made wide by its own content still scrolls the generated page sideways
  - **Issue**: `BLOCK_STYLE` writes `[data-cheatsheet-block] table { max-width: 100% }` as, in its own comment, "the same defect from the two other elements that carry an intrinsic width". It is that for `img` and half that for `table`. Measured 2026.11.11 at 390x844 over a generated page carrying wide material, before the block and after it: a carried `<img>` of intrinsic 1200x300 goes from 1200 wide to 374 with its ratio kept, and a `<table style="width: 800px">` goes from 800 to 374, so both are contained. A seven column table made wide by its own content stays at 413.6 in a 374 column either way, and the page measures 422 against a `clientWidth` of 390 - it scrolls sideways exactly as it did before the style block. The rule computes, `getComputedStyle(table).maxWidth` reading `100%`, and does nothing, because a table's used width is never lower than its min-content width and `max-width` does not lower that. The tracked fixture could not have caught it: it carries no `<img>` at all and both its tables fit 390px, which is why the two rules went in on reasoning. The listing half of the change is sound and is not in question here - all six observations the request named pass, the two pages that measured 494 now measure 390, and no carried line moved
  - **Goal**: Resolve to [generated-page-wide-table.prompt.md](.claude/prompts/generated-page-wide-table.prompt.md). Four candidates were measured at the same viewport: the rule as written leaves the table at 413.6 and the page at 422; `display: block; overflow-x: auto` gives 374 and 390 with the table scrolling itself; `table-layout: fixed; width: 100%` also gives 374 and 390 but reflows every column; `max-width: 100%; overflow-x: auto` changes nothing, because a `display: table` box ignores overflow. The prompt takes the second, for the reason the listing rule was taken over `white-space: pre-wrap` - the element scrolls itself and no cell is re-laid out - and names what `display: block` costs a table box and the two fixture tables to re-measure because of it. The measurement is already runnable as `test-results/ui-ux-tester.agent/ui-ux-tester.2026.11.11-wide-material.cases.mjs`, three cases written against the harness in `tools/test-site-pages-browser.mjs`, two green and the third red with *the content-wide table reaches 422px in a 390px page*; lift all three into that file, writing the wide page into the copied fixture the way it already writes `browser-entry.html` rather than into `fixtures/site/`, which five queued items above are editing
  - From: UI/UX Override - the table rule and a carried URL
- [x] A relative URL in carried material resolves against the generated page instead of the page it was written on
  - **Issue**: Older than the style block and found while building the image case above. A site page at `guide/using-it.html` carrying `<img src="badge.svg">` and `<a href="reading-it.html">` is collected into `cheatsheets/guide.html`, and both attributes are carried across byte for byte. Measured 2026.11.11 against a server that logs what was asked for: `src="badge.svg"` resolves to `/cheatsheets/badge.svg` and 404s, the sibling link resolves to `/cheatsheets/reading-it.html` and 404s, and only a root relative `/badge.svg` survives. So a site whose marked material carries an image, or links to its own neighbours, gets a generated page with a broken image and dead links - and `img` at `max-width: 100%`, added 2026.11.11, is a rule for images that on such a site never load. The tool already knows the hazard by name: `menuMessage`'s `nested` case refuses to fill a menu inside marked material because "A menu written there is collected onto the generated cheatsheet by the next run, where its links are relative to the wrong page". The same URLs inside the material itself are carried without a word, in output or in `docs/generating-from-a-site.html`
  - **Goal**: Decide which of three this is, since the measurement does not settle it. Rewrite each relative `src`, `href`, `srcset` and `poster` in carried material against the output folder, using `linkFrom`, which already walks two site relative paths and is what the menu links use - complete, and the only one that makes such a site work. Or refuse the marking the way a nested menu is refused, naming the attribute and the page, which costs a site owner the material but never writes a broken page. Or say nothing in code and say it in `docs/generating-from-a-site.html`, that carried material wants root relative URLs - cheapest, and it leaves the tool writing pages it knows are broken. Whichever: a case in `tools/test-cheatsheet-site.mjs` asserting what a carried relative URL becomes, and a browser case in `tools/test-site-pages-browser.mjs` asserting no response on a generated page is 404, which would have caught this on its own
  - From: UI/UX Override - the table rule and a carried URL
- [x] Content Wide Table 1 - a carried table that declares a width of its own draws its rows at content width inside it
  - **Issue**: `display: block` takes the `<table>` out of the table formatting context, so its caption, header and rows are wrapped in an **anonymous table box** that has no width of its own and shrinks to fit. A width the site owner declared on the `<table>` now sizes the block that scrolls, and the columns are laid out as though they had been given nothing. Measured 2026.11.12 on a generated page, read twice - as written, and with the generated `<style>` disabled, which is what these pages were before `1.0.0-alpha.1.9.0`. At 1280x900 a carried `<table style="width: 100%">` is a 1264px box both ways, and its rows span **152.9** as written against 1258 without the block; at 390x844, 152.9 against 368. A `<table style="width: 50%">` spans 64.7 against 628 at 1280 and 64.7 against 183 at 390. The `<caption>` shrinks with the rows, so a caption that sat on one line wraps into a column of one and two word lines. A table that declares nothing is untouched - the two fixture tables measure 439.1 and 512.1 at 1280 and 374 at 390, identical with the rule and without it, and the body height of both pages is identical to the pixel. `width: 100%` is the commonest thing an author writes on a table, so this reaches ordinary sites, and it contradicts two things the block says about itself: that `width: fit-content` *keeps that cost to the tables that need containing*, and that `table-layout: fixed; width: 100%` was refused for reflowing every column. Nothing in the suite could have caught it: neither fixture table declares a width, and `#declared-wide` at `width: 800px` is asserted only at 390px, where being clamped to the column is the point of the assertion. The containment the item was opened for is sound and is not in question - at 390 the seven column table is 374 in a 374 column with 40px scrolling inside it, and at 1280 a table 2586px wide scrolls itself while the document stays at 1280
  - **Goal**: Resolve to [carried-table-declared-width.prompt.md](.claude/prompts/carried-table-declared-width.prompt.md)
  - From: UI/UX Override - the table rule and a carried URL
- [x] A carried table or listing that scrolls cannot be scrolled from a keyboard in WebKit
  - **Issue**: `BLOCK_STYLE` writes no `tabindex` on either box that scrolls, deliberately, and rests on *the browser's own behaviour*. That behaviour is now measured rather than assumed. On a generated page at 390x844 carrying a table 2586px wide in a 374px column, and the wide listing on `tutorial.html`: **Chromium 151** puts both boxes in the tab order after two presses, draws the default focus ring on them, and moves `scrollLeft` 40px per ArrowRight; **Firefox 153** the same, at 32px and 36px per press; **WebKit 605.1.15, reporting Safari 26.5**, reaches neither box in fourteen presses, so the 2212px hidden inside the table and the 156px hidden inside the listing are unreachable without a pointer. Two engines of three honour the decision and one does not, which makes carried material that overflows keyboard inaccessible on Safari - the listing since `1.0.0-alpha.1.8.1` and the table since `1.0.0-alpha.1.9.0`. Nothing else about the rule is in question: a table that fits is not focusable in any of the three, which is the per-layout behaviour the block's comment predicted
  - **Goal**: Decide between saying it and fixing it. Saying it is the smaller half and worth doing either way: `docs/generating-from-a-site.html` gives the no-`tabindex` reasoning without saying what it costs, and the three engine measurement belongs beside it. Fixing it is only cheap if **Content Wide Table 1** above takes its wrapper candidate - the two objections the comment raises, an attribute on a site owner's own element and a name invented for material the tool only read, both fall away on an element the tool wrote, with an `aria-label` taken from the table's own `<caption>`. Taking it any other way means writing into the owner's element, which the comment already rules out
  - From: UI/UX Override - a declared table width
- [x] `docs/docs.css` draws every documentation table at `display: block`, which is the pair the generated pages just dropped
  - **Issue**: `docs/docs.css` line 208 is `table { width: 100%; ...; display: block; overflow-x: auto }` - the same two properties on the same element that `1.0.0-alpha.1.10.0` moved off a carried `<table>` and onto a wrapper, still standing in this repository's own documentation stylesheet, where it has been since the site was split out of the README on 2026.11.08. The consequence is the one just argued at length in `BLOCK_STYLE`: the table is not a table box, its rows are laid out in an anonymous table box that shrinks to fit, and the declared `width: 100%` sizes the block that scrolls instead of the columns. Unlike the generated page case this one is not hypothetical - it is live on the published site. Measured 2026.11.13 in Chromium 151 and again in WebKit 26.5, over all nine tables, at 1280x900 in a 768px column: `cheatsheet.html` draws its palette table at **288.2**, its property table at 489.5, its export table at 647.4 and its model table at 740.1, so one page shows four tables at four widths where its stylesheet asked for one. At 390x844 the palette table is still 288.2 in a 358px column. The other five measure 767 because their content is wider than the column, which is shrink-to-fit and filling it arriving at the same number rather than the rule being honoured - restoring `display: table` on the same page draws all of them at 767. The caption and `<thead>` half of the cost is unclaimed today only because no documentation table uses either. Nothing in the suite could have caught it: `tools/test-docs-site.mjs` is dependency free and reads the pages as text, and a column width is a layout result
  - **Goal**: Resolve to [docs-table-display-block.prompt.md](.claude/prompts/docs-table-display-block.prompt.md)
  - From: UI/UX Override - a wrapped carried table
- [x] The suite drives Chromium only, so the engine the wrapper's `tabindex` was written for is the one nothing asserts
  - **Issue**: `tools/test-site-pages-browser.mjs` resolves `chromium` and nothing else, so the keyboard case added this run - *the box a carried table scrolls in is reached by a keyboard and scrolls with one* - passes on the one engine that never needed the fix. The reading that justified the whole change was WebKit's, and it stays outside the suite. Verified by hand 2026.11.13 against the same generated page: **WebKit 26.5** (`AppleWebKit/605.1.15`, reporting Safari 26.5) now takes the wrapper on the **first** Tab press and moves it 40px per ArrowRight, where on 2026.11.12 it reached neither box in fourteen; **Chromium 151** takes it on the second press at 40px; **Firefox 153** on the second press at 32px then 40px. A second thing only another engine says: the existing case *a carried table that declared a width wider than the page is clamped* is engine specific as written. At 390x844 Chromium and Firefox clamp `#declared-wide` from 800 to 374, and **WebKit leaves the table at 800 and scrolls the wrapper the remaining 426px instead**. That is not a regression - WebKit reads the same 800 with the style block removed entirely, so it is how that engine applies `max-width` to a table box - and the containment holds either way, since the page does not scroll sideways in any of the three. But a case asserting the clamp would fail under WebKit for a reason that is not a defect
  - **Goal**: Teach `loadChromium` in `tools/test-site-pages-browser.mjs` to resolve `firefox` and `webkit` beside `chromium`, run the two cases that measure containment and keyboard reach over whichever engines are installed, and skip per engine with a reason rather than failing when one is not. Assert what all three agree on: the wrapper is focusable, ArrowRight moves its `scrollLeft`, and the page never scrolls sideways at 390. Assert the clamp only where the engine clamps, and record WebKit's scroll as the other way the same promise is kept. Worth taking with the browser case the item above needs, since both want the same multi engine harness
  - From: UI/UX Override - a wrapped carried table
- [x] The clamp case is named for a reading its own body contradicts in WebKit
  - **Issue**: `tools/test-site-pages-browser.mjs` runs that case over three engines as of this run, and in one of them it asserts the opposite of what it is called. The `else` branch is WebKit's: the table is left at the 800px it declared and the wrapper scrolls the remaining 426, and the clamp to the box is asserted only in Chromium and Firefox. The case itself is sound - both branches pin a number rather than falling through, and the fifteen lines of comment above it record which engine takes which - so what is wrong is only the name. Verified 2026.11.14 over all three: every engine passes and each takes the branch that comment predicts. The cost is what the suite prints, which is the form a later run meets first: `a carried table that declared a width wider than the page is clamped > webkit` with a tick beside it, for the one engine where the table is not clamped
  - **Goal**: Rename it to the promise both branches keep rather than to one engine's way of keeping it - the table is contained and the page does not scroll sideways, however the engine arrives there - and leave the body alone. One line of the file, and the comment above it already says the rest
  - From: UI/UX Override - the documentation site's own tables
- [x] The docs tables browser header counts three cases over a file that holds four
  - **Issue**: `tools/test-docs-pages-browser.mjs` opens its multi engine paragraph at line 48 with *"Three engines, because one of the three cases here is only ever false in one of them"* and then names the keyboard case as that one. The file holds four `test(...)` cases, not three - the focus ring case at line 509 was added to it by commit `5e4fd1c` the same day the header was written - and the fourth is engine dependent too, for a second reason the paragraph does not give: it reaches each box with a real Tab press because `:focus-visible` is the one selector a programmatic `focus()` matches in no engine, and its own comment records reading the ring off all three. So the first thing a later reader meets understates the file by a case and gives one of the two readings the three launches are paid for
  - **Goal**: Rewrite that paragraph to the four cases the file holds and to both readings that need an engine other than Chromium - the tab order WebKit puts no scroll box in, and the `:focus-visible` match that only a real Tab press produces. Header prose only; no case body changes, and the figure is better read off the file than written down again
  - From: UI/UX Override - the documentation site's own tables
- [x] The 11.14 note stamp landed inside a fenced code block
  - **Issue**: `.claude/user-note.md` line 606 now reads `## Resolved 11.14.2026: Versioning and releases`, and that line is inside the fence opened at line 605 and closed at line 612 rather than being a section heading. The fence is the payload line 603 asks a run to write into the **Versioning and releases** section of `.claude/constants.md`, so a later run honouring line 603 writes a rule headed `## Resolved 11.14.2026: Versioning and releases` into that file and the rule the constants reader finds by the name **Versioning and releases** stops carrying it. Two things say the stamp was not placed on a section: the enclosing heading, `### Resolved 11.03.2026: Once First Version using Semantic Versioning is Released` at line 582, was already stamped on 11.03.2026, so there was no unstamped section here to stamp; and every other stamp in the note prefixes a real heading and adds a `>` paragraph saying what fired, while this one did neither
  - **Goal**: Put that line back to `## Versioning and releases` and leave the rest of the block byte for byte, its `relase` included - the 11.03 stamp records that word being corrected on the way into `.claude/constants.md` rather than in the note. One line of a file that is the user's, so nothing else in it moves, and the section stays unstamped because the 11.03 heading above it already is
  - From: UI/UX Override - the documentation site's own tables
- [x] Mark one section with the parent tag method and another with the comment syntax, so both paths have a fixture
  - The fixture landed on 2026.11.10 marked with the parent tag throughout, which is the simple case and the one that needs no syntax learned. This is the other half: the comment syntax has nine unit cases and no page in the repository a reader can look at, and it is the method whose five extra ways to go wrong are the reason the side by side table exists
  - `docs/commands.html` is the page to convert - it already carries prose outside its marked element, so a comment in front of that element exercises the "applies to what follows it, with nothing but whitespace between" rule against real markup
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Include a nested folder of sibling pages, so the folder-to-one-page rule has something to exercise
  - The fixture has two folders at the root and nothing inside either, which is deliberate: `pageFolder` reads the **immediate** parent, so a folder inside a folder is the case that says which name a cheatsheet takes. `docs/` and `tutorial/` are not that case
  - Worth taking with the item above rather than after it, since both edit the same five pages and a run that moves a page is a run that rewrites its links
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Add a page carrying `data-cheatsheet-menu` in each of its two modes
  - The marking that writes **into** a page the site owner keeps, and the only one with nothing in the repository to watch it happen. Now worth more than when it was written: as of 2026.11.10 a fill carries a signature and anything else between the tags is refused, so a committed page with a hand written menu beside a filled one is the fixture that holds both halves of that
  - The fixture is read from a copy by `tools/test-fixture-site.mjs`, which is what makes a destructive marking safe to commit here
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Include a variant that already has a `cheatsheets/` folder, so the folder resolution fallback is exercised rather than assumed
  - The ladder is unit tested without touching a disk, and the case this adds is the one a site owner actually meets: a folder that is already theirs. The variant is a second fixture root rather than a change to the first, since the first has to keep resolving `cheatsheets/` cleanly
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Run the scripted tool and the API against the fixture in CI, comparing generated pages against committed expected output
  - The item that was held back, and what it was waiting for is done: the page shape changed on 2026.11.10 when it stopped being string concatenation, and committing output from the old shape would have meant committing it twice with a diff nobody could read in between
  - Last of the five on purpose - the four above change what the fixture carries, so expected output committed before them would be regenerated by every one of them
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] Keep the fixture small enough that running it on every commit costs nothing
  - The sixth item of the fixture section and the one that was waiting for the CI run rather than for the fixture: the budget in `tools/test-fixture-site.mjs` measures the marked up folders - 24 KB over a root and 6 KB a file - and nothing measures the committed output that the Pages gate now reads on every push. `fixtures/expected/` is 124,381 bytes over 11 files as of 2026.11.16, 50,949 of them the master page, which is the figure a budget would be written against
  - What the item settles is two numbers and where each is held: the bytes of the expectation tree, and the run time of the three files the gate runs. Both belong in `tools/test-fixture-expected.mjs`, beside the regeneration the header already documents, so a run that doubles either is a case that says so rather than a commit nobody measured
  - From: Cliche Tutorial/Documentation Site to Test Cheatsheet API and Script
- [x] `tools/test-example-selection.mjs` reads the sheet that was on the page before the one it selected
  - **Issue**: found while testing on 2026.11.14, in work that touched neither this file nor anything it reads. *A committed unrun cheatsheet draws, injects nothing and asks for no console* failed once under the full `node --test` sweep with `actual: 'Colors and Backgrounds'` against `expected: 'Typography and Text'` - the html-css sheet one place along from the one selected. It passed in the two full sweeps either side of it and three times in isolation, so it is a race rather than a defect in the page. The cause is visible in the case: after `page.selectOption("#example", sheet.id)` it waits for `#curCheatSheet > svg`, which the **previous** sheet's graphic already satisfies, so under load the evaluate can read the outgoing sheet. Every case in the file that selects and then waits on that selector has it, not only this one
  - **Goal**: Wait for the sheet that was asked for rather than for any sheet. The title element already carries the name - `page.waitForFunction` on `#curCheatSheet > svg > title` matching `sheet.title`, or clear `#curCheatSheet` before selecting so the old graphic cannot answer the wait. A flake in a browser case is worse than a failure: it reports a defect that is not there on the day somebody is reading the log for a different reason
  - From: Preview Links and Example Loading
- [x] Define the preset mapping from data file properties to tags and attributes, and document it as the contract a new site writes against
  - Taken before the generator below it rather than after, which is the opposite of the order this section is written in. A contract written after the thing that reads it describes what was built; written first, it decides it - and the generator is the first code in this repository that would read a data file nobody has specified yet
  - The two vocabularies it has to agree with already exist and are data for that reason: `COMMENT_PROPERTIES` in `tools/cheatsheet-site.mjs`, which is what a page can say about its own material, and `HEADING_SOURCES` in `api/cheatsheet/site.mjs`. A third vocabulary that drifts from either is the failure to avoid
  - From: Dedicated cheatsheet website `->` Building on the API
- [x] Generate a whole site - a menu and one page per entry - from a single JSON data file
  - Unblocked as of 2026.11.16: what held it back was that a generated page's shape was still moving, and the shape is now pinned by committed output in `fixtures/expected/`, so a generator that writes the same shape has something to be compared against from its first run
  - It reuses what is already there rather than growing a second mechanism: `renderCheatsheet` and `renderMaster` for the pages, `plannedPages` for what a run writes, `renderMenu` for the menu, and the manifest for what the menu lists. The item is the data file and the walk from it to those, not a second page writer
  - From: Dedicated cheatsheet website `->` Building on the API
- [x] Accept XML and HTML as data file formats alongside JSON, mapping each onto the same internal model
  - The model is one function wide, which is what makes this two more readers rather than two more routes: `sitePages` in `tools/cheatsheet-data.mjs` hands back the `SitePage` objects the scanner's pipeline already reads, and everything past it is shared. A format that reached a page by any other path would be the second back end the JSON route was shaped to avoid
  - `DATA_PROPERTIES` is already the contract, so an XML attribute and a JSON property name the same thing or the contract has become three. Two shapes are worth deciding deliberately rather than discovering: a property is an attribute or a child element in XML and neither is obviously right, and in HTML the material is already markup, which is the one format where a block needs no escaping at all
  - From: Dedicated cheatsheet website `->` Building on the API
- [x] Decide and record whether the generated site is published as a section of an existing site or as its own subdomain
  - Answerable now in a way it was not before 2026.11.19: there is a generated site to look at, and `cheatsheet-menu.html` is what a data file site has instead of a page of the site's own to reach it from
  - The two routes pull opposite ways, which is the whole of what the decision has to settle. A crawled site is a section of something by construction - the output folder is resolved under the site root and a menu is spliced into the site's own pages. A data file site has nothing to be a section of. So the answer is probably both with a stated default, and the item is to write that down where a reader of the folder finds it rather than leave it to be inferred
  - From: Dedicated cheatsheet website `->` Building on the API
- [x] Compose every new cheatsheet from its `sheet.json` through the API rather than capturing a screenshot by hand
  - The one open item of its section, and what the ten `## New Cheatsheets` categories are waiting on: each of those is content to be written, and how a new sheet's image is produced is what decides the cost of writing one
  - It reaches the catalog rather than the site tooling, so it does not compete with the two items above for the same files. The eleven original JPEGs stay as they are - they are evidence the design language was measured off, per `javaScriptArrays/README.md`, not output to be regenerated
  - From: Cheatsheet Composition Language `->` The Composition Algorithm
- [x] **Amber Heading**: Add the **General JavaScript Overview** cheatsheet at `javascript/general-javascript-overview/`, `kind: run`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] Add the **JS Dates** cheatsheet at `javascript/dates/`, `kind: run`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] Amber Heading 1
  - **Issue**: the title and the subtitle of the third composition are set one `STEP` apart measured from the title's baseline, which is less than the descender of a 272.601 cap, so their ink collides. Read off the raster at the sheet's own 3600px with each run drawn alone and scanned column by column: **Errors and Debugging** at -8 units over 14 columns, **Comparing Values** at -1 over 4. The other seven clear by 18 to 46 units where the recorded composition clears by 75 to 96, so any retitling moves a sheet across the line. `getBBox` and `getExtentOfChar` both report the face's ascent and descent and say the same 40.4 on all nine, so neither can see it
  - **Goal**: Resolve to [amber-heading-descender.prompt.md](.claude/prompts/amber-heading-descender.prompt.md)
  - From: New Cheatsheets `->` JavaScript
- [x] The brand footer strip is letterboxed on all nine sheets of the third composition
  - **Issue**: the third composition narrowed the right margin from six steps to five, so its footer slot widened to 3360 x 336 - aspect 10.0 against the strip's 9.8642. `placeBrand` draws the strip `xMidYMid meet`, so it is centred and its mark square starts 22.81 units in from the left trim, while the divider directly above runs 0 to 3600 and the rail starts at 0. Sampled at (8, 3400): `#FFFFFF` on a new sheet, `#000133` on a recorded one
  - **Goal**: Resolve to [third-composition-footer-letterbox.prompt.md](.claude/prompts/third-composition-footer-letterbox.prompt.md)
  - From: UI/UX Override - the third set composition on the page
- [x] Promote the set composition browser test into `tools/`
  - **Issue**: nothing in the suite can see either defect above. `tools/test-set-compositions.mjs` passes 47 of 47 on the new composition because it measures the record, and both defects are in what an engine does with that record - a glyph collision and a raster's letterbox. The check that found them is at `.tmp/ui-ux-11-21/sheet-set-composition.mjs`, which is gitignored scratch and runs only when this agent runs
  - **Goal**: once both fixes land, rewrite that file to the conventions of `tools/test-*-browser.mjs` - the `loadChromium` resolution and per-engine skip the folder already uses, the `node:http` server on an ephemeral port from `tools/test-sheet-accent-arrival-browser.mjs`, no screenshots, no project dependency - and commit it as `tools/test-set-composition-browser.mjs`. It should assert, over every sheet naming a composition: that no two display runs' ink shares a column, measured off the raster rather than off `getBBox`; that the footer strip's drawn left edge sits on the trim with the divider; that the title leads the wordmark and is drawn at one cap across the set; and that panel top, left inset and line spacing stay inside the set's own `panelFreedom`
  - From: UI/UX Override - the third set composition on the page
- [x] The design language calls this set's rail green where the set draws it amber
  - **Issue**: In `DESIGN_LANGUAGE.md`, under `### javascript-general: amber on
    indigo, titled`, the grid paragraph reads "So the sheet is a narrower green
    rail beside a wider panel". The same section's palette table gives the
    accent as `#F2A33C` and says "The accent moves from green to amber", and the
    rail is drawn amber: it samples `#F2A33C` at x 2, y 3200 on all nine sheets,
    against `#4DAE51` on the eleven the recorded composition draws. The word is
    a carry-over from the recorded composition's description, and the line
    carrying it was rewritten this turn, so a reader of the section that defines
    the amber set is told its rail is green.
  - **Goal**: In that sentence only, write "a narrower amber rail" for "a
    narrower green rail". The theme's role token stays named `green` - it is the
    accent slot, not a colour claim - so nothing in `compositions.mjs` or
    `theme.mjs` changes, and `tools/test-set-compositions.mjs` holds the value
    already.
  - From: UI/UX Override - the redrawn javascript-general sheets
- [x] **Demo Narration**: Add the **JS Elements** cheatsheet at `javascript/elements/`, `kind: embed`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] Add the **JS Math** cheatsheet at `javascript/math/`, `kind: run`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] Demo Narration 1
  - **Issue**: two of the demos the **JS Elements** item delivered print a line the document does not bear out, and the suite cannot see either because `tools/test-demo-pages-browser.mjs` frames every demo at one width and presses each control once. **Measuring and Styling**: `#panel` carries `max-width: 100%`, so past the body's content box the used width stops following the write, while `#grow` keeps reading `before` off the clamped box - at a 390px viewport (frame inner 356px, content box 308px) press 2 reports `width 296.00px then 308.00px` under `the write landed: "312px"`, and from press 3 it freezes at `width 308.00px then 308.00px` with the inline width stuck at `324px`, still printing "each read after a write lays the page out again"; at 320px it is wrong on the first press. 1400px and 768px are clean through six presses, and `#restore` still recovers the panel, so it is the narration that is false rather than the page that is broken. **Creating and Inserting**: `#markup` hardcodes `child element`, so press 2 reads `and holds 2 child element`
  - **Goal**: Resolve to [js-elements-demo-narration.prompt.md](.claude/prompts/js-elements-demo-narration.prompt.md)
  - From: New Cheatsheets `->` JavaScript
- [x] Press the framed demos twice, and at the narrow frame width, in `tools/test-demo-pages-browser.mjs`
  - **Issue**: the framed pass fixes `FRAME_BOX = { width: 736, height: 672 }`, walks the controls once each, and asserts only that a press wrote something into the log. Both defects above sit outside that: one needs the 288px frame the page's own CSS produces below its 768px breakpoint, the other needs a second press. The readings that found them are in `.tmp/ui-ux-11-24/`, gitignored scratch that runs only when this agent runs
  - **Goal**: frame every demo at 288px as well as 736px and press every control twice at each, then assert no press leaves the log contradicting the document - for **Measuring and Styling** that the width a line says landed is the width `#panel` measures within half a pixel, or the line names the clamp; and generally that a line reporting a count agrees with the count in the document, which is what catches the plural. Keep the file's own conventions: the `loadChromium` resolution and per-engine skip, the `node:http` server on an ephemeral port, no screenshots, no project dependency
  - From: UI/UX Override - the fourth composition and the four JS Elements demos
- [x] Hold a line that names the clamp to the refusal amber in `tools/test-demo-pages-browser.mjs`
  - **Issue**: a demo's two tones carry the meaning a reader reads them by - the accent is a report, the amber is a refusal - and nothing in the suite holds a refusal to the amber. The pressing pass collects `unreported` against both `REPORTED` and `REFUSED`, which rules out a line drawn in the body ink and nothing else, so a line may say one thing and be drawn as the other. The clamp line the 11-25 verification passed, `asked for 256.00px and got 240.00px: max-width clamped it` at the 288px frame, is correctly `rgb(253, 200, 58)`; writing it through `report` instead of `warn` leaves all 28 cases green. The narration walk added this turn holds a clamped width to its wording and says nothing about how it is drawn, which is the half of the same defect a reader meets first
  - **Goal**: carry each line's tone beside its text in `READ_CLAIMS`, and in the narration walk assert that a line matching `CLAMPED` - the regex already deciding there whether a width the layout did not take was excused - is drawn in `REFUSED` rather than `REPORTED`. No new vocabulary: the regex and both colour constants are in the file. It is a ninth claim, so move the prose with it - the claim list at the head of that file, `the eight claims a demo answers` in **New Cheatsheets** below, and **Say only what the page did** in `CONTRIBUTING.md`
  - From: UI/UX Override - the clamp line's tone
- [x] Add the **JS Statements** cheatsheet at `javascript/statements/`, `kind: run`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] Add the **JS Objects** cheatsheet at `javascript/objects/`, `kind: run`
  - Create `5` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] Correct the row-count claim in the `javascript-elements` record
  - **Issue**: the palette section of **javascript-elements: cyan on slate, receding masthead** in `DESIGN_LANGUAGE.md` closes *"the panels of this set are the longest of the three at 24 rows each"*, and that is false on either reading of it. By rows, the nine sheets of `javascript-general` are 25 and 26 - longer than all seven of `javascript-elements`. By panel height, the two sets' code bands are both 43 steps, so the figure is a tie rather than a maximum. Nothing in the suite reads it: `tools/test-set-compositions.mjs` holds every figure in a record and exactly one non-figure claim, the accent word, so a false comparative in prose passes the way the green rail did on 11-22-26. It was found on 11-27-26 while the fifth set's record was written beside it, and the fifth set's own paragraph states the three counts plainly - 22 rows here, 25 to 26 for the third set, 24 for the fourth - so the two sections now disagree in the same document
  - **Goal**: correct the clause to say what is true of this set's plain ink without ranking it - the reason the ink is a cool off-white is that a long listing on a dark ground haloes, and 24 rows each is the figure worth keeping. Leave every table in that section alone; they are correct and test-held. Then consider whether the comparative is worth a check of its own: a per-set row-count claim could be read out of the committed documents the way the accent word is read out of the prose, which would make this the second non-figure claim the record check holds rather than the second one to go stale
  - From: version.control = null
- [x] **JS DOM Set**: Add the **JS DOM** cheatsheet at `javascript/dom/`, `kind: embed`
  - Create `6` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] JS DOM Set 1 - the two scripted popover controls lose their own answers to the listener meant to stay out of their way
  - **Issue**: in `javascript/dom/dialogs-and-popovers/demo/index.html`, `#pop` "Show the popover" and `#toggle` "Toggle the popover" each clear the panel and write their own lines, and are then overwritten. The `toggle` listener on `#tip` guards itself with a `scripted` flag that `fromScript` raises before the call and drops in a `finally`, but a popover's `toggle` event is queued rather than dispatched during `showPopover`, so it arrives after the flag is already down. The listener then runs its `log.textContent = ""` and writes its own two lines over the control's. Pressed from a clean state and read at 0, 60, 200, 600 and 1500 ms, both controls leave only `the popover is now closed` and `popovertarget on a button is the whole of what did that` - the lines belonging to the unscripted button below them. Neither control's own lines appear at any point, so `the popover attribute reads "auto"`, `open now: true`, `toggled on: true` and `toggled off: false` are written and never seen. The demo's own comment says the flag "is what keeps the listener out of their lines", and the readings are in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.11.29-decided.txt`
  - **Goal**: make the guard survive a queued event, so the control that was pressed is the control the panel answers for. A flag read synchronously cannot do it; what can is evidence the event itself carries, such as counting the scripted transitions and letting the listener consume one before it reports, or marking the element with a token the listener clears. Keep the declarative button's two lines exactly as they are when it is the thing pressed, since that button is the point of the sheet. `tools/test-demo-pages-browser.mjs` already walks every control twice at both frame widths and asserts a press wrote something, which is why this passed: add that a press leaves lines belonging to the control pressed rather than to another, which for this demo is that `#pop` and `#toggle` leave a line naming the popover API they called
  - From: New Cheatsheets `->` JavaScript
- [x] JS DOM Set 2 - Forms and Validity outgrows the narrow frame on two of its five controls
  - **Issue**: below the page's 768px breakpoint the frame is 288 by 832, inner 286 by 830, and `javascript/dom/forms-and-validity/demo/index.html` passes it. "Submit it" takes the document to 858, 28 px over, and "Read it as FormData" to 836, 6 px over, so the frame scrolls and the last line of the submit's own answer - `the form reports itself valid: true` - sits below the fold of the thing that just answered. The form block is what costs the room: two labelled fields and a submit inside a dashed box, above five more controls, above a panel whose three answers wrap to eight lines at 286 px. It is clean at 1292 and at 736, and the other five demos are clean at all three widths. The request for this turn put the tallest at 775 px, which is the figure at rest rather than after a press. Readings in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.11.29-frame-heights.txt`, and the picture in `...-forms-narrow-after-submit.png`
  - **Goal**: bring the demo inside 830 px at 286 px wide with every control pressed, rather than raising the frame - 832 is the tallest of the committed demos rounded to the page's step, and `index.html` says so where it sets it, so moving it for one demo moves it for all eleven. The room is in the demo: the three submit lines are the longest of any control here and the paragraph above the form runs four lines at this width. Then hold it, in `tools/test-demo-pages-browser.mjs`, which already frames every demo at both of `FRAME_BOXES` and presses every control: assert after each press that `document.documentElement.scrollHeight` is within `clientHeight`. The file states that invariant where it declares the boxes - "nothing should scroll inside either" - and leaves it to the record; this is the defect that shows the record is not enough
  - From: New Cheatsheets `->` JavaScript
- [x] JS DOM Set 3 - the rail is six steps because a constant says the mark square is, and the square the footer draws is eight
  - **Issue**: `SIXTH_COLUMNS` in `api/cheatsheet/compositions.mjs` widened the rail to six steps on the grounds that this is "the mark square's own width", so that "the left edge of the sheet [is] one column from the top of the code field to the bottom of the footer". The rail draws 288 and the dark square the footer lockup draws measures 389 at the page's width and 390 at the full-size link, which the `practicing.xyz` link area agrees with at 390 by 336. The left edge therefore steps about 100 px outward at the divider's foot rather than running one width to the bottom of the sheet. `MARK_SQUARE.width` in `api/cheatsheet/language.mjs` is `STEP * 6` from a 292 px measurement off the hand-composed artwork, while a composed sheet scales the 799 by 81 strip into a 3312 by 336 slot, which draws the square at about 390. Every composition draws the same square; what is this set's is that it is the first to build a decision on the constant
  - **Goal**: Resolve to [js-dom-rail-and-mark-square.prompt.md](.claude/prompts/js-dom-rail-and-mark-square.prompt.md)
  - From: New Cheatsheets `->` JavaScript
- [x] The catalog's demo note names refusals six of the eleven demos never produce
  - **Issue**: `p.demo-note` in `index.html` reads "This demo runs in a sandboxed frame with no origin of its own, so storage and the clipboard are refused inside it - it reports that rather than failing quietly, which is itself worth seeing", and the comment above it says it is markup rather than script on purpose, because the sandbox "is one decision for the whole catalog, not a property of the sheet selected". That held while the only `embed` demos were the five at `javascript/elements/`, two of which do reach storage and the clipboard. None of the six at `javascript/dom/` touches either, so a reader on any of them is told to expect a refusal that the demo has nothing to refuse. The sentence's second half, about opening the demo in its own tab for the site's own permissions, is still true of all eleven
  - **Goal**: say what is true of every demo without naming a capability only some of them use - that the frame has no origin of its own, so anything needing one is refused inside it and reported rather than failing quietly. Keep it as markup and keep it one sentence for the whole catalog, which is the decision the comment records; only the example drops out. `index.html` was not changed this turn, so this is pre-existing rather than the turn's, and `tools/test-page-structure-browser.mjs` is where the note's wording would be held if it is worth holding
  - From: UI/UX Override - the sixth composition and the six JS DOM demos
- [x] `site-colour-guide`: Choose the published site's colours with the colour guide skill
  - **Issue**: The published site is two halves drawing from one record: the `<style>` block in `index.html` and `docs/docs.css`, both of which declare the tokens under **Palette and roles** and **The documentation site** in `DESIGN_LANGUAGE.md`. What the record settles is which colour each role takes and what ratio it reaches; what it says nothing about is how a colour is picked when a role is added or a page gains one, so each new colour is matched by eye against the ones already there. `tools/test-contrast.mjs` and `tools/test-docs-site.mjs` hold every pair to its floor, which catches a colour that cannot be read and passes a colour that reads badly beside the rest.
  - **Goal**: Record the method, so the next change to the site and the next page added to it pick colour the same way. Under **The documentation site** in `DESIGN_LANGUAGE.md`, and beside the existing site guidance in `CONTRIBUTING.md`, state that a colour added to or changed on the published site is chosen with the `html-css-style-color-guide` skill and is then measured against its floor by the suite that already measures it, the way `graphic-designer` is already named for a drawing. Bring the tokens both files currently declare in line with what that skill gives, keeping every measured ratio in the record true after the change. A rule that is to be followed on every run, rather than recorded once, belongs in `.claude/constants.md`, which is the owner's file and nothing here writes.
  - **Done when**: `DESIGN_LANGUAGE.md` and `CONTRIBUTING.md` both name the skill as the site's colour authority, and `node --test tools/test-contrast.mjs tools/test-docs-site.mjs` passes with whatever tokens the pass changed.
  - From: User Feedback
- [x] `set-palette-colour-guide`: Choose a new set's palette with the colour guide skill
  - **Issue**: A set composition's palette is chosen rather than derived, because there is no artwork to measure a hue off when a set has none, and the three in `api/cheatsheet/compositions.mjs` were each chosen by temperature against the sets before them. `assertReadable` measures every pairing the palette implies against the 4.5:1 text floor before a sheet composes, so what is held is that a colour can be read; nothing decides whether the six panel inks and the accent read as one palette. The repository already names a collaborator for this kind of decision, in `## Collaborators` and `## Design Composition per Set` in `.claude/constants.md`, and that collaborator is `graphic-designer` alone.
  - **Goal**: Record that the colour half of a new set's composition is chosen with the `html-css-style-color-guide` skill alongside `graphic-designer`, so the next set's palette is picked by a method rather than by eye. State it under **Set compositions** in `DESIGN_LANGUAGE.md`, beside the rule that every new set is drawn in a design of its own, and in the **A new set names the composition it is drawn in** section of `CONTRIBUTING.md`, which is where a contributor meets the set rules. The floors do not move: a palette the skill gives still clears `assertReadable` before it is recorded, and its measured ratios go into the record section as every other set's did. A rule that is to be followed on every run belongs in `.claude/constants.md`, which is the owner's file and nothing here writes.
  - **Done when**: Both documents name the skill for a new set's palette, and `node --test tools/test-set-compositions.mjs` passes.
  - From: User Feedback
- [x] `new-cheatsheet-color-change-list`: Re-match the colours of the four new JavaScript sets
  - **Issue**: The thirty-one cheatsheets added since set compositions landed are drawn in four palettes that were each chosen rather than measured: `javascript-general` amber on indigo, `javascript-elements` cyan on slate, `javascript-statements` violet on graphite and `javascript-dom` rose on mulberry, all in `api/cheatsheet/compositions.mjs` and recorded in full under **Set compositions** in `DESIGN_LANGUAGE.md`. The first three were picked to be a temperature the sets before them had not used and the fourth to be the widest hue arc they had left open, and each was then measured only against the 4.5:1 text floor, so what nobody has decided is whether the four palettes match one another or match the site they are read on.
  - **Goal**: Re-choose the colour half of all four compositions with the `html-css-style-color-guide` skill, with `graphic-designer` as `## Collaborators` in `.claude/constants.md` asks, covering the ground, the paper, the accent, its on-paper substitution, the display ink and the six panel inks of each set. A palette changed in `api/cheatsheet/compositions.mjs` is changed in that set's own record section in `DESIGN_LANGUAGE.md` in the same edit, every colour and every measured ratio, because `tools/test-set-compositions.mjs` reads the two against each other and fails a figure moved in one and not the other. The accent word each record states in prose is part of the palette and moves with it. Nothing about the layout, the type scale or the grid changes, and no floor moves: every pairing still clears `assertReadable` before a sheet composes. The thirty-one sheets themselves need no edit, since a sheet document names its composition and takes its colour from it. The fourth set is the one to read first: its four coloured panel inks sit at one lightness by design, within a tenth of a ratio of one another, which is the most this repository has asked hue alone to carry.
  - **Evidence**: `.user-feedback/img/new-cheatsheet-color-change-list.png` (local only; the documentation menu listing the sheets of the sets this item covers, as the three sets stood on 11.28.2026)
  - **Done when**: `node --test` passes with the new figures in both files, each record states the newly measured ratio of every pairing, and `tools/test-set-composition-browser.mjs` still draws every sheet of all four sets clean.
  - From: Cheatsheet Composition Language
- [x] `menu-text-color`: Give the documentation menu's group labels a brand green of their own
  - **Issue**: `nav.menu p.menu-group` in `docs/docs.css` draws the menu's group labels, the lines reading "Start here" and "The cheatsheet API" above each run of entries, in `--text-secondary`. That token is `#414566` on light and `#9EBEA7` on dark, both of which were chosen as a quieter body ink rather than as the brand's green, so the labels read as muted prose rather than as the thing that divides the menu. The stylesheet carries no brand green token at all: `--accent` is the only green in it, and it is the link colour.
  - **Goal**: Add a `--brand-green` token to `docs/docs.css`, `#4CAF50` on the dark theme, and draw `nav.menu p.menu-group` in it; and change `--accent` to `#DCE4DE`. Both colours need a per theme value rather than one in `:root`, the way `--accent` already has `#2E7534` in `:root` and `#4CAE50` in the dark block, because `tools/test-docs-site.mjs` holds `--accent` on `--page` to 4.5:1 in both themes and will hold a new token the same way: `#DCE4DE` reaches 15.17:1 on the dark `#020433` and 1.22:1 on the light `#F8F8F9`, and `#4CAF50` reaches 7.07:1 on the dark ground and 2.62:1 on the light one, so each needs a light theme counterpart darkened until it clears its floor, as `#2E7534` already is for the accent. Add a pair to `CONTRAST` in `tools/test-docs-site.mjs` for every new token and ground, and record the token under **The documentation site** in `DESIGN_LANGUAGE.md`, which is where that stylesheet's header says the tokens it adds are recorded.
  - **Evidence**: `.user-feedback/img/menu-text-color.png` (local only; the documentation menu on the dark theme with the group labels drawn in the brand green)
  - **Done when**: `node --test tools/test-docs-site.mjs` passes with a case for each new token on each ground, in both themes, and `DESIGN_LANGUAGE.md` records the new tokens with their measured ratios.
  - From: User Feedback
- [x] `heading-element-color`: Draw the documentation site's headings in the brand green
  - **Issue**: `h1`, `h2` and `h3` in `docs/docs.css` set size, line height and spacing and nothing else, so every heading on the thirteen pages under `docs/` inherits `--text` and is drawn in exactly the colour of the prose it leads. A reader scanning a page for a section finds it by size alone.
  - **Goal**: Draw the headings in the `--brand-green` token, so a heading is the brand's colour rather than the body ink at a larger size. The rule covers `h1` through `h6` even though the pages only use the first three today, so a page that grows a deeper heading is drawn the same way. The token itself is the one `menu-text-color` adds to `docs/docs.css`; if that item has not been worked yet, this one adds it, per theme and measured, because `#4CAF50` reaches 7.07:1 on the dark `#020433` and 2.62:1 on the light `#F8F8F9` and so needs a light theme value darkened until it clears the 4.5:1 text floor. Add a heading pair to `CONTRAST` in `tools/test-docs-site.mjs` on both grounds, and record the token under **The documentation site** in `DESIGN_LANGUAGE.md`.
  - **Evidence**: `.user-feedback/img/heading-element-color.png` (local only; a documentation page on the dark theme with its `h1` and both `h2` headings drawn in green against the body ink)
  - **Done when**: `node --test tools/test-docs-site.mjs` passes with a heading pair on each ground in both themes, and every page under `docs/` draws its headings from the token rather than from `--text`.
  - From: User Feedback
- [x] Element Observers leaves the wide frame once its own panel fills
  - **Issue**: the list bound added to `html-css/html-apis/element-observers/demo/index.html` this turn holds - `#list` stops at 48 px from the third row, scrolls inside its own border, shows two rows at a time, and the MutationObserver still reports `1 node(s) added to the list` once per press across ten presses. What is still unbounded is the panel above it. `pre` carries `min-height: 6rem` and `max-height: 10rem` with `padding: 0.75rem` and a 1 px border under the default content-box rule, so `#log` is drawn 122 px empty and 186 px full, climbing as its fourth through seventh lines arrive - and `#add` is the one control here that writes a line per press. At the wide box, 734 by 670, the document reaches 683 px on the seventh press and 686 px on the eighth and stays there, 13 px and 16 px over the 670 px the frame gives it, so the demo a reader is pressing scrolls under them. The narrow box has the room: 808 px against 830. Neither bound overflows on its own - ten lines written straight into `#log` with one row in the list is inside the box, and the list at its cap with a two-line panel reads 622 px, which is the `48px of slack` **Fit the frame** in `CONTRIBUTING.md` records for this demo - so the 16 px is the two together, the list's cap having left it 24 px taller than the single row it opens with. Readings in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.12.01-observers-overflow.txt`
  - **Goal**: bring the demo inside 670 px at 734 px wide with `#log` at its 10 rem cap and the list at its 3 rem one, rather than raising the frame - 672 is the tallest of the committed demos rounded to the page's 8 px step and is one decision for all fifteen, which `CONTRIBUTING.md` says where it records it. 16 px is the room needed, and the panel is where it is cheapest: measured on the live page, `max-height: 9rem` draws `#log` at 170 px and clears the box with nothing to spare, `8rem` draws it at 154 px and leaves 16 px, and `box-sizing: border-box` draws it at 160 px and leaves 26 px by making the declared 10 rem the height it actually gets. A `min-height` change does nothing, because the panel is at its maximum in this state; narrowing `#list` clears it too but shows one row where the comment added this turn says two. None of them costs anything at the narrow box. Then hold it where this turn's own check already looks: the fit assertion in `tools/test-demo-pages-browser.mjs` reads the document after every press and would have caught this, but the pressing pass presses each control twice, which leaves `#log` two lines tall and the document at 622 px, so the suite is green over a state one control reaches on its own in seven presses. Press a control that writes a line per press until the panel stops growing, and restate that slack figure for the state the demo actually reaches
  - From: UI/UX Override - the element observers frame fit
- [x] `dropdown-for-select-example-to-bottom`: Leave the example dropdown room to open below its control
  - **Issue**: The two controls on `index.html` are native `select` elements inside `div.tools`, near the top of the first column. The example control is built from `cheatsheets.json` and now carries every sheet in the catalog, so its option list is longer than the viewport has room for below it and the browser opens it upward instead, over the heading, the documentation link and the instructions. The list is also drawn starting at the control, so the first thing a reader sees is the middle of the catalog rather than the beginning of it. Nothing can be done to the popup itself: a native select's list is drawn by the browser and no rule in the stylesheet reaches it, so this is the page's layout and not the control's styling.
  - **Goal**: Lay the page out so the example control has room below it for the list the catalog now gives it, and the browser opens the list downward from the control rather than upward over the page. The sizes are what move: the heading, the `p.docs` link, the console intro and `div.tools` sit in one column above a sheet frame, and the control's position in the viewport is the sum of what is above it. Keep the two column row and the single column fallback below 768px, since `tools/test-page-structure-browser.mjs` asserts both in a real engine, and keep both placeholder options and the `disabled` on the first, which the comments above them explain. Measure the result at the viewport sizes that suite already uses rather than at one.
  - **Repro**: Serve the repository with `php -S localhost:8000`, open the page, choose JavaScript from the first control, then open the second. The list opens upward over the heading and the instructions.
  - **Evidence**: `.user-feedback/img/dropdown-for-select-example-to-bottom.png` (local only; the current page with the list opened upward over the content, beside the wanted state with the list opening below the control)
  - **Done when**: `node --test tools/test-page-structure-browser.mjs` passes, and the example list opens below its control at the viewport sizes that suite drives, in both the two column and the single column layouts.
  - From: Page Structure and Responsiveness
- [x] `element-position-variety`: Alternate the rail's side sheet by sheet in the five JavaScript sets
  - **Issue**: Every sheet in the catalog draws its rail, the `spine` division, on the left. `COLUMNS`, `FOURTH_COLUMNS`, `FIFTH_COLUMNS` and `SIXTH_COLUMNS` in `api/cheatsheet/compositions.mjs` all start it at `x: 0`, `layoutFor` in `api/cheatsheet/layout.mjs` measures the lead-in from the spine's right edge, and the right margin is the only margin, which **Composition regions** in `DESIGN_LANGUAGE.md` records as fact. The six set compositions vary the palette, the masthead and the type, but nine sheets of one set laid side by side on the profile grid repeat one silhouette nine times, and nothing in a sheet document can say otherwise: `sheet.json` carries `title`, `subtitle`, `kind`, `language`, `seed`, `composition` and `code`, and `api/cheatsheet/schema.mjs` accepts nothing else.
  - **Goal**: The rail alternates sheet by sheet inside each set, in the set's catalog order: the first sheet on the recorded left, the second on the right, and so on. It covers all five JavaScript sets, the eleven `javascript/arrays` sheets included, which is 42 sheets of which 19 move to the right: 5 arrays, 4 general, 3 elements, 4 statements and 3 dom. The 17 `html-css` sheets keep what they draw. The elements beside the rail follow it: on a right-hand sheet the right margin moves to the left edge, the panel sits between the two, and the lead-in is measured from whichever edge the rail leaves, while the masthead, the title band and the footer's mark square stay where they are. Each sheet names its own side in its own document, through an optional field such as `"rail": "right"` validated in `api/cheatsheet/schema.mjs`, where a missing field means the recorded left, so a sheet added to a set later never flips one already published. The mirror is derived once, in `layoutFor` and the composition records, so the rail cannot disagree with the runs placed against it, and a sheet that names no composition goes through the same path, which is how the arrays sheets flip while `html-css` stays as it is. The point is variety within a set on the profile grid, the rhythm `## Instagram Slides and Grid` in `.claude/constants.md` asks a set's posts to have. **Composition regions** and **Set compositions** in `DESIGN_LANGUAGE.md` state both sides as fact, the field is documented wherever the document's fields are, `docs/` included, and **A new set names the composition it is drawn in** in `CONTRIBUTING.md` says a new set's sheets alternate.
  - **Done when**: A test reads every JavaScript set's sheets in catalog order and holds the alternation, and holds that no `html-css` sheet carries the field; `tools/test-set-composition-browser.mjs`, the bands, footer and seams browser suites draw every right-hand sheet clean; and `node --test` passes.
  - **Evidence**: `.user-feedback/img/element-position-variety.png` (local only; the initial design beside its named regions, the five current set compositions drawn with the rail on the left, and five wireframes with the rail alternating left and right); `.user-feedback/img/instagram-post-composition.png` (local only; a profile grid of earlier array posts whose layouts change from one post to the next)
  - From: Cheatsheet Composition Language
- [x] `new-design-compositions`: Four composition shapes for a new category's sets, and the rule for using them
  - **Issue**: A sheet draws one arrangement of regions: the masthead with the wordmark before the mark, the title band, the lead-in, the code panel beside the rail and the footer with its mark square on the left. The six entries of `SET_COMPOSITIONS` in `api/cheatsheet/compositions.mjs` vary that arrangement's colour, type and proportions and never its regions, and a sheet document has nowhere to put text that is not code: `api/cheatsheet/schema.mjs` accepts `title`, `subtitle`, `kind`, `language`, `seed`, `composition` and `code`, with no field for a list, a paragraph or a footnote. So a new language category's first set has nothing to draw from but the one shape, and nothing records how a later set in that category should differ from the first.
  - **Goal**: Four composition shapes the layout can compose, A to D. **A** is an info list column beside the code panel, padded from the panel by the rail. **B** is A with an additional info paragraph below the panel. **C** adds an opening paragraph under the lead-in and footnotes under the panel, with the info list as a full-height column, on either side. **D** swaps the masthead lockup so the logo comes before the header text, and places the footer's mark square on either side. When the rail flips, the elements beside it adjust to the composition's dimensions and their position relative to the rail, which builds on the rail's side from `element-position-variety`. The composition record names the shape and the document carries the data: the new text fields are optional in `api/cheatsheet/schema.mjs`, a region whose data a document lacks collapses and the panel takes the room, and a document that carries data its composition has no region for is refused with a message that names the composition. The new runs keep to the type scale and its floors, and every pairing is measured before a sheet composes. The rule, recorded under **Set compositions** in `DESIGN_LANGUAGE.md`, in **A new set names the composition it is drawn in** and **Adding a new category** in `CONTRIBUTING.md`, and under **Conventions for every item in this section** in `## New Cheatsheets`: the first set of a new language category draws from these shapes, adding design and data elements as it needs them, and each later set in that category applies the element changes, namely the rail's side, the list's side, the masthead's order and the mark's side. `SET_COMPOSITIONS` gains no entry until a set is drawn in a shape, and no published sheet changes.
  - **Done when**: The API composes a fixture document under `fixtures/` for each of the four shapes on both rail sides; schema cases cover each new field and the refusal; a browser case draws every fixture clean; the rule is in all three places; and `node --test` passes with no catalog sheet changed.
  - **Evidence**: `.user-feedback/img/new-design-compositions.png` (local only; wireframes of the four shapes A to D, each drawn with its regions mirrored left and right, and the list, paragraph, footnote, logo and mark positions each one moves)
  - From: Cheatsheet Composition Language
- [x] `napkin-sketch-markdown-plan`: Plan a set of cheatsheets drawn with napkin-sketch's expanded Markdown flow
  - **Issue**: The `napkin-sketch` workspace has expanded its Markdown flow, in `src/core/type/markdown-flow.ts` and the files beside it, and that work is not yet released. This repository draws through the copy vendored at `1.1.0` under `api/napkin-sketch/`, pinned in `VENDOR.json` and checked by `VENDOR-CHECK.mjs`, and it uses the `markdown` entry only for token colouring in `api/cheatsheet/accents.mjs`. No sheet sets prose through the flow, so nothing in the catalog shows how much more text the package can carry, and there is no plan for the work that would.
  - **Goal**: Write the plan `.claude/prompts/implement-napkin-sketch-expanded-markdown-feature.prompt.md`, and implement none of it. The work it plans is a group of new cheatsheets that use the expanded Markdown flow through the vendored API, organized as a set of their own so the demo reads as one, drawn in one of the composition shapes from `new-design-compositions` whose text regions (the opening paragraph, the info list, the additional paragraph and the footnotes) are where flowed Markdown draws naturally. The plan is carried out with the `agents-align` skill: this workspace is the master agent, and an agent in the `napkin-sketch` workspace handles any change that repository needs. If `napkin-sketch` changes, this repository stays on its vendored version until the plan's own step re-vendors. It is worked after every other inbox item, once the composition shapes it draws in exist, and it moves no version.
  - **Done when**: The plan file exists in the `agents-align` shape, names both workspaces and their roles, states the vendored version it starts from and the step that re-vendors, and names the composition shape the new set is drawn in; and no file outside `.claude/prompts/` and `TODO.md` changes for it.
  - From: version.control = null
- [x] `improve-side-menu`: Give the documentation menu's head a design of its own
  - **Issue**: The top of `nav.menu` in `docs/docs.css` is two plain runs of text: `a.menu-home`, the link reading "Example outputs" that takes a reader back to the app page, and `p.menu-title` below it reading "Cheatsheets". Both are the body face at a size and a weight, with nothing between them and the first group label, so the head of the menu reads as two more entries rather than as the thing that names the column and the way out of it. The column is a thirteen entry list and its head is what a reader lands on.
  - **Goal**: Draw the menu's head as a block of its own, with `graphic-designer` as `## Collaborators` in `.claude/constants.md` asks and the `html-css-style-color-guide` skill for any colour it takes. Whatever it is must hold to what the site already is: `docs/docs.css` carries no script and the menu must keep reading with JavaScript off, the spacing comes from the existing `--space-*` steps and the radius from `--radius`, the menu is a fixed column at `--menu` wide above the breakpoint and a static block below it, and both layouts need the treatment. Every colour and boundary the design introduces is measured, text to 4.5:1 and a boundary a reader has to see the edge of to 3:1, with a pair added to `CONTRAST` in `tools/test-docs-site.mjs` for each, and the tokens recorded under **The documentation site** in `DESIGN_LANGUAGE.md`.
  - **Evidence**: `.user-feedback/img/improve-side-menu.png` (local only; the documentation menu with the home link and the "Cheatsheets" title boxed in red and marked as the part to improve)
  - **Done when**: `node --test tools/test-docs-site.mjs` passes, including a pair for anything the design adds, and the head is drawn in both the column layout and the block below the breakpoint.
  - From: User Feedback
- [x] Nothing committed drives the two observers that need a gesture
  - **Issue**: measured 2026.12.03, while verifying that the demo now fits its
    frame with the panel full - which it does. **Element Observers** teaches
    three observers and two of them answer a gesture rather than a button: the
    IntersectionObserver on `#panel`, rooted at `#scroller` with
    `threshold: 0.5`, and the ResizeObserver on `#box`, read off
    `entry.contentRect` as the `resize: horizontal` grabber is dragged. The
    demo walk in `tools/test-demo-pages-browser.mjs` collects
    `button:not(dialog button)` and presses those, and `scroller`,
    `ResizeObserver`, `IntersectionObserver`, `resize` and `mouse.` match
    nothing anywhere in `tools/`. So a change to the threshold, the root, the
    `contentRect` read, the `resize` rule or the `.shown` toggle would leave
    all 46 tests green with two thirds of what the sheet teaches broken. This
    is the same shape as the fault that file's own header was written about -
    "a demo whose every control threw on the first click would have passed the
    whole suite" - one step further in. Both gestures were driven by hand on
    2026.12.01 and again on 2026.12.03 and gave identical figures to the pixel
    both days, so the check is stable rather than flaky
  - **Goal**: Resolve to [demo-gesture-pass.prompt.md](.claude/prompts/demo-gesture-pass.prompt.md)
  - The records are not what is short. `CONTRIBUTING.md` says the suite
    "presses every control" and the file's nine claims are each written about a
    press, so nothing in the repository claims the gestures are covered. What
    is missing is the coverage, not a correction
  - From: UI/UX Override - the element observers gesture coverage
- [x] Settle the `## Social Media Posting` constant, which nothing can currently follow
  - **Issue**: measured 2026.10.15. The rule asks every run to record this session's routes with `cross-os-social doctor --workspace mcp-todo --json`, and to check the recipe for drift before drafting. Every command, `--version` included, exits with `The build is older than the source it came from, so this would run the previous behaviour without saying so. Run \`npm run build\` first.` The shim on `PATH` resolves to the globally linked `cross-os-automation-mcp`, so the stale build is in that package and not in this repository
  - **Goal**: rebuild that package, then confirm from here that `doctor` reports `availableDrives` and that `recipes --from .claude/constants.md --heading "Recipe: cheatsheet-post" --json` reports `drift.differs`. If the toolbox is not going to be rebuilt, turn the constant off instead - a standing rule no run can follow is worse than no rule, because each run spends a step discovering it again
  - Filed here rather than as a found issue under `## Current` on purpose. The fix is outside this repository, so an override header carrying it would suppress the regular queue every run until someone rebuilt a tool this repository does not own
  - No draft was lost to it on 2026.10.15: the only image that run touched was `assets/footer.png`, which is a brand asset rather than a cheatsheet, and the recipe watches `jpg` and `webp` only
  - Measured again on 2026.11.09 and unchanged: every command still exits with the stale build sentence, so `doctor` reports no `availableDrives` and the drift check cannot run. The watch pattern matched the eleven original JPEGs and nothing else, all of them already in the ledger, which is the quiet day the recipe describes rather than a pattern gone stale. The run created no cheatsheet image, so no draft was due. One thing worth recording for whoever takes this: the shim prints that sentence and exits **0**, so a run reading the exit code alone would report a healthy tool
  - Measured again on 2026.11.14 and the stale build is gone: `doctor` reports `availableDrives` as `everyday, api, cdp`, the drift check reports `drift.differs: false`, and the backlog draft for `javaScriptArrays/SlicingArrays.jpg` published to all three sites. Both halves of the **Goal** have now been seen to hold from here, so what is left is for the operator to decide whether the item is closed rather than for a run to measure it again
  - Measured again on 2026.11.27, and a third thing is now worth deciding alongside the first two: **the backlog is empty for good rather than for today.** `doctor` reports the same three routes and the drift check still reports `drift.differs: false`, but `drafts --json` returns 11 drafts and all 11 are `published`, which is every file the watch pattern matches outside its ignore list - the eleven original JPEGs. So `run --dry-run` answers `handled: 0`, and the constant classifies that as the ordinary quiet day on the strength of the pattern having matched something, which it did. What has changed is that the quiet is permanent: every cheatsheet added since the API landed is a `sheet.json` committing no raster, per **Paths** under the **New Cheatsheets** conventions, so nothing the recipe can see will arrive again and no later run can tell this state from the quiet day by the test the constant gives. The mechanism to end it exists and **Raster Export and Example Images** records it - `tools/cheatsheet.mjs` writes a publishable render beside its own `sheet.json` precisely because the recipe globs the working tree - so what is missing is a step that produces one and the decision of whose it is. `cross-os-social seed` is not it: seeding marks images handled, which is the opposite of what is wanted
  - Measured again on 2026.11.29 and unchanged in every reading: `doctor` reports the same three routes, the drift check reports `drift.differs: false`, `drafts --json` returns the same 11 drafts all `published`, and `run --dry-run` answers `handled: 0`. The figure the 11-27 line predicted is now plain in the catalog: **59 cheatsheets, of which 11 commit a raster** - the six **JS DOM** sheets added this run commit none, as every sheet since the API has. So this run posted nothing, and so will every run until something renders a sheet beside its own document
  - Settled 2026.12.04 by the operator: every run renders one sheet into `images/` before drafting, and that render is the day's post (**Render one sheet, every run** under `## Social Media Posting` in the constants). `images/` is git-ignored, so no render is ever committed, and the eleven originals stay in `javaScriptArrays/` as the design language's reference. A dry run of the poster over a test render at `images/javascript/general-javascript-overview/values-and-types/sheet.webp` answered `handled: 1`, drafting for all three sites; the test render was removed afterwards
  - From: version.control = null
- [x] The composed sheet halves at the 768px breakpoint, so a tablet gets a smaller sheet than a phone
  - **Issue**: `div.row` in `index.html` is stacked below 768px and a two column flex row at and above it, with the panel column at `flex: 0 1 360px` and a `--space-4` gap. The sheet column therefore loses 392px the moment the row splits, and the sheet is sized by its column. Measured on 2026.12.05 in Chromium over 21 viewport widths from 320 to 1600, one sheet (`javascript/dom/events-and-listeners`) at 1:1 device pixels: 760px gives a 728px sheet and 13.78 page px of code; **768px gives a 344px sheet and 6.51 page px**; 800px gives 376px, 860px gives 436px, 1024px gives 600px, and the sheet does not reach 728px again until about 1150px. Eight pixels of viewport more than halve the drawing, and the whole 768 to 1150 band draws it smaller than the 760px layout does - at 768px smaller even than the 390px phone's 358px. The left column is nearly empty at that width while the sheet is squeezed beside it, which the capture shows. Readings in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.12.05-catalog.txt`, picture in `...-catalog-tablet-768.png`
  - **Issue (what this is not)**: the archived **The sheet's code is too small to read below the 768px breakpoint** measured 1280, 900, 768 and 375 and found a smooth decline, so it never saw the step; its answer, the full size link, is present and works. This is a discontinuity at the breakpoint rather than the sheet being small on a phone, and the full size link does not address a reader who widened the window and watched the sheet shrink
  - **Goal**: make the sheet's drawn width rise with the viewport rather than fall. Either hold the stacked layout until the split can pay for itself - the sheet column only beats the stacked one past about 1150px, so that is where the breakpoint belongs - or let the sheet column keep the full measure and move the panel above it until there is room for both. Keep the single column fallback and the two column row, since `tools/test-page-structure-browser.mjs` asserts both in a real engine, and keep `max-width: min(100%, 900px)` on `div.col div.sheet`
  - **Done when**: a case in `tools/test-page-structure-browser.mjs`, beside the width scans already there, walks the viewport from 320px to 1400px with a sheet chosen and asserts the drawn width of `#curCheatSheet` never decreases as the width increases. It fails today at the 767 to 768 step and passes after the fix
  - From: UI/UX Override - the colour method as it stands
- [x] The accent's thin rules wash into the paper wherever the sheet is drawn small
  - **Issue**: the accent is deliberately under both floors on the sheet's white body - 2.80, 2.01, 1.85, 2.43, 2.28 and 1.54:1 for the six sets - and the record keeps it there so `greenOnWhite` stays live. At 900px that holds, because the shapes are large enough to read as a tint: a 12px divider and rules 3 to 11.25px tall. At the narrow width the same shapes are drawn at a quarter of that and antialiasing lifts them toward the ground they already barely clear. Measured 2026.12.05 at 1:1 device pixels, 390px viewport, sheet 358px: `javascript-dom`'s `rule-lower-left` and `rule-lower-right` draw 28.64 by **1.19px** and raster to `#D8ECFA`, which is **1.21:1** against the white body - the azure is gone. `javascript-elements`' lower rules draw 42.96 by 1.19px as `#5BDDD4` at 1.65:1, and `javascript-statements`' upper rules 19.09 by 1.19px as `#F9C7BA` at 1.51:1. The pair of 1x crops `...-rule-lower-right-desktop-900-1x.png` and `...-rule-lower-right-phone-358-1x.png` is the same shape on the same sheet at the two sizes: a clear azure bar, and a grey hairline. The spine and the divider survive, because they are thick; it is the rules that go. Full readings in `...-2026.12.05-accent.txt`
  - **Goal**: decide what the accent owes a reader at the smallest size the page draws a sheet, and record it in `DESIGN_LANGUAGE.md` beside the choice to keep the accent under the floors on paper, which this does not undo. The cheapest answer is a floor on the drawn thickness rather than on the colour - a rule that would fall under about 2 device px at the narrowest supported width is drawn thicker in the composition, the way the panel's freedom is already narrowed into whole half steps - since raising the accent's contrast on paper would kill the substitution the record wants kept. Whatever is chosen covers all six sets, because all six fail the same way
  - **Done when**: `tools/test-set-composition-bands-browser.mjs`, which already reads the sheets back off a raster, holds every accent shape that crosses the white body to the recorded minimum drawn thickness at the narrow width, and `DESIGN_LANGUAGE.md` records the figure
  - From: UI/UX Override - the colour method as it stands
- [x] `h4` through `h6` take the documentation site's brand green and no size, line height or spacing
  - **Issue**: `docs/docs.css` draws `h1, h2, h3, h4, h5, h6` in `--brand-green` and then sets size, line height and margins for the first three only. The comment above the rule says the deeper levels are included "so a page that grows a deeper heading is drawn the same way", and the archived `heading-element-color` item says the same; the colour is the only thing that is actually the same. Measured 2026.12.05 by injecting one of each level into `docs/index.html`: `h1` 32px, `h2` 24px, `h3` 20px with step margins of 0/16, 32/16 and 24/8 - then `h4` **16px**, `h5` **13.28px**, `h6` **10.72px**, all weight 700, with user agent margins of 21.28, 22.18 and 24.98px, symmetric. So an `h4` would be exactly body size, an `h5` and an `h6` smaller than the 16px prose and smaller than the 14px menu group labels, and all three would sit equidistant from the text above and below instead of belonging to what follows. The contrast is fine at every size - the token is 5.33:1 light and 7.08:1 dark - which is why `tools/test-docs-site.mjs` is green: it holds the pairs and nothing holds the scale. Readings in `...-2026.12.05-docs.txt`
  - **Goal**: give `h4` through `h6` a size, a line height and a margin pair from the same `--space-*` steps `h1` through `h3` use, continuing the scale downward rather than letting the user agent decide - and never below the 16px body size, since a heading smaller than its own prose is not a heading. Record the three new steps under **The documentation site** in `DESIGN_LANGUAGE.md` beside the existing `h2` step, which is where that stylesheet's header says its additions are recorded
  - **Done when**: `node --test tools/test-docs-site.mjs` passes with a case asserting every heading level is at least the body size and that the six sizes descend, and the stylesheet carries no heading level whose size the user agent chooses
  - From: UI/UX Override - the colour method as it stands
- [x] On the dark theme the lead paragraph is the brand green's nearest neighbour, and the stylesheet says it is not
  - **Issue**: `docs/docs.css` records, above the dark block, that the accent "is 30.0 from the green by CIEDE2000 and leaves the headings the only green on the page". Measured 2026.12.05: on dark, `--text-secondary` `#9EBEA7` is hue 152 deg at chroma 17.3 - a green - and it is **18.4** from `--brand-green` `#4CAF50`, nearer than the accent's 30.0. It draws `p.lead` and the page footer, and `p.lead` sits directly under every `h1`, so the first two things a reader meets on each of the thirteen pages are a saturated green heading and a desaturated green paragraph. On light the mirror does not hold: `--text-secondary` is `#414566`, hue 290 deg, a violet-blue 39.1 away, and there the accent at 24.2 is the nearest neighbour as the note claims. The two themes therefore order their neighbours differently, which the record does not say. Nothing fails a floor - `#9EBEA7` is 9.57:1 on the dark page - so this is the method's own claim rather than a contrast fault. Picture in `...-2026.12.05-docs-dark-1280.png`
  - **Goal**: settle which it is and make the file say it. Either move the dark `--text-secondary` off the green hue so the headings really are the only green there, keeping it above the 4.5:1 it clears today and leaving the light value alone; or keep it and correct the note to say the page carries two greens on dark, a saturated one for headings and a quiet one for the lead, with the measured distance between them. Record whichever under **The documentation site** in `DESIGN_LANGUAGE.md`
  - **Done when**: the figure in the stylesheet's comment is one a reader can reproduce from the tokens beside it, and `tools/test-docs-site.mjs` carries a case for `--text-secondary` on `--page` in both themes, which it does not today
  - From: UI/UX Override - the colour method as it stands
- [x] `readableInk` substitutes in no sheet in the catalog, so the path the record describes is unexercised
  - **Issue**: `api/cheatsheet/contrast.mjs` documents `readableInk` as what turns the sheets' green into `greenOnWhite` "on a light ground", and `compose.mjs` calls it for every run it draws. Composing all 63 catalog sheets on 2026.12.05 gives **0 repaint notes and 0 runs of any set's accent asked for on the white ground**: the runs that land on paper are the title, subtitle and lead-in in the `heading` ink and the follow-line in the ground colour, and none of them is the accent. The colour itself is alive - 24 runs of `greenOnWhite` are drawn on paper, all of them in the four `markdown-writing` sheets - but they get there because `markdownInks` in `api/cheatsheet/markdown.mjs` names `colors.greenOnWhite` directly for inline code and the list markers, not through the substitution. So `tools/test-composition-algorithm.mjs` and `tools/test-set-compositions.mjs` pin the function with direct calls while no composed sheet reaches it, and a change to which runs land on paper would move silently in either direction. Readings in `...-2026.12.05-paper.txt`
  - **Goal**: say in `contrast.mjs` and in the `greenOnWhite` paragraph of `DESIGN_LANGUAGE.md` what is actually true today - that the colour reaches paper through `markdownInks` and that `readableInk` is the guard for a set that puts its accent on the white body, which none does yet - so the next set's author knows which of the two they are relying on. Then hold it: compose a document that does put the accent on paper and assert both the repaint note and the substituted ink, so the guard is covered by a sheet rather than by a bare call
  - **Done when**: a case in `tools/test-set-compositions.mjs` composes such a document and asserts the note names the two colours, and neither file describes a route no sheet takes without saying so
  - From: UI/UX Override - the colour method as it stands
- [x] Send a publishable render to `images/<id>/sheet.<ext>` by default, rather than beside its `sheet.json`
  - **Issue**: since 2026.12.04 every run renders one sheet into the git-ignored `images/` for the social recipe, passing `--out` to `tools/cheatsheet.mjs` (**Render one sheet, every run** under `## Social Media Posting` in the constants). Without `--out`, the tool's own rule still sends a publishable render beside its `sheet.json`, untracked and outside `.gitignore`, where the recipe would draft the same sheet a second time under another path
  - **Goal**: the destination rule, the header comment that explains it, `--help`, the cases in `tools/test-cheatsheet-cli.mjs` that pin it, and what `CONTRIBUTING.md` and this section say about where a render lands all name `images/<id>/`. The reserved `sheet.*` names in a cheatsheet folder stay reserved. An unpublishable render still goes to `.tmp/`
  - **Done when**: `node tools/cheatsheet.mjs --generate <id> --format webp --dry-run --json` reports `images/<id>/sheet.webp` as `wouldWrite`, and the suite passes
  - From: Raster Export and Example Images
- [x] Add the **JS Versions** cheatsheet at `javascript/versions/`, `kind: read`
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - A version comparison is a table rather than a runnable script, which is why it reads rather than runs
  - From: New Cheatsheets `->` JavaScript
- [x] Propose 5 new JavaScript cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] A `read` sheet's payload reaches no reader, and in `javascript` that now stands two sheets beside thirty-two that run with nothing on the page to tell them apart
  - **Issue**: `selectExample` in `index.html` branches on `run` and on `embed` and on nothing else, so for `kind: "read"` it injects no script, frames no demo, and through `showConsoleGuidance(entry.kind === "run")` hides the three console lines. The payload `cheatsheets.json` carries for all eighteen `read` sheets is fetched by nothing - `payload` appears six times in `index.html`, every one of them inside those two branches. Measured 2026.12.07 at 1400x1000 and 390x844, collecting every visible run of page text for one sheet of each kind: a `read` sheet differs from a `run` sheet by **four absences and no additions**, and is **identical to an `embed` sheet** but for the frame. So the only thing the page says about these two is nothing. Both `.js` files open with a comment that says it - `// ES5 on the left of each pair, ES2015 on the right. Read rather than run` - but that comment is in the payload and not in the sheet's `code`, so it reaches neither the page nor the graphic. The comment added to `tools/test-example-selection.mjs` this turn states the opposite, that "the page shows the source instead of running it". Readings in `test-results/ui-ux-tester.agent/ui-ux-tester.2026.12.07-readrun.txt`
  - **Issue (what this is not)**: not new, and not these two sheets' fault. Sixteen `read` sheets shipped before this turn - every **General HTML/CSS Overview** sheet and all four markdown sheets - and the page has ignored their payloads since the first of them landed. What is new is the company they keep: those sixteen carry `.html`, `.css` and `.md` payloads nobody expects to execute, while these two carry `.js` in a dropdown where thirty-two other `.js` sheets run and say so in three lines of their own
  - **Goal**: give `read` a surface, the way 2026.10.27 gave `embed` one. `### What the Page Does With a Payload` records that the page "ignored every other kind, which was right while `run` was the only kind committed and stopped being right" when a second kind landed; the same sentence is owed to the third, and that section's "nothing is outstanding" closes with it. The fuller answer is to fetch the payload and show it as escaped source under the sheet; the smallest honest one is a line that says this sheet is read rather than run, shown from `kind` the way the console lines already are. Record what a `read` payload may rely on in `CONTRIBUTING.md` beside what an `embed` demo may
  - **Done when**: `tools/test-example-selection.mjs` holds the destination and the teardown for a `read` payload as it already holds both for `run` and for `embed`, and a case asserts the page shows something for `read` that it shows for neither of the other two - so "the page ignores this kind" fails rather than passing in silence. The comment added this turn either describes what the page does or comes out
  - From: UI/UX Override - the eighth set composition on screen
- [x] The eighth composition's ground reads as a brown, and its record says it reads as a dark warm neutral
  - **Issue**: `EIGHTH_LANGUAGE` in `api/cheatsheet/compositions.mjs` holds the umber "at a sixth of full saturation and a lightness of 14, where it reads as a dark warm neutral rather than as a brown", and names the fifth composition's graphite as the only other ground that is a neutral rather than a colour. The catalog's own figures do not put the two together. Measured 2026.12.07: `#30220B` is L\* 14.4 at **chroma 17.1**, hue 78 deg - **2.30x the graphite `#1B1F29`'s 7.4**, and level with `javascript-dom`'s navy at 18.9 and `markdown-writing`'s pine at 18.5, both of which the record treats as colours. Against the grey of its own lightness it stands **17.08** by CIE76 where the graphite stands 7.41. The rendered page agrees at both widths: the masthead and the code panel read as dark chocolate, not as a warm grey. The record's other claim is sound and worth keeping - it is the catalog's only warm ground, every other sitting between hue 150 and 297 deg. Readings in `...-2026.12.07-grounds.txt`, pictures in `...-es2015-wide-900.png` and `...-yearly-wide-900.png`
  - **Goal**: settle which of the two it is and make the record say that. Either bring the chroma down toward the graphite's, which is what "a dark warm neutral" means and what a sixth of full saturation at L\* 14 does not give; or keep the umber - it is a good ground, it carries every pairing above 4.5:1, and the warm note is the point of the set - and write it down as the catalog's first warm **colour** rather than as its second neutral, with the chroma beside the graphite's so the next set's author can see where the line sits. Record whichever under this composition's entry in `DESIGN_LANGUAGE.md`
  - **Done when**: the sentence in `compositions.mjs` and the record in `DESIGN_LANGUAGE.md` state a figure a reader can reproduce from the colour written beside it, and `tools/test-set-compositions.mjs` - which already holds every colour and every ratio of that record against the file - holds the chroma that decides it
  - From: UI/UX Override - the eighth set composition on screen
- [x] The run the eighth composition puts at the top of its scale is drawn on neither of its sheets
  - **Issue**: `EIGHTH_FACTORS` leads with `followLine: 1.375`, 154 px of cap, and the header above it makes that the whole treatment - "the three display runs therefore come down together and the one that stays at the artwork's own figure is the follow line" - with the title last at 126. `EIGHTH_FOLLOW_LINE_INSET` then moves the one inset this composition moves, six steps to four, for the stated reason that at 154 the tagline would overrun its region and "a composed set must compose with nothing stepped down". Neither figure is drawn. `compose.mjs` draws the follow line as text only where `brandModes.footer === "drawn"`, and the brand strip places on both sheets, so the foot carries `footer-lockup`, a 3312x336 raster in a fixed slot that no cap and no inset touches. Read off the page 2026.12.07 at both widths, the drawn display runs are wordmark 140, title 126, subtitle 112, lead-in 112, and `follow-line` is absent from the DOM of both sheets. What is left is the **flattest head of the eight** - a title-to-subtitle step of **1.125** against 1.250 at the next narrowest and 1.750 at the widest - three lines in one colour at one weight, so the title reads as the first line of a paragraph rather than as the sheet's name. Readings in `...-2026.12.07-heads.txt`, picture in `...-es2015-head-crop.png`
  - **Issue (what this is not)**: not this set's bug alone. Every composition records a `followLine` cap and none of the eight draws one, because every sheet places the strip. It is this set's problem because this is the first composition whose other three runs were sized **from** it
  - **Goal**: either give the title back a step that does its job on a sheet where nothing at the foot leads it, or record plainly that `followLine` is a slot the brand strip usually fills and that its cap governs only a sheet drawn without that strip - and then justify the 126 title on its own terms. The second is the smaller change and the more honest one, and it also settles whether `EIGHTH_FOLLOW_LINE_INSET` is worth keeping, since the inset it moves is the one the absent run would have used
  - **Done when**: a case in `tools/test-set-compositions.mjs` composes one sheet per composition and asserts every display run the record carries either appears in the output or is named in the record as a slot the brand asset fills, so a cap no sheet draws can no longer sit in a scale unremarked
  - From: UI/UX Override - the eighth set composition on screen
- [x] Thin over thick is 20 px against 24, which the page draws as a matched pair at every width it draws
  - **Issue**: `EIGHTH_BAR`'s record makes the inversion a treatment - "the artwork's direction inverted, which no composition before this one does", "the weight gathers below the title rather than above it". The artwork's pair is 45 over 20, a ratio of 2.25. This pair is 20 over 24, a ratio of 1.2, and the page draws a 3600 px sheet into a 898 px column at the wide layout and a 356 px one at phone width. Measured 2026.12.07 by scanning the left flank row by row rather than computing the offset: at the wide layout the upper bar gives **four** rows of `#A99BF2` and the lower **five**; at phone width and 1x it is **one** row against **two**, at 2x three against four, at 3x five against six. A one row difference is not a direction. Two further things the scan shows and the record does not: the upper bar sits flush on the masthead's own bottom edge at y 432 with no paper between them, so it reads as the dark band's lower lip rather than as the title's upper bracket - the flank crop shows the three periwinkle marks of the left edge stepping into the rail - and at phone width and 1x the row above that bar is a 50/50 blend with the masthead at `#7B707D`, a grey. Readings in `...-2026.12.07-bars.txt`, pictures in `...-es2015-flank-crop.png` and `...-es2015-head-crop.png`
  - **Issue (what this is not)**: not the washout the 2026.12.05 override raised, and not a regression of its fix. Both bars still carry the accent at every width and density tested - the question that override asked is answered, and `FLOORS.accentOnPaper` is why the thin one survives at all. This is about the pair reading as a pair
  - **Goal**: decide what a bar pair has to differ by before the record may call it a direction, given the widths this page actually draws, and either widen the gap here - the sixth composition's 24 over 20 is the same two figures the other way round and reads the same - or drop the inversion from the record and describe the pair as the matched one it draws as. Whichever, say in `DESIGN_LANGUAGE.md` what the upper bar's abutting the masthead does to the bracket, since that is a property of placing the title half a step into its band and will recur in the next composition that does it
  - **Done when**: `DESIGN_LANGUAGE.md` records the minimum difference and `tools/test-set-composition-bands-browser.mjs`, which already rasters every flanking bar at the narrow width, holds each set's pair to it
  - From: UI/UX Override - the eighth set composition on screen
- [x] The source listing scrolls in both axes and no keyboard can reach it in Safari
  - **Issue**: `#sheetSourcePre` in `index.html` is a scroll container in both axes and carries no `tabindex`, so WebKit never puts it in the tab order. Read on the served page at 390x844 with Playwright 1.62.1 on `javascript/versions/es2015-and-what-it-replaced`: chromium and firefox both land on it with Tab, webkit cycles `#category`, `#example`, body and never reaches it. Setting `tabindex="0"` on that element at run time, changing nothing on disk, puts it in webkit's order on the Tab after `#example` and two ArrowDown presses then scroll the listing. Without it a reader with no pointer gets 39 of the payload's 81 lines and 46 of its 79 columns at 390x844, and 31 of 81 lines at 1400x1000. `docs/docs.css` settled the same question for `.table-scroll` on 2026.11.13, in a comment naming this engine and this reason; `index.html` carries no `tabindex` anywhere
  - **Goal**: Resolve to [source-listing-keyboard-reach.prompt.md](.claude/prompts/source-listing-keyboard-reach.prompt.md)
  - From: UI/UX Override - a read sheet's source listed
- [x] `openPage` waits on the catalog by the clock, so a loaded machine reports a timeout rather than what the page did
  - **Issue**: observed 2026.12.09 while verifying `1.0.0-alpha.1.24.1`. `the console guidance follows the selected cheatsheet's kind` failed at 30052.67 ms on the `waitForSelector('html[data-catalog="ready"]')` that closes `openPage` - a timeout, not an assertion - and `tools/test-example-selection.mjs` passed 69 of 69 twice either side of it, once minutes before and once immediately after. Neither the page nor this run's change is implicated: that case sits at line 1198 and the two engine cases added this run at line 2104, so it ran and failed some 900 lines before any of them, and `index.html` was byte-identical to the main call's version throughout. What the machine was carrying is the likely cause - three browser engines' worth of hand verification alongside the suite. `openPage` has 39 call sites in the file and passes no `timeout`, so most of its 44 browser cases rest on Playwright's default 30s ceiling and report a bare `TimeoutError` with the page's own state never read, which is a red suite nobody can reproduce and nothing to read when it happens. This is the shape `Size the accent-arrival wait against a loaded machine rather than an idle one` closed for `tools/test-sheet-accent-arrival-browser.mjs`, where the remedy was a named wait plus a catch that reads `documentElement.dataset.catalog` and the category options back before failing. This file never took it, so the one most exposed to suite contention is the one that says least when it loses
  - **Goal**: Give `openPage` what `tools/test-sheet-accent-arrival-browser.mjs` line 278 already has - keep the wait, and on a timeout read the catalog state back and fail with it, so a page that never arrives is told apart from a machine that was busy. A bare raise of the ceiling is what that item turned down. Four waits in this file carry the idiom, at lines 593, 1105, 2033 and 2187; the last two are the engine cases added this run and follow the file's existing shape, so they want the same treatment rather than a second one
  - From: UI/UX Override - the listing's keyboard reach
- [x] Define the helper's single entry point: a source - a URL or raw data - and a requested output, returning a cheatsheet document
  - From: AI Helper API
- [x] Fetch and extract readable content from a URL, and accept raw text, HTML and JSON as the same source type
  - From: AI Helper API
- [x] Reduce an extracted source to the cheatsheet document model, so the helper's output is the API's input and nothing skips the model
  - From: AI Helper API
- [x] Build the plugin the helper calls, exclusive to this tool, exposing the document, theme and layout models
  - From: AI Helper API
- [x] Generate a composed SVG as the first supported output, the shortest path from a source to something a reader can see
  - A media file is a render of that SVG rather than a separate output, so the helper produces one thing and the export route turns it into the rest
  - From: AI Helper API
- [x] Validate every generated document before rendering, so a malformed generation fails at the model rather than inside a renderer
  - Validation has to know the limits the design language and the package set, or a generated document can ask for what the renderer draws wrongly: an elliptical arc in path data, which the package draws as nonsense rather than refusing, and a paint its SVG writer passes through unread. The package draws gradients and effects now and the design language allows none, so the validator refuses those on the language's authority
  - From: AI Helper API
- [x] Cache a fetched source by URL so repeated generations do not refetch it
  - From: AI Helper API
- [x] State in the documentation what the helper does not do: it composes what the source carries, and does not invent reference content
  - From: AI Helper API
- [x] Cover the helper with tests driven by recorded fixtures rather than live network calls
  - From: AI Helper API
- [x] Generate a single webpage from the same document, once the media file output is settled
  - From: AI Helper API
- [x] Generate a new section for an existing website, reusing the scripted tool's insertion points rather than a second mechanism
  - From: AI Helper API
- [x] Generate a whole new site from one source, as the largest of the four outputs
  - From: AI Helper API
- [x] Add the **JS Async** cheatsheet at `javascript/async/`, `kind: run`
  - Create `4` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - The one subject the eleven groups leave a reader without: a promise, `await`, work done at the same time, and a call given up on
  - From: New Cheatsheets `->` JavaScript
- [x] Add the **JS Collections** cheatsheet at `javascript/collections/`, `kind: run`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - `Map` and `Set` against the plain object and the array **JS Objects** and **Arrays** already cover, so each sheet says which to reach for rather than restating either
  - From: New Cheatsheets `->` JavaScript
- [x] Decide what becomes of the audit of whether `## Code Reviews` predicts a multi-phase turn's review level
  - **Issue**: `.claude/agent-note.md` carried a check, written 11.14.2026, asking whether this repository's `## Code Reviews` block lets a person derive the level a turn occupying two or more phases is reviewed at. It could only be answered by a turn whose code review report named more than one phase, and in 31 days two turns came close and neither settled it: 11-14-26 was recorded as the baseline, before the automation tool's own documentation was corrected, and 11-28-26 named two phases that were alternatives for one phase rather than two the turn occupied, which the note itself says is not the pass. `Attempts` stood at 0 throughout, because the check never failed, it simply never got an answer. `node notes.mjs --stale .` named it on 12-15-26 at 31 days, past the tool's 30-day agent-note limit, so this run closed the section without carrying out its check, as a stale section is closed, and deleted it from `.claude/agent-note.md`
  - **Goal**: The operator decides between three endings, since a run may not edit `.claude/constants.md` and the thing being audited is in the automation tool rather than here. Close it as answered, on the ground that the documentation fix of 11-14-26 landed and the mechanic held on both turns that read it. Or re-open it as a fresh agent note with a weaker pass condition, one a turn of the 11-28-26 shape would satisfy, so it can close inside 30 days. Or leave it closed and name the `User Notes` phase in `## Code Reviews` instead, which is the one step that would make every phase's level derivable without an audit at all; that step is queued in the automation tool's own `TODO.md` and is the operator's
  - **Ending**: the first - closed as answered, on 2026.12.16, and recorded under `## Repository Records`. The mechanic is derivable without an observation, and the observation the audit waited for had a base rate of zero across the 25 reviews on record. The third ending's one step stays the operator's, because a run never edits a constants file
  - From: version.control = null
- [x] Add the **JS Classes** cheatsheet at `javascript/classes/`, `kind: run`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Fields, private members and `static` on one sheet, `extends` and `super` on another, and what `instanceof` answers on the third. **JS Objects** holds the object model, so nothing here repeats a descriptor
  - From: New Cheatsheets `->` JavaScript
- [x] Add the **JS Regular Expressions** cheatsheet at `javascript/regular-expressions/`, `kind: run`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Every example logs what it matched, so `tools/test-example-comments.mjs` holds the claim a pattern makes
  - From: New Cheatsheets `->` JavaScript
- [x] Add the **JS Modules** cheatsheet at `javascript/modules/`, `kind: read`
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - `import` and `export` cannot run in the page's sandbox, so these read as **JS Versions** does: a declared `"kind": "read"` over a `.js` payload the page shows
  - From: New Cheatsheets `->` JavaScript
- [x] The example list offers the catalog's fourteen JavaScript groups as one flat run of 59 options
  - **Issue**: `buildDropdowns` in `index.html` makes one `optgroup` per **category** and appends every sheet of it as a plain `option`, so the only heading `#example` ever shows a reader is the category's own title. Read off the served page at 1400x1000 and at 390x844 on 2026.12.17: three groups, `JavaScript` with 59 options, `HTML/CSS` with 17 and `Writing Markdown` with 4, and nothing at all between `Choosing a Collection` and `Fields and Statics` where the twelfth group starts. The catalog records the grouping and the page drops it - `tools/build-manifest.mjs:700` writes a `groupTitle` on every entry, 76 of the 80 carry one and they name 17 distinct groups, 14 of them in JavaScript - and `index.html` reads `groupTitle` zero times. Nothing else reads it either: the only other mention in the repository is `tools/test-build-manifest.mjs:226`, asserting the builder wrote it. What survives is the option *order*, which `a category's groups are offered whole, one after another` in `tools/test-example-selection.mjs` holds, so a reader can tell where one group ends only by recognizing the titles. This predates the tenth set - the eleven JavaScript groups before it were as invisible - so nothing regressed; what changed is the depth, 51 options to 59, and the list takes a new group every release or two
  - **Goal**: Draw the groups the catalog already records. `optgroup` does not nest, so the per-category group becomes one `optgroup` per group, labelled from `groupTitle` and keeping `dataset.category` so `selectCheatsheet` hides by category exactly as it does now. The four `markdown` entries carry no `group` at all, so they need one in their `meta.json` first or that category draws an `optgroup` labelled `undefined` - `tools/build-manifest.mjs:700` falls back to `sheet.group`, which is absent there too. Pin it in `tools/test-example-selection.mjs` beside the ordering case: every option is offered under the `groupTitle` its manifest entry names, and the number of groups drawn for a category equals the number of distinct `groupTitle`s it holds, 14 for JavaScript and 3 for HTML/CSS
  - From: UI/UX Override - the tenth set on the page
- [x] Nothing holds a composition's upper bar clear of the masthead band, so the tenth set's whole step of paper is unpinned
  - **Issue**: **The bars flanking the title, and what a pair has to differ by** in `DESIGN_LANGUAGE.md` records that a bar flush on the dark band reads as that band's lower lip rather than as the title's upper bracket, names `javascript-statements`, `javascript-dom` and `javascript-versions` as the three sets that draw it that way deliberately, and closes by saying the next composition to place a title half a step in will meet it again. `javascript-classes` is the composition that answered it: it insets the stack two whole steps and leaves 48 px of paper over the upper bar, measured on 2026.12.17 as 11 unbroken rows of `#FFFFFF` across the bar's own columns at the page's 898 px rendering and 4 at the phone's 356 px. No case asserts any of it. `tools/test-set-composition-bands-browser.mjs` holds every pair to the 12 px weight floor and to its record's wording, and the case above it in the same file holds the masthead lockup's ink inside the band - so the band's bottom edge is read and the bar's top edge is read, and the gap between the two is the one figure nothing reads. Measured across the catalog it is a figure per set and not a constant: the recorded composition leaves 4 px, `javascript-general` and `javascript-elements` a half step, `javascript-async` a quarter, the three named above nothing, `javascript-classes` a whole step, and `markdown-writing` draws no upper bar. So a later edit to `TENTH_HEADING.y` or to the stack's inset would move this set into the flush group and leave its record saying the opposite, with nothing failing
  - **Goal**: Add a case to `tools/test-set-composition-bands-browser.mjs` asserting each set's clearance between the masthead band's bottom and the upper bar's top against a table of the figures above, the way `the plate meets the spine above it with no paper between` in `tools/test-sheet-footer-browser.mjs` asserts the footer's own seam. A set whose record claims paper over the bar is read in the raster as well as in the arithmetic - every row between the two edges white across the bar's columns, counted between `Math.ceil` of the band's exact bottom and `Math.floor` of the bar's exact top, since rounding either to the nearest row starts the scan on the blend and reports a zero that belongs to the scan. A working implementation of that scan, and the readings above, are in `test-results/ui-ux-tester.agent/`, stamped `ui-ux-tester.2026.12.17-`
  - From: UI/UX Override - the tenth set on the page
- [x] Add the **Master Cheatsheet: JavaScript** at `javascript/master/`, `kind: none`, carrying the imperative takeaways from every sibling in this section
  - Graphic: `sheet.json` required, composed through the API
  - From: New Cheatsheets `->` JavaScript
- [x] `interactive-html`: Let a cheatsheet of any kind carry controls a reader can operate
  - **Issue**: Only an `embed` cheatsheet gets interactive HTML. `tools/build-manifest.mjs` records `demoEntry` for any folder holding `demo/index.html`, and `detectPayload` deliberately allows a `run` folder to carry one, but `index.html` frames a demo only where the manifest `kind` is `embed`, so a runnable or readable sheet can ship controls that the page never shows. Choosing `embed` to get them gives up the payload: `buildSheets` sets `payload` to `demo/index.html` for `embed` and to the script or source file only for `run` and `read`, so a sheet is interactive or runnable and never both. Each of the fifteen demos is also hand written, repeating the site palette in its own `:root` block rather than taking the ground, accent and syntax inks of the set composition its sheet is drawn in.
  - **Goal**: The page frames `demo/index.html` whenever the manifest carries `demoEntry`, whatever the kind, so a `run` sheet shows its console output and its controls and a `read` sheet shows its source and its controls, with the existing `sandbox="allow-scripts allow-forms"` grant and the existing teardown unchanged. A demo takes its colours from its sheet's set composition rather than hard coding them, so controls read as part of the sheet they illustrate. `tools/build-manifest.mjs` stops treating a `demo/` folder as proof of `embed` and lets a declared `run` or `read` stand beside one, the way a declared `read` already stands over a `.js` payload.
  - **Done when**: `tools/test-example-selection.mjs` carries a case for a `run` sheet with a demo folder that asserts both the injected payload and the framed demo, and `tools/test-demo-pages-browser.mjs` presses that demo's controls through the frame as it does the fifteen already there.
  - **Evidence**: `.user-feedback/img/interactive-html.png` (local only; a worked example of the shape wanted, a panel of sliders and a select beside a figure that changes as they move, with a button that reports what the figure now is)
  - From: Cheatsheet Catalog `->` What the Page Does With a Payload
- [x] **Chart Beside Controls**: `interactive-composition-with-dynamic-chart`: Let a chart beside a cheatsheet's controls redraw as the reader moves them
  - **Issue**: Nothing composed by the API ever changes after it is drawn. `composeSheet` returns one SVG for one document, and the page inserts it once per selection, so a figure that illustrates a concept can only show one state of it. A demo framed under the sheet has no way to reach the composed graphic either: the frame is sandboxed with no origin of its own, and the page's only contract with it is the grant it was inserted under.
  - **Goal**: A cheatsheet may place a composed chart next to its controls, and moving a control redraws the chart from the values the control now holds, so a reader sees the concept and the data at once. The chart is a composed element drawn through the API's own builders, so it carries the sheet's set composition, and the page passes the demo's values to it over a narrow, named channel rather than by giving the frame access to the document. The channel carries values only, so a demo still cannot reach the page.
  - **Done when**: A sheet carrying a chart and controls redraws the chart when a control is pressed, held by a browser case in `tools/test-demo-pages-browser.mjs` that reads a plotted point's position before and after moving a slider, and `tools/test-example-selection.mjs` asserts the channel is torn down with the frame on the next selection.
  - **Evidence**: `.user-feedback/gif/interactive-composition-with-dynamic-chart.gif` (local only; a scatter chart on the left and two sliders on the right, the plotted point moving across the chart as each slider is dragged, and a reset returning both; frames under `.user-feedback/frames/interactive-composition-with-dynamic-chart/`)
  - From: Cheatsheet Catalog `->` What the Page Does With a Payload
- [x] Chart Beside Controls 1 - at 390x844 the chart and the slider that moves it do not fit one screen together
  - **Issue**: The chart answers its controls at both widths - the dot moves, the corner reading follows, a reset returns both - but at 390x844 a reader cannot watch it happen. The pair stacks frame first, chart second, and `div.demo iframe` is a fixed 832px there while this demo's own content fills 583px, so 247px of empty ground sits between the controls and the chart. The **Base** slider's top is 599px above the chart's top edge in an 844px viewport. One scroll position holds both and holds them badly: the slider pinned to y 0 with its "Base" label clipped by the viewport's edge, 245px of the chart's 269 on screen, the dot at y 809 of 844 and both axis captions below the fold; scrolled far enough to raise those captions the slider is at y -32 and gone. A device's browser chrome takes another 60px to 100px of the 844, so on a phone that position does not exist. Measured on `javascript/math/powers-and-logs`; `ui-ux-tester.2026.12.19-phone-chart-and-control-best.png` is the picture. At 1400x1000 the pair is correct - frame 638x672 left, chart 638x479 right, the whole chart on screen with the slider. The fixed frame height is not this turn's doing and every demo in the catalog leaves some of it empty, from 111px to 362px at that width with these two at 253px and 247px; what is new is that something now sits below the band and has to be read with what is above it
  - **Goal**: Resolve to [chart-beside-controls-phone-fold.prompt.md](.claude/prompts/chart-beside-controls-phone-fold.prompt.md)
  - From: Cheatsheet Catalog `->` What the Page Does With a Payload
- [x] **Subtitle Step**: The eleventh composition draws the sheet's subtitle and the standing tagline in one face and one ink
  - **Issue**: On `javascript/master` the sheet's own subtitle, "Fourteen subjects, one rule each", and the brand lead-in, "Starting Point for Practical Use:", are both drawn at a 155.8px face in `#31272F`, stacked with 4px between their glyph boxes. Nothing is wrong with the spacing - `GAP_BELOW` sets it to clear the descender and it does - but with no difference of cap, weight or ink to separate them the two read as one two-line sentence, and a reader cannot tell the line that belongs to this sheet from the line that is on every sheet in the catalog. Both runs land on `ANCHOR_CAP` by consequence rather than by choice: `ELEVENTH_FACTORS` sets `leadIn: 1` and `ELEVENTH_STACK` takes the subtitle from `ANCHOR_CAP` directly, so neither is written down as a decision the way the title's 1.375 is. Not introduced this turn - `javascript-elements`, drawn 2026.11.24, is identical on all three counts - but the first composition is not, setting a 148.8px subtitle against a 155.8px lead-in with 37.6px between, so the language already knows how to draw the distinction and two compositions have since dropped it
  - **Goal**: Decide whether the two runs should be told apart, and if so give the lead-in a treatment the subtitle does not share in both the eleventh composition and the fourth - a step down in cap, a lighter weight, or the paper the first composition leaves - writing the subtitle's own factor into `ELEVENTH_FACTORS` rather than leaving it implied, and recording the figure chosen in each composition's entry in `DESIGN_LANGUAGE.md` the way the other type decisions are recorded
  - From: UI/UX Override - the chart and its control at the phone width
- [x] Subtitle Step 1 - the step is drawn and the pair still reads as one sentence
  - **Issue**: The fourth and the eleventh compositions now set the sheet's own subtitle at a 119 px cap against the lead-in's 112, and a reader still cannot tell the two apart. Read off the raster at 1:1: on `javascript/master` the subtitle is 165.508 px with ink at y 746..899 and the lead-in 155.772 px at y 932..1078; on `javascript/elements/creating-and-inserting`, 165.508 px at y 796..938 against 155.772 px at y 982..1128. Both runs are one family, one weight and one ink on both sheets, so the only thing that moved is 7 px of 112 - **6.25%**, which is 1.75 px in the page's own 900 px box, 0.58 px three to a row of it, and 0.25 px on an Instagram thumbnail at a 390 px phone. Placed directly above the pre-change render of the same sheet the step is just visible; on a sheet met on its own it is not, and three to a row before and after are indistinguishable. Against `javascript/dom/events-and-listeners`, which did not move, the pair reads no differently at all. What separates the two runs on every sheet, moved and unmoved alike, is position - the subtitle is centred and the lead-in starts at a fixed left, so the lead-in's first glyph sits 217 px (eleventh), 175 px (fourth) or 317 px (control) left of the subtitle's - and this change did not touch it. The band's foot is not the problem: the lead-in's descender clears the code band by 25 px and 23 px against the control's 40 px, which is about two and a half of its own stroke widths of air, even across the measure and touching nothing. All eight sheets in the two compositions draw the step, so `displayCap` shrank none of them
  - **Goal**: Resolve to [subtitle-step-below-threshold.prompt.md](.claude/prompts/subtitle-step-below-threshold.prompt.md)
  - From: UI/UX Override - the chart and its control at the phone width
- [x] Add the **Google Maps APIs** cheatsheet at `html-css/html-apis/google-maps-apis/`, `kind: embed`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - The demo must not ship an API key. Show the call shapes and let a reader supply their own
  - From: New Cheatsheets `->` HTML/CSS
- [x] Propose 4 new API cheatsheet ideas and queue one item per accepted idea
  - Graphic: each accepted idea carries its own `sheet.json`, composed through the API
  - From: New Cheatsheets `->` HTML/CSS
- [x] A capped log panel hides the end of what a press wrote, and says nothing about it
  - **Issue**: The three Google Maps demos are the first since `element-observers` to cap the log panel - `max-height: 9rem` on the embed and the geocoding, `10rem` on the markers, where the other sixteen demos in the catalog let it grow - and the cap takes the last lines off a press without drawing a cue. Read inside the page's own frame on 2026.12.22. **The embed's `Show the iframe` is the case the width does not explain**: at the wide layout the frame is 1292 by 672, the panel is 1240px across, nothing wraps, and the listing is ten lines in a box that holds six and a half - so `referrerpolicy`, `title`, `src="...the address above..."` and `></iframe>` sit below the fold, 80px of 248px, while roughly 150px of frame is empty directly beneath the panel. The control is named for showing the tag and `src` is the attribute the sheet is about. At 390x844, where the frame is 358 by 832, the same press hides 125px of 293px and three more presses lose their closing line: **Load the libraries** hides "the key is in the page's own bootstrap script, not in any call", **Show the request** hides "a server holding the key keeps it out of the page altogether", and **What a refusal looks like** hides "the library rejects on the last two, so one catch covers both" - in each case the line that answers the control. Nothing is lost: `overflow: auto` scrolls and a wheel reaches every hidden pixel. What is missing is the cue - headed desktop Chromium draws a 15px classic scrollbar, but headless and every phone engine draw overlay scrollbars, measured at a 0px gutter, so at the phone width the only signal is whatever sliver of the next line shows, and where that line begins with indentation, as the embed's does, nothing shows at all. Both documents fit their box with room to spare, 27px narrow and 39px wide, so the frame is not what is short
  - **Goal**: Resolve to [capped-log-panel-hides-its-answer.prompt.md](.claude/prompts/capped-log-panel-hides-its-answer.prompt.md)
  - From: UI/UX Override - the three maps demos on the page
- [x] Hold the scroll cue's four layers to what they are drawn in, not only to
  which of them scrolls
  - **Issue**: `tools/test-demo-pages-browser.mjs` reads the cue off
    `background-attachment` alone, and `advertised` is true for any value
    carrying `local` beside one other. Three ways of losing the drawn band keep
    that value intact: a band written in `var(--ground)` instead of `var(--edge)`
    paints nothing a reader can see, a band whose size falls to the border's own
    `1px` reads as the border it sits against, and the covers listed after the
    bands rather than before them pins a band at both edges at every scroll
    position, which is the state the stylesheet's own comment warns of. The file
    says a pixel comparison was left out so a palette change could not fail the
    suite, and that reason holds - none of the three needs one
  - **Goal**: assert the recipe off the computed style instead, which is
    palette-independent: the two `local` layers resolve to the panel's own
    `background-color`, the two pinned layers to its `border-top-color`, the
    pinned layers are listed after the local ones in `background-image`, each
    pinned layer's `background-size` height is greater than `border-top-width`,
    and the contrast between `border-top-color` and `background-color` clears
    the 3:1 floor `tools/test-contrast.mjs` already holds a non-text mark to.
    Verified by hand on 2026.12.23 against the rendered pixels of all four
    panels, in `index.html`'s own frame at both widths: the bands measured 12 to
    13px at 5.3:1 on the twelfth composition's oxblood and 9.8:1 on
    `element-observers`, drawn at exactly the edge with content past it and at
    neither edge without, so the computed-style recipe above is what those
    pixels came from
  - From: UI/UX Override - the scroll cue the four capped panels draw
- [x] Derive `runs.followLine.inkTop` from the baseline and the cap in the ninth
  and the eleventh compositions, as the third and the twelfth already do
  - **Issue**: `language.mjs` documents `baseline` as `inkTop + cap`, and both
    `NINTH_LANGUAGE` and `ELEVENTH_LANGUAGE` take `inkTop` straight from
    `SHEET_LANGUAGE.runs.followLine.inkTop` (3325, which is the artwork's 3479
    less its 154) while setting the run's own cap at 126 and 140. So each records
    an ink top 28 and 14 px above where its own cap puts it. Nothing draws the
    run - the footer strip replaces it on every route a reader meets, per **A
    `followLine` cap is the drawn route's figure, not the sheet's** - so no sheet
    is wrong today, and that is exactly why it went unnoticed
  - **Goal**: write both as `SHEET_LANGUAGE.runs.followLine.baseline - <SCALE>.followLine.cap`,
    the form `THIRD_LANGUAGE` and `TWELFTH_LANGUAGE` use, and add a case to
    `tools/test-set-compositions.mjs` holding every composition's every run to
    `inkTop + cap === baseline`, so the next composition cannot carry one over
    either. Found on 2026.12.22 while the twelfth composition was being written
  - From: Cheatsheet Composition Language `->` A Composition's Own Figures, Against the Record They Derive From
- [x] Add the **Geolocation and Permissions** subject to **HTML APIs**, `kind: embed`
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Sibling folders under `html-css/html-apis/`, prefixed `geolocation-`, per **Where a subject's areas of focus go inside a group** above
  - The partner of the Google Maps sheets: `navigator.geolocation`, `watchPosition`, the Permissions API and the secure-context requirement. The demo reports the call shapes and whatever the engine grants, and asks for nothing a headless run cannot refuse
  - From: New Cheatsheets `->` HTML/CSS
- [x] **Entry Row Measure**: Add the **History and Navigation** subject to **HTML APIs**, `kind: embed`
  - Create `2` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Sibling folders under `html-css/html-apis/`, prefixed `history-`, per **Where a subject's areas of focus go inside a group** above
  - `pushState`, `replaceState` and `popstate`, then the Navigation API beside them. The demo must not move the document holding it, so it narrates what each call would do to a frame's own history rather than making the call
  - From: New Cheatsheets `->` HTML/CSS
- [x] Entry Row Measure 1
  - **Issue**: In `html-css/html-apis/history-session/demo/index.html`, a modelled entry row is cut by the list that holds it at the narrow frame, and nothing says so. `ol#entries` carries `overflow: hidden` and `li` is set in `font: 0.875rem/1.5 ui-monospace, monospace` with no wrapping rule, so the unbreakable 32 character token `{"view":"orders","sort":"price"}` cannot break and runs past the content box. Pressing pushState, replaceState, pushState, replaceState on a 320px viewport - the page's own narrow box, a 286x830 frame - leaves row 1 at 241/236 and row 2 at 256/236, so a reader sees `{"view":"orders","sort":"pric` with the tail gone, no scrollbar, and no cue: the panel's scroll shadow is on `pre#log` and the clip here is horizontal and on the list. The same rows measure 241/238 and 256/238 at the harness's 288x832 box, and every row fits at 360px and 390px. The state object is the whole of what this demo exists to show, since `replaceState` only reads as "the row changed and the count did not", so the row that proves it is the row that loses its end. A scan of all four new demos at the narrow box found this one element cut and nothing else
  - **Goal**: Give `#entries li` the wrapping rule `pre#log` in the same file already carries, `overflow-wrap: anywhere`, so a row too long for the list breaks inside the box instead of being clipped by it. Injected in the engine it took all three rows to 238/238 at the narrow box and the demo's own document still did not scroll either way, so nothing else in the layout moves. Then add the claim that would have caught it to `tools/test-demo-pages-browser.mjs` as a twelfth alongside its eleven, written per folder rather than per demo the way that file writes the rest: no element in a demo may have `scrollWidth` past its `clientWidth` while it, or its parent, clips the overflow, measured at both of the boxes in `FRAME_BOXES`. Its tenth claim, "Nothing overflows a narrow window", reads the document and passes here, which is why this reached the catalog
  - From: New Cheatsheets `->` HTML/CSS
- [x] **Capped List**: The modelled entry list is unbounded, so the narrow frame scrolls on the fifth press
  - **Issue**: `ol#entries` in `html-css/html-apis/history-session/demo/index.html` gains a row per `pushState` and nothing bounds it, so the document outgrows the 286x830 box the page gives the demo. Measured in the engine on 2026.12.26 at a 320px viewport, pressing pushState and replaceState in turn: 675.53px, 739.92px, 749.13px, 816.78px, then 866.11px on the fifth press - 36px past the 830px frame, which scrolls. pushState alone crosses on the sixth at 854.5px. The wrapping rule brought the crossing in rather than creating it: with `overflow-wrap: anywhere` taken back off, the same alternation crosses on the seventh at 833.31px. `node --test tools/test-demo-pages-browser.mjs` reports `narrow, 286px by 830px: reaches 775px, 55px of slack` for this demo, which is one press of each of the five controls - the slack is 13.2px after four presses of two of them and gone after five. **Fit the frame** in `CONTRIBUTING.md` holds a demo to its box and records the two demos the room came out of before this one
  - **Goal**: Bound `ol#entries` the way **Element Observers** bounded its list and the same file's `pre#log` already is - a `max-height` with `overflow: auto`, carrying the standing scroll shadow the panel draws, since a list that scrolls owes a reader the same cue a panel that scrolls does. Keep `overflow-wrap: anywhere`: a row still has to break inside whatever box bounds it, and the measure that caught the cut reads the element against its own box either way
  - From: UI/UX Override - the wrapped entry row at the narrow frame
- [x] The repeated-press height pass stops at one press where every control clears the panel
  - **Issue**: The pass in `tools/test-demo-pages-browser.mjs` that presses a control again, the one written for **Element Observers** reaching 686px by its eighth press, continues only while the log panel gains lines: `const appended = now.lines > held.lines`, where `lines` counts the spans in `#log`. Every control in **History And Session Entries** opens with `log.textContent = ""`, so the panel never gains, the loop breaks after one press of each control, and the state the item above records - the document 36px past its frame on the fifth press - is two presses beyond anything the suite can reach. The control that grows that document, `#push`, appends a row to `ol#entries` and not a line to the panel. `READ_FILL` already reads `content`, the document's own height, and the loop never looks at it
  - **Goal**: Continue while the document grows as well as while the panel does - `now.content > held.content` beside the line count - leaving `FILL_PRESSES` at 20 and the pinned-panel break as they are, so a control that appends to the document rather than to the panel is pressed until it stops adding height. Then the height claim reads a demo in the state a reader leaves it in, which is what that pass exists for
  - From: UI/UX Override - the wrapped entry row at the narrow frame
- [x] The row the document stands on is drawn at 1.92:1 in the framed view
  - **Issue**: `paletteFor` in `index.html` maps a set composition's `syntax.comment` onto the `--edge` every demo declares, and two demos fill with it under ink: `li[aria-current="page"] { background: var(--edge); color: var(--ink) }` in both `html-css/html-apis/history-session` and `html-css/html-apis/history-navigation-api`. For the thirteenth composition that pairing is `#F6F7E7` on `#B4B69C`, measured in the engine on 2026.12.26 at 1.92:1 against the 4.5:1 `CONTRAST.text` this repository holds, at every width the page frames a demo at. The comment ink is a reading colour, measured at 4.99:1 on that set's olive ground and never a fill, so which row is current still reads - the fill clears the 3:1 boundary floor at 4.99:1 on the ground - and the row's own text does not. Opened in its own tab the demo keeps its `#6F6F8C` and the same pairing reaches 4.57:1, so this is the framed route alone. Pre-existing, and the palette handoff already guards the mirror image of it: `report` takes the panel's string ink where a set's accent is a fill rather than a reading
  - **Goal**: Bring the pairing over `CONTRAST.text` on the framed route, either by sending a fill role measured for the ink that sits on it instead of mapping a reading colour onto one, or by marking the current row with something that is not a fill under ink. Then hold it, because nothing does: the only colour `tools/test-demo-pages-browser.mjs` measures is the scroll cue's band against the ground, so add a claim that every text-on-fill pairing a demo draws under the palette the page sends reaches the text floor, read on the framed walk where the palette has arrived
  - From: UI/UX Override - the wrapped entry row at the narrow frame
- [x] Capped List 1
  - **Issue**: The cap keeps the document inside its frame and costs the reader the row the press just wrote. No demo moves the list after writing to it, and the two history demos rebuild it from nothing - `list.textContent = ""` at the top of `draw()` - which returns `scrollTop` to 0, so a press past the cap appends a row that is not on screen and the box does not move. Read on the page at `index.html` on 2026.12.27, at a 768px viewport for the 734 by 670 box and a 320px one for the 286 by 830: the appended row is 2.63px of 31.59 from the 7th press in **History And Session Entries** at the wide box and 0px from the 5th at the narrow one, 0px from the 5th press in **The Navigation API** at both, and 0px from the 6th in **Creating and Inserting** at both. In the two history demos the row that goes off screen carries `aria-current="page"` - the current entry, the subject of both sheets and the row this same change measured `marked` for; at the wide box the panel reads `still 5 entry(s)` while the list shows four. `8rem` is 4.18 rows in the history demos and 6.43 in **Creating and Inserting**, and at the narrow box an entry wraps to three lines, so under two entries of five are in view. Second, the scroll shadow the cap carries drops a row's text under the floor: the band is `--edge` at full opacity over 0.875rem and the row's text paints over it, so a line sitting under its opaque end draws at 1.96:1 (`#F6F7E7` on `#B2B49A`) in both history demos and 2.42:1 (`#EAF4F6` on `#8DA1A7`) in **Creating and Inserting**, at both boxes, against the 4.5:1 `CONTRAST.text`. That is the pairing the third completed item was raised to fix at 1.92:1, reintroduced by the band on ordinary rows. `READ_PAIRINGS` in `tools/test-demo-pages-browser.mjs` cannot see it: it walks `backgroundColor` up the ancestors, which is the list's final `var(--ground)` layer, and the four gradient layers are in `background-image`. The cue itself is correct and is not what either defect is about - the band draws at exactly the edge that still has something past it and at neither edge that does not, and it reads against the dashed border in **Creating and Inserting** as well as against the two solid ones
  - **Goal**: Resolve to [capped-list.prompt.md](.claude/prompts/capped-list.prompt.md)
  - From: New Cheatsheets `->` HTML/CSS
- [x] The same band crosses the report lines in the eight demos that cap the panel
  - **Issue**: `pre#log` carries the four scroll-shadow layers in `element-observers`, `geolocation-permissions`, `geolocation-position`, `google-maps-embed`, `google-maps-geocoding`, `google-maps-markers`, `history-navigation-api` and `history-session`, and has since 2026.12.22, before the lists took them. A report line sitting under the opaque end of the band is read on `--edge` the same way a row is. Filled to overflow at a 320px viewport and read off the engine with the spans set transparent and the scrollport sampled row by row, `html-css/html-apis/geolocation-permissions` draws its line at **1.36:1** (`#48E3E6` on `#B2B49A`) and `html-css/html-apis/history-navigation-api` at 3.40:1, against the 4.5:1 `CONTRAST.text`. Pre-existing and not this change's, but the same cause as the second half of **Capped List 1**, and nothing in the suite measures either: the text-on-fill claim reads `backgroundColor`, which is the panel's final `var(--ground)` layer
  - **Goal**: Fix it with the band in the three lists rather than separately - whatever makes the list's cue survivable by the ink over it does the same for the panel's, since the two draw the identical four layers - and extend the text-on-fill claim to read the painted backdrop rather than the declared one, so a gradient layer is measured like any other fill
  - From: UI/UX Override - the bounded list and the band it carries
- [x] Two comments describe a reading `demoPalette` does not take of the recorded theme
  - **Issue**: `demoPalette` in `api/cheatsheet/theme.mjs` says "a theme whose edge is dark enough to carry the ink gets the ink - which is what the site's own dark theme is, at 4.57:1 against the ground's 4.05:1". Those two figures are the demos' hand-written `:root` - `#020433`, `#F8F8F9`, `#6F6F8C` - and not `SHEET_THEME`, which is the theme `demoPalette` actually falls back to: run on it the ink reads 1.89:1 on `#B4BEC8` and the ground 10.61:1, so the function returns the ground, not the ink, for all fourteen themes. The sentence holds a reader to the one case the function never takes. `catalogDemos` in `tools/test-demo-pages-browser.mjs` carries the same misreading, that `"none"` "is the site's own dark table and the value a demo's `:root` already holds, so sending it changes nothing a reader sees": it moves the edge from `#6F6F8C` to `#B4BEC8` for the five demos that name no composition, and the suite's own diagnostic prints "24 of 24 demo(s) resolved the edge the harness sent", which is the changed value. The sending behaviour is right and pre-existing on the page - `paletteFor` has always fallen back to `SHEET_THEME` - so this is the two descriptions and nothing else
  - **Goal**: Correct both comments to say what is measured: that the ink branch is what the demos' own `:root` takes, that `demoPalette` returns the ground for every theme it is run on including the recorded one, and that the `"none"` palette replaces a demo's own values rather than restating them
  - From: UI/UX Override - the bounded list and the band it carries
- [x] Capped List 2
  - **Issue**: The 26px the gutter added to `ul#basket` puts **Creating and Inserting** past its narrow frame. Read on `index.html` through its own category and example menus on 2026.12.28, at a 320px viewport - the page's narrow box, a 286 by 830 frame - with every control pressed eight times in turn: from the **seventh** press of `markup` the framed document reaches **836px in its 830px box**, so the frame scrolls, and `move` pressed once after it reads the same 836px because the panel stays where `markup` left it. The gutter is the whole of the crossing - the identical sequence with the pre-change edge put back, `border: 1px dashed var(--edge)` on the list and `padding: 0.75rem` with a 1px border on the panel, leaves the body at **810.3px in the same box**, 19.7px inside it, with `ul#basket` at 130px rather than 156px and `pre#log` at the identical 160.3px. What meets it there is the panel reaching its own `max-height: 10rem`: `markup` appends ` <em>on the list</em>` to the first row and reports `first item is now: ${first.textContent}`, so the line it writes lengthens five words a press and wraps further until `pre#log` goes 122px, 138px, 160.3px at presses 5 and 7. The wide box never crosses - the same sixteen-press seed and eight presses of `markup` leave the document at 670px throughout, because that line does not wrap at 734px. The nine other demos the gutter touched are inside both boxes; the rest of the change reads correctly at both, with no line of text painted in any gutter at any scroll position, the cue's condition true at every one, and the row each press writes in its scrollport
  - **Goal**: Resolve to [capped-list-2.prompt.md](.claude/prompts/capped-list-2.prompt.md)
  - From: New Cheatsheets `->` HTML/CSS
- [x] The pressing pass breaks five presses before the demo it is measuring crosses its frame
  - **Issue**: `const appended = now.lines > held.lines || now.content > held.content;` with `if (!appended || pinned) break;` in `tools/test-demo-pages-browser.mjs` stops a control the first round it grows neither box. `markup` in **Creating and Inserting** opens with `log.textContent = ""` and writes exactly two lines every press, so `lines` never gains after the first, and the row it lengthens is inside the capped list, so `content` does not move until the panel crosses a wrap boundary at presses 5 and 7 - `appended` is false at press **2** and the loop breaks five presses short of the 836px the item above records. It is the same shape as the completed **The repeated-press height pass stops at one press where every control clears the panel**, one step on: that item taught the pass to read the document as well as the panel, and a control that moves neither for several presses and then moves the document still escapes it. The suite passes 81 of 81 with the demo 6px past its box
  - **Goal**: Keep pressing while `round <= FILL_PRESSES` and break only after some number of consecutive rounds that grew neither box - three is enough here, where press 7 is six rounds past the last gain - leaving `pinned` breaking at once as it does now. Stated in [capped-list-2.prompt.md](.claude/prompts/capped-list-2.prompt.md) with the figures it would have caught
  - From: UI/UX Override - the gutter the cue moved into
- [x] `create-misuse-check`: Confirm the create request addressed to this folder reached its inbox
  - **Issue**: mcp-todo's create route sends a request that names a folder already on its list to that folder's feedback inbox rather than making a repository for it, and nothing in this repository records whether that delivery works. One such request named this folder on 2026.12.24, so the notice is the only evidence either way and it lives outside git.
  - **Goal**: Read the inbox with `node "%MCP_TODO_HOME%\user-feedback.mjs" --scan .`, confirm the notice is listed under its own term, and say so in the turn report. The item asks for a reading and the reading is the whole of it: no source, no documentation, no configuration and no test changes, because the route being checked is the tool's and not this repository's.
  - **Done when**: A turn report names the term and says the notice was found in the inbox, or says it was not and what was there instead.
  - From: User Feedback
- [x] **Boundary Selector**: Add the **Web Components** subject to **HTML APIs**, `kind: embed`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Sibling folders under `html-css/html-apis/`, prefixed `web-components-`, per **Where a subject's areas of focus go inside a group** above
  - Custom elements and their lifecycle, the shadow root and its slots, and what styling crosses the boundary. The three areas of focus are the three halves a reader meets separately
  - From: New Cheatsheets `->` HTML/CSS
- [x] Boundary Selector 1: the styling demo names the warn rule for a border the warn rule did not draw, and its last control shows nothing in the order its own row presents
  - **Issue**: Two lines in `html-css/html-apis/web-components-styling/demo/index.html` say what the document does not bear out, read in the engine on 2026.12.30 framed under the sheet at both 1280x900 and 390x844. First, `#warn-state` is a toggle whose report is fixed wording - it interpolates `getComputedStyle(host).borderTopColor` into the sentence `and :host([state="warn"]) draws its border in ...` whatever state it just wrote - so the press that takes the state **off** still names the warn rule. After `#adopt`, `#warn-state`, `#inherit`, `#reach`, `#warn-state` the host carries `state=idle`, `host.matches('[state="warn"]')` is **false**, the border is `rgb(76, 174, 80)` drawn by the base `:host { border: 1px solid var(--chip-edge, #6F6F8C) }` reading the `#4CAE50` that `#reach` sent, and the panel still reads `and :host([state="warn"]) draws its border in rgb(76, 174, 80)` - a rule that cannot have drawn it, on the one sheet of the three whose subject is which selector reaches across the boundary. Second, `#reach` ("Send it in") is the control for the sheet's own closing lines, *an inherited property crosses the boundary and nothing else does, so a custom property is how a page reaches in*, and in the row's own left-to-right order - `adopt`, `warn-state`, `inherit`, `reach` - it changes nothing: `:host([state="warn"]) { border-color: #FDC83A }` outranks the base rule, so the border stays `rgb(253, 200, 58)` while the field holds `#4CAE50`, and the panel reports the amber with no word that the value was outranked. The same press after `adopt` alone moves the border to `rgb(76, 174, 80)`, so the cause is the order and not the control. A reader following the buttons left to right is shown the opposite of the lesson. Nothing else in the change is at fault: the palette arrives in all three demos (`ground #5F3519`, `accent #409EFE`), every panel line clears the text floor at 6.50:1 reporting and 6.72:1 refusing, the focus ring takes the cobalt at 3.75:1 against the 3:1 boundary floor, the 9rem cap draws its cue at the phone width, and there is no console error or uncaught page error at either width in either order
  - **Goal**: Resolve to [boundary-selector.prompt.md](.claude/prompts/boundary-selector.prompt.md)
  - From: New Cheatsheets `->` HTML/CSS
- [x] The three new demo documents each close `body` and `html` twice
  - **Issue**: `html-css/html-apis/web-components-custom-elements/demo/index.html`, `-shadow-root` and `-styling` all end `</script>\n</body>\n</html>\n</body>\n</html>`, two of each. They are 3 of 3 of the documents this change added and 0 of the 24 demos that stood before it, so it arrived with the three. It costs a reader nothing and that is why it is here rather than above: read in the engine on 2026.12.30, each document parses to one `body` and one `html`, `document.body.nextSibling` is empty, both module scripts run, and no console error or page error is raised - the parser folds the second pair into whitespace text nodes at the end of `body`. What is left is malformed markup shipped on three pages whose own subject is an HTML API, and a reader who opens the source to learn from it, which is what a demo is for, reads markup the repository would not accept anywhere else
  - **Goal**: Delete the second `</body>` and `</html>` from each of the three files. Nothing else in them changes
  - From: UI/UX Override - the rule that outranks the property
- [x] Add the **Workers and Channels** subject to **HTML APIs**, `kind: embed`
  - Create `3` new cheatsheets, each with a different area of focus for the subject
  - Graphic: `sheet.json` required, composed through the API
  - Sibling folders under `html-css/html-apis/`, prefixed `workers-`, per **Where a subject's areas of focus go inside a group** above
  - A dedicated worker and `postMessage`, `structuredClone` and what it refuses, and `BroadcastChannel` between two of the page's own frames. A worker needs its own file, so the entry stays `demo/index.html` and the worker is built from a blob URL inside it
  - From: New Cheatsheets `->` HTML/CSS
- [x] Hold a demo document to closing `body` and `html` once, in `tools/test-demo-pages-browser.mjs`
  - **Issue**: The doubled `</body>` and `</html>` on all three Web Components demos, fixed in `1.0.0-alpha.1.37.1`, were found by reading the source and nothing in `tools/` would have found them. The demo suite presses a demo's controls and `tools/test-example-selection.mjs` selects it; neither reads a demo entry's markup shape, and the defect is invisible to both because the parser folds the second pair into whitespace at the end of `body`. Read in the engine on 2026.12.31, all three now parse to one `body` and one `html` with nothing after `body` - what is left is not a defect but a gap in the guard, and the next `embed` demo added can carry the same markup and ship green
  - **Goal**: A proposal to evaluate, not a defect. One claim over every `demoEntry` the catalog records, beside the ones already in `tools/test-demo-pages-browser.mjs`: the source holds exactly one `</body>` and one `</html>`, in that order, with nothing but whitespace after the `</html>`. Read off the file rather than off the engine, because the engine is what hides it, and the document a reader opens to learn from is the file
  - From: New Cheatsheets `->` HTML/CSS

</details>
