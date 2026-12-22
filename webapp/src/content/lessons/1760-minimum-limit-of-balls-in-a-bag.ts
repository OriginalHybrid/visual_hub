import type { Lesson } from "../../lib/types";

/** The canonical bag - one bag of 9 balls. */
const NUMS = [9];
/** Every candidate limit from 1 to max(nums). */
const LIMITS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const minimumLimitOfBallsInABag: Lesson = {
  question: 1760,
  statement:
    "You are given `nums`, where `nums[i]` is the number of balls in the i-th bag, and `maxOperations`. In one operation you split one bag into two bags, each with a positive number of balls. Using at most `maxOperations` operations, minimize the largest bag and return that minimum possible maximum.",
  example: {
    input: "nums = [9], maxOperations = 2",
    output: "3",
    explanation: "9 → [3, 6] → [3, 3, 3]: two splits leave no bag with more than 3 balls.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "try-every-limit",
      name: "Try every limit",
      tagline: "For each candidate limit, count the cuts it needs and take the first that fits the budget.",
      time: "O(n · max(nums))",
      space: "O(1)",
      pseudocode: [
        "for limit in 1..max(nums):",
        "    ops = 0",
        "    for num in nums:",
        "        ops += ceil(num / limit) - 1",
        "    if ops <= maxOperations:",
        "        return limit",
      ],
      code: `def minimum_size(nums, max_operations):
    for limit in range(1, max(nums) + 1):
        ops = 0
        for num in nums:
            ops += (num + limit - 1) // limit - 1
        if ops <= max_operations:
            return limit`,
      steps: [
        {
          title: "Guess a limit, count the cuts",
          body:
            "The answer is some limit between 1 and `max(nums)`: with no cuts the biggest bag is `max(nums)`, so that limit always works.\n\nTo cap every bag at `limit`, a bag of `num` balls must become `ceil(num / limit)` pieces - that costs `ceil(num / limit) - 1` cuts. Sum over all bags and return the first limit whose total fits `maxOperations`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: NUMS },
            {
              kind: "vars",
              items: [
                { name: "maxOperations", value: "2" },
                { name: "limit", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "limit = 1: 8 cuts",
          body:
            "Capping at 1 means every ball sits alone: `ceil(9 / 1) = 9` pieces, so 8 cuts.\n\n`8 > 2` - over budget, try a larger limit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "ceil(9 / 1)",
              op: "−",
              right: "1",
              result: "8",
              verdict: "too-big",
              verdictText: "8 > maxOperations 2",
            },
            { kind: "vars", items: [{ name: "ops", value: "8", state: "active" }] },
          ],
        },
        {
          title: "limit = 2: 4 cuts",
          body:
            "`ceil(9 / 2) = 5` pieces → 4 cuts. Still more than the 2 operations we have.\n\nEach failed limit is pure wasted work - and there can be up to `max(nums)` of them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "ceil(9 / 2)",
              op: "−",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > maxOperations 2",
            },
            { kind: "vars", items: [{ name: "ops", value: "4", state: "active" }] },
          ],
        },
        {
          title: "limit = 3: 2 cuts",
          body:
            "`ceil(9 / 3) = 3` pieces → 2 cuts. This time the arithmetic gives a number the budget can cover.\n\nCompute it first, decide next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            { kind: "calc", left: "ceil(9 / 3)", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
          ],
        },
        {
          title: "2 ≤ 2 → feasible",
          body:
            "The cheapest check is the comparison with the budget: `2 <= 2` is True. Limit 3 can be reached within the allowed operations.\n\nBecause we tried limits in increasing order, this is the first feasible one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "fits the budget",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The first limit that fits is the minimum possible maximum: 3.\n\nThe loop is correct but linear in `max(nums)`. For a single bag of 10^9 balls it would test a billion limits - the next approach skips straight to the boundary.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "O(n · max(nums)): every limit re-sums the cuts over every bag. The monotonic structure of the problem is unused.",
          },
          visual: [
            { kind: "array", label: "nums", values: NUMS, states: { 0: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "first feasible limit · linear scan" },
          ],
        },
      ],
    },
    {
      id: "binary-search-the-limit",
      name: "Binary search the limit",
      tagline: "Feasibility is monotone: once a limit works, every bigger limit works too. Search the boundary.",
      time: "O(n log max(nums))",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 1, max(nums)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    ops = sum(ceil(num / mid) - 1 for num in nums)",
        "    if ops <= maxOperations:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `def minimum_size(nums, max_operations):
    lo, hi = 1, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        ops = sum((num + mid - 1) // mid - 1 for num in nums)
        if ops <= max_operations:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Feasible limits form a suffix",
          body:
            "If limit `x` is achievable, any larger limit is too: bigger bags are allowed, so you never need more cuts. The feasible limits are exactly `[answer, answer+1, ...]` - a monotone boundary.\n\nStart with `lo = 1` and `hi = max(nums) = 9`. `hi` is always feasible: no bag exceeds it, so zero cuts are needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: NUMS },
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
            },
            { kind: "vars", items: [{ name: "maxOperations", value: "2" }] },
          ],
        },
        {
          title: "mid = (1 + 9) // 2 = 5",
          body:
            "Just the midpoint arithmetic first: `(lo + hi) // 2 = 10 // 2 = 5`. Nothing is decided yet - 5 is only the limit we are about to test.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 4 },
                { name: "hi", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
            },
            { kind: "calc", label: "mid", left: "1 + 9", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "Check 5: 1 cut needed",
          body:
            "A bag of 9 capped at 5 becomes `ceil(9 / 5) = 2` pieces → 1 cut. With a single bag that is the whole total: `ops = 1`.\n\nWith several bags the same formula is summed over every bag.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            { kind: "calc", left: "ceil(9 / 5)", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "ops", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 ≤ 2 → hi = 5",
          body:
            "`1 <= 2` is True, so limit 5 is feasible - but a smaller limit might be too. Keep 5 as an upper bound by moving `hi` onto it.\n\nEverything above 5 is now irrelevant.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              states: { 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "feasible · search lower",
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body:
            "Halve the remaining range: `6 // 2 = 3`. The candidates are now 1..5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              states: { 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "mid", left: "1 + 5", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "Check 3: 2 cuts needed",
          body:
            "`ceil(9 / 3) = 3` pieces → 2 cuts. Exactly the budget.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            { kind: "calc", left: "ceil(9 / 3)", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
          ],
        },
        {
          title: "2 ≤ 2 → hi = 3",
          body:
            "Feasible again → `hi = 3`. The range shrinks to 1..3; limits 4 and 5 are discarded.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              states: { 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "feasible · search lower",
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body: "`4 // 2 = 2` - the next limit to test.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              states: { 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "mid", left: "1 + 3", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Check 2: 4 cuts needed",
          body:
            "`ceil(9 / 2) = 5` pieces → 4 cuts. This exceeds the budget.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
            },
            { kind: "calc", left: "ceil(9 / 2)", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "ops", value: "4", state: "new" }] },
          ],
        },
        {
          title: "4 > 2 → lo = 3",
          body:
            "`4 <= 2` is False → limit 2 is impossible, and so is anything smaller. `lo = mid + 1 = 3`.\n\nNow `lo == hi == 3`: the while loop ends.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate limits",
              values: LIMITS,
              states: { 0: "out", 1: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "infeasible · discard 2",
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The search converged on the boundary: 3 is feasible, 2 is not. `lo` is the minimum possible maximum.\n\nEach check is O(n) and the range halves every time, so the total is O(n log max(nums)) - about 30 checks even for 10^9 balls.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: NUMS, states: { 0: "found" } },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "binary search · O(n log max(nums))",
            },
          ],
        },
      ],
    },
  ],
};
