// Nothing in the language stops work once it has started, so you stop waiting
let calls = 0;
async function slow(value) { calls += 1; return value; }

// A token is a promise somebody else can reject when they decide to stop
function token() {
  let stop = () => {};
  const wait = new Promise((resolve, reject) => { stop = reject; });
  return { stop, wait };
}

// race the work against the token: whichever settles first is the answer
const kept = token();
Promise.race([slow("kept"), kept.wait]).then((won) => console.log(won)); // kept

// Give up before the work settles and the race rejects in its place
const quit = token();
quit.stop(new Error("quit"));
Promise.race([quit.wait, slow("lost")]).catch((bad) => console.log(bad.message)); // quit

// The abandoned call still ran: the waiting stopped, not the work
Promise.resolve().then(() => console.log(calls)); // 2
