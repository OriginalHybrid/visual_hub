import type { Lesson } from "../../lib/types";

export const maximum69Number: Lesson = {
  question: 1323,
  statement:
    "You are given a positive integer `num` made up of only the digits `6` and `9`. You may change at most one digit (a `6` becomes a `9`, or a `9` becomes a `6`). Return the largest number you can produce.",
  example: {
    input: "num = 9669",
    output: "9969",
    explanation: "Changing the second digit (6 → 9) gives 9969, the maximum possible.",
  },
  tags: ["Math", "Greedy"],
  approaches: [
    {
      id: "try-every-flip",
      name: "Try every flip",
      tagline: "Flip each digit once and keep the biggest number seen.",
      time: "O(d²)",
      space: "O(d)",
      pseudocode: [
        "s = str(num)",
        "best = num",
        "for i in range(len(s)):",
        "    flip = '9' if s[i] == '6' else '6'",
        "    best = max(best, int(s[:i] + flip + s[i + 1:]))",
        "return best",
      ],
      code: `def maximum69_number(num):
    s = str(num)
    best = num
    for i in range(len(s)):
        flip = '9' if s[i] == '6' else '6'
        best = max(best, int(s[:i] + flip + s[i + 1:]))
    return best`,
      steps: [
        {
          title: "Four digits to play with",
          body:
            "`s = '9669'`: four digits, and we may flip at most one of them. `best` starts at the original number because changing nothing is always allowed.\n\nThe loop tries every position once and keeps the largest result.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              caption: "index 0 is the most significant digit",
            },
            { kind: "vars", items: [{ name: "best", value: "9669" }] },
          ],
        },
        {
          title: "i = 0: flip 9 → 6",
          body:
            "`s[0]` is `9`, so the flipped digit is `6` and the candidate is `6669`.\n\nIs `6669` bigger than `9669`? No - we turned a leading 9 into a 6. `best` stays `9669`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["6", "6", "6", "9"],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "flip", value: "9 → 6" },
                { name: "candidate", value: "6669" },
                { name: "best", value: "9669" },
              ],
            },
          ],
        },
        {
          title: "i = 1: flip 6 → 9",
          body:
            "`s[1]` is `6`, so it becomes `9` and the candidate is `9969`.\n\n`9969 > 9669`, so `best` updates to `9969`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["9", "9", "6", "9"],
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "flip", value: "6 → 9" },
                { name: "candidate", value: "9969" },
                { name: "best", value: "9969", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: flip 6 → 9",
          body:
            "The same flip one position to the right gives `9699`.\n\nIt beats the original, but not the best: the 6 at index 1 sits on the hundreds place while this one is only the tens place, so `9969 > 9699`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["9", "6", "9", "9"],
              states: { 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "9699" },
                { name: "best", value: "9969", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: flip 9 → 6",
          body:
            "The last digit is a `9`; flipping it gives `9666`, the smallest candidate yet. `best` stays `9969`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["9", "6", "6", "6"],
              states: { 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "9666" },
                { name: "best", value: "9969", state: "found" },
              ],
            },
          ],
        },
        {
          title: "max → 9969",
          body:
            "Every single flip has been tried, plus the untouched number. The largest is `9969` - exactly what flipping the leftmost 6 gave us.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "no change", value: "9669", state: "muted" },
                { key: "i = 0", value: "6669", state: "muted" },
                { key: "i = 1", value: "9969", state: "found" },
                { key: "i = 2", value: "9699", state: "muted" },
                { key: "i = 3", value: "9666", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "9969", sub: "best of 5 candidates" },
          ],
        },
      ],
    },
    {
      id: "first-six-replace",
      name: "Replace the first 6",
      tagline: "Only a 6 → 9 flip helps, and the leftmost 6 is worth the most.",
      time: "O(d)",
      space: "O(d)",
      pseudocode: [
        "s = str(num)",
        "i = s.find('6')",
        "if i == -1: return num",
        "s = s[:i] + '9' + s[i + 1:]",
        "return int(s)",
      ],
      code: `def maximum69_number(num):
    s = str(num)
    i = s.find('6')
    if i == -1:
        return num
    s = s[:i] + '9' + s[i + 1:]
    return int(s)`,
      steps: [
        {
          title: "Only 6 → 9 can help",
          body:
            "`s = '9669'`. Turning a `9` into a `6` always lowers the number, so the useful move is to find a `6` and turn it into a `9`.\n\nIf several 6s exist, the leftmost one is worth the most - it sits on the highest place value.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              caption: "left to right = most to least significant",
            },
            { kind: "vars", items: [{ name: "num", value: "9669" }] },
          ],
        },
        {
          title: "Scan index 0: '9' is not a 6",
          body:
            "`s.find('6')` checks positions from the left. Position 0 holds `9`, so it moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 0: "compare" },
              pointers: [{ name: "scan", index: 0 }],
            },
          ],
        },
        {
          title: "Index 1: first 6 found",
          body: "Position 1 holds `6`, so the search stops immediately: `i = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "scan", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i ≠ -1 → keep going",
          body:
            "`find` returns `-1` when no 6 exists at all - for example `9999` - and then the number is already maximal and returned unchanged.\n\nHere `i = 1`, so the early return is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "i == -1", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Splice in the 9",
          body:
            "`s[:1]` is `'9'`, the new digit is `'9'`, and `s[2:]` is `'69'`. Concatenated: `'9' + '9' + '69' = '9969'`.\n\nExactly one character changed; the rest keeps its order.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "6", "6", "9"],
              states: { 1: "found" },
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["9", "9", "6", "9"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "int('9969') = 9969",
          body:
            "Convert back to a number and return it. No digit arithmetic at all - just string surgery.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "9969",
              sub: "'9969' parsed back to an int",
            },
          ],
        },
      ],
    },
    {
      id: "arithmetic-scan",
      name: "Arithmetic scan",
      tagline: "Read digits from the right, remember the additive value of the leftmost 6.",
      time: "O(d)",
      space: "O(1)",
      pseudocode: [
        "curr, place, add = num, 1, 0",
        "while curr:",
        "    if curr % 10 == 6:",
        "        add = 3 * place",
        "    place *= 10",
        "    curr //= 10",
        "return num + add",
      ],
      code: `def maximum69_number(num):
    curr = num
    place = 1
    add = 0
    while curr:
        if curr % 10 == 6:
            add = 3 * place
        place *= 10
        curr //= 10
    return num + add`,
      steps: [
        {
          title: "Start from the right",
          body:
            "`curr = 9669`, `place = 1` (the weight of the digit being read) and `add = 0` (the value added at the end).\n\nThe loop reads digits right to left. Each 6 records `3 × place`, and a later (more significant) 6 overwrites it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits", values: [9, 6, 6, 9] },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "9669" },
                { name: "place", value: "1" },
                { name: "add", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Rightmost digit: 9669 % 10 = 9",
          body:
            "`9 ≠ 6`, so `add` is not touched. Then the digit is consumed: `place` grows to 10 and `curr` shrinks to 966.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [9, 6, 6, 9],
              states: { 3: "active" },
              pointers: [{ name: "digit", index: 3 }],
            },
            { kind: "calc", left: "9669", op: "mod", right: "10", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "add", value: "0" },
                { name: "place", value: "10" },
                { name: "curr", value: "966" },
              ],
            },
          ],
        },
        {
          title: "Next digit: 966 % 10 = 6 → add = 30",
          body:
            "This digit is a 6 at `place = 10`, so flipping it would add `3 × 10 = 30`. Record that, then advance: `place = 100` and `curr = 96`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [9, 6, 6, 9],
              states: { 3: "out", 2: "active" },
              pointers: [{ name: "digit", index: 2 }],
            },
            { kind: "calc", left: "966", op: "mod", right: "10", result: "6" },
            { kind: "calc", left: "3", op: "×", right: "10", result: "30" },
            {
              kind: "vars",
              items: [
                { name: "add", value: "30", state: "active" },
                { name: "place", value: "100" },
                { name: "curr", value: "96" },
              ],
            },
          ],
        },
        {
          title: "Next: 96 % 10 = 6 → add = 300",
          body:
            "Another 6, now at `place = 100`: `add` is overwritten with `3 × 100 = 300`. The overwrite is the point - the more significant 6 wins.\n\nAdvance: `place = 1000`, `curr = 9`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [9, 6, 6, 9],
              states: { 3: "out", 2: "out", 1: "active" },
              pointers: [{ name: "digit", index: 1 }],
            },
            { kind: "calc", left: "96", op: "mod", right: "10", result: "6" },
            { kind: "calc", left: "3", op: "×", right: "100", result: "300" },
            {
              kind: "vars",
              items: [
                { name: "add", value: "300", state: "active" },
                { name: "place", value: "1000" },
                { name: "curr", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Leftmost: 9 % 10 = 9 → no change",
          body:
            "`9 ≠ 6`, so `add` keeps 300. `curr` becomes 0 and the loop ends - all four digits were read.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [9, 6, 6, 9],
              states: { 3: "out", 2: "out", 1: "out", 0: "active" },
              pointers: [{ name: "digit", index: 0 }],
            },
            { kind: "calc", left: "9", op: "mod", right: "10", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "add", value: "300" },
                { name: "place", value: "10000" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 9669 + 300 = 9969",
          body:
            "Adding 300 turned the hundreds-place 6 into a 9 - exactly the leftmost 6. No strings, no lists: O(d) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "9669", op: "+", right: "300", result: "9969" },
            { kind: "answer", label: "return", value: "9969", sub: "leftmost 6 flipped to 9" },
          ],
        },
      ],
    },
  ],
};
