// ES5 on the left of each pair, ES2015 on the right. Read rather than run:
// several of these lines are deliberately the old form, and one of them is a
// syntax error in strict mode.

// --- Declarations -----------------------------------------------------------

// ES5: one keyword, scoped to the enclosing function, hoisted to the top of it
var count = 1;
if (open) {
  var count = 2; // the same binding, written over, with no warning
}

// ES2015: two keywords, scoped to the block, and const cannot be bound twice
let total = 1;
const limit = 2;
if (open) {
  let total = 2; // a different binding, and the outer one is untouched
}

// --- Functions --------------------------------------------------------------

// ES5: a function expression carries a this of its own
var double = function (value) {
  return value * 2;
};

// ES2015: an arrow has no this, so it reads the one around it
const doubled = (value) => value * 2;

// --- Collecting a call ------------------------------------------------------

// ES5: arguments is array-like and not an array, so it is borrowed from one
function sizeOf() {
  return [].slice.call(arguments).length;
}

// ES2015: the rest is named, and it is a list
const sized = (...parts) => parts.length;

// --- Objects ----------------------------------------------------------------

// ES5: a constructor, then a prototype, then the two held together by hand
function Pin(top) {
  this.top = top;
}
Pin.prototype.raise = function (by) {
  this.top += by;
};

// ES2015: one declaration, with the method inside it
class Pip {
  constructor(top) {
    this.top = top;
  }
  raise(by) {
    this.top += by;
  }
}

// --- Strings ----------------------------------------------------------------

// ES5: joined, and a newline needs an escape
var hello = "Hello, " + who + "!\n";

// ES2015: interpolated, and the newline is the line break in the source
const hallo = `Hello, ${who}!
`;

// --- Defaults ---------------------------------------------------------------

// ES5: the default is a statement in the body
function greeting(who) {
  who = who === undefined ? "world" : who;
  return "Hello, " + who + "!";
}

// ES2015: the default is in the head, where a reader of the signature sees it
function greet(who = "world") {
  return `Hello, ${who}!`;
}
