import type { Lesson } from "../../lib/types";

export const minimumOperationsToMakeArrayEqual: Lesson = {
  question: 1551,
  statement:
    "You have an array `arr` of length `n` where `arr[i] = 2*i + 1` for every valid `i` - the first `n` odd numbers. In one operation you choose two different indices `x ≠ y`, subtract 1 from `arr[x]` and add 1 to `arr[y]`. Return the minimum number of operations needed to make all elements equal.",
  example: {
    input: "n = 3",
    output: "2",
    explanation:
      "arr = [1, 3, 5] → [2, 3, 4] → [3, 3, 3]: two operations, each moving 1 from the 5 to the 1.",
  },
  tags: ["Math", "Array"],
  approaches: [
    {
      id: "build-and-balance",
      name: "Build, average, add deficits",
      tagline: "Every operation moves 1 from an element above the average to one below - so just count the deficits.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "arr = [2*i + 1 for i in range(n)]",
        "target = sum(arr) // n",
        "ops = 0",
        "for x in arr:",
        "    if x < target:",
        "        ops += target - x",
        "return ops",
      ],
      code: `def min_operations(n):
    arr = [2 * i + 1 for i in range(n)]
    target = sum(arr) // n
    ops = 0
    for x in arr:
        if x < target:
            ops += target - x
    return ops`,
      steps: [
        {
          title: "Build the array",
          body:
            "Index `i` holds the `i`-th odd number: `arr[i] = 2*i + 1`. For `n = 3` that is `[1, 3, 5]`.\n\nThe array is fully determined by the input - there is nothing to choose.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [1, 3, 5] },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "The equal value must be the average",
          body:
            "An operation only moves value between cells - the sum never changes. Sum = 1 + 3 + 5 = 9, so the final common value can only be `9 // 3 = 3`.\n\nThat is the target every cell must reach.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "target = sum // n", left: "9", op: "//", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "9" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 1 · compute the deficit",
          body:
            "`x = 1` sits below the target, so it needs `target - x = 3 - 1 = 2` units poured into it.\n\nThat subtraction is the whole work of the `if` line - decide only after seeing it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "1 < 3 → needs 2",
            },
          ],
        },
        {
          title: "Add it to ops",
          body:
            "The condition was true, so `ops += 2` → `ops = 2`.\n\nThat is exactly the surplus the 5 must donate: every operation pairs one unit of surplus with one unit of deficit.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "2", state: "new" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 3 · no deficit",
          body:
            "Next element is the middle one. `3 - 3 = 0`, and `3 < 3` is false - the `if` body is skipped entirely.\n\nBeing already equal is the goal, not a problem.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0" },
          ],
        },
        {
          title: "x = 5 · surplus, not deficit",
          body:
            "`5 - 3 = 2`, but `5 < 3` is false, so the code adds nothing.\n\nThe 2 extra units are what the 1 receives - counting deficits alone already counts the operations.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "3",
              result: "2",
              verdict: "too-big",
              verdictText: "5 > 3 → surplus 2",
            },
            { kind: "vars", items: [{ name: "ops", value: "2" }] },
          ],
        },
        {
          title: "Return ops = 2",
          body:
            "Total deficit = total surplus = 2, so 2 operations are both necessary and enough.\n\nSanity check `n = 6`: arr = [1, 3, 5, 7, 9, 11], average 6, deficits 5 + 3 + 1 = 9.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the 5 donates 2 to the 1" },
          ],
        },
      ],
    },
    {
      id: "pair-ends",
      name: "Pair the ends",
      tagline: "arr[i] and arr[n-1-i] always add to 2n - settle each mirror pair with one subtraction.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, n - 1",
        "ops = 0",
        "while left < right:",
        "    ops += n - (2*left + 1)",
        "    left, right = left + 1, right - 1",
        "return ops",
      ],
      code: `def min_operations(n):
    left, right = 0, n - 1
    ops = 0
    while left < right:
        ops += n - (2 * left + 1)
        left, right = left + 1, right - 1
    return ops`,
      steps: [
        {
          title: "Mirror the ends",
          body:
            "Pair index 0 with index `n-1`, index 1 with `n-2`, and so on. For `n = 3` there is one pair - the 1 and the 5 - with the 3 alone in the middle.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 1: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "pair", tone: "accent" }],
            },
          ],
        },
        {
          title: "Pair sum: 1 + 5 = 6",
          body:
            "Add the mirrored cells: `(2i+1) + (2(n-1-i)+1) = 2n`, so here `1 + 5 = 6`.\n\nEvery mirror pair sums to the same `2n`, whatever its indices.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "1 + 5", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "Pair average: 6 // 2 = 3",
          body:
            "The pair averages to 3 - exactly the target. So the small end is below by precisely the amount the big end is above.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "//",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "= target",
            },
          ],
        },
        {
          title: "The small end needs 3 − 1 = 2",
          body:
            "Count only the deficit of the small end: `n - (2*left + 1) = 3 - 1 = 2` → `ops = 2`.\n\nThe 5 has exactly 2 extra units, so this pair is fully settled by 2 operations.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "needs 2", tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Move inward: left = 1, right = 1",
          body:
            "Step both pointers toward the middle. Now `left == right`: the remaining cell is the middle 3, already equal to the target - nothing to do.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Loop ends → return ops = 2",
          body:
            "`left < right` is `1 < 1` → false, so the loop stops and returns 2.\n\nFor `n = 6` the pairs need 5 + 3 + 1 = 9 - the same answer as the closed form gives.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "one pair · 3 − 1 operations" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed form",
      tagline: "Sum the deficits of the first half as an arithmetic series - the answer collapses to one multiplication.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: ["pairs = n // 2", "return pairs * ((n + 1) // 2)"],
      code: `def min_operations(n):
    pairs = n // 2
    return pairs * ((n + 1) // 2)`,
      steps: [
        {
          title: "Count the pairs: 3 // 2 = 1",
          body:
            "Only the lower half needs operations - each of its cells is matched with one cell above the average. There are `pairs = n // 2` of them.\n\nThe middle cell of an odd-length array already equals the average, so it is skipped.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active", 1: "muted", 2: "active" },
              connectors: [{ from: 0, to: 2, tone: "muted" }],
            },
            { kind: "calc", left: "3", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "pairs", value: "1" }] },
          ],
        },
        {
          title: "Pair i needs n − (2i + 1)",
          body:
            "For pair `i` the small end is `2i + 1`, so its deficit is `n - (2i + 1)`. Pair 0: `3 - 1 = 2`.\n\nThe answer is the sum of these deficits over `i = 0 .. pairs-1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 3, 5],
              states: { 0: "active", 2: "active" },
              pointers: [{ name: "i = 0", index: 0 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Sum of the small ends = k²",
          body:
            "The small ends are the first `pairs` odd numbers, and `1 + 3 + ... + (2k-1) = k²`. Here `1 × 1 = 1`.\n\nSo total = `pairs·n - pairs²`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "pairs²", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "1" },
                { name: "sum of small ends", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Subtract: 1 × 3 − 1 = 2",
          body:
            "`pairs·n = 1 × 3 = 3`, minus `pairs² = 1`, leaves 2.\n\nThat is the total number of operations for `n = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Factor: pairs × (n − pairs)",
          body:
            "`pairs·n - pairs² = pairs·(n - pairs)`. With `n - pairs = 3 - 1 = 2` we get `1 × 2 = 2`.\n\nAnd `n - pairs = (n + 1) // 2`, which is exactly the formula in the code.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "the answer",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Constant time, constant space. For `n = 6`: `(6 // 2) × ((6 + 1) // 2) = 3 × 3 = 9`, matching the deficit sum 5 + 3 + 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "(3 // 2) × ((3 + 1) // 2) = 1 × 2",
            },
          ],
        },
      ],
    },
  ],
};
