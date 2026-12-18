import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryParts = [
  "Family alert: Dad opened me four times since 2 AM",
  "just to stare at the mustard.",
];
const entry = entryParts.join(" ").replace(/\s+/g, " ").trim();

function fail(message: string): never {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

const count = [...entry].length;
if (count < 1 || count > 180) {
  fail(`entry must be 1-180 characters, got ${count}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  fail("entry must not contain a newline");
}
const terminators = entry.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !entry.endsWith(".")) {
  fail(`entry must be exactly one sentence ending in a period, got ${terminators.length} terminators`);
}

const outPath = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

const back = readFileSync(outPath, "utf8");
if (back !== entry) {
  fail("read-back text differs from entry");
}
if ([...back].length !== count) {
  fail("read-back character count differs from entry");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  fail(`output mode is ${mode.toString(8)}, expected 644`);
}
console.log(`ok: wrote ${count} characters to ${outPath} (mode 644)`);
