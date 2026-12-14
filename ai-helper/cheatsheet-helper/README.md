# cheatsheet-helper

Turn something a reader already has into a cheatsheet. Hand it a URL or raw
data, get back a cheatsheet document - and, if you ask for it, the composed SVG
of that document, a page, a section for a site you already have, or a small site
of its own.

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
├── validate.mjs    the limits: what the language and the package will not draw
├── outputs.mjs     the outputs: the model, the composition, and the three after
└── pages.mjs       a page, a section for somebody's site, a folder that is a site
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

// The same page again, inside five minutes: read from the cache, not the host.
const again = await generateCheatsheet("https://example.com/docs/exit-codes.html");
console.log(again.source.cached); // true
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
  output,      // "document", "svg", "page", "section" or "site"
  render,      // the composed render, on every output but "document"
  files,       // what you would write, and where: { path, text, mediaType, bytes }
  edits,       // what you would splice into a page you have: { path, inner, markup }
  source,      // kind, media type, URL, title, bytes, parts read, and whether it was cached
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

| Output | What comes back |
| --- | --- |
| `document` | the model, and the default |
| `svg` | the composition itself, in the face the page draws |
| `page` | one file: the sheet as a page a browser opens |
| `section` | one edit per insertion point, for a page you already have |
| `site` | three files: the document as a page, a picture and itself |
| `png`, `jpeg`, `webp`, `html`, `media` | planned, and refused with what to ask for instead |

An SVG is first because it needs no renderer and no encoder behind it. Every
other format in `api/cheatsheet/render.mjs` is that same markup taken further,
which is why a media file is a render of the SVG rather than a second output -
and that settlement is what the three outputs after it were held behind. They
are routes through the one composition rather than second composers, so a page
and the index of a site cannot come to show different pictures of one document.

### A page, a section and a site

**None of them writes anything.** A file is `{ path, text, mediaType, bytes }`
and an edit is `{ path, inner, markup }`, and the write is yours.

```js
import { spliceSpans } from "../../api/cheatsheet/index.mjs";

// A folder: index.html, <slug>.svg and sheet.json.
const { files } = await generateCheatsheet(url, { output: "site" });
for (const file of files) await writeFile(join(out, file.path), file.text, "utf8");

// A section, into a page you already have.
const html = await readFile("docs/guide.html", "utf8");
const { edits } = await generateCheatsheet(url, {
  output: "section",
  into: { html, path: "docs/guide.html" },
});
await writeFile("docs/guide.html", spliceSpans(html, edits), "utf8");
```

A **site** is one source, so it is one document in each of the three forms it
has: `index.html` is the page, so the folder opens at the sheet;
`<slug>.svg` is the composition as a file, which is the export route taken once;
and `sheet.json` is the document, in the shape the catalog's own sheets are
written in, so the folder can be composed again without this helper. Nothing is
invented to make it look bigger - a site of one page is the honest size of a site
made from one source.

A **section** goes into an element marked `data-cheatsheet-section`, and
everything about how that works is `tools/cheatsheet-site.mjs`'s: the same scan
finds the marking, the same signature comments say which generator filled it, the
same three-way reading decides whose the content is, and the same `spliceSpans`
applies the spans from the end of the file backwards. The last three are reached
through the plugin's `insert` act, which is where the helper takes the published
surface from.

| What is between the marked element's tags | What happens |
| --- | --- |
| nothing | the section is written in |
| a section this helper wrote | written over, so a second run is the same page |
| markup somebody wrote | left exactly as it is, with a finding saying so |
| a menu the scripted tool filled | another generator's, and never touched |

**A page that marked nothing is answered rather than refused.** The section goes
at the end of that page's readable region - `<main>`, else `<article>`, else
`<body>`, the same ladder the reader reads a page's material out of, asked in the
other direction - and a finding says which element was chosen and how to choose
another. A second run finds its own signature and writes over it, so the unmarked
route is as repeatable as the marked one.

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

**It composes what the source carries, and does not invent reference content.**
That is the one sentence to read if you read nothing else here, because it is
what the rest of this section is made of. A term with no description gets no
description. A source with no title gets no document at all, because a sheet has
to be called something and naming it would be the helper writing content. A page
whose material is an image produces nothing rather than a sheet with an invented
row on it. Everything a generated sheet says, the source said first.

It follows that the helper is **not a writer and not an editor**. It will not
summarise a page, fill a gap in one, translate a heading into a better heading,
or reach for a second source to finish a thin first one. A thin source makes a
thin sheet and a finding saying so, and what to do about that is the caller's.

- **It writes no file and no folder**, and that holds for the three outputs
  whose whole subject is files: `page`, `section` and `site` hand back what you
  would write. `tools/cheatsheet.mjs` is the half of this repository with a
  destination rule.
- **It holds a fetched page in memory for five minutes** and nothing else. That
  is the cache: `cache: false` turns it off, a store you pass is used instead of
  the helper's, and a source read from it says so on `source.cached` and in a
  finding. Nothing is written to disk for it, which is the first thing a cache
  would otherwise have cost.
- **It does not follow links.** One source is one document; a site is
  `tools/cheatsheet-site.mjs`.
- **It does not read a page's `data-cheatsheet` markings.** A fetched page is
  read as a reader reads it. The markings belong to the scripted tool and to the
  browser entry.
- **It does not write into the catalog.** The 65 committed `sheet.json`
  documents have one author, and the conventions a committed sheet follows are
  in `CONTRIBUTING.md`. The `sheet.json` a `site` carries is the document this
  call made, as text, for a folder the caller owns - it is not a write, and it is
  not into the catalog.
- **It does not repair a document it was handed.** The reduction cuts what it
  produces to fit; a document handed straight to `svgOf` is refused rather than
  trimmed, because quietly trimming a caller's document would make the helper a
  second author of it.

## What bounds a generated sheet

Two figures, both measured off this repository's own catalog:

| Figure | Value | Where it came from |
| --- | --- | --- |
| Rows on a sheet | 31 | The 65 committed sheets run 15 to 31 rows, and `compose.mjs` records that 32 rows is already below the minimum spacing the originals were measured at |
| Characters on a line | 84 | The longest line any committed sheet carries |

A source with more in it is trimmed - whole sections from the end - and the
finding says how many sections the sheet carries out of how many the source had.
Prose is wrapped to the line width; a listing is never re-wrapped, because a
listing's line breaks are its content. A listing line still too long to draw at
any size is left off the sheet instead, with a finding, for the same reason.

## What is refused rather than reported

A thin page is a finding. These are throws, because each is something the caller
can fix and `validate.mjs` refuses them before anything is composed:

| Refused | On whose authority |
| --- | --- |
| A document projecting to more than 31 rows | The catalog's own top, and the last count that composes inside the measured spacing |
| A row no inset and no cap can fit the panel | Measured in the composition's own width table, at the widest panel and the cap floor |
| A gradient, or a `url()` paint, named as a paint | `api/cheatsheet/brand.mjs`: "this drawing surface has no gradients at all" |
| An effect named as a paint | The package draws filters; nothing in this design language does |
| A theme or a layout the models refuse | The models' own readers, run whatever output was asked for |

The last row is the one worth knowing about: a theme and a layout used to be
read only by a composition, so `output: "document"` carried both into a
successful call and read neither.

An elliptical arc is the third thing the package draws and this design language
has none of, and it is **not** checked here, because nothing can ask for one:
path data is not a field of the document, the theme or the layout, and `brand` -
the one compose option that carries artwork - is not an option of this helper.
What keeps that true is the option list and the test over it.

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

**Two fixture folders, because a page and a response are different things.**
`fixtures/site/` holds pages, which is what the readers are about.
`fixtures/responses/` holds whole recorded responses - a status line, headers, a
blank line and a body - which is what the *fetch* is about: the two header shapes
that decide the most, a vendor media type ending `+json` and no `Content-Type` at
all, are the two a stub synthesising one header can never produce.
