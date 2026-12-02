# Design Language: markdown

The design language every cheatsheet in the `markdown/` category is drawn to.

It is a **derivation** of `DESIGN_LANGUAGE.md`, as `DESIGN_LANGUAGE-html-css.md`
is: this category has no artwork of its own, so the asset that was measured is
one `tools/compose-language-asset.mjs` composed out of the global record, and
every figure below is what an analyzer read back off that asset. The figures
are therefore the global record's, and they agree with the `html-css` record's
to the hundredth. What is this category's own is under **What this category
adds on top of the global record**.

## How to reproduce every figure here

Three commands, in order. Nothing below was read by eye.

```bash
node tools/compose-language-asset.mjs --category markdown --report
node ai-helper/graphic-designer/skills/design-language/scripts/analyze-media.mjs \
  ".tmp/language-asset/markdown.svg" --colors 12 --markdown
node ai-helper/graphic-designer/skills/design-language/scripts/generate-skill.mjs \
  ".tmp/language-asset/markdown.svg" --to .claude/skills
```

The asset goes to `.tmp/` and the generated skill to `.claude/skills/markdown/`,
both ignored, for the reason the `html-css` record gives: the asset is an input
to a measurement and the skill is derived from this file, so this file is what
is kept.

Measured 2026.12.02, at the asset's full 3600 px size.

## The page

3600 by 3600, square, on the 48 px step.

## Palette

How often the asset references each colour, and how much page each covers,
taken by rendering it. The roles come from the second.

| Colour | Referenced | Covers | Role |
| --- | --- | --- | --- |
| `#000132` | 7.1% | 61.8% | Ground, and the ink on paper |
| `#FFFFFF` | 7.1% | 28.6% | Paper |
| `#4DAE51` | 14.3% | 5.7% | Accent |
| `#414143` | 19.1% | 1.7% | Display type on paper |
| `#B4BEC8` | 38.1% | 0.6% | Comment ink in the code panel |
| `#ADF8B7` | 14.3% | 0.2% | Identifier ink in the code panel |

### The 60-30-10 to hold work against

61.8 / 28.6 / 5.7, ground to paper to accent. A set of this category is drawn
in a composition of its own, with a palette of its own, and holds that palette
to the same shape: the ground and the panel, the paper, and an accent.

## Type

- Family: the sheet face, as `DESIGN_LANGUAGE.md` records it under **The
  faces**.
- Sizes measured: **305.98**, **214.19**, **196.11**, **155.77**, display,
  head, body and caption, as sizes rather than cap heights.

## Strokes and radii

None declared by the asset. A Markdown region draws its own rules and its code
block's rounded panel; those are Markdown Flow's, drawn inside a region, and
recorded under **Markdown regions** in `DESIGN_LANGUAGE.md`.

## Brand slots

| Slot | Region | Box (x, y, w, h) | Page share | How | Confidence |
| --- | --- | --- | --- | --- | --- |
| `logo` | bottom-left | 0, 3264, 288, 336 | 0.8% | named | 0.95 |

The same one slot the global record names, for the same reason.

## What this category adds on top of the global record

### Its sets are drawn in a shape, with Markdown regions

The category is the first drawn after the composition shapes, so its first set
draws from them, per **Composition shapes** in `DESIGN_LANGUAGE.md`: the
`markdown-writing` composition, in shape C with its regions set as Markdown.
Every sheet carries an opening paragraph, a column the full height under the
masthead and footnotes, each a Markdown text drawn by napkin-sketch's Markdown
Flow, so a sheet shows the source in its code panel and the same marks drawn in
its regions. The category's next set applies the four element changes to it.

### The payload is the example, as a `.md` file

Every sheet is `kind: read`, and its payload is a `.md` file holding exactly
the sheet's `code` lines, one to a line. The page shows it as source, which is
what a reader of a Markdown sheet wants beside the sheet: the text to copy.

### How the code panel reads Markdown

The sheets name `language: markdown`, and highlight.js reads the example. Read
off the four sheets on 2026.12.02, it puts a Markdown example into all six
roles, and the four sheets draw every one of them, as every set's sheets have
to draw their palette:

| What | Role |
| --- | --- |
| A heading, a fence and every line inside a fenced block | `number` |
| A list's marker, bulleted, numbered or a task | `identifier` |
| A quote | `comment` |
| A link's text and its address, and an image's | `string` |
| An inline HTML tag, such as `<em>` | `keyword` |
| Prose, emphasis, a table's rows, front matter's keys | `plain` |

**highlight.js reads Markdown, not front matter.** A line of text directly over
a `---` line is a heading in Markdown's own setext form, so the last key of a
front matter block, `draft: false` on the **Front Matter** sheet, is drawn as a
heading in the panel, and the closing `---` as its rule. The panel draws what
the grammar reads, and the sheet's regions say what front matter is.

### The per-line roles of a Markdown example

Every line of a `code` array still declares a `role`, the colour the panel
falls back to where no grammar reads the example. The rule is
`tools/markdown-line-roles.mjs`, and `tools/test-sheet-markdown-roles.mjs`
holds every sheet of the category to it and reads this table against it, so
the table and the rule cannot drift. It reads a line as markup first and as
content second, and carries one state across lines: whether a fence is open.

| Line | Example | Role |
| --- | --- | --- |
| A fence | `` ```js `` | `number` |
| Inside a fence | `const total = 2 + 3;` | `number` |
| A heading | `## A Section` | `number` |
| A rule, front matter's two included | `---` | `number` |
| A table's delimiter row | `\| --- \| ---: \|` | `number` |
| A list item | `- An item` | `identifier` |
| A numbered item | `1. First` | `identifier` |
| A task | `- [x] A task that is done` | `identifier` |
| A quote | `> A quote` | `comment` |
| An HTML comment | `<!-- A comment is not drawn. -->` | `comment` |
| A link | `[A link](https://example.com)` | `string` |
| An image | `![An image](picture.png)` | `string` |
| A link's definition | `[docs]: https://example.com/docs` | `string` |
| A table row | `\| Apples \| 3 \|` | `plain` |
| A front matter key | `title: Weekly Notes` | `plain` |
| Prose | `A word in *emphasis*,` | `plain` |

The rule differs from highlight.js on two kinds of line, and on purpose: an
HTML comment is `comment`, where highlight.js leaves it `plain`, because the
fallback is the record's statement of what a line is; and a front matter key is
`plain` wherever it sits, where highlight.js reads the last one as a heading.

## What the source could not say

- **Nothing about a raster.** The asset is an SVG, so every figure above is a
  declared value rather than an observation.
- **Nothing about Markdown.** The asset draws no Markdown region; the regions
  are measured in `DESIGN_LANGUAGE.md` under **Markdown regions**, off the
  fixtures and the sets that draw them.
