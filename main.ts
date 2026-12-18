import { writeFileSync } from "node:fs";

// The entry text is the Node.js 22 program below: one linear Map
// pass plus the sort, comfortably under the 1000-character gate.
const program = `// JSON cleanup: keep the first record per id, sort by numeric id.
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const records = JSON.parse(input);
  // One pass: a Map keyed by id. The has() guard means the first
  // record per id wins; later duplicates are dropped whatever data
  // they carry. Records are stored untouched, fields preserved.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  const cleaned = [...firstById.values()];
  // Compare with < and >, never subtract: negative and large
  // safe-integer ids order numerically, not as strings and not
  // through a rounded difference. Empty input prints [].
  cleaned.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(cleaned));
});
`;

writeFileSync("/output/entry.txt", program);
