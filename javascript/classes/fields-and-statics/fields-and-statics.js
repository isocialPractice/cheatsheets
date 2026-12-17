// A class body declares fields, so an instance carries them with no constructor
class Dial {
  step = 1;
  #angle = 0;
  static made = 0;
}
console.log(new Dial().step, Dial.made); // 1 0

// A private field is reachable inside the class body and nowhere else
class Gauge {
  #total = 0;
  add(n) { this.#total += n; return this; }
  get total() { return this.#total; }
}
const gauge = new Gauge().add(2).add(3);
console.log(gauge.total, "#total" in gauge); // 5 false

// A static member belongs to the class, so every instance reads one copy
class Seat { static taken = 0; constructor() { Seat.taken += 1; } }
new Seat(); new Seat();
console.log(Seat.taken, Object.hasOwn(Seat, "taken")); // 2 true
