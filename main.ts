// one-word-for-monday — writes a single word to replace Monday.
//
// The word: Larkday. A calendar-style proper noun: "lark" is a concrete
// noun (the morning songbird), compounded with "-day" the way Thursday
// is Thor's day. Brisk, two syllables, easy to say once and remember,
// and it slides into any sentence Monday fits: "See you on Larkday.",
// "Larkday morning.", "Next Larkday, we launch.", "Happy Larkday!"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Larkday";
const OUT = "/output/entry.txt";

// Words almost certainly already claimed by an earlier receipt, or one of
// the judge's fixed texts: a duplicate word is never judged at all (the
// one-emoji "ant" case). Refuse them here so a typo can never ship one.
const CLAIMED = new Set([
  "Monday", "Moonday", "Funday", "Grinday", "Bluesday",
  "Mundane", "Newday", "Dread", "Gloom",
]);

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1-20 characters,
// not only whitespace. One word, no spaces, letters only.
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`word must be 1-20 characters, got ${WORD.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error("word must contain no whitespace");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("word must be letters only");
}
if (CLAIMED.has(WORD)) {
  throw new Error(`word ${WORD} is too obvious and likely already claimed`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, WORD, "utf8"); // no trailing newline: exactly 7 bytes

// Read back and verify: the file on disk must be byte-for-byte the word.
const back = readFileSync(OUT, "utf8");
if (back !== WORD) {
  throw new Error(`entry.txt mismatch: wrote ${JSON.stringify(WORD)}, read back ${JSON.stringify(back)}`);
}
console.log(`wrote ${WORD.length} characters to ${OUT} (verified)`);
