// Four containers, and the question is what you will ask of them most
const list = ["a", "b", "a"];
const plain = { a: 1, b: 2 };
const unique = new Set(list);
const keyed = new Map([["a", 1], ["b", 2]]);

// Position: only the array answers by index, and the object by name
console.log(list[1], typeof plain[1], plain.b); // b undefined 2

// Uniqueness: the Set is the only one that enforces it on the way in
console.log(list.length, unique.size); // 3 2

// Size: three of the four answer it without anything having to count
console.log(unique.size, keyed.size, Object.keys(plain).length); // 2 2 2

// Keys that are not strings: only the Map keeps them as they were given
keyed.set(2, "two");
console.log(keyed.get(2), keyed.get("2")); // two undefined

// Serialising to JSON: only the array and the plain object survive it
console.log(JSON.stringify(list), JSON.stringify(keyed)); // ["a","b","a"] {}
console.log(JSON.stringify([...keyed])); // [["a",1],["b",2],[2,"two"]]
