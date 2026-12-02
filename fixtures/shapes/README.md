# Shape fixtures

Fourteen sheet documents. Eight are one for each composition shape on each
side of the rail, composed by the reference compositions `shape-a` to `shape-d` in
`api/cheatsheet/compositions.mjs`. One set in the catalog is drawn in a shape,
`markdown-writing` in shape C, so for the other three these are all that holds
them:
`tools/test-sheet-shapes.mjs` places every region and holds every line to its
paper, and `tools/test-sheet-shapes-browser.mjs` draws all eight in a real
engine.

| File | Shape | Rail | Fills |
| --- | --- | --- | --- |
| `shape-a.left.json` | A | left | `infoList` |
| `shape-a.right.json` | A | right | `infoList` |
| `shape-b.left.json` | B | left | `infoList`, `infoParagraph` |
| `shape-b.right.json` | B | right | `infoList`, `infoParagraph` |
| `shape-c.left.json` | C | left | `infoList`, `openingParagraph`, `footnotes` |
| `shape-c.right.json` | C | right | `infoList`, `openingParagraph`, `footnotes` |
| `shape-d.left.json` | D | left | nothing: D changes the masthead's order and the mark's side |
| `shape-d.right.json` | D | right | nothing |

Six more set their regions as Markdown, composed by the reference compositions
`shape-a-markdown` to `shape-c-markdown`: the same example, with Markdown in
each region, drawn by napkin-sketch's Markdown Flow.
`tools/test-sheet-markdown.mjs` holds how they are fitted and inked, and
`tools/test-sheet-shapes-browser.mjs` draws them in a real engine.

| File | Shape | Rail | Fills |
| --- | --- | --- | --- |
| `shape-a-markdown.left.json` | A | left | `infoList`, as items with inline Markdown |
| `shape-a-markdown.right.json` | A | right | the same |
| `shape-b-markdown.left.json` | B | left | `infoList`, `infoParagraph` |
| `shape-b-markdown.right.json` | B | right | the same |
| `shape-c-markdown.left.json` | C | left | `infoList` as one Markdown text, `openingParagraph`, `footnotes` |
| `shape-c-markdown.right.json` | C | right | the same |

A pair is one document with its side changed and nothing else, seed included,
so the right-hand sheet is the left-hand one reflected and any difference
between them is the mirror's.

The files are named for the shape and the side rather than `sheet.json`, so the
catalog walk does not read this folder as a cheatsheet. The content is a
generic JavaScript example and names no person, organisation or address.

Render one on demand, to `.tmp/`:

```bash
node tools/cheatsheet.mjs --document fixtures/shapes/shape-b.left.json --format png
```
