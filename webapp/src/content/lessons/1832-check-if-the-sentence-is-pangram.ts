import type { CellState, Lesson } from "../../lib/types";

const SENTENCE = "thequickbrownfoxjumpsoverthelazydog".split("");

/** Colour the first occurrence of every letter in `letters` as found. */
const firstSeen = (letters: string): Record<number, CellState> => {
  const states: Record<number, CellState> = {};
  for (const ch of letters) states[SENTENCE.indexOf(ch)] = "found";
  return states;
};

/** All 26 alphabet cells marked as seen. */
const everyLetter = (): Record<number, CellState> => {
  const states: Record<number, CellState> = {};
  for (let i = 0; i < 26; i++) states[i] = "found";
  return states;
};

const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

export const checkIfTheSentenceIsPangram: Lesson = {
  question: 1832,
  statement:
    "A pangram is a sentence where every letter of the English alphabet appears at least once. Given a string `sentence` of lowercase English letters, return `true` if it is a pangram, and `false` otherwise.",
  example: {
    input: 'sentence = "thequickbrownfoxjumpsoverthelazydog"',
    output: "true",
    explanation: "Every letter from 'a' to 'z' appears at least once.",
  },
  tags: ["String", "Hash Table", "Bit Manipulation"],
  approaches: [
    {
      id: "alphabet-scan",
      name: "Scan the alphabet",
      tagline: "For each of the 26 letters, search the whole sentence for it.",
      time: "O(26·n) = O(n)",
      space: "O(1)",
      pseudocode: [
        'for letter in "abcdefghijklmnopqrstuvwxyz":',
        "    if letter not in sentence:",
        "        return False",
        "return True",
      ],
      code: `def check_if_pangram(sentence):
    for letter in "abcdefghijklmnopqrstuvwxyz":
        if letter not in sentence:
            return False
    return True`,
      steps: [
        {
          title: "Check 'a': found at index 29",
          body:
            "A pangram must contain **every** letter, so the most literal solution walks the alphabet and searches the sentence for each one.\n\nPython's `in` scans left to right - the only `'a'` sits at index 29, so this check passes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 29: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "letter", value: "'a'" },
                { name: "check", value: "found at 29", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check 'b': found at index 8",
          body:
            "Next letter: `'b'`. The sentence is searched again from the start and `'b'` turns up at index 8.\n\nTwo down, twenty-four to go.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 29: "visited", 8: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "letter", value: "'b'" },
                { name: "check", value: "found at 8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check 'c': found at index 6",
          body:
            "`'c'` appears at index 6, so the third check passes too.\n\nNothing has returned `False` so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 29: "visited", 8: "visited", 6: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "letter", value: "'c'" },
                { name: "check", value: "found at 6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Letters d through y: all present",
          body:
            "Every remaining letter shows up somewhere too - `'d'` at 32, `'e'` at 2, ... `'y'` at 31. Replaying 22 identical checks would show nothing new, so fast-forward to the last letter.\n\nThe sentence has not returned `False` once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: firstSeen("abcdefghijklmnopqrstuvwxy"),
            },
            { kind: "vars", items: [{ name: "checked", value: "25 / 26" }] },
          ],
        },
        {
          title: "Check 'z': found at index 30",
          body:
            "The final letter: `'z'` is at index 30, so all 26 checks have passed.\n\nThe loop simply runs out of letters.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: firstSeen("abcdefghijklmnopqrstuvwxyz"),
            },
            {
              kind: "vars",
              items: [
                { name: "letter", value: "'z'" },
                { name: "check", value: "found at 30", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Loop finished → return True",
          body:
            "No letter was missing, so the loop completes and the last line returns `True`.\n\nBut look at the cost: 26 membership scans, each up to 35 characters - O(26·n) work to learn something a single pass could tell us.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "The sentence is re-scanned once per letter. A set or a bitmask can record everything in one pass instead.",
          },
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: firstSeen("abcdefghijklmnopqrstuvwxyz"),
            },
            { kind: "answer", label: "return", value: "true", sub: "all 26 letters present" },
          ],
        },
      ],
    },
    {
      id: "set",
      name: "Set of letters",
      tagline: "Collect the distinct characters as you scan; 26 of them means pangram.",
      time: "O(n)",
      space: "O(1) - at most 26 entries",
      pseudocode: [
        "letters = set()",
        "for ch in sentence:",
        "    letters.add(ch)",
        "return len(letters) == 26",
      ],
      code: `def check_if_pangram(sentence):
    letters = set()
    for ch in sentence:
        letters.add(ch)
    return len(letters) == 26`,
      steps: [
        {
          title: "index 0: add 't'",
          body:
            "Instead of searching 26 times, make one pass and remember every character in a **set** - duplicates collapse automatically.\n\n`ch = 't'` is new, so the set grows to one entry.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "letters (first index)", entries: [{ key: "t", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "len(letters)", value: "1" }] },
          ],
        },
        {
          title: "index 1: add 'h'",
          body:
            "`'h'` is also new - the set becomes `{t, h}`.\n\nEach character is examined exactly once, no matter how many letters are still missing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "letters (first index)",
              entries: [
                { key: "t", value: "0" },
                { key: "h", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(letters)", value: "2" }] },
          ],
        },
        {
          title: "index 2: add 'e'",
          body:
            "Three distinct letters so far: `{t, h, e}`.\n\nKeep going - repeats are about to happen, and they are the interesting case.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "letters (first index)",
              entries: [
                { key: "t", value: "0" },
                { key: "h", value: "1" },
                { key: "e", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(letters)", value: "3" }] },
          ],
        },
        {
          title: "index 14: 'o' is already there",
          body:
            "The first repeat: `'o'` was added at index 10, and here it is again at index 14. `add` is idempotent - the set does not change and still holds 14 letters.\n\nThis is exactly why duplicates cost nothing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: { 14: "active" },
              pointers: [{ name: "i", index: 14 }],
              window: { from: 0, to: 14 },
            },
            {
              kind: "hash",
              label: "letters (first index)",
              entries: [
                { key: "t", value: "0" },
                { key: "h", value: "1" },
                { key: "e", value: "2" },
                { key: "q", value: "3" },
                { key: "u", value: "4" },
                { key: "i", value: "5" },
                { key: "c", value: "6" },
                { key: "k", value: "7" },
                { key: "b", value: "8" },
                { key: "r", value: "9" },
                { key: "o", value: "10", state: "found" },
                { key: "w", value: "11" },
                { key: "n", value: "12" },
                { key: "f", value: "13" },
              ],
            },
            { kind: "vars", items: [{ name: "len(letters)", value: "14 (unchanged)" }] },
          ],
        },
        {
          title: "Scan complete: 26 letters",
          body:
            "After index 34 the whole sentence has been read. Every letter of the alphabet was added at least once, so the set holds exactly 26 entries.\n\nSorted, they are `a` through `z` - each row shows where that letter first appeared.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: SENTENCE,
              states: firstSeen("abcdefghijklmnopqrstuvwxyz"),
              window: { from: 0, to: 34 },
            },
            {
              kind: "hash",
              label: "letters (first index)",
              entries: [
                { key: "a", value: "29", state: "found" },
                { key: "b", value: "8", state: "found" },
                { key: "c", value: "6", state: "found" },
                { key: "d", value: "32", state: "found" },
                { key: "e", value: "2", state: "found" },
                { key: "f", value: "13", state: "found" },
                { key: "g", value: "34", state: "found" },
                { key: "h", value: "1", state: "found" },
                { key: "i", value: "5", state: "found" },
                { key: "j", value: "16", state: "found" },
                { key: "k", value: "7", state: "found" },
                { key: "l", value: "28", state: "found" },
                { key: "m", value: "18", state: "found" },
                { key: "n", value: "12", state: "found" },
                { key: "o", value: "10", state: "found" },
                { key: "p", value: "19", state: "found" },
                { key: "q", value: "3", state: "found" },
                { key: "r", value: "9", state: "found" },
                { key: "s", value: "20", state: "found" },
                { key: "t", value: "0", state: "found" },
                { key: "u", value: "4", state: "found" },
                { key: "v", value: "22", state: "found" },
                { key: "w", value: "11", state: "found" },
                { key: "x", value: "15", state: "found" },
                { key: "y", value: "31", state: "found" },
                { key: "z", value: "30", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "len(letters)", value: "26" }] },
          ],
        },
        {
          title: "len(letters) == 26 → True",
          body:
            "26 distinct letters equals the alphabet size, so return `True`.\n\nOne pass over the sentence and at most 26 stored entries - O(n) time and O(1) space. The bitmask next does the same job with a single integer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(letters)", value: "26", state: "found" },
                { name: "alphabet size", value: "26" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "bitmask",
      name: "Bitmask",
      tagline: "One integer holds the whole alphabet: bit i is set when letter i has been seen.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "mask = 0",
        "for ch in sentence:",
        "    bit = ord(ch) - ord('a')",
        "    mask |= 1 << bit",
        "return mask == (1 << 26) - 1",
      ],
      code: `def check_if_pangram(sentence):
    mask = 0
    for ch in sentence:
        bit = ord(ch) - ord("a")
        mask |= 1 << bit
    return mask == (1 << 26) - 1`,
      steps: [
        {
          title: "One integer for the whole alphabet",
          body:
            "A set of 26 letters is really 26 yes/no bits, so pack them into a single integer: bit `i` is 1 when letter `i` has been seen.\n\nStart with `mask = 0`. The finish line is `(1 << 26) - 1 = 67108863` - all 26 bits set.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "alphabet", chars: true, values: ALPHABET },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "target", value: "67108863" },
              ],
            },
          ],
        },
        {
          title: "ch = 't' → set bit 19",
          body:
            "`ord('t') - ord('a') = 116 - 97 = 19`. Shifting 1 left by 19 gives `2¹⁹ = 524288`, and OR-ing it into the mask sets exactly that bit.\n\nOne bit set so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "alphabet", chars: true, values: ALPHABET, states: { 19: "found" } },
            { kind: "calc", label: "1 << bit", left: "1", op: "<<", right: "19", result: "524288" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "524288" },
                { name: "bits set", value: "1" },
              ],
            },
          ],
        },
        {
          title: "ch = 'h' → set bit 7",
          body:
            "`'h'` is letter 7, so `1 << 7 = 128`. OR it in: `524288 | 128 = 524416`.\n\nTwo different bits - no collision.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: ALPHABET,
              states: { 19: "found", 7: "found" },
            },
            { kind: "calc", label: "mask | (1 << 7)", left: "524288", op: "|", right: "128", result: "524416" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "524416" },
                { name: "bits set", value: "2" },
              ],
            },
          ],
        },
        {
          title: "ch = 'e' → set bit 4",
          body:
            "`'e'` is letter 4: `1 << 4 = 16`, and `524416 | 16 = 524432`.\n\nThree bits now: e, h and t.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: ALPHABET,
              states: { 19: "found", 7: "found", 4: "found" },
            },
            { kind: "calc", label: "mask | (1 << 4)", left: "524416", op: "|", right: "16", result: "524432" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "524432" },
                { name: "bits set", value: "3" },
              ],
            },
          ],
        },
        {
          title: "'t' again → bit already set",
          body:
            "Index 25 is another `'t'`, so bit 19 again: `524432 | 524288 = 524432`.\n\nOR can never set a bit twice - the mask is unchanged and still has 3 bits. Duplicates cost nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: ALPHABET,
              states: { 19: "active", 7: "found", 4: "found" },
            },
            { kind: "calc", label: "mask | (1 << 19)", left: "524432", op: "|", right: "524288", result: "524432" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "524432 (unchanged)" },
                { name: "bits set", value: "3" },
              ],
            },
          ],
        },
        {
          title: "All bits set → return True",
          body:
            "After index 34 every letter has appeared, so all 26 bits are 1: `mask = 67108863 = (1 << 26) - 1`.\n\nThe comparison against the target is true, so the answer is a pangram - one pass, one integer, no set at all.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "alphabet",
              chars: true,
              values: ALPHABET,
              states: everyLetter(),
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "67108863", state: "found" },
                { name: "target", value: "67108863" },
                { name: "bits set", value: "26" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "mask == (1 << 26) - 1" },
          ],
        },
      ],
    },
  ],
};
