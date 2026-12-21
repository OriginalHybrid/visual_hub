import type { Lesson } from "../../lib/types";

export const multiplyStrings: Lesson = {
  question: 43,
  statement:
    "Given two non-negative integers `num1` and `num2` represented as strings, return their product as a string. The inputs can be up to 200 digits long, so you must not convert them to integers or use a built-in big-integer library.",
  example: {
    input: 'num1 = "123", num2 = "456"',
    output: '"56088"',
    explanation: "123 × 456 = 56088 - the same product, rebuilt one digit at a time.",
  },
  tags: ["Math", "String", "Simulation"],
  approaches: [
    {
      id: "int-shortcut",
      name: "Let int() do it",
      tagline: "Python integers are unbounded - parse, multiply, format. One line, and exactly what the problem forbids.",
      time: "O(d²) digit work",
      space: "O(d)",
      pseudocode: ["a = int(num1)", "b = int(num2)", "return str(a * b)"],
      code: `def multiply(num1, num2):
    a = int(num1)
    b = int(num2)
    return str(a * b)`,
      steps: [
        {
          title: 'Parse "123" → 123',
          body:
            "`int()` walks the string left to right and folds each digit in: `value = value * 10 + digit`.\n\nAfter `1`, `1×10 + 2 = 12`, and `12×10 + 3 = 123`. The whole string becomes one machine integer - in Python, one with unlimited size.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "every digit consumed",
            },
            { kind: "calc", left: "((1×10) + 2) × 10", op: "+", right: "3", result: "123" },
            { kind: "vars", items: [{ name: "a", value: "123", state: "new" }] },
          ],
        },
        {
          title: 'Parse "456" → 456',
          body:
            "Same fold for the second string: `((4×10) + 5)×10 + 6 = 456`.\n\nNow both operands are plain integers.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["4", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "every digit consumed",
            },
            { kind: "calc", left: "((4×10) + 5) × 10", op: "+", right: "6", result: "456" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "123" },
                { name: "b", value: "456", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Multiply: 123 × 456 = 56088",
          body:
            "One `*` multiplies the two big integers. The CPU does not have a 56088-wide register - Python's runtime runs a multiplication algorithm (schoolbook for small numbers, fancier ones for huge ones) behind the scenes.\n\nThat hidden algorithm is exactly what the interview wants you to write.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "123", op: "×", right: "456", result: "56088" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "123" },
                { name: "b", value: "456" },
                { name: "a * b", value: "56088", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Format back: "56088"',
          body:
            "`str()` turns the integer back into digits, most significant first.\n\nIt works - but it defeats the exercise, and in C++ or Java a 64-bit integer overflows after about 19 digits while these strings hold up to 200. Everything that follows rebuilds this product digit by digit.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Why the problem bans this",
            text: "int() hides a whole multiplication algorithm inside the runtime, and fixed-size integer types overflow long before 200 digits. The point of the problem is to implement the algorithm yourself.",
          },
          visual: [
            {
              kind: "array",
              label: '"56088"',
              chars: true,
              values: ["5", "6", "0", "8", "8"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: '"56088"', sub: "one line - and against the rules" },
          ],
        },
      ],
    },
    {
      id: "digit-grid-lazy-carry",
      name: "Digit grid, carry at the end",
      tagline: "Every digit pair lands in slot i+j+1 of an m+n grid; normalize the carries in one final pass.",
      time: "O(m · n)",
      space: "O(m + n)",
      pseudocode: [
        "m, n = len(num1), len(num2)",
        "digits = [0] * (m + n)",
        "for i from m-1 down to 0:",
        "    for j from n-1 down to 0:",
        "        digits[i+j+1] += num1[i] * num2[j]",
        "for k from m+n-1 down to 1:",
        "    digits[k-1] += digits[k] // 10",
        "    digits[k] %= 10",
        "return digits joined, leading zeros removed",
      ],
      code: `def multiply(num1, num2):
    m, n = len(num1), len(num2)
    digits = [0] * (m + n)
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            digits[i + j + 1] += int(num1[i]) * int(num2[j])
    for k in range(m + n - 1, 0, -1):
        digits[k - 1] += digits[k] // 10
        digits[k] %= 10
    return "".join(map(str, digits)).lstrip("0") or "0"`,
      steps: [
        {
          title: "m + n slots hold the answer",
          body:
            "A 3-digit number times a 3-digit number is at most 6 digits: `m + n` slots always suffice. The rightmost slot is the units.\n\nWhere does `num1[i] × num2[j]` go? `num1[i]` has weight `10^(m-1-i)` and `num2[j]` has weight `10^(n-1-j)`, so the product has weight `10^(m+n-2-i-j)` - which is slot `i+j+1` counted from the left. Slot `i+j` right next to it receives the carry.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "2", "3"],
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["4", "5", "6"],
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "array",
              label: "digits",
              values: [0, 0, 0, 0, 0, 0],
              states: { 5: "active" },
              caption: "slot 5 = units, slot 0 = the 100000s digit",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "slots", value: "6" },
              ],
            },
          ],
        },
        {
          title: "First pair: 3 × 6 = 18",
          body:
            "The loops start at the last digits: `i = 2` (the 3) and `j = 2` (the 6). Their product belongs in slot `2 + 2 + 1 = 5`.\n\nWith lazy carrying we simply add it: slot 5 now holds 18, a number far bigger than a digit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "6", result: "18" },
            {
              kind: "array",
              label: "digits",
              values: [0, 0, 0, 0, 0, 18],
              states: { 5: "active" },
              caption: "slot 5 collects 18 - carries wait for later",
            },
          ],
        },
        {
          title: "All nine pairs piled up",
          body:
            "After the double loop the grid is raw: each slot holds the sum of every product that lands there.\n\nSlot 3, for example, collects `3×4 + 2×5 + 1×6 = 12 + 10 + 6 = 28`. No slot is a single digit yet - that is the whole point of the lazy version: multiply first, deal with carries once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits (raw)",
              values: [0, 4, 13, 28, 27, 18],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              caption: "slot 1: 1×4 · slot 2: 2×4 + 1×5 · slot 3: 3×4 + 2×5 + 1×6 · slot 4: 3×5 + 2×6 · slot 5: 3×6",
            },
            {
              kind: "vars",
              items: [
                { name: "slot 3", value: "12 + 10 + 6 = 28" },
                { name: "slot 4", value: "15 + 12 = 27" },
              ],
            },
          ],
        },
        {
          title: "Carry out of slot 5: 18 → 8, +1",
          body:
            "Now clean from the right. Slot 5 holds 18: it keeps `18 % 10 = 8` and pushes `18 // 10 = 1` into slot 4.\n\nSlot 4 was 27, so it becomes 28. It will be cleaned on the next iteration.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "18", op: "//", right: "10", result: "1" },
            { kind: "calc", left: "18", op: "%", right: "10", result: "8" },
            {
              kind: "array",
              label: "digits",
              values: [0, 4, 13, 28, 8, 8],
              states: { 4: "compare", 5: "found" },
              caption: "slot 5 is now a single digit",
            },
          ],
        },
        {
          title: "Carry out of slot 4: 28 → 8, +2",
          body:
            "Slot 4 holds 28: `28 % 10 = 8` stays there, and `28 // 10 = 2` moves left into slot 3.\n\nSlot 3 already holds 28 from the raw grid, so it becomes `28 + 2 = 30` - still bigger than a digit, and it will be cleaned next.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "28", op: "//", right: "10", result: "2" },
            { kind: "calc", left: "28", op: "%", right: "10", result: "8" },
            {
              kind: "array",
              label: "digits",
              values: [0, 4, 13, 30, 8, 8],
              states: { 3: "compare", 4: "found" },
            },
          ],
        },
        {
          title: "Carry out of slot 3: 30 → 0, +3",
          body:
            "Slot 3 holds 30: keep 0, push 3 into slot 2 → `13 + 3 = 16`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "30", op: "//", right: "10", result: "3" },
            { kind: "calc", left: "30", op: "%", right: "10", result: "0" },
            {
              kind: "array",
              label: "digits",
              values: [0, 4, 16, 0, 8, 8],
              states: { 2: "compare", 3: "found" },
            },
          ],
        },
        {
          title: "Carry out of slot 2: 16 → 6, +1",
          body:
            "Slot 2 holds 16: keep 6, push 1 into slot 1 → `4 + 1 = 5`.\n\nSlot 1 is now 5, a single digit, and `k` reaches 1 - the carry pass is done.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "16", op: "//", right: "10", result: "1" },
            { kind: "calc", left: "16", op: "%", right: "10", result: "6" },
            {
              kind: "array",
              label: "digits",
              values: [0, 5, 6, 0, 8, 8],
              states: { 1: "compare", 2: "found" },
            },
          ],
        },
        {
          title: 'Join and strip → "56088"',
          body:
            "All slots are single digits: `[0, 5, 6, 0, 8, 8]`. Join them → `\"056088\"`, then drop the leading zero - the grid reserves m + n slots but the product may need fewer.\n\nEach of the m·n digit pairs was touched once, plus one linear carry pass: O(m·n) time.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [0, 5, 6, 0, 8, 8],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: 'drop the leading 0 → "56088"',
            },
            { kind: "answer", label: "return", value: '"56088"', sub: "O(m·n) time · O(m+n) space" },
          ],
        },
      ],
    },
    {
      id: "digit-grid-inline-carry",
      name: "Digit grid, carry as you go",
      tagline: "Keep every slot a single digit by folding the carry into the slot to its left after each product.",
      time: "O(m · n)",
      space: "O(m + n)",
      pseudocode: [
        "m, n = len(num1), len(num2)",
        "result = [0] * (m + n)",
        "for i from m-1 down to 0:",
        "    for j from n-1 down to 0:",
        "        p = result[i+j+1] + num1[i] * num2[j]",
        "        result[i+j+1] = p % 10",
        "        result[i+j] += p // 10",
        "return result joined, leading zeros removed",
      ],
      code: `def multiply(num1, num2):
    m, n = len(num1), len(num2)
    result = [0] * (m + n)
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            p = result[i + j + 1] + int(num1[i]) * int(num2[j])
            result[i + j + 1] = p % 10
            result[i + j] += p // 10
    return "".join(map(str, result)).lstrip("0") or "0"`,
      steps: [
        {
          title: "Same grid, but always digits",
          body:
            "The lazy version let slots grow to 28 or 30 and paid for it with a second pass. Here the carry is folded in immediately: after each pair, slot `i+j+1` keeps `p % 10` and slot `i+j` receives `p // 10`.\n\nInvariant: every slot except possibly the one being written is a single digit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "2", "3"],
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["4", "5", "6"],
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0, 0],
              states: { 5: "active" },
              caption: "digit → slot i+j+1 · carry → slot i+j",
            },
          ],
        },
        {
          title: "p = 0 + 3 × 6 = 18",
          body:
            "First pair: `i = 2`, `j = 2`. Slot 5 is still 0, so `p = 0 + 3×6 = 18`.\n\n`p` is the value that wants to live in slot 5 - everything else is bookkeeping.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 0, 0],
              states: { 5: "active" },
            },
            { kind: "calc", label: "p", left: "p", op: "=", right: "0 + 3 × 6", result: "18" },
          ],
        },
        {
          title: "Split 18: keep 8, carry 1",
          body:
            "`18 % 10 = 8` stays in slot 5; `18 // 10 = 1` is added to slot 4.\n\nBoth slots are single digits again - the invariant is restored after every pair.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "18", op: "%", right: "10", result: "8" },
            { kind: "calc", left: "18", op: "//", right: "10", result: "1" },
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 0, 1, 8],
              states: { 4: "compare", 5: "found" },
              caption: "slot 5 = 8, slot 4 += 1",
            },
          ],
        },
        {
          title: "Next pair: p = 1 + 3 × 5 = 16",
          body:
            "`i = 2`, `j = 1`. Slot 4 already holds the carry 1 from the previous pair, so it is part of the product: `p = 1 + 15 = 16`.\n\nKeep 6 in slot 4, carry 1 into slot 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 0, 1, 6, 8],
              states: { 4: "active" },
            },
            { kind: "calc", label: "p", left: "p", op: "=", right: "1 + 3 × 5", result: "16 → 6, carry 1" },
          ],
        },
        {
          title: "Last pair of row i = 2: p = 13",
          body:
            "`i = 2`, `j = 0`: slot 3 holds 1, so `p = 1 + 3×4 = 13`.\n\nSlot 3 becomes 3 and slot 2 gets 1. The whole row for the digit 3 is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 0, 1, 3, 6, 8],
              states: { 3: "active" },
            },
            { kind: "calc", label: "p", left: "p", op: "=", right: "1 + 3 × 4", result: "13 → 3, carry 1" },
          ],
        },
        {
          title: "Row i = 1: three more carries",
          body:
            "`j = 2`: `p = 6 + 2×6 = 18` → slot 4 = 8, carry 1 → slot 3 = 4.\n\n`j = 1`: `p = 4 + 2×5 = 14` → slot 3 = 4, carry 1 → slot 2 = 2.\n\n`j = 0`: `p = 2 + 2×4 = 10` → slot 2 = 0, carry 1 → slot 1 = 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 0, 4, 8, 8],
              states: { 1: "compare", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "p", op: "=", right: "6 + 12", result: "18 → 8, carry 1" },
            { kind: "calc", left: "p", op: "=", right: "4 + 10", result: "14 → 4, carry 1" },
            { kind: "calc", left: "p", op: "=", right: "2 + 8", result: "10 → 0, carry 1" },
          ],
        },
        {
          title: "Row i = 0: finish the number",
          body:
            "`j = 2`: `p = 4 + 1×6 = 10` → slot 3 = 0, carry 1 → slot 2 = 1.\n\n`j = 1`: `p = 1 + 1×5 = 6` → slot 2 = 6, no carry.\n\n`j = 0`: `p = 1 + 1×4 = 5` → slot 1 = 5, no carry.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 5, 6, 0, 8, 8],
              states: { 1: "found", 2: "found" },
            },
            { kind: "calc", left: "p", op: "=", right: "4 + 6", result: "10 → 0, carry 1" },
            { kind: "calc", left: "p", op: "=", right: "1 + 5", result: "6 → 6, carry 0" },
            { kind: "calc", left: "p", op: "=", right: "1 + 4", result: "5 → 5, carry 0" },
          ],
        },
        {
          title: 'Join → "56088"',
          body:
            "The grid is already normalized: `[0, 5, 6, 0, 8, 8]`. Join, drop the leading zero, done.\n\nEvery pair does O(1) work and the grid is never cleaned twice - the same O(m·n) with a smaller constant than the lazy version.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 5, 6, 0, 8, 8],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: 'drop the leading 0 → "56088"',
            },
            { kind: "answer", label: "return", value: '"56088"', sub: "O(m·n) time · O(m+n) space" },
          ],
        },
      ],
    },
  ],
};
