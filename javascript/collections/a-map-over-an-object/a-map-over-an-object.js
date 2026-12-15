// An object key is always a string, so two different keys can collide
const asObject = {};
asObject[1] = "number one";
asObject["1"] = "string one";
console.log(Object.keys(asObject).length, asObject[1]); // 1 string one

// A Map keeps the key you gave it, whatever kind of value that was
const lookup = new Map();
lookup.set(1, "number one").set("1", "string one");
console.log(lookup.size, lookup.get(1)); // 2 number one

// Any value at all can be a key, an object included
const owner = { name: "jane" };
lookup.set(owner, "the owner");
console.log(lookup.get(owner), lookup.get({ name: "jane" })); // the owner undefined

// Size and membership are answered directly, and insertion order is kept
const counts = new Map([["a", 1], ["b", 2]]);
console.log(counts.size, counts.has("c"), [...counts.keys()].join(" ")); // 2 false a b

// And a plain object comes back out when something else needs one
console.log(Object.fromEntries(counts)); // {a: 1, b: 2}
