import type { Lesson } from "../../lib/types";

export const minimumMovesToEqualArrayElements: Lesson = {
  question: 453,
  statement:
    "Given an integer array `nums` of size n, one move increments exactly n−1 elements by 1. Return the minimum number of moves needed to make every element equal.",
  example: {
    input: "nums = [1,2,3]",
    output: "3",
    explanation: "[1,2,3] → [2,3,3] → [3,3,4] → [4,4,4]: each move raises the two smallest elements.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the moves",
      tagline: "Do exactly what the statement says: raise n−1 elements until everything is equal.",
      time: "O(moves · n)",
      space: "O(1)",
      pseudocode: [
        "moves = 0",
        "while max(nums) != min(nums):",
        "    top = max(nums)",
        "    skip one occurrence of top",
        "    add 1 to every other element",
        "    moves += 1",
        "return moves",
      ],
      code: `def min_moves(nums):
    moves = 0
    while max(nums) != min(nums):
        top = max(nums)
        skipped = False
        for i in range(len(nums)):
            if nums[i] == top and not skipped:
                skipped = True
            else:
                nums[i] += 1
        moves += 1
    return moves`,
      steps: [
        {
          title: "Raise n−1 elements per move",
          body:
            "One move adds 1 to exactly n−1 = 2 of the 3 elements. The most literal solution is to just keep doing that until the array is flat.\n\nStart with `moves = 0` and the untouched array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "moves", value: "0" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "max = 3, min = 1 → gap 2",
          body:
            "Before moving again, compare the extremes: the largest value is 3, the smallest is 1, and `3 - 1 = 2`.\n\nThe gap is not zero, so the array is not flat yet and the loop body runs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "min", index: 0, tone: "muted" },
                { name: "max", index: 2 },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "gap ≠ 0 → another move" },
          ],
        },
        {
          title: "top = 3 · skip one max",
          body:
            "A move touches n−1 elements, so exactly one element is left alone. Leaving a maximum alone is always best - the other elements move up towards it.\n\nHere `top = 3`, so the 3 at index 2 is skipped and the 1 and 2 will be bumped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted" },
              pointers: [{ name: "skip", index: 2, tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "top", value: "3" }] },
          ],
        },
        {
          title: "Round 1 → [2, 3, 3]",
          body:
            "The two non-skipped cells are incremented: `1 → 2` and `2 → 3`. The skipped 3 stays put and the round closes with `moves = 1`.\n\nNext the loop re-checks max against min.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [2, 3, 3], states: { 0: "found", 1: "found", 2: "muted" } },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "Gap after round 1: 3 − 2 = 1",
          body:
            "The array is now `[2, 3, 3]`: max 3, min 2. Their difference is 1, so it is still not flat and a second round runs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "min", index: 0, tone: "muted" },
                { name: "max", index: 1 },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdictText: "gap ≠ 0 → round 2" },
          ],
        },
        {
          title: "Round 2 → [3, 3, 4]",
          body:
            "Skip the 3 at index 1; index 0 goes `2 → 3` and index 2 goes `3 → 4`. `moves = 2`.\n\nNote the array is not sorted any more - that is fine, the loop only looks at max and min.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [3, 3, 4], states: { 0: "found", 1: "muted", 2: "found" } },
            { kind: "vars", items: [{ name: "moves", value: "2" }] },
          ],
        },
        {
          title: "Gap after round 2: 4 − 3 = 1",
          body:
            "One more comparison on `[3, 3, 4]`: max 4, min 3, gap 1. The loop runs a third time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 3, 4],
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "min", index: 0, tone: "muted" },
                { name: "max", index: 2 },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdictText: "gap ≠ 0 → round 3" },
          ],
        },
        {
          title: "Round 3 → [4, 4, 4], moves = 3",
          body:
            "The last round skips one 4 and bumps the two 3s: `[4, 4, 4]`. Now `max == min`, the while condition fails and the loop ends.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [4, 4, 4], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "moves", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return moves = 3",
          body:
            "Three moves made all elements equal, so the function returns 3.\n\nThis simulation is correct but does one full round per move - on `[1, 10⁹]` it would loop a billion times. The next approaches remove that repetition.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [4, 4, 4], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "3 rounds of raising 2 elements" },
          ],
        },
      ],
    },
    {
      id: "sort-decrement",
      name: "Sort + flip the move",
      tagline: "Raising n−1 elements is the same as lowering the one left out - so sort and pay each element's distance to the minimum.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "# +1 to n-1 elements ≡ -1 to the one left out",
        "nums.sort()",
        "moves = 0",
        "for x in nums:",
        "    moves += x - nums[0]",
        "return moves",
      ],
      code: `def min_moves(nums):
    # raising n-1 elements = lowering the one left out
    nums.sort()
    moves = 0
    for x in nums:
        moves += x - nums[0]
    return moves`,
      steps: [
        {
          title: "Flip the move: +1 to 2 ≡ −1 to 1",
          body:
            "A move adds 1 to n−1 elements. Subtract 1 from every element afterwards and the net effect is: the untouched element went down by 1, all others stayed the same.\n\nSince a global shift does not change whether elements are equal, we may lower elements to the minimum instead of raising them to the maximum.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "muted" },
              caption: "one move: raise these two ≡ lower the third",
            },
          ],
        },
        {
          title: "Sort → smallest is 1",
          body:
            "Sort ascending so the minimum sits at index 0. Every element must be lowered to that value, so `nums[0] = 1` is the target for all of them.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "nums[0]", value: "1" }] },
          ],
        },
        {
          title: "x = 1: 1 − 1 = 0",
          body:
            "Take the first element and compute its distance to the minimum **before** adding it: `1 - 1 = 0`.\n\nNothing to pay for the smallest element - it already sits at the target.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [
                { name: "x", index: 0 },
                { name: "min", index: 0, tone: "muted" },
              ],
            },
            { kind: "calc", label: "distance", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "x = 2: 2 − 1 = 1 → moves 1",
          body:
            "The next element is 1 above the minimum, so one decrement is needed. Add that distance to the running total: `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 1: "active", 0: "visited" },
              pointers: [
                { name: "x", index: 1 },
                { name: "min", index: 0, tone: "muted" },
              ],
            },
            { kind: "calc", label: "distance", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "accumulate", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "x = 3: 3 − 1 = 2 → moves 3",
          body:
            "The last element is 2 above the minimum. First compute `3 - 1 = 2`, then add it: `1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 2: "active", 0: "visited", 1: "visited" },
              pointers: [
                { name: "x", index: 2 },
                { name: "min", index: 0, tone: "muted" },
              ],
            },
            { kind: "calc", label: "distance", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "accumulate", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "moves", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All distances are summed: 3 decrements in total.\n\nSorting costs O(n log n); the accumulation itself is a single pass.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "0 + 1 + 2" },
          ],
        },
      ],
    },
    {
      id: "formula",
      name: "One-pass formula",
      tagline: "sum(nums) − n · min(nums): the whole answer in a single scan.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: ["low = min(nums)", "total = sum(nums)", "return total - len(nums) * low"],
      code: `def min_moves(nums):
    low = min(nums)
    total = sum(nums)
    return total - len(nums) * low`,
      steps: [
        {
          title: "low = min = 1",
          body:
            "The sorted approach summed `x - min` over every element. Expand that: `sum(x - min) = sum(x) - n · min`.\n\nSo only two numbers are needed - here `low = 1`, found in one scan.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              pointers: [{ name: "min", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "low", value: "1" }] },
          ],
        },
        {
          title: "total = 1 + 2 + 3 = 6",
          body: "Add every element in the same scan: `1 + 2 + 3 = 6`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "calc", label: "total", left: "1 + 2", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "n · low = 3 · 1 = 3",
          body:
            "Multiplying the count of elements by the minimum gives the part every element shares: `3 · 1 = 3`.\n\nThis is the total after all elements were lowered to 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "shared floor", left: "3", op: "×", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "low", value: "1" },
              ],
            },
          ],
        },
        {
          title: "6 − 3 = 3 → return",
          body:
            "Subtract the shared floor from the total: `6 - 3 = 3`. That is exactly the number of decrements (or moves) needed.\n\nOne scan for the minimum, one for the sum - O(n) time and O(1) extra space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "3", result: "3", verdict: "match", verdictText: "the answer" },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
