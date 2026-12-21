import type { Lesson } from "../../lib/types";

export const bitwiseAndOfNumbersRange: Lesson = {
  question: 201,
  statement:
    "Given two integers `left` and `right`, return the bitwise AND of every number in the inclusive range `[left, right]`.",
  example: {
    input: "left = 5, right = 7",
    output: "4",
    explanation: "5 & 6 & 7 = 101 & 110 & 111 = 100 = 4.",
  },
  tags: ["Bit Manipulation"],
  approaches: [
    {
      id: "brute-force",
      name: "AND every number",
      tagline: "The literal definition: start at left, AND in every number up to right.",
      time: "O(right − left + 1)",
      space: "O(1)",
      pseudocode: [
        "result = left",
        "for num in left + 1 .. right:",
        "    result = result & num",
        "return result",
      ],
      code: `def range_bitwise_and(left, right):
    result = left
    for num in range(left + 1, right + 1):
        result &= num
    return result`,
      steps: [
        {
          title: "Start result at left = 5",
          body:
            "The range is [5, 7], so the answer is `5 & 6 & 7`. Start `result` at 5 = `101` and fold in the rest.\n\nA bit of the answer is 1 only if it is 1 in **every** number of the range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "result = 5",
              values: ["1", "0", "1"],
              chars: true,
              indexLabels: ["4", "2", "1"],
              caption: "bit weights under each cell",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "right", value: "7" },
              ],
            },
          ],
        },
        {
          title: "First number in the loop: 6",
          body:
            "`range(6, 8)` yields 6 then 7. First `num = 6` = `110`.\n\nThe loop body is about to AND it into `result`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "num = 6", values: ["1", "1", "0"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "array", label: "result = 5", values: ["1", "0", "1"], chars: true, indexLabels: ["4", "2", "1"] },
          ],
        },
        {
          title: "5 & 6 = 4",
          body:
            "Column by column: `1&1 = 1`, `0&1 = 0`, `1&0 = 0` → `100` = 4.\n\nThe low bit is gone forever - 6 had a 0 there.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "&",
              right: "6",
              result: "4",
            },
            { kind: "array", label: "result = 4", values: ["1", "0", "0"], chars: true, indexLabels: ["4", "2", "1"] },
          ],
        },
        {
          title: "Next number: 7",
          body: "Second iteration: `num = 7` = `111`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "num = 7", values: ["1", "1", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "array", label: "result = 4", values: ["1", "0", "0"], chars: true, indexLabels: ["4", "2", "1"] },
          ],
        },
        {
          title: "4 & 7 = 4",
          body:
            "`100 & 111 = 100` - the two low bits of `result` were already 0, and 0 AND anything is 0. Nothing changes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "4", op: "&", right: "7", result: "4" },
            { kind: "array", label: "result = 4", values: ["1", "0", "0"], chars: true, indexLabels: ["4", "2", "1"] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop ends and `result = 4` is returned. Correct - but for a huge range this does one AND per number. The next approaches skip whole runs of numbers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "5 & 6 & 7" }],
        },
      ],
    },
    {
      id: "common-prefix",
      name: "Common prefix",
      tagline: "Shift both ends right until they match, then shift the shared prefix back.",
      time: "O(log n) - at most 32 shifts",
      space: "O(1)",
      pseudocode: [
        "shift = 0",
        "while left != right:",
        "    left >>= 1",
        "    right >>= 1",
        "    shift += 1",
        "return left << shift",
      ],
      code: `def range_bitwise_and(left, right):
    shift = 0
    while left != right:
        left >>= 1
        right >>= 1
        shift += 1
    return left << shift`,
      steps: [
        {
          title: "5 and 7 in binary",
          body:
            "Why does a prefix survive AND-ing? Bits below the highest bit where `left` and `right` differ must take both values 0 and 1 somewhere in the range - so AND makes them 0. Only the shared prefix can stay 1.\n\nSo: find the common prefix by shifting.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "left = 5", values: ["1", "0", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "array", label: "right = 7", values: ["1", "1", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "vars", items: [{ name: "shift", value: "0" }] },
          ],
        },
        {
          title: "5 != 7 → shift both right",
          body:
            "The loop compares first: `101 != 111`. So drop the lowest bit of each by shifting right - equivalent to integer division by 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "left = 5", values: ["1", "0", "1"], chars: true, indexLabels: ["4", "2", "1"], states: { 2: "out" } },
            { kind: "array", label: "right = 7", values: ["1", "1", "1"], chars: true, indexLabels: ["4", "2", "1"], states: { 2: "out" } },
            { kind: "vars", items: [{ name: "compare", value: "5 != 7", state: "active" }] },
          ],
        },
        {
          title: "After one shift: 2 and 3",
          body:
            "`5 >> 1 = 2` = `10` and `7 >> 1 = 3` = `11`, with `shift = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "left = 2", values: ["1", "0"], chars: true, indexLabels: ["2", "1"] },
            { kind: "array", label: "right = 3", values: ["1", "1"], chars: true, indexLabels: ["2", "1"] },
            { kind: "vars", items: [{ name: "shift", value: "1", state: "active" }] },
          ],
        },
        {
          title: "2 != 3 → shift again",
          body:
            "Still different (`10 != 11`), so both are shifted once more.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "left = 2", values: ["1", "0"], chars: true, indexLabels: ["2", "1"], states: { 1: "out" } },
            { kind: "array", label: "right = 3", values: ["1", "1"], chars: true, indexLabels: ["2", "1"], states: { 1: "out" } },
            { kind: "vars", items: [{ name: "compare", value: "2 != 3", state: "active" }] },
          ],
        },
        {
          title: "After two shifts: 1 and 1",
          body:
            "`2 >> 1 = 1` and `3 >> 1 = 1`, `shift = 2`. The remaining bit is the common prefix.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "left = 1", values: ["1"], chars: true, indexLabels: ["1"] },
            { kind: "array", label: "right = 1", values: ["1"], chars: true, indexLabels: ["1"] },
            { kind: "vars", items: [{ name: "shift", value: "2", state: "active" }] },
          ],
        },
        {
          title: "1 == 1 → loop ends",
          body:
            "The `while` condition is now false: both numbers are 1. We have shifted exactly 2 times, so the common prefix occupies the top bits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "left = right = 1", values: ["1"], chars: true, indexLabels: ["1"] },
            { kind: "vars", items: [{ name: "compare", value: "1 == 1", state: "found" }, { name: "shift", value: "2" }] },
          ],
        },
        {
          title: "Rebuild: 1 << 2 = 4",
          body:
            "Shift the prefix back into place: `1 << 2` = `100` = 4. All the bits we dropped are 0 in the answer, because they changed somewhere in the range.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "2", result: "4", verdict: "match", verdictText: "common prefix rebuilt" },
            { kind: "answer", label: "return", value: "4", sub: "101 & 110 & 111 = 100" },
          ],
        },
      ],
    },
    {
      id: "clear-lowest-bit",
      name: "Clear the lowest set bit",
      tagline: "Shrink right by clearing its lowest 1 until it drops to left.",
      time: "O(log n) - one step per set bit",
      space: "O(1)",
      pseudocode: [
        "while left < right:",
        "    right = right & (right - 1)",
        "return right",
      ],
      code: `def range_bitwise_and(left, right):
    while left < right:
        right &= right - 1
    return right`,
      steps: [
        {
          title: "5 < 7 → enter the loop",
          body:
            "The trick: `right & (right - 1)` removes the **lowest set bit** of `right`. Clearing bits of the top end while it is still above `left` leaves exactly the common prefix.\n\nFirst check the condition: `5 < 7` is true.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "left = 5", values: ["1", "0", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "array", label: "right = 7", values: ["1", "1", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "vars", items: [{ name: "compare", value: "5 < 7", state: "active" }] },
          ],
        },
        {
          title: "7 & 6 = 6",
          body:
            "`right - 1 = 6` = `110`: it flips the lowest 1 to 0 and all bits below it to 1. AND-ing keeps only what both share → `111 & 110 = 110` = 6.\n\nThe lowest set bit of 7 is gone.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "7", op: "&", right: "6", result: "6" },
            { kind: "array", label: "right = 6", values: ["1", "1", "0"], chars: true, indexLabels: ["4", "2", "1"] },
          ],
        },
        {
          title: "right = 6, still 5 < 6",
          body:
            "The new `right` is 6, which is still greater than `left = 5`, so another bit must be cleared.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "left = 5", values: ["1", "0", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "array", label: "right = 6", values: ["1", "1", "0"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "vars", items: [{ name: "compare", value: "5 < 6", state: "active" }] },
          ],
        },
        {
          title: "6 & 5 = 4",
          body:
            "`6 - 1 = 5` = `101`, and `110 & 101 = 100` = 4.\n\nTwo numbers now share only the top bit - the middle bit differed and was cleared.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "6", op: "&", right: "5", result: "4" },
            { kind: "array", label: "right = 4", values: ["1", "0", "0"], chars: true, indexLabels: ["4", "2", "1"] },
          ],
        },
        {
          title: "right = 4 → 5 < 4 is false",
          body:
            "`right` fell below `left`, so no number in [5, 7] can change the remaining bits: every value agrees on them. The loop stops.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why this equals the range AND",
            text: "Clearing right's lowest set bit visits exactly the values where some lower bit changes; once right <= left, all remaining bits are constant across the range.",
          },
          visual: [
            { kind: "array", label: "left = 5", values: ["1", "0", "1"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "array", label: "right = 4", values: ["1", "0", "0"], chars: true, indexLabels: ["4", "2", "1"] },
            { kind: "vars", items: [{ name: "compare", value: "5 < 4", state: "muted" }] },
          ],
        },
        {
          title: "Return 4",
          body: "The loop is done, `right = 4` is returned. Two bit-clears instead of AND-ing three numbers - and for wide ranges the savings grow.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
