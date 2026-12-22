import type { Lesson } from "../../lib/types";

export const sumOfDigitsOfStringAfterConvert: Lesson = {
  question: 1945,
  statement:
    "You are given a string `s` of lowercase English letters and an integer `k`. Replace every letter with its position in the alphabet (a = 1, ..., z = 26) and concatenate those numbers into one integer. Then replace the integer with the sum of its digits, `k` times in total, and return the final integer.",
  example: {
    input: 's = "iiii", k = 1',
    output: "36",
    explanation: '"iiii" → "9999" → 9 + 9 + 9 + 9 = 36.',
  },
  tags: ["String", "Simulation"],
  approaches: [
    {
      id: "convert-then-sum",
      name: "Convert, then sum digits",
      tagline: "Build the mapped number as text, then add its digits once per round.",
      time: "O(n + k · log n)",
      space: "O(n)",
      pseudocode: [
        'converted = ""',
        "for ch in s:",
        "    converted += str(ord(ch) - ord('a') + 1)",
        "total = int(converted)",
        "repeat k times:",
        "    total = sum of the digits of total",
        "return total",
      ],
      code: `def get_lucky(s, k):
    converted = ""
    for ch in s:
        converted += str(ord(ch) - ord('a') + 1)
    total = int(converted)
    for _ in range(k):
        total = sum(int(d) for d in str(total))
    return total`,
      steps: [
        {
          title: "The loop visits 'i' first",
          body:
            "The most literal plan mirrors the statement: turn every letter into its alphabet position as text, then repeatedly add the digits.\n\nThe loop starts with the first character, `s[0] = 'i'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "converted", value: '""' }] },
          ],
        },
        {
          title: "Append 'i' → 9",
          body:
            "`'i'` is the 9th letter, so `ord('i') - ord('a') + 1 = 9`. The position is appended **as text**: `converted` becomes `\"9\"`.\n\nText matters here: `'z'` contributes `\"26\"`, which must stay two digits instead of collapsing to `2 + 6` too early.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "position", value: "9" },
                { name: "converted", value: '"9"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "All four letters → '9999'",
          body:
            "The same mapping runs for every letter: each `'i'` contributes `\"9\"`, so the concatenation is `\"9999\"`.\n\nConcatenating text is not adding numbers: `\"9\" + \"9\"` is `\"99\"`, while `9 + 9` is `18`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "converted", value: '"9999"', state: "found" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: 'int("9999") = 9999',
          body:
            "The text is parsed into one integer: `9999`. From now on the work happens on digits, not letters.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of total",
              values: [9, 9, 9, 9],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "9999", state: "new" }] },
          ],
        },
        {
          title: "Round 1: 9 + 9 = 18",
          body:
            "One transform adds every digit of `9999`. Take them left to right and start the running sum: `9 + 9 = 18`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits of total",
              values: [9, 9, 9, 9],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "9 + 9", tone: "amber" }],
            },
            { kind: "calc", left: "9", op: "+", right: "9", result: "18" },
          ],
        },
        {
          title: "Finish the round: 18 + 9 + 9 = 36",
          body:
            "Continue the running sum: `18 + 9 = 27`, then `27 + 9 = 36`. That is the digit sum of `9999`.\n\n`k = 1`, so this was the only round.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits of total",
              values: [9, 9, 9, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "18 + 9", op: "+", right: "9", result: "36" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "36", state: "found" },
                { name: "rounds left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 36",
          body:
            "The loop ran exactly `k = 1` time, so the final total is the answer: 36.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "total", value: "36", state: "found" }] },
            { kind: "answer", label: "return", value: "36", sub: '"iiii" · k = 1' },
          ],
        },
      ],
    },
    {
      id: "fold-while-converting",
      name: "Fold digits while converting",
      tagline: "Add each letter's digit sum immediately, then repeat only while the total can still shrink.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for ch in s:",
        "    v = ord(ch) - ord('a') + 1",
        "    total += v // 10 + v % 10",
        "while k > 1 and total > 9:",
        "    total = sum of the digits of total",
        "    k -= 1",
        "return total",
      ],
      code: `def get_lucky(s, k):
    total = 0
    for ch in s:
        v = ord(ch) - ord('a') + 1
        total += v // 10 + v % 10
    while k > 1 and total > 9:
        total = sum(int(d) for d in str(total))
        k -= 1
    return total`,
      steps: [
        {
          title: "One running total, no string",
          body:
            "Same input, smarter bookkeeping: instead of building `\"9999\"`, fold each letter's digit sum into a single integer as we meet it.\n\n`total` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "First 'i': v = 9",
          body:
            "Map the letter: `'i'` is the 9th letter, so `v = ord('i') - ord('a') + 1 = 9`.\n\n`v` is ready to be folded immediately - no concatenation needed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "9", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Fold 9: 9 // 10 + 9 % 10",
          body:
            "For a value `v`, the digit sum is tens plus ones: `v // 10 + v % 10`. With `v = 9` that is `0 + 9 = 9`.\n\n`total` goes from 0 to 9 - exactly the digit sum after the first letter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "9 // 10", op: "+", right: "9 % 10", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "Second 'i': total = 9 + 9 = 18",
          body:
            "The next letter gives the same `v = 9`. Add it to the running total: `9 + 9 = 18`.\n\nThis equals the digit sum of `\"99\"` - folding per letter is the same as summing the digits of the concatenation.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", left: "9", op: "+", right: "9", result: "18" },
            { kind: "vars", items: [{ name: "total", value: "18", state: "new" }] },
          ],
        },
        {
          title: "Two more letters → 36",
          body:
            "The remaining letters repeat the fold: `18 + 9 = 27`, then `27 + 9 = 36`.\n\nWe reached 36 without ever storing `\"9999\"` - that is the point of folding early.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "i", "i", "i"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "27", op: "+", right: "9", result: "36" },
            { kind: "vars", items: [{ name: "total", value: "36", state: "found" }] },
          ],
        },
        {
          title: "while check: k = 1 → stop",
          body:
            "The loop keeps folding only while `k > 1` **and** `total > 9`. Here `total = 36` still has two digits, but `k = 1` means no transforms remain.\n\nThe `total > 9` half handles the other case: a single-digit total can never change again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "total", value: "36" },
                { name: "k > 1", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 36",
          body:
            "With `k = 1` the answer is the first fold itself: 36.",
          note: {
            kind: "tip",
            title: "What the loop saves",
            text:
              'With k = 2 it would run once more: 36 → 3 + 6 = 9. For "zbax", k = 2: 8 + 2 + 1 + 6 = 17, then 17 → 8.',
          },
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "36", state: "found" },
                { name: "k", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "36", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
