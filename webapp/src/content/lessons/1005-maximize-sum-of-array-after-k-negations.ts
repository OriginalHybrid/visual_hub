import type { Lesson } from "../../lib/types";

export const maximizeSumAfterKNegations: Lesson = {
  question: 1005,
  statement:
    "You are given an integer array `nums` and an integer `k`. In one operation you can pick any index `i` and replace `nums[i]` with `-nums[i]`. Do this exactly `k` times (the same index may be picked more than once) and return the maximum possible sum of the array.",
  example: {
    input: "nums = [4,2,3], k = 1",
    output: "5",
    explanation:
      "Flip 2 to -2: 4 + (-2) + 3 = 5. The other single flips are worse - flipping 4 gives 1, flipping 3 gives 3.",
  },
  tags: ["Array", "Math", "Greedy", "Sorting"],
  approaches: [
    {
      id: "try-every-flip",
      name: "Try every flip",
      tagline: "Branch on every index for every operation and keep the best sum - the definition of the problem, nothing more.",
      time: "O(nᵏ)",
      space: "O(k)",
      pseudocode: [
        "if k == 0:",
        "    return sum(nums)",
        "best = -infinity",
        "for i in range(len(nums)):",
        "    nums[i] = -nums[i]",
        "    best = max(best, solve(nums, k - 1))",
        "    nums[i] = -nums[i]      # undo",
        "return best",
      ],
      code: `def largest_sum_after_k_negations(nums, k):
    if k == 0:
        return sum(nums)
    best = float("-inf")
    for i in range(len(nums)):
        nums[i] = -nums[i]
        best = max(best, largest_sum_after_k_negations(nums, k - 1))
        nums[i] = -nums[i]          # undo
    return best`,
      steps: [
        {
          title: "Start: solve([4, 2, 3], k = 1)",
          body:
            "The recursive brute force tries **every** index for each of the `k` flips. When `k = 0` there is nothing left to do, so the base case simply returns the sum.\n\nHere `k = 1`, so the loop will branch three ways - one branch per index.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: "nums=[4, 2, 3] · k=1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "-infinity" }] },
          ],
        },
        {
          title: "i = 0: flip 4 → −4 · sum 1",
          body:
            "First branch: negate `nums[0]` and recurse with `k = 0`. The child hits the base case and returns the sum of `[-4, 2, 3]`.\n\nCompute it: `-4 + 2 = -2`, then `-2 + 3 = 1`. This branch is worth 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "nums=[-4, 2, 3] · k=0 → base case", state: "active" },
                { name: "solve", args: "nums=[4, 2, 3] · k=1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "-4", op: "+", right: "2", result: "-2" },
            { kind: "calc", left: "-2", op: "+", right: "3", result: "1" },
          ],
        },
        {
          title: "i = 1: flip 2 → −2 · sum 5",
          body:
            "The first branch is undone, and index 1 is flipped instead: `[4, -2, 3]`.\n\nSum: `4 + (-2) = 2`, then `2 + 3 = 5`. Better than 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "4", op: "+", right: "-2", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "i = 2: flip 3 → −3 · sum 3",
          body:
            "Last branch: `[4, 2, -3]`.\n\nSum: `4 + 2 = 6`, then `6 + (-3) = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, -3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", left: "6", op: "+", right: "-3", result: "3" },
          ],
        },
        {
          title: "best = max(1, 5, 3) = 5",
          body:
            "All branches are explored, so return the best: 5, from flipping 2.\n\nThat is the key observation: flipping `x` changes the sum by `-2x`, so the flip that loses the least is the one on the **smallest** value. The next approaches exploit that greedily instead of branching.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
            { kind: "answer", label: "return", value: "5", sub: "best of all single flips" },
          ],
        },
      ],
    },
    {
      id: "flip-the-minimum",
      name: "Flip the minimum, k times",
      tagline: "Each round negates the smallest value, because that loses the least sum. Repeat k times.",
      time: "O(k·n)",
      space: "O(1)",
      pseudocode: [
        "for _ in range(k):",
        "    i = index of min(nums)",
        "    nums[i] = -nums[i]",
        "return sum(nums)",
      ],
      code: `def largest_sum_after_k_negations(nums, k):
    for _ in range(k):
        i = nums.index(min(nums))
        nums[i] = -nums[i]
    return sum(nums)`,
      steps: [
        {
          title: "Round 1: the smallest is 2",
          body:
            "Greedy version of the exhaustive search: each round flips the current minimum, because flipping `x` changes the sum by `-2x` - the smallest `x` loses the least. Scan `[4, 2, 3]`: `min` is 2 at index 1.\n\nWith `k = 1` there is only this one round.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 3],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "min", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "round", value: "1 of 1" },
              ],
            },
          ],
        },
        {
          title: "Flip it: 2 → −2",
          body:
            "`nums[1] = -nums[1]` turns 2 into `-2`, so the array becomes `[4, -2, 3]`.\n\nIf `k` were 2, the next round would find `-2` as the minimum and flip it right back to 2 - pairs of flips on the same element cancel.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -2, 3],
              states: { 1: "found" },
              pointers: [{ name: "min", index: 1 }],
            },
            { kind: "calc", left: "-1", op: "×", right: "2", result: "-2" },
          ],
        },
        {
          title: "Sum: 4 + (−2) + 3 = 5",
          body:
            "Add left to right: `4 + (-2) = 2`, then `2 + 3 = 5`.\n\nEvery element contributes its final value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [4, -2, 3] },
            { kind: "calc", left: "4", op: "+", right: "-2", result: "2" },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Return 5",
          body:
            "All `k` rounds are done and the sum is 5.\n\nEach round scans the array twice (`min` and `index`), so the cost is O(k·n) - fine for small `k`, wasteful when both `k` and `n` are large.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(k·n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "sort-then-parity",
      name: "Sort + parity",
      tagline: "Sort once, spend flips on negatives from smallest up, then let one parity check finish the job.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "i = 0",
        "while i < k and i < n and nums[i] < 0:",
        "    nums[i] = -nums[i]",
        "    i += 1",
        "total = sum(nums)",
        "if (k - i) is odd:",
        "    total -= 2 * min(nums)",
        "return total",
      ],
      code: `def largest_sum_after_k_negations(nums, k):
    nums.sort()
    i = 0
    while i < k and i < len(nums) and nums[i] < 0:
        nums[i] = -nums[i]
        i += 1
    total = sum(nums)
    if (k - i) % 2 == 1:
        total -= 2 * min(nums)
    return total`,
      steps: [
        {
          title: "Sort: [2, 3, 4]",
          body:
            "After sorting, the most negative values sit at the front - exactly the ones worth flipping first, and the smallest value sits at index 0 for later.\n\nHere there are no negatives, but the order still drives everything that follows.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "sorted nums", values: [2, 3, 4] }],
        },
        {
          title: "i = 0: nums[0] = 2 is not negative",
          body:
            "The while loop spends a flip only while the current value is negative - each negative flip is a pure gain. `2 < 0` is false, so it stops immediately with `i = 0`.\n\nNo flip was spent.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "total = 2 + 3 + 4 = 9",
          body: "Sum the array once: `2 + 3 = 5`, then `5 + 4 = 9`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "Leftover flips: k − i = 1 − 0 = 1",
          body:
            "`k - i` flips are still unspent. Two flips on the same element cancel (`x → -x → x`), so only the **parity** matters: an even leftover changes nothing, an odd one forces exactly one more flip.\n\n`1` is odd.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "leftover", value: "1" },
                { name: "parity", value: "odd", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Odd leftover: total = 9 − 2·2 = 5",
          body:
            "The cheapest extra flip is on the smallest value, `min(nums) = 2`: flipping it changes the sum by `-2·2 = -4`.\n\n`total = 9 - 4 = 5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "9", op: "−", right: "4", result: "5" },
            {
              kind: "array",
              label: "conceptually flipped",
              values: [-2, 3, 4],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Sorting dominates the cost: O(n log n) time and O(1) extra space.\n\nA sanity check on another example: `[3, -1, 0, 2]` with `k = 3` sorts to `[-1, 0, 2, 3]`, the loop flips `-1` into 1 and stops at 0 with `i = 1`, the leftover 2 is even, so the answer is `1 + 0 + 2 + 3 = 6`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
