// Read rather than run: these keywords are a syntax error in the page's sandbox

// A named import takes the names the other module exported, spelled the same
import { parse, load } from "./reader.js";
const trimmed = parse("  text  "); // an imported binding, used like any other

// A default import is named here rather than there, so the name is this one's
import build from "./build.js";
import makePath, { HOME } from "./paths.js"; // the default and a named one

// as renames an import, and a namespace import gathers the whole module
import { parse as parseText } from "./reader.js";
import * as whole from "./reader.js";
const same = whole.parse === parseText; // true: one binding under two names

// Imports are hoisted, so a named module runs before this file's first line
import "./setup.js"; // imported for its effect alone, with no name taken

// import() is a call instead, so it answers with a promise and can be late
const shapes = await import("./shapes.js");
const make = shapes.default; // the default export, read off the namespace
