import type { Lesson } from "../../lib/types";

export const convertToBase2: Lesson = {
  question: 1017,
  statement:
    "Given an integer `n`, return a binary string representing `n` in base `−2`. The digits are still only `0` and `1`, but the place values alternate sign: 1, −2, 4, −8, …",
  example: {
    input: "n = 2",
    output: '"110"',
    explanation: "1 × 4 + 1 × (−2) + 0 × 1 = 2.",
  },
  tags: ["Math", "Bit Manipulation"],
  approaches: [
    {
      id: "peel-last-digit",
      name: "Peel the last digit",
      tagline: "The last digit is n % 2 - write it, remove it by dividing (n - digit) by −2.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "digits = []",
        "while n != 0:",
        "    bit = n % 2",
        "    digits.append(bit)",
        "    n = (n - bit) // -2",
        "return reverse(digits) as a string",
      ],
      code: `def to_neg_base(n):
    digits = []
    while n:
        bit = n % 2
        digits.append(str(bit))
        n = (n - bit) // -2
    return "".join(reversed(digits)) or "0"`,
      steps: [
        {
          title: "n = 2 · last digit = 2 % 2",
          body:
            "The rightmost digit of a base −2 number sits on the `1` place, so it must have the same parity as `n`. `2 % 2 = 0` - the last digit is `0`.\n\nCompute the digit first; nothing is removed from `n` yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "last digit",
              left: "2",
              op: "mod",
              right: "2",
              result: "0",
            },
            { kind: "vars", label: "n", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "Append 0 · n = 2 ÷ −2 = −1",
          body:
            "Store the digit, then remove it: `n = (n − bit) / −2 = (2 − 0) / −2 = −1`.\n\nThis division is exact - `n − bit` is always even, because `bit` has the same parity as `n`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "remove the digit",
              left: "2",
              op: "÷",
              right: "−2",
              result: "−1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0", state: "active" }],
            },
            { kind: "vars", label: "n", items: [{ name: "n", value: "−1" }] },
          ],
        },
        {
          title: "n = −1 · last digit = −1 % 2",
          body:
            "`−1 % 2 = 1` in Python: the remainder is chosen non-negative, `−1 = (−1)·2 + 1`. So the next digit is `1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "last digit",
              left: "−1",
              op: "mod",
              right: "2",
              result: "1",
              verdictText: "Python's % is always in 0..1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }],
            },
          ],
        },
        {
          title: "Append 1 · n = −2 ÷ −2 = 1",
          body:
            "`(n − bit) = −1 − 1 = −2`, and `−2 / −2 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "remove the digit",
              left: "−2",
              op: "÷",
              right: "−2",
              result: "1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }, { value: "1", state: "active" }],
            },
            { kind: "vars", label: "n", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "n = 1 · last digit = 1 % 2",
          body: "`1 % 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "last digit",
              left: "1",
              op: "mod",
              right: "2",
              result: "1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }, { value: "1" }],
            },
          ],
        },
        {
          title: "Append 1 · n = 0 ÷ −2 = 0",
          body:
            "`(1 − 1) / −2 = 0`. `n` is now 0, so the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "remove the digit",
              left: "0",
              op: "÷",
              right: "−2",
              result: "0",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [
                { value: "0" },
                { value: "1" },
                { value: "1", state: "active" },
              ],
            },
            { kind: "vars", label: "n", items: [{ name: "n", value: "0" }] },
          ],
        },
        {
          title: 'Reverse the digits → "110"',
          body:
            "Digits were written from least to most significant, so read the stack from the top down: `'110'`.\n\nCheck: `1·4 + 1·(−2) + 0·1 = 2`. ✓",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest (written last)",
              items: [{ value: "0" }, { value: "1" }, { value: "1" }],
            },
            {
              kind: "vars",
              label: "place values",
              items: [
                { name: "4", value: "1 × 4" },
                { name: "−2", value: "1 × −2" },
                { name: "1", value: "0 × 1" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '"110"',
              sub: "4 − 2 + 0 = 2",
            },
          ],
        },
      ],
    },
    {
      id: "divmod-repair",
      name: "divmod and repair",
      tagline: "One divmod by −2, then fix a negative remainder by borrowing 2 from the quotient.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "digits = []",
        "while n != 0:",
        "    n, r = divmod(n, -2)",
        "    if r < 0:",
        "        r += 2",
        "        n += 1",
        "    digits.append(r)",
        "return reverse(digits) as a string",
      ],
      code: `def to_neg_base(n):
    digits = []
    while n:
        n, r = divmod(n, -2)
        if r < 0:
            r -= -2
            n += 1
        digits.append(str(r))
    return "".join(reversed(digits)) or "0"`,
      steps: [
        {
          title: "n = 2 · divmod(2, −2)",
          body:
            "`divmod` returns quotient and remainder together: `2 = (−2)·(−1) + 0`, so `q = −1` and `r = 0`.\n\nUnlike `% 2`, dividing by −2 can leave a negative remainder - that is exactly what the `if` below repairs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "divmod(2, −2)",
              left: "2",
              op: "÷",
              right: "−2",
              result: "−1",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "−1" },
                { name: "r", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'r = 0 ≥ 0 · append "0"',
          body:
            "No repair needed: `r = 0` is already a valid digit. Append it and continue with `n = q = −1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0", state: "active" }],
            },
            { kind: "vars", label: "next n", items: [{ name: "n", value: "−1" }] },
          ],
        },
        {
          title: "n = −1 · divmod(−1, −2)",
          body:
            "Floor division rounds down: `−1 / −2 = 0.5` → `q = 0`, and then `r = −1 − (−2)·0 = −1`.\n\nA negative remainder cannot be a digit - base −2 digits must be `0` or `1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "divmod(−1, −2)",
              left: "−1",
              op: "÷",
              right: "−2",
              result: "0",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "0" },
                { name: "r", value: "−1", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }],
            },
          ],
        },
        {
          title: "r = −1 < 0 → borrow: r = −1 + 2",
          body:
            "Borrow one unit from the quotient: `r = −1 + 2 = 1` and `q = 0 + 1 = 1`.\n\nCheck the identity: `(−2)·1 + 1 = −1` - same number, but now the digit is valid.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "repair the remainder",
              left: "−1",
              op: "+",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1", state: "found" },
                { name: "n", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Append 1 → digits "10"',
          body: "`r = 1` is a valid digit, so it goes on the stack.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }, { value: "1", state: "active" }],
            },
            { kind: "vars", label: "next n", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "n = 1 · divmod(1, −2)",
          body:
            "`1 / −2 = −0.5` → floor is `−1`, and `r = 1 − (−2)·(−1) = −1`.\n\nAgain a negative remainder.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "divmod(1, −2)",
              left: "1",
              op: "÷",
              right: "−2",
              result: "−1",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "−1" },
                { name: "r", value: "−1", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }, { value: "1" }],
            },
          ],
        },
        {
          title: "r = −1 < 0 → borrow again",
          body:
            "`r = −1 + 2 = 1` and `n = −1 + 1 = 0`. Check: `(−2)·0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "repair the remainder",
              left: "−1",
              op: "+",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1", state: "found" },
                { name: "n", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Append 1 → reverse → "110"',
          body:
            "`n` is 0, so the loop ends. Digits on the stack are `0, 1, 1`; reversed they read `'110'`.\n\nThis works for any base - only `−2` and the repair amount `2` are specific.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "General rule",
            text: "Whenever divmod returns a remainder outside [0, |base|), borrow one from the quotient: r += |base| and q += 1.",
          },
          visual: [
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest (written last)",
              items: [{ value: "0" }, { value: "1" }, { value: "1" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '"110"',
              sub: "4 − 2 + 0 = 2",
            },
          ],
        },
      ],
    },
    {
      id: "bit-trick",
      name: "Bit trick",
      tagline: "Read the bit with −n & 1, then shift: n = −(n >> 1).",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "digits = []",
        "while n != 0:",
        "    bit = -n & 1",
        "    digits.append(bit)",
        "    n = -(n >> 1)",
        "return reverse(digits) as a string",
      ],
      code: `def to_neg_base(n):
    digits = []
    while n:
        digits.append(str(-n & 1))
        n = -(n >> 1)
    return "".join(reversed(digits)) or "0"`,
      steps: [
        {
          title: "n = 2 · bit = −2 & 1",
          body:
            "`& 1` keeps only the lowest bit. `n = 2` is `...10`, and `−n = −2` is even too, so `−2 & 1 = 0`.\n\nWhy `−n & 1` instead of `n % 2`? The lowest bit of `n` and of `−n` is the same in two's complement, and `&` never returns a negative value.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "lowest bit",
              left: "−2",
              op: "&",
              right: "1",
              result: "0",
            },
            { kind: "vars", items: [{ name: "n", value: "2  (10₂)" }] },
          ],
        },
        {
          title: "Append 0 · n = −(2 >> 1) = −1",
          body:
            "Clearing the lowest bit leaves `2k` with `k = n >> 1`. Dividing by −2 gives `−k`, so `n = −(2 >> 1) = −1`.\n\nOne shift and one negation replace the whole `(n − bit) // −2` division.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "shift, then negate",
              left: "2",
              op: ">>",
              right: "1",
              result: "1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0", state: "active" }],
            },
            {
              kind: "vars",
              items: [{ name: "n", value: "−(1) = −1", state: "new" }],
            },
          ],
        },
        {
          title: "n = −1 · bit = 1 & 1",
          body: "`−n = 1`, and the lowest bit of 1 is `1 & 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "lowest bit",
              left: "1",
              op: "&",
              right: "1",
              result: "1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }],
            },
          ],
        },
        {
          title: "Append 1 · n = −(−1 >> 1) = 1",
          body:
            "`>>` rounds toward −∞, so `−1 >> 1 = −1`. Negating gives `n = 1`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "shift, then negate",
              left: "−1",
              op: ">>",
              right: "1",
              result: "−1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }, { value: "1", state: "active" }],
            },
            {
              kind: "vars",
              items: [{ name: "n", value: "−(−1) = 1", state: "new" }],
            },
          ],
        },
        {
          title: "n = 1 · bit = −1 & 1",
          body:
            "`−1` is all ones in two's complement, so `−1 & 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "lowest bit",
              left: "−1",
              op: "&",
              right: "1",
              result: "1",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [{ value: "0" }, { value: "1" }],
            },
          ],
        },
        {
          title: "Append 1 · n = −(1 >> 1) = 0",
          body:
            "`1 >> 1 = 0`, so `n = 0` and the loop ends.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "shift, then negate",
              left: "1",
              op: ">>",
              right: "1",
              result: "0",
            },
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest",
              items: [
                { value: "0" },
                { value: "1" },
                { value: "1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "0" }] },
          ],
        },
        {
          title: 'Reverse → "110"',
          body:
            "Digits were written least-significant first: `0, 1, 1` → reversed `'110'`.\n\nVerify: `1·4 + 1·(−2) + 0·1 = 2`. ✓ Each iteration is one `&`, one shift and one negation - no branch, no division.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "digits",
              topLabel: "newest (written last)",
              items: [{ value: "0" }, { value: "1" }, { value: "1" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '"110"',
              sub: "O(log n) · one & and one shift per digit",
            },
          ],
        },
      ],
    },
  ],
};
