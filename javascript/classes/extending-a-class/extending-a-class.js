// A subclass gets the parent fields and methods without restating them
class Shape {
  sides = 0;
  describe() { return this.sides + " sides"; }
}
class Square extends Shape { sides = 4; }
console.log(new Square().describe()); // 4 sides

// super() runs the parent constructor, and this is unusable before it
class Box { constructor(size) { this.size = size; } }
class Crate extends Box {
  constructor(size) { super(size * 2); this.packed = true; }
}
const crate = new Crate(3);
console.log(crate.size, crate.packed); // 6 true

// An override hides the parent method, and the parent keeps its own copy
class Base { label() { return "base"; } }
class Loud extends Base { label() { return "loud"; } }
const loud = new Loud();
console.log(loud.label(), Base.prototype.label.call(loud)); // loud base
