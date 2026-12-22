import type { Lesson } from "../../lib/types";

export const encodeNumber: Lesson = {
  question: 1256,
  statement:
    "This is a hidden sequence: you are given `num`, the index in an infinite list of strings, and must return the string at that index. The list is generated level by level - level k contains every k-bit binary string - so the answer is the binary representation of `num + 1` with its leading bit removed.",
  example: {
    input: "num = 23",
    output: '"1000"',
    explanation: "24 in binary is 11000; drop the leading 1 and you get 1000.",
  },
  tags: ["Bit Manipulation", "Math"],
  approaches: [
    {
      id: "levels",
      name: "Decode the level",
      tagline: "num + 1 tells you exactly which level and offset you are at.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "n = num + 1",
        "level = bit_length(n) - 1",
        "offset = n - 2**level",
        "return offset as a level-bit binary string",
      ],
      code: `def encode(num):
    n = num + 1
    level = n.bit_length() - 1
    offset = n - (1 << level)
    return format(offset, f"0{level}b") if level else ""`,
      steps: [
        {
          title: "The list is built in levels",
          body:
            "Level 0 holds the empty string (index 0). Level 1 holds `\"0\"`, `\"1\"` (indices 1-2). Level 2 holds all 2-bit strings (indices 3-6), and so on.\n\nLevel k starts at index `2^k − 1` and has `2^k` entries. So `num + 1 = 24` lands in level 4, because 16 ≤ 24 < 32.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "the string list", values: ['""', '"0"', '"1"', '"00"', '"01"', '"10"', '"11"'], states: { 5: "visited" }, caption: "flat view - each level doubles" },
            { kind: "vars", items: [{ name: "num", value: "23" }, { name: "n = num + 1", value: "24", state: "active" }] },
          ],
        },
        {
          title: "Level from the bit length",
          body:
            "`24` in binary is `11000` - five bits - so `level = 5 − 1 = 4`. The level is also the number of bits in the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "bit_length(24)", op: "−", right: "1", result: "4", verdictText: "level 4 · 4-bit strings" },
            { kind: "vars", items: [{ name: "level", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Offset inside the level",
          body:
            "Level 4 starts at index 15 (`2^4 − 1`). Our index is 23, so we are the `24 − 16 = 8`-th entry of the level (counting from 1).\n\n`offset = n − 2^level = 24 − 16 = 8`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "24", op: "−", right: "16", result: "8", verdictText: "8th entry of level 4" },
            { kind: "array", label: "level 4", values: ["0000", "0001", "0010", "0011", "0100", "0101", "0110", "0111", "1000", "1001", "1010", "1011", "1100", "1101", "1110", "1111"], states: { 7: "active" }, pointers: [{ name: "offset", index: 7 }], caption: "offset 8 → index 7 (0-based)" },
          ],
        },
        {
          title: "Format the offset",
          body:
            "`format(8, \"04b\")` pads 8 to four bits: `1000`. That is the answer for `num = 23`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "format(8, 04b)", op: "=", right: "", result: '"1000"', verdict: "match", verdictText: "the encoded string" },
            { kind: "answer", label: "return", value: '"1000"' },
          ],
        },
        {
          title: "Edge cases",
          body:
            "`num = 2` → `n = 3` (`11`), level 1, offset 1 → `\"1\"`.\n\n`num = 0` → `n = 1`, level 0 - there are no bits to keep, so the answer is the empty string `\"\"`.",
          pseudoLine: 4,
          codeLine: 5,
          note: { kind: "notice", title: "Empty string is valid", text: "Index 0 is the empty string; the ternary `if level else \"\"` handles it." },
          visual: [
            { kind: "hash", label: "quick checks", entries: [
              { key: "num = 2", value: '"1"' },
              { key: "num = 0", value: '""' },
              { key: "num = 23", value: '"1000"', state: "found" },
            ] },
          ],
        },
      ],
    },
    {
      id: "binary-strip",
      name: "Binary of num + 1",
      tagline: "Write n = num + 1 in binary, then delete the first character.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "n = num + 1",
        "bits = binary(n)",
        "return bits[1:]",
      ],
      code: `def encode(num):
    bits = bin(num + 1)[2:]
    return bits[1:]`,
      steps: [
        {
          title: "Add one",
          body: "The list of strings is really just the binary numbers 1, 2, 3, … with their leading 1 removed. So start from `n = num + 1 = 24`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "num", value: "23" }, { name: "n", value: "24", state: "active" }] },
            { kind: "hash", label: "n → string", entries: [{ key: "1", value: '""' }, { key: "2", value: '"0"' }, { key: "3", value: '"1"' }, { key: "4", value: '"00"' }] },
          ],
        },
        {
          title: "Write it in binary",
          body: "`bin(24)` gives `'0b11000'`; slicing `[2:]` drops the `'0b'` prefix, leaving `'11000'`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "array", label: "bits of 24", values: [1, 1, 0, 0, 0], states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited" }, caption: "11000" },
          ],
        },
        {
          title: "Drop the leading 1",
          body: "The leading bit only encodes the level, so remove it: `'11000'[1:] = '1000'`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "array", label: "bits after [1:]", values: [1, 0, 0, 0], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: '"1000"' },
          ],
        },
        {
          title: "Same rule, other inputs",
          body: "`num = 2` → `bin(3)[2:][1:] = '1'`. `num = 0` → `bin(1)[2:][1:] = ''`.\n\nOne expression covers every case, including the empty string.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "results", entries: [{ key: "num = 2", value: '"1"' }, { key: "num = 0", value: '""' }] },
          ],
        },
      ],
    },
    {
      id: "repeat-and-flip",
      name: "Repeat and flip",
      tagline: "The reference trick: peel bits of num itself, flipping each one.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "result = []",
        "while num > 0:",
        "    append '1' if num is even else '0'",
        "    num = (num - 1) // 2",
        "return the reversed result",
      ],
      code: `def encode(num):
    result = []
    while num:
        result.append("0" if num % 2 else "1")
        num = (num - 1) // 2
    return "".join(reversed(result))`,
      steps: [
        {
          title: "num = 23: odd → '0'",
          body:
            "This is the reference solution's trick: it never adds 1. Each round looks at the parity of the **current** num, appends the **flipped** bit, then sets `num = (num − 1) // 2`.\n\n`23 % 2 = 1` (odd) → append `'0'`; `num = 22 // 2 = 11`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "23 % 2", op: "=", right: "", result: "1", verdictText: "odd → append '0'" },
            { kind: "array", label: "result (low bits first)", values: ["0"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "num", value: "11", state: "active" }] },
          ],
        },
        {
          title: "num = 11: odd → '0'",
          body: "`11 % 2 = 1` → append `'0'`; `num = 10 // 2 = 5`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "11 % 2", op: "=", right: "", result: "1", verdictText: "odd → append '0'" },
            { kind: "array", label: "result", values: ["0", "0"], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "num", value: "5", state: "active" }] },
          ],
        },
        {
          title: "num = 5: odd → '0'",
          body: "`5 % 2 = 1` → append `'0'`; `num = 4 // 2 = 2`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "5 % 2", op: "=", right: "", result: "1", verdictText: "odd → append '0'" },
            { kind: "array", label: "result", values: ["0", "0", "0"], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "num", value: "2", state: "active" }] },
          ],
        },
        {
          title: "num = 2: even → '1'",
          body: "`2 % 2 = 0` (even) → append the flipped bit `'1'`; `num = 1 // 2 = 0` and the loop stops.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2 % 2", op: "=", right: "", result: "0", verdictText: "even → append '1'" },
            { kind: "array", label: "result", values: ["0", "0", "0", "1"], states: { 3: "active" } },
            { kind: "vars", items: [{ name: "num", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Reverse and join",
          body: "The bits were collected from the least significant end, so reverse them: `'0001'` reversed is `'1000'` - the same answer as the other approaches.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: ["0", "0", "0", "1"], caption: "before reverse" },
            { kind: "array", label: "reversed", values: ["1", "0", "0", "0"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: '"1000"' },
          ],
        },
      ],
    },
  ],
};
