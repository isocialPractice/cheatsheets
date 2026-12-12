# cheatsheet-helper

Turn something a reader already has into a cheatsheet. Hand it a URL or raw
data, get back a cheatsheet document - and, if you ask for it, the composed SVG
of that document.

It is this repository's own helper rather than a port: `ai-helper/graphic-designer/`
came from the sibling `napkin-sketch` repository and reads a graphic into a
design language, while this reads a *source* into a sheet.

```text
ai-helper/cheatsheet-helper/
├── index.mjs       the barrel: the entry point and every step beside it
├── helper.mjs      the entry point, and what its signature settles
├── source.mjs      the source: a URL fetched, or raw text, HTML or JSON
├── html.mjs        the HTML reader, element by element, with no DOM
├── reduce.mjs      the reduction: what a page said becomes a document
├── plugin.mjs      the plugin: the one door to the three models
└── outputs.mjs     the outputs: `document`, and `svg` as the first render
```

## Using it

```js
import { generateCheatsheet } from "./ai-helper/cheatsheet-helper/index.mjs";

// A URL, composed to markup.
const page = await generateCheatsheet("https://example.com/docs/exit-codes.html", {
  output: "svg",
});
console.log(page.document.title, page.render.bytes);

// Raw data, reduced to a document and nothing further.
const notes = await generateCheatsheet({
  text: "# Options\n\nfolder: which folder is read\nschema: which fields a record must carry\n",
});
console.log(notes.document.sections[0].entries);

// Whatever it gave way on, in one list.
for (const finding of page.findings) console.log(finding);
```

## What a source may be

| Handed over | Read as |
| --- | --- |
| `"https://example.com/page"`, or a `URL` | fetched, kind from the response's media type |
| `{ url }` | the same |
| `{ html }`, `{ text }`, `{ json }` | raw data of the kind the field names |
| `{ data, mediaType }` | raw data, kind from the media type, sniffed where it names none |
| any other string | raw data, kind sniffed |

Text, HTML and JSON are **kinds of one source type**. They differ in how their
content is found - markup has elements, JSON has keys, text has blank lines -
and not at all in what is found, so everything after the reader sees one shape.

A `file:` URL is refused rather than read as text. Nothing here reads a file:
read it yourself and hand the string over as `{ text }`, `{ html }` or
`{ json }`.

## What comes back

```js
{
  document,    // the cheatsheet document, or null where the source carried no sheet
  output,      // "document" or "svg"
  render,      // the composed render, on output: "svg"
  source,      // kind, media type, URL, title, bytes, how many parts were read
  titleFrom,   // "source", "heading", "url", "caller" or "none"
  plugin,      // the plugin the models were reached through
  findings,    // everything any step gave way on
}
```

**The document is always there**, whatever output was asked for. That is the
design rather than a convenience: the helper produces documents, and a render is
a view of one.

**`findings` is the field worth reading.** A page with no `<main>`, a heading
with nothing under it, content left off because the sheet filled up, a title
read off a URL - each is a sentence, and none of them is a throw. A throw is
kept for a caller's own mistake: a source that is not a source, an output that
is not an output, a URL that answered 404.

## The outputs

| Output | State |
| --- | --- |
| `document` | built, and the default |
| `svg` | built: the composition itself, in the face the page draws |
| `png`, `jpeg`, `webp`, `html`, `media` | planned, and refused with what to ask for instead |
| `page`, `section`, `site` | planned, and not built |

An SVG is first because it needs no renderer and no encoder behind it. Every
other format in `api/cheatsheet/render.mjs` is that same markup taken further,
which is why a media file is a render of the SVG rather than a second output.

## The plugin

The document, theme and layout models are already public from
`api/cheatsheet/index.mjs`. What `plugin.mjs` adds is a **boundary** and
**exclusivity**:

- Every file here reaches the models through the plugin and through nothing
  else, so "nothing bypasses the models" is a thing a test reads rather than an
  intention. `tools/test-ai-helper.mjs` is where it is read.
- `pluginFor` answers for one tool and refuses every other name, and
  `assertPlugin` refuses a plugin that is not this one *by identity*. A caller
  cannot hand the helper a second model authority and have a generated sheet
  validated against it.

A caller who wants the models for something other than a generated sheet imports
`api/cheatsheet/index.mjs` directly. That is shorter and is the honest path.

## What it does not do

- **It writes nothing.** No file, no folder, no cache. Where the document and
  the markup go is the caller's. `tools/cheatsheet.mjs` is the half of this
  repository with a destination rule.
- **It does not cache a fetched source.** That is its own roadmap item, and a
  cache written before it would be one whose lifetime nothing states.
- **It does not follow links.** One source is one document; a site is
  `tools/cheatsheet-site.mjs`.
- **It does not read a page's `data-cheatsheet` markings.** A fetched page is
  read as a reader reads it. The markings belong to the scripted tool and to the
  browser entry.
- **It does not write into the catalog.** The 65 committed `sheet.json`
  documents have one author, and the conventions a committed sheet follows are
  in `CONTRIBUTING.md`.

## What bounds a generated sheet

Two figures, both measured off this repository's own catalog:

| Figure | Value | Where it came from |
| --- | --- | --- |
| Rows on a sheet | 31 | The 65 committed sheets run 15 to 31 rows, and `compose.mjs` records that 32 rows is already below the minimum spacing the originals were measured at |
| Characters on a line | 84 | The longest line any committed sheet carries |

A source with more in it is trimmed - whole sections from the end - and the
finding says how many sections the sheet carries out of how many the source had.
Prose is wrapped to the line width; a listing is never re-wrapped, because a
listing's line breaks are its content.

## Testing

```bash
node --test tools/test-ai-helper.mjs
node --test tools/test-ai-helper-source.mjs
```

**No case reaches the network.** Every case that reads a URL passes its own
`fetch`, answering out of the committed `fixtures/site/`, which is the same way
this repository already tests its site tooling. An explicit `fetch: null` is
refused rather than quietly answered by the platform's own, which is what keeps
it that way.
