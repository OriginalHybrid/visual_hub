import type { Lesson } from "../../lib/types";

export const armstrongNumber: Lesson = {
  question: 1134,
  statement:
    "Given an integer `n`, return `true` if and only if it is an Armstrong number. A k-digit number is an Armstrong number when the sum of its digits, each raised to the k-th power, equals the number itself.",
  example: {
    input: "n = 153",
    output: "true",
    explanation: "153 has 3 digits, and 1³ + 5³ + 3³ = 1 + 125 + 27 = 153. By contrast 123 fails: 1³ + 2³ + 3³ = 36 ≠ 123.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "string-power-sum",
      name: "String digits + power sum",
      tagline: "Turn the number into text to get its digits, raise each one to the digit count, and compare the total.",
      time: "O(k log k)",
      space: "O(k)",
      pseudocode: [
        "s = str(n)",
        "k = len(s)",
        "total = 0",
        "for ch in s:",
        "    total += int(ch) ** k",
        "return total == n",
      ],
      code: `def is_armstrong(n):
    s = str(n)
    k = len(s)
    total = 0
    for ch in s:
        total += int(ch) ** k
    return total == n`,
      steps: [
        {
          title: "Split 153 into digits",
          body:
            "Converting the number to a string exposes every digit for free: `s = \"153\"`. Its length is `k = 3`, the number of digits - and every digit will be raised to that same 3rd power.\n\nAn Armstrong number is exactly one whose digit powers add back up to the number itself.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "k = 3 digits, so each digit is cubed",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "153" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "First digit: 1³ = 1",
          body:
            "Take the first character `'1'`, turn it back into the number 1, and raise it to `k = 3`: `1³ = 1`.\n\n`total` starts at 0, so after this digit `total = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "1", op: "^", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "5³ = 125 → total 126",
          body:
            "Next digit `'5'`: compute the power first - `5³ = 125` - then add it to the running total: `1 + 125 = 126`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", left: "5", op: "^", right: "3", result: "125" },
            { kind: "calc", left: "1", op: "+", right: "125", result: "126" },
            { kind: "vars", items: [{ name: "total", value: "126" }] },
          ],
        },
        {
          title: "3³ = 27 → total 153",
          body:
            "Last digit `'3'`: `3³ = 27`, and `126 + 27 = 153`. The loop is finished - `total` now holds the sum of the cubed digits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "calc", left: "3", op: "^", right: "3", result: "27" },
            { kind: "calc", left: "126", op: "+", right: "27", result: "153" },
            { kind: "vars", items: [{ name: "total", value: "153" }] },
          ],
        },
        {
          title: "153 == 153 → true",
          body:
            "Only now do we compare: `total == n` is `153 == 153` → **true**, so 153 is an Armstrong number.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "153",
              op: "==",
              right: "153",
              result: "True",
              verdict: "match",
              verdictText: "equal → Armstrong number",
            },
            { kind: "answer", label: "return", value: "true", sub: "1³ + 5³ + 3³ = 153" },
          ],
        },
        {
          title: "Contrast: 123 → false",
          body:
            "Run the same code on 123: `1³ + 2³ + 3³ = 1 + 8 + 27 = 36`. Then `36 == 123` is false.\n\nThe method is uniform - it always sums the digit powers and compares once at the end.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "calc",
              left: "36",
              op: "==",
              right: "123",
              result: "False",
              verdict: "too-small",
              verdictText: "36 < 123 → not an Armstrong number",
            },
            { kind: "answer", label: "return", value: "false", sub: "1 + 8 + 27 = 36 ≠ 123" },
          ],
        },
      ],
    },
    {
      id: "digit-extraction",
      name: "Digit extraction + power table",
      tagline: "Count digits arithmetically, precompute the ten possible powers once, then consume digits with % and //.",
      time: "O(k)",
      space: "O(1)",
      pseudocode: [
        "k, t = 0, n",
        "while t:                  # count the digits",
        "    k += 1",
        "    t //= 10",
        "powers = [d ** k for d in range(10)]",
        "total, t = 0, n",
        "while t:                  # consume the digits",
        "    total += powers[t % 10]",
        "    t //= 10",
        "return total == n",
      ],
      code: `def is_armstrong(n):
    k, t = 0, n
    while t:                  # count the digits
        k += 1
        t //= 10
    powers = [d ** k for d in range(10)]
    total, t = 0, n
    while t:                  # consume the digits
        total += powers[t % 10]
        t //= 10
    return total == n`,
      steps: [
        {
          title: "Count digits: 153 // 10 = 15",
          body:
            "No strings this time. Count the digits by chopping off the last one: `t // 10` drops a digit and each chop increments `k`.\n\nFirst chop: `153 // 10 = 15`, so `k = 1` and `t = 15`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "153", op: "//", right: "10", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "153" },
                { name: "k", value: "1", state: "active" },
                { name: "t", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Keep chopping until t = 0",
          body:
            "`15 // 10 = 1` → `k = 2`, then `1 // 10 = 0` → `k = 3` and `t = 0`.\n\nThe while loop stops on `t = 0`, leaving `k = 3` - the number of digits, obtained with pure arithmetic.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "15", op: "//", right: "10", result: "1" },
            { kind: "calc", left: "1", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3", state: "found" },
                { name: "t", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Precompute the ten powers",
          body:
            "Raising to `k` is now done once per possible digit instead of once per digit occurrence: `powers[d] = d³` for d in 0..9.\n\nFrom here on, every digit costs a single table lookup.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "powers (k = 3)",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "8" },
                { key: "3", value: "27", state: "new" },
                { key: "4", value: "64" },
                { key: "5", value: "125", state: "new" },
                { key: "6", value: "216" },
                { key: "7", value: "343" },
                { key: "8", value: "512" },
                { key: "9", value: "729" },
              ],
            },
          ],
        },
        {
          title: "Extract 3: total = 0 + 27",
          body:
            "Reset `total = 0` and reuse `t = 153`. The last digit is `153 % 10 = 3`, and `powers[3] = 27`.\n\nAdd it - `0 + 27 = 27` - then chop: `t = 15`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              chars: true,
              values: ["1", "5", "3"],
              states: { 2: "active" },
              pointers: [{ name: "t % 10", index: 2 }],
            },
            { kind: "calc", left: "153", op: "%", right: "10", result: "3" },
            { kind: "calc", left: "0", op: "+", right: "27", result: "27" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "27" },
                { name: "t", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Extract 5: total = 27 + 125",
          body:
            "`15 % 10 = 5` → `powers[5] = 125`, and `27 + 125 = 152`. Chop again: `t = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              chars: true,
              values: ["1", "5", "3"],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "t % 10", index: 1 }],
            },
            { kind: "calc", left: "15", op: "%", right: "10", result: "5" },
            { kind: "calc", left: "27", op: "+", right: "125", result: "152" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "152" },
                { name: "t", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Extract 1: total = 152 + 1",
          body:
            "`1 % 10 = 1` → `powers[1] = 1`, so `152 + 1 = 153` and `t = 0` - the digits are exhausted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "t % 10", index: 0 }],
            },
            { kind: "calc", left: "1", op: "%", right: "10", result: "1" },
            { kind: "calc", left: "152", op: "+", right: "1", result: "153" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "153" },
                { name: "t", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare 153 == 153 → true",
          body:
            "Same equality check as before: `total == n` → `153 == 153` → true.\n\nThe work is identical, but string conversion and the repeated `** k` are gone - one power table and k cheap lookups instead.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              chars: true,
              values: ["1", "5", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "153",
              op: "==",
              right: "153",
              result: "True",
              verdict: "match",
              verdictText: "equal → Armstrong number",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(k) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
