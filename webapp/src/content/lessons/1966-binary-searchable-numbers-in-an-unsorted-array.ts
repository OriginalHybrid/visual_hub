import type { Lesson } from "../../lib/types";

export const binarySearchableNumbers: Lesson = {
  question: 1966,
  statement:
    "A value is **binary searchable** when a binary search for it is guaranteed to find it whatever pivot is probed: everything to its left must be smaller and everything to its right must be larger. Given an array of unique integers, return how many values are binary searchable.",
  example: {
    input: "nums = [-1, 5, 2]",
    output: "1",
    explanation: "Only -1 qualifies: 5 has the smaller 2 on its right, and 2 has the larger 5 on its left.",
  },
  tags: ["Array", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Check every value",
      tagline: "For each value, scan the whole left side and the whole right side.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i, x in enumerate(nums):",
        "    left_ok = all(nums[j] < x for j < i)",
        "    right_ok = all(nums[j] > x for j > i)",
        "    if left_ok and right_ok:",
        "        count += 1",
        "return count",
      ],
      code: `def binary_searchable(nums):
    count = 0
    for i, x in enumerate(nums):
        left_ok = all(nums[j] < x for j in range(i))
        right_ok = all(nums[j] > x for j in range(i + 1, len(nums)))
        if left_ok and right_ok:
            count += 1
    return count`,
      steps: [
        {
          title: "Every value gets a turn",
          body:
            "A value at index `i` is binary searchable when two promises hold: every element to its left is smaller, and every element to its right is larger. The brute force checks both promises for every value.\n\nStart with `i = 0`, `x = -1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "-1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Left of -1: nothing to check",
          body:
            "`left_ok` asks whether `nums[j] < x` for every `j < i`. With `i = 0` there are no such indexes, and `all(...)` over an empty range is `True`.\n\nSo the left promise holds without looking at anything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "active" },
              caption: "no cells live to the left of index 0",
            },
            { kind: "vars", items: [{ name: "left_ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Right of -1: compare 5 and 2",
          body:
            "Now the right side. Every element there must be larger than `-1`: `5 > -1` and `2 > -1`. Both are true, so `right_ok` is `True`.\n\nThe arcs show exactly which pairs were compared.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "active", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "-1 < 5", tone: "amber" },
                { from: 0, to: 2, label: "-1 < 2", tone: "amber" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "-1",
              result: "True",
              verdict: "match",
              verdictText: "even the smallest right value beats -1",
            },
          ],
        },
        {
          title: "Both promises hold → count = 1",
          body:
            "`left_ok and right_ok` is `True`, so `count` becomes 1. Why is this promise enough? Any pivot smaller than -1 lies to its left and is discarded together with the left part; any pivot larger than -1 lies to its right and is discarded together with the right part. Either way -1 survives.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1, x = 5: left is fine",
          body: "Move on to `x = 5`. Its left side holds only `-1`, and `-1 < 5`, so `left_ok` is `True`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "left_ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Right of 5: 2 is smaller",
          body:
            "Check the right side: `2 > 5` is false. A single counterexample makes `all(...)` false, so 5 is not binary searchable.\n\nConcretely, a pivot at 2 would discard 2 and everything left of it - including 5 - and the search would never see 5 again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "5 vs 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "5 has a smaller value on its right",
            },
          ],
        },
        {
          title: "i = 2, x = 2: left has 5",
          body:
            "For `x = 2` the left side contains `5`, and `5 < 2` is false - `left_ok` is `False`. The right side is never even consulted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "muted", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "2 is not above everything on its left",
            },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "Only -1 survived both promises, so the answer is 1. Cost: for each of n values we may scan the whole array - O(n²) comparisons, and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "only -1 is binary searchable" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix",
      name: "Prefix max + suffix min",
      tagline: "Precompute the smallest value to the right of every index, then sweep once with the largest value on the left.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "right_min = [inf] * n",
        "for i from n-2 down to 0:",
        "    right_min[i] = min(right_min[i+1], nums[i+1])",
        "count, left_max = 0, -inf",
        "for i from 0 to n-1:",
        "    if left_max < nums[i] < right_min[i]:",
        "        count += 1",
        "    left_max = max(left_max, nums[i])",
        "return count",
      ],
      code: `def binary_searchable(nums):
    n = len(nums)
    right_min = [float("inf")] * n
    for i in range(n - 2, -1, -1):
        right_min[i] = min(right_min[i + 1], nums[i + 1])
    count, left_max = 0, float("-inf")
    for i in range(n):
        if left_max < nums[i] < right_min[i]:
            count += 1
        left_max = max(left_max, nums[i])
    return count`,
      steps: [
        {
          title: "Precompute the right side",
          body:
            "Rescanning the right side for every index is the expensive part. Instead build `right_min`, where `right_min[i]` is the smallest value strictly to the right of index i.\n\nEvery slot starts at infinity - nothing has been examined yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2] },
            {
              kind: "array",
              label: "right_min",
              values: ["∞", "∞", "∞"],
              caption: "right_min[i] will be min(nums[i+1:])",
            },
          ],
        },
        {
          title: "i = 1: min(∞, 2) = 2",
          body:
            "Fill the table from right to left. For `i = 1` the only value to the right is `nums[2] = 2`, so `right_min[1] = min(∞, 2) = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 2: "compare" } },
            { kind: "array", label: "right_min", values: ["∞", "2", "∞"], states: { 1: "active" } },
            { kind: "calc", left: "∞", op: "min", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 0: min(2, 5) = 2",
          body:
            "For `i = 0` take the smaller of `right_min[1] = 2` and `nums[1] = 5` - the answer stays 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 1: "compare" } },
            { kind: "array", label: "right_min", values: ["2", "2", "∞"], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "min", right: "5", result: "2" },
          ],
        },
        {
          title: "Table ready - sweep left to right",
          body:
            "`right_min = [2, 2, ∞]`. Now walk the array carrying `left_max`, the largest value seen so far (starting at -∞), and `count`.\n\nAn index is searchable exactly when `left_max < nums[i] < right_min[i]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "right_min", values: ["2", "2", "∞"] },
            {
              kind: "vars",
              items: [
                { name: "left_max", value: "-∞" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: -1 passes both bounds",
          body:
            "Check `nums[0] = -1`: is `-∞ < -1`? yes. Is `-1 < 2`? yes. The chained comparison is `True`, so the `if` body will run.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 0: "active" } },
            { kind: "array", label: "right_min", values: ["2", "2", "∞"], states: { 0: "active" } },
            {
              kind: "calc",
              left: "-1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "and -1 > -∞, so both bounds hold",
            },
          ],
        },
        {
          title: "count = 1",
          body: "The condition fired, so `count += 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "left_max = max(-∞, -1) = -1",
          body: "After the check, -1 becomes the largest value seen so far.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "-∞", op: "max", right: "-1", result: "-1" },
            { kind: "vars", items: [{ name: "left_max", value: "-1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: 5 is above the right bound",
          body:
            "For `nums[1] = 5`: `-1 < 5` holds, but `5 < right_min[1] = 2` fails. The `if` does not fire, so `count` stays 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 1: "active", 2: "compare" } },
            { kind: "array", label: "right_min", values: ["2", "2", "∞"], states: { 1: "active" } },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "5 is bigger than a value on its right",
            },
          ],
        },
        {
          title: "left_max = max(-1, 5) = 5",
          body: "The update runs even when the check fails, so `left_max` becomes 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "-1", op: "max", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "left_max", value: "5", state: "active" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 2 is below the left bound",
          body:
            "Last index: `left_max = 5` while `nums[2] = 2`, so `5 < 2` is false. Count stays 1 - the infinite right bound never comes into play.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 1: "compare", 2: "active" } },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "2 is not above everything on its left",
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only -1 passed both bounds. One right-to-left pass plus one left-to-right pass: O(n) time, O(n) space for the table.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep the prefix maxima that no later value has beaten yet - one pass, pop the dead ones.",
      time: "O(n)",
      space: "O(n) worst",
      pseudocode: [
        "stack, left_max = [], -inf",
        "for x in nums:",
        "    while stack and stack[-1] > x:",
        "        stack.pop()",
        "    if x > left_max:",
        "        stack.append(x)",
        "        left_max = x",
        "return len(stack)",
      ],
      code: `def binary_searchable(nums):
    stack, left_max = [], float("-inf")
    for x in nums:
        while stack and stack[-1] > x:
            stack.pop()
        if x > left_max:
            stack.append(x)
            left_max = x
    return len(stack)`,
      steps: [
        {
          title: "A stack of live candidates",
          body:
            "Treat every prefix maximum as a candidate. A candidate dies as soon as some value to its right is smaller than it - then it can never be guaranteed. The stack keeps the survivors in increasing order.\n\n`left_max` remembers the true maximum of everything seen, even after a value is popped.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2] },
            { kind: "stack", label: "candidates", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "left_max", value: "-∞" }] },
          ],
        },
        {
          title: "x = -1: prefix max → push",
          body: "`-1 > left_max(-∞)`, so -1 is a new prefix maximum: push it, then move `left_max` to -1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 0: "active" } },
            {
              kind: "stack",
              label: "candidates",
              items: [{ value: "-1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "left_max", value: "-1" }] },
          ],
        },
        {
          title: "x = 5: nothing to pop",
          body:
            "First the `while`: is `stack[-1] = -1` greater than 5? No - so 5 disqualifies no candidate and the loop stops at once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 0: "compare", 1: "active" } },
            { kind: "stack", label: "candidates", items: [{ value: "-1" }], topLabel: "top" },
            { kind: "calc", left: "-1", op: ">", right: "5", result: "False" },
          ],
        },
        {
          title: "5 is a prefix max → push",
          body:
            "`5 > left_max(-1)`, so push 5 and set `left_max = 5`. The stack stays increasing from bottom to top: `[-1, 5]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 1: "active" } },
            {
              kind: "stack",
              label: "candidates",
              items: [{ value: "-1" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "left_max", value: "5" }] },
          ],
        },
        {
          title: "x = 2: pop 5",
          body:
            "`stack[-1] = 5 > 2`, so 5 is popped: 2 sits to its right and is smaller, so 5 can never be guaranteed. The new top is -1, and `-1 > 2` is false - the loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [-1, 5, 2], states: { 1: "out", 2: "active" } },
            { kind: "stack", label: "candidates", items: [{ value: "-1" }], topLabel: "top" },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "5 dies because 2 is on its right",
            },
          ],
        },
        {
          title: "2 is not a prefix max → no push",
          body:
            "Popping 5 did not change `left_max` - it is still 5. Since `2 > 5` is false, 2 is not a prefix maximum and is not pushed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "candidates", items: [{ value: "-1" }], topLabel: "top" },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "2 never becomes a prefix max",
            },
            { kind: "vars", items: [{ name: "left_max", value: "5" }] },
          ],
        },
        {
          title: "Return len(stack) = 1",
          body:
            "Every survivor is exactly a value with nothing smaller on its right and nothing bigger on its left - binary searchable. The stack holds just -1, so the answer is 1.\n\nOne pass, O(n) time; the stack holds at most n candidates worst case.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 5, 2],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "stack", label: "candidates", items: [{ value: "-1", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "1", sub: "one pass with a monotonic stack" },
          ],
        },
      ],
    },
  ],
};
