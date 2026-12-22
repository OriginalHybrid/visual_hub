import type { Lesson } from "../../lib/types";

export const smallestRangeI: Lesson = {
  question: 908,
  statement:
    "You are given an integer array `nums` and an integer `k`. For each index `i`, you may change `nums[i]` to any integer in the range `[nums[i] - k, nums[i] + k]`. The score of `nums` is `max(nums) - min(nums)`. Return the minimum score you can achieve.",
  example: {
    input: "nums = [1, 3, 6], k = 3",
    output: "0",
    explanation: "All three values can reach 3 - 1 → 3, 3 → 3, 6 → 3 - so the score is 3 − 3 = 0.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "sweep-meeting-point",
      name: "Try every meeting point",
      tagline: "Pick a target x, snap every value as close to it as possible, and keep the tightest spread.",
      time: "O(n · V), V = value span",
      space: "O(n)",
      pseudocode: [
        "best = max(nums) - min(nums)          # adjust nothing yet",
        "for x in range(min(nums) - k, max(nums) + k + 1):",
        "    placed[i] = clamp(x, nums[i] - k, nums[i] + k)",
        "    best = min(best, max(placed) - min(placed))",
        "return best",
      ],
      code: `def smallest_range_i(nums, k):
    best = max(nums) - min(nums)
    for x in range(min(nums) - k, max(nums) + k + 1):
        placed = [min(max(x, a - k), a + k) for a in nums]
        best = min(best, max(placed) - min(placed))
    return best`,
      steps: [
        {
          title: "No adjustment yet: score 5",
          body:
            "Each element can move within `k = 3`: `1 → [−2, 4]`, `3 → [0, 6]`, `6 → [3, 9]`. The brute-force plan is to try every possible meeting point `x` and pack the values as tightly as possible around it.\n\nBefore the loop, `best` is simply the current spread: `6 − 1 = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 6],
              caption: "reachable values: [−2, 4] · [0, 6] · [3, 9]",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "best", value: "5" }] },
            { kind: "calc", label: "current score", left: "6", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "x = −2: pull everyone down",
          body:
            "The first candidate is `x = −2`. Each value snaps to the closest point of its interval: `1 → −2`, `3 → 0`, `6 → 3`.\n\nNow measure the spread of the placed values: `3 − (−2) = 5`. It is not smaller than `best = 5`, so nothing changes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "placed toward x = −2", values: [-2, 0, 3] },
            { kind: "calc", left: "3", op: "−", right: "(−2)", result: "5" },
            { kind: "vars", items: [{ name: "x", value: "−2" }, { name: "best", value: "5", state: "muted" }] },
          ],
        },
        {
          title: "x = 0: spread drops to 3",
          body:
            "Move the meeting point to `x = 0`: `1 → 0`, `3 → 0`, `6 → 3` (6 cannot go below 3).\n\nThe spread is `3 − 0 = 3 < 5`, so we record `best = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "placed toward x = 0", values: [0, 0, 3] },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "x", value: "0" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "x = 2: spread 1",
          body:
            "At `x = 2` the placed values are `[2, 2, 3]`. The spread `3 − 2 = 1` beats 3, so `best = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "placed toward x = 2", values: [2, 2, 3] },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 3: everyone meets",
          body:
            "At `x = 3` all three intervals contain 3, so every value snaps to 3: `[3, 3, 3]`. The spread is `3 − 3 = 0`, so `best = 0`.\n\nZero is the smallest possible score - the rest of the sweep can only tie it.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why trying every x is enough",
            text: "The placed values only change when x crosses an interval endpoint (a − k or a + k), so some candidate x always achieves the optimum - the loop simply tries them all.",
          },
          visual: [
            { kind: "array", label: "placed toward x = 3", values: [3, 3, 3] },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "smallest possible score",
            },
            { kind: "vars", items: [{ name: "x", value: "3" }, { name: "best", value: "0", state: "found" }] },
          ],
        },
        {
          title: "The rest of the sweep",
          body:
            "For example `x = 6` gives `[4, 6, 6]` with spread 2, and `x = 9` gives `[4, 6, 9]` with spread 5. No remaining candidate beats 0.\n\nReturn `best = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "placed toward x = 6", values: [4, 6, 6] },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
            { kind: "answer", label: "return", value: "0", sub: "the values can all meet at 3" },
          ],
        },
      ],
    },
    {
      id: "sort-and-shrink",
      name: "Sort + shrink the ends",
      tagline: "Sort, push the smallest up by k and the largest down by k, then check whether the bands overlap.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "sort nums",
        "lo = nums[0] + k          # smallest pushed up",
        "hi = nums[-1] - k         # largest pushed down",
        "if lo >= hi: return 0     # the bands overlap",
        "return hi - lo",
      ],
      code: `def smallest_range_i(nums, k):
    nums.sort()
    lo = nums[0] + k
    hi = nums[-1] - k
    if lo >= hi:
        return 0
    return hi - lo`,
      steps: [
        {
          title: "Sort first: [1, 3, 6]",
          body:
            "After sorting, only the two ends matter: the smallest element limits how low the array can go, the largest limits how high. Every middle element can always be placed between them.\n\nSo we only need to look at `nums[0]` and `nums[-1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              pointers: [
                { name: "min", index: 0 },
                { name: "max", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Raise the smallest: 1 + 3 = 4",
          body:
            "The lowest value the array can ever have is `nums[0] + k = 1 + 3 = 4`: even the smallest element can be pushed up to 4.\n\nCall that `lo = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "lo", index: 0 }],
            },
            { kind: "calc", label: "lo", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "lo", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Lower the largest: 6 − 3 = 3",
          body:
            "Symmetrically, the highest value is at most `nums[-1] − k = 6 − 3 = 3`. Call that `hi = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 6],
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "hi", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "hi", left: "6", op: "−", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "hi", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Compare: 4 ≥ 3",
          body:
            "The lowest possible floor (4) is above the highest possible ceiling (3) - the bands overlap. Every value fits inside `[3, 4]`, so a score of 0 is possible.\n\nCompare before deciding: `lo >= hi` is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "bands overlap → return 0",
            },
            { kind: "vars", items: [{ name: "lo", value: "4" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "Return 0",
          body:
            "The `if` branch returns 0. If the bands had not overlapped, the answer would have been `hi − lo` - the gap that nobody can close.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "overlap: all values fit in [3, 4]" }],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed formula",
      tagline: "The answer is just max(0, max − min − 2k): two ends, two moves, one expression.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "gap = max(nums) - min(nums)",
        "return max(0, gap - 2 * k)",
      ],
      code: `def smallest_range_i(nums, k):
    gap = max(nums) - min(nums)
    return max(0, gap - 2 * k)`,
      steps: [
        {
          title: "Measure the spread: 6 − 1 = 5",
          body:
            "Only the maximum and the minimum matter, so start by measuring the gap between them: `gap = 6 − 1 = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 6], states: { 0: "active", 2: "active" } },
            { kind: "calc", label: "gap", left: "6", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "gap", value: "5" }] },
          ],
        },
        {
          title: "Each end can give k: 2 × 3 = 6",
          body:
            "The smallest element can rise by `k = 3` and the largest can fall by `k = 3` - together they can close `2k = 6` of the gap.\n\nThat is the most any adjustment can ever buy us.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "closable gap = 2k", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "gap", value: "5" }, { name: "2k", value: "6", state: "active" }] },
          ],
        },
        {
          title: "5 − 6 = −1",
          body:
            "The gap (5) is smaller than what the two ends can close (6), so the difference is negative: `5 − 6 = −1`.\n\nA negative range is impossible - the values can simply all meet, so the score bottoms out at 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "6",
              result: "−1",
              verdict: "too-small",
              verdictText: "negative → clamp to 0",
            },
          ],
        },
        {
          title: "Clamp: max(0, −1) = 0",
          body:
            "`max(0, −1) = 0`. The one-liner covers both cases: when the gap is larger than `2k` we keep the leftover `gap − 2k`, otherwise the answer is 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "0", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
