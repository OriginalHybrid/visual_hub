import type { Lesson } from "../../lib/types";

export const countOddNumbersInAnIntervalRange: Lesson = {
  question: 1523,
  statement:
    "Given two non-negative integers `low` and `high`, return the count of odd numbers in the inclusive interval `[low, high]`.",
  example: {
    input: "low = 3, high = 7",
    output: "3",
    explanation: "The odd numbers in [3, 7] are 3, 5 and 7.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "scan",
      name: "Scan and count",
      tagline: "Walk every number in the interval and count the ones with remainder 1.",
      time: "O(n) where n = high − low + 1",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for x in range(low, high + 1):",
        "    if x % 2 == 1:",
        "        count += 1",
        "return count",
      ],
      code: `def count_odds(low, high):
    count = 0
    for x in range(low, high + 1):
        if x % 2 == 1:
            count += 1
    return count`,
      steps: [
        {
          title: "Start the scan at x = 3",
          body:
            "`count` starts at 0, and the loop walks `x` over every integer from `low` to `high` inclusive - here 3, 4, 5, 6, 7.\n\nEach number gets one question: is `x % 2 == 1`?",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "x", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 3: compute 3 % 2",
          body:
            "Before deciding anything, compute the remainder: `3 % 2 = 1`.\n\nA remainder of 1 means odd - but the number comes first, the decision comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "remainder 1 → odd",
            },
          ],
        },
        {
          title: "3 is odd → count = 1",
          body:
            "The test `x % 2 == 1` passes, so the counter grows by one: `count = 1`.\n\nCell 3 turns green - it contributed to the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "x = 4: compute 4 % 2",
          body: "Next number is 4. Compute first: `4 % 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "4 is even → skip",
          body:
            "Remainder 0 fails the test, so nothing happens: `count` stays 1 and cell 4 is crossed out.\n\nThere is no `else` branch - doing nothing is the entire action.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "x", value: "4" },
              ],
            },
          ],
        },
        {
          title: "x = 5: compute 5 % 2",
          body: "`5 % 2 = 1` - another odd candidate.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "remainder 1 → odd",
            },
          ],
        },
        {
          title: "5 is odd → count = 2",
          body: "Odd again, so the counter becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "x = 6: compute 6 % 2",
          body: "`6 % 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "6", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "6 is even → skip",
          body: "Even, so the counter stays at 2 and cell 6 is crossed out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "x", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 7: compute 7 % 2",
          body: "Last number: `7 % 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "remainder 1 → odd",
            },
          ],
        },
        {
          title: "7 is odd → count = 3",
          body: "Last increment: `count = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3" }] },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "The loop has no numbers left, so return 3 - the odds are 3, 5 and 7.\n\nEvery number was visited exactly once: correct, but the work grows with the length of the interval.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "For low = 0, high = 10⁹ the loop runs a billion times, even though the answer fits in a one-line formula.",
          },
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "the odd numbers are 3, 5, 7",
            },
          ],
        },
      ],
    },
    {
      id: "pair-count",
      name: "Count pairs",
      tagline: "Two consecutive numbers always hold exactly one odd - pair them up and fix the leftover.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "n = high - low + 1",
        "count = n // 2",
        "if n % 2 == 1 and high % 2 == 1:",
        "    count += 1",
        "return count",
      ],
      code: `def count_odds(low, high):
    n = high - low + 1
    count = n // 2
    if n % 2 == 1 and high % 2 == 1:
        count += 1
    return count`,
      steps: [
        {
          title: "How wide is the span? 7 − 3 = 4",
          body:
            "Count the numbers the interval covers. Start with the distance between the ends: `high - low = 7 - 3 = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              pointers: [
                { name: "low", index: 0 },
                { name: "high", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: "−", right: "3", result: "4" },
          ],
        },
        {
          title: "Inclusive → n = 4 + 1 = 5",
          body:
            "The interval includes both ends, so add one: `n = 5` numbers in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              pointers: [
                { name: "low", index: 0 },
                { name: "high", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Pair them: 5 // 2 = 2 pairs",
          body:
            "Two consecutive integers always contain exactly one odd - one even, one odd. So group the numbers into pairs `(3, 4)` and `(5, 6)`: that is `5 // 2 = 2` pairs, hence 2 odds already.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 4: "active" },
              pointers: [
                { name: "low", index: 0 },
                { name: "high", index: 4, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 1, label: "1 odd", tone: "mint" },
                { from: 2, to: 3, label: "1 odd", tone: "mint" },
              ],
              caption: "integer division drops the unpaired number",
            },
            {
              kind: "calc",
              left: "5",
              op: "//",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "2 full pairs",
            },
          ],
        },
        {
          title: "Leftover? 5 % 2 = 1 → yes",
          body:
            "`n` is odd, so pairing leaves exactly one number without a partner: 7.\n\nCompute the remainder before assuming anything: `5 % 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 4: "compare" },
              pointers: [{ name: "high", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "one number left over",
            },
          ],
        },
        {
          title: "Is the leftover odd? 7 % 2 = 1",
          body:
            "The unpaired number is `high = 7`. Check its parity: `7 % 2 = 1` → it is odd, so it deserves its own count.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 4: "active" },
              pointers: [{ name: "high", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "leftover is odd",
            },
          ],
        },
        {
          title: "Add it: count = 2 + 1 = 3",
          body:
            "Both parts of the condition were true, so increment: `count = 2 + 1 = 3`.\n\nEvery number is now accounted for: 2 pairs + 1 leftover.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "No loop, no lookup - just a handful of arithmetic operations, so the time is O(1) no matter how wide the interval is.\n\nSanity check on the second example: `low = 8, high = 10` → `n = 3` → 1 pair + leftover 10 (even) → 1, which is 9.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(1) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-count",
      name: "Prefix counts",
      tagline: "Count odds from 0 to high, then subtract the odds from 0 to low − 1.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "# odds in 0..x  =  (x + 1) // 2",
        "before = low // 2",
        "through_high = (high + 1) // 2",
        "return through_high - before",
      ],
      code: `def count_odds(low, high):
    before = low // 2
    through_high = (high + 1) // 2
    return through_high - before`,
      steps: [
        {
          title: "Count from 0, then subtract",
          body:
            "Define `F(x)` = how many odd numbers lie in `0..x`. Then the odds in `[low, high]` are simply `F(high) - F(low - 1)`.\n\nOn the number line, keep the right part and throw away everything below `low`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [
                { name: "low", index: 3 },
                { name: "high", index: 7, tone: "mint" },
              ],
              window: { from: 3, to: 7 },
              caption: "odds in [3, 7] = odds in [0, 7] minus odds in [0, 2]",
            },
          ],
        },
        {
          title: "before = 3 // 2 = 1",
          body:
            "`F(low - 1)` is the count below 3. Since `F(x) = (x + 1) // 2`, this is `((low - 1) + 1) // 2 = low // 2`.\n\n`3 // 2 = 1` - and indeed the only odd below 3 is 1.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted", 1: "found", 2: "muted" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "one odd below 3",
            },
            { kind: "vars", items: [{ name: "before", value: "1" }] },
          ],
        },
        {
          title: "high + 1 = 7 + 1 = 8",
          body:
            "Now the other end. `F(high)` starts with `high + 1`: why? In `0..x` there are `x + 1` numbers, and they alternate even/odd starting from 0.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              pointers: [{ name: "high", index: 7, tone: "mint" }],
            },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
          ],
        },
        {
          title: "through_high = 8 // 2 = 4",
          body:
            "Half of those 8 numbers are odd: `8 // 2 = 4`. The four odds are 1, 3, 5 and 7 - all highlighted.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 1: "found", 3: "found", 5: "found", 7: "found" },
            },
            {
              kind: "calc",
              left: "8",
              op: "//",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "4 odds up to 7",
            },
            { kind: "vars", items: [{ name: "through_high", value: "4" }] },
          ],
        },
        {
          title: "Subtract: 4 − 1 = 3",
          body:
            "Remove the odds that sit below `low`: `4 - 1 = 3`.\n\nThis is exactly the reference formula `(high + 1) // 2 - low // 2`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "the answer",
            },
          ],
        },
        {
          title: "Verify: 3, 5, 7",
          body:
            "Check on the original interval: the odds in `[3, 7]` are 3, 5 and 7 - three numbers, matching the formula.\n\nTwo integer divisions and one subtraction: constant time, constant space.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "low..high",
              values: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "(7 + 1) // 2 − 3 // 2 = 4 − 1",
            },
          ],
        },
      ],
    },
  ],
};
