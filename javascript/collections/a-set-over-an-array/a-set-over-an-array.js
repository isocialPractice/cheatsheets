// An array answers membership by walking it, which costs more as it grows
const seats = ["a1", "b2", "c3", "b2"];
console.log(seats.indexOf("c3"), seats.includes("d4")); // 2 false

// A Set answers the same question directly, and holds each value once
const taken = new Set(seats);
console.log(taken.size, seats.length); // 3 4
console.log(taken.has("b2"), taken.has("d4")); // true false

// Adding a value it already holds changes nothing, so no guard is needed
taken.add("b2");
console.log(taken.size); // 3

// Insertion order is kept, so a Set reads back the way it was filled
console.log([...taken].join(" ")); // a1 b2 c3

// Deduplicating a list is a round trip through one and nothing else
const letters = ["x", "y", "x", "z", "y"];
console.log([...new Set(letters)].join("")); // xyz

// What a Set cannot do is index, which is when the array is still right
console.log(typeof taken[0], seats[0]); // undefined a1
