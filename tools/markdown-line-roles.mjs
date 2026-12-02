// The per-line role a line of a Markdown example takes, which is the colour
// the `markdown` category's code panel falls back to where no grammar reads it.
//
// **The fallback, not what draws.** A sheet that names its `language` is
// coloured token by token by highlight.js, as every sheet here is; this is what
// `DESIGN_LANGUAGE-markdown.md` records under **The per-line roles of a
// Markdown example**, what every sheet's `code` declares, and what
// `tools/test-sheet-markdown-roles.mjs` holds every sheet of the category to.
//
// The rule reads a line as markup first and as content second, and carries one
// piece of state across lines: whether a fenced block is open, since the lines
// inside one are code whatever they look like.
//
// | Line | Role |
// | --- | --- |
// | A fence, and every line inside one | `number` |
// | A heading, `#` to `######` | `number` |
// | A rule, `---`, `***` or `___`, front matter's two included | `number` |
// | A table's delimiter row | `number` |
// | A list item, bulleted, numbered or a task | `identifier` |
// | A quote | `comment` |
// | An HTML comment | `comment` |
// | A line that is a link, an image or a link's definition | `string` |
// | Anything else: prose, a table row, a front matter key | `plain` |

const FENCE = /^(`{3,}|~{3,})/;
const HEADING = /^#{1,6}\s/;
const RULE = /^(?:-{3,}|\*{3,}|_{3,})\s*$/;
const DELIMITER = /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)*\|?\s*$/;
const LIST = /^\s*(?:[-*+]|\d+[.)])\s/;
const QUOTE = /^\s*>/;
const COMMENT = /^\s*<!--/;
const LINK = /^!?\[[^\]]*\](?:\(|\[|:)/;

/** The state before a sheet's first line: no fence open. */
export function startMarkdown() {
  return { fence: null };
}

/**
 * The role a line takes, given the state the lines before it left.
 *
 * @param {string} text
 * @param {{ fence: string | null }} state
 * @returns {'plain' | 'comment' | 'identifier' | 'keyword' | 'string' | 'number'}
 */
export function markdownRole(text, state) {
  if (state.fence !== null || FENCE.test(text)) return "number";
  if (HEADING.test(text) || RULE.test(text) || DELIMITER.test(text)) return "number";
  if (LIST.test(text)) return "identifier";
  if (QUOTE.test(text) || COMMENT.test(text)) return "comment";
  if (LINK.test(text)) return "string";
  return "plain";
}

/**
 * The state a line leaves for the next: a fence opens on its marks, and closes
 * on a line of the same marks at least as long.
 *
 * @param {string} text
 * @param {{ fence: string | null }} state
 * @returns {{ fence: string | null }}
 */
export function carryMarkdown(text, state) {
  const found = FENCE.exec(text);
  if (state.fence === null) return found ? { fence: found[1] } : state;
  const closes = found && found[1][0] === state.fence[0] && found[1].length >= state.fence.length && text.trim() === found[1];
  return closes ? { fence: null } : state;
}
