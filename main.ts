// One-Shot TypeScript Prompt Formula.
//
// A small program that writes out the reusable prompt formula: the text a
// developer pastes to an AI coding agent to produce a clean, zero-bug
// TypeScript app in a single pass. The formula sets the agent's role, spells
// out concrete engineering constraints, tells the agent how to verify its own
// work and what proof it must show before calling the app shipped, and stays
// adaptable across projects through [APP] / [STACK] / [FEATURES] placeholders
// plus a short variant for prototypes.
//
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.

// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const FORMULA: string =
  "You are a staff TypeScript engineer. Build [APP] on [STACK] in one pass: [FEATURES]. " +
  "Rules: `strict: true`; no `any`, `as`, `@ts-ignore`, or eslint-disable anywhere; " +
  "every async call awaited; every error handled with a typed error — no empty catch, " +
  "no silent failure, no `console.log` in place of handling; no TODOs, stubs, or placeholder code. " +
  "Tests: Vitest covers each exported function and one test per error branch. " +
  "Done means proven: paste the output of `npm run typecheck && npm run lint && npm test && npm run build` " +
  "with all four exiting 0 and the test total listed — no proof, no ship. " +
  "If a gate fails, fix the cause, never the gate, and re-run the whole chain. " +
  "Adapt it: set [APP], [STACK], [FEATURES]; for a prototype only, drop the tests line.";

function validateFormula(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function writeEntry(outDir: string, text: string): void {
  const fs = require("node:fs");
  const path = require("node:path");
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of fs.readdirSync(outDir)) {
    const p: string = path.join(outDir, name);
    if (fs.statSync(p).isFile()) fs.unlinkSync(p);
  }
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf-8");
}

function main(): void {
  validateFormula(FORMULA);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(outDir, FORMULA);
  console.log(FORMULA);
}

main();
