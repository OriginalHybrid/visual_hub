import type { Lesson } from "../../lib/types";

export const guessNumberHigherOrLower: Lesson = {
  question: 374,
  statement:
    "We are playing the Guess Game. I pick a number between `1` and `n`, and you try to guess it. After every guess, `guess(num)` answers `-1` if my number is lower, `1` if it is higher, and `0` if you guessed it. Return the number I picked.",
  example: {
    input: "n = 10, pick = 6",
    output: "6",
    explanation: "guess(5) returns 1 (higher), guess(8) returns -1 (lower), guess(6) returns 0.",
  },
  tags: ["Binary Search", "Interactive"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ask about 1, 2, 3, ... until the API answers 0.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for num in range(1, n + 1):",
        "    g = guess(num)",
        "    if g == 0:",
        "        return num",
        "return -1    # unreachable",
      ],
      code: `def guess_number(n):
    for num in range(1, n + 1):
        g = guess(num)
        if g == 0:
            return num
    return -1`,
      steps: [
        {
          title: "Start with 1",
          body:
            "The only tool we have is `guess(num)`, so the most literal plan is to call it on 1, 2, 3, ... until it answers 0.\n\nWe trace the example `n = 10` with the hidden `pick = 6` - the API knows it, we show it to follow along.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              pointers: [{ name: "num", index: 0 }],
              caption: "index i holds the number i + 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "pick (hidden)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "guess(1) = 1 → too low",
          body:
            "Compute the first call: `guess(1)`. Since 6 is greater than 1, the API returns `1`. It is not 0, so 1 is not the answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "compare" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "vars", items: [{ name: "guess(1)", value: "1 · too low" }] },
          ],
        },
        {
          title: "guess(2) = 1 → too low again",
          body:
            "The same answer for 2. Each call rules out exactly one number, so the loop just crawls forward.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "vars", items: [{ name: "guess(2)", value: "1 · too low" }] },
          ],
        },
        {
          title: "The same answer through 5",
          body:
            "`guess(3)`, `guess(4)` and `guess(5)` all return 1 as well. Five calls are gone and we only know that the pick is above 5.\n\nNotice how the 'out' region grows one cell at a time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "compare" },
              pointers: [{ name: "num", index: 5 }],
            },
            { kind: "vars", items: [{ name: "calls so far", value: "5" }] },
          ],
        },
        {
          title: "guess(6) = 0 → found",
          body:
            "Now `guess(6)` returns `0`: the hidden number is 6. The `if` fires and we return it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "found" },
              pointers: [{ name: "num", index: 5 }],
            },
            { kind: "vars", items: [{ name: "guess(6)", value: "0 · match", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Six calls for n = 10 - and in the worst case (pick = n) it would be n calls. Correct, but linear.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) calls · O(1) space" }],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "Halve the range with every answer: -1 means go left, 1 means go right.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 1, n",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    g = guess(mid)",
        "    if g == 0: return mid",
        "    if g < 0: hi = mid - 1",
        "    else: lo = mid + 1",
        "return -1    # unreachable",
      ],
      code: `def guess_number(n):
    lo, hi = 1, n
    while lo <= hi:
        mid = (lo + hi) // 2
        g = guess(mid)
        if g == 0:
            return mid
        if g < 0:
            hi = mid - 1
        else:
            lo = mid + 1
    return -1`,
      steps: [
        {
          title: "Search [1, 10]",
          body:
            "`guess(mid)` gives an ordering answer: -1 means the pick is smaller, 1 means bigger, 0 means found. That is exactly the shape of a lookup in a sorted range, so binary search applies.\n\nKeep a range `[lo, hi]` that still contains the pick. Initially `[1, 10]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 9, tone: "mint" },
              ],
              caption: "index i holds the number i + 1",
            },
            { kind: "vars", items: [{ name: "n", value: "10" }, { name: "pick (hidden)", value: "6" }] },
          ],
        },
        {
          title: "mid = (1 + 10) // 2 = 5",
          body: "Probe the middle: `(1 + 10) // 2 = 5`. Only compute it - the guess comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 4: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 9, tone: "mint" },
                { name: "mid", index: 4 },
              ],
            },
            { kind: "calc", label: "mid", left: "(1 + 10)", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "guess(5) = 1 → the pick is higher",
          body:
            "Call the API: `guess(5)`. The pick 6 is greater than 5, so it returns `1` - 'higher'.\n\nRecord the answer before acting on it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 4: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 9, tone: "mint" },
                { name: "mid", index: 4 },
              ],
            },
            { kind: "vars", items: [{ name: "guess(5)", value: "1 · higher" }] },
          ],
        },
        {
          title: "1 > 0 → lo = mid + 1 = 6",
          body:
            "A positive answer means 5 and everything below it is too small. Move `lo` to 6 - five candidates discarded with one call.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 9, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "6", state: "active" }, { name: "hi", value: "10" }] },
          ],
        },
        {
          title: "mid = (6 + 10) // 2 = 8",
          body: "New range [6, 10] → `(6 + 10) // 2 = 8`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 7: "compare" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 9, tone: "mint" },
                { name: "mid", index: 7 },
              ],
            },
            { kind: "calc", label: "mid", left: "(6 + 10)", op: "//", right: "2", result: "8" },
          ],
        },
        {
          title: "guess(8) = -1 → the pick is lower",
          body: "`guess(8)`: the pick 6 is below 8, so the API returns `-1` - 'lower'.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 7: "compare" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 9, tone: "mint" },
                { name: "mid", index: 7 },
              ],
            },
            { kind: "vars", items: [{ name: "guess(8)", value: "-1 · lower" }] },
          ],
        },
        {
          title: "-1 < 0 → hi = mid - 1 = 7",
          body:
            "Now 8 and everything above it is too big: `hi = 7`. The range shrinks to [6, 7] - two candidates left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 7: "out", 8: "out", 9: "out" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "6" }, { name: "hi", value: "7", state: "active" }] },
          ],
        },
        {
          title: "mid = (6 + 7) // 2 = 6",
          body: "Range [6, 7] → `(6 + 7) // 2 = 6`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "compare", 7: "out", 8: "out", 9: "out" },
              pointers: [
                { name: "lo", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
                { name: "mid", index: 5 },
              ],
            },
            { kind: "calc", label: "mid", left: "(6 + 7)", op: "//", right: "2", result: "6" },
          ],
        },
        {
          title: "guess(6) = 0 → match",
          body: "The API returns `0` - the number is found. `mid = 6` is the pick, so the `if` returns immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "found", 7: "out", 8: "out", 9: "out" },
              pointers: [{ name: "mid", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "guess(6)", value: "0 · match", state: "found" }] },
          ],
        },
        {
          title: "Return mid = 6",
          body:
            "Three calls instead of six - and for n = 10⁹ it would be about 30. Each probe halves the range: O(log n).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(log n) calls · O(1) space" }],
        },
      ],
    },
  ],
};
