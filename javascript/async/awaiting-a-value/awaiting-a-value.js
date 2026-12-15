// An async function hands back a promise whatever it returns inside
async function total(a, b) { return a + b; }

// await unwraps one, and reads like the assignment it stands in for
async function report() {
  const sum = await total(2, 3);
  return "sum " + sum;
}
report().then((text) => console.log(text)); // sum 5

// Everything after the call runs before the await comes back
const steps = [];
report().then(() => steps.push("awaited"));
steps.push("called");
console.log(steps.join(" ")); // called

// try and catch reach a rejection the way they reach a throw
async function safely() {
  try { return await Promise.reject(new Error("no disk")); }
  catch (caught) { return "caught " + caught.message; }
}
safely().then((text) => console.log(text)); // caught no disk
