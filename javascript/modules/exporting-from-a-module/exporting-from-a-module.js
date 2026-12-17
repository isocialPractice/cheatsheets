// Read rather than run: these keywords are a syntax error in the page's sandbox

// A named export is the declaration with export in front of it
export const VERSION = "1.4.0";
export function parse(text) { return text.trim(); }
export class Reader {}

// Or the names collected at the foot, which keeps the declarations plain
const HOME = "/data";
function load(path) { return path; }
export { HOME, load };

// as renames at the boundary, so the file keeps its own name inside
const internalCount = 3;
export { internalCount as count };

// One default per module, and it carries no name of its own
export default function build(parts) { return parts.join("/"); }

// A re-export forwards another module's name without importing it here
export { parse as parseText } from "./reader.js";
