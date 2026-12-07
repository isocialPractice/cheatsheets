// One section per release, oldest first. Read rather than run: the sections
// below 2020 need no feature flag, and the ones above it are only available on
// a runtime new enough to have shipped them.

// --- ES2016 -----------------------------------------------------------------

// The exponent operator, in place of a method call
const squared = 7 ** 2;
const cubed = 7 ** 3;

// --- ES2017 -----------------------------------------------------------------

// async and await, over the same promises a chain was built from
async function pageOf(slug) {
  const page = await fetchPage(slug);
  return page;
}

// Object.values and Object.entries, beside the Object.keys of ES5
const pairs = Object.entries({ one: 1, two: 2 });

// --- ES2018 -----------------------------------------------------------------

// Spread and rest for objects, as ES2015 gave lists
const merged = { ...defaults, ...given };
const { slug: named, ...others } = merged;

// --- ES2019 -----------------------------------------------------------------

// Flattening a nested list, and trimming one end of a string
const flat = nested.flat(2);
const mapped = nested.flatMap((part) => part);
const tidy = padded.trimEnd();

// --- ES2020 -----------------------------------------------------------------

// Optional chaining reads through a missing link instead of throwing
const city = place?.address?.city;

// Nullish coalescing falls back on null and undefined, and on nothing else
const shown = city ?? "unknown";
const wrong = city || "unknown"; // an empty string falls back here too

// --- ES2021 -----------------------------------------------------------------

// Every match replaced, with no global expression to remember
const plain = quoted.replaceAll('"', "");

// --- ES2022 -----------------------------------------------------------------

// Indexing from the end, and a class field declared outside the constructor
const last = parts.at(-1);
class Counter {
  seen = 0;
}

// --- ES2023 -----------------------------------------------------------------

// A copy, where sort and reverse change the list they are called on
const sorted = parts.toSorted();
const found = parts.findLast((part) => part.kind === "open");

// --- ES2024 -----------------------------------------------------------------

// Grouped by whatever the function returns for each entry
const byKind = Object.groupBy(items, (item) => item.kind);
