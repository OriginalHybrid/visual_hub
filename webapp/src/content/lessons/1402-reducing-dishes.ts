import type { Lesson } from "../../lib/types";

export const reducingDishes: Lesson = {
  question: 1402,
  statement:
    "A chef has `n` dishes, each with a satisfaction value. They may cook any subset in any order; a dish cooked at position `k` (1-based) contributes `k × satisfaction`. Return the maximum total like-time coefficient, or 0 if cooking nothing is better.",
  example: {
    input: "satisfaction = [-1, -8, 0, 5, -9]",
    output: "14",
    explanation: "Cook [-1, 0, 5]: 1×(-1) + 2×0 + 3×5 = -1 + 0 + 15 = 14.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy", "Sorting"],
  approaches: [
    {
      id: "subsets",
      name: "Try every subset",
      tagline: "Enumerate all 2^n subsets, cook each one in its best order, keep the best total.",
      time: "O(2ⁿ · n log n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for mask in 1 .. 2^n − 1:",
        "    dishes = sorted values picked by mask",
        "    best = max(best, weighted sum of dishes)",
        "return best",
      ],
      code: `def max_satisfaction(satisfaction):
    n, best = len(satisfaction), 0
    for mask in range(1, 1 << n):
        dishes = sorted(satisfaction[i] for i in range(n) if mask >> i & 1)
        best = max(best, sum((i + 1) * s for i, s in enumerate(dishes)))
    return best`,
      steps: [
        {
          title: "Every subset is a bitmask",
          body:
            "With `n = 5` dishes there are `2^5 = 32` subsets (31 non-empty), and bit `i` of a mask says whether dish `i` is cooked.\n\nFor a fixed subset the best order is ascending satisfaction - the largest value should get the largest multiplier. So each mask is sorted, scored, and compared with `best`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "satisfaction", values: [-1, -8, 0, 5, -9], caption: "index 0..4" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "masks", value: "31 non-empty" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Mask 01000 picks dish 5",
          body:
            "Only bit 3 is set, so the subset is `[5]`. Bitmasks are read right to left: the 1 sits in the 4th position, which is index 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [-1, -8, 0, 5, -9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted" },
              pointers: [{ name: "picked", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "01000" },
                { name: "dishes", value: "[5]" },
              ],
            },
          ],
        },
        {
          title: "1 × 5 = 5 → best 5",
          body:
            "One dish at position 1: `1 × 5 = 5`. That beats `best = 0`, so `best` becomes 5.\n\nNotice 0 is always available: skipping every dish scores 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "weighted sum", left: "1", op: "×", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Mask 01001 picks {-1, 5}",
          body:
            "Bits 0 and 3 are set, so dishes `-1` and `5` are cooked together. Sorted ascending they become `[-1, 5]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [-1, -8, 0, 5, -9],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "found", 4: "muted" },
            },
            {
              kind: "array",
              label: "dishes (sorted)",
              values: [-1, 5],
              indexLabels: ["×1", "×2"],
              states: { 0: "active", 1: "found" },
            },
          ],
        },
        {
          title: "-1 + 10 = 9 → best 9",
          body:
            "Score by position: `1 × (-1) = -1` and `2 × 5 = 10`.\n\nTotal `-1 + 10 = 9`, which beats the old best of 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "position 2", left: "2", op: "×", right: "5", result: "10" },
            { kind: "calc", label: "total", left: "-1", op: "+", right: "10", result: "9" },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Mask 01101 picks {-1, 0, 5}",
          body:
            "Three dishes now: `-1`, `0` and `5`. Sorted: `[-1, 0, 5]` - and the biggest value lands on the biggest multiplier.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [-1, -8, 0, 5, -9],
              states: { 0: "active", 1: "muted", 2: "active", 3: "found", 4: "muted" },
            },
            {
              kind: "array",
              label: "dishes (sorted)",
              values: [-1, 0, 5],
              indexLabels: ["×1", "×2", "×3"],
              states: { 0: "active", 1: "active", 2: "found" },
            },
          ],
        },
        {
          title: "Best so far: 14",
          body:
            "Each position multiplies its dish: `1 × (-1) = -1`, `2 × 0 = 0`, `3 × 5 = 15`.\n\nTotal `-1 + 0 + 15 = 14` - a new best. This is exactly the example answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "position 3", left: "3", op: "×", right: "5", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "1 × (-1)", value: "-1" },
                { name: "2 × 0", value: "0" },
                { name: "3 × 5", value: "15" },
                { name: "total", value: "14", state: "found" },
                { name: "best", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 14",
          body:
            "The remaining masks all score less (for instance `[-8, -1, 0, 5]` gives `-8 - 2 + 0 + 20 = 10`), so the maximum is 14.\n\nCorrect but exponential: 2^n subsets, each rescored from scratch.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dishes (sorted)",
              values: [-1, 0, 5],
              indexLabels: ["×1", "×2", "×3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "14", sub: "checked all 31 non-empty subsets" },
          ],
        },
      ],
    },
    {
      id: "dp",
      name: "Dynamic programming",
      tagline: "Sort ascending, then dp[j] = best total using exactly j dishes from the prefix.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dishes = sorted(satisfaction)",
        "dp = [0] + [−inf] * n        # dp[j]: best total using exactly j dishes",
        "for i in 1..n:",
        "    for j in i..1 (downward):",
        "        dp[j] = max(dp[j], dp[j-1] + j * dishes[i-1])",
        "return max(0, max(dp))",
      ],
      code: `def max_satisfaction(satisfaction):
    dishes = sorted(satisfaction)
    n = len(dishes)
    dp = [0] + [float("-inf")] * n
    for i in range(1, n + 1):
        for j in range(i, 0, -1):
            dp[j] = max(dp[j], dp[j - 1] + j * dishes[i - 1])
    return max(0, max(dp))`,
      steps: [
        {
          title: "Cook small dishes first",
          body:
            "Sort ascending: `[-9, -8, -1, 0, 5]`. For any chosen set, the best order is smallest first - the largest satisfaction then gets the largest multiplier.\n\nSo we only ever decide \"take the next dish\" or \"skip it\", left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "dishes", values: [-9, -8, -1, 0, 5], caption: "ascending" },
          ],
        },
        {
          title: "dp[j] = best total with j dishes",
          body:
            "`dp[0] = 0` (no dishes, score 0) and every other entry starts at `-inf` because you cannot use 1 dish before seeing any.\n\nThe loop fills them in: after processing `i` dishes, `dp[j]` is the best score using exactly `j` of them.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, "−∞", "−∞", "−∞", "−∞", "−∞"],
              caption: "dp[j] = best total using exactly j dishes",
            },
          ],
        },
        {
          title: "i = 1 · dish -9",
          body:
            "Only `j = 1` can update: `dp[1] = max(-inf, dp[0] + 1 × (-9)) = -9`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dishes",
              values: [-9, -8, -1, 0, 5],
              states: { 0: "active" },
              pointers: [{ name: "i-1", index: 0 }],
            },
            { kind: "calc", label: "j × dishes[i-1]", left: "1", op: "×", right: "-9", result: "-9" },
            {
              kind: "array",
              label: "dp",
              values: [0, -9, "−∞", "−∞", "−∞", "−∞"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "i = 2 · dish -8",
          body:
            "Going downward: `j = 2` first: `max(-inf, dp[1] + 2 × (-8)) = -9 - 16 = -25`. Then `j = 1`: `max(-9, 0 + (-8)) = -8`.\n\nDownward order matters - `dp[1]` used by `j = 2` is still the old value.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dishes",
              values: [-9, -8, -1, 0, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i-1", index: 1 }],
            },
            { kind: "calc", label: "2 × (-8)", left: "2", op: "×", right: "-8", result: "-16" },
            { kind: "calc", label: "-9 + (-16)", left: "-9", op: "+", right: "-16", result: "-25" },
            {
              kind: "array",
              label: "dp",
              values: [0, -8, -25, "−∞", "−∞", "−∞"],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "i = 3 · dish -1",
          body:
            "`j = 2` decides whether dish -1 joins two earlier dishes: `max(-25, -8 + 2 × (-1)) = max(-25, -10) = -10`.\n\n`j = 1` also improves to `-1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dishes",
              values: [-9, -8, -1, 0, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i-1", index: 2 }],
            },
            { kind: "calc", label: "2 × (-1)", left: "2", op: "×", right: "-1", result: "-2" },
            { kind: "calc", label: "-8 + (-2)", left: "-8", op: "+", right: "-2", result: "-10" },
            {
              kind: "array",
              label: "dp",
              values: [0, -1, -10, -28, "−∞", "−∞"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "i = 4 · dish 0",
          body:
            "A zero satisfaction dish never changes a total: every candidate adds `j × 0 = 0`. So each `dp[j]` just keeps the better of itself and `dp[j-1]`.\n\n`dp[1]` becomes `max(-1, 0) = 0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dishes",
              values: [-9, -8, -1, 0, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i-1", index: 3 }],
            },
            { kind: "calc", label: "1 × 0", left: "1", op: "×", right: "0", result: "0" },
            {
              kind: "array",
              label: "dp",
              values: [0, 0, -1, -10, -28, "−∞"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "i = 5 · dish 5",
          body:
            "The star dish can extend the best 2-dish total: `j = 3` gives `max(-10, dp[2] + 3 × 5) = max(-10, -1 + 15) = 14`.\n\nThat is the same 14 the example found - now computed without enumerating subsets.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dishes",
              values: [-9, -8, -1, 0, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i-1", index: 4 }],
            },
            { kind: "calc", label: "3 × 5", left: "3", op: "×", right: "5", result: "15" },
            { kind: "calc", label: "-1 + 15", left: "-1", op: "+", right: "15", result: "14" },
            {
              kind: "array",
              label: "dp",
              values: [0, 5, 10, 14, 10, -3],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return max(0, 14) = 14",
          body:
            "The best entry anywhere in `dp` is 14. `max(0, ...)` covers the option of cooking nothing.\n\n`n` dishes × `n` values of `j`: O(n²) time, O(n) space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "14", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-prefix-sums",
      name: "Greedy prefix sums",
      tagline: "Sort descending; each added dish contributes its prefix sum, so take while that sum is positive.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "satisfaction.sort(reverse=True)",
        "result, curr = 0, 0",
        "for x in satisfaction:",
        "    curr += x",
        "    if curr <= 0:",
        "        break",
        "    result += curr",
        "return result",
      ],
      code: `def max_satisfaction(satisfaction):
    satisfaction.sort(reverse=True)
    result, curr = 0, 0
    for x in satisfaction:
        curr += x
        if curr <= 0:
            break
        result += curr
    return result`,
      steps: [
        {
          title: "Sort descending",
          body:
            "If `k` dishes are cooked, the total for the descending order `d[0] ≥ d[1] ≥ ...` is `d[0]·k + d[1]·(k-1) + ...`, which equals the sum of the first `k` prefix sums of `d`.\n\nSo each extra dish adds its prefix sum to the score: keep extending while that prefix sum is positive. Sorted: `[5, 0, -1, -8, -9]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "satisfaction", values: [5, 0, -1, -8, -9], caption: "descending" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 5: curr = 5",
          body: "The first prefix sum: `curr = 0 + 5 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [5, 0, -1, -8, -9],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "curr += x", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "5 > 0 → result = 5",
          body: "The prefix sum is positive, so it is added to the score: `result = 0 + 5 = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "curr", value: "5" },
                { name: "result", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 0: curr = 5",
          body: "Adding 0 leaves the prefix sum unchanged: `curr = 5 + 0 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [5, 0, -1, -8, -9],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "curr += x", left: "5", op: "+", right: "0", result: "5" },
          ],
        },
        {
          title: "5 > 0 → result = 10",
          body: "Still positive, so the same prefix sum is added again: `result = 5 + 5 = 10`.\n\nThat is the k = 2 total: 5·2 + 0·1 = 10.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "curr", value: "5" },
                { name: "result", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = -1: curr = 4",
          body: "`curr = 5 + (-1) = 4` - the prefix sum shrinks but stays positive.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [5, 0, -1, -8, -9],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "curr += x", left: "5", op: "+", right: "-1", result: "4" },
          ],
        },
        {
          title: "4 > 0 → result = 14",
          body: "`result = 10 + 4 = 14`. This is the k = 3 total: 5·3 + 0·2 + (-1)·1 = 14.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "curr", value: "4" },
                { name: "result", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = -8: curr = -4",
          body: "`curr = 4 + (-8) = -4` - the prefix sum just went negative.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "satisfaction",
              values: [5, 0, -1, -8, -9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "curr += x", left: "4", op: "+", right: "-8", result: "-4" },
          ],
        },
        {
          title: "-4 ≤ 0 → break",
          body:
            "A non-positive prefix sum can never recover: the array is descending, so every later prefix sum is even smaller (`-13` next).\n\nAdding more dishes would only lower the score - stop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "curr at the test",
              left: "4",
              op: "+",
              right: "-8",
              result: "-4",
              verdict: "too-small",
              verdictText: "≤ 0 → break out of the loop",
            },
            {
              kind: "array",
              label: "satisfaction",
              values: [5, 0, -1, -8, -9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out" },
            },
          ],
        },
        {
          title: "Return 14",
          body:
            "One sort plus one pass - O(n log n) time, O(1) extra space. The score 14 matches both other approaches.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "14", sub: "O(n log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
