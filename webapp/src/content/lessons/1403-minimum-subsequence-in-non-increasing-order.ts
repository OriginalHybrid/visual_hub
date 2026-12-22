import type { Lesson } from "../../lib/types";

export const minimumSubsequenceInNonIncreasingOrder: Lesson = {
  question: 1403,
  statement:
    "Given the array `nums`, return the shortest subsequence, in non-increasing order, whose sum is strictly greater than the sum of the elements left out. Any valid answer is accepted.",
  example: {
    input: "nums = [4, 3, 10, 9, 8]",
    output: "[10, 9]",
    explanation: "10 + 9 = 19 beats 4 + 3 + 8 = 15, and no single element beats the rest.",
  },
  tags: ["Array", "Sorting", "Greedy"],
  approaches: [
    {
      id: "prefix-scan",
      name: "Try every prefix",
      tagline: "Sort big-to-small, then test k = 1, 2, ... until the kept sum beats the rest.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums, reverse=True)",
        "for k in range(1, n + 1):",
        "    chosen, rest = nums[:k], nums[k:]",
        "    if sum(chosen) > sum(rest):",
        "        return chosen",
        "return nums",
      ],
      code: `def min_subsequence(nums):
    nums = sorted(nums, reverse=True)
    for k in range(1, len(nums) + 1):
        chosen, rest = nums[:k], nums[k:]
        if sum(chosen) > sum(rest):
            return chosen
    return nums`,
      steps: [
        {
          title: "Sort biggest first",
          body:
            "The answer is reported largest-first, so sort descending once: `[10, 9, 8, 4, 3]`. The total is 34, so the kept part must end up greater than 34 minus itself.\n\nFor any length `k` the best candidate is the `k` largest values, so a shortest answer is a prefix of this order. Just try `k = 1, 2, ...` in order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 8, 4, 3], caption: "sorted descending" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "34" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "k = 1 · slice",
          body:
            "Keep the first element and set the rest aside: `chosen = [10]`, `rest = [9, 8, 4, 3]`.\n\nEvery `k` splits the sorted array into a kept prefix and a leftover tail - the kept cells are highlighted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 8, 4, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "chosen", value: "[10]", state: "found" },
                { name: "rest", value: "[9, 8, 4, 3]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "10 vs 24: not enough",
          body:
            "Add both sides up: `sum(chosen) = 10` and `sum(rest) = 9 + 8 + 4 + 3 = 24`.\n\nComparing them, `10` is **not** greater than `24`, so `k = 1` fails and the loop moves to a longer prefix.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "sum(chosen)", value: "10" },
                { name: "sum(rest)", value: "24" },
              ],
            },
            {
              kind: "calc",
              label: "chosen − rest",
              left: "10",
              op: "−",
              right: "24",
              result: "−14",
              verdict: "too-small",
              verdictText: "10 ≤ 24 → try a longer prefix",
            },
          ],
        },
        {
          title: "k = 2 · slice",
          body:
            "Grow the prefix by one: `chosen = [10, 9]`, `rest = [8, 4, 3]`.\n\nEverything after the second cell is now the leftover.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 8, 4, 3],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "chosen", value: "[10, 9]", state: "found" },
                { name: "rest", value: "[8, 4, 3]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "19 vs 15: first success",
          body:
            "`sum(chosen) = 10 + 9 = 19` and `sum(rest) = 8 + 4 + 3 = 15`.\n\nNow `19 > 15` - and no smaller `k` worked, which is exactly why this prefix is a minimum-size answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "sum(chosen)", value: "19" },
                { name: "sum(rest)", value: "15" },
              ],
            },
            {
              kind: "calc",
              label: "chosen − rest",
              left: "19",
              op: "−",
              right: "15",
              result: "4",
              verdict: "match",
              verdictText: "19 > 15 → this k works",
            },
          ],
        },
        {
          title: "Return [10, 9]",
          body:
            "The first successful prefix is returned as-is - already in non-increasing order.\n\nWorst case we recompute both sums for every `k`, which is `n + (n-1) + ...` additions: O(n²).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 8, 4, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[10, 9]",
              sub: "19 > 15 · no shorter prefix works",
            },
          ],
        },
      ],
    },
    {
      id: "running-sum",
      name: "Sort + running sum",
      tagline: "Take from the largest and stop as soon as the taken sum passes the rest.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "total = sum(nums)",
        "nums.sort(reverse=True)",
        "curr = 0",
        "for i, x in enumerate(nums):",
        "    curr += x",
        "    if curr > total - curr:",
        "        return nums[:i + 1]",
        "return nums",
      ],
      code: `def min_subsequence(nums):
    total = sum(nums)
    nums.sort(reverse=True)
    curr = 0
    for i, x in enumerate(nums):
        curr += x
        if curr > total - curr:
            return nums[:i + 1]
    return nums`,
      steps: [
        {
          title: "The target: beat the rest",
          body:
            "Know the whole before slicing it: `total = 4 + 3 + 10 + 9 + 8 = 34`.\n\nOnce `curr` elements are taken, the rest sums to `total - curr`, so the goal is `curr > total - curr` - the kept part must be more than half.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [4, 3, 10, 9, 8] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "34" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Sort descending",
          body:
            "Same order as before: `[10, 9, 8, 4, 3]`. Taking big values first makes `curr` grow as fast as possible, so we cross the halfway mark with as few elements as possible.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [10, 9, 8, 4, 3], caption: "descending" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "34" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Take 10: curr = 10",
          body: "The first element is added to the running sum: `curr = 0 + 10 = 10`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 8, 4, 3],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "curr += x", left: "0", op: "+", right: "10", result: "10" },
          ],
        },
        {
          title: "Rest is 24 → 10 loses",
          body:
            "The rest now sums to `34 - 10 = 24`. Compare: `10 - 24 = -14`, which is not positive.\n\nKeep going - `curr` grows with every taken element.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "rest = total − curr", left: "34", op: "−", right: "10", result: "24" },
            {
              kind: "calc",
              label: "curr − rest",
              left: "10",
              op: "−",
              right: "24",
              result: "−14",
              verdict: "too-small",
              verdictText: "10 ≤ 24 → take another",
            },
          ],
        },
        {
          title: "Take 9: curr = 19",
          body: "Next element: `curr = 10 + 9 = 19`. The two largest values are taken now.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 8, 4, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "curr += x", left: "10", op: "+", right: "9", result: "19" },
          ],
        },
        {
          title: "Rest is 15 → 19 wins",
          body:
            "`rest = 34 - 19 = 15`, and `19 > 15`. The taken part finally outweighs everything left.\n\nReturn the prefix `[10, 9]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "rest = total − curr", left: "34", op: "−", right: "19", result: "15" },
            {
              kind: "calc",
              label: "curr − rest",
              left: "19",
              op: "−",
              right: "15",
              result: "4",
              verdict: "match",
              verdictText: "19 > 15 → stop here",
            },
          ],
        },
        {
          title: "Return [10, 9]",
          body:
            "One sort plus one pass - O(n log n) time and O(1) extra space beyond the returned list.\n\nOnly the first `i + 1` elements are returned, in non-increasing order already.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 9, 8, 4, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "[10, 9]", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "counting-sweep",
      name: "Count and sweep",
      tagline: "Values are 1..100, so count them and walk buckets from 100 down - no comparison sort at all.",
      time: "O(n + 100)",
      space: "O(100)",
      pseudocode: [
        "total = sum(nums)",
        "count = [0] * 101",
        "for x in nums:",
        "    count[x] += 1",
        "curr, result = 0, []",
        "for value in range(100, 0, -1):",
        "    while count[value] and curr <= total - curr:",
        "        result.append(value)",
        "        curr += value",
        "        count[value] -= 1",
        "    if curr > total - curr:",
        "        return result",
        "return result",
      ],
      code: `def min_subsequence(nums):
    total = sum(nums)
    count = [0] * 101
    for x in nums:
        count[x] += 1
    curr, result = 0, []
    for value in range(100, 0, -1):
        while count[value] and curr <= total - curr:
            result.append(value)
            curr += value
            count[value] -= 1
        if curr > total - curr:
            return result
    return result`,
      steps: [
        {
          title: "Count every value",
          body:
            "`nums[i]` is between 1 and 100, so a full sort is overkill. One pass builds a frequency table: 10, 9, 8, 4 and 3 each appear once.\n\nWalking values from 100 down to 1 now visits them in descending order for free. `total` is still 34.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "1", state: "new" },
                { key: "9", value: "1", state: "new" },
                { key: "8", value: "1", state: "new" },
                { key: "4", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "34" },
                { name: "curr", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "value = 10: check 0 ≤ 34",
          body:
            "Before taking anything, test the while condition: `curr = 0` and `total - curr = 34`, so `0 <= 34` holds.\n\n(Values 100 down to 11 had empty buckets, so they were skipped instantly.)",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "1", state: "active" },
                { key: "9", value: "1" },
                { key: "8", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "curr − rest",
              left: "0",
              op: "−",
              right: "34",
              result: "−34",
              verdict: "too-small",
              verdictText: "≤ 0 → still behind, take more",
            },
          ],
        },
        {
          title: "Append 10",
          body: "The bucket is non-empty and we are behind, so the value goes into the answer: `result = [10]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "1", state: "found" },
                { key: "9", value: "1" },
                { key: "8", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[10]", state: "found" }] },
          ],
        },
        {
          title: "curr = 10",
          body:
            "Add the taken value to the running sum: `curr = 0 + 10 = 10`. The bucket is now empty (its count drops to 0), so the while loop exits.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "0", state: "muted" },
                { key: "9", value: "1" },
                { key: "8", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", label: "curr += value", left: "0", op: "+", right: "10", result: "10" },
          ],
        },
        {
          title: "value = 9: check 10 ≤ 24",
          body:
            "After the bucket for 10 emptied, the `if` at line 12 saw `10 > 24`? No - so the sweep moved on. Next non-empty bucket is 9: `curr = 10` is still at most `34 - 10 = 24`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "0", state: "muted" },
                { key: "9", value: "1", state: "active" },
                { key: "8", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "curr − rest",
              left: "10",
              op: "−",
              right: "24",
              result: "−14",
              verdict: "too-small",
              verdictText: "≤ 0 → keep taking",
            },
          ],
        },
        {
          title: "Append 9",
          body: "Again eligible, so it joins the answer: `result = [10, 9]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "0", state: "muted" },
                { key: "9", value: "1", state: "found" },
                { key: "8", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[10, 9]", state: "found" }] },
          ],
        },
        {
          title: "curr = 19",
          body: "`curr = 10 + 9 = 19`. The bucket for 9 empties, the while loop exits, and the `if` gets its turn.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "10", value: "0", state: "muted" },
                { key: "9", value: "0", state: "muted" },
                { key: "8", value: "1" },
                { key: "4", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", label: "curr += value", left: "10", op: "+", right: "9", result: "19" },
          ],
        },
        {
          title: "19 > 15 → return",
          body:
            "The rest is `34 - 19 = 15`, and `19 > 15`, so line 12 finally fires and returns `[10, 9]`.\n\nWe never sorted - just one counting pass and a descending sweep: O(n + 100).",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "rest = total − curr", left: "34", op: "−", right: "19", result: "15" },
            {
              kind: "calc",
              label: "curr − rest",
              left: "19",
              op: "−",
              right: "15",
              result: "4",
              verdict: "match",
              verdictText: "19 > 15 → return",
            },
            { kind: "answer", label: "return", value: "[10, 9]", sub: "O(n + 100) time · O(100) space" },
          ],
        },
      ],
    },
  ],
};
