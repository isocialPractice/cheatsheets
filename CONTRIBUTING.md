# Contributing

How work is added to this repository. It is written from what was actually
done rather than from the rule, so every command below has been run here and
every claim about a gate names the case that enforces it.

Nothing has to be installed. `node --test` runs the suite and
`php -S localhost:8000` serves the page, which is the whole local workflow -
see [README.md](README.md) for both.

## What a cheatsheet is

A folder holding a `sheet.json`. Nothing else marks one. The document is the
deliverable: the page composes the graphic in the browser from it, so no folder
commits a raster.

Paths are lower case kebab ASCII and at most three levels deep,
`<category>/<cheatsheet>/` or `<category>/<group>/<cheatsheet>/`. The human
readable title lives in a `meta.json` at each level and is never derived from a
path, which is how `html-css` is titled `HTML/CSS`.

A cheatsheet folder holds, at most:

| File | What it is |
| --- | --- |
| `sheet.json` | The document. Required |
| `meta.json` | The order among its siblings, and a title when the document carries none |
| one readable or runnable file | The payload, named after the folder |
| `demo/index.html` | A demo the page frames under the sheet, of any kind but `none` - and the payload itself where the folder holds no other |
| `sheet.webp`, `sheet.png`, `sheet.jpg`, `sheet.svg` | A render, written on demand and never committed |

`sheet.*` is reserved for the document and for renders, so a payload is never
named `sheet.anything`. Any other file in the folder fails
`node tools/build-manifest.mjs --check` as unreferenced.

### Two shapes a document may be written in

Every committed `sheet.json` is in the **compact** shape: a title, a subtitle,
the language the example is in, a seed, and a `code` array of lines each naming
the colour role it is set in. Write a new one the same way - it is what the
catalog is in, what the page reads, and what
`node tools/cheatsheet.mjs --check` holds the whole catalog to.

Since 2026.10.29 the layer also takes a **formal** document, which carries
ordered sections instead of one flat run of rows:

```json
{
  "title": "Splicing Array Elements",
  "subtitle": "Add and remove in one call",
  "language": "javascript",
  "sections": [
    {
      "title": "Removing",
      "entries": [
        {
          "term": "splice",
          "signature": "items.splice(1, 2)",
          "description": "Removes two from index one"
        }
      ]
    }
  ]
}
```

`sections` is what tells the two apart, and either composes. The difference is
that the compact shape is a flat run of rows, while a formal document says what
the sheet is about in groups and leaves every question of rows to the layout.
An entry's `term` is required; its `signature` and `description` are not.

A formal section carries **`entries` or `lines`, exactly one of the two.**
Entries are the model's own shape, three readable fields each. `lines` is a
worked listing - the same lines the compact shape's `code` carries - and it is
there because a listing says things entries cannot: the syntax role per line
and the indentation that means a nesting level.

```json
{
  "title": "Splicing Array Elements",
  "sections": [
    {
      "title": "Removing",
      "lines": [
        { "text": "// remove two from index one", "role": "comment" },
        { "text": "const removed = items.splice(1, 2);" }
      ]
    }
  ]
}
```

A section may also name a **`slot`**, which asks for a *kind* of slot rather
than a slot: `"entries"` or `"listing"`. Naming the slot itself would tie the
document to one layout, which is what this model exists not to do, so the
layout answers the kind with whichever of its own slots keeps that content -
the code panel, on this repository's sheet, which holds both. A section naming
nothing asks for the kind its content already is, so the field is one most
documents never write.

Since 2026.11.03 it is resolved rather than only validated. A section asking
for a kind the layout holds no slot of, or for `"heading"` or `"brand"` - which
a layout fills from the document's own title, subtitle and brand assets rather
than from a section - is refused by path:

```text
cheatsheet: document.sections[0].slot asks for "brand", which a layout fills
from the document's own fields rather than from a section. A section may ask
for "entries" or "listing"
```

Before that the field was held to "a non-empty string" and read by nothing on
the composition path, so such a document validated, composed, and drew its
entries in the code panel exactly as though it had asked for nothing.

Since 2026.11.04 the resolved slot is also what the rows are **placed from**,
and the layout carries the matching limit: a composition sets one stream of
rows, so a layout keeps **one** slot for the content a section carries. A
layout file naming none - which every layout written before `holds` existed
does - and a layout file keeping a separate slot per kind are both refused by
`readLayout`, at the layout's own path rather than at a section's:

```text
cheatsheet: there is one problem with the layout.
  layout.slots: keep the content of a section in 2 places - code-panel,
  listing-panel. A composition sets one stream of rows, so one slot holds every
  kind a section may ask for
```

Before that the count was nobody's: the schema held `holds` to be optional, so
a layout naming no kind validated and then refused every formal document with a
message blaming `document.sections[0]`, and a layout keeping two slots
validated and drew both streams in the first one while the second never filled.

**Both shapes are permanent, and neither is going away** - settled 2026.11.02,
and the reason the compact shape is no longer called "provisional" anywhere.
`{ "title": ..., "code": [...] }` says exactly what
`{ "title": ..., "sections": [{ "lines": [...] }] }` says, so the compact shape
is the shorthand for the common case of a sheet that is one listing. A sheet
that groups its material reaches for the formal shape; a sheet that is one
worked example does not have to. `node tools/cheatsheet.mjs --data-only` reports
`shape` as `compact` or `formal` so a consumer of that JSON knows which it is
holding without probing for a field.

Both shapes are refused with the path to the offending field rather than a
sentence about the whole document, which is the half worth knowing when the
field is three levels down:

```text
cheatsheet: there is one problem with the sheet document.
  document.sections[0].entries[1].term: must not be empty
```

Either shape may carry `rail`, the side the sheet's rail is drawn on:
`"right"`, or `"left"`, which is what leaving it out means. Any other value is
refused by name. A right-hand sheet draws its composition's three columns
reflected - the rail down the right trim, the margin at the left, the panel
between at its own width and the lead-in following it - and nothing else moves.
A `layout` option is the caller's statement of the whole grid, so it is drawn
as given whatever side the document names.

Either shape may also carry the text regions a composition in a **shape** draws
beside the code: `infoList`, a short list of phrases, at most eight, set in a
column on the rail's side; `infoParagraph`, a run of prose set under the panel;
`openingParagraph`, a run of prose set under the lead-in; and `footnotes`, at
most four numbered notes set under the panel at the display floor. The composition says where the regions are and the document says
what goes in them, so the two are held against each other: a region the
document leaves out collapses and the panel takes its room, and a field the
composition has no region for is refused with the composition's name in the
message. The four shapes, and the reference compositions `shape-a` to `shape-d`
they are measured in, are under **Composition shapes** in `DESIGN_LANGUAGE.md`.
One set in the catalog is drawn in one, `markdown-writing`, in shape C, so its
four sheets carry `openingParagraph`, `infoList` and `footnotes`; every sheet
of every other set carries none of the four fields.

A composition in a shape may also set its regions as **Markdown**, which its
record says through the shape (`shaped(record, name, { markdown: true })`):
every region's text is then Markdown and is drawn by napkin-sketch's Markdown
Flow, so `**strong**`, `*emphasis*`, `` `code` `` and the rest are drawn rather
than shown. There `infoList` may also be one Markdown text instead of items,
with headings, a list, a code block or a table in it; a composition whose
regions are plain refuses a string `infoList` by name. The references are
`shape-a-markdown` to `shape-c-markdown`, and **Markdown regions** in
`DESIGN_LANGUAGE.md` records how they are fitted and inked. A Markdown region is
drawn once `prepareAccents()` has loaded Markdown Flow, so call it first, as
the command line and the page do.

The models are in `api/cheatsheet/`: `document.mjs`, `theme.mjs`,
`layout.mjs`, and `schema.mjs` behind all three. The shapes are in
`shapes.mjs`.

### What `composeSheet` takes, and what it will not

Since 2026.10.30 the three models are the whole input surface, alongside a seed
and the two brand assets:

```js
const { composition, variation } = composeSheet(doc, {
  seed: "splicing-arrays",
  theme: { name: "amber", colors: { green: "#E8833A" } },
  layout: SHEET_LAYOUT,
  brand,
});
```

Three options it used to take are refused by name, each pointing at what
replaced it, because a sheet composed in the recorded palette when a caller
asked for another one reports success and is wrong:

| Gone | Say it with |
| --- | --- |
| `language`, the whole design language record | `theme`. `themeFrom(language)` reads one out of a record you already hold |
| `face`, a width table | `theme.stack`, which is the metrics a theme owns |
| `codeFace`, the same for the code panel | `theme.stack`. A sheet is set in one stack |

**A theme may be partial.** It is laid over the recorded theme and then
validated, so the example above is a complete theme and the four measured type
sizes, the step, the curves and the stroke weights all stay where the design
language put them. The merge happens before the validation rather than instead
of it, which is what keeps a typo honest: `{ colours: {...} }` comes back as
`theme.colours: is not a field of this cheatsheet theme`.

**A theme has to be readable before it draws.** Every pairing of ink and ground
the theme and the layout imply is measured against the theme's own text floor -
the five fixed runs and the code panel's six syntax roles - after the one
substitution the design language nominates for green on a light ground. A theme
that fails is refused, naming each pairing and its ratio. The structural fills
are deliberately not in that set: the green spine and the four flanking bars
reach 2.80:1 on the sheets' white, and **The one place the sheets break the
site's own rule** records that as a reading rather than a defect.

**Shape and curve are named tokens**, like the type sizes already were. A slot
says `shape: "block"` and the theme answers with a form and a corner radius in
sheet pixels, so a layout carries no raw geometry a second backend could read
differently. The record names two curves, `square` and `display`; every
structural region of the eleven is `square`, which is why the committed SVG
fixture did not move when the tokens landed. A slot that names no shape takes
the token for the way it is drawn - `block` for a fill, `bar` for a stroke -
and a token whose form disagrees with that is refused.

**The type stack is a list, and a render says which family drew it.**
`theme.stack.family` is `["Helvetica Neue", "Arial", "system-ui", "sans-serif"]`
rather than that string, so a caller adds a fallback by pushing onto it.
`rasterizeSheet` then reports what the renderer actually resolved: the built-in
route resolves nothing, because it draws its own alphabet, and the browser route
measures a probe string against each generic to find the first family the engine
really has. An SVG names a stack it cannot guarantee, so without that field two
rasters of one document can be set in two faces with neither file saying so.

### What a render comes back as, and where it can go

Since 2026.10.31 the way out is the layer's too. Until then a caller reached
`composeSheet(doc, options).composition.toSVG()`, which names the drawing
surface's own method, and imported `api/cheatsheet/raster.mjs` by path for
pixels, because the published surface exported nothing from it. That is the
same leak `options.language` was on the way in, pointing the other way:

```js
import { renderSheet, renderSVG, renderFragment } from "./api/cheatsheet/index.mjs";

const markup = renderSVG(doc, { seed: "splicing-arrays" });
const fragment = renderFragment(doc, { seed: "splicing-arrays" });
const render = await renderSheet(doc, { format: "webp", route: "browser", scale: 0.4 });
```

**There are five formats and one of them is canonical.** `svg` is the
composition itself, in the face the markup names, and every other format is
derived from it - which is why it is the default and why it needs neither a
renderer nor an encoder behind it.

| Format | What it is | Links |
| --- | --- | --- |
| `svg` | The canonical output. `renderSVG` is the whole of it, and it is synchronous | Yes, as an SVG group |
| `html` | That markup made embeddable. A wrapper, not a second renderer | Yes, as a `<nav>` beside the picture |
| `png` | Pixels, by the browser route or the dependency free one | No |
| `jpeg`, `webp` | The same, through a codec the engine carries. Browser route only | No |

**Every render returns its bytes**, as `data`, with `text` beside it where the
format has a string form. So a caller embedding a sheet in a response, a data
URL or a test never names a path. The result also says what answered: `route` is
`composition`, `browser` or `builtin`, `family` is the stack asked for and the
one that drew, and `publishable` is whether what came back draws the face the
design language measured.

`publishable` does **not** mean "may be posted". A weight cap, a destination and
a watch pattern are policy and belong to whoever is publishing - the preset
below is `tools/cheatsheet.mjs`'s, and the formats a post is drafted from are
the social recipe's.

**An HTML fragment is four things done to the markup**, three of which
`index.html` did by hand before this was published, which is what made it worth
lifting rather than inventing: the XML declaration comes off, because a browser
parsing HTML has nowhere to put a prolog; the root's `width` and `height` come
off so the element scales off its viewBox instead of overflowing its column; the
two scaling rules travel inline, because the embedding document's CSS is not
this repository's to write; and the wrapper is `role="img"` named by the sheet's
own title, since a cheatsheet is a picture of text. `{ wrap: false }` asks for
the element alone, which is what the page uses - its box already carries the
role and the name.

**A sheet's footer links out, and only markup carries the links.** Since
2026.11.10 the strip's mark goes to practicing.xyz, and its three icons to
Mastodon, Instagram and X. A sheet drawn without the strip links its mark square
to the site, and its follow line too, but only while that line is the default
one. The drawing surface has no anchor element, so `composeSheet` reports the
areas as `variation.links`, and `withLinks` writes them into the markup after
`toSVG()` as a final `<g data-name="links">`. Take that group off with
`withoutLinks` and what is left is the composition's markup byte for byte.

- **Rasters cannot carry a link.** A PNG, JPEG or WebP is drawn from the
  composition and not from the markup, so its bytes are the same whatever the
  links say. A page that shows a raster puts its links beside the image itself.
- **The fragment lifts the links out of the picture.** Everything inside
  `role="img"` is presentational, so a link left in the SVG would be focusable
  with no name a screen reader can give. A fragment of a sheet that links out
  is an outer box holding the named picture and a `<nav>` of anchors laid over
  it in percentages. Two areas going to the same place are one tab stop, the
  second there for a pointer only. `linkLayerFor` writes that `<nav>` for a
  page with its own box, which is what `index.html` uses.
- **The areas belong to the strip.** They are recorded in
  `api/cheatsheet/brand.mjs` in the strip's own 799 x 81 pixels, as
  `FOOTER_LINKS`, and a strip of any other size places with no links and a note
  saying so. Replace `assets/footer.png` and those figures move with it.

On a phone the icons are about 15 x 20 CSS px, under the 24 px WCAG 2.2 asks a
target to reach (2.5.8). `index.html` repeats the four links as a row of text
under the sheet, each at least 24 x 24, which is the criterion's own equivalent.
The row's Mastodon link carries `rel="me"`, so the profile can verify the page.
A generated page does neither: it is somebody else's site.

**Writing is a separate import, and that is deliberate.**
`api/cheatsheet/files.mjs` is the one module in the folder that reads
`node:fs`, the way the drawing surface keeps its own writer behind
`graphic-design/files`. The page loads `index.mjs` with a bare `import` and no
build step, so a Node builtin anywhere in that file's static graph would fail in
a browser at load rather than at the call.

```js
import { renderToFile, writeRender } from "./api/cheatsheet/files.mjs";

await renderToFile(doc, "out/sheet.webp", { format: "webp" }); // that exact file
await renderToFile(doc, "out/", { format: "webp" });           // a derived filename
await renderToFile(doc, null, { format: "svg" });              // nothing written; bytes back
await writeRender(render, "-");                                // standard output
```

One argument for four destinations, because they are four values of the same
question. A directory gets the sheet's title slugged, so it is a complete
instruction rather than half of one, and `{ name: "sheet" }` overrides that.

`raster.mjs` stays behind a path too, for a different reason: it resolves a
headless browser the page can never take. It is still reachable through the
surface - `renderSheet` imports it at the moment a raster is asked for - which
keeps the route published and keeps the module out of the page's network.

### Rendering one, from the command line

`tools/cheatsheet.mjs` is what writes a render from the catalog. It composes a
document through the same layer the page does and renders it through the surface
above, so the two cannot answer differently; what it adds is the catalog lookup,
the preset, and the rule about where a render is allowed to land:

```bash
node tools/cheatsheet.mjs --list
node tools/cheatsheet.mjs --check
node tools/cheatsheet.mjs --generate html-css/html-apis/web-storage --format webp
node tools/cheatsheet.mjs --all --format webp
node tools/cheatsheet.mjs --document .tmp/draft.json --format webp
node tools/cheatsheet.mjs --help
```

Five things about it are worth knowing before the first call, and the rest is
in `--help` and the file's own header.

**A document does not have to be in the catalog.** `--generate <slug>` names a
cheatsheet in `cheatsheets.json`; `--document <path>` reads a JSON document from
anywhere and composes that, through `readDocumentFile` in
`api/cheatsheet/files.mjs`, which holds it to whichever of the two document
shapes it is written in. Naming both is refused rather than ranked - they are
two answers to the same question - and so is pairing `--document` with `--list`
or `--check`, which are questions about the catalog.

A `--document` render always goes to `.tmp/`, publishable or not, and the rule
below says why: a publishable render lands in `images/<slug>/`, and a slug is a
catalog fact a document named by path does not have. `--out` is the way to put
one anywhere else.

**It reports which renderer answered, and that is not cosmetic.** The browser
route draws the face the design language measured; the built-in route draws a
single stroke alphabet, because it carries no font file. Both are legible and
only one of them is the sheet, so `--renderer auto` prefers the browser, falls
back with the reason recorded, and never claims the route it did not take.
`--renderer browser` refuses to fall back.

**Where it writes depends on whether what it made may be published.** A
publishable render goes to `images/<slug>/sheet.<ext>`; anything else goes to
`.tmp/`. The reason is the social recipe in `.claude/constants.md`: it globs the
working tree for `**/*.{jpg,webp}` and drafts a post for each new match, so
whatever lands in `images/` is a thing somebody may post. A built-in-alphabet
render is not, nor is one under the publish floor or over the weight cap.
`--out` overrides the destination and is always obeyed.

`images/` rather than the cheatsheet's own folder, since 2026.12.07. `/images/`
is in `.gitignore`, so a render is never committed and is made again from
`sheet.json` whenever it is wanted; the recipe still finds it, because it globs
the working tree rather than asking git what was committed. The run that posts a
sheet every morning was already passing `--out images/<slug>/`, which left the
default naming a second publishable path for the same sheet - and a second path
is a second draft. `sheet.webp`, `sheet.png`, `sheet.jpg` and `sheet.svg` stay
reserved names inside a cheatsheet folder, so `--out` may still put one there
and `node tools/build-manifest.mjs --check` still passes it by name.

**`--theme` and `--layout` each take one recorded name or a file.** The record
holds one of each - the theme is `default` and the layout is `sheet` - so a
name that is neither says what the options are rather than quietly composing
the only one it has. Anything else is a path to a JSON model, which is read,
validated, and refused by the path to the offending field:

```bash
node tools/cheatsheet.mjs --generate <slug> --layout .tmp/two-column.layout.json
node tools/cheatsheet.mjs --generate <slug> --theme .tmp/amber.theme.json
```

A `--theme` file is a **theme** rather than a design language, and it may be
partial - `{ "colors": { "green": "#E8833A" } }` is a whole answer. It used to
be parsed straight into the retired `options.language`, so changing six colours
meant writing out every coordinate on the sheet.

**`--all` is the whole catalog in one act, and that is the figure that matters
when a category is being written.** Every entry composed from its own
`sheet.json`, by the same path a single `--generate` takes - so the two write
the same bytes to the same place, and a new sheet costs writing a `sheet.json`
and nothing else. A sheet that cannot be composed is reported against its own id
and the rest still run, so fixing one document does not mean waiting for the
other twenty-seven. It takes no `--out`, `--seed` or `--data-only`: each of
those means one sheet, and a batch has one destination per cheatsheet.

Seed the ledger before rendering the whole catalog at once -
`cross-os-social seed --workspace mcp-todo` - or the first bulk run reads as 28
new images and drafts 28 posts.

### The preset a render is written at

The render row above is the only file in the table that is never committed, so
nothing in the repository is measured against this preset - there is nothing
committed to measure. It is for the moment something outside the page asks for
a picture of a sheet: a social post, a slide, a README somewhere else.

`tools/cheatsheet.mjs` takes every raster figure below from it, and a flag
overrides each. Format is the exception: `--format` defaults to `svg`, which is
the composition itself and needs no encoder, and the WebP in the table is what
`--format webp` is then written at. `node --test tools/test-cheatsheet-cli.mjs`
reads the table below and fails where the command and this document disagree,
so the figures are stated once.

| Setting | Value |
| --- | --- |
| Format | WebP |
| Quality | 80 |
| Long edge | 1400 px, which is `scale: 1400 / 3600`, or `0.3889` |
| Target weight | 200 KB |
| Hard cap | 300 KB |

**WebP rather than JPEG, and the gap is not small.** These are text dense code
renders, where the thing that degrades first is the edge of a small glyph.
Measured on 2026.10.26 over four sheets - the densest of the eleven, one from
each `read` group, and one of the new `embed` sheets - at 1400 px:

| Sheet | WebP q80 | WebP q90 | JPEG q80 |
| --- | --- | --- | --- |
| Max and Min Function and Sort Object | 112.2 KB | 145.7 KB | 196.4 KB |
| Forms and Inputs | 107.5 KB | 139.2 KB | 187.9 KB |
| Fetch and Abort | 98.7 KB | 129.2 KB | 173.5 KB |
| Flexbox and Grid | 66.7 KB | 86.8 KB | 130.0 KB |

So WebP at 80 lands between 67 and 112 KB, comfortably inside the 200 KB
target, and JPEG at the same quality and the same pixel size costs 1.7 to 2.0
times as much for a picture of the same thing.

**Raise an individual render to quality 90 when its code is not legible, and
never raise its dimensions past 1400 px.** Quality 90 costs 20 to 30 KB on the
figures above and stays inside the target on every sheet measured, so there is
room for it. Going wider is the move to avoid: the long edge is what the
consumer's own layout is sized against, and 1400 px already clears
`MIN_PUBLISH_SCALE` in `api/cheatsheet/raster.mjs` - the floor below which the
code face's stems fall under one device pixel and grey out - by 200 px, since
that floor works out at 1200 px on this canvas.

## Adding a cheatsheet to a category that exists

1. Make the folder and write its `meta.json` with an `order`.
2. Write the payload - the example, as a reader would meet it.
3. Write `sheet.json`: the `title`, a `subtitle`, the `kind`, the `language`
   the example is written in, a `seed`, the `composition` its set is drawn in,
   `"rail": "right"` when it is its set's turn for the right, and the `code`
   lines.
4. Write `demo/index.html` where the sheet has controls to offer, of whatever
   kind it is, and a `chart` beside it where a control moves a figure - see
   **A demo belongs to the folder, not to the kind** and **A chart a control
   moves** below. Both are additions to a sheet and neither replaces anything
   it already has.
5. Regenerate the catalog and gate it:

   ```bash
   node tools/build-manifest.mjs
   node tools/build-manifest.mjs --check
   ```

6. Run the suite with `node --test`.

Four things about the `code` lines are worth stating, because each has cost a
run:

- **The `code` array and the payload carry the same text.** The panel draws the
  array; the payload is the same example as a file. They are written together
  and they are checked by reading, which is the one place here with no gate
  behind it.
- **`language` is what colours the panel.** The drawing surface reads the
  example with that grammar and each token takes one of the six syntax roles
  the design language names. A sheet that names no language, or names one
  nothing is registered under, falls back to the per-line `role` and
  `--check` reports which of the two it used.
- **The per-line `role` is still declared on every line.** It is the fallback
  rather than what draws, and the table it has to agree with lives in the
  category's design language. `node --test tools/test-sheet-syntax-roles.mjs`
  holds a sheet to the table for the language it declares, and fails a sheet
  whose language has no table rather than skipping it.
- **An indent is a nesting level, never a character column.** The panel is set
  in a proportional face, so spaces and letters are different widths and no
  number of spaces lands a value under a value on the line above. Indent a
  continuation one level deeper than the line it continues - four spaces under
  a two space declaration - rather than padding it to where the first value
  starts. Written as padding it is drawn wherever those spaces reach, which was
  35.4 px left of its column the one time it was tried.

  `node --test tools/test-sheet-indent-columns-browser.mjs` holds a sheet to it
  two ways. The ladder: the indents a sheet declares have to be `0`, one unit,
  two units and so on with no rung skipped, which is the one shape a padded
  column cannot be written in. Six sheets predated the rule; five were fixed on
  2026.10.25 and the sixth is listed in that file as a standing exception, with
  the reason it is one. The list is not a queue - a row added to it is a
  decision to argue for, not debt to clear - and the case fails on any sheet
  that is not on it.

  And the defect directly, since 2026.10.27: no line is indented to the first
  character of a token in the line above, where that line leaves a construct
  open and so is continued rather than nested into. That case walks every
  sheet, the exceptions included, because a row on the record exempts a sheet
  from the ladder and nothing exempts one from the thing the ladder stands for.

  The rule governs the `code` array, which is drawn in a proportional face. It
  does not reach the payload file, which is read in a monospace editor where a
  padded column lands where it was counted to. The two normally carry the same
  text anyway; where a transcribed sheet makes them differ, say so where a
  reader meets it, as `javaScriptArrays/README.md` does for the one sheet that
  does.

A blank line carries no `role`. A role on one would be a colour on nothing.

### A new set names the composition it is drawn in

The cheatsheets one batch makes for one subject are a **set**, and this
repository is maintained under a standing rule that every new set is drawn in a
design of its own - its own layout, type treatment and colour - rather than in
the one the set before it used. So a sheet names its set's composition in its
own `sheet.json`, as `composition`, by the id
`api/cheatsheet/compositions.mjs` records it under.

**A new set's palette is chosen with the `html-css-style-color-guide` skill
alongside `graphic-designer`**: the ground, the paper, the accent and its
substitution on paper, the display ink and the six panel inks, read against the
published site's tokens and every set already drawn. No floor moves for it. The
palette still clears `assertReadable` before it is recorded, and its measured
ratios go into the set's own record section under **Set compositions** in
`DESIGN_LANGUAGE.md`, which says how the guide's rules map onto a sheet.

**A new category's sets draw from the composition shapes.** The first set of a
new language category draws from the four shapes under **Composition shapes** in
`DESIGN_LANGUAGE.md`, adding design and data elements as it needs them, and
names its shape in its composition record with `shaped`. Each later set in that
category applies the element changes: the rail's side, the list's side, the
masthead's order and the mark's side. A later set is the first set with those
turned, rather than a design started again.

**A new set's sheets alternate their rail.** In the order the catalog lists
them, the set's first sheet leaves `rail` out and draws on the recorded left,
the second carries `"rail": "right"`, the third leaves it out again, and so on.
The side is written into each sheet's own document rather than worked out from
its position, so a sheet added to a set later takes the next turn and never
flips one already published. `tools/test-set-compositions.mjs` reads every
set but `html-css` in catalog order and fails a sheet whose side is not its
turn.

| | |
| --- | --- |
| What a composition is, and the ones the repository holds | **Set compositions** in `DESIGN_LANGUAGE.md` |
| Where the ids live | `api/cheatsheet/compositions.mjs` |
| What holds a set to its record | `tools/test-set-compositions.mjs` |
| What holds a set to what an engine draws from it | `tools/test-set-composition-browser.mjs` |

Five things about it are worth knowing before writing a sheet, because each
has a consequence a contributor meets:

- **A composition is a design language record**, and its theme and layout are
  derived from that one record. So a new composition is written as the part that
  differs from `SHEET_LANGUAGE` and the rest follows, and it cannot be
  internally inconsistent - a band moved in the record moves the row, the slots
  on it and the runs placed against it together.
- **A sheet naming none is drawn in the recorded composition**, which is what
  the twenty-eight sheets written before compositions existed carry. That is not
  a default to rely on: `tools/test-set-compositions.mjs` pins the count of
  sheets naming none at twenty-eight, so a new sheet that forgot the field fails
  rather than composing in a design another set already used.
- **The panel's freedom is where a set's consistency is bought.** The recorded
  ranges are what eleven hand composed sheets happened to span, and a
  composition narrows them so its own sheets sit beside each other without one
  looking mis-set. A sheet written for a set should therefore be written to the
  line count that fills the set's panel - 20 to 26 lines for
  `javascript-general` and for `javascript-master`, 19 to 24 for
  `javascript-elements`, 19 to 26 for
  `javascript-statements` and for `javascript-async`, 20 to 28 for
  `javascript-dom` and for `javascript-versions`, 19 to 25 for
  `javascript-classes`, 19 to 26 for `html-css-maps`, and 13 to 17 for
  `markdown-writing`, whose panel shape
  C shortens - rather than to
  whatever length the example came out at. **Each set has its own window and
  the window is its top padding's doing**: the two bounds are where the fill
  floor stops being reachable and where the spacing floor is crossed, so a
  composition that moves its padding moves both. Measure it rather than
  assuming the set before it, by composing a document of each length and
  reading `variation.notes`.
- **A treatment is the set's own, so a check that names one is held per set.**
  Which display run leads the scale is the composition's decision - the
  recorded composition leads with the brand wordmark, `javascript-general` with
  the title, `javascript-elements` with nothing much, `javascript-statements`
  with the brand again and the title promoted to second behind it,
  `javascript-dom` with the title over a follow line that leaves the wordmark
  last of the three, `javascript-versions` with the follow line itself,
  which leaves the title last, `javascript-async` with the title and the
  wordmark level at one cap, `javascript-classes` with the follow line over
  the title, which leaves the wordmark last and is the sixth and final ordering
  of the three, `javascript-master` with the title and the follow line level
  at one cap, which is the third and last of the ties, and `html-css-maps` with
  the title over a follow line and the wordmark taken out of the display scale
  altogether, level with the body - and the two checks below
  read the ordering off the set's own scale rather than holding every set to
  one. `tools/test-set-compositions.mjs` carries a `TREATMENT` entry per
  composed set naming the claim its factors are chosen to make, and a new set
  adds one: without it the case fails rather than passing a scale whose
  treatment nothing states.
- **Two checks, because a correct record is not a correct sheet.** The first
  reads the record against `DESIGN_LANGUAGE.md` - every figure, and the two
  things in that record that are not figures in a table. The first, since
  `1.0.0-alpha.1.13.2`: where a section says in prose what colour its accent
  draws, the word has to be its own accent's rather than the word a paragraph
  copied from another composition's record brought with it. The second, found on
  2026.11.27: where a section states a row count in prose - its own set's, or
  one it attributes to another set by the order that set was drawn in - the
  figure is read back off the `code` length of the documents that set holds. So
  **state a figure rather than a ranking.** The fourth composition's record
  closed *"the longest of the three at 24 rows each"* over a count that was
  correct, and the ranking was false both by rows and by panel height while
  nothing could read it; a comparison written as the other set's figure fails
  the day it goes stale. **It reads a composition's
  figures inside that composition's own record section**, since `1.0.0-alpha.1.14.0`:
  two sections head their palette table with the same words, so a heading
  looked up across the whole document would check the fourth composition's
  palette against the third's table and report it correct.

  The second composes every sheet naming a composition in a real engine and
  measures what was drawn. It passed 47 of 47 against the third composition on
  the day that composition shipped with a glyph collision and a letterboxed
  footer raster in it, and it was right to: both were in what an engine does
  with figures that were themselves correct. The browser case is where a new set
  finds out whether its type collides at the cap it chose and whether its brand
  slots have the aspect their rasters need.

### A demo belongs to the folder, not to the kind

**Any cheatsheet but a `none` one may carry a `demo/index.html`**, and the page
frames it beside whatever the sheet's kind already puts under the sheet: a `run`
sheet shows its console output *and* its controls, a `read` sheet its source
*and* its controls, and an `embed` the controls alone. Added 2026.12.19.

A declared `kind: none` is the one kind that may not carry one, and that did not
change: the gate refuses a `demo/` folder beside it with `kind is "none" but a
demo/ folder is present`, so `node tools/build-manifest.mjs --check` fails and
the Pages deploy with it. The page would frame such a demo - the builder records
`demoEntry` for the folder whatever the kind - which is exactly why the gate is
where the refusal lives. Nothing is lost by it either, because a folder holding
a demo and nothing else is an `embed`: the controls alone is a kind rather than
the absence of one.

Until then a demo and a kind were one fact. `tools/build-manifest.mjs` read a
`demo/` folder as proof of `embed`, so a folder holding a script and a demo
became an `embed`: its script was never injected, the three console lines were
hidden on a sheet whose payload still logged, and choosing `embed` to get
controls meant giving up the payload. The catalog now records `demoEntry` apart
from the kind, and the page frames whatever it finds there.

So **the payload decides the kind and the folder decides the frame**. An
`embed` is what a folder whose only payload is its demo detects as, which is
every `embed` in the catalog; `tools/test-build-manifest.mjs` holds both
readings.

**A demo takes its sheet's colours when the page frames it.** The page sends
the set composition's ground, its near-paper ink, its accent and its middle
tone over a named channel, and the demo applies them to the four custom
properties its own `:root` declares - so controls read as part of the sheet they
illustrate rather than as a second design beside it. Opened in its own tab a demo
receives nothing and keeps the site's dark theme, which is what its `:root` block
holds - so write the defaults as the dark table in `DESIGN_LANGUAGE.md` gives
them and let the message be an addition.

**Two of the six roles are measured rather than mapped, and both are about text
on something.** `demoPalette` in `api/cheatsheet/theme.mjs` is where the
measuring happens - the page's `paletteFor` calls it, and so does the suite that
holds a framed demo to the text floor, so there is one reading of each rather
than two.

- **`--report`** is what a report line is set in: the accent where the accent
  clears the text floor on that set's own ground, and the panel's string ink
  where it does not, because reporting is text and `javascript-classes` draws
  its tangerine at 4.03:1 on its cerulean.
- **`--marked`** is what text sitting **on** the `--edge` fill is read in, and it
  is the mirror image of the first. The edge is a boundary colour, held to the
  3:1 floor rather than to the text floor, and two demos fill the row they mark
  with it. A set's near-paper ink on its own middle tone is 1.86:1 to 2.84:1
  across the fourteen compositions, so sending the ink for that fill sends a
  pairing no reader can read: `li[aria-current="page"]` in **History And Session
  Entries** and **The Navigation API** drew `#F6F7E7` on `#B4B69C` at 1.92:1,
  measured in the engine on 2026.12.26, at every width the page frames a demo at.
  The ground reads on it instead, at 4.97:1 at the closest across the fourteen.

**Measured means the better of the two is sent, and the floor is held
elsewhere.** `demoPalette` sends whichever of a theme's two extremes reaches
further on the fill - which is the ink for the site's own dark theme, at 4.57:1
against the ground's 4.05:1, and why a demo in its own tab keeps the `--marked`
its `:root` declares. What asserts that the better of the two is good enough is
`tools/test-demo-pages-browser.mjs`: the framed walk now sends the palette the
way the page sends it and holds every ink-on-fill pairing a demo draws to
`CONTRAST.text`, read off the engine after the presses that put a row, a line or
a dialog in the document. A role that is mapped rather than measured is the thing
that claim exists to catch, so **add a role by measuring it** - and if a new role
cannot be measured, it is a value the demos should be declaring themselves.

The channel is `cheatsheet-demo`, and it carries values in both directions and
nothing else. A demo may send the numbers its controls now hold, which is what
moves a chart the sheet declares - see **A chart a control moves** below. The
frame has no origin of its own, so neither end can reach the other's document:
the page accepts a message only from the window of the frame it currently has,
and a demo only from `parent`.

### What a framed demo may rely on

A `demo/index.html` is loaded by the page into an `iframe`
carrying `sandbox="allow-scripts allow-forms"`, and nothing else. Settled on
2026.10.27, once for the catalog rather than per sheet, so a demo is written
against one answer; `allow-forms` was added on 2026.10.28, for the reason the
last row of the table below gives.

**What that grant takes away**, because `allow-scripts` alone gives the frame
an opaque origin:

| | In the frame | Opening `demo/index.html` directly |
| --- | --- | --- |
| `localStorage`, `sessionStorage` | Access throws `SecurityError` | Works |
| `navigator.clipboard` | `undefined` - an opaque origin is not a secure context | Works on `https` and on `localhost` |
| Cookies, `document.domain`, reaching `parent` | Refused | Same origin as the site |
| `fetch`, `URL`, `AbortController`, the observers, `dialog.showModal` | All work | All work |
| `<form method="dialog">`, any form submission | Works, with `allow-forms` granted | Works |

The last row is why the grant is two tokens rather than one. Opening a
`dialog` needs nothing, but closing one from inside itself is a form
submission, so under `allow-scripts` alone the **Clipboard and Dialogs**
demo's two in-dialog buttons did nothing and Escape was the only route out.
`allow-forms` buys form submission and nothing else - the frame keeps its
opaque origin, and `allow-top-navigation` is still absent, so a form cannot
move the page the reader is on.

`allow-same-origin` is deliberately not granted. Beside `allow-scripts` it is
not a weaker sandbox but no sandbox: the frame becomes same-origin with the
page, so it can reach `parent.document`, take the `sandbox` attribute off its
own frame and reload itself unrestricted - and write into the site's own
storage on the way. `allow-modals` is not granted either, and is not needed: it
governs `alert`, `confirm`, `prompt` and `print`, not a `dialog` element.

So **a demo reports a refusal rather than assuming a capability**. Reach for
storage or the clipboard through a guard, write the refusal into the demo's own
log panel, and let that be part of what the demo teaches - an opaque origin
having no storage is a true and useful thing for a storage cheatsheet to show.
A demo that throws instead shows a reader nothing. Under the frame the page
offers a link to the same demo in its own tab, which is where a reader goes for
the half the sandbox withholds.

**Fit the frame.** Its height is fixed, measured from the five demos that
existed when it was fixed, at every width the page can give them: **672px**
above the page's phone query, where the frame is 736px across at its narrowest,
and **832px** below its 767px edge, where it narrows to 288px on the smallest
phone. The frame sits below the row at every width, so its box is the page's
own measure less its gutter and neither figure moved when the row's split moved
to 1324px. Both are the tallest demo rounded up to the page's 8px step. A taller
demo scrolls inside the frame rather than being clipped, which is the fallback
and not the intention - a demo that needs more room is better split than
scrolled.

**A demo added since is measured against those two heights rather than
reopening them, and it is measured with every control pressed twice and then
pressed again until its log panel stops growing.** The frame carries a 1px
border under a border-box rule, so what a demo actually gets is **734px by
670px** wide and **286px by 830px** narrow. Read at those boxes, the tallest
each group reaches is:

| Group | Wide | Narrow |
| --- | --- | --- |
| The five of `html-apis`, added 2026.10.26 | 660px, `element-observers` | 782px, `element-observers` |
| The four of **JS Elements**, added 2026.11.24 | 514px, **Finding and Traversing** | 816px, **Creating and Inserting** |
| The six of **JS DOM**, added 2026.11.29 | 561px, **Forms and Validity** | 819px, **Text and Templates** |

The date names when a group arrived; every figure in the table was re-read on
2026.12.03, which is when the panel came to be filled rather than emptied, and
the **JS Elements** row again on 2026.12.27, when the filling pass came to watch
the document as well as the panel, and on 2026.12.29, when it came to press on
past a round that grew neither box - see **Growing is read in both boxes** and
**A control grows nothing for a while before it grows nothing for good** below.
**Creating and Inserting** set both figures in that row, then only the wide one,
and now only the narrow one at 816px: capping its panel on 2026.12.29 brought its
wide figure down from 526px to 496px and left **Finding and Traversing** setting
that one at 514px, while the pass reaching the seventh press of `markup` took its
narrow figure from the 798px it was credited with to the 816px it actually
reaches. All fifteen are inside the two heights. `element-observers` still sets
the wide one, with 10px of slack where the same demo had 48px when only the first
two presses were read; **Text and Templates** sets the narrow one with 11px, and
**Creating and Inserting** is next with 14px. Every figure is
reported by `node --test tools/test-demo-pages-browser.mjs` as a diagnostic, one
per demo and per box, so the table is read off a run rather than measured by
hand. Measure a new demo the same way before committing it, and say so here if
it is ever the tallest.

**The row the gutter moved, re-read on 2026.12.28.** Giving each bounded box a
transparent border to draw its scroll cue in costs it that border's height, and
the whole of it where the box had no vertical padding to give up: the two
`ol#entries` lists grew 26px each, `ul#basket` 10px, and each capped panel 2px,
with `element-observers` unmoved because its panel is sized border-box. Only the
**JS Elements** wide figure crossed anything - **Creating and Inserting** from
516px to 526px - and the caps themselves did not move, because the tightest demo
in the catalog is left with 10px of slack. The nine demos the three rows do not
name - seven more under `html-apis` and the two of **JS Math** - are inside both
heights as well: the tallest of them is `google-maps-embed` and
`google-maps-geocoding` at 805px narrow, 25px inside the box, and
`history-navigation-api` at 640px wide.

**And the narrow box crossed too, one press past where the pass could see.**
Read at 286 by 830 on 2026.12.28 with every control pressed eight times,
**Creating and Inserting** reached 836.34px in its 830px box from the seventh
press of `markup` - 6.34px over, and the suite was green over it because its
pressing pass broke at the second press of that control, which is the next
paragraph but one. The 10px above is the whole of the crossing even so: at the
cap `ul#basket` was drawn 146px before the change, its 128px of content under
8px of padding a side and a 1px border, and is drawn 156px after it, the same
content under a 14px gutter a side and no padding at all. **The 26px the override
item records is a different figure and not the one to carry**: that reading put
the 1px border back without putting the 8px of padding back with it, so it
measures the box against a state the repository never held, and its 810.3px
follows the same way. What the gutter did was spend a margin that was already
thin. The room came out of `ul#basket`, whose cap went from 8rem to 6rem on
2026.12.29: four rows where it held six, which `show` already costs a reader,
against a panel that is where this demo's answers are read.

**Press the controls, and press them twice - that is the reading that was
missed.** The figures first recorded for the two November sets, 753px narrow for
**JS Elements** and 775px for **JS DOM**, were read at rest, and at rest is the
one state a demo is never in while a reader is using it: a panel holding three
wrapped answers is taller than an empty one, and a control that appends to the
document leaves it taller again on the second press. Two demos were over their
box on 2026.12.01 when they were first read this way, and the room came out of
the demo in both cases, because the frame's height is one decision for all
fifteen:

- **Forms and Validity** read 775px at rest and 858px with its submit pressed,
  28px over the 830px it is given, which put `valid as sent: true` - the last
  line of the submit's own answer - below the fold of the thing that had just
  answered. Its opening paragraph went from four lines to three and three of its
  panel lines lost a line each, bringing it to 790px.
- **Element Observers** read exactly 670px at rest in the wide box, with no slack
  at all, and 694px with `#add` pressed twice, because `#add` appends a row to
  `#list` on every press and nothing bounded the list. The list is now bounded
  the way the demo's own log panel already was, with `max-height` and
  `overflow: auto`, and its opening paragraph went from four lines to two: 622px.
  That was not the end of it - see the next paragraph, which is the same demo
  two days later and the same control.

**Two presses is not every state either, and the log panel is why.** The suite
empties the panel before each press, which is what makes a line in it that
press's line - and so two rounds leave the panel holding one press's lines and
never more. A control that appends gets past that unaided: `#add` in **Element
Observers** writes a line to the panel and a row to the list on every press, and
read that way on 2026.12.03 the demo reached 686px in the wide box by its eighth
press, 16px over. Neither bound overflows alone - ten lines written straight into
the panel with one row in the list is inside the box, and the list at its cap
with a two-line panel is the 622px above - so the 16px was the two together, the
bounded list sitting 24px taller than the single row it opens with. The panel is
where the room was: `pre` declares `max-height: 10rem` under the default
content-box rule, so the 0.75rem of padding and the 1px border are added to it
and the panel is drawn 186px, 26px of height nobody declared. `box-sizing:
border-box` makes the declared cap the height it is drawn at: 660px, 10px of
slack, with both of the demo's own bounds left exactly as they read. The suite
now presses every control again with the panel left as it stood, and a control
that writes a line per press until the panel stops growing, so the figures above
are read in the state one button gets a reader to rather than in the state two
presses leave.

**Growing is read in both boxes since 2026.12.27, and reading only the panel
cost three demos.** The pressing pass above continues while a control is adding
something, and until then "adding something" meant a line in the log panel -
`now.lines > held.lines`, counted off the spans in `#log`. Every control in
**History And Session Entries** and **The Navigation API** opens with
`log.textContent = ""`, so the panel never gained, the loop broke after one press
of each control, and the control that actually grows those documents appends a
row to `ol#entries` and not a line to the panel. The pass read the demo in a
state one press reaches while a reader gets to twenty. It now continues while the
document's own bottom grows as well - `now.content > held.content`, a figure the
reader was already taking - and the first run that could reach twenty presses
failed three demos at once, each for the same reason and each fixed the same way:

| Demo | Reached | Its box | What grew |
| --- | --- | --- | --- |
| **History And Session Entries** | 866px narrow | 830px | `ol#entries`, a row per `pushState` |
| **The Navigation API** | 1108px wide | 670px | `ol#entries`, a row per navigation |
| **Creating and Inserting** | 1731px wide | 670px | `ul#basket`, which four of its five controls fill |

All three now carry the cap and the standing scroll cue their own log panel
carries, for the reason the next paragraph gives, and each brings the row a press
wrote back into view - which is the cost the cap itself turned out to have, and
is covered under **A cap hides the row the press wrote** below. The two readings
that were clean over all of it are worth naming: the height claim was green
because it could not reach the state, and the sideways claim was green because a
row that wraps is not a row that is cut. **A pass that stops early is not a pass
that found nothing**, and the only thing that tells the two apart is what it was
watching.

**A control grows nothing for a while before it grows nothing for good, and
reading both boxes was not enough on its own.** Watching the document as well as
the panel still left the pass breaking the first round a control moved neither,
and a control can leave both standing still for several presses and then move
one - because what it lengthens is a line inside a box with its own cap, and the
document only hears about it when that line wraps. `markup` in **Creating and
Inserting** is that control: pressed after `#batch` it grows neither box on
presses 1 to 4, first grows the document on press 5 and took it 6.34px past the
narrow frame on press 7, while the pass broke at press **2** and reported 798px
with the demo 6px over. So a round that grew neither box is counted rather than
fatal since 2026.12.29, and only a run of `FILL_PATIENCE` of them gives up - six,
against the run of four it has to clear, with `pinned` still breaking at once
because a panel past its own cap can never take the document higher. **That is
also what makes a cap on the panel the demo's business and not the pass's**: with
nothing bounding `pre#log`, `markup`'s report line wrapped further for as long as
a reader kept pressing and the demo reached 971px in its 832px box by the
nineteenth press, which the pass found the first run it could get there. The
panel is capped at 9rem now, with the cue every capped panel draws.

**A control that appends to the document is bounded by the demo, not by the
frame.** A log panel that appends rather than clearing, a list a control adds
to, a tree a control grows - each needs a height of its own and
`overflow: auto`, or the demo is one a reader can push past the frame by
pressing a button twice. **A list that scrolls owes a reader the same cue a
panel that scrolls does**, so a bounded list carries the standing scroll cue
below as well as the cap: the same layers, read against the list's own ground and
its own edge. The frame scrolling is the honest fallback and not the intention.
Two of the six **JS DOM** demos had already been shortened for the same reason
when they were first written, by their opening paragraph, which is the one part
of a demo that costs lines at 286px and teaches nothing a control cannot.

**A cap hides the row the press wrote, and that is the second thing a bounded
list owes.** The cue says there is more behind the scroll; it does not put the
row a press just appended in front of the reader, and no demo moved its list
after writing to it. The two history demos rebuild theirs from nothing -
`list.textContent = ""` at the top of `draw()` - which returns `scrollTop` to 0,
so a press past the cap appends a row that is not on screen and the box does not
move. Measured on 2026.12.27, at the two boxes the page gives a frame:

| Demo | Box | Last row part-hidden | Last row at 0px |
| --- | --- | --- | --- |
| **History And Session Entries** | 734 x 670 | 7th press, 2.63px of 31.59 | - |
| **History And Session Entries** | 286 x 830 | 3rd press, 23.81px | 5th press |
| **The Navigation API** | both | 4th press, 2.63px | 5th press |
| **Creating and Inserting** | both | 5th press, 1.66px | 6th press |

In both history demos the row that went off screen carried `aria-current="page"`
- the current entry, which is the subject of both sheets - and at the wide box
the panel read `still 5 entry(s)` while the list showed four. **So a press that
writes into a bounded list brings that row into view**, with the list's own
`scrollTop` and nothing else: `scrollIntoView` answers the same question and is
free to scroll an ancestor with it, and the one thing a framed demo may never
move is the page framing it. The row is the one the list marks where it marks
one, and the row the press appended otherwise. `#list` in **Element Observers**
is bounded the same way and was in the same state, from its third press.
`node --test tools/test-demo-pages-browser.mjs` holds it, per press and at both
boxes, for every bounded list in the catalog.

**A cap that bounds a panel has a cost, and the panel pays it in the cue.** The
bound above is what keeps a demo inside its frame, and it buys that by putting
whatever a press writes past the cap behind a scroll - which, on a press, is the
end of the answer and so the line that answers the control. Nine of the
twenty-four demos cap their log panel: the three Google Maps demos, the two
Geolocation demos, the two history demos, **Element Observers** and, since
2026.12.29, **Creating and Inserting**. Where one
does, the panel has to draw its own cue that there is more below, because the
engine's cannot be relied on to: headed desktop Chromium draws a 15px classic
scrollbar, while headless Chromium and every phone engine draw an overlay one,
measured at a 0px gutter on all of them. `scrollbar-gutter: stable` is not the
answer either - it reserves blank space rather than drawing anything, and the
specification gives it no effect on an overlay scrollbar at all. **Show the
iframe** in **Google Maps Embed** was the case a cue alone did not answer - ten
lines in a box drawn to hold six and a half, with `src`, the attribute that sheet
is about, among the four below the fold - and its listing is now folded the way a
reader pastes it, five lines that fit the box at the wide width. Measured on
2026.12.23: nothing is left behind the scroll at the wide box on any demo, and at
286px four presses across the three maps demos still are, cued.

**The cue is drawn in a gutter outside the scrollport, and the document says
which edges to draw it at.** It began as the standing CSS scroll shadow - two
covers in the ground colour attached `local`, so they scroll with the content,
listed over two bands pinned to the box - and that mechanism is conditional with
nothing but a background, which is what recommended it. The price is that the
band is a background layer of the box the content is in, so a line of the
content's own text is read on it. `--edge` is a boundary colour, held to 3:1 on
the ground and not to the text floor, and on 2026.12.27 the three bounded lists
drew `#F6F7E7` on `#B2B49A` at **1.96:1** where a row sat under a band's opaque
end, while **Geolocation Permissions** drew a report line at **1.36:1**. No
colour answers it: on a dark ground, a band a reader's ink clears 4.5:1 on misses
the 3:1 floor against the ground, measured across all fourteen palettes the page
can send a demo.

So, since 2026.12.28, each of those boxes carries a **transparent border as a
gutter** - `overflow` clips content to the padding box, so a border is the one
part of a scrolling box no line of text is ever drawn over - with the 1px edge
moved to an `outline` at `outline-offset: -1px`, because a border has one width a
side and that width is the gutter now. Two pinned bands are drawn from the border
box, 14px into the 14px gutter, in the colour the outline draws. **And the
condition moves to the document**: a layer attached `local` is clipped to the
padding box whatever `background-clip` asks for - measured in the engine on
2026.12.28, with the identical layer pinned painting the gutter and `local`
painting none of it - so nothing in a background can uncover a band that sits
there. Each box carries `data-more`, written from its own `scrollTop` after every
write and every scroll, and the two rules it turns on give each band its height:

```css
 pre {
  padding: 0 0.75rem;
  max-height: 10rem;
  overflow: auto;
  border: 0.875rem solid transparent;
  border-left-width: 0;
  border-right-width: 0;
  border-radius: 6px;
  outline: 1px solid var(--edge);
  outline-offset: -1px;
  --cue-top: 0;
  --cue-bottom: 0;
  background:
   linear-gradient(var(--edge), transparent) top / 100% var(--cue-top) border-box no-repeat,
   linear-gradient(transparent, var(--edge)) bottom / 100% var(--cue-bottom) border-box no-repeat,
   var(--ground);
 }
 [data-more~="top"] { --cue-top: 0.875rem; }
 [data-more~="bottom"] { --cue-bottom: 0.875rem; }
```

The gutter costs the box 28px of outer height where it had no vertical padding to
give up, and 4px where it had 12px, which is why the caps themselves did not
move: the tightest demo in the catalog is left with 10px of slack at the wide box
and the narrow figures are in **Fit the frame** above.

`node --test tools/test-demo-pages-browser.mjs` holds every press at both widths
to leaving the document no taller than the frame, so the next demo that outgrows
one says so rather than waiting to be measured by hand. It holds the panel to
the same reading since 2026.12.23: a press that leaves part of its own answer
behind the panel's scroll is a failure unless the box draws the cue, and the
figure is reported as a diagnostic per demo and per box beside the slack. Since
2026.12.28 the recipe it holds a box to is the behaviour rather than the
mechanism - a band pinned to the box, drawn from its border box, no taller than
the gutter, in the colour the box's edge is drawn in, taller than that edge,
clearing 3:1 on the ground, and drawn at exactly the edges the box's own scroll
position owes one - and every half of it is driven wrong against a real engine in
the same file, including the two about where the box stands.

**And every line a bounded box draws is scored against the backdrop actually
painted behind it.** The text-on-fill claim added on 2026.12.27 walks
`background-color` up the ancestors, which for one of these boxes finds its final
`var(--ground)` layer and never the gradient above it - so it passed over the
band entirely, and the 1.96:1 and 1.36:1 above were measured by hand rather than
by the suite. The reading is taken off the engine: the box's text is made
transparent, the scrollport is screenshotted, each device-pixel row of it is
averaged, and every line box is scored against the colour behind its own glyphs,
under the palette the page sends. The glyph band rather than the whole line box,
because a line at either end of a scroll is routinely cut by the scrollport and
half-leading carries no ink. The two readings are kept apart on purpose and the
file asserts the difference: with the band driven back inside the scrollport the
painted reading names it and the declared one still does not.

**Which panel that difference is driven on is searched for, since 2026.12.29.**
Whether a band inside the scrollport puts a reader's ink under the text floor is
the palette's arithmetic rather than the demo's: the `javascript-elements`
palette draws its edge at `#8FA3A9`, and a report line on that band reads 5.86:1,
over the floor. It is still a defect there, in the other half of the trade the
gutter exists for - a band a reader's ink clears misses the 3:1 the band owes the
ground - but it is not a defect this reading can name, so it is no witness for
the case that the reading can fail at all. Taking whichever clean panel came
first off the tally made the case depend on catalog order, and capping the panel
of **Creating and Inserting** moved a non-witness to the front and failed a case
with nothing wrong with it. Every clean panel is now driven wrong in turn, each
has to show the band at all - a figure below the one it read with the band in its
gutter - and the floor-miss is asserted of the first whose palette can produce
one, with a failure naming every pairing tried where the catalog holds none.

**The same question sideways is a different one, and it is held since
2026.12.26.** The height reading above is the document against the frame, and
the reflow reading at 320px is the page against the window - both are about the
page as a whole, and both are clean at the moment a reader is losing text inside
it. An ancestor with `overflow: hidden` absorbs an overrun before it ever
reaches the document, so a row too long to break is cut with no scrollbar and no
cue while every figure above it reads as fitting. `#entries` in **History And
Session Entries** was in exactly that state on the day it shipped: the list clips
to keep its rounded corners, its rows were set in a monospace font with no
wrapping rule, and the one 32 character token the demo exists to show -
`{"view":"orders","sort":"price"}` - ran 18px past a 238px box at the narrow
frame. The walk now reads every element against its own box at both widths,
after the presses that put the content there, and fails where the element or the
one holding it clips what will not fit. **A control the engine scrolls for the
reader is left out**: a text input computes `overflow: hidden` and is scrolled
by the caret, so `#address` in **URL and Query Strings** holds a 432px address
in a 238px box by design and no declaration would change it. The fix where it is
a real one is `overflow-wrap: anywhere` on the child, which the log panel of
every demo already carries, and the failure names the element, the box, the
overrun, which of the two clips it, and the text that was being read.

**What that reading asks for is the whole recipe, since 2026.12.24, and not the
attachment alone.** The first version of it read `background-attachment` and
nothing else, so `local` beside any one other value passed - which three
stylesheets a reader would see no band in all satisfy: a band written in the
ground colour paints nothing, a band whose size falls to the border's own `1px`
reads as the border it sits against, and listing the covers after the bands pins
a band at both edges at every scroll position. So each half is now read as
itself, off the computed style: a cover resolves to the panel's
`background-color`, a band to its `border-top-color`, the bands are listed after
the covers in `background-image`, each band is drawn taller than
`border-top-width`, and the band clears the 3:1 floor on the ground it sits on -
the same floor `tools/test-contrast.mjs` holds the page's own non-text marks to.
Still read off the computed style rather than off a screenshot, and for the same
reason: none of those claims names a colour, so the palette a set composition
sends a demo over the channel is measured and never written down. Two cases at
the foot of that file keep it honest - one that some demo in the catalog draws
the recipe, so the claim has a panel it is true of, and one that drives the three
defects above into a real engine, along with the pinned covers the first reading
did catch, and requires the recipe to name whichever half was broken.

The boxes it frames at carry no border, so it reads 736 by 672 and 288 by 832 -
two pixels more than the page gives each way; the diagnostic it reports takes
those two pixels back off, so its figure is the one the table above records.

**A press is not the whole of what a demo answers, and a gesture is the rest of
it.** **Element Observers** teaches three observers and two of them answer the
reader's hand rather than a control: an `IntersectionObserver` rooted at its
scrolling strip, which reports once half its panel is inside it, and a
`ResizeObserver` reading `entry.contentRect` as the box's own grabber is
dragged. Nothing in `tools/` drove either until 2026.12.04, so a change to the
threshold, the `contentRect` read, the `resize` rule or the class the crossing
toggles left every case in the suite green with two thirds of what that sheet
teaches broken. The walk now steps every container a reader can scroll and drags
every element a reader can resize, on a frame loaded fresh after the filling
pass - fresh because `#stop` disconnects all three observers and the filling pass
presses it - and holds each gesture to answering in both halves: a line in the
panel, and the document drawn the way the line says it is. **The targets are
found by computed style rather than by id** - an `overflow-y` of `auto` or
`scroll` with content taller than the box, and a `resize` of anything but `none`
under an `overflow` that lets it take effect - so a new demo offering a gesture
is covered by being written, and the fourteen that offer neither are skipped.
Neither gesture takes a demo past its box: the figures in the table above are
still the tallest **Element Observers** reaches, and each gesture is reported
beside them as a diagnostic - the steps the strip took to its crossing, and the
box going from 370px to 248px across in the wide frame and 146px to 98px in the
narrow one.

**A gesture found by style can stop being found, which is the one way this pass
goes quiet.** Take `resize: horizontal` off `#box` and there is nothing for the
drag to find, so it asserts nothing and every case stays green over an observer
no reader can drive. One case at the foot of the file holds against that: the
pass has to have found each gesture somewhere in the catalog. Counting demos
would be the wrong guard - one is the right answer today and zero is the right
answer for a catalog that teaches no observer by gesture - so a catalog that
genuinely stops teaching one retires the claim there deliberately rather than
letting it fall silent.

**One of the five things that could break is not pinned by any of this, and the
DOM is why.** Dropping `root: document.querySelector("#scroller")` from the
observer, so it reads against the viewport instead of the strip, was measured on
2026.12.04 as changing nothing at all: the crossing fires at the same scroll
position, at the same ratio, and the suite reports identical figures. An
`IntersectionObserver` clips its target against every scrolling ancestor whether
or not one of them is named as the root, and `#scroller` is such an ancestor - so
for this layout the option is redundant with the clipping it describes. It still
earns its place in what the sheet teaches, and it would matter the moment the
strip stopped clipping or the frame grew shorter than it. What it cannot be is a
thing a test observes from outside, so **do not read a green suite as saying the
root is right**; read it as saying the crossing, the drawing, the figures and the
fit are.

`node --test tools/test-example-selection.mjs` holds all of it: the grant, that
the markup ships no frame for a `src` to be rewritten on, that a sheet whose
folder holds a demo frames the document the manifest records and one whose
folder holds none frames nothing, that a `run` sheet with a demo gets both its
injected payload and its frame, that the frame comes down on the next selection
and on a category change, and that the demo inside it answers its own controls.

### One document, closed once

A `demo/index.html` closes `body` once and `html` once, in that order, with
nothing but whitespace after the `</html>`. It is the shape a reader meets when
they open the file, and it is the one thing about a demo page the engine will
not tell you: a parser folds a second closing pair into whitespace at the end of
`body`, so a document holding two of each parses to one of each and every case
that reads the rendered page stays green.

That is how three demos shipped with `</script></body></html></body></html>` in
1.37.0 and were found by reading the source rather than by any test. **A demo
that holds a second document does so inside a script**, as a template literal
for a `srcdoc`, and that nested document's closers are a script's data rather
than this one's markup:

```html
<script type="module">
 const WITNESS = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"></head><body>
<p>Frame <b id="said">waiting</b></p>
<script>
 document.querySelector("#said").textContent = "heard";
<\/script>
</body></html>`;
 document.querySelector("#one").srcdoc = WITNESS;
</script>
```

The nested `</script>` has to be written `<\/script>` or the outer block ends at
it, which is also what makes the claim readable: `node --test
tools/test-demo-pages-browser.mjs` takes every script and style block out of the
source before counting, so a document nested in a literal is not read as markup,
and then reads the tail off the raw file.

### A chart a control moves

A cheatsheet whose folder holds a demo may also declare a **chart** in its
`sheet.json`, and the page draws it in the row beside the frame. Added
2026.12.19, and it is the first thing this layer composes that changes after it
is drawn.

```json
"chart": {
  "label": "Digits in base ** exponent",
  "x": { "label": "exponent", "min": 0, "max": 10 },
  "y": { "label": "log10 of the result", "min": 0, "max": 10 },
  "point": { "x": 1, "y": 0.3 }
}
```

**A document declares a figure and never a picture.** Two axes, a name and
where the point starts is the whole of it: no colour, no size and no position,
because `composeChart` in `api/cheatsheet/chart.mjs` draws it in the set
composition the sheet names and the page scales it to whatever the row leaves.
A chart drawn in the site's palette beside a sheet drawn in its set's would read
as a second thing on the page, which is the reason the figure is composed
through the API rather than written as markup in `index.html`.

**One point on two axes is the model and will stay the model.** That is what a
pair of controls can say - two sliders are two numbers - and a second series, a
legend or a line of best fit would each be a feature with no caller. A value off
the end of an axis is clamped to the edge it ran off rather than refused: a
reading that grew past the top is the thing a reader most wants to see, and the
line under the chart still names the number.

**The demo sends values and the page draws them.** On every `input` the demo
posts `{ channel: "cheatsheet-demo", type: "values", values: { x, y } }` to
`parent`, and the page redraws from it. Listen for `input` rather than `change`:
`change` fires when a handle is let go, so a figure wired to it follows the
gesture only once the gesture is over. The page takes two finite numbers and
drops everything else - a string, an object, a function - because what arrives
from a sandboxed document is not trusted to be a coordinate, and it accepts a
message only from the window of the frame the current selection put in the
document. The channel comes down with that frame: `clearDemo` nulls it, so a
message from a frame the reader has moved on from is dropped by the first line
of the handler.

**A chart halves the frame, so measure the demo at that width too.** The two sit
in one row that splits at a 320px basis, so above the page's phone query a
charted sheet gives its demo half the column it would have had alone. Measured
on 2026.12.19 at a 1400px viewport, the frame is **638px** across where **Fit
the frame** above measures 734px, with the chart 638 by 479 beside it; below the
767px edge the two stack and the frame keeps its 358px, with the chart under it
rather than beside it. The frame's two heights do not change, so a demo that
reflows taller at the halved width scrolls inside it - the same honest fallback
a demo too tall for the wide box already has.

**Powers and Logs** has room at both of them. Measured the same day, its
document reaches 457px in the 670px the halved frame leaves and 584px in the
830px the stacked one leaves, so neither scrolls. A demo written for a charted
sheet is measured in a 638px frame rather than in the 734px box the figures
above are read at, and the heights it is held to are still those two.

`node --test tools/test-example-selection.mjs` holds the channel - what it
carries, where it carries it from, and that it and the figure come down
together - and `node --test tools/test-demo-pages-browser.mjs` holds the thing
a reader does: it moves each slider to its top through the frame, reads the
drawn point before and after, and presses the reset to see both come back. That
one case reaches `index.html` rather than the framed harness, because a chart
is the page's element and the harness has no page to draw one in.

**Say only what the page did.** A demo teaches through the lines it writes into
its log panel, so a line that reads fluently and is not true of the document is
the one defect a reader cannot tell from the lesson. Two of the four **JS
Elements** demos shipped with one on 2026.11.24: `#grow` in **Measuring and
Styling** reported a width `max-width: 100%` had clamped away, and `#markup` in
**Creating and Inserting** reported `2 child element`. Both are now held by
`node --test tools/test-demo-pages-browser.mjs`, which presses every control
twice at each of the frame's two widths and reads what the panel said against
the document behind it: a width a line says landed is a width something
measures, or the line says the write was clamped; a line saying so is drawn in
the refusal amber rather than the accent, since it is what excuses a width the
layout did not take; and a count that crosses one takes its wording with it.
Three things follow for a new demo - **report the clamp, the refusal or the
figure the layout actually produced** rather than the one that was asked for,
**write that refusal through the demo's own `warn` rather than its `report`**
so the line a reader reads as a refusal is one, and **write a count's noun off
the count** rather than hardcoding either number.

**A line that names a rule names the rule that drew.** The three claims above
read a line against a figure the document measures, and a line can be wrong
without naming a figure at all. **Styling The Boundary** shipped with two such
lines on 2026.12.30, on the one sheet of its three whose subject is which
selector reaches across the boundary: `#warn-state` interpolated the computed
border colour into fixed wording naming `:host([state="warn"])`, so the press
that took the state *off* named a rule the host no longer matched; and `#reach`,
the control for the sheet's own closing lines about a custom property crossing
the boundary, reported a border colour in the row's own left-to-right order that
`:host([state="warn"])` was holding two buttons earlier, with no word that the
value it had just set was outranked. Both read fluently, both named something
real, and all fifteen claims were green over them.

So two more, held per press at both widths by the same walk:

- **A line naming a selector is drawn while the element it is read against
  matches it.** Read off the root's own host, which is what `:host()` and
  `:host-context()` are read against, and a selector the engine cannot parse is
  read as holding - the claim is about the host's state, not about syntax.
- **A press that reports a computed colour moved one**, or the panel says it did
  not. Read off the colours every element computes, the open roots included,
  before and after the press; geometry is left out, because a panel filling moves
  its own height on every press and a reading carrying one could never be equal.

Two more things follow for a new demo, and both are about writing the wording off
the state rather than off the control's name. **Name the rule the state the press
just wrote makes apply**, which on a toggle is not the rule the control is about:
off the warn state the host stops matching `:host([state="warn"])` and the border
is the base rule's again, so the line says `:host`. And **say when a press moved
nothing** - outranked by a rule that comes after it, or asked for a value already
in place - through the demo's own `warn`, which is the escape the colour claim
grants and the only one it grants.

### What a `kind: read` payload may rely on

A `read` sheet's payload is fetched by the page and listed under the sheet as
escaped source, in a box below the row where an `embed` sheet's demo is framed.
Settled on 2026.12.08, and it is the section above read once more for the kind
the page had nothing for: an `embed` payload is a document to run, so it needs
an origin of its own and a sandbox to withhold it, and a `read` payload is a
file to look at, so it needs neither.

What that means for a payload author:

| | A `read` payload | An `embed` demo |
| --- | --- | --- |
| How the page uses it | Fetched and set as `textContent` | Loaded into an `iframe` |
| What runs | Nothing | The document, under `sandbox="allow-scripts allow-forms"` |
| What the reader is given | The file, as it is on disk | The demo, and its own controls |
| What the file may assume about the page | Nothing at all | The grant in the table above |

**Nothing in a `read` payload runs, so nothing in one needs to be safe to
run.** It is the file as a reader would meet it in an editor, and that is the
whole of the contract. Three things follow:

- **It is listed as text and never parsed.** `textContent` escapes whatever the
  file holds, so the six `general-html-overview` payloads are listed as the
  markup they are rather than drawn as a second document inside the page. A
  payload is never written to be *rendered* here.
- **The listing is a monospace box, so columns line up.** A payload aligned by
  hand - a table of ES5 against ES2015, a column of comments - keeps that
  alignment, which is a thing it can only have in a face whose glyphs are one
  width. Write it to be read at 79 columns or fewer: the box scrolls sideways
  past that on a phone, which is the fallback rather than the intention.
- **Length costs the reader a scroll and nothing else.** The box is bounded at
  the demo frame's own two heights - 672px wide, 832px below the page's 767px
  edge - and scrolls inside them. The longest payload in the catalog is 81
  lines; a payload much past that is better split into two cheatsheets than
  listed in full, for the same reason a demo that outgrows its frame is.
- **And the box is in the tab order, because WebKit does not put it there.** A
  listing bounded in both axes is only as readable as the reader's ability to
  scroll it, and a pointer is not the only way anybody reads. Measured on
  2026.12.08 at 390x844: chromium and firefox focus the box without being
  asked, and webkit does not in a sequence long enough to cycle the page
  twice - Safari's own default for a scroll container rather than a bug to
  wait out. A reader with no pointer got 39 of the longest payload's 81 lines
  and 46 of its 79 columns. So the `pre` carries `tabindex="0"`, with
  `role="region"` and an `aria-labelledby` naming the heading already above it,
  so a screen reader meets a named region rather than a bare focusable box, and
  the page's one focus ring - the rule the two dropdowns already use - draws on
  it, because a focusable element with no ring is a keyboard trap of its own
  kind. `docs/docs.css` settled the same question for `.table-scroll` on
  2026.11.13, and **What a generated page carries** in
  `docs/generating-from-a-site.html` settled it for the site generator's
  wrappers; this is the repository's own page taking the one remedy that
  document leaves to the markup's owner.

The page also says, on a `read` sheet and on neither other kind, that the sheet
is read rather than run, and offers the file in a tab of its own. That sentence
is the page's to write, not the payload's: **a payload does not introduce
itself.** The `code` array of `sheet.json` and the payload still carry the same
text, as **Adding a cheatsheet to a category that exists** requires, so a note
written into the payload's first line would be on the graphic too.

`node --test tools/test-example-selection.mjs` holds this half as it holds the
`embed` half: that a `read` sheet lists the payload the manifest records for it
and every other kind lists nothing, that the listing comes down on the next
selection and on a category change, that an unreadable payload says so rather
than leaving an empty box under its own heading, and that the page shows
something for `read` which it shows for neither of the other two kinds - which
is the case that fails if this surface is ever taken away again.

Four more cases hold the box itself, on the longest payload the catalog has,
read out of `cheatsheets.json` by kind rather than named: that the markup
carries `tabindex="0"` with its role and label, which is read off the source
text so a bare clone with no browser fails when the attribute goes; that a
keyboard reaches the box within a bounded run of Tab presses and the arrow keys
then scroll it; that `clientHeight` stays inside each of the two caps, read off
the stylesheet rather than retyped, while `scrollHeight` exceeds them, so the
cap is measured where it binds; and that scrolling the box to its end in both
axes leaves the document the height and the width it was, which is the claim
the caps are for. The last two were read by hand on 2026.12.08 and nothing in
the suite held them, and a cap nothing measures is a cap that stops being true.

### What a `kind: run` payload may rely on

A `run` payload is injected by the page as a module and is also **executed by
the suite**, which is the half an author forgets: `tools/test-example-comments.mjs`
runs every one of them and compares the trailing `//` comment on each line that
logs against what that line actually logged. So a comment on a `console.log` is
a claim under test, and a wrong one fails the suite rather than teaching the
wrong thing quietly. A comment opening `NOTE`, `IMPORTANT`, `WILL BE` or
`WOULD BE` is a remark and is compared against nothing.

The context the suite runs it in is narrower than the page's, and that
narrowness is the contract:

| | What is there | What is not |
| --- | --- | --- |
| Globals | `console`, and the language's own built-ins - `Promise`, `Map`, `Set`, `JSON`, `Object`, `Math`, `Date` | `setTimeout`, `fetch`, `document`, `window`, `AbortController`, `queueMicrotask`, `structuredClone` |

A browser global reads as a failure rather than as a skip, which is deliberate:
an example nobody can run is an example nobody can check.

Four things follow for an author, and the **JS Async** sheets are what found
each of them:

- **Asynchronous output is held exactly as synchronous output is**, since
  2026.12.15. `runExample` waits for the microtask queue before it compares, so
  a line that logs from a `then` handler or from the body after an `await`
  carries a claim that is checked. Before that it carried one that was skipped
  in silence, and the file still passed.
- **Nothing waits on a timer, because nothing can.** The context has no
  `setTimeout`, so asynchrony in an example is promises and microtasks and
  nothing else. An example that wanted a delay would be unrunnable here, and
  that is the right answer rather than a gap: a sheet teaches the model, and a
  timer teaches the host.
- **Top-level `await` is a syntax error.** The page injects the payload as a
  module, where it would be legal; the suite compiles it as a script with a
  `"use strict";` prologue, where it is not. Put the `await` inside an `async`
  function and call it, which is what a reader would write anyway.
- **Every promise has to be handled.** An unhandled rejection in the context is
  charged to whichever case was running when `runExample` awaited the queue, so
  it fails that sheet's case with the rejection as the error and the rest of the
  run carries on. A rejected promise written to be shown as rejected needs the
  `catch` or the `race` that reads it in the same synchronous turn it was made
  in.

One more thing the sheet owes rather than the payload: the `code` array and the
payload carry the same text, so a line written to fit the panel is a line
written into the example. Past the length its set allows, the panel steps the
example's cap down, `variation.notes` says so, and the set no longer composes
clean - which `tools/test-set-compositions.mjs` fails.

**The length a set allows is a width, and a character count is a shorthand for
it.** Each set's record names the figure that batch worked to - 93 characters
for the ninth, 75 for the tenth - and the two differ for two reasons an author
has to keep apart:

- **The panel's own measure**, which is the set's. It is the panel column less
  twice the leftmost line's inset, so a composition that sets its code further
  in has less room for it: the ninth's deepest inset leaves 2832 px and the
  tenth's leaves 2736.
- **The glyphs the line is made of**, which are the author's. A line of
  repeated letters is the widest a line of its length can be and a line of
  ordinary JavaScript is nowhere near it: measured at a 53 px cap, 75 repeated
  letters are 3073.90 px where 74 characters of
  `const counted = new Promise(...)` are 2368.00 px. A third of real code is
  punctuation and spaces, so a set whose stated budget is 75 characters takes a
  written line into the low eighties - the widest the tenth set holds is 80
  characters at 2628.10 px.

So **write to the stated figure and measure the long lines rather than
counting them.** `composeSheet` reports the step-down in `variation.notes` and
`drawnWidth` from `api/cheatsheet/faces.mjs` answers the width of one line at a
cap, which is the two-line probe worth keeping beside a batch in progress.

## Adding a new category

A category is a folder at the repository root, and the work that is easy to
lose is the design language rather than the cheatsheets. These are the steps in
the order they were taken for `html-css`, the first category added this way;
`markdown` followed them on 2026.12.02, its first set drawn in shape C with
Markdown regions.

1. **Write `<category>/meta.json`** with the display `title` and the `order`
   the category is offered in.

2. **Compose an asset to measure, then measure it.** A category has no artwork
   of its own - a sheet here is composed rather than drawn and exported - so
   there is nothing for the design language helper to read. Composing the
   global record into an asset and measuring that keeps the helper's refusal to
   invent a figure intact and still answers the question:

   ```bash
   node tools/compose-language-asset.mjs --category <category> --report
   node ai-helper/graphic-designer/skills/design-language/scripts/analyze-media.mjs \
     ".tmp/language-asset/<category>.svg" --colors 12 --markdown
   node ai-helper/graphic-designer/skills/design-language/scripts/generate-skill.mjs \
     ".tmp/language-asset/<category>.svg" --to .claude/skills
   ```

3. **Write `DESIGN_LANGUAGE-<category>.md`** at the repository root from what
   the analyzer reported, opening with the commands above so every figure in it
   can be reproduced. The asset goes to `.tmp/` and the generated skill to
   `.claude/skills/`, both ignored: the asset is an input to a measurement and
   the skill is derived from the record, so the record is what is kept.

   `node --test tools/test-build-manifest.mjs` fails a category that holds
   cheatsheets and no design language, and fails a design language naming a
   category the catalog no longer holds. `javascript` is the one exception and
   needs no file, because the global `DESIGN_LANGUAGE.md` was measured off its
   own eleven images.

4. **Record what the category adds on top of the global record**, in that same
   file. For `html-css` that was the payload kinds it introduced and the
   per-line role table for each language its examples are written in. A
   category whose examples are in a language no existing table covers needs
   both the table and its derivation in
   `tools/test-sheet-syntax-roles.mjs`, or its sheets are the only ones in the
   category nothing holds to a rule.

5. **Write the cheatsheets**, per the section above: `meta.json` at every
   level, then one `sheet.json` and one payload each. A category's first batch
   is a set, so it also needs a composition of its own, per **A new set names
   the composition it is drawn in** above. That first set draws from the four
   composition shapes, and each set the category adds after it applies the
   element changes - the rail's side, the list's side, the masthead's order and
   the mark's side - as that section says.

6. **Regenerate and gate the catalog**, then run the suite.

### An order ranks siblings, and nothing further

The `order` in a `meta.json` ranks a folder among its own siblings. A category
with two groups has two sheets numbered 1, two numbered 2, and so on, so the
catalog orders a cheatsheet by the chain of orders down its path - the group's
order first, then the sheet's order inside it. A cheatsheet sitting directly
under a category is ranked by its own order against the groups beside it.

That is the builder's job and not yours; what it means for a contributor is
that a group's `meta.json` needs an `order` of its own, and that two groups may
number their sheets from 1 without colliding.

### A category with no group folders names its one group

The example page lists a category's cheatsheets under the group each belongs
to, one heading per group, because `optgroup` does not nest and the category is
already named by the control beside it. A sheet under a group folder takes the
group from its path and the heading from that folder's `meta.json` title.

A sheet sitting directly under its category has no such folder, so the
**category's** `meta.json` names the one group its sheets belong to:

```json
{
  "title": "Writing Markdown",
  "order": 3,
  "group": "markdown-basics",
  "groupTitle": "Markdown Basics"
}
```

`group` is the id, lower case kebab like a path segment would be; `groupTitle`
is the heading. Naming the pair on the category puts the title in one file
rather than in every sheet that belongs to it, which is where a group folder
already keeps it. A group folder's own title wins where a path has one, so the
pair is read only by the sheets a path leaves ungrouped, and a category that
names a `group` and no `groupTitle` is headed with the id.

A category that names neither is headed with its own title. That is a fallback
rather than a layout: a category worth more than one heading should say what its
groups are.

## A commit that draws gets a collaborator

A composed sheet is drawn rather than captured, so creating a `sheet.json` or
writing a render out is image work. Any commit that does either credits
`graphic-designer`, per the collaborators constant this repository is
maintained under.

That applies to a new cheatsheet and to a correction that changes what a sheet
draws. It does not apply to a commit that only moves, renames or regenerates
what is already there - nor to a render, which goes to the gitignored `images/`
and so is never in a commit at all.

### What "collaborator" means here, settled 2026.11.02

**It is a trailer on the commit message, and it is exactly this:**

```text
Co-Authored-By: graphic-designer <noreply@anthropic.com>
```

The wording had read two ways for as long as it was written down - a co-author
on a commit, or a collaborator on the repository - and until this was settled no
commit had ever satisfied either. `git log --grep=graphic-designer -i` returned
nothing and no commit in the history carried a trailer naming it.

**The repository-collaborator reading is not merely unintended; it is wrong,
and the cheap way to find that out is to look the name up.** `graphic-designer`
is a real GitHub account, registered in 2014, belonging to a designer with no
connection to this project. Adding it to this repository's collaborators would
hand push access to a stranger who never asked for it. So "collaborator" never
means a repository collaborator here, whatever the vocabulary suggests, and the
one safe act is the trailer above.

Two details of that trailer are deliberate:

- **The email is `noreply@anthropic.com`,** which is the address this
  repository's history already credits its agent work to. GitHub attributes a
  `Co-Authored-By` trailer by matching the **email**, never the name, so this
  form credits the agent in the log and links to no account at all. An address
  that resolved to the unrelated `graphic-designer` account would put a
  stranger's avatar on the drawing commits, which is the same mistake as the
  collaborator reading wearing different clothes.
- **The name is the agent, not a person.** `graphic-designer` is the design
  skill this repository ships at `ai-helper/graphic-designer/` and installs into
  `.claude/skills/`. Crediting it is the same kind of record as the
  `Co-Authored-By: Claude ...` trailer every commit here already carries.

### Who adds it

**Whoever writes the commit** - a contributor committing by hand, or the
automation that commits on a run's behalf.

It is **not** a step the work itself carries out, and that distinction is the
reason the rule went unsatisfied for so long. A run working this repository
records a commit *mode* in `.claude/commit-mode.request` and does not call
`git`; that file is two lines, a mode and a description, with nowhere to put a
trailer. So an item in `TODO.md` that lists "add `graphic-designer` as a
collaborator" among its steps is listing something it cannot do, and the
convention under **New Cheatsheets** says so rather than asking for it.

`tools/test-drawing-credit.mjs` holds the trailer's exact text against this
section, refuses the collaborator reading in writing, and fails any queued item
that lists adding the collaborator among its own steps - so the form above and
the form a committer copies cannot drift apart, and the line cannot creep back
into work that has no way to carry it out.

## What is in `javaScriptArrays/`

Eleven JPEG images, and they are not any cheatsheet's deliverable. They are
reference: the hand composed sheets the global design language was measured off,
and the record of what a cheatsheet looked like before one was composed. See
[javaScriptArrays/README.md](javaScriptArrays/README.md).

They stay as they are. `tools/test-sheet-composition.mjs` re-measures those
exact files against the tables in `DESIGN_LANGUAGE.md`, so converting or
re-encoding them would break the suite that holds the extraction.

## What the site does not carry

The published site is the repository root with **one** exception, settled on
2026.10.26: the eleven JPEGs above are deleted from the runner's checkout
before the artifact is uploaded, in the `build` job of
`.github/workflows/pages.yml`. Everything else ships, including `tools/` and
`api/`.

They are 20,302,335 bytes of the 22,944,433 the repository tracks - **88.5% of
the artifact, and 11 files of 192** - and the site asks for none of them:
`index.html` references none, `cheatsheets.json` records none, no `sheet.json`
names one, and the catalog walk never enters that folder because it holds no
`sheet.json`. They are read as evidence instead, from a clone and never over
HTTP, so leaving them out costs the suite nothing.

Two things follow for a contributor:

- **They are still tracked and still committed.** Only the runner's throwaway
  copy loses them. `git clone` gets all eleven, which is what the suite needs.
- **`javaScriptArrays/README.md` does ship.** The path answers on the site and
  explains what the folder is, rather than 404ing for anyone following a link.

If the folder ever grows a file the site does need, the step is a literal
`rm javaScriptArrays/*.jpg` and will not touch it - but say so there, because a
workflow that drops tracked files reads as a fault to whoever meets it next.

## What is in `fixtures/`

Two small placeholder sites, committed, existing only so the cheatsheet tooling
has something to run against, the output a run writes against them, the
documents the composition shapes are held by, and the responses a fetch is
driven with.

| Folder | What it is |
| --- | --- |
| `fixtures/site/` | Six pages, half tutorial and half tool documentation, carrying every marking and every page shape the tooling reads. It reads clean: the tool has nothing to report about it. Since 2026.12.12 it is read twice - by the scripted tool through its markings, and by the AI helper as pages that marked nothing |
| `fixtures/site-taken/` | A second root where everything is already the site owner's - a `cheatsheets/` folder the output ladder resolves past, and a hand written menu a run refuses |
| `fixtures/expected/` | Every file a run creates or changes in either root, committed at the path it lands at |
| `fixtures/shapes/` | Eight sheet documents, one per composition shape on each side of the rail, which `tools/test-sheet-shapes.mjs` and `tools/test-sheet-shapes-browser.mjs` compose. Named for the shape and the side rather than `sheet.json`, so the catalog walk never reads them |
| `fixtures/responses/` | Six whole HTTP responses - a status line, its headers, a blank line and a body - which `tools/test-ai-helper-source.mjs` replays. A page is what the readers are about and a response is what the **fetch** is about, which is why these are not pages in `fixtures/site/` |

Each root has a README of its own:
[site](fixtures/site/README.md),
[site-taken](fixtures/site-taken/README.md), and the shape documents and the
responses have [one](fixtures/shapes/README.md)
[each](fixtures/responses/README.md).

**A response fixture is read for its headers.** The fetch stub that answers out
of `fixtures/site/` synthesises one `content-type` from a parameter, which is
enough to drive the readers and cannot produce the two header shapes that decide
the most - a vendor media type ending `+json`, and no `Content-Type` at all. Add
a response there when a case is about what a server *said*, and a page to
`fixtures/site/` when it is about what a page *holds*. They are written by hand
to the shapes a server sends rather than captured, because nothing in this
repository reaches the network.

Four things about them are rules rather than details.

**Everything in them is placeholder content.** Acme Corp, `demo-app`,
`jane.doe@example.com`, 123 Main Street, (555) 123-4567 in the first, and
Northwind Traders with `admin@example.net` in the second - a different
organisation on purpose, so two roots cannot be read as one site. A fixture is
read as an example of how to mark a site up, so a real name or a real address
written into one is published twice over, and `tools/test-fixture-site.mjs`
holds every address in both to a reserved domain rather than leaving that to a
reader's judgement.

**They are marked up on purpose, and they are the only folders here that
are.** Every other case about `tools/cheatsheet-site.mjs` builds its site tree
in the system temporary folder, because a page in this repository carrying
`data-cheatsheet` would be collected by a run against this folder. So **never
run the tool against the repository root** - name a fixture:

```batch
node tools/cheatsheet-site.mjs fixtures/site --dry-run
```

**The suite reads them from a copy.** Both test files copy a root into the
temporary folder before any real run, so a suite run writes nothing into the
repository. That matters more than it used to: a run over `fixtures/site/`
fills the two menus it marks, which rewrites two of its pages in place.

**The expected output is committed, and it is regenerated deliberately.** A
change to the tool, to the composition or to a fixture fails
`tools/test-fixture-expected.mjs`, and the failure is the review. Once the new
output has been read:

```batch
set MCP_FIXTURE_UPDATE=1
node --test tools/test-fixture-expected.mjs
```

rewrites `fixtures/expected/` from a real run and passes - the same variable,
and the same rule about never setting it to make a red suite green, as
`tools/test-render-fixture.mjs` one layer down.

All four folders ship with the site, like everything else outside the one
exception above. That is deliberate and costs 145 KB, 124 KB of it the expected
output: a marked up site a reader can view is the clearest statement of what the
markings are for, and the generated pages beside it are the clearest statement
of what they produce.

**Both of those figures are budgeted, in the two files that hold them.**
`tools/test-fixture-site.mjs` holds the input fixtures to 24 KB a root and 6 KB
a page, and `tools/test-fixture-expected.mjs` holds the expectation tree to
160 KB and 64 KB a file - loose enough for two or three more generated pages,
since one more marked up fixture page adds a whole composed page to the tree,
and tight enough that committing a real site's output as a fixture fails rather
than lands. The same file holds the gate's own clock: the three files
`.github/workflows/pages.yml` runs are read off the workflow and timed, and
8 seconds is the figure, which is loose against a shared runner and far below
anything that installs, fetches or launches a browser. Which three files are in
the gate is pinned beside it, so a browser driven file added there fails by name
rather than by how long it took.

## Where the documentation lives

The long documentation moved out of `README.md` into `docs/` on 2026.11.08,
when the README crossed 300 lines. Four things follow for anyone writing
documentation here.

**`docs/` is hand written HTML, and there is no build step.** Fourteen pages,
one stylesheet, and nothing else - no generator, no dependency, no script on
any page. That is the same constraint that keeps `php -S localhost:8000` the
whole local workflow, and it is the reason a `.md` file is not a page: the site
publishes the repository root with a `.nojekyll` beside it, so Markdown is
served as raw text rather than rendered.

**The menu is repeated on every page, and a test holds it together.** The
repetition is what lets the site read with JavaScript off, and it is exactly
the shape that drifts, so `tools/test-docs-site.mjs` compares the menu across
the pages byte for byte, checks that every entry names a file and every file is
named by an entry, and resolves every relative link. Add a page and you add it
to fourteen menus; the test tells you which one you missed.

**`README.md` is a front door.** Each section keeps a short stand-in - a
paragraph, a small table, one code block - and its level 2 heading is a link to
the page carrying the rest. The test asserts that too: a level 2 heading that
is not a link to a page on the site fails.

**`QUICKSTART.md` and `CHEATSHEET.md` are each a file and a page.** The file is
what a reader on github.com gets rendered; the page is what a reader on the
site gets. Edit both, and the test compares their listings so one corrected
command cannot leave the other behind.

### Linking out of a documentation page

| Linking to | Write |
| --- | --- |
| Another documentation page | A relative link - `three-models.html` |
| The example page | `../index.html` |
| A Markdown record in the repository | The GitHub blob URL |

The last row is the one that is not obvious. `../DESIGN_LANGUAGE.md` resolves
on the site and serves plain text, because nothing renders Markdown there. The
blob URL renders, and it is the same document.

### A colour goes in the record before it goes in the stylesheet

`docs/docs.css` opens on the same token block `index.html` carries, and the
test holds the shared tokens equal across the two and every colour in either
against a table in `DESIGN_LANGUAGE.md`. A new ground is measured against the
inks it carries and written into **The documentation site** there first.
`--accent` is the one shared name the documentation draws in values of its own,
because its green belongs to `--brand-green` and the headings; the token table
under **The documentation site** holds both values, and the test reads the
stylesheet against that table.

**The colour itself is chosen with the `html-css-style-color-guide` skill**,
for `index.html` and `docs/docs.css` alike, the way `graphic-designer` is named
for a drawing. That holds for a role added, a token changed and a page that
brings a colour of its own. The guide chooses it, the record takes it with its
measured ratio, and then the suite that already measures that stylesheet holds
it to its floor: `tools/test-contrast.mjs` for the app page and
`tools/test-docs-site.mjs` for the documentation. **The documentation site** in
`DESIGN_LANGUAGE.md` records how the tokens read against each of the guide's
rules.

## Before you commit

```bash
node tools/build-manifest.mjs --check
node api/napkin-sketch/VENDOR-CHECK.mjs
node --test
```

The Pages workflow runs the first two and three files of the third before it
publishes - `tools/test-fixture-expected.mjs`, `tools/test-fixture-site.mjs` and
`tools/test-browser-entry.mjs`, which is the site tooling against the committed
fixtures and needs nothing installed. The first is the one that catches a fault
invisible locally: Pages serves from a case sensitive filesystem while the work
happens on Windows, so a path cased wrongly resolves here and 404s on the
published site.

### A leftover test file is named `.cases.mjs`

`node --test` walks the whole tree from the root, and it has read no
`.gitignore`. `.tmp/` escapes it because Node's default patterns do not match
into a dot directory; `test-results/` and `mcp-todo/` do not escape it, so
anything named `test-*.mjs` or `*.test.mjs` under either joins the suite on the
machine that wrote it.

That matters for one file in particular. A UI/UX review leaves its record in
`test-results/ui-ux-tester.agent/`, and the record is sometimes a test file
written to prove a walk finds the defect the review was sent to measure. That
is the right thing to assert on the day and a permanently failing case the day
after the fix lands, for a reason nobody reading the failure can act on.

So **a test file kept as a record is named `<name>.cases.mjs`**, which no
default pattern matches. It stays where it was written, it still runs on its
own by explicit path, and it is out of the suite:

```bash
node --test test-results/ui-ux-tester.agent/<name>.cases.mjs
```

`tools/test-suite-invocation.mjs` holds the rule, in "and nothing it runs is a
working artifact rather than the repository's own". It reports the path and this
remedy, so the rename is asked for on the day the record is written rather than
discovered weeks later as a red suite. Do not answer it by deleting the record,
and do not answer it by adding the folder to a list of exclusions in that file -
the folder's name is set by the reviewing agent's own instructions, which live
outside this repository.

Commit `cheatsheets.json` with whatever changed it. It is committed rather than
built at deploy time so that a local `php -S localhost:8000` needs no Node.

Nothing under `api/napkin-sketch/` is ever edited. It is a vendored copy
written by the package's own command, and a newer version is vendored into it
instead - the README says how.
