import type { Lesson } from "../../lib/types";

export const addBinary: Lesson = {
  question: 67,
  statement:
    "Given two binary strings `a` and `b`, return their sum as a binary string. Each string is a non-empty sequence of '0' and '1' characters, most significant bit first.",
  example: {
    input: 'a = "11", b = "1"',
    output: '"100"',
    explanation: "11₂ + 1₂ = 3 + 1 = 4 = 100₂.",
  },
  tags: ["Math", "String", "Bit Manipulation", "Simulation"],
  approaches: [
    {
      id: "to-int",
      name: "Convert to int",
      tagline: "Parse both strings with int(x, 2), add, and format the result back with bin().",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "x = int(a, 2)",
        "y = int(b, 2)",
        "total = x + y",
        "return bin(total)[2:]",
      ],
      code: `def add_binary(a, b):
    x = int(a, 2)
    y = int(b, 2)
    total = x + y
    return bin(total)[2:]`,
      steps: [
        {
          title: 'Parse a: int("11", 2) = 3',
          body:
            "`int(s, 2)` reads a binary string: each bit is worth a power of two, `1·2 + 1·1 = 3`.\n\nPython does the whole conversion in one call - the string is never walked by hand.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3", state: "new" },
                { name: "place values", value: "2¹ 2⁰" },
              ],
            },
          ],
        },
        {
          title: 'Parse b: int("1", 2) = 1',
          body: "Same call on the shorter string: the single bit 1 is just 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["1"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "y", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add: 3 + 1 = 4",
          body: "Now it is ordinary integer addition - `3 + 1 = 4` - and the binary meaning is already encoded in the values.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "the sum in decimal",
            },
          ],
        },
        {
          title: 'Format back: bin(4) → "100"',
          body:
            '`bin(4)` returns `"0b100"`; slicing `[2:]` drops the `"0b"` prefix and leaves `"100"`.\n\nThe zero case still works: `bin(0)` is `"0b0"`, so `[2:]` gives `"0"` - no stray empty string.',
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Why this is not the real solution",
            text: "In C++ or Java the integer can overflow. The problem is meant to be solved digit by digit, the way the next two approaches do it.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"100"', sub: "3 + 1 = 4" },
          ],
        },
      ],
    },
    {
      id: "align-carry",
      name: "Align + carry",
      tagline: "Pad the shorter string on the left, then add column by column from the right with a carry.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "carry, out = 0, []",
        'for x, y in zip_longest(reversed(a), reversed(b), fillvalue="0"):',
        "    total = int(x) + int(y) + carry",
        "    carry, bit = divmod(total, 2)",
        "    out.append(str(bit))",
        "if carry:",
        '    out.append("1")',
        'return "".join(reversed(out))',
      ],
      code: `from itertools import zip_longest

def add_binary(a, b):
    carry, out = 0, []
    for x, y in zip_longest(reversed(a), reversed(b), fillvalue="0"):
        total = int(x) + int(y) + carry
        carry, bit = divmod(total, 2)
        out.append(str(bit))
    if carry:
        out.append("1")
    return "".join(reversed(out))`,
      steps: [
        {
          title: "Line the strings up from the right",
          body:
            'Both strings are read right to left, so their ones bits pair up. `reversed(b)` runs out first, and `zip_longest` fills the gap with `"0"`.\n\nWe trace `a = "11"` and `b = "1"`: the pairs are (1, 1) and then (1, padded 0).',
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              caption: "read right to left",
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["1"],
              states: { 0: "active" },
              pointers: [{ name: "y", index: 0 }],
              caption: "shorter - padded with 0 on the left",
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "0" },
                { name: "out", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "First column: 1 + 1 + 0",
          body:
            "Add the two bits and the carry: `1 + 1 + 0 = 2`. In binary that is `10` - two bits, but only one can be written.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 1: "compare" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["1"],
              states: { 0: "compare" },
              pointers: [{ name: "y", index: 0 }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "0",
              result: "2",
              verdict: "too-big",
              verdictText: "= 10₂, needs a carry",
            },
          ],
        },
        {
          title: "divmod(2, 2) → carry 1, bit 0",
          body:
            "`2 % 2 = 0` is the bit written now; `2 // 2 = 1` is the carry pushed into the next column. `out` becomes `[0]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 1: "out" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "array", label: "b", chars: true, values: ["1"], states: { 0: "out" }, caption: "b exhausted → next y is 0" },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "bit" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1", verdictText: "carry" },
            { kind: "array", label: "out (ones first)", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "Second column: 1 + 0 + 1",
          body:
            'The next pair is `x = 1` and the padding `y = "0"`, plus the carry: `1 + 0 + 1 = 2`.\n\nStill two in binary, so another carry is coming.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 0: "compare", 1: "out" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "array", label: "b", chars: true, values: ["1"], states: { 0: "out" } },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "= 10₂, needs a carry",
            },
          ],
        },
        {
          title: "Again carry 1, bit 0",
          body: "`divmod(2, 2)` gives carry 1 and bit 0 again, so `out` becomes `[0, 0]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 0: "out", 1: "out" },
            },
            { kind: "array", label: "b", chars: true, values: ["1"], states: { 0: "out" } },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "bit" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1", verdictText: "carry" },
            { kind: "array", label: "out (ones first)", values: [0, 0], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Loop over, carry 1 → prepend it",
          body:
            'Both strings are consumed but the carry is still 1, so the `if carry` block appends one more "1". `out = ["0", "0", "1"]`, and reversing gives `"100"`.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'out (ones first)',
              chars: true,
              values: ["0", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "answer", label: "return", value: '"100"', sub: "reverse of out" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk both strings from the right without padding; add bits + carry and append each bit.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "digit(s, k) = int(s[k]) if k >= 0 else 0",
        "i, j = len(a) - 1, len(b) - 1",
        "carry, out = 0, []",
        "while i >= 0 or j >= 0 or carry:",
        "    total = carry + digit(a, i) + digit(b, j)",
        "    bit, carry = total % 2, total // 2",
        "    out.append(bit)",
        "    i -= 1 ; j -= 1",
        'return "".join(reversed(out))',
      ],
      code: `def digit(s, k):
    return int(s[k]) if k >= 0 else 0

def add_binary(a, b):
    i, j = len(a) - 1, len(b) - 1
    carry, out = 0, []
    while i >= 0 or j >= 0 or carry:
        total = carry + digit(a, i) + digit(b, j)
        bit, carry = total % 2, total // 2
        out.append(str(bit))
        i -= 1
        j -= 1
    return "".join(reversed(out))`,
      steps: [
        {
          title: "Pointers at the last bit of each",
          body:
            "The optimal version skips padding entirely: `i` and `j` walk each string from its end, and a helper returns 0 once an index runs off the front.\n\nStarting state: `i = 1`, `j = 0`, `carry = 0`, `out = []`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["1"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "0" },
                { name: "out", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "First column: 0 + 1 + 1",
          body:
            "Compute the column total: carry plus both bits. `0 + 1 + 1 = 2`.\n\n`a[1]` and `b[0]` are the two bits involved - both are outlined above.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["1"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "0",
              result: "2",
              verdict: "too-big",
              verdictText: "= 10₂",
            },
          ],
        },
        {
          title: "Write bit 0, carry 1",
          body:
            "`2 % 2 = 0` is appended, `2 // 2 = 1` is the new carry. Both pointers step left: `i = 0`, and `j = -1` means b is exhausted.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 1: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "b", chars: true, values: ["1"], states: { 0: "out" }, caption: "j = -1 → digit(b, j) returns 0" },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "bit" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1", verdictText: "carry" },
            { kind: "array", label: "out (ones first)", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "Second column: 1 + 0 + 1",
          body:
            "Now `i = 0` still has a bit, `j = -1` contributes 0, and the carry is 1: `1 + 0 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 0: "compare", 1: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "b", chars: true, values: ["1"], states: { 0: "out" } },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "= 10₂",
            },
          ],
        },
        {
          title: "Write bit 0 again, carry 1",
          body:
            "`divmod(2, 2)` gives bit 0 and carry 1 once more. Now `i = -1` and `j = -2`, so both strings are consumed - but the loop condition also checks the carry.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1"],
              states: { 0: "out", 1: "out" },
            },
            { kind: "array", label: "b", chars: true, values: ["1"], states: { 0: "out" } },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "bit" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1", verdictText: "carry" },
            { kind: "array", label: "out (ones first)", values: [0, 0], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Final column: just the carry",
          body:
            "Even with no bits left, `carry = 1` keeps the loop alive: `total = 1 + 0 + 0 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "carry", value: "1", state: "active" },
                { name: "a bit", value: "0" },
                { name: "b bit", value: "0" },
              ],
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Write bit 1, carry 0",
          body: "`1 % 2 = 1` and `1 // 2 = 0`. The loop condition is now false, so the loop ends with `out = [0, 0, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "2", result: "1", verdictText: "bit" },
            { kind: "calc", left: "1", op: "//", right: "2", result: "0", verdictText: "carry" },
            { kind: "array", label: "out (ones first)", values: [0, 0, 1], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: 'Reverse out → "100"',
          body:
            '`out` holds the bits ones first, so `"".join(reversed(out))` produces `"100"`.\n\nEach character was visited once, and the only extra storage is the output itself - O(1) extra space.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "answer",
              chars: true,
              values: ["1", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"100"', sub: 'a = "11" + b = "1"' },
          ],
        },
      ],
    },
  ],
};
