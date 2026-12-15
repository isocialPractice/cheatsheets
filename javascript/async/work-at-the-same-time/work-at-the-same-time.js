// Starting every call first and waiting once is what runs them together
async function sized(name) { return name.length; }
const names = ["alpha", "beta", "gamma"];

// Promise.all waits for all of them and keeps the order you asked in
Promise.all(names.map(sized)).then((all) => console.log(all)); // (3) [5, 4, 5]

// One rejection settles the whole call, and the others are abandoned
async function orFail(name) {
  if (name === "beta") throw new Error("beta is out");
  return name.length;
}
Promise.all(names.map(orFail)).catch((bad) => console.log(bad.message)); // beta is out

// allSettled keeps every outcome instead, one entry per call
Promise.allSettled(names.map(orFail)).then((all) => {
  console.log(all.map((one) => one.status).join(" ")); // fulfilled rejected fulfilled
});

// race takes the first to settle either way, any the first to succeed
Promise.race(names.map(sized)).then((won) => console.log(won)); // 5
Promise.any(names.map(orFail)).then((won) => console.log(won)); // 5
