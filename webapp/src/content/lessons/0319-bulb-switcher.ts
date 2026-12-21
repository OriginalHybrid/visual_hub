import type { Lesson } from "../../lib/types";

export const bulbSwitcher: Lesson = {
  question: 319,
  statement:
    "There are `n` bulbs in a row, all off at first. In round `i` (i = 1..n) you toggle every i-th bulb: off turns on, on turns off. After all n rounds, return how many bulbs are on.",
  example: {
    input: "n = 3",
    output: "1",
    explanation:
      "Round 1 turns all three on, round 2 toggles bulb 2 off, round 3 toggles bulb 3 off - only bulb 1 stays on.",
  },
  tags: ["Math", "Brainteaser"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the rounds",
      tagline: "Do literally what the problem says: for every round, toggle every multiple.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "bulbs = [0] * n",
        "for r in 1..n:",
        "    for b in 1..n:",
        "        if b % r == 0:",
        "            bulbs[b - 1] ^= 1",
        "return sum(bulbs)",
      ],
      code: `def bulb_switch(n):
    bulbs = [0] * n
    for r in range(1, n + 1):
        for b in range(1, n + 1):
            if b % r == 0:
                bulbs[b - 1] ^= 1
    return sum(bulbs)`,
      steps: [
        {
          title: "Three bulbs, all off",
          body:
            "`bulbs` holds one 0/1 per bulb - 0 is off, 1 is on. Round `r` starts at 1 and runs to n.\n\nThe small numbers under the cells are bulb numbers; Python indexes them as `b - 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [0, 0, 0],
              indexLabels: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "0 = off · 1 = on",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "r", value: "1" }] },
          ],
        },
        {
          title: "Round 1: every b % 1 = 0",
          body:
            "For each bulb number b, compute `b % 1` before deciding anything: 1 % 1 = 0, 2 % 1 = 0, 3 % 1 = 0.\n\nEvery remainder is 0, so every bulb is a multiple of round 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [0, 0, 0],
              indexLabels: [1, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "%", right: "1", result: "0" },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0" },
            { kind: "calc", left: "3", op: "%", right: "1", result: "0" },
          ],
        },
        {
          title: "Flip all three → [1, 1, 1]",
          body:
            "Each zero remainder triggers `bulbs[b - 1] ^= 1`: 0 → 1 for all three. XOR with 1 is exactly a toggle.\n\nAfter round 1 every bulb is on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 1, 1],
              indexLabels: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "r", value: "1" }, { name: "bulbs on", value: "3" }] },
          ],
        },
        {
          title: "Round 2: only b = 2 divides",
          body:
            "Set `r = 2` and recompute: 1 % 2 = 1, 2 % 2 = 0, 3 % 2 = 1.\n\nOnly bulb 2 passes the check - bulbs 1 and 3 are untouched this round.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 1, 1],
              indexLabels: [1, 2, 3],
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdict: "match", verdictText: "divides → toggle" },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "Toggle bulb 2 → [1, 0, 1]",
          body:
            "Bulb 2 was on, so it flips off. The other two keep their state.\n\nXOR is its own inverse: the same line turns bulbs on and off.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 0, 1],
              indexLabels: [1, 2, 3],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "r", value: "2" }, { name: "bulbs on", value: "2" }] },
          ],
        },
        {
          title: "Round 3: only b = 3 divides",
          body:
            "`r = 3`: 1 % 3 = 1, 2 % 3 = 2, 3 % 3 = 0. Only the last bulb is toggled.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 0, 1],
              indexLabels: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "calc", left: "1", op: "%", right: "3", result: "1" },
            { kind: "calc", left: "2", op: "%", right: "3", result: "2" },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "divides → toggle" },
          ],
        },
        {
          title: "Toggle bulb 3 → [1, 0, 0]",
          body:
            "Bulb 3 turns off. After three rounds the row is [1, 0, 0] - only the first bulb survived.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 0, 0],
              indexLabels: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "vars", items: [{ name: "r", value: "3" }, { name: "bulbs on", value: "1" }] },
          ],
        },
        {
          title: "Sum the row → 1",
          body:
            "`sum([1, 0, 0]) = 1`: exactly one bulb is on. The simulation is correct, but it runs n rounds over n bulbs - O(n²) divisibility checks.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "sum(bulbs)", left: "1", op: "+", right: "0 + 0", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "one bulb stays on" },
          ],
        },
      ],
    },
    {
      id: "count-divisors",
      name: "Count divisors",
      tagline: "A bulb flips once per divisor of its number - odd count means on.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "on = 0",
        "for bulb in 1..n:",
        "    divisors = 0",
        "    for d in 1..bulb:",
        "        if bulb % d == 0:",
        "            divisors += 1",
        "    if divisors % 2 == 1:",
        "        on += 1",
        "return on",
      ],
      code: `def bulb_switch(n):
    on = 0
    for bulb in range(1, n + 1):
        divisors = 0
        for d in range(1, bulb + 1):
            if bulb % d == 0:
                divisors += 1
        if divisors % 2 == 1:
            on += 1
    return on`,
      steps: [
        {
          title: "A bulb flips once per divisor",
          body:
            "Round d touches bulb b exactly when d divides b. So the final state of bulb b depends only on how many divisors b has: odd → on, even → off.\n\nThe rounds disappear - each bulb can be judged on its own. Its state is unknown until the divisors are counted.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["?", "?", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "? = not decided yet",
            },
            { kind: "vars", items: [{ name: "on", value: "0" }, { name: "bulb", value: "1" }] },
          ],
        },
        {
          title: "Bulb 1: 1 % 1 = 0 → 1 divisor",
          body:
            "`d` runs 1..1 for the first bulb. Compute `1 % 1 = 0` - a divisor - so `divisors` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["?", "?", "?"],
              indexLabels: [1, 2, 3],
              pointers: [{ name: "bulb", index: 0 }],
            },
            { kind: "calc", left: "1", op: "%", right: "1", result: "0", verdict: "match", verdictText: "divides → divisors = 1" },
            { kind: "hash", label: "divisors of 1", entries: [{ key: "1", value: "d", state: "new" }] },
          ],
        },
        {
          title: "1 is odd → bulb 1 on",
          body:
            "Parity check: `1 % 2 = 1`, odd. The `if` fires, `on` becomes 1, and bulb 1 is on.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "?", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "found" },
            },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1", verdictText: "odd → on += 1" },
            { kind: "vars", items: [{ name: "on", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Bulb 2: d = 1 and d = 2 divide",
          body:
            "For bulb 2, `d` runs 1..2. Compute both remainders: 2 % 1 = 0 and 2 % 2 = 0 - two divisors, not one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "?", "?"],
              indexLabels: [1, 2, 3],
              pointers: [{ name: "bulb", index: 1 }],
            },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0" },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "hash", label: "divisors of 2", entries: [{ key: "1", value: "d" }, { key: "2", value: "d", state: "new" }] },
          ],
        },
        {
          title: "2 is even → bulb 2 off",
          body:
            "`2 % 2 = 0`, so the `if` does not fire. `on` stays 1 and bulb 2 ends off - its two toggles cancelled.\n\nThat is the pairing idea in disguise: 2 = 1 × 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "off", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "found", 1: "out" },
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "even → stays off" },
            { kind: "vars", items: [{ name: "on", value: "1" }] },
          ],
        },
        {
          title: "Bulb 3: 3 % 2 = 1, but 1 and 3 divide",
          body:
            "For bulb 3, `d` runs 1..3: 3 % 1 = 0, 3 % 2 = 1, 3 % 3 = 0. The middle check fails, the outer two succeed - `divisors` = 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "off", "?"],
              indexLabels: [1, 2, 3],
              pointers: [{ name: "bulb", index: 2 }],
            },
            { kind: "calc", left: "3", op: "%", right: "1", result: "0" },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1" },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0" },
            { kind: "hash", label: "divisors of 3", entries: [{ key: "1", value: "d" }, { key: "3", value: "d", state: "new" }] },
          ],
        },
        {
          title: "2 is even → bulb 3 off",
          body:
            "`2 % 2 = 0`, even, so bulb 3 stays off. Only bulb 1 remains on.\n\nEvery divisor d below the middle pairs with bulb/d - an even count - so only squares can be odd.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "off", "off"],
              indexLabels: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0", verdictText: "even → stays off" },
            { kind: "vars", items: [{ name: "on", value: "1" }] },
          ],
        },
        {
          title: "Return on = 1",
          body:
            "All three bulbs checked, `on = 1`. Correct - but each bulb costs up to n modulo operations, O(n²) overall.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "only bulb 1 has an odd divisor count" },
          ],
        },
      ],
    },
    {
      id: "square-check",
      name: "Square check per bulb",
      tagline: "Odd divisor count means a perfect square - test each bulb with one root.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "on = 0",
        "for bulb in 1..n:",
        "    root = floor(sqrt(bulb))",
        "    if root * root == bulb:",
        "        on += 1",
        "return on",
      ],
      code: `def bulb_switch(n):
    on = 0
    for bulb in range(1, n + 1):
        root = int(bulb ** 0.5)
        if root * root == bulb:
            on += 1
    return on`,
      steps: [
        {
          title: "Odd divisor count = perfect square",
          body:
            "Divisors pair as (d, bulb/d). For 6: (1,6) and (2,3) - four toggles, even, off. For 4: (1,4) and (2,2) - the middle divisor pairs with itself, three toggles, odd, on.\n\nSo a bulb is on exactly when its number is a perfect square. Testing that is one root away.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "divisors of 6",
              entries: [
                { key: "1", value: "pairs with 6" },
                { key: "2", value: "pairs with 3" },
                { key: "3", value: "pairs with 2" },
                { key: "6", value: "pairs with 1" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6" },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "pairs", value: "2" }, { name: "toggles", value: "4 → even" }] },
          ],
        },
        {
          title: "Bulb 1: √1 = 1 → root 1",
          body:
            "`int(1 ** 0.5)` is 1 - the integer square root, the largest integer whose square does not exceed the bulb number.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["?", "?", "?"],
              indexLabels: [1, 2, 3],
              pointers: [{ name: "bulb", index: 0 }],
            },
            { kind: "calc", left: "1", op: "**", right: "0.5", result: "1.0", verdictText: "int(1.0) = 1 → root" },
          ],
        },
        {
          title: "1 × 1 = 1 == bulb 1 → on",
          body:
            "Compare `root * root` with the bulb number: `1 × 1 = 1`, equal. `on` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "?", "?"],
              indexLabels: [1, 2, 3],
              states: { 0: "found" },
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdict: "match", verdictText: "1 == 1 → on += 1" },
            { kind: "vars", items: [{ name: "on", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Bulbs 2 and 3: both roots are 1",
          body:
            "`2 ** 0.5 ≈ 1.41` and `3 ** 0.5 ≈ 1.73` - both truncate to 1. The root is only a candidate; the square check decides.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "?", "?"],
              indexLabels: [1, 2, 3],
              pointers: [
                { name: "bulb", index: 1 },
                { name: "bulb", index: 2 },
              ],
            },
            { kind: "calc", left: "2", op: "**", right: "0.5", result: "1.41" },
            { kind: "calc", left: "3", op: "**", right: "0.5", result: "1.73" },
            { kind: "vars", items: [{ name: "root", value: "1 for both" }] },
          ],
        },
        {
          title: "1 ≠ 2 and 1 ≠ 3 → both off",
          body:
            "`1 × 1 = 1` matches neither 2 nor 3, so neither bulb is a square. Both stay off, `on` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: ["on", "off", "off"],
              indexLabels: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False", verdictText: "not a square → off" },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False", verdictText: "not a square → off" },
          ],
        },
        {
          title: "Return on = 1",
          body:
            "Only bulb 1 passed the square test. Same answer as the simulation, with O(n) root computations instead of O(n²) toggles.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "only 1 is a perfect square ≤ 3" },
          ],
        },
      ],
    },
    {
      id: "integer-sqrt",
      name: "Integer square root",
      tagline: "The number of squares ≤ n is just floor(√n) - no loop at all.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "# the answer is the number of squares 1, 4, 9, ... <= n",
        "return floor(sqrt(n))",
      ],
      code: `import math
def bulb_switch(n):
    return math.isqrt(n)`,
      steps: [
        {
          title: "Count the squares ≤ n",
          body:
            "Every perfect square is on, so the answer is how many squares are ≤ n. For n = 3 only 1 fits.\n\nNo loop over bulbs is needed - just the largest k with k² ≤ n.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "perfect squares",
              entries: [
                { key: "1", value: "1² → on", state: "found" },
                { key: "4", value: "2²", state: "muted" },
                { key: "9", value: "3²", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "√3 ≈ 1.73 → floor 1",
          body:
            "The largest k with k² ≤ 3 satisfies k ≤ √3 ≈ 1.73, so k = 1. Exactly one square fits.\n\n`math.isqrt(3)` returns that floor exactly.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "√3", op: "≈", right: "1.73", result: "1", verdictText: "floor(1.73) = 1" },
          ],
        },
        {
          title: "Verify: 1² = 1 ≤ 3 < 4 = 2²",
          body:
            "1² = 1 fits but 2² = 4 does not - so 1 is indeed the largest square root, and the count is 1. This matches the simulated [1, 0, 0].",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdictText: "1 ≤ 3" },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-big", verdictText: "4 > 3 → stop" },
            {
              kind: "array",
              label: "bulbs",
              values: [1, 0, 0],
              indexLabels: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
          ],
        },
        {
          title: "Sanity check with n = 10",
          body:
            "For n = 10 the squares are 1, 4 and 9 - three bulbs on - and √10 ≈ 3.16 floors to 3. The formula agrees again.\n\nisqrt stays exact for huge n, where a float sqrt could round to the wrong integer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bulbs 1..10",
              values: [1, 0, 0, 1, 0, 0, 0, 0, 1, 0],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "found", 3: "found", 8: "found" },
              caption: "on exactly at the squares 1, 4, 9",
            },
            { kind: "calc", left: "√10", op: "≈", right: "3.16", result: "3", verdictText: "floor(3.16) = 3" },
          ],
        },
        {
          title: "Return 1",
          body: "`math.isqrt(3) = 1`. O(1) time and space - the optimal solution.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "floor(√3) = 1" }],
        },
      ],
    },
  ],
};
