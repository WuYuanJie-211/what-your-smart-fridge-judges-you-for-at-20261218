import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Build the line from the fridge's alert fields so the alert number and
// timestamp are validated as data, not just pasted into a string.
const alertNumber = 4;
const alertHour = 2;
const alertMinute = 14;
const alertPeriod = "AM";
const subject = "whoever is standing here";
const verdict = "the leftover lasagna did not respawn";
const entry = `Door alert #${alertNumber} at ${alertHour}:${String(alertMinute).padStart(2, "0")} ${alertPeriod}: ${subject}, ${verdict}.`;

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
if (!Number.isInteger(alertNumber) || alertNumber < 1) {
  fail("alert number must be a positive integer");
}
if (alertHour < 1 || alertHour > 12 || alertMinute < 0 || alertMinute > 59) {
  fail("alert time is out of range");
}
if (entry !== entry.trim() || entry.includes("  ")) {
  fail("entry must have no leading, trailing, or double spaces");
}
if (!/^[\x20-\x7e]+$/.test(entry)) {
  fail("entry must be printable ASCII so character and byte counts agree");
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
