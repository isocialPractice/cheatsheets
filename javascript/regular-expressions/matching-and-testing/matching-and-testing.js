// test answers yes or no, and match hands back what was found
const code = /[a-z]+-\d+/;
console.log(code.test("order-42"), code.test("order")); // true false
console.log("order-42".match(code)[0]); // order-42
console.log("order-42".search(code), "none".search(code)); // 0 -1

// Without the g flag match reports one hit; with it, every hit and no detail
const word = /\w+/;
console.log("two words here".match(word).length); // 1
console.log("two words here".match(/\w+/g).join("|")); // two|words|here

// The i flag folds case, m moves ^ and $, and s lets . reach a line end
console.log(/hello/i.test("HELLO"), /^b/m.test("a\nb")); // true true
console.log(/^b/.test("a\nb")); // false
console.log(/./s.test("\n"), /./.test("\n")); // true false

// A g pattern keeps lastIndex, so reusing one picks up where it stopped
const scan = /\d/g;
console.log(scan.test("a1b2"), scan.lastIndex); // true 2
console.log(scan.test("a1b2"), scan.lastIndex); // true 4
console.log(scan.test("a1b2"), scan.lastIndex); // false 0
