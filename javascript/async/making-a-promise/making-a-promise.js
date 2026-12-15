// A promise is an object you hold now for a value that settles later
const ready = Promise.resolve("done");
console.log(typeof ready, ready instanceof Promise); // object true

// The executor runs at once, so the work starts before anyone waits on it
let started = false;
const counted = new Promise((resolve) => { started = true; resolve(2); });
console.log(started); // true

// Settling is once and for all: the first call wins and the rest do nothing
const once = new Promise((resolve) => { resolve("first"); resolve("second"); });
once.then((value) => console.log(value)); // first
once.then((value) => console.log(value === "second")); // false

// A handler is queued, never run on the spot, which is the whole model
const seen = [];
counted.then((value) => seen.push(value));
seen.push(0);
console.log(seen.join(" "), seen.length); // 0 1

// The queue drains once this script has, so the handler lands after it
counted.then(() => console.log(seen.join(" "))); // 0 2
