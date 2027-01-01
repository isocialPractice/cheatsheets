# Design Language

The design language of this repository, in two parts: the published site at
<https://isocialpractice.github.io/cheatsheets/>, and the cheatsheet images
the site displays.

Two artworks, measured the same way. `mark.png` is the only mark the
repository carries, so the site's palette comes from it and its composition
follows its geometry; every value in the sections up to **Layout** is either
**sampled** from the mark or **derived** from one that was, and the Source
section says which it is and where it came from. **The sheets** then records
what the eleven images in `javaScriptArrays/` are composed of, every figure
counted off the decoded image by `tools/measure-sheet-composition.mjs`.
Nothing here is invented, and where the two artworks disagree this document
says so rather than averaging them.

> **Status**: everything from **Palette and roles** through **Layout** is
> implemented. `index.html` declares its language, carries a viewport tag,
> links the favicon, lays its columns out as a wrapping flex row that
> collapses to one column below its own 1324px measure, and since 2026.09.13
> draws itself in
> the palette, the type scale and the 8px step below, in both themes.
> `tools/test-contrast.mjs` measures every text and background pair the page
> renders against its floor and fails on one that drops under it, and
> `tools/test-page-structure-browser.mjs` drives a real engine over what those
> rules render.
>
> **The sheets** is no longer a target either. `api/cheatsheet/` composes to it -
> `language.mjs` carries this document in the form the algorithm reads,
> `compose.mjs` draws the six regions, `variation.mjs` seeds what the panel is
> free within, and `contrast.mjs` measures what the result is set in.
> `tools/test-composition-algorithm.mjs` checks the two records against each
> other, so a figure edited here and not there fails rather than drifts.
> **Composing a sheet** below is the algorithm's own record - what a seed
> moves, what it may not, and the three floors it is held to.
>
> **A category with no artwork has a language of its own.**
> `tools/compose-language-asset.mjs` composes this record into a temporary SVG
> and the design language helper measures that, so a per-category record is a
> derivation of this document rather than a second opinion about it. The first
> one is [DESIGN_LANGUAGE-html-css.md](DESIGN_LANGUAGE-html-css.md), recorded
> on 2026.10.19 when that category's first six cheatsheets landed. `javascript`
> has none and needs none: this document was measured off its own eleven
> images, so its language is the global record.

## Source

`mark.png` is a 417x418 mark, 174,306 opaque pixels across 322 unique
colors. Three of those colors cover 97.72% of it: a deep navy ground, a mid
green figure, and a white highlight.

It is the artwork the counts below were taken over, kept in the repository so
they stay checkable. `favicon.ico` is the icon derived from it and is not the
same image: see **The icon** at the end of this document.

### Sampled from the mark

Counted over every pixel, not estimated:

| Sampled | Hex | Pixels | Share | Where it sits in the mark |
| --- | --- | --- | --- | --- |
| Navy | `#000133` | 76,395 | 43.83% | The ground, and the dominant color by area |
| Green | `#4CAE50` | 62,940 | 36.11% | The figure |
| White | `#FFFFFF` | 31,000 | 17.78% | The highlight |

The remaining 2.28% is antialiasing along the figure's edges. No single
edge color exceeds 0.47%, so none of them carries a role.

### Derived from those three

The tokens below are **not** in the mark. Each one states the sampled color
it comes from and the reason it moved, so no value here is unaccounted for:

| Derived | Hex | From | Why it moved |
| --- | --- | --- | --- |
| Navy, soft | `#020433` | `#000133` | The ground warmed off absolute black-blue. 1.01:1 against the sampled navy, so the mark still reads as itself |
| Off white | `#F8F8F9` | `#FFFFFF` | The highlight softened, so a full page of it is not pure white |
| Slate | `#414566` | `#000133` | The ground lightened until it carries secondary text at 8.72:1 |
| Muted | `#6F6F8C` | `#000133` | Lightened further, stopping at 4.57:1, the AA floor for normal text |
| Green, dark | `#2E7534` | `#4CAE50` | The figure darkened until it carries link text on light at 5.33:1 |
| Sage | `#9EBEA7` | `#4CAE50` | The figure desaturated toward the highlight for secondary text on dark, at 9.72:1 |

The mark is a filled square with square corners and no thin strokes: dense,
flat, and orthogonal. Spacing, radii, and weight follow from that rather
than from a rounded or airy reading.

## Palette and roles

Roles are assigned by measured contrast, not by preference. Every ratio
below was computed against its stated background, and every pairing the
site uses for text reaches at least 4.5:1.

### Light theme

| Role | Hex | On | Ratio | Passes |
| --- | --- | --- | --- | --- |
| Page background | `#F8F8F9` | - | - | - |
| Body text | `#020433` | `#F8F8F9` | 18.53:1 | AA normal |
| Secondary text | `#414566` | `#F8F8F9` | 8.72:1 | AA normal |
| Muted text, borders | `#6F6F8C` | `#F8F8F9` | 4.57:1 | AA normal |
| Link, accent text | `#2E7534` | `#F8F8F9` | 5.33:1 | AA normal |

### Dark theme

| Role | Hex | On | Ratio | Passes |
| --- | --- | --- | --- | --- |
| Page background | `#020433` | - | - | - |
| Body text | `#F8F8F9` | `#020433` | 18.53:1 | AA normal |
| Link, accent text | `#4CAE50` | `#020433` | 7.00:1 | AA normal |
| Secondary text | `#9EBEA7` | `#020433` | 9.72:1 | AA normal |
| Borders | `#6F6F8C` | `#020433` | 4.05:1 | AA non-text |

`#6F6F8C` is the one token that is not restated for the dark theme. It reaches
4.57:1 on the off white ground and 4.05:1 on the navy, so it clears the 3:1
floor a control boundary has to clear on both and one value serves for both.
What it does not clear on the navy is the 4.5:1 text floor, so on dark it draws
edges and never glyphs; secondary text there is `#9EBEA7`.

### The one substitution

The mark's green `#4CAE50` reaches only **2.65:1** on the off white
background. That clears neither the 4.5:1 floor for normal text nor the
3:1 floor for a control border or a focus ring, so on the light theme the
figure's own green carries **nothing**: not body text, not links, and not
an accent a reader has to see the edge of. It is left to fills, where the
color is decoration and no boundary depends on it.

`#2E7534` is the same hue darkened until it reaches 5.33:1, and it takes
every one of those roles on light backgrounds in its place: link text,
rules, the selected state of a dropdown, the focus ring. Compliance wins
over fidelity to the artwork.

On the dark theme no substitution is needed: the figure green `#4CAE50`
reaches 7.00:1 on the navy ground and is used as drawn.

## Type scale

The page is a reading surface wrapped around a screenshot, so the scale is
short and the body size is the anchor.

| Step | Size | Line height | Used for |
| --- | --- | --- | --- |
| `h1` | 2rem | 1.2 | The page title |
| `h3` | 1.25rem | 1.3 | The instructions panel heading |
| Body | 1rem | 1.6 | Paragraphs, list items, labels |
| Small | 0.875rem | 1.5 | The footnote |

The examples themselves are read from the screenshots rather than from the
page, so no monospace face is loaded.

### The page's face

The page is set in `"Helvetica Neue", Arial, system-ui, sans-serif`, declared
once as the `--font` token and taken by `body`. Both `<select>` controls
inherit it through `font: inherit`, so the whole page is one face.

It was measured in a real engine on 2026.09.13 that it was not. The stylesheet
set a size and a line height on `body` and no family at all, so
`getComputedStyle(document.body).fontFamily` resolved to `"Times New Roman"`
and the page rendered with serifs beside artwork set throughout in a
grotesque. The color and the 8px step carried the pairing and the type did
not.

It is a stack rather than a family so nothing has to ship: a grotesque where
one is installed, the platform's own interface face where it is not, and the
generic as the last resort.

**This is not an identification of the sheets' face.** The artwork's display
face cannot be named from the artwork, which **The faces are not named**
records and this does not reopen. A family chosen for the page because it is
legible and installed nearly everywhere is evidence about the page and about
nothing else.

## Spacing and radius

A single 8px step, because the mark is orthogonal and evenly weighted.

| Token | Value |
| --- | --- |
| `space-1` | 8px |
| `space-2` | 16px |
| `space-3` | 24px |
| `space-4` | 32px |
| Radius | 4px |
| Max content width | 1024px |

The 4px radius is deliberately small. The mark has square corners, so a
rounded interface would read as belonging to something else.

## Layout

- **Responsive is a constant.** The site must read from a phone to a wide
  desktop. The `margin-left: 500px` offset on the image and the
  `position: fixed` tools panel that made this a desktop only page are gone.
- Two columns on wide screens: the controls beside the cheatsheet image, as
  a flex row wrapping at a `space-4` gap.
- One column below the page's own 1324px measure, controls first, image
  beneath at the full measure. The split waits for the measure because the
  panel's 360px basis and the gap come out of the measure before the image's
  column gets any, so a split row draws the image 424px narrower than a
  stacked one at the same viewport. Below 1324px each column takes its own
  measure - 360px for the panel, 900px for the image - rather than the page's.
- **The example control has room to open its list downward.** A native
  select's list is drawn by the browser and no rule reaches it, so the page
  gives it room instead. The two controls open the instructions panel and the
  steps follow them, and the console guidance sits under the panel rather than
  above the row, so nothing a selection reveals moves the controls down. The
  engines open a list below its control when it fits there, or when there is
  more room below than above. Chromium and Firefox draw at most twenty rows,
  which for the JavaScript category is 422px in Chromium, 458px in Firefox
  and 377px in WebKit, measured on 2026.12.01 as a listbox of the control's own
  options in its own face. With a category chosen, the room below the example
  control is 609px in Chromium, 611px in Firefox and 591px in WebKit at every
  900px tall viewport, 529, 531 and 511 at 375x812, and 561, 563 and 543 at
  390x844, so the whole list fits under it. At 390x664 it is 381, 383 and
  363px against 246, 245 and 255px above, so the list opens downward and
  scrolls in the room it has: no arrangement that keeps the heading and the
  documentation link above the controls leaves 458px there. Choosing a sheet
  moves neither control.
- The image is capped at 900px wide on desktop and scales down with its column
  below that. It carries the same 1px border as the instructions panel: a
  sheet's masthead is the set's ground and its body is near white, so without
  a frame the top band merges into the dark theme's ground and the sides merge
  into the light one.
- The page is centred at the 1324px maximum content width, with a `space-2`
  gutter so nothing meets the edge of a phone screen. That width is the row's
  own measure and not a round number: 360 for the panel, a `space-4` gap and
  900 for the sheet is 1292, and the two gutters make 1324, the one length on
  the page that is not a whole number of 8px steps. It was 1200px until
  2026.09.14, and the difference showed: the sheet's column takes whatever
  width is left while the sheet inside it stays capped and left aligned, so
  past the row's measure the frame stopped short of the column it sits in and
  the composition read off centre. Capping the page at its content puts the
  two edges back together at every width without moving anything else.

## The documentation site

The documentation moved out of `README.md` into `docs/` on 2026.11.08, and its
stylesheet is this record applied rather than a second reading of it:
`docs/docs.css` opens on the same token block `index.html` carries, token for
token but one. Five tokens are its own: three because a page of prose and
listings needs what a page wrapped around a graphic did not, and two because a
page of prose gives the brand's green to its headings rather than to its links.

| Token | Light | Dark | Why it is here |
| --- | --- | --- | --- |
| The `h2` step | 1.5rem / 1.25 | - | The app page has a title and a panel heading and nothing between them. A page split into sections needs the level between |
| The `h4` to `h6` steps | 1.125rem / 1.35, 1.0625rem / 1.4, 1rem / 1.45 | - | The three levels no page uses yet, sized rather than left to the user agent, which drew them at 16px, 13.28px and 10.72px with symmetric margins |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace` | - | The app page loads no monospace face because its examples are read off the artwork. The documentation's examples are text on the page |
| `--code` | `#EEEEF1` | `#0A0C44` | A listing needs a ground of its own, and it has to carry body ink and a link at full strength rather than be a panel text is lightened for |
| `--brand-green` | `#2E7534` | `#4CAF50` | The brand's green as a role of its own: every heading, `h1` to `h6`, the menu's group labels and the rail on the menu's title. `#4CAF50` is 0.30 from the mark's `#4CAE50` by CIEDE2000, and like it clears no floor on light, at 2.62:1, so the darkened `#2E7534` takes it there |
| `--accent` | `#2D3A31` | `#DCE4DE` | The one shared token the documentation site draws in values of its own: links, the menu's entries, the page a reader is on, the focus ring and the two anchors. With the green given to the headings, a link is an ink with the green's cast rather than a second green - `#DCE4DE` on dark, and on light the same hue and saturation at the mirrored lightness |

**The heading scale continues downward and stops at the body size.** `h1` to
`h3` are 2rem / 1.2, 1.5rem / 1.25 and 1.25rem / 1.3 - 32px, 24px and 20px -
and the steps between them halve: 8 then 4. Carried on, the next step is 2 and
then the scale meets the 16px body size, which is the floor, because a heading
set smaller than its own prose is not a heading. So the last two steps are a
pixel each and `h6` is the body size itself:

| Level | Size | Line height | Margin above | Margin below |
| --- | --- | --- | --- | --- |
| `h1` | 2rem, 32px | 1.2 | 0 | `space-2` |
| `h2` | 1.5rem, 24px | 1.25 | `space-4` | `space-2` |
| `h3` | 1.25rem, 20px | 1.3 | `space-3` | `space-1` |
| `h4` | 1.125rem, 18px | 1.35 | `space-2` | `space-1` |
| `h5` | 1.0625rem, 17px | 1.4 | `space-2` | `space-1` |
| `h6` | 1rem, 16px | 1.45 | `space-2` | `space-1` |

The line heights climb toward the body's 1.6 by the 0.05 the first three climb
by. The margin pair stops at a `space-2` over a `space-1`, which is the
smallest step the page has and still twice the space below it, so a deep
heading belongs to what follows the way the three above it do. Until
2026.12.06 the three deeper levels took the brand green and nothing else, so
an `h4` would have been exactly body size and an `h5` and `h6` smaller than
both the prose and the 14px menu group labels, each sitting equidistant from
the text above and below. Nothing failed a floor - the token is 5.33:1 light
and 7.08:1 dark at every size - which is why the suite was green: it held the
pairs and nothing held the scale.

A listing is set at 0.9375rem / 1.55 rather than at the body size, because a
monospace face runs wider than the body face at the same size and the listings
are the one thing on the page that must not wrap: the examples carry
indentation that means something, so a soft wrap reads as a line of the
program. `pre` scrolls instead.

Every pairing the two new grounds and the two tokens of its own imply, on both
grounds in both themes, measured the way the rest of this record was:

| Pairing | Ratio | Passes |
| --- | --- | --- |
| `#020433` on `#EEEEF1` | 16.98:1 | AA normal |
| `#414566` on `#EEEEF1` | 8.00:1 | AA normal |
| `#6F6F8C` on `#EEEEF1` | 4.19:1 | AA non-text |
| `#F8F8F9` on `#0A0C44` | 17.22:1 | AA normal |
| `#9EBEA7` on `#0A0C44` | 9.03:1 | AA normal |
| `#6F6F8C` on `#0A0C44` | 3.77:1 | AA non-text |
| `#2E7534` on `#F8F8F9`, the brand green on light | 5.33:1 | AA normal |
| `#2E7534` on `#EEEEF1` | 4.89:1 | AA normal |
| `#4CAF50` on `#020433`, the brand green on dark | 7.08:1 | AA normal |
| `#4CAF50` on `#0A0C44` | 6.58:1 | AA normal |
| `#2D3A31` on `#F8F8F9`, the accent on light | 11.23:1 | AA normal |
| `#2D3A31` on `#EEEEF1` | 10.30:1 | AA normal |
| `#DCE4DE` on `#020433`, the accent on dark | 15.17:1 | AA normal |
| `#DCE4DE` on `#0A0C44` | 14.10:1 | AA normal |
| `#F8F8F9` and `#020433`, the menu's title on its block | 18.53:1 | AA normal |

**The one substitution holds here too.** The mark's green reaches 2.65:1 on the
page ground and 2.42:1 on `#EEEEF1`, and `#4CAF50` reaches 2.62:1, so on light
the darkened `#2E7534` carries the brand green wherever it is drawn, and the
figure green carries nothing. `#6F6F8C` keeps its single value across all four
grounds: it clears the 3:1 a boundary has to clear on every one of them and the
4.5:1 text floor on none of the dark two, which is the same division of labour
it already has.

**Why the two halves of the site differ in one token.** The app page frames
sheets drawn in the mark's green, so its accent stays that green: `#2E7534` on
light and `#4CAE50` on dark, under **Palette and roles**. A documentation page
is prose and headings, and its green is the heading's, so its links take an
accent that does not compete with them - `#DCE4DE` on dark is 29.9 from
`#4CAF50` by CIEDE2000, and 7.4 from the `#F8F8F9` body ink, which leaves the
underline to say it is a link. Every other shared token is held equal across
the two stylesheets.

**The two themes order the green's neighbours differently, and the dark page
carries two greens.** Every token of a theme, measured against that theme's
`--brand-green` by CIEDE2000, nearest first:

| Light, against `#2E7534` | | Dark, against `#4CAF50` | |
| --- | --- | --- | --- |
| `--accent` `#2D3A31` | 24.2 | `--text-secondary` `#9EBEA7` | 18.4 |
| `--border` `#6F6F8C` | 35.7 | `--accent` `#DCE4DE` | 29.9 |
| `--text-secondary` `#414566` | 39.1 | `--text` `#F8F8F9` | 35.4 |
| `--code` `#EEEEF1` | 47.1 | `--border` `#6F6F8C` | 41.6 |
| `--page` `#F8F8F9` | 48.2 | `--page` `#020433` | 66.8 |
| `--text` `#020433` | 50.8 | `--code` `#0A0C44` | 67.2 |

On light the accent is the nearest neighbour and no other token is a green:
`--text-secondary` there is CIELCh hue 290 at chroma 21.1, a violet-blue. On
dark the nearest is `--text-secondary` instead. `#9EBEA7` is hue 152 at chroma
17.3, a desaturated green, and it draws `p.lead` and the page footer - and
`p.lead` sits directly under every `h1`, so the first two things a reader meets
on a dark page are a saturated green heading and a quiet green paragraph.

**It is recorded rather than levelled**, for the reason the token exists.
`#9EBEA7` is this record's own **Sage**, under **Palette and roles**, drawn on
the sheets as well as on the documentation, and every token `docs/docs.css`
shares with `index.html` carries the app page's value by rule. Moving it on the
documentation alone would give that half a theme of its own, to settle which of
two greens is nearer a third. Neither is a contrast fault - `#9EBEA7` is 9.72:1
on the dark page and `#4CAF50` is 7.08:1 - so this is the method stating what
it draws rather than a floor being missed. `tools/test-docs-site.mjs` computes
every figure in the table from the tokens themselves, so a token moved in
either stylesheet moves the figure with it - which is also how the accent's own
distance came to be 29.9 here. Both records carried 30.0 until 2026.12.06,
measured before anything in the repository could compute a CIEDE2000; the
distance is 29.946, which is 30.0 at two decimals and 29.9 at the one the
record writes.

**The menu's head is a block of its own.** `p.menu-title` is drawn inverted, in
`--page` on a block of `--text`, with a `--brand-green` rail a step wide down
its left edge and `--radius` at its corners, so the column opens on the one
filled shape in it - the sheets' own title band, a ground carrying a rail,
drawn at the size of a menu. `a.menu-home`, the way back to the app page, sits
above it as the one link the head carries. Both are styled rather than
restructured, so the markup the thirteen pages repeat byte for byte does not
change, and the head draws the same way in the fixed column and in the block
below the breakpoint.

**The menu is fixed where there is room for one and static where there is
not.** Above 900px it is a 280px column - 35 whole 8px steps - pinned to the
left edge and scrolling in its own right, with the reading column centred in
what is left of the body and capped at 768px, which is 96 steps. Below 900px it
is the top of the document, read once and scrolled past, with one fixed anchor
in the corner that puts a reader back at it from anywhere in a long page. That
That breakpoint has nothing to do with the app page's 1324px, which is where
that page's row splits: 900 is where a 280px column and a reading measure stop
competing for the same screen, and the app page has no menu column to make room
for at all.

**The entries wrap below the breakpoint rather than stacking.** Thirteen of
them stacked, each on a line of its own with the column's padding, make the menu
873px measured at 390x844 on 2026.12.01, which is most of a phone screen
standing between a reader and the page they opened - so below 900px each
group's list is a wrapped inline row and the whole menu is 527px, its head
included, with the page's own title on screen beneath it. The grouping survives the change,
because the group labels are what make thirteen links readable at either width.

**Nothing on the site is drawn by a script.** The menu wanted one only in order
to collapse, and reading as the top of the document below the breakpoint is what
removes the need to collapse - so a documentation site that cannot be read with
JavaScript off is a cost nothing here is paying for.

**The page a reader is on is marked rather than merely coloured**, carrying
`aria-current="page"` and, with it, a 2px left border in the column and weight
with an underline in the wrapped row. Either way there is a signal that
survives a reader who cannot tell the accent from the ink.

**A colour on the site is chosen with the colour guide, then measured.** Both
halves of the published site, the `<style>` block in `index.html` and
`docs/docs.css`, take a colour the same way when a role is added, a token
changes or a page gains one. It is chosen with the `html-css-style-color-guide`
skill, the way `graphic-designer` is named for a drawing; it is written into
**Palette and roles** or the tables in this section with its measured ratio;
and only then does it go into the stylesheet, where the suite that already
measures that stylesheet holds it to its floor - `tools/test-contrast.mjs` for
`index.html` and `tools/test-docs-site.mjs` for `docs/docs.css`. The floor
decides whether a colour can be read, and the guide decides whether it belongs
beside the rest.

The tokens both files declared on 2026.12.01, read against each of the guide's
rules:

| The guide's rule | The tokens it reads | Holds |
| --- | --- | --- |
| A ground is off white, a light cool colour or a subtle neutral, never a hot colour, a purple, a magenta or a pink | `#F8F8F9` and `#EEEEF1` on light, neutrals at hue 240; `#020433` and `#0A0C44` on dark, navies at hue 238 | Yes |
| Text on a light ground is near black or a dark neutral, text on a dark ground is near white, and no text is yellow, pink, light on light or dark on dark | `#020433` and `#414566` on light; on dark `#F8F8F9`, inside the guide's near white span of `#F0F2F3` to `#FFFFFF`, and `#9EBEA7` | Yes |
| Hot colours are held for alerts, warnings and errors | The site draws none of the three, and every token is a blue, a green or a neutral | Yes |
| 60-30-10: a cool or light primary, a secondary, and an accent | The ground is the primary, the body ink and the code surface the secondary, and the brand green the accent | Yes, with the accent the mark's |
| A gradient keeps to one colour family | The site draws no gradient | Nothing to read |
| No pairing falls under its contrast floor | Every pairing in **Palette and roles** and in this section clears its floor | Yes |

The guide's 60-30-10 names a hot accent, and the same guide holds hot colours
for alerts. The site's accent stays the mark's green, because the palette is
sampled from `mark.png` and a design specification is the case the guide sets
its own preferences aside for. No token moved for the reading. The two tokens
the documentation site added after it, `--brand-green` and its own `--accent`, were
read against the same rules: a green heading and a near-white or near-black link
with a green cast are text the guide allows on the ground each is drawn on, and
neither is hot.

## The sheets

The eleven images in `javaScriptArrays/` were composed by hand and share a look
that had never been written down. This part records it, on the same terms as the
palette above: every figure is a pixel count, a run length or a bounding box read
off the decoded image, and nothing here is estimated or read by eye.

`tools/measure-sheet-composition.mjs` produces all of it bar two figures that
ImageMagick answers directly - the RMSE table below and the font survey under
**The faces are not named** - and each of those records the command it was read
with. Run the script to check every other number below against the artwork:

```bash
node tools/measure-sheet-composition.mjs
```

It decodes each JPEG with ImageMagick, assigns every pixel to the nearest of the
four fills the sheets are built from, and reads the regions out of the resulting
runs. Where a figure carries a range rather than one value, the range is the
spread across the eleven sheets and the text says what causes it.

### The canvas

All eleven are **3601x3601**, square, sRGB, JPEG quality 99.

3601 is one pixel over 3600, and that pixel is export rounding rather than
anything in the composition. It matters only in **The step the sheets are drawn
to** below, where 3600 divides cleanly and 3601 does not.

### Composition regions

Six regions stack down the canvas, in this order, on every sheet. Each is a flat
fill or a band bounded by one, so each has an edge that can be measured rather
than judged.

| Region | Fill | Rows | Sheet px | Share of canvas | Holds |
| --- | --- | --- | --- | --- | --- |
| **Masthead** | Navy | 0 to 526 | 527 | 14.63% | The wordmark, in white and green |
| **Heading band** | White | 527 to 1188 | 662 | 18.38% | The two flanking rules, the title, the subtitle, the lead-in |
| **Code panel** | Navy | 1189 to 3215 | 2027 | 56.29% | The syntax-colored example |
| **Green rule** | Green | 3217 to 3261 | 45 | 1.25% | Nothing; it is the divider above the footer |
| **Footer** | White | 3262 to 3600 | 339 | 9.41% | The mark square and the follow line |

Nine of the eleven sheets leave one row between the code panel and the divider
that belongs to neither: row 3216 on the six that match the table above, and row
3223 on the three whose panel ends seven rows lower. That row is what makes
527 + 662 + 2027 + 1 + 45 + 339 exactly 3601. On the other two the divider starts
where the panel ends and the five bands account for the canvas on their own.
Either way the bands leave at most one row over.

Across the canvas there are three divisions:

| Division | Fill | Columns | Sheet px | Share of canvas |
| --- | --- | --- | --- | --- |
| **Green spine** | Green | 0 to 230 | 231 | 6.42% |
| **Code panel** | Navy | 231 to 3330 | 3100 | 86.09% |
| **Right margin** | White | 3331 to 3600 | 270 | 7.50% |

The spine is flush to the left edge and the panel begins where it ends, so below
the heading band the composition has no left margin at all. The right margin is
the only one.

**A sheet may draw the same three divisions reflected.** The eleven measured
here are all left-handed, and every figure in this section is theirs. A
document naming `"rail": "right"` draws the three divisions mirrored across the
canvas: the spine flush to the right edge, the column measured as the right
margin at the left edge, and the panel between them at its own width, so below
the heading band that sheet's one margin is on the left. The lead-in moves with
the panel and keeps its offset from the panel's near edge, which is the
tokenised `step-3` where a layout derives it. Nothing else moves:
the six regions in the first table, the two flanking rules, the footer's mark
square and its follow line are where they are on a left-hand sheet. A document
naming no side, or naming `"left"`, is the left-hand sheet measured above.
**Set compositions** says which sheets take the right.

The columns above are the boundaries between the three fills. The panel's own
measured bounding box lands on 231 or 232 depending on which side of the
boundary the antialiased edge falls on that sheet, so it reads 3098 or 3099 px
wide against the 3100 px of canvas the division occupies.

The spine starts at row 980, 209 rows above the panel it runs beside, and ends
with it.

Inside the heading band sit two green rules, each drawn as a pair flush to the
left and right edges with the title between them:

| Rule | Rows | Height | Left run | Right run |
| --- | --- | --- | --- | --- |
| Upper | 532 to 576 | 45 | x 0 to 419 | x 3181 to 3600 |
| Lower | 623 to 642 | 20 | x 0 to 419 | x 3181 to 3600 |

Each run is 420 wide, and the 2761 px between them is what the title is set
across.

#### How closely the eleven repeat

Every figure in the tables above holds to within one pixel on all eleven sheets,
apart from the three deviations named below. One pixel is the floor: JPEG at
quality 99 moves a flat edge by that much on its own.

The regions are not merely the same size, they are the same artwork. Comparing
each sheet's template regions against `ChangingElements.jpg`, as RMSE over the
full 0 to 1 range:

| Region | Worst RMSE across the other nine template sheets |
| --- | --- |
| Masthead | 0.040 |
| Title | 0.090 |
| Lead-in | 0.098 |
| Follow line | 0.076 |
| Footer band | 0.054 |

`shiftAndUnshift.jpg` is the tenth and is left out of that column, because its
lead-in sits 84px lower and the same comparison returns **0.448** there rather
than 0.098. On the other four regions it reads 0.040, 0.090, 0.076 and 0.053,
which is the worst figure or within 0.001 of it.

Four of those come back at RMSE 0.000 against one other sheet, which is
bit-for-bit identity, so the repetition is a shared source rather than a careful
redrawing.

This table is read with `magick compare` over each region's crop rather than by
the measuring script. The masthead row is:

```bash
magick compare -metric RMSE -crop 3601x527+0+0 +repage javaScriptArrays/ChangingElements.jpg javaScriptArrays/<other>.jpg null:
```

Three sheets deviate, and each deviation is worth knowing before anything is
generated to this language:

- **`shiftAndUnshift.jpg` pushes everything below the subtitle down by 84px.**
  Its lead-in starts at 1105 rather than 1021 and its code panel at 1273 rather
  than 1189. The panel's bottom moves only 7px, so the panel is 77px shorter, and
  its right edge is 3246 rather than 3330. It is the one sheet whose heading band
  is 746 rather than 662.
- **`ChangingElements.jpg` and `SplicingArrays.jpg` end the code panel at 3222
  rather than 3215**, which leaves their divider 38 rows tall rather than 45. The
  footer still starts at 3262, so the difference is absorbed by the divider.
- **Nothing inside the code panel repeats.** The left inset of the leftmost code
  line ranges from 85 to 414 px across the eleven, and the type size varies with
  how much code the sheet carries. The panel is a fixed frame around free
  content, and it is the only region of which that is true.

#### How full the code panel is

The panel is free content, but it is not free to be empty. Measuring the ink of
each sheet's code block - the first line's top to the last line's bottom, over
the panel's own height - puts all eleven between **0.852 and 0.966**:

| Sheet | Lines drawn | Rows | Median pitch | Fill |
| --- | --- | --- | --- | --- |
| `CompareArrayFunction.jpg` | 23 | 26 | 70 | 0.852 |
| `ConcatingArrays.jpg` | 21 | 22 | 89 | 0.905 |
| `SplicingArrays.jpg` | 22 | 23 | 86 | 0.923 |
| `shiftAndUnshift.jpg` | 20 | 19 | 104 | 0.946 |
| `RandomSortArray.jpg` | 29 | 33 | 61 | 0.956 |
| `ChangingElements.jpg` | 19 | 20 | 104 | 0.957 |
| `MaxandMinValueArray.jpg` | 21 | 25 | 82 | 0.958 |
| `MaxandMinFunctionandSortObject.jpg` | 27 | 28 | 72 | 0.958 |
| `SlicingArrays.jpg` | 14 | 18 | 116 | 0.966 |
| `SortingArrays.jpg` | 25 | 27 | 76 | 0.966 |
| `SortNumbersArray.jpg` | 34 | 36 | 56 | 0.966 |

Read with `tools/measure-sheet-composition.mjs`, which reports the code panel's
line boxes and the pitch between them. The lines column is what the measurement
detects as inked; the rows column is the ink span over the median pitch, and
the two differ because a sheet leaves blank rows between its statements.

**The distinction between the two columns is the load-bearing one**, and
`SlicingArrays.jpg` is why. It draws the fewest lines of any sheet, 14, and
fills the most of its panel, 0.966, because three of its 18 rows are empty. A
blank row occupies its slot exactly like an inked one. So a document aiming at
this record needs **rows**, not lines, and counting only the statements would
suggest a sheet half the length of the ones it is modelled on.

The lowest figure, 0.852, is what `FLOORS.panelFill` in
`api/cheatsheet/language.mjs` carries: the sparsest the artwork itself ever was.
At the 116 px maximum measured spacing, reaching it takes 16 rows.

### The colors the sheets are drawn in

Counted over all 142,639,211 pixels of the eleven sheets. JPEG spreads a flat
fill across hundreds of neighbouring triples, so each figure below is the exact
color plus every triple within 12 units of it; the fold is what makes the share
mean anything. The sheets carry between 8,306 and 9,369 exact colors each, and
the six below cover 98.74% of the pixels.

| Hex | Pixels | Share | Role on the sheet |
| --- | --- | --- | --- |
| `#000132` | 86,972,962 | 60.97% | The masthead and code panel ground, the footer mark square, and the footer type |
| `#FFFFFF` | 41,303,201 | 28.96% | The heading and footer ground, and plain code |
| `#4DAE51` | 8,551,556 | 6.00% | The spine, both flanking rules, the divider, and the handle sigil in the footer |
| `#414143` | 2,667,326 | 1.87% | The title, the subtitle and the lead-in |
| `#B4BEC8` | 994,490 | 0.70% | Comments in the code panel |
| `#ADF8B7` | 337,940 | 0.24% | Identifiers in the code panel |

Below those sit the rest of the syntax palette. `#F8F5AE` colors keywords,
`#FDC83A` string literals and `#8DE632` numeric literals, and each of the three
was measured at 100% inside the code panel. They rank lower than the six above
only because an example that contains no string has no `#FDC83A` in it.

**Two entries the census returns are not colors of this design language at all**,
and are recorded here so nothing tries to give them a role:

- `#9F9F9F`, which lands 99% in the heading band, is within 2 units of the
  halfway blend of `#414143` and `#FFFFFF`. It is the antialiased edge of the
  heading type, not a tone.
- `#545979`, which lands 96% in the code panel, is within 10 units of the halfway
  blend of `#B4BEC8` and `#000132`. It is the antialiased edge of a comment.

Three more are brand colors belonging to the social icons in the footer rather
than to the sheets: `#24292F` and `#1D9BF0`, each measured at 95% or more inside
the footer, and the gradient behind the third icon.
Those are the eleven's, and they stay theirs. Since 2026.11.10 the footer asset
draws Mastodon's logo, in its own gradient from `#6364FF` to `#563ACC`, where the
eleven draw the GitHub mark, and the X mark in `#000000` where they draw the
bird.

The six shares above are carried in code as `CENSUS_SHARES` in
`api/cheatsheet/language.mjs`, paired with their hexes by `censusFor(language)`
and exported as `CENSUS` for the eleven sheets themselves. The two halves are
kept apart because only one of them is a fact about these sheets: the shares
were counted off this artwork and cannot be re-counted for a palette nobody has
drawn, while the hexes are whatever palette is in hand. So a theme's census is
these proportions in the theme's own colors, which is the only reading of it
that invents no figure - and it is why the census is not a field on
`SHEET_LANGUAGE`, where a themed copy would carry these hexes through under the
theme's name. `tools/compose-language-asset.mjs` composes a temporary SVG to
whichever census it was handed. That is what a category with no artwork is measured from:
the design language helper refuses to invent a value an asset did not give it,
so a category that has not been drawn needs an asset composed from this record
rather than a relaxed rule. It is an **area** table and that is why it is the one
used - a role is decided from how much page a color covers, so an asset carrying
these colors in the regions' proportions rather than these would produce the
right palette and the wrong roles. The composed asset is written to `.tmp/`,
because it is an input to a measurement rather than an artifact.

#### How a token takes its colour

The six roles above are the palette. What picks one for a stretch of code
changed on 2026.10.20, and the palette did not move with it.

A `sheet.json` line used to carry one `role` for the whole line, and the panel
drew it in one colour. That is wrong wherever a line holds more than one kind of
thing, which is most lines: `<input type="email" required>` is a tag, two
attribute names and a string, and one colour has to pick one of them. **A
document that names its `language` is now read token by token** - highlight.js
reads it through the drawing surface's `markdown` part, the surface reports the
coloured runs, and `api/cheatsheet/accents.mjs` maps each run's scope to one of
the six roles here. Every committed sheet names one, which
`tools/test-sheet-accents.mjs` is what holds them to.

**The per-line `role` stays, as the fallback.** It draws when a document names
no language, when no grammar is registered under the name it does name, or when
the accent reader was never prepared - and it is what each category's own
per-line mapping records, so a category adding a mapping is still adding
something real. A composition says which of the two coloured it, as `accents` in
the variation report: `token`, `line`, or `missing:<language>`.

**Two groupings are this repository's and not the surface's.** The surface
classifies a scope for its own two themes, where an attribute name and a number
are one blue; the sheets have two different greens and a recorded rule saying
which is which, so the rule wins. An attribute name, a CSS property and a
JavaScript property are configuration and take `identifier`; a selector and a
doctype are structure and take `keyword`. Everything else is the surface's own
classification, stepped down from its nine roles to these six. `addition` and
`deletion` are the two with no counterpart, and they draw plain - an unused role
is left unused rather than forced onto a colour that means something else.

#### Where a sheet color and a site color disagree

The site palette above was sampled from `mark.png`. The sheets were composed
separately, and the two do not agree. Stated plainly rather than averaged:

| Sheet color | Site color | Distance | What the difference is |
| --- | --- | --- | --- |
| `#000132` | `#000133` sampled navy | 1 | One unit of blue. The sheets and the mark are the same navy to the eye and not the same value |
| `#000132` | `#020433` soft navy | 3 | The site's page navy was warmed off the sampled value; the sheets were not |
| `#4DAE51` | `#4CAE50` sampled green | 1 | One unit of red and one of blue |
| `#FFFFFF` | `#FFFFFF` sampled white | 0 | The only exact agreement |
| `#FFFFFF` | `#F8F8F9` off white | 8 | The site softens its page white; the sheets use pure white |
| `#414143` | `#414566` slate | 35 | Not the same color. The sheets' heading grey is neutral; the site's secondary text is blue-tinted |
| `#B4BEC8`, `#ADF8B7`, `#FDC83A`, `#F8F5AE`, `#8DE632` | nothing | - | The syntax palette has no counterpart in the site palette |

The first five rows are near enough that a generated sheet can adopt the site
values without looking unlike the eleven. The grey is a real divergence, and the
syntax palette is simply absent from the site's record.

#### The one place the sheets break the site's own rule

**The one substitution** above records that the mark's green reaches only 2.65:1
on the off white background, clears neither the 4.5:1 text floor nor the 3:1
boundary floor, and therefore carries nothing on a light ground.

The sheets' green reaches **2.80:1** on their white, and the footer draws the
sigil of the account handle in it, on white, inside a run of text. That is what
the site palette forbids, done on every one of the eleven.

It is recorded rather than corrected: the sheets are the repository's existing
content and nothing here repaints them. What it settles is the rule for generated
sheets, which is the site's rule unchanged. On a white ground the green is a
fill, and text that has to be read takes `#2E7534`, which reaches **5.66:1** on
the sheets' `#FFFFFF`.

That is a different figure from the 5.33:1 recorded for the same color under
**The one substitution** and in the light theme table, and both are correct. The
site softens its page white to `#F8F8F9` and the sheets use pure white, so the
substitute green measures 5.33:1 against the one and 5.66:1 against the other.
The ground has to be named with the ratio or the two records read as a
contradiction; `api/cheatsheet/contrast.mjs` computes whichever applies rather
than carrying either.

**Which of the two routes a reader is actually looking at.** The nominated
green reaches paper two ways, and only one of them is the substitution above.
A region set as Markdown names it outright: `markdownInks` in
`api/cheatsheet/markdown.mjs` gives inline code, the list markers and links
`greenOnWhite` on the region's own ground - the `greenOnWhite` row of the ink
table under **Markdown regions** - which is a choice rather than a repaint.
`readableInk` is the other route, and it is a guard rather than a path: it
fires only on a run of a set's **accent** that has been placed on the white
body, and no composition on record places one. Composing all 65 catalog sheets
on 2026.12.07 gives **0 repaint notes** and **0 runs of any set's accent on
paper** - the runs that land there are the title, the subtitle and the lead-in
in the `heading` ink and the follow line in the ground colour - against **24
runs of a set's `greenOnWhite`**, every one of them in the four
`markdown-writing` sheets and every one of them by the Markdown route.

So a new set reading this is relying on the first route unless it deliberately
paints a run of its accent onto the white body, which it may: a layout slot
whose paint is the accent and whose ground is the paper composes, because the
substitution is what makes it legible and `assertReadable` admits it on that
basis. `tools/test-set-compositions.mjs` composes such a document, so the guard
is held by a sheet rather than by a direct call to the function.

##### The accent's drawn thickness

The substitution is about a run of text. The accent's other work on paper is
shapes - the rail, the divider above the footer, the two bars flanking the
title - and those stay at the ratios above by decision, because a shape is a
fill rather than something to read. What they owe a reader instead is being
visible as shapes, and that is a thickness rather than a colour.

**The page draws a 3600 px sheet in whatever its column leaves**, so a shape's
drawn thickness is its sheet thickness at the column's scale. At the narrowest
width the suite draws a sheet - a 390 px phone, where the row is one column and
the sheet box is 358 px with the artwork inside its one pixel border at 356 -
the scale is 356/3600, so a step is 4.75 device pixels, a half step 2.37, the
artwork's lower bar 1.98 and a quarter step 1.19.

A quarter step is where the accent stops being a shape. Measured off a raster
on 2026.12.05 at 1:1 device pixels, three compositions drew their thinnest bars
at a quarter step and all three lost the colour:

| Composition | Bar | Drawn | Rastered | Asked for |
| --- | --- | --- | --- | --- |
| `javascript-dom` | lower pair | 1.19 px | `#D8ECFA`, 1.21:1 | `#66B3EB`, 2.28:1 |
| `javascript-elements` | lower pair | 1.19 px | `#5BDDD4`, 1.65:1 | `#2FD4C8`, 1.85:1 |
| `javascript-statements` | upper pair | 1.19 px | `#F9C7BA`, 1.51:1 | `#F28A6E`, 2.43:1 |

**So the floor is `accentOnPaper`, 20 px**, which is the artwork's own lower bar
and therefore the thinnest accent shape this record has ever drawn on paper. The
three compositions above take it in place of their quarter step, each keeping
the `y` the record gives it so the edge it brackets the title with is where it
was. Raising the accent's contrast instead is not available: it is deliberately
under both floors here so the substitution above stays live, and raising it
would kill that.

**What the floor buys, and what it does not.** At the floor the three read as
the eleven read, because it is the eleven's own figure. Measured on 2026.12.06
at the same width, the artwork's lower bar rasters to `#96CF98` at 1.80:1
against the 2.80:1 its green asks for, and the raised bars land in the same
band, 1.44 to 2.33:1 against the 1.85 to 2.43 theirs ask for.

That band is wide because **a bar under two device pixels is drawn where the
pixel grid puts it**. A 1.98 px bar covers one row fully and shares the next, or
shares two, depending on a fraction neither the record nor the page controls: at
a 320 px viewport, where the artwork is 286 px and the same bar is 1.59 px, it
samples its exact `#4DAE51` at one offset and `#B0DBB2` at 1.54:1 at another.
So the floor is not a promise about what a reader sees at the smallest size. It
is the point below which the shape cannot survive **any** alignment - a quarter
step has no fully covered row to find - and the page's answer for a reader who
needs the artwork smaller than that is the full size link it already carries,
not a thicker rule.

`tools/test-set-composition-bands-browser.mjs` holds every accent shape each
composition draws, at that width on the real page, to the floor and to its
drawn figure.

Every other pairing the sheets use clears its floor:

| Ink | Ground | Ratio |
| --- | --- | --- |
| `#FFFFFF` | `#000132` | 19.99:1 |
| `#ADF8B7` | `#000132` | 16.08:1 |
| `#F8F5AE` | `#000132` | 17.77:1 |
| `#FDC83A` | `#000132` | 12.85:1 |
| `#8DE632` | `#000132` | 12.85:1 |
| `#B4BEC8` | `#000132` | 10.61:1 |
| `#4DAE51` | `#000132` | 7.13:1 |
| `#000132` | `#FFFFFF` | 19.99:1 |
| `#414143` | `#FFFFFF` | 10.18:1 |
| `#4DAE51` | `#FFFFFF` | **2.80:1** |

### The faces

Four type roles repeat on every sheet. Each is measured from its own row-ink
profile: the ink height is the line's full extent, the cap or ascent height runs
from the top of the line to the baseline, and the stem is the modal width of a
horizontal ink run, which for type is the stroke.

| Role | Ink height | Cap or ascent | Stem | Stem as a share of cap | Lower band to cap |
| --- | --- | --- | --- | --- | --- |
| Masthead wordmark | 241 | 220 | 19 | 8.6% | 0.632 |
| Follow line | 201 | 154 | 19 | 12.3% | 0.675 to 0.682 |
| Title | 178 | 141 | 18 | 12.8% | 0.7376 |
| Subtitle and lead-in | 141 | 112 | 14 | 12.5% | 0.735 to 0.748 |

Three things follow, and all three are measurements rather than identifications.
No font file ships with the sheets, and **The faces are not named** below records
what happened when naming one was attempted.

- **The title, the subtitle and the lead-in are one face at two sizes.** Their
  stem-to-cap shares agree to within 0.3 points, and the title's lower band ratio
  is 0.7376 on all eleven against the lead-in's 0.7411 on all eleven, a
  difference of 0.0035. The subtitle and the lead-in are the same size as each
  other, cap for cap and stem for stem.
- **The masthead is the same skeleton at a lighter weight.** Its stem is 19 px at
  a 220 px cap where the follow line's is 19 px at a 154 px cap, so relative to
  its size it is markedly lighter. Both are set in small capitals: each carries
  two cap heights and no true x-height band. Their ratios differ because the
  follow line ends in a lowercase handle, so its lower band is a blend of a
  small-cap height and an x-height rather than a clean reading of either.
- **The code face is proportional, not monospaced.** This was tested rather than
  assumed. Splitting each code line into runs of inked columns and taking the
  gaps between run starts, a monospaced face puts every gap on one advance or a
  whole multiple of it. Measured as a fraction of that advance, the sheets miss
  by **0.186 to 0.230** on all eleven. The same statistic over the gaps between
  the code lines themselves, which do sit on one spacing, comes back at **0.007
  to 0.023** on eight of the eleven and under 0.1 on ten. A real grid and the
  glyph advances are an order of magnitude apart, which settles it.

  The sheets where the control reads higher, `MaxandMinFunctionandSortObject` at
  0.296 and `shiftAndUnshift` at 0.095, are ones where two code lines sit close
  enough for a descender to bridge them, splitting the line boxes the control
  measures. Their glyph figures, 0.198 and 0.186, are in line with the rest.

The code line spacing is the one type measurement that varies by design. It runs
from 56 to 116 px across the eleven, tracking how much code the sheet has to fit
into a panel that does not change size.

#### The faces are not named

Naming the display face was attempted and failed, which is worth recording so
nobody repeats it expecting a different answer.

The lead-in is the run to test against: its text is the same on every sheet, it
carries capitals, lowercase, an ascender and a descender, and it measures
1481 x 141 px. Rendering that string in each of the 481 fonts installed on the
machine this was measured on, trimming, and scaling each to the reference's
141 px height gives a width that a matching face would have to land near:

```bash
magick -background white -fill black -font "<family>" -pointsize 200   label:"Starting Point for Practical Use:"   -colorspace gray -threshold 60% -negate -trim +repage -resize x141 +repage out.png
```

Seventeen of the 481 come within 6% of 1481 px, and every one of them fails on
letterform once its ink is compared against the reference. The nearest three are
Tw Cen MT Condensed, which is far too light; Agency FB Bold, whose bowls are
squared where the reference's are round; and Gill Sans MT Condensed, which is
humanist where the reference is a grotesque. There is no near miss among them:
the best candidate leaves more ink unmatched than the reference contains.

So the face is a bold condensed grotesque that is not on this machine, and it
cannot be named from the artwork. What generated sheets need is in the table
above regardless: a face is specified to a renderer by its metrics, and the cap
heights, stems and lower-band ratios are all measured. A family name, when one
turns up, is a substitution to check against those numbers rather than a fact
this document is missing.

This says nothing about the page that displays the sheets, which is a separate
question settled separately under **The page's face**. Declining to name the
artwork's face is a finding; leaving the page with whatever face the browser
happened to prefer was an omission, and until 2026.09.14 one silence was
carrying both.

#### What a generated sheet is measured in

Not naming the artwork's face leaves a generated sheet needing one anyway, and
the drawing API this repository draws through measures its own built-in
single-stroke alphabet rather than whatever family the SVG asks a browser for. That gap was
settled on 2026.09.17 and the figures are here, because it is a property of
the sheets rather than of the code that draws them.

**The gap is not marginal.** The lead-in is the one run whose text is known, at
1481 px wide and a 112 px cap. The built-in alphabet predicts **2403 px** for
it, 62% too wide. A second run laid out after the first would start most of its
own width past where it belongs.

**Two routes were open.** Set each block as a single `text` element and let the
browser break it, forfeiting the extents; or measure a real face once and
commit the width table. The second was taken, on what the tables above
themselves ask for: the title is 2595 px wide and centred within 2 px of the
canvas axis, the flanking rules were placed against that measured width, and
the lead-in sits 146 px in from the spine. None of it is expressible without
knowing how wide a run is before it is drawn, and the dependency-free raster
route has no browser whose breaks it could follow even in principle.

The table is measured with `tools/measure-font-widths.mjs` and committed in
`api/cheatsheet/faces.mjs`:

```bash
node tools/measure-font-widths.mjs
```

Four results, each of which is a measurement rather than a preference:

- **The fall-through families share one set of advances, exactly.** Across
  printable ASCII, `Arial`, `Helvetica` and `Liberation Sans` disagree with the
  resolved stack by **0 units on all 95 characters**. One committed table
  therefore travels, which is what makes committing one defensible.
- **Summing per character equals the engine's own measurement of the lead-in,
  to 0.000%.** The 33 characters of "Starting Point for Practical Use:" hold no
  pair the stack kerns, so the one run of artwork whose text is known can be
  predicted by a per-character table exactly. `system-ui` is the exception at
  -0.512%, which is why it sits late in the stack.
- **96 pairs of the 9,025 are kerned, and the same 96 in every family that
  shares the advances.** Measured on 2026.10.21, by nine distinct amounts
  between -9 and -129 units: `Te`, `To` and `Ta` at -111, `P.` and `Y.` at
  -129, `11` at -74, and eight pairs holding a space - ` A`, `A `, `L `, `P `,
  ` T`, `T `, ` Y`, `Y ` - at -18 to -55. They are committed beside the
  advances in `api/cheatsheet/faces.mjs`.

  **They have to be read in SVG text layout, not through a canvas.** The two
  engines disagree: `measureText` reports no kerning for any pair holding a
  space, while the same pair laid out in a `<text>` element kerns. A table read
  from a canvas is therefore short by exactly the eight space pairs, which are
  the ones a line of code hits most.
- **The artwork's face is condensed to 0.684 of that stack.** At the lead-in's
  112 px cap the stack sets the same string at 2165 px against the artwork's
  1481. That is the same finding **The faces are not named** reached from the
  other side, where all three nearest candidates among 481 fonts were
  condensed.

Two residuals follow, and both are bounded:

- **Cap height is not shared even where advances are.** `Liberation Sans`
  matches every advance at a 688 unit cap against the stack's 719, and
  `Helvetica Neue` at 672. A run breaks in the same place and sits at the same
  coordinates on every machine, while the glyphs drawn into it vary in height
  by up to 7% between fallbacks. Layout never shifts; the type colour does.
- **The condensation is recorded and not applied.** Squeezing a grotesque to
  68% of its width forges a condensed face out of one that is not. A generated
  run that will not fit its region is set smaller instead, so a generated sheet
  keeps the artwork's geometry without pretending to its letterforms.

Checked end to end against a real engine on 2026.09.17: a composed sheet
rendered in Chromium draws its runs within **0.29%** of the widths the
committed table predicted, which is 7 px of 2531 on the 3600 px canvas, or
about one pixel at the 600 px display size.

**Which ruler a coordinate is worked from depends on what the width is being
asked.** There are two questions and they have different answers:

| The width decides | Ruler | Why |
| --- | --- | --- |
| **Where the ink goes** - a centred run's left edge, the next run along a split line, a mark set against a wordmark's end | The kerned width | The engine kerns what it draws, so this is the only figure that agrees with where the glyphs land |
| **Whether the ink fits** - which cap a run is set at, whether the widest code line clears the panel | The advances alone | Every kerned pair in this stack is negative, so the advances over-measure, and a run that fits by them fits when it is drawn |

Both were read off the advances until 2026.10.21, and placement has a wrong
answer there. It showed up twice, a day apart, in the two places one run is
positioned against what the engine drew of another:

- **A code line coloured token by token** is several `<text>` elements, each at
  its own absolute position, so the kerning decides where the glyphs of one run
  end while the table decides where the next begins. Measured in Chromium on
  2026.10.21 across all seventeen sheets at the page's 900 px cap, positioning
  from the advances left 32 of 1,791 run boundaries over a whole page pixel,
  worst 2.50 px, fifteen of them opening inside a token. Advancing by the
  kerned width instead, the same boundaries sit within **0.144 page pixels**,
  and the worst inside a token is 0.042.
- **A centred title or subtitle** loses half the kerning off one side of the
  axis, because the run is drawn narrower than it was centred as. Measured on
  2026.10.22, 16 of the 34 centred runs in the catalog hold one of the 96
  pairs - 11 titles and 5 subtitles, which the pair table puts 1.31 to 12.65
  composition units off the axis: "Max and Min Value Array" at 12.65, two
  `html-css` titles at 10.88, one subtitle at 8.34, eight `javascript` titles
  at 5.39, three subtitles at 4.28 and one at 1.31. Drawn in Chromium at the
  page's cap the worst of those measured **3.15 px** off the axis. Centred on
  the kerned width, all 34 sit within **0.214 units**, or 0.053 page pixels.

Two things the division is careful about:

- **The figures in this document did not move.** The four fixed-text widths
  recorded above - 2084, 2595, 1481 and 2723 - are the artwork's own, and the
  three runs a generated sheet reuses from it hold none of the 96 pairs, so the
  masthead's lockup, the lead-in and the follow line draw exactly where they
  drew. Only a run carrying the sheet's own subject moves, which is the half of
  the catalog that was off centre.
- **The fitting is not moved with it.** The advances over-measure a run by
  whatever the engine kerns, which is the conservative direction: a run fitted
  on them is drawn narrower than the region it was fitted to, never wider.
  Re-fitting on the kerned width would buy a fraction of a percent of extra
  room and re-measure every cap on every sheet, so it is declined - and the
  claim it rests on, that no pair in this stack kerns *positive*, is asserted in
  `tools/test-sheet-faces.mjs` rather than left as an observation.

**Measured against the axis in a real engine, not against the arithmetic.**
`tools/test-sheet-faces-browser.mjs` draws every committed sheet in
Chromium and reads each title and subtitle back two ways. The advance box - the
first glyph's start position to the last glyph's end, which is what the
composition models - sits within 0.06 page pixels of the canvas axis. The *ink*
box is looser at up to 0.85 px, and that residual is the glyphs' own side
bearings rather than the placement: "Sort by a rule you write yourself" kerns by
nothing, is centred to 0.059 units, and reads as 0.854 px off centre by its
box alone: its leading `S` has no left bearing at all, while its trailing `f`
overhangs its own advance by 6.71 units, and half of that asymmetry is the
offset. So the tight claim is made on the advance box and the ink box is held
to a looser floor - which still catches the defect above, since 3.15 px is four
times the bearing residual.

**What the kerned width does not buy is a boundary that costs nothing, and the
residual accumulates along a line rather than staying at the seam.** A run is
placed at an absolute coordinate, so the engine shapes each run on its own and
nothing reproduces the pair it would have kerned *across* the join. Each
boundary therefore leaves a fraction of a pixel, always in the same direction -
the pairs in this stack all kern negative - and a line split into enough runs
adds those fractions into a visible shift at its end.

Measured across all 28 sheets at the page's 900 px cap on 2026.10.26, the two
figures say different things and only the second is a limit:

| Measurement | Worst in the catalog | Where |
| --- | --- | --- |
| One seam, against the stretch the engine lays that pair out in | **0.144 px** | `document-structure`, at a space |
| A whole line, against the engine's own layout of it unsplit | **0.769 px** | `fetch-and-abort` line 19, `const stop = new AbortController();`, six runs |

So **a code line's run count is bounded by this and not by its width**, which
is the part that is easy to get backwards: the line above is 35 characters and
sits a long way inside every margin. What put it near the floor is six runs
carrying long camelCase tokens, and `tools/test-sheet-accent-ink-browser.mjs`
is where that is caught - it fails a line drawn a whole page pixel from where
an unsplit one would draw it, which no per-seam measurement can see.

**One line has crossed it, and was shortened rather than excused.** Writing the
**HTML APIs** sheets on 2026.10.26 put `refresh(event.key, event.newValue);`
into `web-storage`: six runs, 1.026 px, the only failure the catalog has
recorded against that case. It became `refresh(event.key);` and measures 0.170.
The fix is to write fewer runs, never to raise the floor - the floor is a page
pixel because a page pixel is what a reader can see.

#### An indent is a level, and a column is not addressable

The code panel is set in the same proportional stack as everything else here,
and the consequence for an example's own whitespace is worth writing down,
because it reads as an arithmetic error rather than as a property of the type.

**A space is one width and a letter is another, so no count of spaces reaches a
position inside the line above.** The two figures that settle it, measured in a
real engine on 2026.10.23 on the sheet that broke it: a space in the panel is
15.079 composition units, and `  box-shadow: ` - the prefix a continuation was
padded past - is 352.7. Fourteen spaces are worth 211.1 of those units, so the
continuation was drawn **141.6 units left** of the value it was padded to sit
under, which is 35.4 px at the page's 900 px cap and visible as such in a
capture.

So an indent in a sheet's `code` is a nesting level and nothing else. The
levels a sheet uses are `0`, one unit, two units and so on, every rung of them
used, and a continuation is indented one level past the line it continues. That
is the one shape a padded column cannot be written in, which is what makes it
checkable from the document alone:
`tools/test-sheet-indent-columns-browser.mjs` reads the ladder off each
`sheet.json` and fails a sheet that skips a rung.

**One sheet in the catalog does skip one, and it is listed rather than
excused.** `javascript/arrays/max-and-min-function-and-sort-object` transcribes
an image that draws four indents of two different sizes, and measured on
2026.10.24 it pads nothing: no line in it aims at a position inside the line
above, so the defect the ladder stands proxy for is absent from it. It is on
record in `NOT_A_LADDER` in that file, with the reason, and the case fails on
any sheet that is not. Five others were on that list the same day and were
fixed instead; `javaScriptArrays/README.md` says how the two transcriptions
were told apart.

**The rule reaches the drawn panel and stops there.** A payload file beside a
`sheet.json` is read in a monospace editor, where a padded column lands exactly
where it was counted to, so the arithmetic that is wrong in the panel is right
in the file. The two carry the same text in every sheet but one, and that one
says so where a reader meets it.

**The two measurements of a drawn line could not see this, and that is why the
rule is stated here rather than left to them.** Both read one line at a time:
`tools/test-sheet-accent-seams-browser.mjs` measures a boundary between two
runs of a line, and `tools/test-sheet-accent-ink-browser.mjs` measures a whole
line against the engine's own layout of it. The padded continuation was
internally perfect by both, and began further right than the line above it, so
the only thing wrong with it was a relationship to a column *inside* another
line - which nothing drawn states and the declared indents do.

### Where the text sits

Every run of text falls into one of the regions above. These are the positions on
the ten sheets that share the template; `shiftAndUnshift.jpg` places its lead-in
84 px lower, as recorded above.

| Run | Region | Rows | Columns | Set |
| --- | --- | --- | --- | --- |
| Wordmark | Masthead | 133 to 373 | 550 to 2633 | Left of centre by 208.5 px |
| Title | Heading band | 589 to 766 | 501 to 3095 | Centred, within 2 px of the canvas axis |
| Subtitle | Heading band | 811 to 951 | varies with the text | Centred, within 17 px |
| Lead-in | Heading band | 1021 to 1161 | 377 to 1858 | Left, 146 px in from the spine |
| Code | Code panel | 1235 onward | varies with the code | Left, at no fixed inset |
| Follow line | Footer | 3325 to 3525 | 603 to 3325 | Left, 311 px in from the mark square |

Four of those runs are fixed text and measure identically on every sheet: the
wordmark at 2084 px wide, the title at 2595, the lead-in at 1481 and the follow
line at 2723, each to within one pixel. Two carry the sheet's own subject and
vary: the subtitle, which is centred so its width is free, and the code.

The title is the run that fixes the heading band's geometry. It is centred on the
canvas, 2595 px wide, and leaves 81 px to the left flanking rule and 85 px to the
right one, so the rules and the title were placed against each other rather than
independently.

The mark square in the footer is 292 x 339, flush to the bottom left corner, and
the follow line clears it by 311 px and ends 275 px short of the right edge.

### The two places a sheet carries an asset rather than shapes

Two of the runs above are not type at all, and both were read as type until they
were measured on 2026.10.14 by scanning `SplicingArrays.jpg` for the mark's own
green.

**The masthead is a lockup, not a run.** The wordmark table records it at `left`
550 and `width` 2084, which reaches 2634 - but the text alone ends at 1877. What
fills the remaining 757 px is the brand's mark: its green bar runs x 2182 to
2303 and y 132 to 373, and that bar is the full height of the mark's own square,
so the asset occupies **2182 to 2634 across and 132 to 374 down** - 452 by 242,
at the wordmark's own ink top, with **305 px** between the two.

| Part | Left | Right | Width |
| --- | --- | --- | --- |
| Wordmark text | 550 | 1877 | 1327 |
| Gap | 1877 | 2182 | 305 |
| Mark | 2182 | 2634 | 452 |
| **Lockup** | **550** | **2634** | **2084** |

The lockup's own centre is 1592, which is **208 px left of the canvas axis**, so
neither half of it is centred on the axis and nor is the pair. That settles a
question `api/cheatsheet/compose.mjs` had left open since it was written: it
recorded the 208 px offset, inferred a second element that would make the pair
centred, and declined to reproduce the offset without it. The element is real
and the inference was not - nothing in this masthead is centred.

A generated sheet centres the lockup anyway, and the reason is the face: the
artwork's is condensed to 0.684 of any stack a generated sheet can name, so a
generated wordmark is half again as wide as this one and holding the left edge
at 550 would push the mark off the right of the canvas.

**The footer is one strip.** The mark square, "Follow Me", three social icons
and a handle are a single lockup of the brand's own rather than a square and a
line of type beside it. It takes the band less the right margin - **0 to 3312**,
the full 336 of the footer's height - and at that width its text sets at a
**149 px cap** against the 154 the follow line measures, and starts at **x 602**
against the artwork's 604, which is what says the width is right.

**The strip is the brand's current lockup, not the artwork's.** Since
2026.11.10 its three icons are Mastodon, Instagram and X, where the eleven draw
GitHub, Instagram and the Twitter bird. Only those two icons changed, each
inside its own old footprint, so every figure in this section holds for both.

**The ground under the mark belongs to the asset, not to the slot.** The
artwork does not inset its mark: it sets it 192 px into a navy block that is
itself flush to the bottom left corner and fills the band, so what reaches the
trim is a ground and the mark is held off it. Until 2026.10.15 the asset was a
tight crop that began at the mark, so a placed strip put the green bar at x 0
on page white - the one element on a sheet whose own ink touched the edge. The
asset now carries that ground, the lockup inset 46 of its own 799 columns,
which lands the bar at 191. The inset cannot live here or in `language.mjs`,
because only the asset knows where its own mark ends.

Two of the asset's icons are drawn over a gradient, Mastodon's and
Instagram's, where the artwork has one, and **The colors the sheets are
drawn in** above already sets the icon colours aside as brand colours
rather than colours of this design language. A surface with no gradients cannot
draw either icon at all, so the strip is placed as pixels or it is not there.

A slot with no asset behind it is drawn as it was before either was read: a lone
wordmark centred on the canvas axis, and a navy rectangle at the mark square's
own 292 x 339.

### The step the sheets are drawn to

The site lays out on an 8px step. A sheet is displayed at 600 px wide, so one
site pixel is 6.0017 sheet pixels and the site's step is **48 sheet pixels**.

That step divides the canvas exactly. 3600 is 75 steps of 48, which is why the
one pixel of export rounding is worth naming: **a generated sheet should be
composed at 3600, not 3601.**

Snapped to the step, the five bands close on the canvas with nothing left over:

| Band | Measured | Site px | Token | Steps | Residual at display size |
| --- | --- | --- | --- | --- | --- |
| Masthead | 527 | 87.81 | 528 | 11 | +0.19 px |
| Heading band | 662 | 110.30 | 672 | 14 | +1.70 px |
| Code panel | 2027 | 337.74 | 2016 | 42 | -1.74 px |
| Divider | 45 | 7.50 | 48 | 1 | +0.50 px |
| Footer | 339 | 56.48 | 336 | 7 | -0.48 px |

528 + 672 + 2016 + 48 + 336 is 3600, and 11 + 14 + 42 + 1 + 7 is 75. No band is
more than 1.74 display pixels from the step, which is under a quarter of one.

**The divisions across the canvas do not close, and that has to be said rather
than rounded away.** Snapping each to its nearest step gives 240 + 3120 + 288 =
3648, a full step over the canvas. The grid below drops the panel to 64 steps so
the row closes, which is the cheapest of the three corrections and the only one
that puts no extra error on a margin:

| Division | Measured | Site px | Token | Steps | Residual at display size |
| --- | --- | --- | --- | --- | --- |
| Green spine | 231 | 38.49 | 240 | 5 | +1.51 px |
| Code panel | 3100 | 516.52 | 3072 | 64 | -4.52 px |
| Right margin | 270 | 44.99 | 288 | 6 | +3.01 px |

A generated sheet will therefore sit up to 4.5 display pixels off the eleven
across the canvas, against 1.7 down it. That is the cost of the sheets and the
page agreeing on one step, and it is the trade this record takes.

#### The tokens

One set, in multiples of the step, with the largest distance any sheet sits from
each. Sheet values are for a 3600 px composition; the site column is the same
token at display size.

| Token | Sheet px | Site px | Steps | What the sheets use it for | Worst residual |
| --- | --- | --- | --- | --- | --- |
| `step` | 48 | 8 | 1 | The divider's height, the gap between the two flanking rules, the gap from the title to the subtitle | 0.67 px |
| `step-2` | 96 | 16 | 2 | The gutter from a flanking rule to the title | 2.50 px |
| `step-3` | 144 | 24 | 3 | The masthead's padding above and below the wordmark, the lead-in's inset from the spine | 1.84 px |
| `step-4` | 192 | 32 | 4 | How far the spine starts above the code panel | 2.82 px |
| `step-6` | 288 | 48 | 6 | The right margin, the follow line's inset from the mark square | 3.82 px |
| `step-9` | 432 | 72 | 9 | The width of each flanking rule | 2.02 px |
| `step-10` | 480 | 80 | 10 | The title's left margin | 3.48 px |

`step-6` and `step-10` are where the hand composition sits furthest from any
step, and both are horizontal. Nothing vertical misses by more than 2.82 px.

Two gaps a reader would expect in that table are absent, because neither is on
the step and putting them there would have hidden it:

- **The code panel's top padding**, from the panel's edge to the first row of
  code, runs from 37 to 152 sheet px across the eleven - 6.16 to 25.33 at
  display size. It is the same finding as **Nothing inside the code panel
  repeats** above, seen from the other side.
- **The footer's bottom padding**, from the follow line to the foot of the
  canvas, is 74 or 75 sheet px, which is 12.33 to 12.50 at display size. It is
  a step and a half, and it lands on no token in this set.

Type sizes are not tokenised, because the sheets carry no scale to tokenise. The
four measured cap heights are 220, 154, 141 and 112 sheet pixels, which is 36.66,
25.66, 23.49 and 18.66 at display size, and the steps between them - 1.26, 1.13
and 1.20 - are not one ratio. They are four sizes chosen by hand, and a generated
sheet should take them as the four measured values rather than reconstruct a
scale that was never there.

## Composing a sheet

Everything above this heading is a **record of what the eleven sheets are**.
This section is the other half: the algorithm that draws a new one to that
record, and the decisions it settles. It is implemented in
`api/cheatsheet/compose.mjs`, drawing on `language.mjs` for the figures,
`variation.mjs` for the seeded choices, `faces.mjs` for the type and
`contrast.mjs` for the ink, over the drawing surface documented in
the drawing surface's own composition pages at <https://isocialpractice.github.io/napkin-sketch/>.

The record of the *renderer* is in that file, and the record of the *face* a
generated sheet is measured in is **What a generated sheet is measured in**
above. What is written here is what those two leave open: what a seed may
move, what it may not, and what stops it.

### What a seed moves

Three figures, and nothing else:

| What varies | Measured across the eleven | Snapped to |
| --- | --- | --- |
| The code panel's top padding | 37 to 152 px | Half a step, 24 px |
| The leftmost code line's inset | 85 to 414 px | A whole step, 48 px |
| The code line spacing | 56 to 116 px | Nothing; it is continuous |

Everything else is fixed for every seed. Two sheets from two seeds are
recognisably the same design because the only thing between them is how the
example sits inside its panel.

### Why those three, and no others

Because those are the three the artwork left free. Of every figure the eleven
were measured for, all but these hold to within **one pixel** across every one
of them, and one pixel is the floor of what can be read at all: JPEG at quality
99 moves a flat edge by that much on its own. A figure identical to within the
measurement error is a figure that was fixed by hand, not one that varied.

So the geometry is not a style this algorithm chooses. It is a record it
reproduces, and the code panel is the one region of which that is not true - a
fixed frame around free content. **Nothing inside the code panel repeats**
above is the same finding read from the other side.

**Two of the eleven's deviations are deliberately not offered as variations.**
`shiftAndUnshift.jpg` pushes everything below the subtitle down 84 px, and two
sheets end the panel seven rows low. Those are recorded above as deviations
rather than freedoms, and a generator that reproduced them would be generating
the artwork's mistakes.

### The order the choices are made in

Padding, then inset, then spacing. The order is fixed and is part of the
algorithm rather than an accident of how it was written, because the padding
narrows what the spacing may be.

One rule holds the reproducibility together: **an empty or inverted range still
consumes a value from the seeded sequence.** A document that leaves no slack
returns the range's minimum without skipping a draw. Skipping one would shift
every later choice, and two sheets at the same seed would then differ because
one of them happened to be full.

### The floors, and what each is derived from

A run that does not fit is stepped down until it does, and that has to stop
somewhere. Until the floors landed it stopped at a one pixel cap, which is a
sixth of a display pixel and is not text. `FLOORS` in `language.mjs` is where
it stops instead. Each of the four is derived from something already measured
rather than chosen:

| Floor | Value | Bounds | Where the figure comes from |
| --- | --- | --- | --- |
| `displayCap` | 48 px | How small a heading, subtitle, lead-in or follow line may be set | One step of cap height, which is 8.0 display pixels. The step is the unit the whole sheet is drawn to, so a run below one step is set smaller than the grid it sits on can address. The four measured caps - 220, 154, 141, 112 - are each a multiple of it or close to one |
| `codeCap` | 34 px | How small a line of the example may be set | The cap the **minimum** measured line spacing yields, at the share of the spacing a cap takes: `floor(56 x 0.62)`. The most crowded of the eleven panels is therefore exactly at this floor, which is the point - it is the tightest the artwork itself ever got, not a figure invented under it |
| `panelFill` | 0.85 | How little of the code panel the example may occupy | The least filled panel of the eleven. `CompareArrayFunction.jpg` measures 0.852 and three others measure 0.966, so 0.85 is the sparsest the artwork ever was. A generated sheet under it is outside the record rather than merely airy |
| `accentOnPaper` | 20 px | How thin an accent shape crossing the white body may be drawn, on its narrow side | The thinnest the artwork draws one: the lower of the two bars flanking the title, against the upper one's 45. The page draws a 3600 px sheet in whatever its column leaves, so at the narrowest width the suite draws one the floor is 1.98 device pixels and a quarter step is 1.19 - which is where the accent stops being a shape. **The accent's drawn thickness** below has the readings |

The share in the middle row, 0.62, is the one type size this document does not
record, so it is derived from the spacing rather than measured. It is named
once in the code, because two figures depend on it - the cap itself, and how
much room the spacing may take before the block outgrows the panel - and
written twice they drift, and the drift is a line of code drawn past the foot
of the panel.

**What reaches the fill floor is rows, not lines.** At the 116 px maximum
spacing the floor wants 16 of them, and the eleven run 18 to 36 counting the
blanks between statements. `SlicingArrays.jpg` draws only 14 lines of code and
still fills 0.966 of the panel, because three of its rows are empty and a blank
row occupies its slot exactly like an inked one.

### A floor is not a clamp

A run that still does not fit at the floor is **left at the floor and
reported**, never pushed back up to it. Pushing it up would put ink outside the
region it was fitted to, which is the failure the fitting exists to prevent.

What the floors guarantee is that no *seed* can produce an unreadable sheet.
The two cap floors are unreachable by any seed, because a seed only moves
figures the fill floor has already narrowed, so crossing one means the
*document* asked for something the sheet cannot carry. The variation report is
what says which: `codeFits`, `runsFit`, `fillsPanel`, `panelFill` and a `notes`
list naming what had to give way.

Three consequences that are easy to get backwards, and each is a case in
`tools/test-composition-algorithm.mjs`:

- **The fill floor narrows the padding, not only the spacing.** The padding is
  drawn first, and at the measured maximum of 152 px the block can occupy at
  most `(2016 - 304) / 2016` of the panel - 0.849, already under the floor -
  before a single line is placed. A seed drawing that padding would be one no
  spacing could rescue, so the padding's own ceiling is whatever leaves the
  floor reachable.
- **A floor that cannot be met leaves the measured range intact.** An example
  too short to fill the panel at even the widest spacing the eleven were
  measured at cannot be made to fill it, and narrowing the range in pursuit of
  that would collapse it onto its own maximum: every seed composing the same
  sheet, with the panel still empty. It is reported through `fillsPanel`
  instead.
- **A floor stops a descent and never starts an ascent.** Past about 31 rows
  the spacing the panel has room for is already below the measured minimum, so
  reading a floor as "at least the minimum" would hand the seed an inverted
  range and set the block at the one spacing that certainly does not fit. One
  step further and the cap that spacing yields is already under `codeCap`, so
  the same reading would step the cap *up* past its own line spacing and
  overlap every line. The eleven run 18 to 36 rows, so both ends are inside the
  record rather than beyond it.

### The size gives, never the letterform

The artwork's display face is condensed to 0.684 of the stack a generated sheet
can actually name, per **The faces are not named** above. A title set at the
artwork's measured 141 px cap is therefore about half again as wide as the
artwork's title, and something has to give.

What gives is the size. A run that overflows its region is stepped down until
it fits, and the fitted cap is reported beside the composition. Squeezing the
glyphs horizontally to reach the artwork's exact widths would forge a condensed
face out of one that is not, and a reader sees that immediately.

### Contrast is measured, not assumed

Every run is measured against the ground it was actually placed on, **after**
it is drawn rather than before. The ink a run ends up in is not always the ink
it was asked for, so checking what was requested would pass a sheet on the
strength of a colour that is not in it.

The one substitution this document nominates - the sheets' green becoming
`#2E7534` where it has to carry text on a light ground, per **The one
substitution** - is applied rather than merely recorded. Every pairing is
reported, not only the failures, and anything under the 4.5:1 text floor is
named in `notes` with its measured ratio.

### Where the two records are held together

`tools/test-composition-algorithm.mjs` and `tools/test-sheet-composition.mjs`
read this document and `api/cheatsheet/language.mjs` against each other, so a
figure edited in one and not the other fails rather than drifts.
`tools/test-render-fixture.mjs` pins a real sheet at a named seed against
committed output, so a change to what the algorithm draws has to be looked at
before it is accepted.

Since 2026.10.29 there is a third link in that chain. The **theme** and
**layout** models in `api/cheatsheet/theme.mjs` and `api/cheatsheet/layout.mjs`
are the themeable and the placeable halves of this record, handed to a caller
as objects they may replace. Neither restates a figure: each is derived from
`language.mjs` at load, so a measurement corrected here is corrected in both
with no edit. `tools/test-sheet-models.mjs` reads the derived figures back
against the tables in this document, which is what would catch a model
derived faithfully from a transcription that had itself drifted.

That is the same rule this document states about itself, applied one layer
out: a model may not contain a number the artwork did not give. A palette with
the hexes typed into it would look as measured as everything beside it and be
measured by nothing.

## Set compositions

Everything above this heading is one design: the record measured off the eleven
images, and the algorithm that draws a new sheet to it. This section is what
happens when a second design is wanted, and it is a different question from
anything above - not *what are the sheets*, but *how many answers to that may
the repository hold at once*.

The answer is one per **set**. A set is the cheatsheets one batch makes for one
subject, and this repository is maintained under a standing rule that every new
set is drawn in a design of its own - its own layout, type treatment and colour
- rather than in the one the set before it used, so a reader meeting two sets
side by side can tell which batch each belongs to before reading a word of
either. The sets are read three to a row on a profile grid as well as one at a
time, which is where that reads as a rhythm rather than as inconsistency.

**A new set's colour is chosen by a method, not by eye.** The colour half of
its composition - the ground, the paper, the accent and its substitution on
paper, the display ink and the six panel inks - is chosen with the
`html-css-style-color-guide` skill alongside `graphic-designer`, the two read
together: the guide's ground rules bind the ground and the paper, its text
rules bind every ink set on them, and its 60-30-10 split is the ground, the
panel and the accent. The palette is chosen against the published site's
tokens, recorded under **The documentation site** and **Palette and roles**,
and against every set already drawn, so a new set reads as its own and as this
repository's at once. No floor moves for it: what the two give still clears
`assertReadable` before it is recorded, and every measured ratio goes into the
set's own record section below, as every set's has.

A sheet names its composition in its own document, as `composition`, and
`api/cheatsheet/compositions.mjs` is what the name resolves to. **A sheet naming
none is the recorded composition**, which is what the twenty-eight documents
written before compositions existed carry.

**Inside a set, the rail alternates sheet by sheet.** The first sheet of a set,
in the order the catalog lists it, draws its rail on the recorded left, the
second on the right, the third on the left, and so on, so a set laid out on a
profile grid varies within itself as well as against the sets beside it. Each
composition therefore has two sides, its record and that record with the three
divisions reflected, as **Composition regions** describes, and every other
figure of the composition is the same on both. All eight JavaScript sets
alternate, the eleven `javaScriptArrays` sheets included, which puts 27 of the
59 on the right: 5 of the arrays set, 4 of `javascript-general`, 3 of
`javascript-elements`, 4 of `javascript-statements`, 3 of `javascript-dom`, 1
of `javascript-versions`, 3 of `javascript-async` and 4 of
`javascript-classes`. The four
`markdown-writing` sheets alternate too, so 2 of them are on the right. The
seventeen `html-css` sheets name no side and keep the left.

**A new category draws from the composition shapes.** Its first set draws from
the four shapes recorded under **Composition shapes** below, adding design and
data elements as it needs them, and each later set in that category applies the
element changes: the rail's side, the list's side, the masthead's order and the
mark's side.

**A sheet names its own side**, as `rail`, in its own document, rather than
taking one from its place in the set. A side worked out from a position would
flip every sheet after one added to the middle of a set, so a sheet already
published would change what it draws because a neighbour arrived; named in the
document, a sheet draws what it drew until its own document changes.
`tools/test-set-compositions.mjs` reads every set but `html-css` in catalog
order and fails a sheet whose side is not its turn, and an `html-css` sheet
that names one.

### The compositions, in the order the sets were drawn

| Id | Set | Drawn | Composition |
| --- | --- | --- | --- |
| `javascript-arrays` | The eleven `javaScriptArrays` sheets | 2026.09.16 | The recorded composition |
| `html-css` | The seventeen `html-css` sheets | 2026.10.19 | The recorded composition |
| `javascript-general` | The nine **General JavaScript Overview** and **JS Dates** sheets | 2026.11.21 | Amber on navy, titled |
| `javascript-elements` | The seven **JS Elements** and **JS Math** sheets | 2026.11.24 | Cyan on slate, receding masthead |
| `javascript-statements` | The nine **JS Statements** and **JS Objects** sheets | 2026.11.27 | Coral on graphite, the title second |
| `javascript-dom` | The six **JS DOM** sheets | 2026.11.29 | Azure on midnight, the wordmark last |
| `markdown-writing` | The four **Writing Markdown** sheets | 2026.12.02 | Citron on pine, set in Markdown |
| `javascript-versions` | The two **JS Versions** sheets | 2026.12.07 | Periwinkle on umber, the follow line leading |
| `javascript-async` | The seven **JS Async** and **JS Collections** sheets | 2026.12.15 | Rose on teal, the title level with the wordmark |
| `javascript-classes` | The eight **JS Classes**, **JS Regular Expressions** and **JS Modules** sheets | 2026.12.17 | Tangerine on cerulean, the follow line over the title |
| `javascript-master` | The one **Master Cheatsheet: JavaScript** sheet | 2026.12.19 | Teal on plum, the title level with the follow line |
| `html-css-maps` | The three **Google Maps APIs** sheets | 2026.12.22 | Jade on oxblood, the wordmark at the body anchor |
| `html-css-browser-apis` | The four **Geolocation and Permissions** and **History and Navigation** sheets | 2026.12.25 | Orchid on olive, every display run above the artwork's |
| `html-css-web-components` | The three **Web Components** sheets | 2026.12.30 | Cobalt on bronze, the head at three consecutive sixteenths |
| `html-css-workers` | The three **Workers and Channels** sheets | 2027.01.01 | Sage on garnet, the head opening as it descends |

**The heading counts nothing on purpose.** It read *The three* until 2026.11.24,
when a fourth set made it wrong - and the heading is what
`tools/test-set-compositions.mjs` finds this table by, so a count in it is a
figure that goes stale in the one place a stale figure also breaks the check.
The table says how many there are.

The first two share one composition, and that is history rather than a reading
of the rule: both sets were drawn before there was any way for a document to
name a composition at all, so what the repository can say about them is what
they were actually drawn in. Re-drawing seventeen published sheets in a design
chosen for a different batch would not be a correction - it would be a different
set.

### An entry is a design language record, not a theme and a layout

A composition carries a design language record, and its theme and its layout are
**derived** from that one record by `themeFrom` and `layoutFor` - the same two
functions `SHEET_THEME` and `SHEET_LAYOUT` are derived by. So a composition
cannot be internally inconsistent: a band moved in the record moves the row, the
slots on it and the runs placed against it together, because there is one
statement of where that band is.

It may move anything the record holds that either half reads - the palette and
the six syntax inks, the type scale, the bands and divisions, the rules that
flank the title, the runs' baselines, the insets, the mark square, the brand
slots and the panel's freedoms. **It may not move the floors.** Each of the three
is derived from a figure measured off the artwork and each bounds what any seed
may do to any sheet, so a set that lowered one would be a set permitted to be
unreadable, which is not a design decision. A composition that wants a roomier
panel states a roomier panel freedom instead.

#### A `followLine` cap is the drawn route's figure, not the sheet's

Four of the five fixed runs are drawn on every sheet. The fifth, the **follow
line**, is drawn only where the brand footer strip is not: `assets/footer.png`
carries the mark square, the tagline and the four social icons as one raster, so
where it places there is nothing left for the drawn run to do, and `compose.mjs`
draws `follow-line` and `mark-square` only under `brandModes.footer === "drawn"`.

The page and the command line both fetch that strip, so **the figure a
composition records for `followLine` is drawn on no sheet a reader of the site
meets.** Read off the page on 2026.12.07 at 1400x1000 and at 390x844, the drawn
display runs of a `javascript-versions` sheet are the wordmark at 140, the title
at 126 and the subtitle and lead-in at 112, and `follow-line` is absent from the
DOM of both sheets; the foot of the sheet is `footer-lockup`, a 3312 x 336
raster in a fixed slot that no cap and no inset reaches.

That is a property of the brand rather than of any one composition. All fifteen
record a `followLine` cap - 154, 154, 140, 154, 126, 140, 126, 154, 126, 154, 154, 140, 161, 147 and 133 -
in the order the sets were drawn, and none of the fifteen draws one while the
strip is placeable. So the cap governs exactly three cases, each of them real:

| When the follow line is drawn | Why |
| --- | --- |
| No brand was handed to `composeSheet` | A bare clone, the Node suite, and any caller that does not fetch the assets |
| The strip would not place | A raster of the wrong size, or one that did not decode |
| The document carries its own `followLine`, or a shape puts the mark on the right | The strip's mark is baked in at its left end, so neither can use it |

**So read a `followLine` cap as the drawn route's figure and never as the
sheet's.** A scale whose other runs were sized *from* it has sized them from a
figure the reader never meets, which is what `javascript-versions` did -
recorded under **The follow line, and the one inset this composition moves**,
where the cost of it is set out. `tools/test-set-compositions.mjs` composes one
sheet per composition both ways and holds the pair: every run the record carries
is drawn where the strip is absent, and `follow-line` is the only one the strip
takes away.

#### The bars flanking the title, and what a pair has to differ by

A composition states two bar heights, and several records describe the pair as a
**direction** - *thick over thin*, *thin over thick*, *the artwork's direction
inverted*. A direction is a claim about what a reader sees, so it is bounded by
what the page can draw, and the page draws a 3600 px sheet in a column.

**The minimum difference is a quarter step, 12 px.** It is derived, not chosen.
The narrowest artwork the page draws is 356 px wide - a 390 px phone, less the
page's two gutters and the frame's one pixel border either side - so at one
device pixel per CSS pixel a single drawn row is 3600 / 356 = **10.11 sheet
px**. Two heights closer together than that cannot differ by a whole row there
at all. The grid's divisions are the step, the half, the quarter and the eighth:
the eighth is 6 px and draws 0.59 of a row, and the quarter is 12 px and draws
1.19 of one. So the quarter step is the finest division of the grid that clears
a row at the narrowest width the page draws, and that is the floor on the claim.

Three readings follow, and every pair the catalog draws is one of them:

| The two heights differ by | What the record may call the pair |
| --- | --- |
| 12 px or more | A direction. The heavier bar reads as the heavier one at every width the page draws |
| Nothing | A matched pair, which is what it is |
| 1 to 11 px | A **near-matched pair**, with the difference stated. Not a direction, whichever way round the two figures are |

The last row is where three composed sets sat until 2026.12.08, each describing
as a direction a pair that differs by 4 px: `javascript-statements` and
`javascript-versions` draw `accentOnPaper` over a half step, 20 over 24, and
`javascript-dom` draws the same two figures the other way round. Measured off
the page on 2026.12.07, the eighth set's pair gives **four** drawn rows against
**five** at the wide layout, one against two at the narrow width and 1x, three
against four at 2x and five against six at 3x. A one row difference is not a
direction at any of them.

What was corrected on that date is the three records and not the three pairs.
**Widening one is available and is a design decision rather than a record
one**, so the arithmetic is left here for whoever takes it: the thin bar cannot
come down, because 20 px is `FLOORS.accentOnPaper` and a quarter step rasters to
a tint - **The accent's drawn thickness** has the readings - so the heavier bar
has to go up, to three quarters of a step at least. On the eighth set's grid
that fits: the lower bar's top is at 606 and the subtitle's ink starts at
654.38, so a 36 px bar leaves 12.38 px of paper where the 48 px of a whole step
would leave none. Swapping the two figures is the one thing that buys nothing -
`javascript-dom` draws 24 over 20 and reads exactly as `javascript-versions`
does at 20 over 24.

The artwork's own pair is a direction and the only one in the catalog: 45 px
over 20, a difference of 25 px, which draws 11 rows against 5 at the wide layout
and 4 against 2 at the narrow one.

**And a pair bracketing a title placed half a step into its band abuts the
masthead.** `javascript-statements`, `javascript-dom` and `javascript-versions`
all place the title that way, so all three put the upper bar's top edge on the
masthead band's own bottom edge with no paper between them - which is
arithmetic rather than a second decision, and the three records say so. What
none of them said until 2026.12.08 is what it does to the reader: a bar flush on
the dark band reads as **that band's lower lip** rather than as the title's upper
bracket, and at the narrow width and 1x the row where the two meet is the accent
laid over the masthead at that row's share - a grey, `#7B707D` on the eighth
set's umber, 41.0 by CIE76 from the ground. So a composition that wants its
title bracketed above as well as below has to leave the band a half step of
paper, and the next composition to place a title half a step in will meet this
again. `tools/test-set-composition-bands-browser.mjs` holds every set's pair to
the 12 px floor and to the record's own wording.

#### The paper over the upper bar, set by set

`javascript-classes` is the composition that answered the paragraph above: it
insets the stack two whole steps and leaves a whole step of paper over the upper
bar. That made the gap worth recording, because it is **a figure per set rather
than a constant**, and until 2026.12.18 it was the one figure in the head
nothing read - the band's bottom edge was held and the bar's top edge was held,
and the distance between them was not, so a later edit to a heading's `y` or to
a stack's inset could move a set into the flush group and leave its record
saying the opposite.

| Set | Paper over the upper bar |
| --- | --- |
| `javascript-arrays`, the recorded head | 4 px |
| `html-css`, which draws the recorded head | 4 px |
| `javascript-general` | a half step |
| `javascript-elements` | a half step |
| `javascript-statements` | flush |
| `javascript-dom` | flush |
| `markdown-writing` | 4 px, on the one upper bar shape C draws |
| `javascript-versions` | flush |
| `javascript-async` | a quarter step |
| `javascript-classes` | a whole step |
| `javascript-master` | a half step |
| `html-css-maps` | a half step |
| `html-css-browser-apis` | a half step |
| `html-css-web-components` | three quarters of a step |
| `html-css-workers` | a step and a quarter |

**How much of a figure a reader is shown is the width's to say**, the way a bar
pair's direction is. A sheet pixel is 0.2494 of a device row at the wide
layout's 898 px column and 0.0989 at the phone's 356, and the paper is counted
between the exact edges - from `Math.ceil` of the band's bottom to `Math.floor`
of the bar's top, because the row the two meet on is part band and part paper
and is white by no threshold. Measured on 2026.12.18:

| Paper | At 898 px | At 356 px |
| --- | --- | --- |
| 4 px | 0 rows | 0 rows |
| a quarter step | 2 rows | 0 rows |
| a half step | 5 rows | 1 row |
| a whole step | 11 rows | 4 rows |

So **the recorded head reads as flush even though it is not**: 4 px survives
neither width as a whole row. A quarter step is the first figure a reader is
shown at the wide layout, and a half step the first at the phone - which is the
figure the paragraph above already asks a composition for, now with the reading
that settles it. The case holds the raster to those two floors and the
arithmetic to the table at every width.

### javascript-general: amber on navy, titled

#### The palette, and the ratio each pairing is drawn at

This is the one half of a composition that is **chosen** rather than derived,
because a colour is: there is no figure to measure a hue off when the set has no
artwork. It is chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the sets drawn
beside it, as **Set compositions** above says a set's colour is. What is not
chosen is whether it may be used. `assertReadable` measures every pairing of
ink and ground this palette and this layout imply against the 4.5:1 text floor
before a sheet composes, and these are the ratios it reports.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#18193E` | `#FFFFFF` | 16.83:1 |
| `white`, the paper | `#FFFFFF` | `#18193E` | 16.83:1 |
| `green`, the accent | `#E9AC4C` | `#FFFFFF` | 2.01:1 |
| `greenOnWhite`, the substitution | `#8A5210` | `#FFFFFF` | 6.37:1 |
| `heading`, display type on paper | `#27283F` | `#FFFFFF` | 14.37:1 |

The accent moves from green to amber, and the rest of the palette follows from
that: it is the furthest a warm accent gets from the recorded green while
staying an accent, and the colour guide's 60-30-10 gives the accent to exactly
that, a complementary hot colour on a cool ground. `#E9AC4C` sits at 37 degrees
and short of full saturation, because the guide holds a highly saturated hot
colour back. The ground is a navy at 238 degrees, within 5.9 of the brand
rasters' `#000133` and within 5.3 of the site's `#020433` by CIEDE2000, so
the masthead logo and the footer's mark square, both baked on that navy, sit on
a ground close to their own; and the display ink on paper takes the ground's
cast.

**The substitution is live here for exactly the reason it is live in the
recorded palette.** The accent reaches 2.01:1 on the paper, under the 4.5:1 text
floor and under the 3:1 boundary floor, so on white it carries fills and nothing
a reader has to read; `#8A5210` is the same amber darkened until it clears the
text floor, and `readableInk` swaps it in for any run of the accent set on
paper. The recorded palette's green is at 2.65:1 and its substitution at 5.33:1,
so this is the same decision taken twice rather than a new one.

The six inks of the code panel, each measured on the `#18193E` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#F2F3FB` | 15.22:1 |
| `comment` | `#8F90A3` | 5.36:1 |
| `identifier` | `#FFD196` | 11.87:1 |
| `keyword` | `#8FD3FF` | 10.36:1 |
| `string` | `#97E3C0` | 11.27:1 |
| `number` | `#C9B3FF` | 9.12:1 |

The set is a tint of the accent and a tint of its complement either side of a
near-white plain: an identifier is the accent's own light tint, a keyword the
azure opposite it, and the string and the number are a mint and a lavender,
from what the colour guide leaves once it puts no ink in a yellow or a pink. The
four spread over 9.12 to 11.87:1, and the closest pair of all six is comment
against number at a CIEDE2000 distance of 19.2. **The plain ink is an off-white
with the ground's cast rather than the recorded pure white**, and that is the
one colour here chosen for a reason that is not hue: a long listing set in
`#FFFFFF` on a dark ground haloes, and this composition's panel carries more
lines than the recorded one does.

#### The type scale, and what leads it

Every cap is the lead-in's 112 at a stated factor, and every stem is that cap
times the share the recorded role already carries, so nothing in the scale is a
figure that was chosen. The weights are the recorded weights: a weight is a
property of the face, and moving one would be a claim about the stack this
composition has not measured.

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `followLine` | 1.25 | 140 | 154 | 0.123 | 17 | 400 |
| `masthead` | 1.5 | 168 | 220 | 0.086 | 14 | 300 |
| `title` | 1.75 | 196 | 141 | 0.128 | 25 | 400 |

**The title leads it, which is the treatment.** The recorded scale is led by the
masthead at 220 - the brand wordmark is the largest thing on an original sheet
and the sheet's own title is third - and that is right for artwork read one sheet
at a time. This set is read three to a row on a profile grid, where what has to
carry at a thumbnail's size is which cheatsheet a tile is, so the title takes
the top of the scale and the masthead comes down to second.

The lead-in is the one of the four the scale keeps: it is the body of a sheet, it
is the smallest, and re-anchoring on anything else would move the one size a
reader reads most of.

#### The grid, and the steps it conserves

The canvas and the 48 px step are the record's and do not move. What moves is
how the 75 steps are divided, and both totals hold:

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 9 | one each to the heading band and the code field |
| Heading band | 14 steps | 15 | the masthead's step |
| Code band | 42 steps | 43 | the masthead's other step |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 3 | to the panel |
| Panel column | 64 steps | 67 | the rail and the right margin |
| Right margin | 6 steps | 5 | to the panel |

So the sheet is a narrower amber rail beside a wider panel, with a step more
code field than the artwork has, and a mark square that narrows with the rail to
five steps so the footer reads as the same sheet as the panel above it.

**The masthead pays for the heading band, and the type scale is why.** A title
at the top of the scale needs a taller band than a title third in it: the stack
below reaches 1135.05 px from a band that starts at 432, which is fifteen steps
and not the thirteen this composition was first drawn at. The only other band
with paper to spare is the masthead, which holds a 242 px lockup in the
artwork's 528. Two of its steps go - one to the heading band and one to the code
field - and its lockup comes up half a step, to `2.5`, so the paper above and
below it keeps very nearly the proportion it had: 120 px and 70 against 144 and
94.

Where the steps came from was measured rather than chosen. The code field cannot
go below 43: at 42 five of the nine sheets set their lines at 68.8 to 71.6 px,
under the 72 px floor the panel's freedom narrows to below, and at 41 all nine
do.

#### The display stack, and the descender each gap clears

The three display runs of the heading band are a stack: the title is placed a
step and a half into the band, and each run below it follows the one above by
the descent that run's cap implies plus a share of that cap of clear paper.

| Gap | Cap above | Descent it clears | Paper | Gap |
| --- | --- | --- | --- | --- |
| Title to subtitle | 196 | 59.70 | 52.90 | 112.60 |
| Subtitle to lead-in | 112 | 34.11 | 30.23 | 64.34 |

The descent is the committed face's own - its 219 unit descender over its 719
unit cap height, so 0.3046 of any cap - and the paper is 0.2699 of the cap,
which is the narrower of the two clearances the recorded stack leaves below a
display run. The recorded composition's `title` to `subtitle` gap is 81 px under
a 141 cap, of which 42.95 px is descender and so 0.2699 of the cap is paper; its
`subtitle` to `leadIn` gap is 98 px under a 112 cap, so 0.5704 of that cap is.
Those are two independent measurements off hand composed artwork rather than one
ratio, and the narrower of them governs the whole stack here: it is the one the
artwork proves is enough.

Both are kept from 2026.12.21, and the wider one has a use. It is what a
composition takes the gap under its *own* subtitle at where that subtitle has to
be told from the standing lead-in, which the fourth and the eleventh both do -
0.5704 of the subtitle's cap of clear paper against 0.2699, which is what makes
the sheet's own two runs read as one group and the catalog's line as another.
This composition's subtitle is the lead-in's own cap and takes the narrow figure,
as every gap in every other composition here does.

**A flat step was the fault this replaced.** Until 2026.11.22 each run sat a
`STEP` of 48 px under the baseline above it, which is a constant where the thing
it has to clear is a share of the cap above it. At a 196 px title cap a
descender reaches 59.70 px, so whether a sheet's title collided with its own
subtitle was decided by whether that title happened to carry a `g`, `y`, `p` or
`j`. Measured off the raster at the sheet's own 3600 px, with each run drawn
alone and scanned column by column, **Errors and Debugging** ran 8 px of
descender into the ascenders below it over 14 columns and **Comparing Values**
touched over 4, while the seven that cleared did so by 18 to 46 px against the
recorded composition's 75 to 96. Neither `getBBox` nor `getExtentOfChar` can see
it: both report the face's full ascent and descent, so both say the title and
the subtitle overlap by the same 40.4 px on all nine sheets whatever words are
set, and that constancy is the tell.

#### The footer slot, which the strip's aspect sets

The footer strip is a 799 x 81 raster and `placeBrand` draws every brand raster
`xMidYMid meet`, so a slot wider in aspect than the strip letterboxes it and
centres what is left. The slot's width is therefore the strip's own aspect at
the band's height, rounded **down** to the step: 3312 px.

| Composition | Footer slot | Slot aspect | Strip aspect | Mark's left edge |
| --- | --- | --- | --- | --- |
| recorded | 3312 x 336 | 9.8571 | 9.8642 | 0.00 |
| third, as first drawn | 3360 x 336 | 10.0000 | 9.8642 | 22.81 |
| third | 3312 x 336 | 9.8571 | 9.8642 | 0.00 |

The recorded slot is the canvas less a six step right margin, which comes to the
same 3312 and is why the artwork's footer sits flush. Deriving the width that
way here, from a right margin this composition narrowed to five steps, widened
the slot to 3360 and stood the mark 22.81 px off the left trim - a notch of bare
paper down the footer band, under a divider that runs 0 to 3600 and beside a
rail that starts at 0. Sampled off the raster at (8, 3400) it read `#FFFFFF` on a
sheet of this set against `#000133` on a recorded one.

The right margin is a column of the grid; the slot is a frame for a raster of a
fixed aspect, and nothing said so until the two disagreed. The rounding is down
rather than nearest for the same reason: the mark sits on the trim only while
the slot is no wider in aspect than the strip. `footerLinkAreas` reads the same
letterbox off the same slot, so the four links follow the strip wherever it
lands.

**The bars flanking the title are a matched pair rather than the recorded
thick-over-thin**, both half a step deep, and both are short - five steps against
the recorded nine. That length is not a free choice: the title's measure is the
canvas less a bar and a gutter either side, derived the way the recorded measure
is, so a longer bar is a narrower measure and a narrower measure is a title
stepped down to fit it. At ten steps every title of the set but two was stepped
down from the 196 cap the scale had just put at the top, one of them to 145. At
five the measure is 2928 and nothing is stepped down anywhere in the set.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 96 to 120 | 2 to 2.5 |
| The leftmost code line's inset | 85 to 414 px | 96 to 144 | 2 to 3 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**This is where the set's consistency is bought.** The recorded ranges are what
eleven hand composed sheets happened to span, and reproducing that span is right
for reproducing the artwork and wrong for a batch meant to read as one set.
Every bound here is a multiple of the step and every one of them is **inside**
the recorded range rather than outside it, so this is a narrowing of what the
artwork left free and not a new freedom.

Measured across the nine sheets of the set on 2026.11.22, after the heading band
took its fifteenth step and the code field its forty-third: line spacing 72.2 to
74.4 px, panel fill 0.863 to 0.899, and not one display run stepped down. On
2026.11.21, at thirteen and forty-four steps, the same nine measured 73.1 to
76.0 px and 0.858 to 0.899.

### javascript-elements: cyan on slate, receding masthead

#### The palette, and the ratio each pairing is drawn at

Chosen rather than derived, as the third composition's is and for the same
reason: there is no figure to measure a hue off when a set has no artwork. It is
chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the sets drawn
beside it, as **Set compositions** above says a set's colour is. What is not
chosen is whether it may be used. `assertReadable` measures every pairing
of ink and ground this palette and this layout imply against the 4.5:1 text
floor before a sheet composes, and these are the ratios it reports.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#0B2026` | `#FFFFFF` | 16.82:1 |
| `white`, the paper | `#FFFFFF` | `#0B2026` | 16.82:1 |
| `green`, the accent | `#2FD4C8` | `#FFFFFF` | 1.85:1 |
| `greenOnWhite`, the substitution | `#0A6B64` | `#FFFFFF` | 6.36:1 |
| `heading`, display type on paper | `#20333A` | `#FFFFFF` | 13.16:1 |

**The accent is a cyan, and the three sets are then three temperatures rather
than three hues.** The recorded accent is the warm-neutral middle of the wheel
and the third's amber is its warm end, so the cool end is what is left and it is
the furthest this set's tiles get from either on a profile grid. The ground is a
slate of the same temperature, so the cyan sits on a ground of its own, and the
display ink on paper takes that slate's cast. Read against the colour guide, the
ground, the accent, the substitution and the display ink all hold: a cool slate
ground, a cool accent short of full saturation and under both floors on paper.

**The substitution is live here for the reason it is live in both palettes
before it.** The accent reaches 1.85:1 on the paper, under the 4.5:1 text floor
and under the 3:1 boundary floor, so on white it carries fills and nothing a
reader has to read; `#0A6B64` is the same cyan darkened until it clears the text
floor, and `readableInk` swaps it in for any run of the accent set on paper. The
recorded palette's green is at 2.65:1 and the third's amber at 2.01:1, so this is
the same decision taken a third time rather than a new one.

The six inks of the code panel, each measured on the `#0B2026` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#EAF4F6` | 15.03:1 |
| `comment` | `#8FA3A9` | 6.39:1 |
| `identifier` | `#8AE8DE` | 11.75:1 |
| `keyword` | `#FFC48A` | 10.82:1 |
| `string` | `#BDB8FF` | 9.18:1 |
| `number` | `#C9E88A` | 12.33:1 |

The set is built outward from the accent rather than across it: an identifier is
the accent's own light tint, a keyword is the warm complement of it, the string
and the number are a periwinkle and a lime, and a comment is the ground's own hue
lightened until it clears the text floor. The string is the one ink the colour
guide moved, from a pink to the periwinkle, since the guide puts no text in a
pink; the four coloured inks spread over 9.18 to 12.33:1, and the closest pairs
of all six are comment against string and plain against identifier, both at a
CIEDE2000 distance of 19.5. **The plain ink is a cool off-white**, for the reason
no composed set's is pure white - a long listing set in `#FFFFFF` on a dark
ground haloes, and the panels of this set are long listings at 24 rows each.

#### The type scale, and what recedes in it

Every cap is the lead-in's 112 at a stated factor, and every stem is that cap
times the share the recorded role already carries, so nothing in the scale is a
figure that was chosen. The weights are the recorded weights.

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `title` | 1.25 | 140 | 141 | 0.128 | 18 | 400 |
| `followLine` | 1.375 | 154 | 154 | 0.123 | 19 | 400 |
| `masthead` | 1.5 | 168 | 220 | 0.086 | 14 | 300 |

**The masthead recedes, which is the treatment.** The order is the recorded one
- masthead, follow line, title, lead-in - and what changes is how far apart the
four sit. The recorded scale spans 112 to 220 and the third 112 to 196, where
this one spans 112 to 168: the brand wordmark comes down from 1.96 of the anchor
to 1.5 and stops being the largest thing on the sheet by a margin, and the three
runs under it land on the artwork's own lead-in and follow line and a point off
its title.

So this is the third treatment of three rather than a second. The recorded
composition leads with the brand, the third leads with the title, and this one
leads with nothing much - which is what a reference sheet wants. **JS Elements**
and **JS Math** are gone to for a call signature rather than read at a glance,
so the head says which sheet this is and then gets out of the way.

**And a fifth factor, `subtitle` at 1.0625, which is not in the table above.**
The table is the theme's scale and the theme's scale is the four roles **The
faces** measured off the artwork; the subtitle is set at the fourth of them there
and has no role of its own, so the factor this composition gives it is written on
its own run instead. 1.0625 of the anchor is 119, against the lead-in's 112, and
**The display stack** below holds what the step costs the band and why it is a
sixteenth rather than an eighth. The stem and the weight stay the lead-in's: the
artwork sets both runs at one weight, so what is told apart here is the size.

#### The grid, and the steps it conserves

The canvas and the 48 px step are the record's and do not move. What moves is
how the 75 steps are divided, and both totals hold:

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 10 | one to the heading band |
| Heading band | 14 steps | 14 | the masthead's step |
| Code band | 42 steps | 43 | the heading band's step |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 7 | two from the panel |
| Panel column | 64 steps | 62 | two to the rail |
| Right margin | 6 steps | 6 | unmoved |

So the sheet is a wider cyan rail beside a narrower panel, with a step more code
field than the artwork has and a step less masthead above it. **The rail is the
one region that gains anything here**, where every other difference in this
composition gives something to the code field or takes something off the display
stack: a reference sheet is read down its left edge, and a rail at seven steps is
the widest thing on the sheet that is not type.

**One step crosses the grid and from 2026.12.21 it is the masthead's.** Until
that date the heading band was thirteen steps and lent the code field the step it
has - a title at the top of a scale needs a taller heading band than the
artwork's fourteen, a title below the follow line needs less, so the band gave
one away where the third composition had to take two. What took it back is the
gap under the subtitle, which **The display stack** below holds the reading for,
and the band is fourteen steps again. The step comes out of the masthead rather
than out of the code field, because the field is what this set was given a step
for and the masthead is the band whose run came down furthest - the same test the
eleventh composition's record applies. The wordmark is at 168 against the
artwork's 220, so the masthead was holding 52 px of cap it no longer draws: at
ten steps the brand lockup still clears the band's foot by 105 px and the
wordmark's own descender by 75.83, where eleven left 153 and 123.83. Nothing a
reader is shown moves, and the listing keeps all 43 steps.

The two alternatives both cost something drawn, which is why they were measured
rather than weighed. Taking the step from the code field shortens the panel's
usable height, so every one of the seven sheets is set at a narrower spacing and
four of them fall to 84 to 85% of the panel filled, under the 85% floor the eleven
were measured at. Raising the title's inset to half a step frees 24 px of the
35.76 the gap needs and leaves 10.34 px at the band's foot, under the quarter
step a bar pair is held to.

#### The display stack, and the descender each gap clears

The three display runs of the heading band are a stack, built the way the third
composition's is: each run below the one above follows it by the descent that
run's cap implies plus a share of that cap of clear paper. **Two shares rather
than one, from 2026.12.21** - the gap under the title leaves the narrower
**0.2699** every other gap in the catalog leaves, and the gap under the subtitle
leaves the **0.5704** the recorded stack leaves under its own subtitle. Both are
the artwork's, measured off two different gaps of it.

| Gap | Cap above | Descent it clears | Paper | Share | Gap |
| --- | --- | --- | --- | --- | --- |
| Title to subtitle | 140 | 42.64 | 37.78 | 0.2699 | 80.43 |
| Subtitle to lead-in | 119 | 36.25 | 67.88 | 0.5704 | 104.13 |

**So the sheet's own two runs sit nearer each other than the standing lead-in
sits to them, at 1.80 to 1 of clear paper**, and that ratio is the whole of what
this stack was changed for. A title and the subtitle under it are one group - the
sheet saying what it is - and the lead-in belongs to the catalog. At 0.2699 under
both gaps the three read as one block, which is what a reader met here until this
date.

**The title is placed one step into the band rather than a step and a half**, and
the band is the artwork's own fourteen steps. The stack's lowest descender
reaches 1117.66 px against a band foot at 1152, so it clears by 34.34 px - the
recorded composition clears by 32.89, the third by 16.95 and the eleventh, which
pays for the same gap the same way, by 36.29.

**The subtitle's cap is 119 from 2026.12.20, where it was 112 until then.** The
reason is the finding above: the sheet's own subtitle and the standing lead-in
were drawn at one cap, one weight and one ink, 30.23 px of paper apart, and
nothing told a reader which line belonged to this sheet. The step is a sixteenth
of the anchor rather than the eighth the rest of this scale moves by, and the
thirteen step band was the whole of why. A pixel on the subtitle costs 1.5745 -
once on the cap and once on the gap below it, which is a share of the run's own
cap - so the eighth cost 22.04 and would have left 11.08 px at the foot, under the
quarter step a bar pair is held to.

**What the cap step did not do, and what 2026.12.21 did instead.** A sixteenth is
6.25%, and a type scale a reader resolves a step of at a glance runs 1.250 or
1.333. Read off the raster at 1:1 the step is drawn on all seven sheets of this
set - 165.508 px of subtitle against 155.772 of lead-in - and read at the sheet's
size in the page's 900 px box, where 6.25% of a 112 px cap is 1.75 px, the two
still read as one two-line sentence; three to a row on the profile grid, where it
is 0.25 px, before and after are indistinguishable. The carrier this record
already named is the paper, and that is what the gap above now takes: 67.88 px of
it under the subtitle against 32.12 before, which is 35.76 px the band did not
have at thirteen steps and has at fourteen. **The cap is kept alongside it.** It
is not wrong - a sheet's own line a touch larger than the catalog's is the right
order - and taking it out would hand the band back a step it now wants.

`tools/test-set-composition-browser.mjs` rasterises each run alone and scans the
band column by column, so what is held is the glyphs rather than the face's
ascent and descent. No two runs of this set share an inked column. The same file
reads the drawn baselines back and holds the **share** each gap leaves - 0.2699
under the title and 0.5704 under the subtitle - rather than the pixels those come
to, because the pixels passed on 2026.12.20 with the pair still reading as one
sentence.

#### The footer band, which does not move at all

The footer is the one band this composition leaves as the artwork has it, and
that follows from the type scale rather than being a separate decision. The
follow line is set at the artwork's own 154 px cap, where the third sets it at
140, so it is the one run on the sheet with no room to give.

| Figure | Recorded | Third | Here |
| --- | --- | --- | --- |
| Footer slot | 3312 x 336 | 3312 x 336 | 3312 x 336 |
| Mark square | 6 steps | 5 steps | 6 steps |
| Follow line cap | 154 | 140 | 154 |
| Follow line measure | 2736 | 2784 | 2832 |
| Follow line stepped down | to 150 | no | no |

The slot's width is the strip's own aspect at the band's height, rounded down to
the step, which is how the third composition's is derived and which comes out at
the recorded 3312 here because this composition keeps the artwork's six step
right margin. The derivation is kept rather than the figure: what puts the mark
flush on the trim is the slot being no wider in aspect than the strip, and that
is a property of the strip rather than of any one composition's margins.

**What does move is one inset, and the artwork is why.** Six steps between the
mark square and the follow line leaves 2736 px of measure; `Follow along at
practicing.xyz` measures 2797.27 px at a 154 px cap, so every sheet of the first
two sets carries a note saying it was stepped down to 150 to get in. This composition keeps the cap and buys the room
instead - four steps off the mark rather than six, which is 2832 px and fits. The
alternative was narrowing the mark square, and it is the wrong one: the square is
the footer's own link area, so a sheet whose follow line fitted would be a sheet
whose brand was harder to press.

**The bars flanking the title are a matched pair of hairlines**, both at
`accentOnPaper` - the artwork's own 20 px lower bar - against the recorded
thick-over-thin and the third's half step pair, and both nine steps long, which
is the artwork's length. They were a matched pair at a quarter step until
2026.12.06, which is 1.19 device pixels at the narrowest width the page draws a
sheet and rastered to `#5BDDD4` at 1.65:1 against the azure's 1.85; **The
accent's drawn thickness** has the readings and the floor. Each keeps the `y`
the record gives it, so the upper bar grew the 8 px toward the title and the
lower one away from it, and the pair is still matched and still the thinnest of
the composed heads. That length is not a
free choice: the title's measure is the canvas less a bar and a gutter either
side, so a longer bar is a narrower measure, and at nine steps and a two step
gutter the measure comes out at the recorded 2544. A title below the follow line
fits that measure with nothing stepped down - which is what the third composition
had to shorten its bars to five steps to buy. They are placed half a step above
the title's ink and half a step below its baseline rather than at figures of
their own in the band, so they move with the title the way the stack does.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 120 to 144 | 2.5 to 3 |
| The leftmost code line's inset | 85 to 414 px | 96 to 120 | 2 to 2.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

Every bound is a multiple of the step and every one of them is **inside** the
recorded range, so this is a narrowing of what the artwork left free rather than
a new freedom. Against the third composition's bounds the top padding is half a
step more generous at both ends and the left inset reaches half a step less far,
which is what keeps a longer line inside a panel five steps narrower.

The line spacing is the third's, and that is not a choice either: the recorded
range is 56 to 116 px, so the only bounds that are whole half steps inside it are
1.5 and 2. Every set that narrows this figure to the half step narrows it to the
same pair.

**The top padding is what sets how long an example here may be.** At three steps
of padding the panel has 1776 px for the block, so 24 rows sit at 74.6 px of
spacing and 25 fall under the 72 px floor; nineteen is the other end of the
window, where the 85% fill floor stops being reachable at all. The set is written
at the top of that window - every one of the seven is 24 rows - and measured on
2026.11.24 the seven compose at 74.34 to 76.01 px of spacing and 0.851 to 0.870
of fill, with every title at the 140 px cap the scale names and no display run
stepped down anywhere in the set. **The heading band took its step of 2026.12.21
off the masthead rather than off this field**, per **The grid** above, so not one
of those figures moved with it.

### javascript-statements: coral on graphite, the title second

#### The palette, and the ratio each pairing is drawn at

Chosen rather than derived, as the two compositions before it are and for the
same reason: there is no figure to measure a hue off when a set has no artwork.
It is chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the sets already
drawn, as **Set compositions** above says a set's colour is. What is not chosen
is whether it may be used. `assertReadable` measures every pairing of ink and
ground this palette and this layout imply against the 4.5:1 text floor before a
sheet composes, and these are the ratios it reports.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#1B1F29` | `#FFFFFF` | 16.48:1 |
| `white`, the paper | `#FFFFFF` | `#1B1F29` | 16.48:1 |
| `green`, the accent | `#F28A6E` | `#FFFFFF` | 2.43:1 |
| `greenOnWhite`, the substitution | `#A3361F` | `#FFFFFF` | 6.76:1 |
| `heading`, display type on paper | `#282C36` | `#FFFFFF` | 13.96:1 |

**The accent is a coral, the hot turn after the fourth's cyan.** The colour
guide's 60-30-10 gives the accent to a complementary hot colour, and it keeps
the purple-to-pink arc off every ground and bright purples and pinks out of an
accent, so the composed sets take the hot and the cool side in turn in the
order they were drawn. `#F28A6E` sits at 13 degrees of hue, the red side of the
third's amber, and short of full saturation, because the guide holds a highly
saturated hot colour back. The ground is a graphite carrying a blue cast at 223
degrees, within 14.3 of the site's `#020433` by CIEDE2000, and the display ink
on paper takes the same cast.

**The substitution is live here as it is in all three palettes before it.** The
accent reaches 2.43:1 on the paper, under the 4.5:1 text floor and under the 3:1
boundary floor, so on white it carries fills and nothing a reader has to read;
`#A3361F` is the same coral darkened until it clears the text floor, and
`readableInk` swaps it in for any run of the accent set on paper. The recorded
palette's green is at 2.65:1, the third's amber at 2.01:1 and the fourth's cyan
at 1.85:1, so this is the same decision taken a fourth time rather than a new
one.

The six inks of the code panel, each measured on the `#1B1F29` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#F1F3F8` | 14.84:1 |
| `comment` | `#8E95A4` | 5.48:1 |
| `identifier` | `#FFB4A0` | 9.64:1 |
| `keyword` | `#86DDE3` | 10.56:1 |
| `string` | `#C4EA9C` | 12.24:1 |
| `number` | `#D9C2FF` | 10.29:1 |

The set is built **across** the accent rather than outward from it: an
identifier is the accent's own light tint, a salmon; a keyword is the aqua
opposite that coral; and the string and the number are a lime and a lavender,
from what the colour guide leaves once it puts no ink in a yellow or a pink. The
four spread over 9.64 to 12.24:1, so lightness tells them apart as well as hue,
and the closest pair of all six is plain against number at a CIEDE2000 distance
of 20.0. The plain ink and the comment are then one hue at two distances - the
ground's own cast lightened to near-paper, and lightened to the middle - which
is what keeps a panel of this set reading as one surface rather than as six
colours. Plain is not `#FFFFFF`, for the reason no composed set's is: a long
listing set in pure white on a dark ground haloes.

#### The type scale, and what opens it up

Every cap is the lead-in's 112 at a stated factor, and every stem is that cap
times the share the recorded role already carries, so nothing in the scale is a
figure that was chosen. The weights are the recorded weights.

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `followLine` | 1.125 | 126 | 154 | 0.123 | 15 | 400 |
| `title` | 1.375 | 154 | 141 | 0.128 | 20 | 400 |
| `masthead` | 2 | 224 | 220 | 0.086 | 19 | 300 |

**The masthead leads and the title is second, which is the treatment.** The
recorded order is masthead, follow line, title, lead-in. The third composition
promotes the title to the top of it and the fourth brings the masthead down to
lead a scale pulled close together; this one keeps the brand where the artwork
has it and promotes the title past the follow line, which is the one reordering
of the recorded four that neither set before it makes.

It is also the widest of the four. The recorded scale spans 112 to 220, the
third 112 to 196 and the fourth 112 to 168, where this one spans 112 to 224: the
masthead goes to twice the anchor and the follow line comes down to 1.125 of it,
so the two ends of the scale move apart where the fourth's move together.

The set it was drawn for is why. **JS Statements** and **JS Objects** are the
two subjects the overview deliberately left out, so they are where a reader who
has met the overview goes next - and what has to carry on a profile tile is
first that these are the same repository's sheets, which is the brand, and then
which subject this one is, which is the title. The follow line is the run a
reader reaches last, and it is the only one of the four that gives anything up.

#### The grid, and the steps it conserves

The canvas and the 48 px step are the record's and do not move. What moves is
how the 75 steps are divided, and both totals hold:

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 12 | the heading band's step |
| Heading band | 14 steps | 13 | one to the masthead |
| Code band | 42 steps | 42 | unmoved |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 4 | one to the panel |
| Panel column | 64 steps | 65 | the rail's step |
| Right margin | 6 steps | 6 | unmoved |

So the sheet is a narrower coral rail beside a wider panel, under a masthead a
step taller than the artwork's. One step moves vertically and one horizontally,
which makes this the smallest delta of the three composed grids - the third
moves two and three, the fourth one and two.

**The code field is the one region this composition leaves alone**, where both
composed sets before it took a step for it. That is the difference the table
understates. Control flow and the object model document in short complete
fragments rather than in long transcripts, so the nine sheets of this set are 22
rows each where the third set's run 25 to 26 and the fourth's 24: the field the
artwork drew is the field they want, and the step goes to the run that needed it
instead.

**That run is the masthead, and the type scale is why it needed one.** A
wordmark at twice the anchor is 224 px of cap in a band the artwork sized for
220, and the third composition's own history says what happens when a band is
left alone under a scale that outgrew it: a run that does not fit its band is a
run stepped down, and a masthead stepped down on some sheets of a set and not
others is not a set. The heading band can afford to give the step for the same
reason the fourth's can - a title below the top of the scale needs less room
than a title at it.

#### The display stack, and the descender each gap clears

The three display runs of the heading band are a stack, built the way both
composed sets before it build theirs: each run below the one above follows it by
the descent that run's cap implies plus a share of that cap of clear paper,
0.2699 of it, which is the narrower of the two clearances the recorded stack
leaves below a display run.

| Gap | Cap above | Descent it clears | Paper | Gap |
| --- | --- | --- | --- | --- |
| Title to subtitle | 154 | 46.91 | 41.56 | 88.47 |
| Subtitle to lead-in | 112 | 34.11 | 30.23 | 64.34 |

**The title is placed half a step into the band**, which is the shallowest of
the three - the third sets its at a step and a half and the fourth at a step -
and the band is thirteen steps. The stack's lowest descender then reaches
1164.92 px against a band foot at 1200, so it clears by 35.08 px: the roomiest
of the four, where the recorded composition clears by 32.89, the fourth by 34.34
and the third by 16.95.

The two hairlines flanking the title are a **near-matched pair**,
`accentOnPaper` over a half step: 20 px over 24, a difference of 4 px. The
recorded bars are 45 px over 20, the third's a matched pair at half a step and
the fourth's a matched pair at `accentOnPaper`. It was recorded as *the recorded
pair inverted and the plainest difference between this head and the artwork's at
a glance* until 2026.12.08, and 4 px is under the 12 px a pair has to differ by
before a record may call it a direction - see **The bars flanking the title, and
what a pair has to differ by**, which also records what the upper bar's abutting
the masthead does to the bracket here. The thin one was a quarter step until 2026.12.06, where it
rastered to `#F9C7BA` at 1.51:1 against the coral's 2.43; it keeps its `y`, so
the band's top edge still carries it and the 8 px it gained went toward the
title. **The accent's drawn thickness** has the readings and the floor. Both bracket the title half a step above its ink and half a step below its
baseline, so they move with it the way the stack does, and the upper one lands
on the band's own top edge - which is the arithmetic of a title placed half a
step in rather than a second decision.

They are four steps long, and that is the title's measure talking. The measure
is the canvas less a bar and a gutter either side, so a bar's length is how much
room a title has: at four steps and a two step gutter it comes out at 3024 px,
which is 19.6 times the 154 px cap where the artwork's 2544 is 18.0 times its
141. A title promoted above the follow line needs the wider measure, and the
bars are what pay for it.

`tools/test-set-composition-browser.mjs` rasterises each run alone and scans the
band column by column, so what is held is the glyphs rather than the face's
ascent and descent. No two runs of this set share an inked column.

#### The masthead lockup, which this composition centres

| Figure | Recorded | Third | Here |
| --- | --- | --- | --- |
| Masthead band | 528 | 432 | 576 |
| Lockup top | 133 | 120 | 168 |
| Lockup height | 242 | 242 | 242 |
| Paper below it | 153 | 70 | 166 |

The lockup is placed from its own top rather than from a baseline carried out of
the record, as the third composition's is, and here that is unavoidable rather
than tidy: this masthead is **taller** than the artwork's rather than shorter,
so a wordmark baseline held at the recorded 353 would start 224 px of cap at
129 and climb towards the trim as any later set raised the factor further.

Three and a half steps is what centres it. The paper above and below comes out
at 168 and 166, as near centred as a half step allows, where the artwork sits
its lockup high in a shorter band and the third composition keeps that
proportion in a shorter one still. Centring it is what the extra step buys: a
masthead leading the widest of the four scales is the first thing read on the
sheet, and a lockup sitting high in its band reads as a header above the sheet
rather than as the top of it.

#### The footer, and the two figures it did not have to move

The footer band is the artwork's, and so is the inset beside the mark. This is
the one composition of the four that needs neither moved, and the type scale is
what hands it that:

| Figure | Recorded | Third | Fourth | Here |
| --- | --- | --- | --- | --- |
| Footer slot | 3312 x 336 | 3312 x 336 | 3312 x 336 | 3312 x 336 |
| Mark square | 6 steps | 5 steps | 6 steps | 6 steps |
| Mark to follow line | 6 steps | 6 steps | 4 steps | 6 steps |
| Follow line cap | 154 | 140 | 154 | 126 |
| Follow line measure | 2736 | 2784 | 2832 | 2736 |
| Follow line drawn at | 2797.27 | 2542.98 | 2797.27 | 2288.68 |
| Follow line stepped down | to 150 | no | no | no |

`Follow along at practicing.xyz` measures 2288.68 px at a 126 px cap, in the
2736 px the recorded footer leaves it, so it fits with 447 px to spare - where
the same line at the artwork's own 154 px cap measures 2797.27 and does not fit
2736 at all. Every sheet of the first two sets carries a note saying it was
stepped down to 150 to get in; the fourth composition kept the cap and bought
the room, taking four steps off the mark rather than six; this one is handed the
room by a follow line that is the smallest thing on the sheet after the lead-in.

The slot's width is the strip's own aspect at the band's height, rounded down to
the step, which is how both composed sets before it derive theirs and which
comes out at the recorded 3312 here because this composition keeps the artwork's
six step right margin. The derivation is kept rather than the figure: what puts
the mark flush on the trim is the slot being no wider in aspect than the strip,
and that is a property of the strip rather than of any one composition's
margins.

**No inset moves at all**, which no composition before this one could say. The
third brought the spine's top token up with its rail and the fourth moved the
mark-to-follow-line gap; this one leaves every figure in `INSETS` as the artwork
has it, and the lead-in still clears the rail by the recorded 144 px because the
rail came in by a step rather than out.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 72 to 96 | 1.5 to 2 |
| The leftmost code line's inset | 85 to 414 px | 120 to 144 | 2.5 to 3 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

Every bound is a multiple of the step and every one of them is **inside** the
recorded range, so this is a narrowing of what the artwork left free rather than
a new freedom. The top padding is the tightest of the three composed sets at
both ends, which is what a code field left at the artwork's 42 steps has to do
to hold a block of the same length; the left inset starts deeper than either of
the two before it, which both begin at two steps, and that is the rail coming in
a step while the listing keeps the gap it had.

The line spacing is the other two's, and that is not a choice either: the
recorded range is 56 to 116 px, so the only bounds that are whole half steps
inside it are 1.5 and 2. Every set that narrows this figure to the half step
narrows it to the same pair.

**The top padding is what sets how long an example here may be.** At the step
and a half end of it the 2016 px code field has 1872 px for the block, so 26
rows sit at 72.19 px of spacing and 27 fall under the 72 px floor; nineteen is
the other end of the window, where two steps of padding leave 1824 px and the
85% fill floor stops being reachable below that count. So the window is 19 to 26
rows, measured by composing a document at each length and reading
`variation.notes` rather than carried over from the set before - the fourth's
window is 19 to 24 and the third's 20 to 26, because each set's top padding
moves both of its bounds.

The set is written in the middle of its window rather than at the top of it:
every one of the nine is 22 rows, and measured on 2026.11.27 the nine compose at
79.31 to 85.52 px of spacing - a span of 6.21 px against the half step the
set-wide check allows - and 0.850 to 0.917 of fill, with every title at the 154
px cap the scale names and no display run stepped down anywhere in the set.

### javascript-dom: azure on midnight, the wordmark last

#### The palette, and the ratio each pairing is drawn at

Chosen rather than derived, as the three compositions before it are and for the
same reason: there is no figure to measure a hue off when a set has no artwork.
It is chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the sets already
drawn, as **Set compositions** above says a set's colour is. What is not chosen
is whether it may be used. `assertReadable` measures every pairing of ink and
ground this palette and this layout imply against the 4.5:1 text floor before a
sheet composes, and these are the ratios it reports.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#0A1A33` | `#FFFFFF` | 17.38:1 |
| `white`, the paper | `#FFFFFF` | `#0A1A33` | 17.38:1 |
| `green`, the accent | `#66B3EB` | `#FFFFFF` | 2.28:1 |
| `greenOnWhite`, the substitution | `#1F5F9A` | `#FFFFFF` | 6.64:1 |
| `heading`, display type on paper | `#1F2A3E` | `#FFFFFF` | 14.39:1 |

**The accent is an azure, the cool turn after the fifth's coral.** The colour
guide keeps purple, magenta, pink and every hot colour off a ground, and bright
pinks out of an accent, so this set is a blue on a blue: the ground a midnight
at 217 degrees and the accent `#66B3EB` at 205, short of full saturation. That
is the published site's own dark theme moved a step - a blue page with a light
accent on it - and the ground sits within 7.5 of the site's `#020433` and
within 7.9 of the brand rasters' `#000133` by CIEDE2000, so the masthead logo
and the footer's mark square, both baked on that navy, sit on a ground close to
their own. The display ink on paper takes the ground's cast.

**The substitution is live here as it is in all four palettes before it.** The
accent reaches 2.28:1 on the paper, under the 4.5:1 text floor and under the 3:1
boundary floor, so on white it carries fills and nothing a reader has to read;
`#1F5F9A` is the same azure darkened until it clears the text floor, and
`readableInk` swaps it in for any run of the accent set on paper. The recorded
palette's green is at 2.65:1, the third's amber at 2.01:1, the fourth's cyan at
1.85:1 and the fifth's coral at 2.43:1, so this is the same decision taken a
fifth time rather than a new one.

The six inks of the code panel, each measured on the `#0A1A33` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#EEF4FB` | 15.70:1 |
| `comment` | `#8A929F` | 5.54:1 |
| `identifier` | `#8ACBFF` | 9.99:1 |
| `keyword` | `#FFCF8F` | 12.06:1 |
| `string` | `#A2EAC2` | 12.48:1 |
| `number` | `#FF9F8E` | 8.77:1 |

**The four coloured roles spread over lightness as well as hue.** This
composition's first palette set them as a square on the wheel at one lightness,
within a tenth of a ratio of one another, so hue alone told them apart, and read
as the page draws them the two greens among them were each other's nearest
neighbour. These four are built across the accent, as the fifth's are: an
identifier is the accent's own light tint, a keyword is the apricot opposite
that azure, and the string and the number are a mint and a salmon, from what the
colour guide leaves once it puts no ink in a yellow or a pink. They spread over
8.77 to 12.48:1, so a number reads darker than a string as well as warmer, and
the closest pair of all six is plain against identifier at a CIEDE2000 distance
of 19.2.

The panel still reads as one surface rather than as a listing with emphasis in
it, which is what a sheet a reader opens a demo from wants: `plain` and
`comment` are the ground's own hue, one lightened to near-paper and one to the
middle, and `plain` is not `#FFFFFF`, for the reason no composed set's is: a
long listing set in pure white on a dark ground haloes.

#### The type scale, and what the wordmark gives up in it

Every cap is the lead-in's 112 at a stated factor, and every stem is that cap
times the share the recorded role already carries, so nothing in the scale is a
figure that was chosen. The weights are the recorded weights.

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `masthead` | 1.125 | 126 | 220 | 0.086 | 11 | 300 |
| `followLine` | 1.25 | 140 | 154 | 0.123 | 17 | 400 |
| `title` | 1.625 | 182 | 141 | 0.128 | 23 | 400 |

**The title leads, the follow line is second and the wordmark is last, which is
the treatment.** The recorded order is masthead, follow line, title, lead-in.
The third composition promotes the title to the top and leaves the masthead
second; the fourth brings the masthead down to lead a scale pulled close
together; the fifth keeps the brand at the top with the title promoted behind
it. This is the first of them to put the wordmark *below* both of the other
display runs, so the masthead is the smallest thing on the sheet that is not
body type.

The set it was drawn for is why, and it is the first set here whose sheets are
not the end of the reading. **JS DOM** is six `embed` sheets: each one carries a
live demo the reader opens, so what the head has to do is name the subject and
then say where to go and run it. The title names the subject, the follow line
carries the domain, and that leaves the wordmark as the one display run whose
job another run on the same sheet is already doing.

It is also the second shortest scale of the five at the top, spanning 112 to 182
where the recorded scale spans 112 to 220, the third 112 to 196, the fourth 112
to 168 and the fifth 112 to 224 - only the fourth's is shorter at the top. The
four sit at 112, 126, 140 and 182: three of them are inside a quarter of the
anchor of one another and the title stands away from all three, which is the
arrangement a head with one thing to say wants.

#### The grid, and the steps it conserves

The canvas and the 48 px step are the record's and do not move. What moves is
how the 75 steps are divided, and both totals hold:

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 8 | three to the code field |
| Heading band | 14 steps | 14 | unmoved |
| Code band | 42 steps | 45 | the masthead's three |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 6 | one from the panel |
| Panel column | 64 steps | 63 | one to the rail |
| Right margin | 6 steps | 6 | unmoved |

So the sheet is a wider azure rail beside a narrower panel, under a masthead
three steps shorter than the artwork's. Three steps move vertically and one
horizontally, which makes this the largest vertical delta of the four composed
grids and the smallest horizontal one: the third moves two and three, the fourth
one and two, and the fifth one and one.

**The heading band is the artwork's own fourteen steps, which no composed set
before this one could say when this one was drawn.** The third took fifteen to
hold a title at the top of its scale; the fourth and the fifth each gave one away
to a band that needed it more, and the fourth took its step back on 2026.12.21,
out of the masthead. Here the title is at the top of the scale and the band still
does not need more room, because 182 px of cap is 14 px short of the third's 196
and the stack below it is the same two gaps.

**The code field is the largest any composition has given it**, and the set is
why: every one of the six is 24 rows, where the third set's run 25 to 26, the
fourth's 24 and the fifth's 22. So this is not a set with more to list than the
others. What it has is six listings that are each going to be run - the sheet is
what a reader reads before opening the demo beside it, and a listing bound for a
browser is worth room a summary is not.

**The three steps come out of the masthead, and the type scale is why they
could.** A wordmark at 1.125 of the anchor is 126 px of cap in a band the
artwork sized for 220, so eight steps still hold the 242 px lockup with paper
either side of it. The alternative was taking the steps off the heading band and
the panel, and neither has them to give: the band is holding a title at the top
of the scale, and the panel is where the step the rail took came from.

**The rail is six steps, a step wider than the recorded five**, and the step
comes out of the panel - 63 against the recorded 64 - rather than out of the
right margin, which keeps the artwork's six. The rail is the one coloured column
of a sheet here and it runs the height of the panel, so what its width is read
against is the listing beside it: the rail went out a step, and the panel's left
inset goes out with it, to three steps to three and a half, the deepest of the
four composed sets. The fourth composition is the only one with a wider rail, at
seven; the third and the fifth narrowed it, to three and to four.

**It is not the mark square's width, and this record said it was until
2026.12.01.** The claim was that a rail of the square's own width makes the left
edge of the sheet one column from the top of the code field to the bottom of the
footer. It does not. The square the footer lockup draws measures about 390 px on
a composed sheet - the 799 x 81 strip is scaled into the 3312 x 336 footer slot
every composition sizes - so the left edge steps about 100 px outward where the
rail's foot meets the footer, and no rail of whole steps matches 390 in any case,
eight steps being 384 and the nearest. `MARK_SQUARE.width` in
`api/cheatsheet/language.mjs` reads six steps from a 292 px measurement off the
hand-composed artwork, which is where the claim came from; it is left as it is,
because `layout.mjs` and two compositions build the follow line from it and the
slot draws nothing a reader sees.

#### The display stack, and the descender each gap clears

The three display runs of the heading band are a stack, built the way all three
composed sets before it build theirs: each run below the one above follows it by
the descent that run's cap implies plus a share of that cap of clear paper,
0.2699 of it, which is the narrower of the two clearances the recorded stack
leaves below a display run.

| Gap | Cap above | Descent it clears | Paper | Gap |
| --- | --- | --- | --- | --- |
| Title to subtitle | 182 | 55.44 | 49.12 | 104.55 |
| Subtitle to lead-in | 112 | 34.11 | 30.23 | 64.34 |

**The title is placed half a step into the band**, as the fifth composition's
is, and the band here is the artwork's own fourteen steps. The stack's lowest
descender reaches 1017.01 px against a band foot at 1056, so it clears by
38.99 px: the roomiest of the five, where the fifth clears by 35.08, the fourth
by 34.34, the recorded composition by 32.89 and the third by 16.95.

The two bars flanking the title are a **near-matched pair**, a half step over
`accentOnPaper`: 24 px over 20, a difference of 4 px. The recorded pair is 45 px
over 20; the third's are a matched pair at half a step, the fourth's a matched
pair at `accentOnPaper`, and the fifth's `accentOnPaper` over a half step. It
was recorded as *the recorded direction written at the step above the floor*
until 2026.12.08, and 4 px is under the 12 px a pair has to differ by before a
record may call it a direction - see **The bars flanking the title, and what a
pair has to differ by**, which also records what the upper bar's abutting the
masthead does to the bracket here. The thin one was a quarter step until
2026.12.06 and was the pair that read worst of the three measured, `#D8ECFA` at
1.21:1 against the azure's 2.28, which is the azure gone; it keeps its `y`, so
the 8 px it gained went downward, away from the title. **The accent's drawn
thickness** has the readings and the floor. Both
bracket the title half a step above its ink and half a step below its baseline,
so they move with it the way the stack does, and the upper one lands on the
band's own top edge - which is the arithmetic of a title placed half a step in
rather than a second decision.

They are six steps long, and that is the title's measure talking. The measure is
the canvas less a bar and a gutter either side, so a bar's length is how much
room a title has: at six steps and a two step gutter it comes out at 2832 px,
which is 15.6 times the 182 px cap where the artwork's 2544 is 18.0 times its
141. Six steps is the longest bar that leaves every title of this set drawn at
the cap the scale names, the longest of the six measuring 2757.84 px.

`tools/test-set-composition-browser.mjs` rasterises each run alone and scans the
band column by column, so what is held is the glyphs rather than the face's
ascent and descent. No two runs of this set share an inked column.

#### The masthead lockup, which the band is too short to place

| Figure | Recorded | Third | Fifth | Here |
| --- | --- | --- | --- | --- |
| Masthead band | 528 | 432 | 576 | 384 |
| Lockup top | 133 | 120 | 168 | 72 |
| Lockup height | 242 | 242 | 242 | 242 |
| Paper below it | 153 | 70 | 166 | 70 |

The lockup is placed from its own top rather than from a baseline carried out of
the record, as the third composition's and the fifth's are. Here it has to be:
the band ends at 384 and the recorded wordmark baseline is 353, so a baseline
held from the record would start 126 px of cap at 227 and put the lockup through
the band's own foot.

**A step and a half is not a choice.** The lockup is 242 px tall in a band of
384, which leaves 142 px of paper to divide, and a half step is the finest
division the grid offers: 72 above leaves 70 below, and every other half step
puts the lockup against one edge or the other. The fifth composition centres its
lockup with room to spare and says so; this one is centred because there is
nowhere else for it to go.

That is the cost of the three steps the band gave away, and it is the right cost
here. A sheet whose brand is the smallest display run on it has no reason to
hold that brand high in a band of its own - and the figure the paper below it
lands on, 70 px, is the third composition's own.

#### The footer, which this composition does not touch at all

| Figure | Recorded | Third | Fourth | Fifth | Here |
| --- | --- | --- | --- | --- | --- |
| Footer slot | 3312 x 336 | 3312 x 336 | 3312 x 336 | 3312 x 336 | 3312 x 336 |
| Mark square | 6 steps | 5 steps | 6 steps | 6 steps | 6 steps |
| Mark to follow line | 6 steps | 6 steps | 4 steps | 6 steps | 6 steps |
| Follow line cap | 154 | 140 | 154 | 126 | 140 |
| Follow line measure | 2736 | 2784 | 2832 | 2736 | 2736 |
| Follow line drawn at | 2797.27 | 2542.98 | 2797.27 | 2288.68 | 2542.98 |
| Follow line stepped down | to 150 | no | no | no | no |

`Follow along at practicing.xyz` measures 2542.98 px at a 140 px cap, in the
2736 px the recorded footer leaves it, so it fits with 193 px to spare - where
the same line at the artwork's own 154 px cap measures 2797.27 and does not fit
2736 at all. Every sheet of the first two sets carries a note saying it was
stepped down to 150 to get in; the fourth composition kept the cap and bought
the room by taking two steps off the gap beside the mark. This composition is
handed the room by a follow line one step down the scale from the artwork's,
which is the third composition's answer reached from a different direction - the
third wanted the room for a title, and this one wants it for a demo.

The slot's width is the strip's own aspect at the band's height, rounded down to
the step, which is how all three composed sets before it derive theirs and which
comes out at the recorded 3312 here because this composition keeps the artwork's
six step right margin. The derivation is kept rather than the figure: what puts
the mark flush on the trim is the slot being no wider in aspect than the strip,
and that is a property of the strip rather than of any one composition's
margins.

**No inset moves**, which the fifth composition is the only other one that can
say. Every figure in `INSETS` is as the artwork has it, and the lead-in still
clears the rail by the recorded 144 px - which here is the rail going *out* a
step and the listing going out with it, where the fifth had the rail come in.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 48 to 72 | 1 to 1.5 |
| The leftmost code line's inset | 85 to 414 px | 144 to 168 | 3 to 3.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

Every bound is a multiple of the step and every one of them is **inside** the
recorded range, so this is a narrowing of what the artwork left free rather than
a new freedom. The top padding is the shallowest of the four composed sets at
both ends, which is what a code field of 45 steps can afford: the block starts
near the top of the field because there is more field under it than any set has
had. The left inset is the deepest of the four, at three steps to three and a
half where the fifth starts at two and a half and the other two at two - the
rail went out a step and the listing went out with it.

The line spacing is the other three's, and that is not a choice either: the
recorded range is 56 to 116 px, so the only bounds that are whole half steps
inside it are 1.5 and 2. Every set that narrows this figure to the half step
narrows it to the same pair.

**The top padding is what sets how long an example here may be.** Measured by
composing a probe document at every length from fourteen rows to thirty-four and
reading `variation.notes`, the window is 20 to 28 rows: at nineteen the 85% fill
floor stops being reachable, and at twenty-nine the lines fall to 71.64 px and
under the 72 px spacing floor the eleven were measured at. That is the widest
window of the four composed sets, and a code field of 45 steps under a padding
of a step to a step and a half is what buys it. It is measured rather than
carried over from the set before it - the fifth's window is 19 to 26, the
fourth's is 19 to 24 and the third's is 20 to 26 - because each set's top
padding moves both of its bounds.

The set is written in the middle of its window rather than at either end: every
one of the six is 24 rows, and measured on 2026.11.29 the six compose at 78.55
to 84.03 px of spacing - a span of 5.48 px against the half step the set-wide
check allows - and 0.859 to 0.919 of fill, with every title at the 182 px cap
the scale names and no display run stepped down anywhere in the set.

### markdown-writing: citron on pine, set in markdown

The first set drawn in a shape, and the first set of a new category: the four
**Writing Markdown** sheets of the `markdown` category, drawn in shape C with
its regions set as Markdown, per the rule for a new category's first set under
**Composition shapes** below. Every sheet carries an opening paragraph, a
column the full height under the masthead and two footnotes, and each of them
is a Markdown text drawn by napkin-sketch's Markdown Flow, so the regions show
what the code panel's source draws as.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the six sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#0F2B18` | `#FFFFFF` | 15.23:1 |
| `white`, the paper | `#FFFFFF` | `#0F2B18` | 15.23:1 |
| `green`, the accent | `#E2D25C` | `#FFFFFF` | 1.54:1 |
| `greenOnWhite`, the substitution | `#6B6114` | `#FFFFFF` | 6.28:1 |
| `heading`, display type on paper | `#1F2D26` | `#FFFFFF` | 14.37:1 |

**The first green ground, with a citron accent on it.** The guide keeps every
hot colour, pink and purple off a ground and puts the hot complement in the
accent, so this set is a pine ground at 19.1 by CIE76 from the nearest ground
drawn, the fourth's slate, and a citron accent at 23.6 from the nearest accent,
the third's amber. The citron rail is the one bright column of each sheet: in
shape C it frames the list's white paper the full height, and the citron
divider and the far bars carry it across. The display ink on paper takes the
ground's cast.

**The substitution is live here as in every palette before it.** The citron
reaches 1.54:1 on the paper, the lowest any accent has reached, under both
floors, so on white it carries fills and nothing a reader reads; `#6B6114` is
the same citron darkened to an olive until it clears the text floor at
6.28:1, and it is also the ink a Markdown region draws its inline code, its
list markers and its links in.

The six inks of the code panel, each measured on the `#0F2B18` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#EEF5F0` | 13.74:1 |
| `comment` | `#8FA398` | 5.70:1 |
| `identifier` | `#9AD3F5` | 9.43:1 |
| `keyword` | `#F2C38B` | 9.39:1 |
| `string` | `#B9E58C` | 10.62:1 |
| `number` | `#C9B8FF` | 8.54:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
the middle, so the panel reads as one surface. The four coloured roles are a
sky, an apricot, a lime and a lavender, spread over hue and over lightness; the
closest pair of the six is plain against identifier at 28.7 by CIE76. The four
sheets draw all six, as every set's sheets have to: highlight.js sets a
heading, a fence and the code inside it in `number`, a list's marker in
`identifier`, a quote in `comment`, a link's text and address in `string`, an
inline HTML tag in `keyword`, and prose in `plain`.

#### The type scale, and what the regions take from it

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `masthead` | 1.125 | 126 | 220 | 0.086 | 11 | 300 |
| `followLine` | 1.125 | 126 | 154 | 0.123 | 15 | 400 |
| `title` | 1.25 | 140 | 141 | 0.128 | 18 | 400 |

**The narrowest head of any composition, which is the treatment.** The title
leads at a quarter above the anchor, and the two brand runs, the wordmark and
the follow line, share one cap an eighth above it, so the scale spans 112 to
140, where the fourth's, the narrowest before it, spans 112 to 168. The regions
are why: a sheet of this set says most of what it says in its opening, its
column and its footnotes, set from the lead-in's role down, so the head names
the subject and leaves the rest of the sheet to that text.

The title's cap is also what shape C's band holds. The title and the subtitle
are set between the list's column and the far bars, and at 140 the longest
title of the set, `Headings and Emphasis`, measures 2110.32 px in the 2208 px
that leaves, and the longest subtitle 2138.44 at 112: every title and subtitle
is drawn at the cap the scale names.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 11 | unmoved |
| Heading band | 14 steps | 14 | unmoved |
| Code band | 42 steps | 42 | unmoved |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 5 | unmoved |
| Panel column | 64 steps | 64 | unmoved |
| Right margin | 6 steps | 6 | unmoved |

**The grid is the recorded one, and the shape is the layout.** Shape C was
measured in the recorded composition, so this record keeps every band and
column and the shape moves them per sheet: the citron rail widens to the list's
19 step column and runs from the masthead's foot to the divider, the opening
takes 8 steps off the top of the code band and the footnotes 6 off its foot,
and the panel is what is left, 50 steps wide and 28 tall. No set before this
one is drawn in a shape, so the layout is this set's own without a step of the
grid moving.

The bars flanking the title are the recorded pair, six steps long where the
recorded bars are nine. Shape C draws only the far pair, since the column
frames the band on the rail's side, and six steps is what gives the span
between the column and the far bars room for a title at the scale's cap: 2208
px, where the recorded bars leave 2064.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 48 to 72 | 1 to 1.5 |
| The leftmost code line's inset | 85 to 414 px | 96 to 120 | 2 to 2.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**The window is the shortest of any set, because the panel is.** Measured by
composing a probe document at every length from nine rows to twenty-two and
reading `variation.notes`, the window is 13 to 17 rows: at twelve the 85% fill
floor stops being reachable, and at eighteen the lines fall to 70.08 px, under
the 72 px spacing floor. A panel 28 steps tall under the opening and over the
footnotes holds a short listing, and the column beside it carries the rest.

The set is written in the middle of its window: every one of the four is 15
rows, against the sixth's 24. Measured on 2026.12.02, the four compose at
78.72 to 84.23 px of spacing, a span of 5.51 px against the half step the
set-wide check allows, and 0.856 to 0.916 of fill, with every title at 140,
every subtitle at 112, and no display run stepped down.

#### The regions, set as Markdown

| Sheet | Rail | Opening | Column | Code | Footnotes |
| --- | --- | --- | --- | --- | --- |
| `headings-and-emphasis` | left | 64 | 50 | 52 | 48 |
| `lists-and-tables` | right | 64 | 60 | 50 | 48 |
| `code-and-links` | left | 57 | 56 | 49 | 48 |
| `front-matter` | right | 64 | 57 | 48 | 48 |

Caps in px. Every region is fitted from the lead-in's 112 down, as **Markdown
regions** below records, and the regions' own step-downs are the only notes the
four compose with. The column holds headings, lists, inline code and, on two
sheets, a code block and a table; the footnotes hold one line each at the
floor. The column on `headings-and-emphasis` sets at 50, two under its code,
because it draws a heading of each of three levels as its example.

### javascript-versions: periwinkle on umber, the follow line leading

The two **JS Versions** sheets of the `javascript` category, and the first
`read` sheets that category carries: a version comparison is a table rather
than a runnable script, so the page shows each sheet's source instead of
injecting it. That is what the whole composition is drawn around - a reader
comes to one of these for the listing on it, so the three display runs of the
head come down together and the code field is the largest any set has been
given.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the seven sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#30220B` | `#FFFFFF` | 15.45:1 |
| `white`, the paper | `#FFFFFF` | `#30220B` | 15.45:1 |
| `green`, the accent | `#A99BF2` | `#FFFFFF` | 2.43:1 |
| `greenOnWhite`, the substitution | `#5B4AC4` | `#FFFFFF` | 6.52:1 |
| `heading`, display type on paper | `#2F2A22` | `#FFFFFF` | 14.24:1 |

**The catalog's first warm ground, and its first warm colour.** The guide keeps
every hot colour, pink and purple off a ground, so the umber is held at a sixth
of full saturation and a lightness of 14: at 21.0 by CIE76 from the nearest
ground drawn, the pine of the seventh, and the only one of the eight whose hue
sits outside the 150 to 297 degree band the other seven share, at 78 degrees.

It was recorded until 2026.12.08 as *a dark warm neutral rather than a brown*,
and as the warm counterpart of the fifth's graphite, *which is the only other
ground that is a neutral rather than a colour*. Both halves were wrong, and
**Neutral or colour, and the figure that decides it** below is the correction -
including the distance the old sentence gave from the graphite, 19.7, which is
24.3.

The accent is a periwinkle, the cool complement of that ground, at 32.7 from
the nearest accent drawn, the azure of the sixth. The guide keeps bright pinks
out of an accent and this is a blue-violet rather than a violet. The periwinkle
rail is the one coloured column of each sheet and the widest any set draws, 384
px of it running the height of the panel, and the periwinkle divider and the
bars flanking the title carry it across. The display ink on paper takes the
ground's cast.

**The substitution is live here as in every palette before it.** The
periwinkle reaches 2.43:1 on the paper, under both floors, so on white it
carries fills and nothing a reader has to read; `#5B4AC4` is the same
periwinkle darkened until it clears the text floor at 6.52:1.

The six inks of the code panel, each measured on the `#30220B` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#F6F1E7` | 13.72:1 |
| `comment` | `#A0978A` | 5.36:1 |
| `identifier` | `#C0B2FF` | 8.13:1 |
| `keyword` | `#7FD8E8` | 9.48:1 |
| `string` | `#BDE88A` | 11.09:1 |
| `number` | `#FFAE9B` | 8.67:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
the middle, so the panel reads as one surface; `plain` is not `#FFFFFF`, for
the reason no composed set's is - a long listing set in pure white on a dark
ground haloes, and these two sheets carry the longest listings in the catalog.

The four coloured roles are built **away** from the accent rather than across
it, which is the opposite of the fifth and the sixth: the identifier is the
accent's own light tint and the other three are a sky, a lime and a salmon, so
the two pairs a reader tells apart most often - identifier against keyword, and
string against number - are the two widest-apart pairs on the wheel. The guide
puts no ink in a yellow or a pink. They spread over 8.13 to 11.09:1, and the
closest pair of the six is `plain` against `comment` at 32.5 by CIE76.

#### Neutral or colour, and the figure that decides it

Every ground the catalog draws, in CIE Lab on the D65 white point, each figure
reproducible from the colour beside it. **Chroma** is `hypot(a*, b*)`, which is
how far from the neutral axis a colour sits at its own lightness; the last
column is the CIE76 distance from the sRGB grey nearest that lightness, which
is the plainest reading of *how far from grey is this*.

| Ground | Colour | L\* | Chroma | Hue | From the grey of its own lightness |
| --- | --- | --- | --- | --- | --- |
| `javascript-arrays` | `#000132` | 2.3 | 32.4 | 296 | 32.41 |
| `html-css` | `#000132` | 2.3 | 32.4 | 296 | 32.41 |
| `javascript-general` | `#18193E` | 10.8 | 26.9 | 297 | 26.94 |
| `javascript-elements` | `#0B2026` | 10.9 | 9.0 | 227 | 9.02 |
| `javascript-statements` | `#1B1F29` | 11.8 | 7.4 | 279 | 7.41 |
| `javascript-dom` | `#0A1A33` | 9.3 | 18.9 | 281 | 18.86 |
| `markdown-writing` | `#0F2B18` | 14.9 | 18.5 | 150 | 18.53 |
| `javascript-versions` | `#30220B` | 14.4 | 17.1 | 78 | 17.08 |
| `javascript-async` | `#003938` | 20.9 | 17.5 | 194 | 17.47 |
| `javascript-classes` | `#003C54` | 23.2 | 20.7 | 249 | 20.73 |
| `javascript-master` | `#3F233C` | 18.3 | 20.8 | 330 | 20.80 |
| `html-css-maps` | `#4A1E20` | 17.9 | 22.9 | 23 | 22.90 |
| `html-css-browser-apis` | `#3C4411` | 27.1 | 30.7 | 112 | 30.74 |
| `html-css-web-components` | `#5F3519` | 26.9 | 30.0 | 57 | 29.96 |
| `html-css-workers` | `#652340` | 24.8 | 32.9 | 355 | 32.93 |

Read the chroma column and the old sentence does not survive it. The umber is
at **17.1**, which is **2.30 times** the graphite `#1B1F29`'s 7.4 - the lowest
of the eight - and level with `javascript-dom`'s `#0A1A33` at 18.9 and
`markdown-writing`'s `#0F2B18` at 18.5, both of which this record treats as
colours. Against the grey of its own lightness it stands **17.08** where the
graphite stands 7.41. The page agrees at both widths it draws: the masthead and
the code panel read as a dark chocolate rather than as a warm grey.

So **the umber is this catalog's first warm colour and not its second
neutral**, and that is the composition rather than something to apologise for.
The colour is unchanged and nothing about the set moves: the palette table in
the section above reaches 15.45:1 on the paper, the six code inks on this
ground run 5.36 to 13.72:1, and the warm note is what the set was drawn for.
What changed is the sentence beside it.

**What the next set's author takes from this.** The line between a neutral
ground and a coloured one is a chroma, and the catalog's own figures put it
between the slate's 9.0 and the umber's 17.1: a ground near the graphite's 7.4
reads as a neutral and a ground near 17 reads as a colour, whatever its hue and
whatever fraction of full saturation it was named at. *A sixth of full
saturation* sounds like a neutral and is not one at L\* 14, because saturation
is a figure in the space a colour was picked in and chroma is a figure in the
space a reader meets it in. `tools/test-set-compositions.mjs` holds every figure
in the table above against the colour beside it, so a ground is measured rather
than described - and the ninth was, the day it was drawn: `#003938` was recorded
as a colour because it reads 17.5 here, not because a teal sounds like one.

#### The type scale, and the run that leads it

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `title` | 1.125 | 126 | 141 | 0.128 | 16 | 400 |
| `masthead` | 1.25 | 140 | 220 | 0.086 | 12 | 300 |
| `followLine` | 1.375 | 154 | 154 | 0.123 | 19 | 400 |

**The follow line leads the scale, which no composition before this one does,
and the title is last of the three display runs.** Both halves are the set
talking. A `read` sheet's subject is the source on it, so the title is a label
on a listing rather than the thing a reader came for; and the one display run
that still has work to do at the foot of such a sheet is the line that says
where to go and read more of it. So the three come down together and the run
that stays where the artwork put it is the follow line, at the recorded 154.

The scale spans 112 to 154, between the seventh's 112 to 140 and the fourth's
112 to 168, and the four sit at 112, 126, 140 and 154 - one eighth of the
anchor apart at every step, which is the only even scale any composition here
has.

Both titles are drawn at the cap the scale names: the longer of the two,
`ES2015 and What It Replaced`, measures 2357.37 px in the 2640 px the bars
leave, and the longer subtitle, `What each release since 2016 added`, measures
2571.64 px at 112.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 9 | two to the code field |
| Heading band | 14 steps | 12 | two to the code field |
| Code band | 42 steps | 46 | the four the two bands above gave |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 8 | three from the panel |
| Panel column | 64 steps | 61 | three to the rail |
| Right margin | 6 steps | 6 | unmoved |

Both totals hold at 75 steps, so the bands still tile the canvas top to bottom
and the columns still tile it left to right. The divider and the footer are the
artwork's own, which means every row below the code field sits exactly where
the artwork puts it.

**Both head bands give, which no composition before this one does.** The third
took a step for a title at the top of its scale, and the fourth, the fifth and
the sixth each moved one band. Here the masthead comes down to nine steps and
the heading band to twelve, and each can spare two for the same reason: this is
the composition whose head is smallest at every run. A wordmark at 140 px of
cap does not need the artwork's eleven steps, and a title at 126 - the smallest
any composition sets - leaves the stack below it two steps shorter than the
artwork's own.

**The code field is the largest any composition has given it**, at 46 steps
against the sixth's 45 and the artwork's 42. Two `read` sheets carry source a
reader reads on the sheet itself rather than a summary of something they will
run elsewhere, so the listing is the sheet.

The rail is eight steps, the widest any composition draws, against the fourth's
seven and the artwork's five. The three steps come out of the panel rather than
out of the right margin, which keeps the artwork's six as every composition
since the fourth does. A sheet whose subject is a listing needs a left edge a
reader finds without reading, and the rail is the one part of the sheet that can
be that edge.

#### The display stack, and the descender each gap clears

The three display runs of the heading band are a stack, built the way all four
composed sets before it build theirs: each run below the one above follows it by
the descent that run's cap implies plus a share of that cap of clear paper,
0.2699 of it, which is the narrower of the two clearances the recorded stack
leaves below a display run.

| Gap | Cap above | Descent it clears | Paper | Gap |
| --- | --- | --- | --- | --- |
| Title to subtitle | 126 | 38.38 | 34.00 | 72.38 |
| Subtitle to lead-in | 112 | 34.11 | 30.23 | 64.34 |

**The title is placed half a step into the band**, as the fifth composition's
and the sixth's are, and the band here is two steps shorter than the artwork's.
The stack's lowest descender reaches 976.84 px against a band foot at 1008, so
it clears by 31.16 px: tighter than the sixth's 38.99, the fifth's 35.08 and the
fourth's 34.34, and roomier than the third's 16.95. A band that gave two steps
away holds a stack whose title is 15 px shorter in cap, and 31.16 px is what the
two steps cost.

The two bars flanking the title are a **near-matched pair**, `accentOnPaper`
over a half step: 20 px over 24, a difference of 4 px. The recorded pair is 45
px over 20; the third's are a matched pair at half a step, the fourth's a
matched pair at `accentOnPaper`, the fifth's `accentOnPaper` over a half step -
these same two figures, in this same order - and the sixth's a half step over
`accentOnPaper`. Neither figure is free: **The accent's drawn thickness** has
the readings and the floor, and the sixth composition's record states what a
quarter step rasters to. Both bracket the title half a step above its ink and
half a step below its baseline, so they move with it the way the stack does.

**It was recorded as a direction until 2026.12.08** - *the artwork's own
direction inverted*, *a pair no composition before this one has*, *the weight
gathers below the title* - and it is neither. Two claims were wrong and the
measurements are in **The bars flanking the title, and what a pair has to differ
by**, which this record is the case that bought:

- **4 px is not a direction at any width the page draws.** The floor is a
  quarter step, 12 px, because a drawn row at the narrowest width the page
  draws is 10.11 sheet px. Scanned off the page on 2026.12.07 the pair gives
  four drawn rows against five at the wide layout, one against two at the
  narrow width and 1x, three against four at 2x and five against six at 3x.
- **No composition before this one has it** was false on this record's own
  enumeration, three sentences earlier: the fifth composition draws
  `accentOnPaper` over a half step, which is these two figures in this order.

The pair is unchanged and the sentence is what moved. **Widening it is a design
decision still available**, with the arithmetic in the section named above: 36
px over 20 clears the floor and leaves 12.38 px before the subtitle's ink.

**And the upper bar abuts the masthead**, which this record said was *the
arithmetic of a title placed half a step in rather than a second decision* and
left there. It is both: at y 432 the bar's top edge is the masthead band's own
bottom edge with no paper between them, so the bar reads as the dark band's
lower lip rather than as the title's upper bracket - the flank crop shows the
three periwinkle marks of the left edge stepping into the rail - and at the
narrow width and 1x the row where the two meet is the accent over the masthead
at that row's share, `#7B707D`, a grey 41.0 by CIE76 from the umber. So what
brackets this title is really the lower bar, and the shared section above records
what a half step of paper would buy a composition that wants both.

They are eight steps long, the longest any composition draws, and the title at
the bottom of the scale is what affords it. The measure is the canvas less a bar
and a gutter either side, so a longer bar is a shorter measure: at eight steps
and a two step gutter it comes out at 2640 px, which is 21.0 times the 126 px
cap where the artwork's 2544 is 18.0 times its 141. The smallest title of any
set still reads in a more generous measure than the artwork's own.

#### The masthead lockup, which the arithmetic centres

| Figure | Recorded | Third | Fifth | Sixth | Here |
| --- | --- | --- | --- | --- | --- |
| Masthead band | 528 | 432 | 576 | 384 | 432 |
| Lockup top | 133 | 120 | 168 | 72 | 96 |
| Lockup height | 242 | 242 | 242 | 242 | 242 |
| Paper below it | 153 | 70 | 166 | 70 | 94 |

The lockup is placed from its own top rather than from a baseline carried out of
the record, as the third composition's, the fifth's and the sixth's are. Here it
has to be: the band ends at 432 and the recorded wordmark baseline is 353, so a
baseline held from the record would put 140 px of cap at 213 and leave the
lockup sitting high in a band it no longer fits.

**Two steps, and the arithmetic lands there on its own.** The lockup is 242 px
tall in a band of 432, which leaves 190 px of paper to divide, and a half step
is the finest division the grid offers: 96 above leaves 94 below, which is 1 px
off centre. The fifth composition centres its lockup with room to spare and says
so, and the sixth is centred because its band is too short for anything else;
this one is centred because no other half step is as close.

#### The follow line, and the one inset this composition moves

| Figure | Recorded | Here |
| --- | --- | --- |
| Inset from the mark square | 288 | 192 |
| Where the run starts | 603 | 480 |
| The region it is given | 2709 | 2832 |
| Its cap | 154 | 154 |
| What the tagline measures there | 2797.27 | 2797.27 |

**The only inset this composition moves, and the follow line leading the scale
is the whole of why.** It read *the one inset of the eight that moves* until
2026.12.17, which was never true: the fourth composition moved this same inset
to four steps for the same reason, and its own record says so two sections
above. At the artwork's own six steps the run would start at 576
px - the mark square's 288 plus the inset - and its region would be the canvas
less that and the right margin, 2736 px. The tagline measures 2797.27 px at 154,
so the composer would step the run down to 150, where it measures 2724.62. A
composed set has to compose with nothing stepped down, so the figure the scale
names has to be the figure drawn.

Four steps is the widest **whole** step that draws it. Five leaves the run 2784
px, which is 13.27 short; four leaves 2832 px and 34.73 px of slack. The
qualifier was missing until 2026.12.17, when the tenth composition took four and
a half: that leaves 2808 px and 10.73 px of slack, so the half step is the
finest division of the grid that still clears this run, and the sentence as it
stood would have refused a figure the catalog now draws. The fourth composition
bought room for its follow line by moving this same inset outward, and this is
the same trade read the other way.

The recorded composition does step this run down, from 154 to 150, and so does
every sheet drawn in it - which is on record rather than a defect: those sheets
transcribe artwork whose follow line starts at 603 px, and what the document
says is what the artwork draws.

**Every figure in the table above is the drawn route's, and this set's two
sheets do not take it.** A `followLine` cap is drawn only where the brand footer
strip is not, which **A `followLine` cap is the drawn route's figure, not the
sheet's** sets out for all eight compositions - and both of these sheets place
the strip, so `follow-line` is absent from the page's DOM at both widths and the
foot of each sheet is the 3312 x 336 raster. So:

- **The inset is worth keeping**, and its scope is the drawn route. It is what
  makes a sheet composed with no brand compose with nothing stepped down, which
  is the Node suite, a bare clone and any caller that does not fetch the assets.
  Without it that route steps the run from 154 to 150, and a composed set whose
  only drawn route steps a run down is a composed set with a figure it cannot
  draw anywhere.
- **The table's claim is the drawn route's and not the set's.** *A composed set
  must compose with nothing stepped down* is still true of what this inset
  bought; what it does not buy is anything a reader of the site sees, because
  the run it moves is not drawn there.
- **The scale's own treatment is a decision about the other three runs.**
  Putting the follow line at the head of the scale is what brings the wordmark,
  the title and the subtitle down together, and that *is* drawn: 140, 126 and
  112 are the three caps on the page. What the treatment cannot claim is that
  the reader sees the run it was measured from.

**The 126 px title, then, on its own terms.** It is the smallest title of the
eight and it does not need the follow line to justify it:

- **It is what the two bands paid for.** The masthead gives two steps and the
  heading band two, all four to a code field of 46 steps - the largest any
  composition has given one - and a title 15 px shorter in cap is what lets the
  shorter band still hold the stack with 31.16 px of clearance.
- **It is what the bars afford.** They are eight steps long, the longest any
  composition draws, so the measure is the canvas less a bar and a gutter either
  side: 2640 px, which is 20.95 times the 126 px cap where the artwork's 2544 is
  18.0 times its 141. The smallest title of any set reads in the most generous
  measure of any set.
- **It is what the set is.** Two `read` sheets carry source a reader reads on
  the sheet; the title is a label on a listing rather than the thing they came
  for, and `#### The grid, and the steps it conserves` spends the head's steps
  accordingly.

**What it costs, said plainly.** At 126 over a 112 px subtitle the step is
**1.125**, the flattest head of the eight - against 1.250 at the next narrowest,
`javascript-elements`, and 1.750 at the widest, `javascript-general` - and all
three runs of the stack are one colour at one weight. So size alone does not
tell the title from the first line of the stack under it. What tells them apart
is drawn rather than sized: the two periwinkle bars bracket the title and
nothing else on the sheet, half a step above its ink and half a step below its
baseline. **The bars flanking the title, and what a pair has to differ by**
records what those two can and cannot be read as.

#### The footer, which this composition does not touch

| Figure | Recorded | Here |
| --- | --- | --- |
| Footer slot | 3312 x 336 | 3312 x 336 |
| Footer band | 7 steps | 7 steps |
| Mark square | 288 x 336 | 288 x 336 |

The slot is derived rather than stated, as every composition's is: the strip's
aspect at a height of seven steps, floored to the step. It comes out at the
recorded 3312 px because this composition keeps the artwork's six step right
margin, and the derivation is kept rather than the figure because the mark sits
flush on the trim only while the slot is no wider in aspect than the strip.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 48 to 96 | 1 to 2 |
| The leftmost code line's inset | 85 to 414 px | 96 to 120 | 2 to 2.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

Every bound is a multiple of the step and every one of them is **inside** the
recorded range, so this is a narrowing of what the artwork left free rather than
a new freedom.

**The top padding is the widest window any composition allows**, at a step to
two steps where every composed set before it takes a half step of freedom. A
code field of 46 steps is 192 px taller than the artwork's, and the two sheets
of this set are a short reference listing and a long one, so the padding has to
be able to float the short one without crowding the long one.

The left inset is the artwork's own two steps to two and a half, measured from
the panel's left edge, and it is the one figure the widest rail did not move.
The sixth composition sent its listing out a step when its rail went out a step;
this rail went out three, and a listing sent out with it would start 144 px
further right than the artwork starts one and push a long reference line into
the right margin.

The line spacing is every other composed set's, and that is not a choice: the
recorded range is 56 to 116 px, so the only bounds that are whole half steps
inside it are 1.5 and 2.

**The top padding is what sets how long an example here may be.** Measured by
composing a probe document at every length from twelve rows to thirty-four and
reading `variation.notes`, the window is 20 to 28 rows: at nineteen the 85% fill
floor stops being reachable, and at twenty-nine the lines fall to 69.98 px and
under the 72 px spacing floor the eleven were measured at. That is the sixth
set's window exactly, and the two get there by different arithmetic - a code
field a step taller here, and half a step more padding at the deep end, which
spends it. It is measured rather than carried over: the sixth's window is 20 to
28, the fifth's is 19 to 26, the fourth's is 19 to 24 and the third's is 20 to
26.

The set is written in the middle of its window: every one of the two is 24 rows,
the same count the sixth's six are written at. Measured on 2026.12.07 the two
compose at 83.16 to 86.95 px of spacing - a span of 3.79 px against the half
step the set-wide check allows - and 0.889 to 0.930 of fill, with both titles at
the 126 px cap the scale names and no display run stepped down anywhere in the
set.

### javascript-async: rose on teal, the title level with the wordmark

The four **JS Async** and three **JS Collections** sheets of the `javascript`
category, taken as one batch and so as one set - the ninth, and the third here
to be drawn for two subjects at once. Both subjects are comparisons: a promise
against the value it stands for, and a `Map` and a `Set` against the plain
object and the array that **JS Objects** and **Arrays** already cover. That is
what the composition is drawn around. On a sheet whose subject is a comparison
the title is the claim the sheet makes, so it has no business being set smaller
than the brand's name above it, and this is the first composition where it is
not.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the eight sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#003938` | `#FFFFFF` | 12.79:1 |
| `white`, the paper | `#FFFFFF` | `#003938` | 12.79:1 |
| `green`, the accent | `#E98A96` | `#FFFFFF` | 2.46:1 |
| `greenOnWhite`, the substitution | `#AC4D5B` | `#FFFFFF` | 5.29:1 |
| `heading`, display type on paper | `#1E2E2E` | `#FFFFFF` | 14.14:1 |

**The first teal ground, in the one hue family none of the eight before it
uses.** At a hue of 194 it sits between the pine of the seventh at 150 and the
slate of the fourth at 227, and the guide's background rules allow it without
argument: a teal is a cool colour, and nothing hot, pink or purple is anywhere
near it.

**Its distance from the nearest ground drawn is 14.8 by CIE76, and that figure
is stated rather than smoothed over.** The seventh stands 19.1 from its nearest
and the eighth 21.0, so this is the closest any two grounds in this catalog
stand - the pine is the one it is nearest. Eight dark grounds inside a band
twelve L\* units wide is a crowded space, and the honest reading is that the
hue is new and the distance is modest. What buys even that much is lightness:
at L\* 20.9 this was the lightest ground the catalog drew until the tenth's
cerulean reached 23.2, against the pine's 14.9, and the two would be nearer
still at one lightness.

It is a colour and not a neutral, at a chroma of 17.5 - level with the umber's
17.1 and well clear of the graphite's 7.4. **Neutral or colour, and the figure
that decides it** above carries its row, measured rather than described.

**The accent is the ground's own complement, to within a degree.** A rose at a
hue of 14 against a teal at 194 is the 60-30-10 split the guide describes read
literally: a cool ground, a white panel, and a complementary hot accent at a
tenth of the sheet. It is not the bright pink the guide bars from an accent -
at a chroma of 38.6 it is the second least saturated accent here, after the
sixth's azure at 36.1 - and it stands 22.9 from the nearest accent drawn, the
fifth's coral. The rose rail is the one coloured column of each sheet, and the
rose divider and the pair of bars flanking the title carry it across. The
display ink on paper takes the ground's cast.

**The substitution is live here as in every palette before it.** The rose
reaches 2.46:1 on the paper, under both floors, so on white it carries fills
and nothing a reader has to read. `#AC4D5B` is the same rose darkened until it
clears the text floor, at 5.29:1, and it is darkened rather than re-chosen: at
a chroma of 41.7 it keeps the accent's own saturation to within four points
instead of arriving as a crimson.

The six inks of the code panel, each measured on the `#003938` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#EAF4F2` | 11.40:1 |
| `comment` | `#95B0AD` | 5.54:1 |
| `identifier` | `#8ECBF2` | 7.29:1 |
| `keyword` | `#F3C070` | 7.66:1 |
| `string` | `#B5E68C` | 8.93:1 |
| `number` | `#CDB6F5` | 7.07:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
the middle, so the panel reads as one surface; `plain` is not `#FFFFFF`, for
the reason no composed set's is. The four coloured roles are built away from
the accent rather than out of it, which is this palette's own constraint rather
than a preference: the accent is a rose, and the guide keeps pink out of
anything a reader has to read, so no ink is drawn near it. They are a sky, a
marigold, a lime and a lilac, which puts identifier against keyword and string
against number - the two pairs a reader tells apart most often - on opposite
sides of the wheel. They spread over 5.54 to 11.40:1, and the closest pair of
the six is `comment` against `identifier` at 25.5 by CIE76.

#### The type scale, and the tie across its top

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `followLine` | 1.125 | 126 | 154 | 0.123 | 15 | 400 |
| `title` | 1.375 | 154 | 141 | 0.128 | 20 | 400 |
| `masthead` | 1.375 | 154 | 220 | 0.086 | 13 | 300 |

**The title and the wordmark share one cap, which no composition before this
one does.** Five of the six orderings of the three display runs had been drawn
and one tie had - the seventh sets its masthead and its follow line together,
and the one ordering left unused puts the follow line over the title over the
masthead - so what was left to take was a tie across the two runs a reader
actually reads at the top of a sheet. At 154 each, the head is one line of type
rather than a ladder, and the sheet's own name is as large as the brand's.

The scale spans 112 to 154, which is the eighth's span, and the four sit at
112, 126, 154 and 154. The steps between them are uneven by design: one eighth
of the anchor from the lead-in to the follow line, then two eighths to the pair
above. The eighth composition's four are evenly spaced and are the only ones
that are; this one is the opposite reading of the same span.

The title at 154 is 13 px above the artwork's own 141 - third largest of the
nine, after `javascript-general` at 196 and `javascript-dom` at 182 - and all
seven titles are drawn at it. The longest, `Work at the Same Time`, measures
2233.96 px in the 2832 px the bars leave, and the longest subtitle, `Reading a
promise as a statement`, measures 2372.25 px at 112.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 11 | unmoved |
| Heading band | 14 steps | 13 | one to the code field |
| Code band | 42 steps | 43 | the one the heading band gave |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 5 | unmoved |
| Panel column | 64 steps | 64 | unmoved |
| Right margin | 6 steps | 6 | unmoved |

**One step moves, and a taller title is what pays for it rather than what costs
it.** A title 13 px above the artwork's reads as a band that has to grow; the
arithmetic says the opposite, because the two runs under the title are at the
anchor and every gap in the stack is a share of the cap above it. What the band
has to hold is 564.92 px, and thirteen steps hold it with 23.08 px to spare.

Every column is the artwork's own. That is the second record here that moves no
column at all, after the seventh's, and it is deliberate: this composition is
told apart by its colour, by a head set at one cap and by the first bar pair
wide enough to read as a direction, and a grid rearranged on top of those would
be a fourth change competing with the three.

The bars flanking the title are six steps long, against the artwork's nine and
the eighth's eight, and **the pair is the first a composed set drew that a
record may call a direction** - the seventh keeps the artwork's own 45 over 20,
which clears the bar without having been chosen for it. **The bars flanking the
title, and what a pair has to differ by**
above fixes that at 12 px, because a drawn row at the narrowest width the page
draws is 10.11 sheet px; this pair is `FLOORS.accentOnPaper` over three quarters
of a step, 20 over 36, a difference of 16. The direction is thin over thick,
which is the artwork's own inverted. A shorter bar is a longer measure, so the
six steps leave 2832 px - 18.39 times the 154 px cap, where the artwork's 2544
is 18.04 times its 141.

#### The display stack, and the descender each gap clears

The stack is placed three quarters of a step into the band, which is this
composition's own inset and was chosen against the two obvious ones. At half a
step the upper bar lands on the band's top edge, as the eighth's does, where it
reads as the masthead's lower lip rather than as the title's bracket. At a full
step the stack clears the band's foot by 11.08 px, tighter than anything here
draws. Three quarters puts the bar 12 px inside the band and leaves 23.08 px
under the stack.

| Run | Ink top | Cap | Baseline | Gap below |
| --- | --- | --- | --- | --- |
| Title | 564 | 154 | 718 | 88.47 |
| Subtitle | 806.47 | 112 | 918.47 | 64.34 |
| Lead-in | 982.81 | 112 | 1094.81 | - |

The lead-in's own descender reaches 1128.92 against a band foot at 1152, so the
clearance is 23.08 px - roomier than the third composition's 16.95 and tighter
than the eighth's 31.16.

The masthead lockup starts three steps down, which centres it to within 2 px in
a band this composition does not move: 528 px of band, a 242 px lockup, 144
above and 142 below. The eighth centres its lockup in a band it shortened; this
one centres it in the band the artwork drew, which it can do because the
wordmark came down from 220 to 154 and the lockup's height is the logo slot's
rather than the cap's.

No inset moves, which is the first composed record since the seventh that can
say so. The follow line is set at 126, which is 28 px under the cap the artwork
draws it at, so the run has room where the artwork puts it and nothing had to be
brought in for it.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 72 to 96 | 1.5 to 2 |
| The leftmost code line's inset | 85 to 414 px | 96 to 120 | 2 to 2.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**The top padding starts at a step and a half**, which only
`javascript-statements` also does - of the other five composed sets three start
at a step, one at two and one at two and a half. A code field of 43 steps is 48
px taller than the artwork's, so a short listing floats without the padding
having to reach down for it. The left inset is the artwork's own two steps to
two and a half, and the line spacing is every other composed set's, which is not
a choice: the recorded range is 56 to 116 px, so the only bounds that are whole
half steps inside it are 1.5 and 2.

Measured by composing a probe document at every length from sixteen rows to
thirty and reading `variation.notes`, the window is 19 to 26 rows: at eighteen
the 85% fill floor stops being reachable, and at twenty-seven the lines fall
under the 72 px spacing floor. The set is written in the middle of it: every one
of the seven is 22 rows, against the eighth's 24.

A code line here is held to 93 characters rather than to a margin, which is the
figure that window costs. Measured on 2026.12.15 at this set's own seeds, a line
of 94 steps the example's cap down from 50 px to 45 to fit the 2880 px the panel
leaves, and two of these seven crossed it on the first writing - both of them a
`Promise` call with a handler and a trailing claim on one line. Both were
rewritten rather than measured around afterwards, which is the rule the record
already states for the kerning shapes.

Measured on 2026.12.15, the seven compose at 81.38 to 87.87 px of spacing, a
span of 6.49 px against the half step the set-wide check allows, and 0.852 to
0.920 of fill, with every title at 154, every subtitle at 112, and no display
run stepped down.

### javascript-classes: tangerine on cerulean, the follow line over the title

The three **JS Classes**, three **JS Regular Expressions** and two **JS Modules**
sheets of the `javascript` category, taken as one batch and so as one set - the
tenth, and the first here to be drawn for three subjects at once. What the three
have in common is a declaration somebody else's code has to fit: a class says
what its instances carry, a pattern says what a string must look like, and a
module says what is visible outside it. That is what the composition is drawn
around. A sheet about a declaration is one of a series before it is a claim of
its own, so the series' own line leads the type scale and the sheet's name is set
under it.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the nine sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#003C54` | `#FFFFFF` | 11.84:1 |
| `white`, the paper | `#FFFFFF` | `#003C54` | 11.84:1 |
| `green`, the accent | `#E87828` | `#FFFFFF` | 2.94:1 |
| `greenOnWhite`, the substitution | `#C05400` | `#FFFFFF` | 4.66:1 |
| `heading`, display type on paper | `#1E2A32` | `#FFFFFF` | 14.66:1 |

**The first ground in the fifty-two degrees between the slate of the fourth and
the graphite of the fifth.** At a hue of 249 the cerulean sits in the widest arc
of the cool half this catalog leaves unoccupied - the other nine grounds are at
78, 150, 194, 227, 279, 281, 296, 296 and 297, so the arc runs from the fourth's
227 to the fifth's 279 and the sixth's midnight at 281 closes nothing - and the
guide's background rule allows it without argument, so nothing here is held down
the way the eighth's umber is.

**Its distance from the nearest ground drawn is 17.8 by CIE76**, the sixth's
midnight at 17.77 with the fourth's slate the same figure at 17.80, which is
roomier than four of the seven nearest-neighbour distances already on record and
tighter than three. The ninth's teal is the third nearest at 18.0, and there the
separation is the hue's rather than the lightness's: at L\* 23.2 this is the
lightest ground the catalog draws, against the ninth's 20.9, and with those 2.3
taken out the two still stand 17.8 apart on chroma and hue. It is a colour and not a neutral, at a chroma of 20.7 -
above every ground but the indigo the first two sets share and the navy of the
third - and **Neutral or colour, and the figure that decides it** above carries
its row, measured rather than described.

**The accent is a tangerine twelve degrees off the ground's exact complement
rather than on it.** The complement of a 249 degree cerulean is a 69 degree
amber and the third composition already draws one at 77, so the accent is taken
round to 57 instead, which is the middle of the one gap the catalog's four hot
accents leave - they sit at 14, 41, 77 and 98. At 28.1 from the nearest accent
drawn, the fifth's coral, it sits sixth of the eight accents this catalog can
rank that way.

**At a chroma of 71.0 it is also the most saturated accent here**, above the
arrays set's own green at 61.6 and the seventh's citron at 59.7, and the figure is
stated rather than left to be measured because it is the one place this palette
sits at an extreme. The guide keeps a bright pink and a neon out of an accent
and an orange at full chroma is neither. The tangerine rail is the one coloured
column of each sheet, and the tangerine divider and the pair of bars flanking
the title carry it across. The display ink on paper takes the ground's cast.

**The substitution is live here as in every palette before it.** The tangerine
reaches 2.94:1 on the paper, under both floors, so on white it carries fills and
nothing a reader has to read. `#C05400` is the same tangerine darkened until it
clears the text floor, at 4.66:1, and it is darkened rather than re-chosen: at a
chroma of 70.9 it keeps the accent's own saturation to a tenth of a point
instead of arriving as a brown.

The six inks of the code panel, each measured on the `#003C54` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#EAF1F6` | 10.38:1 |
| `comment` | `#9CAFB8` | 5.21:1 |
| `identifier` | `#F6BC8E` | 7.05:1 |
| `keyword` | `#7CC8F7` | 6.46:1 |
| `string` | `#A6E084` | 7.67:1 |
| `number` | `#CBB2F6` | 6.33:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
the middle, so the panel reads as one surface; `plain` is not `#FFFFFF`, for the
reason no composed set's is.

The identifier is the accent's own light tint, as the eighth's is, and the other
three are a sky, a lime and a lilac. **What that buys is the one thing a six ink
panel is for, and no palette here has had it for both pairs at once**: the two
roles a reader confuses most often are `identifier` against `keyword` and
`string` against `number`, and both pairs stand 174 degrees apart, which is six
degrees off a half turn of the wheel. The reason it is available at all is the accent: an orange tint
is a warm ink, so the three built away from it have the whole cool half to
spread over, where a palette with a cool accent has to put its warm roles in the
narrow band the guide leaves between a yellow and a pink. They spread over 5.21
to 10.38:1, and the closest pair of the six is `plain` against `comment` at 24.9
by CIE76.

#### The type scale, and the last ordering of its three display runs

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `masthead` | 1.125 | 126 | 220 | 0.086 | 11 | 300 |
| `title` | 1.25 | 140 | 141 | 0.128 | 18 | 400 |
| `followLine` | 1.375 | 154 | 154 | 0.123 | 19 | 400 |

**The follow line over the title over the wordmark, which is the sixth and last
of the orderings.** The ninth composition's record named this one as the only
one left unused, and this is it. Five had been drawn and two ties had - the
seventh levels its masthead with its follow line, the ninth its title with its
wordmark - so what remained was the follow line leading with the sheet's own
name under it rather than the brand's.

The scale spans 112 to 154, which the eighth and the ninth also span, and the
four sit at 112, 126, 140 and 154: evenly spaced, an eighth of the anchor apart
at every step, which only the eighth also is. That is deliberate rather than
unimaginative. Two compositions now lead with the follow line, they take the
same four caps, and which of the title and the wordmark sits under it is the
whole of what tells them apart - so the scale is held still and the ordering is
left to carry the difference.

The title at 140 is a single pixel under the artwork's own 141 - the cap
`javascript-elements` and `markdown-writing` also draw, and the nearest to the
artwork's any composed set takes - and all eight titles are drawn at it. The
longest, `What instanceof Answers`, measures 2186.06 px in the 2736 px the bars
leave, and the longest subtitle, `What a class declares about itself`, measures
2320.22 px at 112.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 10 | one to the code field |
| Heading band | 14 steps | 14 | unmoved |
| Code band | 42 steps | 43 | the one the masthead gave |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 5 | unmoved |
| Panel column | 64 steps | 64 | unmoved |
| Right margin | 6 steps | 6 | unmoved |

**The band that can spare a step is the one whose run came down furthest, and
here that is not the heading band.** This title is a pixel under the artwork's
own, so the band that held the artwork's stack still holds it and has nothing to
spare. The wordmark is the run that moved: at
126 against the artwork's 220 the masthead band is carrying 94 px of cap it no
longer draws, and one step of that goes to the code field. The sixth
composition reads the same way at three times the size - three steps out of the
masthead, the heading band left alone - and this is the smallest move of that
shape the catalog makes.

Every column is the artwork's own. That is the third record here that moves no
column at all, after the seventh's and the ninth's, and the reason is the same
one the ninth gives: this composition is told apart by its colour, by an
ordering nothing else has drawn and by a bar pair wide enough to read as a
direction, and a grid rearranged on top of those would be a fourth change
competing with the three.

The bars flanking the title are seven steps long, which no composition here
draws - the artwork's own is nine, the eighth's eight and the ninth's six - and
**the pair is thick over thin, which is the ninth's inverted and the artwork's
own restored**. **The bars flanking the title, and what a pair has to differ
by** above fixes the floor at 12 px, because a drawn row at the narrowest width
the page draws is 10.11 sheet px; this pair is three quarters of a step over
`FLOORS.accentOnPaper`, 36 over 20, a difference of 16 px. A longer bar is a
shorter measure, so the seven steps leave 2736 px - 19.54 times the 140 px cap,
where the artwork's 2544 is 18.04 times its 141.

#### The display stack, and the descender each gap clears

The stack is placed two whole steps into the band, which is the deepest inset
any composition here draws and the bar above the title is what asks for it. A
bar of three quarters of a step set a step clear of the title's ink needs 48 px
of band above that ink before it is drawn at all, and the record's own advice
under **The bars flanking the title** is to leave a half step of paper over it
so that it reads as the title's bracket rather than as the masthead's lower
lip. Two steps leaves a whole step of paper there, and 12 px between the bar's
underside and the ink.

| Run | Ink top | Cap | Baseline | Gap below |
| --- | --- | --- | --- | --- |
| Title | 576 | 140 | 716 | 80.43 |
| Subtitle | 796.43 | 112 | 908.43 | 64.34 |
| Lead-in | 972.77 | 112 | 1084.77 | - |

The lead-in's own descender reaches 1118.88 against a band foot at 1152, so the
clearance is 33.12 px - the figure `javascript-elements` left when this set was
drawn, where from 2026.12.21 it leaves 34.34 - and roomier than the ninth
composition's 23.08. That is what a band left at the artwork's own
fourteen steps buys for a title a pixel under the artwork's own: the stack can be
set two steps in and still clear the foot by two thirds of a step.

The masthead lockup starts two and a half steps down, which centres it to within
2 px in a band this composition shortened by one: 480 px of band, a 242 px
lockup, 120 above and 118 below. The ninth centres its lockup in a band it did
not move; this one takes the single step a 126 px wordmark can spare and still
centres what is left.

**One inset moves, and this is the third composition to move it** - the fourth
brought it to four steps for its own follow line and the eighth to four steps
for a leading one. A display run may lead the scale only if the room for it is
found, which is the lesson the eighth's record sets out at length: at the
artwork's own six steps from the mark square the follow line is set in 2736 px
and measures 2797.27 px at a 154 px cap, so the composer steps it down and the
set fails the clean
compose every composed set has to pass. The eighth brought the inset to four
steps, which leaves the run 2832 px. This one brings it to four and a half,
which leaves 2808 px and 10.73 px of slack - the only inset the catalog draws at
a half step, and the smallest slack it draws one at. The reason to take it
rather than the eighth's four is that two compositions leading with this run
should not share the figure that lets them: four steps is the room a 154 px
follow line needs, and four and a half is the room it fits in.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 96 to 144 | 2 to 3 |
| The leftmost code line's inset | 85 to 414 px | 120 to 168 | 2.5 to 3.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**This is the only composition to leave both the padding and the inset a whole
step of freedom**, and the eight sheets are why: three subjects rather than one
or two, so a class body, a pattern listing and a module's export list are
composed by the same set and do not want the same figure. The eighth leaves its
padding a whole step and its inset a half; the third leaves its inset a whole
step and its padding a half. The top padding runs from two steps to three,
reaching the three steps that only `javascript-elements` also reaches; the left
inset runs from two and a half to three and a half, measured from the panel's
left edge, reaching the three and a half `javascript-dom` also reaches from half
a step shallower, and it is the inset that the width budget below pays for. The
line spacing is every other
composed set's, which is not a choice: the recorded range is 56 to 116 px, so
the only bounds that are whole half steps inside it are 1.5 and 2.

Measured by composing a probe document at every length from sixteen rows to
thirty and reading `variation.notes`, the window is 19 to 25 rows: at eighteen
the 85% fill floor stops being reachable, and at twenty-six the lines fall under
the 72 px spacing floor. The set is written in the middle of it, and every one
of the eight is 21 rows, against the ninth's 22.

**A code line here is held to a width rather than to a character count**, and
the width is what the deep inset costs. The panel leaves 3072 px less twice the
leftmost line's inset, so a line is set in 2736 px at the inset's far end and
2832 px at its near one, against the ninth set's 2832 and 2880. Write to the far
end, because a seed chooses the inset.

A character count is a shorthand for that width, and the shorthand depends on
the glyphs a line is made of. Measured at this set's 53 px cap: 75 repeated
letters are 3073.90 px and far over; a dense line of code crosses 2784 px at 76
characters; and the widest line these eight sheets hold is an 80 character
comment at 2628.10 px, well inside. **75 is the figure to write to and the width
is the figure to measure**, which is what the eight were - `drawnWidth` in
`api/cheatsheet/faces.mjs` answers one line at one cap, and `variation.notes`
says so afterwards if a line went over.

Measured on 2026.12.17, the eight compose at 85.27 to 88.63 px of spacing, a
span of 3.36 px against the half step the set-wide check allows, and 0.851 to
0.885 of fill, with every title at 140, every subtitle at 112, and no display
run stepped down.

### javascript-master: teal on plum, the title level with the follow line

The one **Master Cheatsheet: JavaScript** sheet, which is a batch of one and so
a set of one - the eleventh, and the smallest set the catalog holds. It carries
the takeaway from every subject in the `javascript` category, fourteen of them,
which is what the composition is drawn around: a sheet whose own name and the
line the whole catalog follows are making the same claim sets the two at one
cap, and puts the wordmark under both.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the ten sets already
drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#3F233C` | `#FFFFFF` | 13.84:1 |
| `white`, the paper | `#FFFFFF` | `#3F233C` | 13.84:1 |
| `green`, the accent | `#51A5B1` | `#FFFFFF` | 2.85:1 |
| `greenOnWhite`, the substitution | `#26818C` | `#FFFFFF` | 4.56:1 |
| `heading`, display type on paper | `#31272F` | `#FFFFFF` | 14.37:1 |

**The first ground in the hundred and forty-one degrees between the indigo of
the first set and the umber of the eighth.** At a hue of 330 the plum sits in
the widest arc the grounds leave and the only one that crosses the red: the
other ten are at 78, 150, 194, 227, 249, 279, 281, 296, 296 and 297, so
everything drawn before it is cool but the umber and nothing at all stands
between the indigo and it.

**Its distance from the nearest ground drawn is 16.42 by CIE76**, the third's
navy `#18193E`, with the fifth's graphite at 18.34 and the sixth's midnight at
18.75 behind it - roomier than seven of the nine nearest-neighbour distances
already on record and tighter than two. At L\* 18.3 it is the third lightest
ground here, behind the tenth's 23.2 and the ninth's 20.9, and the third's navy
sits 7.5 of L\* below it - so the 16.42 is lightness and hue together rather
than either of them alone. It is a colour and not a neutral, at a
chroma of 20.8 - level with the tenth's cerulean at 20.7, and above every other
ground but the indigo the first two sets share and the navy of the third - and
**Neutral or colour, and the figure that decides it** above carries its row,
measured rather than described.

**The accent is a teal taken to the middle of the one wide arc the accents
leave, rather than to the ground's complement.** The complement of a 330 degree
plum is a 150 degree green and the arrays set's own green is already at 141, so
the accent is taken round to 212 instead: the ten accents drawn sit at 14, 41,
57, 77, 98, 141, 141, 188, 257 and 300, and 188 to 257 is the only gap of them
wider than fifty degrees. It stands 26.4 from each of the two accents it sits
between, the fourth's cyan and the sixth's azure, to a tenth of a point either
way.

**At a chroma of 26.0 it is the least saturated accent here**, under the sixth's
azure at 36.1 where the tenth's tangerine at 71.0 is the most, and the figure is
stated rather than left to be measured because it is the one place this palette
sits at an extreme. That is the composition rather than a compromise: a sheet
that summarises fifty-nine others is the calmest thing in the category and is
drawn as one. The teal rail is the one coloured column of each sheet, and the
teal divider and the matched pair of bars flanking the title carry it across.
The display ink on paper takes the ground's cast.

**The substitution is live here as in every palette before it.** The teal
reaches 2.85:1 on the paper, under both floors, so on white it carries fills and
nothing a reader has to read. `#26818C` is the same teal darkened until it clears
the text floor, at 4.56:1, and it is darkened rather than re-chosen: at a chroma
of 26.06 it keeps the accent's own 26.04 to two hundredths of a point instead of
arriving as a slate.

The six inks of the code panel, each measured on the `#3F233C` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#F1ECF0` | 11.86:1 |
| `comment` | `#A69DA4` | 5.26:1 |
| `identifier` | `#84D1DD` | 8.01:1 |
| `keyword` | `#FEB2A7` | 8.00:1 |
| `string` | `#AEE19C` | 9.26:1 |
| `number` | `#D4B4E6` | 7.56:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
the middle, so the panel reads as one surface; `plain` is not `#FFFFFF`, for the
reason no composed set's is.

The identifier is the accent's own light tint, as the eighth's and the tenth's
are, and the other three are an apricot, a mint and an orchid. **Both of the
pairs a reader confuses stand at exactly a half turn of the wheel**, which is
what a six ink panel is for and what no palette here has drawn: `identifier`
against `keyword` is 212 against 32 and `string` against `number` is 135 against
315, each 180 degrees to the degree, where the tenth reaches 174 on both. The
reason it is available is the same one the tenth's record gives from the other
side - a teal identifier is a cool ink, so the three built away from it have the
whole warm half to spread over. They spread over 5.26 to 11.86:1, and the
closest pair of the six is `comment` against `number` at 27.0 by CIE76. **That
was recorded here as the widest closest pair the catalog draws and it never
was**: the eighth set's own closest pair is 32.5, the sixth's 30.8 and the
third's 30.3, so three panels already stood further apart on the day this was
written. The figure was right and the ranking was not - the same shape of defect
the fourth composition's palette section records at length - and it is corrected
on 2026.12.22 by stating the figures that settle it rather than by putting a
second superlative in its place.

#### The type scale, and the tie between its title and its follow line

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `masthead` | 1.25 | 140 | 220 | 0.086 | 12 | 300 |
| `title` | 1.375 | 154 | 141 | 0.128 | 20 | 400 |
| `followLine` | 1.375 | 154 | 154 | 0.123 | 19 | 400 |

**The title level with the follow line, which is the third and last of the
ties.** The tenth composition's record closed by naming what a later set here
still had to reach for: all six orderings of the three display runs were drawn,
two of the three ties were - the seventh levels its masthead with its follow
line, the ninth its title with its wordmark - and what was left was the title
level with the follow line. This is it.

The set is why, and this set is one sheet. A master cheatsheet carries the
takeaway from every sibling in its section, so the sheet's own name and the line
the whole catalog follows are making the same claim: *this is the category*. Two
runs making one claim are set at one cap, and the wordmark sits under them
because a summary of fifty-nine sheets is the category's statement rather than
the brand's.

The scale spans 112 to 154, which the eighth, the ninth and the tenth also span,
and the four runs sit at 112, 140, 154 and 154 - three figures rather than four,
which the seventh and the ninth also draw. What tells the three apart is which
two runs are levelled, and that is the whole of the treatment.

The title at 154 is 13 px over the artwork's own 141 - the cap
`javascript-statements` and `javascript-async` also draw, and the third largest
any composed set takes for this run, after the third's 196 and the sixth's 182.
`The JavaScript Master Sheet` measures 2761.72 px in the 2880 px the bars leave,
and the subtitle, `Fourteen subjects, one rule each`, measures 2410.29 px at the
119 below.

**And a fifth factor, `subtitle` at 1.0625, which is not in the table above.**
The table is the theme's scale and the theme's scale is the four roles **The
faces** measured off the artwork; the subtitle is set at the fourth of them there
and has no role of its own, so the factor a composition gives it is written on its
own run instead. 1.0625 of the anchor is 119, against the lead-in's 112, and
**The display stack** below holds what the step costs the band. The stem and the
weight stay the lead-in's: the artwork sets both runs at one weight, so what is
told apart here is the size. The fourth composition carries the same factor, and
no other composition carries one - the nine without it draw the sheet's own
subtitle and the standing lead-in at one cap, as the artwork does.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 9 | one to the heading band, one to the code field |
| Heading band | 14 steps | 15 | the masthead's first step |
| Code band | 42 steps | 43 | the masthead's second |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 5 | unmoved |
| Panel column | 64 steps | 64 | unmoved |
| Right margin | 6 steps | 6 | unmoved |

**The band that can spare a step is the one whose run came down furthest, and
here it can spare two.** The wordmark is at 140 against the artwork's 220, so
the masthead band is carrying 80 px of cap it no longer draws; the heading band
is holding a title 13 px *over* the artwork's own and has nothing to spare. Two
steps is the second largest move of that shape the catalog makes - the sixth
takes three out of the masthead and the tenth takes one.

**Both went to the code field until 2026.12.21, and one of them is in the
heading band from that date.** What asked for it is the gap under the subtitle:
**The display stack** below holds the reading, and the step is what buys the
paper it asks for. So this is the one heading band in the catalog deeper than
the artwork's own fourteen steps, and the one region anywhere here that is.

The code field at 43 steps is the third and the fifth compositions' width, where
until that date it was a 44 no set had drawn - the catalog holds 42, 43, 45 and
46. A master sheet is the one that most wanted the extra, because its panel is
the one place in the category where fourteen subjects are written out one after
another, and it is also the one sheet whose subtitle most has to be told from
the line every sheet carries. Its listing composes at 86.0% of the panel at 43
steps against 86.1 at 44, so the step cost the fill a tenth of a point.

Every column is the artwork's own. That is the fourth record here that moves no
column at all, after the seventh's, the ninth's and the tenth's, and the reason
is theirs: this composition is told apart by its colour, by the one tie left in
the three display runs and by a measure its title and its tagline share, and a
grid rearranged on top of those would be a fourth change competing with the
three.

The bars flanking the title are five and a half steps long, which no composition
here draws - the artwork's own is nine, the third's five, the sixth's, the
seventh's and the ninth's six, the tenth's seven and the eighth's eight - and
**the pair is matched rather than a direction**. **The bars flanking the title,
and what a pair has to differ by** above allows three readings and this is the
second of them: two bars of one weight, 36 over 36, bracketing two runs at one
cap. The third and the fourth compositions also draw matched pairs, at a half
step and at `FLOORS.accentOnPaper`; this is the first at three quarters of one
and the heaviest matched pair in the catalog.

A longer bar is a shorter measure, so the five and a half steps leave **2880
px** - 18.70 times the 154 px cap, where the artwork's 2544 is 18.04 times its
141 - and that figure is the whole reason for the width. It is what the follow
line is set in too, per the inset below. A tie in the type scale is two runs at
one cap; a tie a reader actually meets is two runs at one cap in one measure,
and no composition before this one has drawn the second.

#### The display stack, and the descender each gap clears

The stack is placed a step and a half into the band, which is the inset a 154 px
title needs. The upper bar is set a whole step above the title's ink top, so a
36 px bar leaves 12 px of paper between its underside and the ink and a half step
of paper over itself - the figure **The paper over the upper bar, set by set**
above records for this set, and the first figure a reader is shown a whole drawn
row of at the phone width.

| Run | Ink top | Cap | Baseline | Paper below | Share | Gap below |
| --- | --- | --- | --- | --- | --- | --- |
| Title | 504 | 154 | 658 | 41.56 | 0.2699 | 88.47 |
| Subtitle | 746.47 | 119 | 865.47 | 67.88 | 0.5704 | 104.13 |
| Lead-in | 969.59 | 112 | 1081.59 | - | - | - |

**The gap under the subtitle leaves the 0.5704 of a cap of clear paper the
recorded stack leaves under its own subtitle, from 2026.12.21**, where every
other gap in the catalog leaves the narrower 0.2699 read off the recorded title's
gap. So the sheet's own two runs sit nearer each other than the standing lead-in
sits to them, at 1.63 to 1 of clear paper, and that ratio is what this stack was
changed for.

The lead-in's own descender reaches 1115.71 against a band foot at 1152, so the
clearance is 36.29 px - roomier than every composed set but the fifth and the
tenth. At fourteen steps and the narrow gap it was 24.06 px; a second step of
inset would have left 0.06 px, and even at the 112 px subtitle this stack drew
until 2026.12.20 it left 11.08 px, which is under the quarter step the record asks
a bar pair for and so under anything a reader is shown.

**The subtitle's cap is 119 from 2026.12.20, where it was 112 until then**, and
**The type scale** above holds the factor and why the step is a sixteenth of the
anchor rather than an eighth. On this sheet the fault cost most: its subtitle is
the claim a master cheatsheet makes about fourteen groups of sheets, and drawn at
the standing lead-in's cap, weight and ink, 30.23 px of paper above it, the two
read as one two-line sentence. The fourth composition took the same step on the
same day, for the same reason read on `javascript-elements`.

**The step did not read, and the paper is what replaced it as the carrier.** Read
off the raster at 1:1 the subtitle is drawn at 165.508 px against the lead-in's
155.772 on this sheet and on all seven of the fourth composition's, so the figure
is there; 6.25% of a 112 px cap is 1.75 px at the sheet's size in the page's 900
px box and 0.25 px three to a row on the profile grid, and at neither size is the
subtitle told from the line every sheet in the catalog carries. The paper is
35.76 px wider at this subtitle's cap, which is what the fifteenth step of the
band is for. The cap is kept alongside it rather than taken back out.

The masthead lockup starts two steps down, which centres it to within 2 px in a
band this composition shortened by two: 432 px of band, a 242 px lockup, 96
above and 94 below. The eighth composition reaches the same two steps from the
same nine step band, and that is arithmetic rather than a borrowed figure - a
242 px lockup centres in 432 px at one place, and the grid's divisions put the
nearest whole half step at two.

**One inset moves, and this is the fourth composition to move it.** At the
artwork's own six steps from the mark square the follow line is set in 2736 px
and measures 2797.27 px at a 154 px cap, so the composer steps it down and the
set fails the clean compose every composed set has to pass. The fourth and the
eighth brought the inset to four steps, which leaves 2832 px; the tenth brought
it to four and a half, which leaves 2808. This one brings it to three, which
leaves exactly 2880 px - the measure the bars leave the title, to the pixel. The
other three insets were each chosen as the room this run needs; this one is
chosen as the room it shares, and the 82.73 px of slack it carries is the
title's figure rather than the tagline's.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 72 to 120 | 1.5 to 2.5 |
| The leftmost code line's inset | 85 to 414 px | 96 to 120 | 2 to 2.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

The top padding runs from a step and a half to two and a half, a whole step of
freedom at bounds no set has taken - the eighth runs one step to two and the
tenth two to three, and this sits between them. The left inset is held at the
shallowest pair the recorded range allows, two steps to two and a half, which
four sets already share and which this one takes for a reason of its own: the
inset is what a line's width is paid out of, and this set's lines are the
longest in the category. The line spacing is every other composed set's, which
is not a choice: the recorded range is 56 to 116 px, so the only bounds that are
whole half steps inside it are 1.5 and 2.

Measured by composing a probe document at every length from eighteen rows to
thirty-two over twelve seeds and reading `variation.notes`, the window is 20 to
26 rows: at nineteen the 85% fill floor stops being reachable, and at
twenty-seven the lines fall under the 72 px spacing floor. That is the third
composition's window exactly, reached here with a code field two steps wider and
a title 13 px over the artwork's own rather than 55 px over it. At twenty and
twenty-one rows the cap rises far enough that a line of this sheet's own length
is stepped down to fit the measure, so the window for lines written to the
figure below is 22 to 26. The one sheet is 24 rows.

**A code line here is held to a width rather than to a character count.** The
panel leaves 3072 px less twice the leftmost line's inset, so a line is set in
2832 px at the inset's far end and 2880 px at its near one - the same pair the
ninth set has, and the widest the catalog allows. Write to the far end, because
a seed chooses the inset.

A character count is a shorthand for that width, and the shorthand depends on
the glyphs a line is made of. Measured at the 47.74 px cap this sheet's own seed
composes it at: 78 repeated letters are 2879.66 px and over the far end, 76 are
2805.83 px and inside it, and the widest line this sheet holds is 78 characters
of code and comment at 2411.60 px - well inside, because a third of real code is
punctuation and spaces. **78 is the figure to write to and the width is the
figure to measure**, which is what the one sheet was - `drawnWidth` in
`api/cheatsheet/faces.mjs` answers one line at one cap, and `variation.notes`
says so afterwards if a line went over.

Measured on 2026.12.19, the sheet composes at 77.00 px of spacing and 0.861 of
fill, with the title at 154 and no display run stepped down. The subtitle was at
112 that day and is at 119 from 2026.12.20, which **The type scale** above
records; nothing else in the measurement moved with it, since the subtitle's
measure is the title's and `Fourteen subjects, one rule each` reaches 2410.29 px
of the 2880 the bars leave.

### html-css-maps: jade on oxblood, the wordmark at the body anchor

The three **Google Maps APIs** sheets of the `html-css` category - the twelfth
composition, and the first drawn for this category since its own seventeen
sheets were drawn in the recorded one on 2026.10.19. The subject is what the
composition is drawn around. These three are about putting somebody else's map
on your own page: an iframe whose address you build, a library you load a piece
at a time, and a request that answers with a list. So the sheet's own name is
the claim each one makes, and the brand above it is a label rather than a second
claim.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the eleven sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#4A1E20` | `#FFFFFF` | 14.02:1 |
| `white`, the paper | `#FFFFFF` | `#4A1E20` | 14.02:1 |
| `green`, the accent | `#5AC592` | `#FFFFFF` | 2.13:1 |
| `greenOnWhite`, the substitution | `#068657` | `#FFFFFF` | 4.61:1 |
| `heading`, display type on paper | `#392928` | `#FFFFFF` | 13.80:1 |

**The first warm red ground, and it is in the widest arc the eleven grounds
leave.** They sit at 78, 150, 194, 227, 249, 279, 281, 296, 296, 297 and 330
degrees, so the widest arc of them is the 108 between the plum of the eleventh
and the umber of the eighth - and that is the arc crossing the red, which nothing
here had entered. The next widest, the 72 from the umber to the seventh's pine,
crosses the yellow-green instead. This takes the middle of the 108, at a hue of
23.

**It stands 19.54 by CIE76 from the nearest ground drawn, and the two widest
nearest-neighbour distances on record are now this ground's own and the one it
has just handed the eighth's umber.** The plum is that neighbour and the umber is
19.57 away on the other side, so the new ground is almost exactly between the two
it was placed between - and since nothing had stood between the plum and the
umber, the umber's own nearest neighbour moves from the pine at 21.0 to this
ground at 19.57, three hundredths of a point ahead of this one's. The next widest
nearest-neighbour distance after those two is the tenth's cerulean at 17.77 and
the closest pair is the fourth and the fifth at 7.35, which is the figure worth
reading beside it: eleven dark grounds inside a narrow band of lightness is a
crowded space, and the room left in it was in the red.

It is a colour and not a neutral, at a chroma of 22.9 - the third most coloured
ground the catalog draws, after the indigo the first two sets share at 32.4 and
the navy of the third at 26.9. **Neutral or colour, and the figure that decides
it** above carries its row, measured rather than described.

**The accent is a jade at a hue of 159**, set in the arc between the recorded
green at 141 and the fourth's cyan at 188. The accents sit at 14, 41, 57, 77,
98, 141, 188, 212, 257 and 300, and that 47 degrees is the only gap of them
above forty-five apart from the one crossing the red, which the ground has just
taken. It is not the middle of the arc by degrees but the place the two
distances come out even by CIE76 - 22.73 from the cyan and 24.62 from the green.
At a chroma of 45.8 it sits in the middle of the accents' own saturation, under
the eighth's periwinkle at 48.2 and over the fourth's cyan at 43.2. The jade
rail is the one coloured column of each sheet, and the jade divider and the pair
of bars flanking the title carry it across. The display ink on paper takes the
ground's cast.

**The substitution is live here as in every palette before it.** The jade
reaches 2.13:1 on the paper, under both floors, so on white it carries fills and
nothing a reader has to read. `#068657` is the same jade darkened until it clears
the text floor, at 4.61:1, and it is darkened rather than re-chosen: at a chroma
of 45.8 it keeps the accent's own saturation to a tenth of a point instead of
arriving as a bottle green.

The six inks of the code panel, each measured on the `#4A1E20` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#F5EBEB` | 12.00:1 |
| `comment` | `#B49F9E` | 5.60:1 |
| `identifier` | `#43CFD1` | 7.40:1 |
| `keyword` | `#FDB27B` | 7.90:1 |
| `string` | `#B0DC8F` | 9.00:1 |
| `number` | `#7AB9FD` | 6.80:1 |

`plain` and `comment` are the ground's own hue, to within three degrees,
lightened to near paper and to the middle so the panel reads as one surface;
`plain` is not `#FFFFFF`, for the reason no composed set's is.

**The four coloured inks are spread evenly through the arc the ground leaves,
and that is this palette's own constraint rather than a preference.** The ground
is the first warm red here, so a red, an orange or a pink ink would sit in the
ground's own family and read as part of it. That leaves 225 degrees for four
inks, and they are set in three equal steps across it: `keyword` at 61, `string`
at 130, `identifier` at 198 and `number` at 268, which is 69, 68 and 70 degrees
apart. The two pairs a reader confuses come out 137 and 138 degrees apart as a
consequence of that spacing rather than as a target, which is the difference
between this panel and the eleventh's - that one places both pairs at a half
turn and takes the spread as what follows. They reach 5.60 to 12.00:1, and the
closest pair of the six is `plain` against `comment` at 27.0 by CIE76.

#### The type scale, and the run that leaves it

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `masthead` | 1 | 112 | 220 | 0.086 | 10 | 300 |
| `followLine` | 1.25 | 140 | 154 | 0.123 | 17 | 400 |
| `title` | 1.5 | 168 | 141 | 0.128 | 22 | 400 |

**The wordmark is set at the lead-in's own cap, which takes it out of the
display scale altogether.** That is the one move the three display runs had
left. The eleventh composition's record closed by naming the last of the ties
between two of them, and with it the catalog had drawn all six orderings of the
three and all three pairings of two - the seventh levels its masthead with its
follow line, the ninth its title with its wordmark, the eleventh its title with
its follow line. What none of the eleven had done is set a display run level
with the body.

The sixth composition is the one this is read against. It puts the wordmark last
of the three and its record says so - *the one ordering of the recorded four
that leaves the brand below both of the other display runs* - while keeping the
wordmark a display run at 126. This takes the step that record stopped short of,
and the subject is the reason: a sheet about embedding a third party's map is a
sheet whose own name has to carry it.

The scale spans 112 to 168, which the fourth also spans, and the four sit at
112, 112, 140 and 168. The tie leaves three caps rather than four, which the
eleventh also draws; the difference is which two runs are levelled, and nothing
else here levels one with the body.

The title at 168 is 27 px above the artwork's own 141 and the third largest in
the catalog, after `javascript-general` at 196 and `javascript-dom` at 182. All
three titles are drawn at it: the longest, `Google Maps Geocoding`,
measures 2584.49 px in the 2976 px the bars leave, and the longest subtitle,
`Pins, info windows and the loader`, measures 2465.40 px at 119.

**2976 px is what sets how long a subtitle of this set may be**, and it is the
tighter of the two limits rather than the title's. At 119 px a subtitle measures
a sixteenth more than it would at the anchor, so the first wording of the first
sheet's - *A map in an iframe, and the key it needs* - came to 2962.26 px and
left 13.74 px of the measure. It was shortened rather than measured around, which
is the rule this record already states for a code line's run count.

**The subtitle is written down a sixteenth of the anchor above the lead-in**, to
119 px, as the fourth's and the eleventh's are - and the span and the count above
are the four display roles rather than the five, because the theme's scale is the
four the artwork measures. The cap is not what carries the distinction: 6.25% of a
cap is 1.75 px in the page's own 900 px box and no reader resolves it, which is
the reading **The display stack** below records. What the step does is say that
this composition has undertaken to tell the sheet's own subtitle from the line
every sheet carries, and the paper under it follows from that. The two go
together or neither does, which
`tools/test-set-composition-browser.mjs` holds as a pair: a subtitle at the
lead-in's own cap takes the artwork's narrow gap, and one stepped above it takes
the wide one.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 10 | one to the heading band |
| Heading band | 14 steps | 15 | the one the masthead gave |
| Code band | 42 steps | 42 | unmoved |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 5 | unmoved |
| Panel column | 64 steps | 64 | unmoved |
| Right margin | 6 steps | 6 | unmoved |

**One step moves, and the code field is left exactly where the artwork has it** -
42 steps beginning at 1200 px. The fifth composition is the only other composed
set that can say that, and the two reach it from opposite directions: the fifth
gives a step of the heading band to the masthead, and this gives a step of the
masthead to the heading band. The seventh keeps the whole grid rather than one
step of it, moving nothing at all, and every other composed set moves the code
band's height, its row, or both.

That is the decision rather than the arithmetic. A set about third party embeds
is a set whose panels hold call shapes and nothing longer, so the field has no
reason to grow - and 42 steps at 1200 px is the figure every measurement in **How
full the code panel is** was taken against, which makes this the one composed set
whose panel can be compared with the eleven directly.

**The step the heading band takes is the masthead's because the wordmark no
longer needs it.** At 112 against the artwork's 220 the masthead band is holding
108 px of cap it does not draw, so a step comes out of it without anything a
reader reads being touched. The third and the eleventh each take two steps out of
the masthead and spend one of them on the code field; this takes one and spends
it here.

Every column is the artwork's own, which the seventh, the ninth, the tenth and
the eleventh can also say. The bars flanking the title are four and a half steps
long, a length no composition here draws - the artwork's own is nine, the fifth's
four, the third's five, the eleventh's five and a half, the sixth's, the
seventh's and the ninth's six, the tenth's seven and the eighth's eight. A
shorter bar is a longer measure, so four and a half leave **2976 px**, which is
17.71 times the 168 px cap where the artwork's 2544 is 18.04 times its 141.

**The pair is the artwork's own two weights, inverted**, which is a direction by
the 12 px **The bars flanking the title, and what a pair has to differ by** fixes
and the one pairing of the two recorded weights nothing here draws. The recorded
pair is 45 px over 20 and this is 20 over 45, a difference of 25 px: the third,
the fourth and the eleventh draw matched pairs, the ninth draws 20 over 36 and
the tenth 36 over 20, and both of those reach for a weight the artwork does not
hold. Nothing is invented here - both figures are the record's, `FLOORS.accentOnPaper`
and the artwork's own measured upper bar, and only their order is this
composition's. Thin over thick is the right order for a head whose brand has
stepped down to body type: the heavy bar reads as the floor the sheet's own name
stands on, where the artwork's heavy bar hangs its title from the masthead above
it.

#### The display stack, and the descender each gap clears

The stack is placed a step and a quarter into the band, which leaves the upper
bar half a step of paper under the masthead - the figure **The paper over the
upper bar, set by set** above asks a composition for, and the first a reader is
shown as a whole drawn row at the phone width - and 16 px between that bar's
underside and the title's ink.

| Run | Ink top | Cap | Baseline | Gap below |
| --- | --- | --- | --- | --- |
| Title | 540 | 168 | 708 | 96.51 |
| Subtitle | 804.51 | 119 | 923.51 | 104.13 |
| Lead-in | 1027.64 | 112 | 1139.64 | - |

The lead-in's own descender reaches 1173.75 against a band foot at 1200, so the
clearance is 26.25 px - roomier than the third composition's 16.95 and tighter
than the eighth's 31.16.

**A step and a quarter is what the stack costs rather than a figure chosen for
its own sake.** This is the tallest stack any composition here builds - a 168 px
title, a 119 px subtitle and the recorded paper under both - and at the step and
a half three other sets take, the descender cleared the band's foot by 14.25 px,
tighter than anything in the catalog. The quarter step back buys 12 px of that
and costs the bar 12 px of the paper over the title's ink, which still leaves 16.

**It is the first composition drawn with the recorded paper under its subtitle
rather than corrected to it.** The gap under a display run is the descent its cap
implies plus clear paper as a share of that cap, and the artwork holds two
figures for that share: 0.2699 under its title and 0.5704 under its subtitle. A
generated stack took the narrower at every gap, because one rule was wanted where
the artwork held two figures, and the fourth and the eleventh carried the
distinction on the cap instead until 2026.12.21 - a sixteenth of the anchor,
which is 1.75 px in the page's own 900 px box and 0.25 px on a profile thumbnail,
and did not read. Both of those compositions now take the wider share here and
each paid a band step for it. A composition drawn afterwards has no reason to
draw the narrower one, so this one does not: the two gaps are 45.34 px of clear
paper under the title and 67.88 px under the subtitle, a ratio of 1.50 to 1, so
the sheet's own two runs sit nearer each other than the catalog's standing line
sits to them. 67.88 px is the fourth's and the eleventh's own figure, because the
subtitle is at their cap.

#### The masthead lockup, which the band's own arithmetic centres

The lockup starts two and a half steps down, which centres it to within 2 px in a
band one step shorter than the artwork's: 480 px of band, a 242 px lockup, 120
above and 118 below. The figure is read off the band rather than borrowed, and
the lockup's height is the logo slot's rather than the wordmark's cap - which is
why a masthead set at the body anchor still places where a masthead at 220 does.

The follow line keeps the artwork's own baseline and is set 14 px under the
artwork's cap, so it has room where the artwork puts it and no inset moves for
it. Its ink top is derived from that baseline and this composition's cap rather
than carried over from the record, because `baseline` is `inkTop + cap`: a run at
140 under a baseline drawn for 154 starts its ink 14 px lower than the artwork's
did. The footer slot comes out at the recorded 3312 px, because this composition
keeps the artwork's six step right margin.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 48 to 96 | 1 to 2 |
| The leftmost code line's inset | 85 to 414 px | 96 to 120 | 2 to 2.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**The top padding is given a whole step of freedom at the shallowest bounds the
grid allows**, which the eighth composition also takes and which a code field at
the artwork's own 42 steps is what wants: it is the shortest field of any
composed set, so the padding has to reach down for a long listing and up for a
short one. The left inset is the artwork's own two steps to two and a half, and
the line spacing is every other composed set's, which is not a choice: the
recorded range is 56 to 116 px, so the only bounds that are whole half steps
inside it are 1.5 and 2.

Measured by composing a probe document at every length from fourteen rows to
thirty-two and reading `variation.notes`, the window is 19 to 26 rows: at
eighteen the 85% fill floor stops being reachable, and at twenty-seven the lines
fall to 69.8 px, under the 72 px spacing floor.

The set is written in the middle of it: two of the three are 22 rows and the
markers sheet is 25, which puts their example caps at 50, 49 and 45 px.

**The markers sheet is 25 rows because 22 put its cap at 51**, and that is a
reading worth keeping rather than a length somebody preferred. At 22 rows the
spacing comes out at 82.54 px and the example at a 51 px cap, and
`tools/test-sheet-accent-ink-browser.mjs` then found two glyphs of
`const pin = new AdvancedMarkerElement({` drawn 1.002 px right of where an unsplit
line puts them - a gap, at the page's own width, over a 1 px floor. Three
rewritings of that line all stayed within a hundredth of the floor, in one case
moving the drift onto a different line of the same sheet, so the cap is what the
drift is a property of and not the wording: at 25 rows the cap is 45 px and the
worst glyph on the sheet sits 0.964 px out. **A line's run count is bounded and
so is its cap**, which is the pair this set adds to **The accent's drawn
thickness** above.

A code line here is held to roughly 80 characters all the same, which is the
figure the window costs: measured at this set's own seeds on 2026.12.22, a line
of 85 narrow glyphs steps the example's cap down to fit the 2880 px the panel
leaves at this inset, and a line of that width in ordinary mixed text does not.

Measured on 2026.12.22, the three compose at 73.99 to 81.61 px of spacing, a span
of 7.62 px against the half step the set-wide check allows, and 0.852 to 0.903 of
fill, with every title at 168, every subtitle at 119, and no display run stepped
down.

### html-css-browser-apis: orchid on olive, every display run above the artwork's

The four **Geolocation and Permissions** and **History and Navigation** sheets of
the `html-css` category - the thirteenth composition, and the second drawn for
this category. The subject is what the composition is drawn around. These four
are about the browser's own APIs: what a page may ask the engine for, what the
engine may refuse, and what a refusal looks like when it arrives. So the sheet
speaks in its own voice rather than framing somebody else's, which is what the
twelfth's three sheets were doing when they brought the brand down to body type.

**One batch, one set, two subjects.** Five of the twelve sets before it span
more than one subject - the third, the fourth, the fifth, the ninth and the tenth
- because a set is the batch a run makes and not the heading the work was queued
under. These four were queued on the same day from one proposal and drawn in one
run, so they are one set and carry one composition.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the twelve sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#3C4411` | `#FFFFFF` | 10.36:1 |
| `white`, the paper | `#FFFFFF` | `#3C4411` | 10.36:1 |
| `green`, the accent | `#D08FC9` | `#FFFFFF` | 2.48:1 |
| `greenOnWhite`, the substitution | `#A85C92` | `#FFFFFF` | 4.55:1 |
| `heading`, display type on paper | `#2F3327` | `#FFFFFF` | 12.93:1 |

**The catalog's first olive, and it is in the widest arc the twelve grounds
leave.** They sit at 23, 78, 150, 194, 227, 249, 279, 281, 296, 296, 297 and 330
degrees, so the widest arc of them is the 72 between the umber of the eighth and
the pine of the seventh - the arc crossing the yellow-green, which the twelfth's
record named as the next widest after the red it took itself. This takes the
middle of the 72, at a hue of 112.

**It is also the lightest ground the catalog draws, at L\* 27.1, and that is what
buys it room rather than a preference about lightness.** The tenth's cerulean held
that at 23.2 and the first two sets' indigo is the darkest at 2.3. At 22.98 by
CIE76 from the nearest ground drawn - the eighth's umber, with the seventh's pine
23.26 the other way - it stands further from its nearest neighbour than any ground
here, over the 19.57 the twelfth handed the umber and the 19.54 the twelfth took
for itself. A darker olive was the first draft and is the reason the figure is
stated at all: `#2A2E0D` at L\* 17.8 reads 12.10 from the umber and 13.94 from the
pine, which would have been the second closest pair on record, behind the fourth
and the fifth at 7.35. Twelve dark grounds in a narrow band of lightness is a
crowded space, and what was left in it was above the band rather than inside it.

It is a colour and not a neutral, at a chroma of 30.7 - the second most coloured
ground the catalog draws, after the indigo the first two sets share at 32.4 and
ahead of the navy of the third at 26.9. **Neutral or colour, and the figure that
decides it** above carries its row, measured rather than described.

**The accent is an orchid at a hue of 329**, set in the arc between the eighth's
periwinkle at 300 and the ninth's rose at 14. The accents sit at 14, 41, 57, 77,
98, 141, 159, 188, 212, 257 and 300, and that 74 degrees is the only arc of them
above fifty now the twelfth has taken the 47 between the recorded green and the
fourth's cyan. It is placed by CIE76 rather than by degrees, as the jade was:
23.88 from the periwinkle and 29.62 from the rose, which clears the 22.73 between
the fourth's cyan and the twelfth's jade that is the closest any two accents here
stand. The guide keeps bright pinks out of an accent and this is not one: at a
chroma of 39.3 it is the third least saturated accent the catalog has, after the
eleventh's teal at 26.0 and the sixth's azure at 36.1. The orchid rail is the one
coloured column of each sheet, and the orchid divider and the pair of bars
flanking the title carry it across. The display ink on paper takes the ground's
cast.

**The substitution is live here as in every palette before it.** The orchid
reaches 2.48:1 on the paper, under both floors, so on white it carries fills and
nothing a reader has to read. `#A85C92` is the same orchid darkened until it
clears the text floor, at 4.55:1, and it is darkened rather than re-chosen: at a
chroma of 41.7 it keeps the accent's own saturation to within 2.4 points instead
of arriving as a plum.

The six inks of the code panel, each measured on the `#3C4411` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#F6F7E7` | 9.56:1 |
| `comment` | `#B4B69C` | 4.99:1 |
| `identifier` | `#95E9B6` | 7.21:1 |
| `keyword` | `#6ED0FD` | 5.97:1 |
| `string` | `#48E3E6` | 6.61:1 |
| `number` | `#B1BFFF` | 5.80:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
three quarters of the way there, so the panel reads as one surface; `plain` is
not `#FFFFFF`, for the reason no composed set's is - a long listing set in pure
white on a dark ground haloes.

**The four coloured inks are set in the arc between the ground and the accent, at
three equal steps across it**, which is this palette's own constraint rather than
a preference. A green-gold ground at 112 and an orchid accent at 329 leave one
wide arc of 217 degrees and one narrow one of 143; the four inks take the wide arc
at steps of 43.4 degrees, landing at 155, 199, 242 and 286 - a mint, a cyan, a sky
and a periwinkle. Nothing is in a yellow or a pink, as the guide asks. The two
pairs a reader confuses - identifier against keyword, string against number - come
out 87 degrees apart each, as a consequence of the spacing rather than as a
target, where the twelfth's came out 137 and 138. The mint sits 43 degrees from
the ground's own hue and 59 L\* units above it, which is what keeps those two apart
where hue alone would not.

**The band of ratios is narrower here than in any composed set, and the ground is
why.** They spread over 4.99 to 7.21:1, against the twelfth's 5.60 to 12.00 and
the eighth's 5.36 to 13.72. A ground at L\* 27.1 leaves 10.36:1 of headroom to
white where a ground at L\* 14 leaves 15, so the ceiling on every ink here is
lower, and the comment sits 0.49 above the 4.5:1 text floor rather than a point or
more above it. The closest pair of the six is `plain` against `comment` at 23.6 by
CIE76.

#### The type scale, and the comparison that sets it

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `title` | 1.375 | 154 | 141 | 0.128 | 20 | 400 |
| `followLine` | 1.4375 | 161 | 154 | 0.123 | 20 | 400 |
| `masthead` | 2 | 224 | 220 | 0.086 | 19 | 300 |

**Every display run is set above the cap the artwork gives it, which no
composition before this one does.** The masthead is at 224 against 220, the follow
line at 161 against 154 and the title at 154 against 141. That is the treatment,
and it is a comparison rather than an ordering because the twelfth closed the
ordering question: all six orderings of the three display runs had been drawn by
then, all three pairings of two had been levelled, and the twelfth took one of
them out of the display scale altogether.

The ordering that leaves is the artwork's own - masthead, follow line, title -
which the recorded composition and the fourth both draw. That is the point rather
than a repetition: a head in the artwork's order and nowhere near its size says
*louder, and otherwise the same*, and the fourth is its opposite, the artwork's
order with the four caps pulled closer together than the artwork's own.

The scale spans 112 to 224, which only the fifth also spans, and the four sit at
112, 154, 161 and 224. The 63 px between the follow line and the masthead is the
third widest single step any scale here leaves, after the fifth's 70 and the
artwork's own 66, and the two runs under it sit a single sixteenth of the anchor
apart - the narrowest gap the catalog draws between two runs it does not level
outright.

**The follow line is the one cap here that another figure settles.** 168 was the
first draft, and at the artwork's own six step inset the run stepped itself down
to 150 px to fit the 2736 px its region left, which is the run giving way rather
than the composition placing it. 161 is the largest sixteenth above the artwork's
cap that the line is drawn at, and it needed the inset beside the mark square
brought in to two steps to get it: that leaves 2928 px, and the line is set at the
cap the scale names.

`subtitle` is written down at a sixteenth of the anchor above it, 119 px, as the
fourth's, the eleventh's and the twelfth's are. It is not part of the treatment:
the twelfth's record states that a composition drawn after 2026.12.21 starts with
the sheet's own subtitle told from the standing lead-in, and the span and the
count above are the four display roles rather than the five.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 12 | one taken from the code field |
| Heading band | 14 steps | 15 | one taken from the code field |
| Code band | 42 steps | 40 | the two the bands above took |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 5 | unmoved |
| Panel column | 64 steps | 64 | unmoved |
| Right margin | 6 steps | 6 | unmoved |

**The masthead takes a step rather than giving one, which no composed set has
done.** Every composition before this either keeps the artwork's eleven steps
there or brings the band down - to ten, nine or eight - and spends what it saves
on the heading band or on the field. This one goes the other way: the wordmark is
the largest thing on the sheet at 224 px, four above the artwork's own, so the
band holding it is the deepest in the catalog at twelve steps. The heading band
takes its own step for the stack below, and the field pays for both.

That is the decision worth naming rather than the arithmetic. **Forty steps is the
shortest code band the catalog draws**, under the 42 the twelfth's record names as
the shortest before it, and it is not a field under pressure: a set about what the
browser will and will not grant is a set whose panels are a call, a guard and a
refusal, and these four run 22 to 24 rows with every one of them filling its panel
above the 85% floor. The room the field releases goes where a reader on a profile
grid actually looks.

Every column is the artwork's own, which the seventh, the ninth, the tenth, the
eleventh and the twelfth can also say. The total holds at 75 steps either way.

#### The bars flanking the title, matched at the artwork's heavy weight

45 px over 45 px, which is the heaviest pair the catalog draws and the one matched
pair at that weight nothing here had drawn. The third matches its pair at 24 and
the eleventh at 36; the recorded composition and the seventh draw 45 over 20, and
the twelfth draws that pair inverted. A matched pair is one of the three readings
**The bars flanking the title, and what a pair has to differ by** above allows, and
it is the honest one here: nothing about this head is a direction, so the bars state
no direction either. Both figures are the record's own measured upper bar, and only
the matching is this composition's.

Three and a half steps long, which nothing here draws: the artwork's own is nine,
the twelfth's four and a half, the fifth's four, the third's five, the eleventh's
five and a half, the sixth's, the seventh's and the ninth's six, the tenth's seven
and the eighth's eight. The measure is the canvas less a bar and a gutter either
side, so this one leaves **3072 px**, the widest any composition here leaves, which
is 19.95 times the 154 px title cap where the artwork's 2544 is 18.04 times its 141.

#### The display stack, and the descender each gap clears

The stack is placed a step and three quarters into the band, which leaves the upper
bar half a step of paper under the masthead - the figure **The paper over the upper
bar, set by set** above asks a composition for - and 15 px between that bar's
underside and the title's ink.

| Run | Ink top | Cap | Baseline | Gap below |
| --- | --- | --- | --- | --- |
| Title | 660 | 154 | 814 | 88.47 |
| Subtitle | 902.47 | 119 | 1021.47 | 104.13 |
| Lead-in | 1125.59 | 112 | 1237.59 | - |

The lead-in's own descender reaches 1271.71 against a band foot at 1296, so the
clearance is 24.29 px - roomier than the third composition's 16.95 and tighter than
the eighth's 31.16.

**A step and three quarters is what the bars cost rather than a figure chosen for
its own sake.** A 45 px upper bar set half a step into the band has its underside at
645 px, where a 20 px bar's would be at 620, so the title's ink cannot start where
a composition with thin bars starts it: at the step and a half three other sets take,
the title would have begun inside the bar. Three quarters of a step further down
leaves 15 px of paper under that bar, level with the twelfth's 16, and still clears
the band's foot by 24.29 px.

The two gaps are 45.34 px of clear paper under the title and 67.88 px under the
subtitle, a ratio of 1.50 to 1, so the sheet's own two runs sit nearer each other
than the catalog's standing line sits to them. 67.88 px is the fourth's, the
eleventh's and the twelfth's own figure, because the subtitle is at their cap.

#### The masthead lockup, which the band's own arithmetic centres

The lockup starts three and a half steps down, which centres it to within 2 px in
the deepest masthead band the catalog draws: 576 px of band, a 242 px lockup, 168
above and 166 below. The figure is read off the band rather than borrowed, and the
lockup's height is the logo slot's rather than the wordmark's cap - which is why a
masthead set above the artwork's own cap still places by the same sum.

The follow line keeps the artwork's own baseline and is set 7 px above the
artwork's cap, so it reaches further up into the footer band than the artwork's
does. Its ink top is derived from that baseline and this composition's cap rather
than carried over from the record, because `baseline` is `inkTop + cap`: a run at
161 under a baseline drawn for 154 starts its ink 7 px higher than the artwork's
did. **The inset beside the mark square is the one inset this composition moves**,
from the artwork's six steps to two, and it is the only figure here that follows
from another rather than from the grid: the measure is what a 161 px run needs, and
the mark square keeps the artwork's own 288 px, so what moves is the paper between
the square and the line. It is the narrowest such inset the catalog draws - the
eleventh's is three steps, the eighth's four and the tenth's four and a half. The
footer slot comes out at the recorded 3312 px, because this composition keeps the
artwork's six step right margin.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 48 to 120 | 1 to 2.5 |
| The leftmost code line's inset | 85 to 414 px | 144 to 192 | 3 to 4 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**The top padding is given a step and a half of freedom, the widest window any
composed set leaves**, which is what the shortest code field in the catalog wants:
it has to reach down for a twenty-four row listing and up for an eighteen row one,
and a set drawn on a 42 step field can take a whole step less. The left inset runs
from three steps to four, the deepest any composed set draws, which is what keeps
the shortest panel in the catalog from reading as a block of text pushed against
its own left edge. The line spacing is every other composed set's, which is not a
choice: the recorded range is 56 to 116 px, so the only bounds that are whole half
steps inside it are 1.5 and 2.

Measured by composing a probe document at every length from fourteen rows to
twenty-eight and reading `variation.notes`, the window is 18 to 24 rows: at
seventeen the 85% fill floor stops being reachable, and at twenty-five the lines
fall to 71.6 px, under the 72 px spacing floor. It was the narrowest window any
composed set had until the fourteenth's four rows, seven rows wide against the
twelfth's eight, and that is the field's two missing steps read from the other
side.

The set is written across the upper half of it: 22, 23, 23 and 24 rows, which puts
their example caps at 47, 46, 45 and 44 px. **None of the four is at a 51 px cap**,
and that is deliberate rather than incidental: the twelfth's record measured a 51 px
example drawing two glyphs 1.002 px out of place against a 1 px floor, so the first
of these sheets was lengthened by a comment and a blank row to bring its cap from 51
to 46. The worst case in the catalog is a property of the cap and not of the
wording, which is the finding that record leaves for whoever draws next.

Measured on 2026.12.25, the four compose at 72.25 to 76.07 px of spacing, a span of
3.82 px against the half step the set-wide check allows - the tightest span of any
set here - and 0.856 to 0.891 of fill, with every title at 154, every subtitle at
119, and no display run stepped down.

### html-css-web-components: cobalt on bronze, the head at three consecutive sixteenths

The three **Web Components** sheets of the `html-css` category - the fourteenth
composition, and the third drawn for this category. The subject is what the
composition is drawn around. These three are about the shadow boundary: a custom
element and the callbacks the engine runs on it, the root it attaches and the
slots that root lends, and what styling crosses between the two trees. The thing
a reader has to hold is that the two trees look alike from outside and answer to
different rules, which is why this head is drawn as one block rather than as a
hierarchy.

**One batch, one set, one subject.** Six of the thirteen sets before it span more
than one subject, because a set is the batch a run makes and not the heading the
work was queued under. These three were queued as one subject and drawn in one
run, so the two readings agree here and the set is both.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside
`graphic-designer`, against the published site's tokens and the thirteen sets
already drawn, and measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#5F3519` | `#FFFFFF` | 10.45:1 |
| `white`, the paper | `#FFFFFF` | `#5F3519` | 10.45:1 |
| `green`, the accent | `#409EFE` | `#FFFFFF` | 2.79:1 |
| `greenOnWhite`, the substitution | `#0078D3` | `#FFFFFF` | 4.54:1 |
| `heading`, display type on paper | `#3A312C` | `#FFFFFF` | 12.68:1 |

**The catalog's first bronze, and it takes the widest arc the thirteen grounds
leave.** They sit at 23, 78, 112, 150, 194, 227, 249, 279, 281, 296, 296, 297 and
330 degrees, so the widest arc of them is the 55 between the oxblood of the
twelfth and the umber of the eighth - the arc the thirteenth's record named as
next after the yellow-green it took itself. This takes the middle of the 55, at a
hue of 57.

**It is placed by CIE76 rather than by degrees, as the jade and the orchid
were**: 19.41 from the oxblood and 19.66 from the umber. That is the third widest
berth any ground here keeps from its own nearest neighbour, after the
thirteenth's 22.98 and the eighth's 19.57, and it is also the pair those two
figures were measured against - the oxblood's nearest neighbour was the umber at
19.57 until this one arrived, and is now this one at 19.41.

At L\* 26.9 it is the second lightest ground the catalog draws, a fifth of a point
under the thirteenth's olive, and the lightness is what buys the berth rather than
a preference about lightness: a bronze at the umber's own L\* 14.4 reads 9 or 10
from it whatever its hue, because eleven of the catalog's thirteen distinct grounds
sit under L\* 24 and a colour put inside that band has nowhere to stand. It is a colour and not a neutral, at a chroma of 30.0, which makes it the
third most coloured ground here after the indigo the first two sets share at 32.4
and the thirteenth's olive at 30.7. **Neutral or colour, and the figure that
decides it** above carries its row, measured rather than described.

**The accent is a cobalt at a hue of 274**, set in the 43 degree arc between the
sixth's azure at 257 and the eighth's periwinkle at 300, which was the widest arc
of the thirteen accents that is not a pink - the guide keeps bright pinks out of
an accent, which rules out the 45 degrees between the thirteenth's orchid and the
ninth's rose. At 24.50 by CIE76 from the azure and 24.52 from the periwinkle it
clears the 22.73 between the fourth's cyan and the twelfth's jade that is the
closest any two accents here stand, and it is the only accent in the catalog
placed level between its two neighbours to within 0.02. At a chroma of 55.7 it is
the fifth most saturated accent here, after the tenth's tangerine at 71.0, the
recorded green at 61.6, the seventh's citron at 59.7 and the third's amber at
58.0. The cobalt rail is the one coloured column of each sheet, and the cobalt
divider and the pair of bars flanking the title carry it across. The display ink
on paper takes the ground's cast.

**The substitution is live here as in every palette before it.** The cobalt
reaches 2.79:1 on the paper, under both floors, so on white it carries fills and
nothing a reader has to read. `#0078D3` is the same cobalt darkened until it
clears the text floor, at 4.54:1, and it is darkened rather than re-chosen: at a
chroma of 54.9 it keeps the accent's own saturation to within 0.8 of a point and
its hue to within 3 degrees, instead of arriving as a navy.

The six inks of the code panel, each measured on the `#5F3519` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#FFEEE5` | 9.26:1 |
| `comment` | `#CBAD9C` | 4.97:1 |
| `identifier` | `#98E6A6` | 7.07:1 |
| `string` | `#4AE2CF` | 6.50:1 |
| `keyword` | `#7DC8FF` | 5.76:1 |
| `number` | `#AFB3FF` | 5.33:1 |

`plain` and `comment` are the ground's own hue, lightened to near paper and to
three quarters of the way there, so the panel reads as one surface; `plain` is
not `#FFFFFF`, for the reason no composed set's is - a long listing set in pure
white on a dark ground haloes.

**The four coloured inks are two pairs of two, and each of the two pairs a reader
confuses straddles the gap between them rather than sitting inside one.** This is
the palette's own constraint and it is the subject read into the panel: a sheet
about two trees is drawn in two families. Each family is 36 degrees wide and the
two sit 73 degrees apart - `identifier` and `string` take 147 and 183, a mint and
an aqua, and `keyword` and `number` take 256 and 292, a sky and a periwinkle,
bracketing the accent's own 274 by 18 degrees either side. So `identifier`
against `keyword` and `string` against `number` come out 109 degrees apart each,
which are the two readings that sit side by side in a listing, while the two that
share a family are the two that never do. The thirteenth spread its four at equal
steps across one arc and got 87 degrees between each confusable pair; this is the
other way of answering the same question, and it buys 22 degrees more on both.

Nothing is in a yellow or a pink, as the guide asks. The six spread over 4.97 to
9.26:1 on a ground that leaves 10.45:1 of headroom to white, so the comment sits
0.47 above the 4.5:1 text floor - the narrowest margin any composed set leaves,
and what a ground at L\* 26.9 costs. The closest pair of the six is `plain`
against `comment` at 23.5 by CIE76.

#### The type scale, and the spacing that sets it

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `followLine` | 1.3125 | 147 | 154 | 0.123 | 18 | 400 |
| `masthead` | 1.375 | 154 | 220 | 0.086 | 13 | 300 |
| `title` | 1.4375 | 161 | 141 | 0.128 | 21 | 400 |

**The three display runs sit a single sixteenth of the anchor apart at every
step, which is the tightest head the catalog draws without levelling two runs
outright.** The title is at 161, the wordmark at 154 and the follow line at 147,
so the three are 7 px apart twice over, and 7 px is a sixteenth of the 112 px
anchor - the finest division any scale here steps by.

That is the treatment, and it is a spacing rather than an ordering or a tie
because both of those questions are closed. The twelfth closed the ordering: all
six orderings of the three display runs had been drawn by then, and all three
pairings of two had been levelled - the seventh levels its wordmark with its
follow line, the ninth its title with its wordmark, the eleventh its title with
its follow line - and the twelfth took one run out of the display scale
altogether. What was left is how far apart the three stand, and no scale here
steps by a sixteenth twice: the fourth, the eighth and the tenth step by an
eighth twice, the third and the twelfth by a quarter twice, and the thirteenth
steps by a sixteenth once and then by nine of them.

The ordering that leaves is title, wordmark, follow line, which the third
composition also draws. That is the point rather than a repetition: the third
puts a 196 px title over a 168 px wordmark, a 28 px step a reader cannot miss,
and this one puts the same three runs in the same order 7 px apart, where a
reader reads them as one block and has to look to tell which is largest. The
scale spans 112 to 161, which is sixth of the twelve composed spans - the
seventh reaches 140 and the eighth, ninth, tenth and eleventh reach 154, while
six reach 168 or more - so this head is neither the quietest nor the loudest.
What sets it apart is that its three display runs are packed into the top 14 px
of a 49 px span.

`subtitle` is written down at a sixteenth of the anchor above the lead-in, 119
px, as the fourth's, the eleventh's, the twelfth's and the thirteenth's are. It
is not part of the treatment: the twelfth's record states that a composition
drawn after 2026.12.21 starts with the sheet's own subtitle told from the
standing lead-in, and the span and the steps above are the four display roles
rather than the five.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 9 | two given to the heading band |
| Heading band | 14 steps | 16 | the two the masthead gave |
| Code band | 42 steps | 42 | unmoved |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 7 | two taken from the panel |
| Panel column | 64 steps | 62 | the two the rail took |
| Right margin | 6 steps | 6 | unmoved |

**The code field is the artwork's own forty-two steps, and the head pays for
itself.** Every composed set before this one settles its head by spending the
field or by giving to it: eight of the eleven move the code band, to 43, 45 or 46
where the head gives and to 40 where it takes. This one trades inside the head -
the wordmark comes down 66 px from the artwork's own cap, the band holding it
comes down two steps, and the heading band takes both - so the panel is drawn on
exactly the field the artwork drew. Only the fifth, the seventh and the twelfth
of the composed sets can also say that, and none of those reaches sixteen steps
of head.

**Sixteen steps is the deepest heading band the catalog draws**, and it is what a
161 px title with the recorded paper under its subtitle asks for: the stack
reaches 622.73 px from its own ink top, descender included, and sits two and a
half steps into the band, so 742.73 px are spoken for. Fifteen steps are 720 and
sixteen are 768.

**The rail is two steps wider, and that is the set read in the one column a sheet
draws in colour.** Seven steps is wider than eleven of the thirteen rails drawn
before it, which the fourth also draws and only the eighth's eight exceeds, and
these three sheets are about a boundary: the shadow root
is a line a page cannot see through, and the sheet that teaches it draws its own
boundary wider than any sheet beside it. The two steps come out of the panel, so
the columns total the artwork's 75 either way, as the bands do.

#### The bars flanking the title, a direction at the artwork's own weight

45 px over 24 px, a difference of 21 px, which is a direction by the floor **The
bars flanking the title, and what a pair has to differ by** above derives - and
it is the one direction at this pair of weights nothing here has drawn. The
artwork draws 45 over 20 and the seventh draws the artwork's, the twelfth draws
20 over 45, the ninth 20 over 36 and the tenth 36 over 20; the remaining
heavy-over-medium reading was free. It is read against a head whose three runs
are a hair apart: the bars are the one part of this head that states an order, so
they state it plainly.

Six and a half steps long, which nothing here draws: the artwork's own is nine,
which the fourth draws too; the thirteenth's is three and a half, the twelfth's
four and a half, the fifth's four, the third's five, the eleventh's five and a
half, the sixth's, the seventh's and the ninth's six, the tenth's seven and the
eighth's eight. The
measure is the canvas less a bar and a gutter either side, so this one leaves
**2784 px**, which is 17.29 times the 161 px title cap where the artwork's 2544
is 18.04 times its 141. That is the third tightest ratio here, after the third's
14.94 and the sixth's 15.56.

#### The display stack, and the descender each gap clears

The stack is placed two and a half steps into the band, which leaves the upper
bar three quarters of a step of paper under the masthead - the figure **The paper
over the upper bar, set by set** above asks a composition for, and one no set
here draws - and 39 px between that bar's underside and the title's ink.

| Run | Ink top | Cap | Baseline | Gap below |
| --- | --- | --- | --- | --- |
| Title | 552 | 161 | 713 | 92.49 |
| Subtitle | 805.49 | 119 | 924.49 | 104.13 |
| Lead-in | 1028.61 | 112 | 1140.61 | - |

The lead-in's own descender reaches 1174.73 against a band foot at 1200, so the
clearance is 25.27 px - roomier than the third composition's 16.95 and tighter
than the eighth's 31.16.

**Two and a half steps is what the upper bar costs rather than a figure chosen
for its own sake.** A 45 px bar set three quarters of a step into the band has its
underside at 513 px, where a 20 px bar's would be at 488, so the title's ink
cannot start where a composition with thin bars starts it: at the step and a half
the third and the eleventh take, the title's ink would have begun at 504 and
inside the bar.

The two gaps are 43.45 px of clear paper under the title and 67.88 px under the
subtitle, a ratio of 1.56 to 1, so the sheet's own two runs sit nearer each other
than the catalog's standing line sits to them. 67.88 px is the fourth's, the
eleventh's, the twelfth's and the thirteenth's own figure, because the subtitle
is at their cap.

#### The masthead lockup, which the band's own arithmetic centres

The lockup starts two steps down, which centres it to within 2 px in a 432 px
band: a 242 px lockup leaves 190 px of paper to divide, 96 above and 94 below.
The figure is read off the band rather than borrowed, and the lockup's height is
the logo slot's rather than the wordmark's cap - which is why a masthead set 66 px
below the artwork's own still places by the same sum.

**The follow line is the one display run here at a cap the artwork's own inset
already fits, so nothing beside it moves.** At 147 px the line is drawn at the cap
the scale names inside the 2736 px its region leaves; at the artwork's own 154 it
would step itself down to 150 to fit, which is the run giving way rather than the
composition placing it, and that is the figure every composition with a 154 px
follow line has had to buy with a narrower inset - the eleventh's three steps,
the fourth's and the eighth's four, the tenth's four and a half. Here the mark
square keeps the artwork's 288 px and the paper beside it keeps the artwork's
six steps. Its ink
top is derived from the artwork's baseline and this composition's cap rather than
carried over, because `baseline` is `inkTop + cap`: a run at 147 under a baseline
drawn for 154 starts its ink 7 px lower. The footer slot comes out at the
recorded 3312 px, because this composition keeps the artwork's six step right
margin.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 72 to 144 | 1.5 to 3 |
| The leftmost code line's inset | 85 to 414 px | 96 to 168 | 2 to 3.5 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**The top padding is given a step and a half of freedom, level in width with the
thirteenth's and the widest window any composed set leaves, and set a half step
higher in the recorded range.** A forty-two step field on a 62 step panel column
holds its listing in fewer, longer rows than a 64 step one does, so the padding
has to reach down for a twenty-two row listing and up for a nineteen row one,
and the extra half step at the top is where that room comes from. The left inset
runs from two steps to three and a half, which is what a panel two steps narrower
wants: the thirteenth's three to four would spend 192 px of a 2976 px panel on
paper before the first glyph, where three and a half steps spend 168. The line spacing is every other composed set's, which is not a choice -
the recorded range is 56 to 116 px, so the only bounds that are whole half steps
inside it are 1.5 and 2.

Measured by composing a probe document at every length from fourteen rows to
thirty-two, at twelve seeds each, and reading `variation.notes`: the window every
seed composes clean is **19 to 22 rows**. At eighteen the 85% fill floor is out of
reach at every seed, from twenty-three it is missed at some of them, and at
twenty-seven the lines fall under the 72 px spacing floor at all of them. Four
rows is the narrowest window any composed set has - read the same way, at twelve
seeds, the thirteenth's is six rows where its own record states seven - and it is
the price of a sixteen step head on an unmoved field: the room the heading band
took came from the masthead rather than from the panel, so the panel's own
arithmetic is the artwork's while the head above it is not.

The set is written at **22 rows each**, where the thirteenth's run 22 to 24 and
the twelfth's 22 to 25. Measured on 2026.12.30, the three compose at 79.79 to
82.19 px of spacing - a span of 2.40 px against the half step the set-wide check
allows - and 0.855 to 0.881 of fill, with every title at 161, every subtitle at
119, and no display run stepped down.

### html-css-workers: sage on garnet, the head opening as it descends

The three **Workers and Channels** sheets of the `html-css` category - the
fifteenth composition, and the fourth drawn for this category. The subject is
what the composition is drawn around. These three are about what crosses between
two execution contexts: a dedicated worker reached by `postMessage`,
`structuredClone` and the handful of values it refuses, and a `BroadcastChannel`
that carries one message to every context listening on a name. The thing a
reader has to hold is that nothing crosses as itself - a message arrives as a
copy, and the number of contexts it arrives in is the page's to decide - which
is why this head is drawn as a widening rather than as a hierarchy.

**One batch, one set, one subject.** Six of the fourteen sets before it span
more than one subject, because a set is the batch a run makes and not the
heading the work was queued under. These three were queued as one subject and
drawn in one run, so the two readings agree here and the set is both.

#### The palette, and the ratio each pairing is drawn at

Chosen with the `html-css-style-color-guide` skill alongside `graphic-designer`,
against the published site's tokens and the fourteen sets already drawn, and
measured by `assertReadable` before a sheet composes.

| Role | Colour | On | Reaches |
| --- | --- | --- | --- |
| `navy`, the ground and the ink on paper | `#652340` | `#FFFFFF` | 11.24:1 |
| `white`, the paper | `#FFFFFF` | `#652340` | 11.24:1 |
| `green`, the accent | `#9C9E67` | `#FFFFFF` | 2.80:1 |
| `greenOnWhite`, the substitution | `#777A45` | `#FFFFFF` | 4.51:1 |
| `heading`, display type on paper | `#3D3135` | `#FFFFFF` | 12.43:1 |

**The catalog's first garnet, and it takes the widest arc the fourteen grounds
leave.** They sit at 23, 57, 78, 112, 150, 194, 227, 249, 279, 281, 296, 296,
297 and 330 degrees, so the widest arc of them is the 53 that crosses zero,
between the plum of the eleventh at 330 and the oxblood of the twelfth at 23.
This takes a hue of 355, 25 degrees from the plum and 28 from the oxblood.

**It is placed by CIE76 as well as by degrees**: 17.88 from the oxblood and
17.89 from the plum, which is the fourth widest berth any ground here keeps from
its own nearest neighbour, after the thirteenth's 22.98, the eighth's 19.57 and
the fourteenth's 19.41. It also moves one of those readings, as the fourteenth
moved the eighth's: the oxblood's nearest neighbour was the bronze at 19.41 and
is now this ground at 17.88.

At a chroma of 32.9 **it is the most coloured ground the catalog draws**, above
the indigo the first two sets share at 32.4, the thirteenth's olive at 30.7 and
the fourteenth's bronze at 30.0 - so the last column of **Neutral or colour, and
the figure that decides it** above reads 32.93 on this row, the largest figure
in it. At L\* 24.8 it is the third lightest, two points under the bronze, and
the lightness is again what buys the berth: eleven of the catalog's fourteen
distinct grounds sit under L\* 24, and a colour placed inside that band has
nowhere to stand.

**The guide's ground rule, read for a red.** The guide keeps every hot colour,
pink and purple off a ground, and a hue of 355 is a red, so the rule binds this
ground as it bound the eighth's umber and the twelfth's oxblood. It is not held
as far down as either: the umber sits at a sixth of full saturation and the
oxblood a little under a quarter, and this sits at a third, which is the same
figure that makes it the most coloured ground here. What answers the rule in its
place is the measurement. Nothing drawn on the garnet falls under a floor - the
paper reaches 11.24:1, the display ink on paper 12.43:1, and the six panel inks
5.43:1 to 9.62:1 - and the 60-30-10 split is the one the eighth and the twelfth
already record rather than the one the guide describes: a cool accent on a warm
ground, not a hot accent on a cool one, and the sage is the third of them. **A
colour on the site is chosen with the colour guide, then measured** above names
the case the guide sets its own preferences aside for, a design specification,
and the standing rule that no set repeats the design before it is that
specification here. The room the catalog had left was in the red and nowhere
else: all 53 degrees of the widest arc the fourteen grounds leave cross it.

**The accent is a sage at a hue of 109**, and it keeps **36.36 by CIE76 from the
seventh's citron and 36.40 from the twelfth's jade**, which is the widest berth
any accent in the catalog keeps from its own nearest neighbour - eight points
clear of the next, the tenth's tangerine at 28.09, and over half as far again
as the 22.73 between the fourth's cyan and the twelfth's jade that is the
closest any two accents here stand.

**That berth is why the arc was chosen by colour rather than by degrees, and the
arithmetic is worth keeping.** The widest arc of degrees the fourteen accents
leave that is not a pink - the guide keeps bright pinks out of an accent - is
the 45 between the eleventh's teal at 212 and the sixth's azure at 257, and
nothing placeable in it keeps a berth at all. Searched over sRGB inside the
catalog's own accent bounds, a lightness of L\* 60 to 85 and a chroma of 26 to
71, the best that arc holds is 24.14 and at a hue of 253 the best falls to
16.55, under the closest pair the catalog already has. The 43 degrees between
the seventh's citron at 98 and the recorded green at 141 is the third widest arc
in degrees and the widest in colour: its own best is 38.83, at a hue of 105, and
the sage reaches 36.36 of that while clearing the substitution below. **So a
hue arc is a proxy and a CIE76 berth is the reading**, and the two part company
wherever the gamut collapses toward grey at the accent's own lightness.

At a chroma of 30.1 the sage is the second least saturated accent here, after
the eleventh's teal at 26.0, which is the other half of the same decision: the
colour is placed where the gamut is widest and is not pushed to the edge of it.
The sage rail is the one coloured column of each sheet, and the sage divider and
the pair of bars flanking the title carry it across. The display ink on paper
takes the ground's cast.

**The substitution is live here as in every palette before it.** The sage
reaches 2.80:1 on the paper, under both floors, so on white it carries fills and
nothing a reader has to read. `#777A45` is the same sage darkened until it
clears the text floor, at 4.51:1, and it is darkened rather than re-chosen: at a
chroma of 30.2 it keeps the accent's own saturation to within a tenth of a point
and its hue to within three tenths of a degree.

The six inks of the code panel, each measured on the `#652340` ground:

| Role | Colour | Reaches |
| --- | --- | --- |
| `plain` | `#FDE8EF` | 9.62:1 |
| `comment` | `#CEABB7` | 5.43:1 |
| `identifier` | `#AFDC8E` | 7.20:1 |
| `keyword` | `#D0AAF8` | 5.78:1 |
| `string` | `#24D7F5` | 6.49:1 |
| `number` | `#FFA189` | 5.73:1 |

`plain` and `comment` are the ground's own hue at 354.5 and 354.7 against its
355, lightened to near paper and to three quarters of the way there, so the
panel reads as one surface; `plain` is not `#FFFFFF`, for the reason no composed
set's is - a long listing set in pure white on a dark ground haloes.

**The four coloured inks are a right-angled cross, and the two pairs a reader
confuses are its two diameters.** They take 130.1, 220.0, 310.2 and 40.0 - a
mint, an aqua, a lilac and a salmon, at 90 degrees from each other all the way
round - so `identifier` against `keyword` and `string` against `number`, which
are the two readings that sit side by side in a listing, come out **180 degrees
apart each**, which is the widest the wheel allows. The thirteenth spread its
four at equal steps across one arc and got 87 degrees between each confusable
pair, and the fourteenth drew two families of two and got 109; this is the
third answer to the same question and it is the last one, because 180 is the
maximum and the cross is the only arrangement of four that reaches it on both
pairs at once.

That arrangement is the subject read into the panel, as the fourteenth's two
families were: a sheet about what crosses between two contexts sets the pairs a
reader has to tell apart as far apart as they go. None of the four is in a
yellow or a pink, as the guide asks - the salmon at 40.0 is the reading the
thirteenth's `number` also takes. `plain` and `comment` are in the pink band by
hue, because they are this ground's own hue lightened and this ground is a
garnet, and they are held there at a chroma of 8.34 and 14.74 against the
bright pink the guide bars - a tint of the ground read back onto it, which is
what those two roles are in every composed set. The six spread over 5.43 to
9.62:1 on a ground that leaves 11.24:1 of headroom to white, so the comment sits
0.93 above the 4.5:1 text floor, where the fourteenth's leaves 0.47 and the
thirteenth's 0.49. The closest pair of the six is `plain` against `comment` at
21.46 by CIE76.

#### The type scale, and the spacing that opens as it descends

| Role | Factor | Cap | Recorded cap | Stem share | Stem | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| `leadIn` | 1 | 112 | 112 | 0.125 | 14 | 400 |
| `followLine` | 1.1875 | 133 | 154 | 0.123 | 16 | 400 |
| `masthead` | 1.4375 | 161 | 220 | 0.086 | 14 | 300 |
| `title` | 1.5 | 168 | 141 | 0.128 | 22 | 400 |

**Read from the largest display run down, the three steps open: a sixteenth of
the anchor from the title to the wordmark, then four of the same division from
the wordmark to the follow line.** The title is at 168, the wordmark at 161 and
the follow line at 133, so the two gaps are 7 px and 28 px, and 7 px is a
sixteenth of the 112 px anchor where 28 is a quarter of it.

That is the treatment, and it is the other reading of the question the
fourteenth left open. The twelfth closed the ordering - all six orderings of the
three display runs had been drawn by then, all three pairings of two had been
levelled, and the twelfth took one run out of the display scale altogether - and
the fourteenth answered *how far apart* with a sixteenth twice over. What was
left is whether the distance is the same at both steps, and **no composition
here opens as it descends without levelling two of its runs**. Five narrow: the
recorded head at 66 then 13, the fifth at 70 then 28, the sixth at 42 then 14,
the seventh at 14 then nothing, and the thirteenth at 63 then 7. Six step
evenly: the third and the twelfth by a quarter twice, the fourth, the eighth and
the tenth by an eighth twice, the fourteenth by a sixteenth twice. Two open, and
both do it with a gap of nothing at the top - the ninth levels its title with
its wordmark and the eleventh its title with its follow line, which are those
two sets' own treatments. This one opens with none of the three level.

The ordering that leaves is title, wordmark, follow line, which the third and
the fourteenth also draw, and that is not a repetition for the reason the
fourteenth's record gives: the ordering question is closed, so an ordering is
what a spacing is drawn on rather than a claim of its own. The 161 px wordmark
is a cap nothing else in the catalog draws. The scale spans 112 to 168, which
the twelfth also spans and only the third's 196 and the sixth's 182 reach past,
so this head is loud where the fourteenth's was neither loud nor quiet - and the
35 px between its largest run and its smallest display run is read by a reader
as one step and then a clear drop, rather than as the fourteenth's single block.

`subtitle` is written down at a sixteenth of the anchor above the lead-in, 119
px, as the fourth's, the eleventh's, the twelfth's, the thirteenth's and the
fourteenth's are. It is not part of the treatment: the twelfth's record states
that a composition drawn after 2026.12.21 starts with the sheet's own subtitle
told from the standing lead-in, and the span and the steps above are the four
display roles rather than the five.

#### The grid, and the steps it conserves

| Moved | Recorded | Here | Where the steps went |
| --- | --- | --- | --- |
| Masthead band | 11 steps | 10 | one given to the heading band |
| Heading band | 14 steps | 16 | one from the masthead and one from the field |
| Code band | 42 steps | 41 | one given to the heading band |
| Divider band | 1 step | 1 | unmoved |
| Footer band | 7 steps | 7 | unmoved |
| Spine column | 5 steps | 2 | three given away |
| Panel column | 64 steps | 66 | two of the rail's three |
| Right margin | 6 steps | 7 | the rail's third |

**The head is paid for from both sides, which no composition before it does.**
Eight of the eleven composed sets before the fourteenth settle the head by
moving the code band alone - to 43, 45 or 46 where the head gives and to 40
where it takes - and the fourteenth settles it inside the head by taking two
steps from the masthead and leaving the field alone. This one takes one step
from each. The masthead can give one because its wordmark is drawn at 161 px
where the artwork's is 220, and the field can give one because the panel under
it is two steps wider, so the row a listing is set on is longer and the listing
needs fewer of them. At 41 steps the field is the narrowest in the catalog but
one, and only the thirteenth's 40 is narrower.

**Sixteen steps is level with the fourteenth's, the deepest heading band the
catalog draws**, and it is what a 168 px title with the recorded paper under its
subtitle asks for: the stack reaches 633.75 px from its own ink top, descender
included, and sits two and a quarter steps into the band, so 741.75 px are
spoken for. Fifteen steps are 720 and sixteen are 768.

**The rail is three steps narrower, which is the narrowest column in the catalog
and the set read in the one column a sheet draws in colour.** Two steps is 96 px,
where the third's three is the next narrowest and the eighth's eight the widest,
and these three sheets are about a channel rather than a region: a worker is
reached by a name and a message and holds no part of the page, so the sheet that
teaches it draws its coloured column as a channel beside the listing instead of
a band under the title. Two of the three steps go to the panel and the third to
the right margin, which is seven steps here and six in every other composition
but the third's five - **the widest right margin the catalog draws**. The margin
takes one because the footer strip is placed from the mark square rather than
from that margin, so widening it moves nothing the brand owns and gives the
longest rows in the catalog somewhere to stop. The columns total the artwork's
75 either way, as the bands do.

#### The bars flanking the title, a direction at the floor itself

24 px over 36 px, a difference of 12 px, **which is the floor the rule derives
and the first pair in the catalog drawn at it**. **The bars flanking the title,
and what a pair has to differ by** above works the figure out: a quarter step is
the finest division of the grid that clears a whole drawn row at the narrowest
width the page draws, so 12 px is the least a pair can differ by and still be a
direction rather than a near-matched pair.

It is also **the one direction here drawn between the two middle weights**. The
catalog draws its bars at four heights - 20 px, which is `FLOORS.accentOnPaper`,
a half step, three quarters of a step, and the artwork's 45 px - and every other
direction has the 20 or the 45 at one end of it: the artwork's 45 over 20, which
the seventh also draws, the ninth's 20 over 36, the tenth's 36 over 20, the
twelfth's 20 over 45 and the fourteenth's 45 over 24. A half step over three
quarters is the pair left, and it is read against a head that opens: the bars
state the same direction the type does, quietly, at the one difference that
still states it.

Four and three quarter steps long, which nothing here draws: the artwork's own
is nine, which the fourth draws too; the thirteenth's is three and a half, the
twelfth's four and a half, the fifth's four, the third's five, the eleventh's
five and a half, the sixth's, the seventh's and the ninth's six, the
fourteenth's six and a half, the tenth's seven and the eighth's eight. The
measure is the canvas less a bar and a gutter either side, so this one leaves
**2952 px**, the fourth widest measure here, which is 17.57 times the 168 px
title cap where the artwork's 2544 is 18.04 times its 141. That is the fourth
tightest ratio, after the third's 14.94, the sixth's 15.56 and the fourteenth's
17.29.

#### The display stack, and the descender each gap clears

The stack is placed two and a quarter steps into the band, which leaves the
upper bar **a step and a quarter of paper** under the masthead - the figure
**The paper over the upper bar, set by set** above asks a composition for, and
the deepest any set here leaves - and 24 px between that bar's underside and the
title's ink.

| Run | Ink top | Cap | Baseline | Gap below |
| --- | --- | --- | --- | --- |
| Title | 588 | 168 | 756 | 96.51 |
| Subtitle | 852.51 | 119 | 971.51 | 104.13 |
| Lead-in | 1075.64 | 112 | 1187.64 | - |

The lead-in's own descender reaches 1221.75 against a band foot at 1248, so the
clearance is 26.25 px - roomier than the fourteenth's 25.27 and tighter than the
eighth's 31.16.

**A step and a quarter of paper is what a light upper bar can afford, and it is
the other half of the bars' direction.** A 24 px bar set that far into the band
has its underside at 564, where a 45 px bar at the same inset would reach 585
and leave the title's ink 3 px of air - and the fourteenth's 45 px bar sits at
three quarters of a step with its underside at 513. So the lighter of the two
weights is what buys the paper, and the paper is what a reader sees first: this
is deeper than the whole step **The paper over the upper bar, set by set**
measures at 11 rows at the wide layout and 4 at the phone, which is the deepest
figure that table carries.

The two gaps are 45.34 px of clear paper under the title and 67.88 px under the
subtitle, a ratio of 1.50 to 1, so the sheet's own two runs sit nearer each
other than the catalog's standing line sits to them. 67.88 px is the fourth's,
the eleventh's, the twelfth's, the thirteenth's and the fourteenth's own figure,
because the subtitle is at their cap.

#### The masthead lockup, which the band's own arithmetic centres

The lockup starts two and a half steps down, which centres it to within 2 px in
a 480 px band: a 242 px lockup leaves 238 px of paper to divide, 120 above and
118 below. The figure is read off the band rather than borrowed, and the
lockup's height is the logo slot's rather than the wordmark's cap - which is why
a masthead set 59 px under the artwork's own still places by the same sum.

**The follow line is drawn under the artwork's cap rather than at it, so nothing
beside it moves.** At 133 px the line is 21 px under the artwork's own cap, so it
draws inside the 2736 px its region leaves with room to spare; at 154 a
composition has to buy the fit with a narrower inset - the eleventh's three steps, the fourth's and the eighth's four,
the tenth's four and a half - and at the fourteenth's 147 it fits at the
artwork's six steps with nothing to spare. Here the mark square keeps the
artwork's 288 px and the paper beside it keeps the artwork's six steps, and the
line starts at 576 px with room left. Its ink top is derived from the artwork's
baseline and this composition's cap rather than carried over, because `baseline`
is `inkTop + cap`: a run at 133 under a baseline drawn for 154 starts its ink
21 px lower, at 3346. The footer slot comes out at the recorded 3312 px even
though this is the first composition whose right margin is not the artwork's
six steps, because the slot is the strip's own aspect rounded down to the step
and is measured from the mark square - which is the reason the margin was the
column free to take the rail's third step.

#### The panel's freedom, narrowed

| What varies | Recorded range | Here | In steps |
| --- | --- | --- | --- |
| The code panel's top padding | 37 to 152 px | 48 to 144 | 1 to 3 |
| The leftmost code line's inset | 85 to 414 px | 120 to 192 | 2.5 to 4 |
| The code line spacing | 56 to 116 px | 72 to 96 | 1.5 to 2 |

**The top padding is given two whole steps of freedom, the widest window any
composed set leaves and the only one of its bounds no set already draws.** A
forty-one step field under a 66 step panel column is the shortest field in the
catalog but one and the widest column but one, after the third's 67 steps, so a
listing's height varies more with its length here than it does under a field
with rows to spare: the padding has to reach right down for a twenty-four row
listing and right up for an eighteen row one, and two steps is what that costs. The thirteenth's step and a half and the fourteenth's are the
next widest, and no composed set draws a window from one step to three.

The left inset runs from two and a half steps to four, which is what the
narrowest rail in the catalog wants: the panel starts 96 px from the trim, so a
two and a half step inset already puts the first glyph at 216 px, nearer the
page's edge than any set here puts one, where the third's 240 is the next
nearest and the eighth's 480 the furthest. Four steps is the thirteenth's upper
bound and 192 px of a 3168 px panel, so the widest this window opens still
spends under a sixteenth of the row on paper. The
line spacing is every other composed set's, which is not a choice - the recorded
range is 56 to 116 px, so the only bounds that are whole half steps inside it
are 1.5 and 2.

Measured by composing a probe document at every length from fourteen rows to
thirty-two, at twelve seeds each, and reading `variation.notes`: the window
every seed composes clean is **18 to 24 rows**. Below eighteen the 85% fill
floor is out of reach at every seed, from twenty-five the lines fall under the
72 px spacing floor at some of them - seven of the twelve at twenty-five and ten
at twenty-six - and from twenty-seven at all of them. Seven rows is the widest
of the three windows measured this way, where the fourteenth's is four and the
thirteenth's six, and it is what the two steps of padding buy: a field that can
place its listing anywhere in two steps fits more lengths than one that cannot.

The set is written at **22 rows each**, where the fourteenth's are 22, the
thirteenth's run 22 to 24 and the twelfth's 22 to 25. Measured on 2027.01.01,
the three compose at 77.42 to 80.75 px of spacing - a span of 3.33 px against
the half step the set-wide check allows - and 0.851 to 0.887 of fill, with every
title at 168, every subtitle at 119, and no display run stepped down.

### Composition shapes

A composition record may name a **shape**: the text regions it draws beside
the code panel, as `shape`. A document carries the data those regions draw, as
`infoList`, `infoParagraph`, `openingParagraph` and `footnotes`, the way the
record has a code band and the document has code. Four shapes are recorded, all
measured in the recorded composition, which is the reference each is composed in
under the ids `shape-a` to `shape-d`. The eight documents under
`fixtures/shapes/`, each shape on each side, are what each is held by. One set
is drawn in a shape: `markdown-writing`, in shape C with its regions set as
Markdown, the first set of the `markdown` category.

| Shape | Regions | What it draws |
| --- | --- | --- |
| A | info list | A list column on the rail's side, padded a step on every side by the rail's colour |
| B | info list, additional paragraph | A, and a paragraph band under the panel, padded by the rail's colour too |
| C | info list, opening paragraph, footnotes | An opening paragraph under the lead-in, footnotes under the panel, and the list as a column the full height under the masthead |
| D | none | The masthead lockup with its mark first, and the footer's mark square on the rail's side |

**The list.** Its box is 17 steps, 816 px, and the rail pads it by one step, so
the rail's column is 19 steps, 912 px, where the recorded column is 5, and the
panel gives up the 14 steps: 2400 px against the recorded 3072. The box starts
level with the panel at row 1200 and stops a step above the divider, 1968 px
tall, and the rail's own bleed above the panel shows above it. Items are set
in the heading ink on the paper, a square marker in the same ink before each,
at the lead-in's role stepped down to fit: one cap for every item, the largest
at which every item takes at most two lines and the list fits the box, and
never under the display floor. The fixtures set their four items as eight lines
at a 60 px cap, `#414143` on `#FFFFFF` at 10.18:1.

**The paragraph.** Its band is 10 steps, 480 px, taken off the foot of the code
band, so the panel ends 480 px higher and the rail's column runs on past it to
the divider. The band is the rail's colour; the paper inside it meets the rail's
column on the side toward the rail and keeps a step's pad on the other three,
2352 by 384 px, and its text sits a step in from the paper's sides and half a
step in from its top and bottom. The fixtures set the paragraph as three lines at
a 62 px cap, in the same ink on the same paper.

**A region a document leaves empty collapses, and the panel takes the room.** A
shape A document with no `infoList` composes the recorded grid exactly, and a
shape B document with a paragraph and no list draws the band under a panel at
the recorded width. **A document carrying data its composition has no region
for is refused**, with a message naming the composition and the shapes that
would draw it, rather than composed without the data.

**The rail's side decides the regions'.** Both regions are placed against the
divisions, so a right-hand sheet reflects them with the columns: the list
column at the right trim, and the paragraph's paper meeting the rail's column
on the right. A pair of fixtures differs only in `rail`, and the right-hand
sheet of each is the left-hand one reflected, box for box.

**Shape C runs the list the full height.** The column is the same 19 steps, but
it starts at the foot of the masthead, row 528, and runs to the divider, 2688 px,
with the list's paper a step in from it on every side: 816 by 2592 px from row
576. The title band then shares the canvas with the column, so it gives up the
column's side: the two bars there are not drawn, because the column frames the
band on that side, and the title and the subtitle are set between the column and
the far bars, a gutter clear of each - a 2064 px measure centred at 2040 on a
left-hand sheet, where the recorded band's is 2544 centred on the canvas.

The opening paragraph takes an 8 step band, 384 px, off the top of the code band
and the footnotes a 6 step band, 288 px, off its foot, so the panel runs from
row 1584 for 1344 px. Both are set on the paper in the panel's column, starting
where the lead-in starts and stopping a step short of the panel's far edge, in
the heading ink. **The footnotes are set at the display floor itself**, the 48
px cap no display run may go under, rather than fitted down from the lead-in:
they are the least of what a sheet says, and fitted like the rest they set a
short note larger than the paragraph that opens the sheet. Each carries its
number. The fixtures set the title at a 141 px cap and the subtitle at 90, the
opening paragraph as three lines at 62, the list as eight lines at 60, the code
at 50 and the two footnotes at 48, which is the order a reader is meant to take
them in.

**Shape D changes two things and draws no new region.** The masthead's lockup
sets the mark first and the wordmark after it, about the same centre: with the
mark placed, the fixtures start the lockup at 495 px either way round, the mark
there and the wordmark at 1252, where the recorded lockup has the wordmark at
495 and the mark at 2653. And the footer's mark square takes the rail's side.
On a left-hand sheet that is where the recorded footer has it, and the brand
strip is placed as it always is; on a right-hand sheet the square sits at the
right trim, 3312 to 3600, and the follow line is reflected beside it from 288.
**The strip is not placed there**, because its mark is baked into the raster's
left end and a reflected raster would reverse its words, so a right-hand shape D
sheet draws its footer, and the composition says so in its notes.

**The rule, for a new language category.** The first set of a new language
category draws from these four shapes, adding design and data elements as it
needs them. Each later set in that category applies the element changes: the
rail's side, the list's side, the masthead's order and the mark's side. A later
set is then the category's first set with those four turned, rather than a
design that starts again, which is what keeps a category reading as one while
each of its sets reads as its own. The six sets drawn before the shapes predate
them, and none of them is a new category's first set; `markdown-writing` is,
and it is drawn in shape C. The `markdown` category's next set applies the
four element changes to it.

#### Markdown regions

**A shape's regions may be set as Markdown.** A composition record says so
through its shape, `shaped(record, name, { markdown: true })`, and every text
region the shape has is then set as napkin-sketch's Markdown Flow: headings,
emphasis, lists, inline code, code blocks and tables, drawn whole by
`drawMarkdown` at the region's width and placed in the region as a vector, the
way the masthead mark is placed. The words stay text. It is the composition's
choice, recorded the way the shape is, so a composition that does not make it
draws its regions exactly as before: every catalog sheet and the eight plain
fixtures compose byte for byte as they did. Shape D has no text region, so it
has none to set as Markdown. The references are `shape-a-markdown` to
`shape-c-markdown`, held by the six fixtures `fixtures/shapes/shape-*-markdown.*.json`.
In such a composition the info list may also be one Markdown text rather than
items, and a composition whose regions are plain refuses that by name.

**Fitted like a plain region.** The page is given the region's width and no
height, so Markdown Flow sets the page's height to the text, and the size steps
down from the lead-in's role until that height fits the region, never under the
48 px display floor. Footnotes start at the floor, as plain footnotes do. A list
given as items keeps the plain list's rule, at most two lines an item, held by
setting each item on its own page against an item of exactly two lines; without
it the fit fills the column by setting short items large, three lines each and
as loud as the subtitle. A region still over at the floor is reported and not
placed, since a placed drawing is not clipped. The fixtures set shape A's items
at a 58 px cap, B's paragraph at 61, and C's opening at 64, its list at 52 and
its footnotes at 48, the order a reader takes them in, as in the plain fixtures.
C's list is one Markdown text: two headings, a list, a code block and a table.
Markdown Flow's own line spacing is 1.25 of the size, against 1.45 for a plain
region, and it sets no extra gap between items.

**Measured in the sheet's face.** Markdown Flow breaks lines with the measure it
is handed and places each styled run of a line at the width of the run before
it, so the measure is the sheet's own: the committed advances and pairs, and,
for the bold weight its headings and strong runs are set in, a bold table read
the same way in Chromium, `SHEET_BOLD_FACE`, 95 advances and 93 pairs. Bold sets
a heading 5% to 9% wider than regular on this stack, and a run of narrow letters
up to 19%, so a strong run measured at the regular advances would leave that gap
after it. Italic advances equal the
upright ones. A line's ascent is its em box above the baseline, 0.781 of the
size, so the first line's round letters do not rise past the page's top. Drawn
in Chromium, two runs of one line meet within 0.14 px of where the face put the
second, across the six fixtures.

**The inks are the theme's**, so a palette moves Markdown the way it moves
everything else:

| Markdown ink | Theme role | Recorded value | Measured |
| --- | --- | --- | --- |
| Text, headings, quotes | `heading` | `#414143` | 10.18:1 on `#FFFFFF` |
| Inline code, list markers, links | `greenOnWhite` | `#2E7534` | 5.66:1 on `#FFFFFF` |
| The rule under headings 1 and 2 | `green` | `#4DAE51` | a rule, not text |
| A code block's panel | `navy` | `#000132` | the code panel's ground |
| A code block's characters | `syntax`, by accent role | the six roles | 10.61:1 to 19.99:1 on `#000132` |

**A Markdown list keeps the round marker.** Markdown Flow draws a list's markers
as `•` runs in the inline code ink, and napkin-sketch `1.2.0` has no option for
a square. So a Markdown list is marked with green rounds, which also sets it
apart from a plain list, and a plain list keeps its square. The same ink is why
inline code is the green on the paper rather than the panel's white on a chip:
the markers are drawn in it and have to read on the paper.

**A region waits for Markdown Flow.** It comes from the same entry as the accent
reader, which `prepareAccents` loads. A Markdown region composed before it lands
is not drawn, and the composition notes it; the page redraws the sheet when it
lands, as it does for token colours.

### Where this record is held

`tools/test-set-compositions.mjs` reads this section and
`api/cheatsheet/compositions.mjs` against each other, the way
`tools/test-composition-algorithm.mjs` does for the algorithm above: every
colour, every ratio, every cap, every stem and both step tables are compared, so
a figure edited in one and not the other fails rather than drifts. It also holds
the two rules this section states rather than measures - that every composition
carries the recorded floors, and that a composition drawn after the mechanism
landed is not one an earlier set already used.

It reads each composition's figures **inside that composition's own section**
rather than by heading text alone, and that is not a detail. Two sections here
head their palette table with the same words, so a reader that searched the whole
record for a heading would check the fourth composition's palette against the
third's table and report it correct - a check that passes by reading the wrong
half of the document. The composition's own section is found first, by the id and
title in its heading, and every figure is read within it.

What an engine does with a correct record is a different question, and
`tools/test-set-composition-browser.mjs` is where it is asked: the display runs
drawn in the order the set's own scale sets them, no two of them sharing an inked
column, the clear paper under each of them at the share its record chose, the
footer strip's mark on the trim, and the panel inside the set's own freedom.
Which run leads is the set's to say, so that file reads the ordering off the
scale rather than holding every set to one.

**The paper case is a share and not a distance, and 2026.12.20 is why.** Two runs
can clear every descender between them and still read as one block, which no
collision case can see: the fault *Subtitle Step 1* records was a subtitle and a
standing lead-in 30 px of paper apart, told apart by nothing a reader resolved.
So that case reads the drawn baselines back, divides each gap by the cap above it
and holds the result to one of the artwork's own two clearances - the narrow
0.2699 everywhere, and the wide 0.5704 under the subtitle of a composition that
steps its subtitle above the lead-in and has therefore undertaken to tell the two
apart. Both figures are derived from the recorded composition's own runs rather
than written in the file, and which of the two a set takes is read off its own
caps, so a later set is covered by existing. A composition that keeps the
artwork's baselines rather than building a stack - the two recorded sets and
`markdown-writing` - chose no share at all, and is held to the baselines instead.

It reads two things here that are not figures in a table, and both were added
because figures are all the rest of it reads: every table either side of a
sentence can be right while the sentence is wrong, and nothing reads a sentence.

**The first is the colour a section says the accent draws.** Where a section of
this record names in prose what the accent fills - the rail or spine, the
divider, the rules flanking the title - the word has to be the word for that
section's own accent. A paragraph written by editing another composition's
arrives carrying that composition's word.

**The second is a row count a section states in prose.** Where a composed set's
section states its own count, that count is read back off the `code` length of
the documents the set holds, and so is a count the section attributes to another
set by the order that set was drawn in. A section that states no count is read
for none: not every composed set states its own, so the case asserts a floor on
how many state one rather than taking silence for agreement. A panel's window
and a type scale's span are figures of the same shape, so the claims are read
clause by clause and only the clause making a row claim is read for the
comparison it makes. A **ranking** is not
readable, which is the point of stating figures instead: this section closed
*"the longest of the three"* over a figure that was correct then and is correct
now, and the ranking over it went unread until 2026.11.27, when the fifth set's
record stated all three counts plainly in the next record section and the
document disagreed with itself. A record that wants to compare states the other
set's figure, and a figure is held.

## Graphics

No stock imagery. The cheatsheet sheets are the repository's own content and
their composition is recorded under **The sheets** above; any mark the site
needs beyond them is drawn in SVG or CSS from the palette above.

## The icon

`favicon.ico` is a real ICO carrying three square frames - 16, 32 and 48
pixels - at the sizes browsers ask for. It is derived from `mark.png` and
nothing else.

The derivation, so the icon can be rebuilt from the artwork:

| Step | Value | Why |
| --- | --- | --- |
| Crop | `413x413+2+3` | The artwork carries a 2-3px white export margin. The mark inside it is exactly square, so the crop needs no distortion and no dropped row |
| Bleed | Full | The mark is a filled square, so it fills the frame. A 16px icon cannot spare 12% of its width on a margin that was never part of the mark |
| Filter | Box, in sRGB | Averaging over the source area cannot overshoot, so no halo appears along the N, and it leaves the three sampled colors **exactly** as counted above |
| Frames | 16, 32, 48, 8-bit | Each frame holds under 256 colors, so the palette is lossless and the file is smaller than the artwork it came from |

Two filters were rejected against the table above rather than by eye.
Averaging in linear light washed the navy ground toward grey, because the
white highlight dominates a linear average. Sigmoidal contrast and levels
sharpened the 16px frame, but moved the figure green off `#4CAE50` - to
`#44B549` and `#42B747` - and a palette this document calls sampled cannot
be quietly resampled. Lanczos and an unsharp pass both rang along the
navy edges.

Holding the three sampled colors did not separate the candidates on its own.
Every filter tried reproduces `#000133`, `#4CAE50` and `#FFFFFF` exactly at
16px, apart from Lanczos in linear light, which drops the navy, and the
sigmoidal and levels passes above. Box was chosen on the two rejections
recorded here rather than on the palette.

At 16px the N softens; that is inherent to a 26:1 reduction of a slab
letterform, and what still reads at tab size is the green and navy split
square, which is the mark's strongest signal.
