import type { Lesson } from "../../lib/types";

export const numberOfStepsToReduceANumberToZero: Lesson = {
  question: 1342,
  statement:
    "Given an integer `num`, return the number of steps it takes to reduce it to zero. In one step, an even number is divided by 2, while an odd number is decreased by 1.",
  example: {
    input: "num = 14",
    output: "6",
    explanation: "14 → 7 → 6 → 3 → 2 → 1 → 0: halve, subtract 1, halve, subtract 1, halve, subtract 1.",
  },
  tags: ["Math", "Bit Manipulation", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the rules",
      tagline: "Follow the instructions literally: halve evens, decrement odds, count every move.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "steps = 0",
        "while num > 0:",
        "    if num is even:",
        "        num = num // 2",
        "    else:",
        "        num = num - 1",
        "    steps = steps + 1",
        "return steps",
      ],
      code: `def number_of_steps(num):
    steps = 0
    while num > 0:
        if num % 2 == 0:
            num //= 2
        else:
            num -= 1
        steps += 1
    return steps`,
      steps: [
        {
          title: "Start: num = 14, steps = 0",
          body:
            "The rules are literal: an **even** number is halved, an **odd** number loses 1, and every move bumps a counter.\n\nWe begin with `num = 14` and `steps = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "14" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "14 is even → halve to 7",
          body:
            "`14 % 2 = 0`, so the `if` branch runs and we halve: `14 // 2 = 7`.\n\nOne move is done, so `steps` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "parity", left: "14", op: "mod", right: "2", result: "0" },
            { kind: "calc", left: "14", op: "//", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "7", state: "active" },
                { name: "steps", value: "1" },
              ],
            },
          ],
        },
        {
          title: "7 is odd → subtract 1",
          body:
            "`7 % 2 = 1` - odd - so the `else` branch runs: `7 - 1 = 6`.\n\n`steps` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "parity", left: "7", op: "mod", right: "2", result: "1" },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "6", state: "active" },
                { name: "steps", value: "2" },
              ],
            },
          ],
        },
        {
          title: "6 is even → halve to 3",
          body:
            "`6 % 2 = 0`, so halve: `6 // 2 = 3`.\n\n`steps` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "parity", left: "6", op: "mod", right: "2", result: "0" },
            { kind: "calc", left: "6", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "3", state: "active" },
                { name: "steps", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 is odd → subtract 1",
          body:
            "`3 % 2 = 1`, so subtract: `3 - 1 = 2`.\n\n`steps` becomes 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "parity", left: "3", op: "mod", right: "2", result: "1" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "2", state: "active" },
                { name: "steps", value: "4" },
              ],
            },
          ],
        },
        {
          title: "2 is even → halve to 1",
          body:
            "`2 % 2 = 0`, so halve: `2 // 2 = 1`.\n\n`steps` becomes 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "parity", left: "2", op: "mod", right: "2", result: "0" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1", state: "active" },
                { name: "steps", value: "5" },
              ],
            },
          ],
        },
        {
          title: "1 is odd → subtract 1 → 0",
          body:
            "`1 % 2 = 1`, so subtract: `1 - 1 = 0`.\n\n`steps` becomes 6, and now `num = 0` - the `while num > 0` check fails and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "parity", left: "1", op: "mod", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0", state: "muted" },
                { name: "steps", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return steps = 6",
          body:
            "The number is zero, so we return the counter: **6** moves.\n\nThe trail shows every value we passed through - each move either halved an even number or decremented an odd one.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why O(log n)",
            text: "Every two moves at most, the value at least halves (an odd number becomes even after one subtraction, then gets halved). So the loop runs about 2·log₂(n) times.",
          },
          visual: [
            {
              kind: "array",
              label: "num trail",
              values: [14, 7, 6, 3, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
              caption: "six moves from 14 to 0",
            },
            { kind: "answer", label: "return", value: "6", sub: "14 → 7 → 6 → 3 → 2 → 1 → 0" },
          ],
        },
      ],
    },
    {
      id: "bit-fold",
      name: "Process the bits",
      tagline: "Each halving shifts one bit off; every 1-bit costs one extra subtraction.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "while num > 0:",
        "    result += 2 if num is odd else 1",
        "    num = num // 2",
        "return max(result - 1, 0)",
      ],
      code: `def number_of_steps(num):
    result = 0
    while num:
        result += 2 if num % 2 else 1
        num //= 2
    return max(result - 1, 0)`,
      steps: [
        {
          title: "Read 14 as bits: 1110",
          body:
            "Each loop round looks at the **lowest bit**, then shifts the number right - and shifting right is exactly halving.\n\nA shift is one move. When the lowest bit is 1 the number is odd, so a subtract-1 must come first: that bit costs **two** moves.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num = 14",
              chars: true,
              values: ["1", "1", "1", "0"],
              indexLabels: [8, 4, 2, 1],
              caption: "14 = 8 + 4 + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "num", value: "14" },
              ],
            },
          ],
        },
        {
          title: "Low bit 0 → cost 1",
          body:
            "`14 % 2 = 0`: even, so this round only shifts. `result += 1` → 1.\n\nShift: `14 // 2 = 7`, and the bits become `111`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num = 14",
              chars: true,
              values: ["1", "1", "1", "0"],
              states: { 3: "active" },
              indexLabels: [8, 4, 2, 1],
              caption: "lowest bit = 0",
            },
            { kind: "calc", label: "shift right", left: "14", op: "//", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "1", state: "active" },
                { name: "num", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Low bit 1 → cost 2",
          body:
            "`num = 7` = `111`: lowest bit 1, so the round needs a subtract **and** a shift → `result = 1 + 2 = 3`.\n\nShift: `7 // 2 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num = 7",
              chars: true,
              values: ["1", "1", "1"],
              states: { 2: "active" },
              indexLabels: [4, 2, 1],
              caption: "lowest bit = 1",
            },
            { kind: "calc", label: "shift right", left: "7", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "active" },
                { name: "num", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Another 1 → result 5",
          body:
            "`num = 3` = `11`: lowest bit 1 again → `result = 3 + 2 = 5`.\n\nShift: `3 // 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num = 3",
              chars: true,
              values: ["1", "1"],
              states: { 1: "active" },
              indexLabels: [2, 1],
              caption: "lowest bit = 1",
            },
            { kind: "calc", label: "shift right", left: "3", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "5", state: "active" },
                { name: "num", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Last 1 → result 7",
          body:
            "`num = 1` = `1`: lowest bit 1 → `result = 5 + 2 = 7`.\n\nShift: `1 // 2 = 0`, so the loop ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num = 1",
              chars: true,
              values: ["1"],
              states: { 0: "active" },
              indexLabels: [1],
              caption: "lowest bit = 1",
            },
            { kind: "calc", label: "shift right", left: "1", op: "//", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "7", state: "active" },
                { name: "num", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The top bit was overcounted → 6",
          body:
            "The highest 1-bit never needs a shift: subtracting it already reaches 0. The loop still charged it a shift, so drop one move: `max(7 - 1, 0) = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "1 + 2 + 2 + 2 − 1" },
          ],
        },
      ],
    },
    {
      id: "bit-formula",
      name: "Popcount + shifts",
      tagline: "A closed form: one subtraction per 1-bit, one halving per remaining bit.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "ones = number of 1-bits in num",
        "shifts = bit length of num - 1",
        "return ones + shifts",
      ],
      code: `def number_of_steps(num):
    ones = bin(num).count("1")
    shifts = max(num.bit_length() - 1, 0)
    return ones + shifts`,
      steps: [
        {
          title: "14 in binary: 1110",
          body:
            "`bin(14)` is `'1110'`: four bits, three of them 1. Every move touches exactly one bit - it either clears a 1 (subtract) or drops the lowest bit (halve) - so we can count both kinds directly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num = 14",
              chars: true,
              values: ["1", "1", "1", "0"],
              indexLabels: [8, 4, 2, 1],
              caption: "14 = 8 + 4 + 2",
            },
            { kind: "vars", items: [{ name: "num", value: "14" }] },
          ],
        },
        {
          title: "Three 1-bits → three subtractions",
          body:
            "An odd number has lowest bit 1, and `num -= 1` clears exactly that bit. 14 has three 1-bits, so we will subtract three times: `ones = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num = 14",
              chars: true,
              values: ["1", "1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
              indexLabels: [8, 4, 2, 1],
              caption: "three 1-bits, one 0-bit",
            },
            { kind: "vars", items: [{ name: "ones", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Four bits → three shifts",
          body:
            "Halving shifts the bits right. After three shifts only the top bit remains - and it leaves via subtraction, not a shift.\n\nSo `shifts = 4 - 1 = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "bit_length − 1", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "shifts", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Sanity check with 8: 1 + 3 = 4",
          body:
            "`8 = 1000`: one 1-bit and four bits → `1 + 3 = 4`.\n\nThe real path `8 → 4 → 2 → 1 → 0` also takes 4 moves, so the formula agrees.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num = 8",
              chars: true,
              values: ["1", "0", "0", "0"],
              indexLabels: [8, 4, 2, 1],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "8 → 4 → 2 → 1 → 0",
            },
          ],
        },
        {
          title: "For 14: 3 + 3 = 6",
          body:
            "The two counts never overlap - a move is either a subtraction or a shift - so they simply add: `3 + 3 = 6`.\n\nEdge case: `num = 0` gives `0 + 0 = 0` thanks to the `max(..., 0)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "ones + shifts" },
          ],
        },
      ],
    },
  ],
};
