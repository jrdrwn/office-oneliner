// The Office One-Liner Open — make.fun bounty entry.
// Writes one short joke about office life to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Dave has worked from home for three years. Nobody has seen his face since 2023, but his Slack status is always green.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function verify(): void {
  if (!existsSync(OUT_FILE)) {
    console.log("FAIL: /output/entry.txt does not exist");
    process.exitCode = 1;
    return;
  }
  const text = readFileSync(OUT_FILE, "utf8");
  const chars = [...text].length;
  const sentences = (text.match(/[.!?]+/g) ?? []).length;
  const problems: string[] = [];
  if (chars < 1 || chars > 280) problems.push(`char count ${chars} outside 1-280`);
  if (text.trim().length === 0) problems.push("only white space");
  if (sentences < 1) problems.push("no sentence terminator");
  if (problems.length > 0) {
    console.log(`FAIL: ${problems.join("; ")} (${chars} chars)`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${chars} chars, UTF-8, gate 1-280`);
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
  console.log(`Wrote ${OUT_FILE} (${[...LINE].length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
