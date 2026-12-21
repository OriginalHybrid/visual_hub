import type { Lesson } from "../../lib/types";

export const numberOfDigitOne: Lesson = {
  question: 233,
  statement:
    "Given an integer `n`, count how many times the digit `1` appears in all non-negative integers less than or equal to `n`. Every occurrence counts - 11 contributes two ones.",
  example: {
    input: "n = 13",
    output: "6",
    explanation: "1, 10, 11, 12 and 13 contribute 1 + 1 + 2 + 1 + 1 = 6 ones.",
  },
  tags: ["Math", "Dynamic Programming", "Recursion"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "Visit every number up to n and count its 1 digits one by one.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 1..n:",
        "    x = i",
        "    while x > 0:",
        "        if x % 10 == 1:",
        "            total += 1",
        "        x //= 10",
        "return total",
      ],
      code: `def count_digit_one(n):
    total = 0
    for i in range(1, n + 1):
        x = i
        while x:
            if x % 10 == 1:
                total += 1
            x //= 10
    return total`,
      steps: [
        {
          title: "Scan every number from 1 to 13",
          body:
            "The outer loop hands over one number at a time. `x` is a copy of it, peeled from the right: `x % 10` reads the last digit and `x //= 10` removes it.\n\n`total` counts every digit 1 found anywhere - a number like 11 will be counted twice.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "numbers to visit",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "active" },
              caption: "i walks left to right",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "x", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 1 % 10 = 1 → total = 1",
          body:
            "Compute the last digit first: `1 % 10 = 1`. It equals 1, so the `if` fires and `total += 1`.\n\nThen `x //= 10` gives 0 - 1 had only one digit - and the inner `while` ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of x",
              values: [1],
              states: { 0: "active" },
              pointers: [{ name: "x % 10", index: 0 }],
            },
            { kind: "calc", left: "1", op: "%", right: "10", result: "1", verdict: "match", verdictText: "digit is 1 → count it" },
            { kind: "calc", left: "1", op: "//", right: "10", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }, { name: "x", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "i = 10: first peel gives 0",
          body:
            "`x = 10`: compute `10 % 10 = 0`. Not a 1, so nothing is added and the `if` body is skipped.\n\nThen `x //= 10` leaves `x = 1` - there is still a digit to inspect.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of x = 10",
              values: [1, 0],
              states: { 1: "compare" },
              pointers: [{ name: "x % 10", index: 1 }],
            },
            { kind: "calc", left: "10", op: "%", right: "10", result: "0", verdictText: "not 1 → skip" },
            { kind: "calc", left: "10", op: "//", right: "10", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "x", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 10: 1 % 10 = 1 → total = 2",
          body:
            "Second peel for the same number: `1 % 10 = 1`. The tens digit of 10 is a 1, so `total` becomes 2.\n\n`1 // 10 = 0` ends the loop. Numbers 2 to 9 had no 1 at all, so 10 is the next contributor after 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of x = 10",
              values: [1, 0],
              states: { 0: "active", 1: "out" },
              pointers: [{ name: "x % 10", index: 0 }],
            },
            { kind: "calc", left: "1", op: "%", right: "10", result: "1", verdict: "match", verdictText: "tens digit is 1 → count it" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 11: both digits are 1",
          body:
            "`11 % 10 = 1` → `total = 3`. Drop it: `x = 1`; then `1 % 10 = 1` → `total = 4`.\n\n11 is the only number below 14 with two ones, and the two peels counted both.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits of x = 11", values: [1, 1], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "11", op: "%", right: "10", result: "1", verdict: "match", verdictText: "units digit" },
            { kind: "calc", left: "1", op: "%", right: "10", result: "1", verdict: "match", verdictText: "tens digit" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 12: 12 % 10 = 2 → skip",
          body:
            "The units digit is 2, so the first check adds nothing. After `x = 1`, the tens digit is 1 → `total = 5`.\n\nOnly the tens digit counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits of x = 12", values: [1, 2], states: { 0: "active", 1: "out" } },
            { kind: "calc", left: "12", op: "%", right: "10", result: "2", verdictText: "not 1 → skip" },
            { kind: "calc", left: "1", op: "%", right: "10", result: "1", verdict: "match" },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "i = 13: one more → total = 6",
          body:
            "`13 % 10 = 3` → skip; then `x = 1` and `1 % 10 = 1` → `total = 6`.\n\nThe loop is finished - every number was peeled digit by digit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits of x = 13", values: [1, 3], states: { 0: "active", 1: "out" } },
            { kind: "calc", left: "13", op: "%", right: "10", result: "3", verdictText: "not 1 → skip" },
            { kind: "calc", left: "1", op: "%", right: "10", result: "1", verdict: "match" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "Cross-check by listing the ones: 1, 10, 11, 12, 13 → 1 + 1 + 2 + 1 + 1 = 6.\n\nCorrect but slow: for n = 10⁹ this peels about ten billion digits.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers containing 1",
              values: [1, 10, 11, 12, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "1 + 1 + 2 + 1 + 1" },
          ],
        },
      ],
    },
    {
      id: "digit-position",
      name: "Count by digit position",
      tagline: "For each place value, count how many numbers put a 1 there - in bulk, not one number at a time.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "base = 1",
        "while base <= n:",
        "    high, cur, low = n // (base*10), (n // base) % 10, n % base",
        "    if cur == 0:   total += high * base",
        "    elif cur == 1: total += high * base + low + 1",
        "    else:          total += (high + 1) * base",
        "    base *= 10",
        "return total",
      ],
      code: `def count_digit_one(n):
    total = 0
    base = 1
    while base <= n:
        high, cur, low = n // (base * 10), (n // base) % 10, n % base
        if cur == 0:
            total += high * base
        elif cur == 1:
            total += high * base + low + 1
        else:
            total += (high + 1) * base
        base *= 10
    return total`,
      steps: [
        {
          title: "Split n into high | cur | low",
          body:
            "Count ones per digit position instead of per number. For a place value `base`, write n as `high · cur · low`: `high` is everything left of the digit, `cur` is the digit at that place, `low` is everything right of it.\n\nEach position contributes independently - 11 is counted once for its units 1 and once for its tens 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "n = 13", values: ["1", "3"], indexLabels: ["tens", "ones"] },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "base", value: "1" }] },
          ],
        },
        {
          title: "base = 1: compute high, cur, low",
          body:
            "At the ones place (`base = 1`, so `base * 10 = 10`):\n\n`high = 13 // 10 = 1`, `cur = (13 // 1) % 10 = 3`, `low = 13 % 1 = 0`. Nothing is decided yet - the three parts are just computed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 13",
              values: ["1", "3"],
              indexLabels: ["tens", "ones"],
              pointers: [{ name: "high", index: 0 }, { name: "cur", index: 1 }],
            },
            { kind: "calc", label: "high = n // (base × 10)", left: "13", op: "//", right: "10", result: "1" },
            { kind: "calc", label: "cur = (n // base) % 10", left: "13 // 1", op: "%", right: "10", result: "3" },
            { kind: "calc", label: "low = n % base", left: "13", op: "%", right: "1", result: "0" },
          ],
        },
        {
          title: "cur = 3 > 1 → add 2 ones",
          body:
            "`cur` is 3, which is more than 1. The units digit cycles 0..9: every full block of ten contributes exactly one 1, and the current partial block contributes one too because its units digit has already passed 1.\n\nCompute `(high + 1) * base = (1 + 1) * 1 = 2` - concretely the numbers 1 and 11. `total = 0 + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "n = 13", values: ["1", "3"], indexLabels: ["tens", "ones"], states: { 1: "active" } },
            { kind: "array", label: "numbers with 1 in the ones place", values: [1, 11], states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              label: "(high + 1) × base",
              left: "1 + 1",
              op: "×",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "units contributions",
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }] },
          ],
        },
        {
          title: "base = 10: compute high, cur, low",
          body:
            "Move one place left: `base = 10`. Now the tens digit is `cur`:\n\n`high = 13 // 100 = 0`, `cur = (13 // 10) % 10 = 1`, `low = 13 % 10 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 13",
              values: ["1", "3"],
              indexLabels: ["tens", "ones"],
              pointers: [{ name: "cur", index: 0 }, { name: "low", index: 1 }],
            },
            { kind: "calc", label: "high = n // (base × 10)", left: "13", op: "//", right: "100", result: "0" },
            { kind: "calc", label: "cur = (n // base) % 10", left: "13 // 10", op: "%", right: "10", result: "1" },
            { kind: "calc", label: "low = n % base", left: "13", op: "%", right: "10", result: "3" },
          ],
        },
        {
          title: "cur == 1 → add 0 + 3 + 1 = 4",
          body:
            "`cur` is exactly 1, so the count is `high * base` (one tens 1 per full block above) plus `low + 1` (in the current block the tens 1 appears in 10 through 10 + low - here 10, 11, 12, 13):\n\n`high * base = 0 * 10 = 0`, then `0 + 3 + 1 = 4`. `total = 2 + 4 = 6`.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The third case",
            text: "If cur were 0 there would be no partial block: the whole contribution would be high * base.",
          },
          visual: [
            { kind: "array", label: "n = 13", values: ["1", "3"], indexLabels: ["tens", "ones"], states: { 0: "active" } },
            {
              kind: "array",
              label: "numbers with 1 in the tens place",
              values: [10, 11, 12, 13],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", label: "high × base", left: "0", op: "×", right: "10", result: "0" },
            {
              kind: "calc",
              label: "high × base + low + 1",
              left: "0 × 10",
              op: "+",
              right: "3 + 1",
              result: "4",
              verdict: "match",
              verdictText: "tens contributions",
            },
            { kind: "calc", label: "total", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "base = 100 → loop stops",
          body:
            "The next `base *= 10` computes `10 * 10 = 100`. Check the while condition: `100 <= 13` is false, so there are no more positions to count.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "10", op: "×", right: "10", result: "100" },
            {
              kind: "vars",
              items: [
                { name: "base", value: "100" },
                { name: "base <= n", value: "False" },
                { name: "total", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Units contributed 2, tens contributed 4 → 6. The same six ones, but only two positions were examined: the loop runs once per digit of n, so O(log n).",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "contribution by position",
              entries: [
                { key: "ones", value: "2" },
                { key: "tens", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "2 + 4 · O(log n) time" },
          ],
        },
      ],
    },
  ],
};
