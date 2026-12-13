# Recorded responses

A response is a status line, its headers, a blank line and a body. These files
hold that, one response per file, so a case can read a source from a response
**as a server sends one** rather than from a stub that synthesises the one
header it was asked about.

That difference is the whole reason the folder exists. The fetch stub in
`tools/test-ai-helper-source.mjs` answers `content-type` from a parameter and
`null` to everything else, which is enough to drive the readers and cannot
produce the two header shapes that decide the most:

| Shape | Where it is | What it settles |
| --- | --- | --- |
| A vendor media type ending `+json` | `options.http` | `kindOfMediaType` reads any `+json` as JSON, not only `application/json` |
| No `Content-Type` at all | `no-content-type.http` | The kind is sniffed from the content, and nothing is reported, because the source declared nothing to disagree with |
| A type naming none of the three kinds | `octet-stream.http` | The kind is sniffed **and** a finding says what was declared |
| A charset on the type | `exit-codes.http`, `release-notes.http` | The parameter is dropped before the type is read, so `text/html; charset=utf-8` is HTML |
| A status of 400 or more | `missing.http` | Nothing is read, and the status and the URL are in the refusal |

## Everything in them is placeholder content

Acme Corp and `demo-app`. Nothing here describes a real organisation, a real
person or a real product, and nothing should be added that does - a fixture is
read as an example, so a real value written into one is a real value published
twice over. The hosts are under `example.com`, which is reserved for exactly
this.

## They are written, not captured

Nothing in this repository reaches the network, so these are written by hand to
the shapes a server sends rather than taken off a wire. The headers each one
carries are therefore the point of it, and the body is only as long as it has to
be to read as a page.

A `Content-Length` is written to match its body and nothing reads it: the reader
takes the body's own length, which is what a `fetch` hands over. It is there
because a response carries one, and a response fixture missing the headers a
response has is a fixture that teaches the wrong shape.

## Reading one

`responseFetch` in `tools/test-ai-helper-source.mjs` splits a file at its first
blank line, reads the status line and the headers above it, and answers with a
response object carrying them. The split is on `

`, so these files are LF
and have to stay LF - a CRLF copy has no `

` in it and would read as one
long header block with no body.
