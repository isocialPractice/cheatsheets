// A group in parentheses captures, and the match lists them after the whole
const date = /(\d{4})-(\d{2})/;
const found = "due 2026-12 soon".match(date);
console.log(found[0], found[1], found[2]); // 2026-12 2026 12
console.log(found.index, found.length); // 4 3
console.log(found.input.length, typeof found.index); // 16 number

// A named group lands in groups as well, which reads better than a number
const pair = /(?<name>\w+)=(?<text>\w+)/;
const parts = "mode=dark".match(pair).groups;
console.log(parts.name, parts.text); // mode dark

// (?: ) groups without capturing, so the numbering skips over it
const skip = /(?:ab)+(c)/;
console.log("ababc".match(skip)[1]); // c
console.log("ababc".match(skip).length, "ababc".match(skip)[0]); // 2 ababc

// matchAll walks every hit and keeps the groups the g flag drops
const all = [..."a=1 b=2".matchAll(/(\w)=(\d)/g)];
console.log(all.length, all[0][1], all[1][2]); // 2 a 2
console.log(all.map((hit) => hit[0]).join(",")); // a=1,b=2
