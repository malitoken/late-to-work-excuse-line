// The Funniest Excuse for Being Late to Work — make.fun one-liner bounty
// Why it works: the excuse escalates in three beats — GPS reroute,
// accidental parade pace car, then the social trap of waving back.
// "Legally binding" sells the helplessness better than traffic ever would.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const CAP = 500;
const line =
  "Sorry I'm late to work: my GPS rerouted me through a parade, I became its unofficial pace car, and waving back felt legally binding.";

// Guards: the bounty wants exactly one line, within the character cap,
// and recognizably an excuse for being late to work.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim() !== line || line.length === 0) {
  throw new Error("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > CAP) {
  throw new Error(`entry is ${line.length} chars, over the ${CAP}-char cap`);
}
if (line.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
if (!/late to work/i.test(line) || !/parade/i.test(line) || !/pace car/i.test(line)) {
  throw new Error("entry lost the late-to-work excuse premise");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(line);
console.log(`${line.length}/${CAP} chars -> ${outFile}`);
