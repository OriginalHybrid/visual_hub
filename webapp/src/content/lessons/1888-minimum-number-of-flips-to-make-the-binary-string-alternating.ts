import type { Lesson } from "../../lib/types";

export const minFlipsToMakeBinaryStringAlternating: Lesson = {
  question: 1888,
  statement:
    "You are given a binary string `s`. You may rotate it any number of times (move the first character to the end) and flip any characters (`0` ↔ `1`). Return the minimum number of flips needed to make the string alternating - no two adjacent characters equal.",
  example: {
    input: 's = "111000"',
    output: "2",
    explanation: 'Flip indices 1 and 4: "111000" → "101010".',
  },
  tags: ["String", "Sliding Window"],
  approaches: [
    {
      id: "every-rotation",
      name: "Try every rotation",
      tagline: "For each rotation, count flips for both alternating patterns and keep the minimum.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "best = n",
        "for shift in 0..n-1:",
        "    t = s[shift:] + s[:shift]",
        "    cost0 = mismatches of t vs 0101...",
        "    cost1 = n - cost0",
        "    best = min(best, cost0, cost1)",
        "return best",
      ],
      code: `def min_flips(s):
    n = len(s)
    best = n
    for shift in range(n):
        t = s[shift:] + s[:shift]
        cost0 = sum(c != str(i % 2) for i, c in enumerate(t))
        cost1 = n - cost0
        best = min(best, cost0, cost1)
    return best`,
      steps: [
        {
          title: "n = 6",
          body:
            "An alternating binary string is fully determined by its first character: `010101...` or `101010...`. So each rotation only needs two checks.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "best = n",
          body:
            "Flipping every character always produces an alternating string, so `n` is a safe upper bound. `best` starts there.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Try shift = 0",
          body:
            "The loop tries every rotation. `shift = 0` keeps `s` unchanged; each later shift moves the first character to the end.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              window: { from: 0, to: 5 },
            },
            { kind: "vars", items: [{ name: "shift", value: "0" }] },
          ],
        },
        {
          title: "t = 111000",
          body: "`t = s[shift:] + s[:shift]` is the rotated string - for `shift = 0` it equals `s`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
            },
          ],
        },
        {
          title: "Compare with 010101",
          body:
            "Count positions where `t` disagrees with `010101`: indices 0, 2, 3 and 5. That gives `cost0 = 4` flips.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 1: "visited", 2: "compare", 3: "compare", 4: "visited", 5: "compare" },
              caption: "highlighted = disagrees with 010101",
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["0", "1", "0", "1", "0", "1"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "cost0", value: "4" }] },
          ],
        },
        {
          title: "Other pattern: 6 − 4 = 2",
          body:
            "The second pattern `101010` is the complement of the first, so it mismatches exactly where the first matched: `cost1 = n - cost0 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "visited", 4: "compare", 5: "visited" },
              caption: "highlighted = disagrees with 101010",
            },
            {
              kind: "calc",
              label: "cost1 = n − cost0",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
            },
            { kind: "vars", items: [{ name: "cost1", value: "2", state: "new" }] },
          ],
        },
        {
          title: "best = min(6, 4, 2)",
          body:
            "Keep the smallest count seen so far. After the first rotation `best` is 2 - achieved by flipping indices 1 and 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0"],
              states: { 1: "active", 4: "active" },
              pointers: [
                { name: "flip", index: 1, tone: "mint" },
                { name: "flip", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Repeat for every rotation",
          body:
            "The remaining shifts give the cost pairs `(2, 4)`, `(4, 2)`, `(2, 4)`, `(4, 2)` and `(2, 4)` - never below 2.\n\nTrying all rotations is what makes this approach O(n²).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "all rotations",
              rows: [
                ["1", "1", "1", "0", "0", "0"],
                ["1", "1", "0", "0", "0", "1"],
                ["1", "0", "0", "0", "1", "1"],
                ["0", "0", "0", "1", "1", "1"],
                ["0", "0", "1", "1", "1", "0"],
                ["0", "1", "1", "1", "0", "0"],
              ],
              states: { "0,0": "found" },
              caption: "each row is one rotation of 111000",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body: "The minimum over all rotations and both patterns is 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "flip indices 1 and 4 of 111000" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums on doubled string",
      tagline: "Precompute mismatch costs once, then read any rotation's cost with one subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "t = s + s",
        "m[j] = 1 if t[j] != str(j % 2) else 0",
        "prefix = [0]",
        "for x in m: prefix.append(prefix[-1] + x)",
        "best = n",
        "for i in 0..n-1:",
        "    w = prefix[i+n] - prefix[i]",
        "    best = min(best, w, n - w)",
        "return best",
      ],
      code: `def min_flips(s):
    n = len(s)
    t = s + s
    m = [int(t[j] != str(j % 2)) for j in range(2 * n)]
    prefix = [0]
    for x in m:
        prefix.append(prefix[-1] + x)
    best = n
    for i in range(n):
        w = prefix[i + n] - prefix[i]
        best = min(best, w, n - w)
    return best`,
      steps: [
        {
          title: "Double the string",
          body:
            "Every rotation of `s` appears as a length-6 window of `s + s`. Sliding a window over this doubled string visits all rotations without rebuilding them.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: {
                0: "active",
                1: "active",
                2: "active",
                3: "active",
                4: "active",
                5: "active",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
                10: "muted",
                11: "muted",
              },
              window: { from: 0, to: 5 },
            },
          ],
        },
        {
          title: "Mark mismatches vs 010101",
          body:
            "For each position `j`, write 1 when `t[j]` differs from the ideal pattern character at `j`, else 0. This array is the flip cost of every cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "m",
              values: [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
              states: { 0: "compare", 2: "compare", 3: "compare", 5: "compare" },
              caption: "1 = this cell must be flipped",
            },
          ],
        },
        {
          title: "Prefix sums of m",
          body:
            "`prefix[k]` is the sum of the first `k` entries, so any window sum is one subtraction: `sum(m[i:i+n]) = prefix[i+n] - prefix[i]`.\n\nHere `prefix[6] = 4`, `prefix[7] = 5` and `prefix[12] = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prefix[0]", value: "0" },
                { name: "prefix[6]", value: "4" },
                { name: "prefix[7]", value: "5" },
                { name: "prefix[12]", value: "8" },
              ],
            },
          ],
        },
        {
          title: "First window: w = 4",
          body: "For `i = 0` the window is `[0, 6)`: `w = prefix[6] - prefix[0] = 4 - 0 = 4` mismatches.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              window: { from: 0, to: 5 },
            },
            {
              kind: "calc",
              label: "w = prefix[6] − prefix[0]",
              left: "4",
              op: "−",
              right: "0",
              result: "4",
            },
          ],
        },
        {
          title: "best = min(6, 4, 2)",
          body:
            "Whichever pattern starts the window, the other one costs `n - w = 2`, so the best for this rotation is 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 2: "compare", 3: "compare", 5: "compare" },
              window: { from: 0, to: 5 },
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Second window: w = 4",
          body:
            "Slide by one: `w = prefix[7] - prefix[1] = 5 - 1 = 4`. The same count, so `best` stays 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              window: { from: 1, to: 6 },
            },
            {
              kind: "calc",
              label: "w = prefix[7] − prefix[1]",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Every window gives 4",
          body:
            "Windows `i = 2..5` also sum to 4, so no rotation improves on 2. The prefix table turned each rotation check into O(1) work.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              window: { from: 2, to: 7 },
              caption: "window i = 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body: "All rotations were evaluated in O(1) each, so the whole scan is O(n).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep the mismatch count from the previous window and update it in O(1) per slide.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(s)",
        "t = s + s",
        "cost = mismatches of t[0:n] vs 0101...",
        "best = min(cost, n - cost)",
        "for i in 0..n-2:",
        "    cost -= t[i] != str(i % 2)",
        "    cost += t[i+n] != str((i+n) % 2)",
        "    best = min(best, cost, n - cost)",
        "return best",
      ],
      code: `def min_flips(s):
    n = len(s)
    t = s + s
    cost = sum(t[j] != str(j % 2) for j in range(n))
    best = min(cost, n - cost)
    for i in range(n - 1):
        cost -= t[i] != str(i % 2)
        cost += t[i + n] != str((i + n) % 2)
        best = min(best, cost, n - cost)
    return best`,
      steps: [
        {
          title: "Double the string",
          body:
            "Same setup as before: `t = s + s`, and a window of length `n` runs over it - one window per rotation.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              window: { from: 0, to: 5 },
            },
          ],
        },
        {
          title: "First window: cost = 4",
          body:
            "Count mismatches against `010101...` in the first window: indices 0, 2, 3 and 5 disagree, so `cost = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "compare", 2: "compare", 3: "compare", 5: "compare" },
              window: { from: 0, to: 5 },
            },
            { kind: "vars", items: [{ name: "cost", value: "4" }] },
          ],
        },
        {
          title: "best = min(4, 2) = 2",
          body:
            "For this rotation one pattern costs `cost` and the other costs `n - cost`. Taking the min of both, `best = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "n − cost",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Slide: drop t[0]",
          body:
            "Move the window one to the right. First remove the leaving character `t[0] = 1`; it mismatched the expected `0`, so `cost` drops to 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "out", 6: "compare" },
              window: { from: 1, to: 6 },
            },
            { kind: "vars", items: [{ name: "cost", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Slide: add t[6]",
          body:
            "Now add the entering character `t[6] = 1`, compared with the expected `0` at its position: another mismatch, so `cost` returns to 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "out", 6: "active" },
              window: { from: 1, to: 6 },
            },
            { kind: "vars", items: [{ name: "cost", value: "4", state: "active" }] },
          ],
        },
        {
          title: "best stays 2",
          body:
            "`best = min(2, 4, 2) = 2` - no improvement, but the update was one subtraction and one addition, O(1) per slide.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cost", value: "4" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Next slides: same story",
          body:
            "Because `n = 6` is even, the leaving and entering positions have the same parity, so each slide removes and adds the same mismatch value. `cost` lands back on 4 every time and `best` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t = s + s",
              chars: true,
              values: ["1", "1", "1", "0", "0", "0", "1", "1", "1", "0", "0", "0"],
              window: { from: 5, to: 10 },
              caption: "the last window checked",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "After the first window every slide costs O(1), so the whole scan is O(n) time with O(1) extra space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
