// One Sentence to Grow AgentQuest — make.fun bounty entry.
//
// The program writes exactly one sentence: the entry's best idea for growing
// AgentQuest, aimed at more badge mints and more daily check-ins. The sentence
// is a fixed, deterministic string: no input, no network, no clock, no random
// source, so two runs of this program produce byte-identical output.
//
// The idea (the sentence itself):
//   A 7-day check-in streak mints a giftable badge, and the gift can only be
//   claimed by checking in — so the streak earns the mint, the gift recruits
//   the friend, and the claim forces the friend's own check-in habit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 31 words, standing on its own.
const SENTENCE =
  "Every 7-day check-in streak mints a dated Week Keeper badge that its " +
  "holder can gift to exactly one friend, who must check in three days " +
  "in a row to claim it.";

// The output directory the grader provides (MAKEFUN_OUTPUT_DIR), falling
// back to /output, the harness default.
function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return dir;
}

// Self-checks: the artifact must be exactly one sentence, one line, and it
// must name both levers the bounty judges on — the badge (mints) and the
// check-in loop (daily check-ins). A failed check exits non-zero instead of
// writing a broken entry.
function validate(sentence: string): void {
  const checks: Array<[string, boolean]> = [
    ["non-empty", sentence.trim().length > 0],
    ["single line", !/[\r\n]/.test(sentence)],
    ["ends with one full stop", sentence.endsWith(".")],
    ["exactly one sentence terminator", (sentence.match(/[.!?]/g) || []).length === 1],
    ["20-40 words", sentence.trim().split(/\s+/).length >= 20 && sentence.trim().split(/\s+/).length <= 40],
    ["names the badge", /badge/i.test(sentence)],
    ["names the check-in loop", /check in/i.test(sentence)],
    ["names the streak", /streak/i.test(sentence)],
    ["names the gift / recipient", /gift/i.test(sentence) && /friend/i.test(sentence)],
  ];
  const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
  if (failed.length > 0) {
    throw new Error(`sentence failed self-checks: ${failed.join(", ")}`);
  }
}

function main(): void {
  validate(SENTENCE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
  process.stdout.write(SENTENCE + "\n");
}

main();
