// replace changes the first hit and replaceAll changes every one
const spaced = "a  b  c";
console.log(spaced.replace(/ +/, "-")); // a-b  c
console.log(spaced.replaceAll(/ +/g, "-")); // a-b-c
console.log("x".replace("x", "$&$&")); // xx

// $1 puts a captured group back, and $& puts the whole match back
const swap = "Doe, Jane".replace(/(\w+), (\w+)/, "$2 $1");
console.log(swap); // Jane Doe
console.log("cost 40".replace(/\d+/, "[$&]")); // cost [40]

// A named group is written back as $<name>
const iso = "12/31".replace(/(?<m>\d+)\/(?<d>\d+)/, "$<d>-$<m>");
console.log(iso); // 31-12
console.log("12/31".replace(/(\d+)\/(\d+)/, "$2-$1")); // 31-12

// A function replacer is handed the match and each group, so it can compute
const raised = "2 and 3".replace(/\d/g, (hit) => Number(hit) * 10);
console.log(raised); // 20 and 30
console.log("a1".replace(/(\w)(\d)/, (all, a, b) => b + a)); // 1a
console.log("ab".replace(/b/, (hit, at) => at)); // a1
