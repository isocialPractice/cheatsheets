// instanceof walks the prototype chain, so it answers for a parent as well
class Gadget {}
class Drill extends Gadget {}
const drill = new Drill();
console.log(drill instanceof Drill, drill instanceof Gadget); // true true

// It asks about the chain and not about the constructor that made the object
console.log(drill.constructor === Drill, drill instanceof Object); // true true
const bare = Object.create(null);
console.log(bare instanceof Object); // false

// A plain function is a constructor too, so the same question works on one
function Pen(ink) { this.ink = ink; }
const pen = new Pen("blue");
console.log(pen instanceof Pen, typeof Pen); // true function
console.log(Pen.prototype.isPrototypeOf(pen)); // true

// Swap the prototype and the answer swaps with it, which is the whole rule
Object.setPrototypeOf(pen, Drill.prototype);
console.log(pen instanceof Pen, pen instanceof Drill); // false true
console.log(Object.getPrototypeOf(pen) === Drill.prototype); // true
