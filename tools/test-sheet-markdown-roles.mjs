// Holds every `markdown` sheet to the per-line roles its own design language
// fixes, and that record's table to the rule.
//
// `DESIGN_LANGUAGE-markdown.md`, under **The per-line roles of a Markdown
// example**, settles what colour a line of a Markdown example falls back to;
// `tools/markdown-line-roles.mjs` is that rule in the form code reads. This
// file does for the `markdown` category what `tools/test-sheet-syntax-roles.mjs`
// does for `html-css`: every non-blank line of every sheet declares the role
// the rule gives it, and a blank line declares none.
//
// It also reads the record's table and runs the rule over each example in it,
// so a row edited in the record and not in the rule, or the other way about,
// fails here rather than drifting.
//
// Run with: node --test tools/test-sheet-markdown-roles.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { carryMarkdown, markdownRole, startMarkdown } from "./markdown-line-roles.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CATEGORY = "markdown";

/** Every cheatsheet folder in the category. */
function cheatsheets(dir, found = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (readdirSync(path).includes("sheet.json")) found.push(path);
    else cheatsheets(path, found);
  }
  return found;
}

const sheets = cheatsheets(join(root, CATEGORY));

test("the category has sheets to hold to its rule at all", () => {
  // Four as of 2026.12.02, the first set. A floor, so a fifth sheet does not
  // fail this for existing, and a floor at all, so a walk that found nothing
  // cannot pass every case below by having nothing to read.
  assert.ok(sheets.length >= 4, `found ${sheets.length} cheatsheets under ${CATEGORY}/`);
});

let measured = 0;

for (const folder of sheets) {
  const name = folder.slice(root.length + 1).split(/[\\/]/).join("/");
  test(`${name} declares every line's role the way the rule gives it`, () => {
    const doc = JSON.parse(readFileSync(join(folder, "sheet.json"), "utf8"));
    assert.equal(doc.language, "markdown", `${name} names the language its example is in`);
    const mismatches = [];
    let state = startMarkdown();
    doc.code.forEach((line, index) => {
      if (line.text.trim().length === 0) {
        // A blank line is a colour on nothing. It ends no fence: a blank line
        // inside a fenced block is part of the block.
        assert.equal(line.role, undefined, `row ${index + 1} is blank and declares a role`);
        return;
      }
      const expected = markdownRole(line.text, state);
      const written = line.role ?? "plain";
      measured += 1;
      if (written !== expected) {
        mismatches.push(`row ${index + 1} declares ${written} and the rule gives it ${expected}: ${line.text}`);
      }
      state = carryMarkdown(line.text, state);
    });
    assert.deepEqual(mismatches, [], `${name} departs from the rule:\n  ${mismatches.join("\n  ")}`);
    // And the payload is the example: the same lines, one to a line.
    const payload = readFileSync(join(folder, doc.payload), "utf8");
    assert.equal(payload, `${doc.code.map((line) => line.text).join("\n")}\n`, `${name}'s payload is its code lines`);
  });
}

test("and the reading covered every non-blank line in the category", () => {
  // 49 on 2026.12.02: four sheets of 15 rows, 11 of them blank.
  assert.ok(measured >= 49, `classified ${measured} lines, and the four sheets hold at least 49`);
});

/** The rows of the table under a heading, its cells split on unescaped pipes. */
function tableUnder(heading) {
  const record = readFileSync(join(root, "DESIGN_LANGUAGE-markdown.md"), "utf8");
  const at = record.indexOf(`### ${heading}\n`);
  assert.ok(at >= 0, `DESIGN_LANGUAGE-markdown.md holds no heading ${JSON.stringify(heading)}`);
  const rows = [];
  let inTable = false;
  for (const line of record.slice(at).split("\n").slice(1)) {
    if (/^#{1,3} /.test(line)) break;
    if (!line.startsWith("|")) {
      if (inTable) break;
      continue;
    }
    const cells = line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split(/(?<!\\)\|/)
      .map((cell) => cell.trim().replace(/\\\|/g, "|"));
    if (cells.every((cell) => /^-{3,}$/.test(cell))) continue;
    if (!inTable) {
      inTable = true;
      continue;
    }
    rows.push(cells);
  }
  return rows;
}

/** A code span's text: one layer of backticks, and the space a double one pads with. */
const codeOf = (cell) => {
  const found = /^(`+) ?(.*?) ?\1$/.exec(cell);
  assert.ok(found, `${cell} is not a code span`);
  return found[2];
};

test("the record's table of per-line roles is the rule's", () => {
  const rows = tableUnder("The per-line roles of a Markdown example");
  assert.ok(rows.length >= 15, `the table holds ${rows.length} rows`);
  for (const [line, example, role] of rows) {
    const state = /^Inside a fence/.test(line) ? carryMarkdown("```js", startMarkdown()) : startMarkdown();
    assert.equal(markdownRole(codeOf(example), state), codeOf(role), `${line}: ${codeOf(example)}`);
  }
});
