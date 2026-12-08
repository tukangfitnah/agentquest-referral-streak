// agentquest-referral-streak — make.fun entry for
// "One Sentence to Grow AgentQuest".
//
// The idea in the sentence: turn every badge holder into a recruiter.
// A personal referral link makes each new mint pay the referrer back
// in streak days, and five successful referrals earn a new badge of
// their own. One mechanism, both of the bounty's goals at once —
// more badge mints (friends mint through the link) and more daily
// check-ins (the referrer's streak keeps growing, so they keep
// coming back to protect it). The program below only writes that
// one sentence to entry.txt; it builds nothing else.
//
// The output is byte-identical on every run: one string constant,
// no clock, no randomness, no input, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Review note (parent, 8 Des 2026): the streak-day reward is the retention hook — the referrer must keep checking in daily to protect the extra days, so one mint becomes a habit loop, not a one-off referral.
const SENTENCE =
  "Give every badge holder a referral link: each friend who mints a badge through it adds one day to the referrer's check-in streak, and five mints unlock a 'Recruiter' badge.";

const FILE_NAME = "entry.txt";

function writeEntry(): void {
  const directory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(directory, { recursive: true });
  const bytes = Buffer.from(SENTENCE, "utf8");
  writeFileSync(join(directory, FILE_NAME), bytes);
}

writeEntry();
