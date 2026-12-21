import type { Lesson } from "../../lib/types";

export const addDigits: Lesson = {
  question: 258,
  statement:
    "Given an integer `num`, repeatedly add all of its digits until the result has only one digit, and return it.",
  example: {
    input: "num = 38",
    output: "2",
    explanation: "38 → 3 + 8 = 11 → 1 + 1 = 2, and 2 has one digit.",
  },
  tags: ["Math", "Simulation", "Number Theory"],
  approaches: [
    {
      id: "string-loop",
      name: "Repeated digit sum (strings)",
      tagline: "Turn the number into digits, add them, and repeat while the total has more than one digit.",
      time: "O(log n) per pass",
      space: "O(log n) for the digit string",
      pseudocode: [
        "while num >= 10:",
        "    total = 0",
        "    for d in str(num):",
        "        total += int(d)",
        "    num = total",
        "return num",
      ],
      code: `def add_digits(num):
    while num >= 10:
        total = 0
        for d in str(num):
            total += int(d)
        num = total
    return num`,
      steps: [
        {
          title: "38 >= 10 → enter the loop",
          body:
            "The loop keeps running while the number has two or more digits. Check the condition first: `38 >= 10` is True, so one pass runs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "num", value: "38" }] },
            { kind: "calc", left: "38", op: ">=", right: "10", result: "True" },
          ],
        },
        {
          title: "Split 38 into digits [3, 8]",
          body:
            "`str(38)` is `'38'`, and the for loop visits each character: `'3'` then `'8'`. `int(d)` turns each back into a number.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits of 38",
              values: [3, 8],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Add them: 3 + 8 = 11",
          body:
            "`total += int(d)` runs once per digit: `0 + 3 = 3`, then `3 + 8 = 11`.\n\nNothing is decided yet - the sum is just computed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 38",
              values: [3, 8],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "8", result: "11" },
            { kind: "vars", items: [{ name: "total", value: "11", state: "found" }] },
          ],
        },
        {
          title: "num = 11",
          body: "The pass ends by replacing `num` with the sum: `num = 11`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "11", state: "active" },
                { name: "total", value: "11" },
              ],
            },
            {
              kind: "array",
              label: "digits now",
              values: [1, 1],
              states: { 0: "compare", 1: "compare" },
            },
          ],
        },
        {
          title: "11 >= 10 → one more pass",
          body:
            "Check again: 11 still has two digits, so the loop repeats. `total` resets to 0 before the digits of 11 are added.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "11", op: ">=", right: "10", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "11" },
                { name: "total", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 + 1 = 2",
          body: "`total = 0 + 1 = 1`, then `1 + 1 = 2`, and `num` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 11",
              values: [1, 1],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "2 < 10 → return 2",
          body:
            "The condition `2 >= 10` is False, so the loop stops and `num = 2` - a single digit - is returned.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: ">=", right: "10", result: "False" },
            { kind: "answer", label: "return", value: "2", sub: "38 → 11 → 2" },
          ],
        },
      ],
    },
    {
      id: "divmod-loop",
      name: "Digit sum without strings",
      tagline: "Peel digits off with % 10 and // 10 - the same loop, pure arithmetic.",
      time: "O(log n) per pass",
      space: "O(1)",
      pseudocode: [
        "while num >= 10:",
        "    total = 0",
        "    while num > 0:",
        "        total += num % 10",
        "        num //= 10",
        "    num = total",
        "return num",
      ],
      code: `def add_digits(num):
    while num >= 10:
        total = 0
        while num > 0:
            total += num % 10
            num //= 10
        num = total
    return num`,
      steps: [
        {
          title: "38 >= 10 → start a pass",
          body:
            "Same outer loop, but digits are peeled off with arithmetic instead of strings. `total` collects the sum of this pass.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "38", state: "active" },
                { name: "total", value: "0" },
              ],
            },
            { kind: "calc", left: "38", op: ">=", right: "10", result: "True" },
          ],
        },
        {
          title: "Last digit: 38 % 10 = 8",
          body:
            "`num % 10` is the rightmost digit. Add it to the running total: `total = 0 + 8 = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 38",
              values: [3, 8],
              states: { 1: "active" },
            },
            { kind: "calc", left: "38", op: "%", right: "10", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Drop it: 38 // 10 = 3",
          body:
            "Integer division removes the digit we just used: `38 // 10 = 3`. The number left to process is 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 38",
              values: [3, 8],
              states: { 0: "active", 1: "out" },
            },
            { kind: "calc", left: "38", op: "//", right: "10", result: "3" },
            { kind: "vars", items: [{ name: "num", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Next digit: 3 % 10 = 3",
          body:
            "The loop repeats because `3 > 0`. The last digit is `3 % 10 = 3`, so `total = 8 + 3 = 11`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 38",
              values: [3, 8],
              states: { 0: "active", 1: "out" },
            },
            { kind: "calc", left: "8", op: "+", right: "3", result: "11" },
            { kind: "vars", items: [{ name: "total", value: "11", state: "found" }] },
          ],
        },
        {
          title: "3 // 10 = 0 → inner loop ends",
          body:
            "Drop the last digit: `3 // 10 = 0`. The number is empty, so `num > 0` is False and the inner loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "total", value: "11" },
              ],
            },
          ],
        },
        {
          title: "num = total = 11 → repeat",
          body:
            "The inner loop is done, so `num` becomes the digit sum 11. The outer check `11 >= 10` is still True - another pass.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "11", state: "active" },
                { name: "total", value: "11" },
              ],
            },
            { kind: "calc", left: "11", op: ">=", right: "10", result: "True" },
          ],
        },
        {
          title: "11 % 10 = 1 → total = 1",
          body:
            "Peel the last digit of 11: `11 % 10 = 1`, so `total = 0 + 1 = 1`; then `11 // 10 = 1` leaves 1 to process.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 11",
              values: [1, 1],
              states: { 1: "active" },
            },
            { kind: "calc", left: "11", op: "%", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 % 10 = 1 → total = 1 + 1 = 2",
          body:
            "The remaining digit is 1: `total = 1 + 1 = 2`, and `1 // 10 = 0` empties the number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 < 10 → return 2",
          body: "After `num = total = 2`, the outer condition fails and 2 is returned.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: ">=", right: "10", result: "False" },
            { kind: "answer", label: "return", value: "2", sub: "38 → 11 → 2 · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "digital-root",
      name: "Digital root formula",
      tagline: "The answer is 1 + (n − 1) % 9 for n > 0 - one subtraction and one modulo, no loop.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: ["if num == 0: return 0", "return 1 + (num - 1) % 9"],
      code: `def add_digits(num):
    if num == 0:
        return 0
    return 1 + (num - 1) % 9`,
      steps: [
        {
          title: "38 mod 9 = 2",
          body:
            "10 ≡ 1 (mod 9), so place values vanish: `38 = 3·10 + 8 ≡ 3 + 8 = 11 ≡ 1 + 1 = 2` (mod 9). A digit sum never changes the remainder - it only shrinks the number.\n\nSo the final single digit must have that same remainder, 2.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits of 38",
              values: [3, 8],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "38", op: "mod", right: "9", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "4 × 9", value: "36" },
                { name: "38 − 36", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shift by one: 38 − 1 = 37",
          body:
            "The formula works with `num - 1` so that exact multiples of 9 land on 9 instead of 0. Compute that shift first.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "38", op: "−", right: "1", result: "37" },
            { kind: "vars", items: [{ name: "num", value: "38" }] },
          ],
        },
        {
          title: "37 % 9 = 1",
          body: "`37 = 4·9 + 1`, so the remainder is 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "37", op: "mod", right: "9", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "4 × 9", value: "36" },
                { name: "37 − 36", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 + 1 = 2 → same answer",
          body: "Add the 1 back: `1 + 1 = 2`, exactly the digit-sum result from before.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "38 → 11 → 2",
            },
          ],
        },
        {
          title: "Multiples of 9 → 9",
          body:
            "For 18 the plain remainder is 0, but its digit sum is `1 + 8 = 9`. The shifted form fixes that: `1 + (18 − 1) % 9 = 1 + 8 = 9`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "digital root",
              entries: [
                { key: "9", value: "9" },
                { key: "18", value: "9", state: "active" },
                { key: "27", value: "9" },
                { key: "0", value: "0" },
              ],
            },
            { kind: "calc", left: "1 + (18 − 1) % 9", op: "=", right: "1 + 8", result: "9" },
          ],
        },
        {
          title: "0 needs a guard",
          body:
            "In Python `(-1) % 9 = 8`, so the formula alone would return 9 for 0. The `if` returns 0 first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "formula without guard", value: "1 + (−1) % 9 = 9", state: "muted" },
                { name: "guarded", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "For 38 the formula gives 2 - one subtraction, one modulo, one addition, no loop.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "1 + (38 − 1) % 9 · O(1) time",
            },
          ],
        },
      ],
    },
  ],
};
