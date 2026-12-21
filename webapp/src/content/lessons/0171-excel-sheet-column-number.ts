import type { Lesson } from "../../lib/types";

export const excelSheetColumnNumber: Lesson = {
  question: 171,
  statement:
    "Given a column title `columnTitle` as it appears in an Excel sheet, return its corresponding column number. It works like base 26, except the digits are 1-indexed: `A` = 1, `B` = 2, ..., `Z` = 26, `AA` = 27 - there is no zero digit.",
  example: {
    input: 'columnTitle = "AB"',
    output: "28",
    explanation: 'A = 1 in the 26s place and B = 2 in the 1s place: 1 · 26 + 2 = 28. ("ZY" = 26 · 26 + 25 = 701.)',
  },
  tags: ["String", "Math"],
  approaches: [
    {
      id: "place-values",
      name: "Place values",
      tagline: "Read the definition literally: each letter is a digit times a power of 26.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "n = len(s)",
        "for i, ch in enumerate(s):",
        "    digit = ord(ch) - ord('A') + 1",
        "    place = 26 ** (n - 1 - i)",
        "    total += digit * place",
        "return total",
      ],
      code: `def title_to_number(s):
    total = 0
    n = len(s)
    for i, ch in enumerate(s):
        digit = ord(ch) - ord('A') + 1
        place = 26 ** (n - 1 - i)
        total += digit * place
    return total`,
      steps: [
        {
          title: "Two letters, two places",
          body:
            '`"AB"` is a two-digit number in base 26: `A` sits in the 26s place and `B` in the 1s place. The literal approach computes each place value with a power, multiplies by the digit, and adds everything up.\n\nWith `n = 2` the places are 26¹ and 26⁰.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              indexLabels: [26, 1],
              caption: "place value under each position",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Digit of 'A': 65 − 64",
          body:
            "Letters become digits through their ASCII codes: `ord('A') = 65`, so the digit is `65 − 64 = 1`. For `Z` it would be `90 − 64 = 26`.\n\nCompute the digit before touching the place value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "digit = ord(ch) − 64", left: "65", op: "−", right: "64", result: "1" },
          ],
        },
        {
          title: "Place of A: 26 ** 1 = 26",
          body:
            "`i = 0`, so the exponent is `n − 1 − i = 2 − 1 − 0 = 1`: the leftmost letter is worth 26s, not 1s.\n\n`26 ** 1 = 26`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "place = 26 ** (n − 1 − i)", left: "26", op: "**", right: "1", result: "26" },
          ],
        },
        {
          title: "total += 1 × 26",
          body:
            "Multiply digit by place - `1 × 26 = 26` - then add it to the running total, which was 0.\n\nAfter the first letter `total = 26`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              states: { 0: "visited" },
            },
            { kind: "calc", left: "1", op: "×", right: "26", result: "26" },
            { kind: "calc", left: "0", op: "+", right: "26", result: "26" },
            { kind: "vars", items: [{ name: "total", value: "26", state: "new" }] },
          ],
        },
        {
          title: "Digit of 'B': 66 − 64",
          body:
            "Move to `i = 1`: `ord('B') = 66`, so the digit is `66 − 64 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "digit = ord(ch) − 64", left: "66", op: "−", right: "64", result: "2" },
          ],
        },
        {
          title: "Place of B: 26 ** 0 = 1",
          body:
            "The rightmost letter always has place 1 - it is the 1s digit: `26 ** 0 = 1`.\n\nAny number to the power 0 is 1, which is exactly why the last letter counts once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "place = 26 ** (n − 1 − i)", left: "26", op: "**", right: "0", result: "1" },
          ],
        },
        {
          title: "total += 2 × 1",
          body:
            "`2 × 1 = 2`, and the running total was 26: `26 + 2 = 28`.\n\nThat is `\"AB\"` read as base 26 with A = 1, B = 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "columnTitle",
              chars: true,
              values: ["A", "B"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "26", op: "+", right: "2", result: "28" },
            { kind: "vars", items: [{ name: "total", value: "28", state: "found" }] },
          ],
        },
        {
          title: "Check the math on ZY",
          body:
            "Before returning, run the same arithmetic on LeetCode's other example. `Z = 26` at place 26 gives `26 × 26 = 676`; `Y = 25` at place 1 gives 25. Together: `676 + 25 = 701`.\n\nThe loop handles any length: longer titles simply have more places.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'columnTitle = "ZY"',
              chars: true,
              values: ["Z", "Y"],
              indexLabels: [26, 1],
              states: { 0: "compare", 1: "compare" },
              caption: "Z = 26, Y = 25",
            },
            { kind: "calc", left: "26", op: "×", right: "26", result: "676" },
            { kind: "calc", left: "676", op: "+", right: "25", result: "701" },
            { kind: "answer", label: "check", value: "701", sub: 'columnTitle = "ZY"' },
          ],
        },
        {
          title: "Return 28",
          body: "The loop is done, so the running total is the answer for the traced example.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "28", sub: 'columnTitle = "AB"' }],
        },
      ],
    },
    {
      id: "recursion",
      name: "Recursion on the prefix",
      tagline: "The last letter is the 1s digit; the prefix is worth 26 times more. Peel letters off the right.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "def value(i):",
        "    if i < 0: return 0",
        "    last = ord(s[i]) - ord('A') + 1",
        "    return value(i - 1) * 26 + last",
        "return value(len(s) - 1)",
      ],
      code: `def title_to_number(s):
    def value(i):
        if i < 0:
            return 0
        last = ord(s[i]) - ord('A') + 1
        return value(i - 1) * 26 + last
    return value(len(s) - 1)`,
      steps: [
        {
          title: "Read from the right",
          body:
            'A column title is built recursively: the last letter is the 1s digit, and everything before it is worth 26 times more. `value(i)` returns the number encoded by `s[0..i]`.\n\nStart the call at the last index: `value(1)` for `"AB"`.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "value(1)", args: 's = "AB"', state: "active" }] },
          ],
        },
        {
          title: "value(1): last = 'B' = 2",
          body:
            "Inside `value(1)`, `i = 1 ≥ 0`, so this is not the base case. Convert the last letter: `ord('B') = 66`, and `66 − 64 = 2`.\n\nBut the return line needs `value(0)` first - the prefix is not known yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "last = ord(s[i]) − 64", left: "66", op: "−", right: "64", result: "2" },
            { kind: "frames", label: "call stack", frames: [{ name: "value(1)", args: "last = 2", state: "active" }] },
          ],
        },
        {
          title: "Recurse: value(0)",
          body:
            "`value(1)` pauses and pushes `value(0)` on top of the call stack. Index 0 still holds a letter (`'A'`), so the recursion goes one level deeper.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "value(0)", state: "active" },
                { name: "value(1)", args: "last = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "value(0): last = 'A' = 1",
          body: "`ord('A') = 65` and `65 − 64 = 1`.\n\nOnce again the prefix `value(−1)` must be resolved before this frame can return.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "last = ord(s[i]) − 64", left: "65", op: "−", right: "64", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "value(0)", args: "last = 1", state: "active" },
                { name: "value(1)", args: "last = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Recurse: value(−1)",
          body: "The index moves past the start of the string. This call will hit the base case immediately.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "value(−1)", state: "active" },
                { name: "value(0)", args: "last = 1", state: "waiting" },
                { name: "value(1)", args: "last = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: return 0",
          body:
            "`i < 0` means there are no letters left - the empty prefix is worth 0. This is what stops the recursion.\n\nThe 0 now flows back into `value(0)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "value(−1)", args: "i < 0 → 0", state: "returning" },
                { name: "value(0)", args: "last = 1", state: "waiting" },
                { name: "value(1)", args: "last = 2", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Unwind value(0): 0 × 26 + 1",
          body:
            "`value(0)` resumes with the prefix value 0: shift it one place (`0 × 26 = 0`) and add this letter's digit: `0 + 1 = 1`.\n\nSo `value(0) = 1`, which is exactly `A`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0 × 26", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "value(0)", args: "= 1", state: "returning" },
                { name: "value(1)", args: "last = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind value(1): 1 × 26 + 2 = 28",
          body:
            "Back in the outer frame: `1 × 26 = 26`, then `26 + 2 = 28`.\n\nThe recursion is just Horner's rule run from the right - every unwind multiplies the prefix by 26 and adds one digit.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1 × 26", op: "+", right: "2", result: "28" },
            { kind: "frames", label: "call stack", frames: [{ name: "value(1)", args: "= 28", state: "done" }] },
            { kind: "answer", label: "return", value: "28", sub: 'columnTitle = "AB"' },
          ],
        },
      ],
    },
    {
      id: "horner",
      name: "Horner's rule",
      tagline: "One running total: shift it left by 26, then add the next digit. No powers needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for ch in s:",
        "    digit = ord(ch) - ord('A') + 1",
        "    result = result * 26 + digit",
        "return result",
      ],
      code: `def title_to_number(s):
    result = 0
    for ch in s:
        digit = ord(ch) - ord('A') + 1
        result = result * 26 + digit
    return result`,
      steps: [
        {
          title: "One running total",
          body:
            "Instead of powers, keep a single number. For each letter: shift what you already have one place left (`× 26`), then drop the new digit into the 1s place (`+ digit`).\n\nThis is Horner's rule - the same evaluation as before, just factored.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "'A' → digit 1",
          body: "`ord('A') = 65`, so `digit = 65 − 64 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", label: "digit = ord(ch) − 64", left: "65", op: "−", right: "64", result: "1" },
          ],
        },
        {
          title: "result = 0 × 26 + 1",
          body:
            "The running total before this letter is 0. Shift it: `0 × 26 = 0`. Add the digit: `0 + 1 = 1`.\n\nAfter `A` the value is 1 - the same number the place-value method gives for `A`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "×", right: "26", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "1", state: "new" }] },
          ],
        },
        {
          title: "'B' → digit 2",
          body: "`ord('B') = 66`, so `digit = 66 − 64 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", label: "digit = ord(ch) − 64", left: "66", op: "−", right: "64", result: "2" },
          ],
        },
        {
          title: "result = 1 × 26 + 2",
          body:
            "Shift: `1 × 26 = 26` - the `A` now sits in the 26s place. Add `B`: `26 + 2 = 28`.\n\nOne accumulator did the work of both powers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "26", result: "26" },
            { kind: "calc", left: "26", op: "+", right: "2", result: "28" },
            { kind: "vars", items: [{ name: "result", value: "28", state: "found" }] },
          ],
        },
        {
          title: "Return 28",
          body: "The loop is done - the accumulator is the column number.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "28", sub: 'columnTitle = "AB"' }],
        },
      ],
    },
  ],
};
