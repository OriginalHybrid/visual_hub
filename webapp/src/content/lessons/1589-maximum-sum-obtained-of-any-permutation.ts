import type { Lesson } from "../../lib/types";

export const maximumSumObtainedOfAnyPermutation: Lesson = {
  question: 1589,
  statement:
    "You are given `nums` and `requests`, where `requests[i] = [start_i, end_i]` asks for the sum `nums[start_i] + nums[start_i + 1] + ... + nums[end_i]`. You may reorder `nums` into any permutation; return the maximum possible total of all request sums, modulo `10^9 + 7`.",
  example: {
    input: "nums = [1,2,3,4,5], requests = [[1,3],[0,1]]",
    output: "19",
    explanation:
      "Index 1 is covered by both requests, so it takes the largest value 5. Indices 0, 2 and 3 are covered once and take 4, 3, 2 - for example the permutation [4,5,3,2,1] scores (5+3+2) + (4+5) = 10 + 9 = 19.",
  },
  tags: ["Array", "Greedy", "Sorting", "Prefix Sum"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every permutation",
      tagline: "Enumerate all n! orderings, score each one against every request, and keep the best total.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for perm in permutations(nums):",
        "    score = 0",
        "    for start, end in requests:",
        "        score += sum(perm[start:end + 1])",
        "    best = max(best, score)",
        "return best",
      ],
      code: `from itertools import permutations

def max_sum_range_query(nums, requests):
    best = 0
    for perm in permutations(nums):
        score = 0
        for start, end in requests:
            score += sum(perm[start:end + 1])
        best = max(best, score)
    return best`,
      steps: [
        {
          title: "Every index is covered a different number of times",
          body:
            "With `nums = [1, 2, 3]` and `requests = [[0, 1], [1, 2]]`, index 1 belongs to **both** requests while indices 0 and 2 belong to one each. So where each value lands changes the total.\n\nThe literal solution: try all 3! = 6 orderings and keep the best score.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "array", label: "requests", values: ["[0, 1]", "[1, 2]"] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Permutation [1, 2, 3]: both request sums",
          body:
            "First ordering `[1, 2, 3]`. Request `[0, 1]` covers indices 0 and 1: `1 + 2 = 3`. Request `[1, 2]` covers indices 1 and 2: `2 + 3 = 5`.\n\nThe two arcs show exactly which cells each request adds - index 1 is shared.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "1 + 2", tone: "amber" },
                { from: 1, to: 2, label: "2 + 3", tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Score 3 + 5 = 8",
          body:
            "The permutation's score is the sum of the request totals: `3 + 5 = 8`. That beats the current best 0, so `best` becomes 8.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Next ordering: [1, 3, 2]",
          body:
            "`itertools.permutations` yields the next ordering. Request `[0, 1]` now sums `1 + 3 = 4`, and request `[1, 2]` sums `3 + 2 = 5`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2],
              states: { 0: "active", 1: "compare", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "1 + 3", tone: "amber" },
                { from: 1, to: 2, label: "3 + 2", tone: "amber" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Best climbs to 9",
          body:
            "This ordering scores `4 + 5 = 9`, which beats 8.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "calc",
              left: "9",
              op: ">",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "best becomes 9",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "new" }] },
          ],
        },
        {
          title: "The remaining four orderings",
          body:
            "The others score `[2, 1, 3] → 7`, `[2, 3, 1] → 9`, `[3, 1, 2] → 7`, `[3, 2, 1] → 8`. None beats 9.\n\nTrying everything is correct but wasteful - the orderings only differ in which value lands on which index.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            {
              kind: "vars",
              label: "remaining scores",
              items: [
                { name: "[2, 1, 3]", value: "7" },
                { name: "[2, 3, 1]", value: "9" },
                { name: "[3, 1, 2]", value: "7" },
                { name: "[3, 2, 1]", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Return 9",
          body:
            "The best total is 9, achieved by `[1, 3, 2]` and `[2, 3, 1]`.\n\n10 elements already give 3.6 million orderings - the next approaches exploit that only the **coverage counts** matter.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this cannot scale",
            text: "n! grows faster than any polynomial: 20! is about 2.4 quintillion. The permutation loop is only useful as a definition of the problem.",
          },
          visual: [
            { kind: "answer", label: "return", value: "9", sub: "best over all 6 permutations" },
          ],
        },
      ],
    },
    {
      id: "count-then-pair",
      name: "Count coverage, then pair",
      tagline: "Tally how many requests touch each index, then hand the biggest values to the busiest indices.",
      time: "O(n·m + n log n)",
      space: "O(n)",
      pseudocode: [
        "count = [0] * n",
        "for start, end in requests:",
        "    for i in range(start, end + 1):",
        "        count[i] += 1",
        "nums.sort()",
        "count.sort()",
        "total = 0",
        "for num, c in zip(nums, count):",
        "    total += num * c",
        "return total % (10**9 + 7)",
      ],
      code: `def max_sum_range_query(nums, requests):
    n = len(nums)
    count = [0] * n
    for start, end in requests:
        for i in range(start, end + 1):
            count[i] += 1
    nums.sort()
    count.sort()
    total = 0
    for num, c in zip(nums, count):
        total += num * c
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "One counter per index",
          body:
            "Each request contributes its range to the total, so an index covered by many requests is counted many times. Keep one counter per index and paint every request's range.\n\n`count` starts all zeros; the requests are `[1, 3]` and `[0, 1]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "count", values: [0, 0, 0, 0, 0] },
            { kind: "array", label: "requests", values: ["[1, 3]", "[0, 1]"] },
          ],
        },
        {
          title: "Request [1,3] paints 1, 2, 3",
          body:
            "The inner loop walks `i = 1, 2, 3` and adds 1 to each counter. Indices 0 and 4 stay untouched.\n\n`count` becomes `[0, 1, 1, 1, 0]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 1, 1, 1, 0],
              states: { 1: "active", 2: "active", 3: "active" },
            },
            { kind: "array", label: "requests", values: ["[1, 3]", "[0, 1]"], states: { 0: "active" } },
          ],
        },
        {
          title: "Request [0,1] paints 0 and 1",
          body:
            "The second request adds 1 at indices 0 and 1. Index 1 has now been counted by both requests - it is the busiest index with count 2.\n\n`count = [1, 2, 1, 1, 0]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 2, 1, 1, 0],
              states: { 0: "active", 1: "found" },
            },
            { kind: "array", label: "requests", values: ["[1, 3]", "[0, 1]"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Sort the values",
          body:
            "Whatever permutation we pick, the multiset of values is fixed. Sort `nums` once so the largest values sit at the end.\n\nThis example is already sorted: `[1, 2, 3, 4, 5]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4, 5], caption: "ascending" },
          ],
        },
        {
          title: "Sort the counts",
          body:
            "Do the same with the counters: `[0, 1, 1, 1, 2]`. Now position k pairs the k-th smallest value with the k-th smallest count.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "count", values: [0, 1, 1, 1, 2], caption: "ascending" },
          ],
        },
        {
          title: "Pair the biggest with the busiest",
          body:
            "The largest value 5 should go to the index covered twice: `5 × 2 = 10`. Swapping any two values between positions would replace `a·x + b·y` by `a·y + b·x`, which is smaller when `a ≤ b` and `x ≤ y` - the rearrangement inequality.\n\nSo multiply sorted values by sorted counts, position by position.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "value", index: 4 }],
            },
            {
              kind: "array",
              label: "count",
              values: [0, 1, 1, 1, 2],
              pointers: [{ name: "count", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
          ],
        },
        {
          title: "Multiply the remaining pairs",
          body:
            "The rest of the dot product: `4 × 1 = 4`, `3 × 1 = 3`, `2 × 1 = 2`, `1 × 0 = 0`.\n\nTheir subtotal is `4 + 3 + 2 + 0 = 9`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              label: "products",
              items: [
                { name: "4 × 1", value: "4" },
                { name: "3 × 1", value: "3" },
                { name: "2 × 1", value: "2" },
                { name: "1 × 0", value: "0" },
                { name: "subtotal", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Total = 10 + 9 = 19",
          body:
            "Add the biggest product to the subtotal: `10 + 9 = 19`. Taking it modulo `10^9 + 7` changes nothing here because 19 is tiny.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "9", result: "19" },
            { kind: "answer", label: "return", value: "19", sub: "2·5 + 4 + 3 + 2" },
          ],
        },
      ],
    },
    {
      id: "difference-array",
      name: "Difference array + prefix sum",
      tagline: "Mark only the two endpoints of each request, then one prefix pass recovers every coverage count.",
      time: "O(n log n + m)",
      space: "O(n)",
      pseudocode: [
        "diff = [0] * (n + 1)",
        "for start, end in requests:",
        "    diff[start] += 1",
        "    diff[end + 1] -= 1",
        "count = []",
        "running = 0",
        "for d in diff[:-1]:",
        "    running += d",
        "    count.append(running)",
        "nums.sort()",
        "count.sort()",
        "total = 0",
        "for num, c in zip(nums, count):",
        "    total += num * c",
        "return total % (10**9 + 7)",
      ],
      code: `def max_sum_range_query(nums, requests):
    n = len(nums)
    diff = [0] * (n + 1)
    for start, end in requests:
        diff[start] += 1
        diff[end + 1] -= 1
    count = []
    running = 0
    for d in diff[:-1]:
        running += d
        count.append(running)
    nums.sort()
    count.sort()
    total = 0
    for num, c in zip(nums, count):
        total += num * c
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "Mark endpoints, not ranges",
          body:
            "Request `[start, end]` adds 1 to every index in between. Instead of touching them all, write `+1` at `start` and `-1` at `end + 1`: a prefix sum later spreads the marks into coverage.\n\nThe extra slot at index 5 guards requests that end at the last index.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, "5 (guard)"],
            },
            { kind: "array", label: "requests", values: ["[1, 3]", "[0, 1]"] },
          ],
        },
        {
          title: "Request [1,3]: +1 at index 1",
          body: "Coverage of `[1, 3]` starts at index 1, so `diff[1] += 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 1, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, "5 (guard)"],
              states: { 1: "active" },
            },
            { kind: "array", label: "requests", values: ["[1, 3]", "[0, 1]"], states: { 0: "active" } },
          ],
        },
        {
          title: "Request [1,3]: -1 at index 4",
          body:
            "It stops after index 3, so `diff[4] -= 1`. From index 4 onward the prefix sum drops by one - exactly where the request no longer covers.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 1, 0, 0, -1, 0],
              indexLabels: [0, 1, 2, 3, 4, "5 (guard)"],
              states: { 1: "visited", 4: "active" },
            },
          ],
        },
        {
          title: "Request [0,1]: +1 at index 0",
          body: "The second request starts at index 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [1, 1, 0, 0, -1, 0],
              indexLabels: [0, 1, 2, 3, 4, "5 (guard)"],
              states: { 0: "active", 1: "muted", 4: "muted" },
            },
            { kind: "array", label: "requests", values: ["[1, 3]", "[0, 1]"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Request [0,1]: -1 at index 2",
          body:
            "It stops after index 1, so the `-1` lands at index 2. `diff = [1, 1, -1, 0, -1, 0]` - only four writes for both requests.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [1, 1, -1, 0, -1, 0],
              indexLabels: [0, 1, 2, 3, 4, "5 (guard)"],
              states: { 0: "visited", 1: "visited", 2: "active", 4: "visited" },
            },
          ],
        },
        {
          title: "Prefix sums rebuild the coverage",
          body:
            "Walk the diff array (minus the guard) keeping a running total: `1 → 2 → 1 → 1 → 0`. Each value is the number of requests covering that index: `[1, 2, 1, 1, 0]`.\n\nIndex 1 is covered twice, exactly as the direct painting showed - but here the work was one pass instead of painting every range.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [1, 1, -1, 0, -1, 0],
              indexLabels: [0, 1, 2, 3, 4, "5 (guard)"],
              states: { 2: "compare", 4: "compare" },
              caption: "the -1 marks cancel the +1 marks as we pass them",
            },
            { kind: "calc", label: "running after index 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "count",
              values: [1, 2, 1, 1, 0],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Sort the values",
          body: "Same greedy as before: sort `nums` ascending.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "array", label: "nums", values: [1, 2, 3, 4, 5] }],
        },
        {
          title: "Sort the counts",
          body: "`count` sorted is `[0, 1, 1, 1, 2]` - the busiest index ends up last.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "array", label: "count", values: [0, 1, 1, 1, 2] }],
        },
        {
          title: "Pair 5 with 2",
          body:
            "Largest value × largest count: `5 × 2 = 10`. The remaining products are `4 × 1`, `3 × 1`, `2 × 1` and `1 × 0`, i.e. 4, 3, 2 and 0.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "value", index: 4 }],
            },
            {
              kind: "array",
              label: "count",
              values: [0, 1, 1, 1, 2],
              pointers: [{ name: "count", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
          ],
        },
        {
          title: "Return 19",
          body:
            "Total = `10 + 4 + 3 + 2 + 0 = 19`; modulo `10^9 + 7` it is still 19.\n\nThe difference array makes the coverage step `O(n + m)` instead of `O(n·m)`, so the sort `O(n log n)` now dominates.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "10 + 4 + 3 + 2", op: "+", right: "0", result: "19" },
            { kind: "answer", label: "return", value: "19", sub: "O(n log n + m) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
