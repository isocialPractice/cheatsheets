# Shape fixtures

Four sheet documents, one for each composition shape on each side of the rail,
composed by the reference compositions `shape-a` and `shape-b` in
`api/cheatsheet/compositions.mjs`. No set in the catalog is drawn in a shape
yet, so these are what the shapes are held by:
`tools/test-sheet-shapes.mjs` places every region and holds every line to its
paper, and `tools/test-sheet-shapes-browser.mjs` draws all four in a real
engine.

| File | Shape | Rail | Fills |
| --- | --- | --- | --- |
| `shape-a.left.json` | A | left | `infoList` |
| `shape-a.right.json` | A | right | `infoList` |
| `shape-b.left.json` | B | left | `infoList`, `infoParagraph` |
| `shape-b.right.json` | B | right | `infoList`, `infoParagraph` |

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
