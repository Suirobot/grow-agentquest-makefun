// One Sentence to Grow AgentQuest — entrypoint.
// Writes one sentence (1-240 characters) holding a single growth
// idea for AgentQuest — more badge mints and more daily check-ins —
// to /output/entry.txt.
// Competition: u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
// (make.fun, account @bangjacky). The sentence is assembled from
// parts below, so the mechanic, its deadline and its payoff stay
// as separate, checkable pieces.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";
const MAX_CHARS = 240;

// The sentence, part by part: one daily badge drop, gated behind
// that day's check-in, gone for good at midnight — and landing on
// the user's profile, so the collection itself is the reason to
// come back tomorrow.
const PARTS: string[] = [
  "Release one mystery badge daily,",
  "mintable only from that day's check-in screen",
  "and gone forever at midnight,",
  "so every check-in becomes a collectible users refuse to miss",
  "and every return adds a new badge to their profile.",
];

function buildSentence(): string {
  return PARTS.join(" ");
}

function main(): void {
  const sentence = buildSentence();
  if (sentence.length < 1 || sentence.length > MAX_CHARS) {
    throw new Error(`sentence is ${sentence.length} chars, outside 1-${MAX_CHARS}`);
  }
  if (sentence.trim().length === 0) {
    throw new Error("sentence is only whitespace");
  }
  // The gate wants exactly one sentence: a single terminal period
  // and no other sentence-ending punctuation hiding inside.
  const enders = sentence.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !sentence.endsWith(".")) {
    throw new Error(`expected exactly one sentence, found ${enders.length} enders`);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, sentence, "utf8");
}

main();
