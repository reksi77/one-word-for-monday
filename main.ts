// one-word-for-monday — writes a single word to replace Monday.
//
// The word: Larkday. A calendar-style proper noun: "lark" is a concrete
// noun (the morning songbird), compounded with "-day" the way Thursday
// is Thor's day. Brisk, two syllables, easy to say once and remember,
// and it slides into any sentence Monday fits: "See you on Larkday.",
// "Larkday morning.", "Next Larkday, we launch.", "Happy Larkday!"
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Larkday";
const OUT = "/output/entry.txt";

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

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, WORD, "utf8"); // no trailing newline: exactly 7 bytes
console.log(`wrote ${WORD.length} characters to ${OUT}`);
