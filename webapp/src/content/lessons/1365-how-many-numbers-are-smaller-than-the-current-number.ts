import type { Lesson } from "../../lib/types";

export const howManyNumbersAreSmallerThanTheCurrentNumber: Lesson = {
  question: 1365,
  statement:
    "Given an array `nums`, return an array `result` where `result[i]` is the number of elements in `nums` that are strictly smaller than `nums[i]`.",
  example: {
    input: "nums = [8,1,2,2,3]",
    output: "[4,0,1,1,3]",
    explanation:
      "8 has four smaller values (1, 2, 2, 3); 1 has none; each 2 has one (1); 3 has three (1, 2, 2).",
  },
  tags: ["Array", "Hash Table", "Sorting", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every number, scan the whole array and count the values below it.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    count = 0",
        "    for j in range(n):",
        "        if nums[j] < nums[i]:",
        "            count += 1",
        "    result.append(count)",
        "return result",
      ],
      code: `def smaller_numbers_than_current(nums):
    result = []
    for i in range(len(nums)):
        count = 0
        for j in range(len(nums)):
            if nums[j] < nums[i]:
                count += 1
        result.append(count)
    return result`,
      steps: [
        {
          title: "Outer loop starts at i = 0",
          body:
            "We answer the question one index at a time: for `nums[i]`, how many entries are strictly smaller? Start with `i = 0`, whose value is 8.\n\n`result` will collect one count per index.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Reset the counter: count = 0",
          body:
            "Each `i` gets a fresh counter. Nothing has been found smaller than 8 yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "j = 0: is 8 < 8?",
          body:
            "The inner loop starts at `j = 0` - the same cell as `i`. Compute `nums[j] < nums[i]`, so `8 < 8`.\n\nEqual is not smaller: the test is False and `count` does not move.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "<", right: "8", result: "False" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "j = 1: 1 < 8 → count = 1",
          body:
            "Advance `j` to 1: `nums[1] = 1`. Now `1 < 8` is True, so the counter grows: `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "8", result: "True" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "The rest of the scan: count reaches 4",
          body:
            "The remaining comparisons for `i = 0` are `2 < 8`, `2 < 8` and `3 < 8` - all True. `count` climbs 2 → 3 → 4.\n\nNothing in the array is bigger than 8, so 8 has exactly four smaller values.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j = 2", value: "2 < 8 → yes" },
                { name: "j = 3", value: "2 < 8 → yes" },
                { name: "j = 4", value: "3 < 8 → yes" },
                { name: "count", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 4 → result = [4]",
          body:
            "The inner loop is exhausted, so the outer loop stores the count: `result.append(4)`. Then `i` advances to 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[4]", state: "new" }] },
          ],
        },
        {
          title: "i = 1: the minimum scores 0",
          body:
            "For `nums[1] = 1`, every comparison `x < 1` is False - 1 is the smallest value in the array. `count` stays 0, so `result` becomes `[4, 0]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "result", value: "[4, 0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: only 1 is smaller than 2",
          body:
            "`nums[2] = 2`. Comparing with every entry, the only True test is `1 < 2`.\n\n`count = 1` → `result = [4, 0, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "muted", 1: "found", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "result", value: "[4, 0, 1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: the second 2 scores 1",
          body:
            "`nums[3]` is another 2. Only 1 is below it, so `count = 1` again → `result = [4, 0, 1, 1]`.\n\nEqual values never count each other: the comparison is strict `<`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "active", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "result", value: "[4, 0, 1, 1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 1, 2, 2 are smaller than 3",
          body:
            "`nums[4] = 3`: three entries are below it, so `count = 3` → `result = [4, 0, 1, 1, 3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "3" },
                { name: "result", value: "[4, 0, 1, 1, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 0, 1, 1, 3]",
          body:
            "Every index was compared with every index - n × n = 25 checks for five numbers. Correct, but the nested loop is the bottleneck.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 0, 1, 1, 3]",
              sub: "O(n²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-bisect",
      name: "Sort + binary search",
      tagline: "Sort once; the first position of x is exactly the number of values smaller than x.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sorted_nums = sorted(nums)",
        "result = []",
        "for x in nums:",
        "    pos = bisect_left(sorted_nums, x)",
        "    result.append(pos)",
        "return result",
      ],
      code: `from bisect import bisect_left
def smaller_numbers_than_current(nums):
    sorted_nums = sorted(nums)
    result = []
    for x in nums:
        pos = bisect_left(sorted_nums, x)
        result.append(pos)
    return result`,
      steps: [
        {
          title: "Sort a copy: [1, 2, 2, 3, 8]",
          body:
            "In sorted order every value smaller than `x` sits to the left of `x`. So the index of `x`'s first occurrence is exactly the number of smaller values.\n\n`bisect_left` returns that first index.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [8, 1, 2, 2, 3] },
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              caption: "sorted copy - positions 0..4",
            },
          ],
        },
        {
          title: "x = 8: probe the middle",
          body:
            "Binary search keeps a window `[lo, hi]`. First probe: `mid = 2`, and `sorted_nums[2] = 2`.\n\nCompute `2 < 8` → True: everything at or left of mid is too small, so `lo` jumps to 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              states: { 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 4, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "8", result: "True" },
          ],
        },
        {
          title: "Keep narrowing → lands on index 4",
          body:
            "Next probe `mid = 3`: `3 < 8` → `lo = 4`. Then `mid = 4`: `8 < 8` is False → `hi = 4`. Now `lo == hi`, so we stop.\n\nThe first slot holding a value ≥ 8 is index 4 - exactly the count of smaller values.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
              pointers: [
                { name: "lo", index: 4, tone: "mint" },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pos", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Append → result = [4]",
          body:
            "`result.append(pos)` stores 4 for the first element. Then `x` moves to the next value, 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[4]", state: "new" }] },
          ],
        },
        {
          title: "x = 1: lands on index 0",
          body:
            "`bisect_left` searches for the first value ≥ 1. Every probe sees a value ≥ 1, so `hi` keeps moving left until `lo == hi == 0`: `pos = 0` → `result = [4, 0]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "lo", index: 0, tone: "mint" },
                { name: "hi", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "result", value: "[4, 0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 2: lands on index 1",
          body:
            "The first value ≥ 2 is at index 1. `pos = 1` → `result = [4, 0, 1]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              states: { 0: "out", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[4, 0, 1]", state: "new" }] },
          ],
        },
        {
          title: "x = 2 again: still index 1",
          body:
            "Both 2s are identical values. `bisect_left` always stops at the FIRST one, so the second 2 gets the same count: 1.\n\n`result = [4, 0, 1, 1]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              states: { 0: "out", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[4, 0, 1, 1]", state: "new" }] },
          ],
        },
        {
          title: "x = 3: lands on index 3",
          body:
            "The first value ≥ 3 is at index 3 (1, 2, 2 sit before it). `pos = 3` → `result = [4, 0, 1, 1, 3]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted_nums",
              values: [1, 2, 2, 3, 8],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "muted" },
              pointers: [{ name: "pos", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[4, 0, 1, 1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Return [4, 0, 1, 1, 3]",
          body:
            "One O(n log n) sort plus n binary searches of O(log n) each. No nested scan - but counting can do even better when the values are small.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 0, 1, 1, 3]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "counting-prefix",
      name: "Counting + prefix sums",
      tagline: "Count each value once, then a prefix pass turns frequencies into “how many are below v”.",
      time: "O(n + m)",
      space: "O(m)",
      pseudocode: [
        "max_val = max(nums)",
        "freq = [0] * (max_val + 1)",
        "for x in nums:",
        "    freq[x] += 1",
        "smaller = [0] * (max_val + 1)",
        "for v in range(1, max_val + 1):",
        "    smaller[v] = smaller[v - 1] + freq[v - 1]",
        "return [smaller[x] for x in nums]",
      ],
      code: `def smaller_numbers_than_current(nums):
    max_val = max(nums)
    freq = [0] * (max_val + 1)
    for x in nums:
        freq[x] += 1
    smaller = [0] * (max_val + 1)
    for v in range(1, max_val + 1):
        smaller[v] = smaller[v - 1] + freq[v - 1]
    return [smaller[x] for x in nums]`,
      steps: [
        {
          title: "Count how often each value appears",
          body:
            "`max(nums) = 8`, so `freq` has 9 slots indexed 0..8. Walk `nums` once and increment `freq[x]`.\n\nNow `freq[v]` tells how many entries equal v.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "freq",
              values: [0, 1, 2, 1, 0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "found", 2: "found", 3: "found", 8: "found" },
              caption: "freq[v] = how many times v appears",
            },
          ],
        },
        {
          title: "Prefix pass: smaller[1] = 0",
          body:
            "`smaller[v]` will mean “how many values are below v”. By definition `smaller[0] = 0`, and each next slot adds the frequency just passed: `smaller[v] = smaller[v-1] + freq[v-1]`.\n\nAt v = 1: `0 + 0 = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 1, 2, 1, 0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "compare" },
              pointers: [{ name: "v", index: 1 }],
            },
            { kind: "calc", label: "smaller[1]", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "smaller[2] = smaller[1] + freq[1] = 1",
          body:
            "One value (the 1) sits below 2, so `smaller[2] = 0 + 1 = 1`. The table so far: `[0, 0, 1, ...]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 1, 2, 1, 0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "compare" },
              pointers: [{ name: "v", index: 2 }],
            },
            {
              kind: "array",
              label: "smaller",
              values: [0, 0, 1, "·", "·", "·", "·", "·", "·"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "smaller[2]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Finish the table: smaller[8] = 4",
          body:
            "The loop keeps going: `smaller[3] = 1 + 2 = 3`, `smaller[4] = 3 + 1 = 4`, and after that `freq` is 0 all the way to 8, so every slot stays 4 - including `smaller[8]`.\n\nThe table is now a lookup: `smaller[x]` is the answer for x.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "smaller",
              values: [0, 0, 1, 3, 4, 4, 4, 4, 4],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 3: "found", 4: "found", 8: "found" },
              caption: "smaller[v] = how many values are below v",
            },
          ],
        },
        {
          title: "Look up every x in the table",
          body:
            "Map each element through the table: `8 → 4`, `1 → 0`, `2 → 1`, `2 → 1`, `3 → 3`.\n\nNo comparisons at all - just n array reads.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [8, 1, 2, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "hash",
              label: "smaller[x]",
              entries: [
                { key: "8", value: "4" },
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "found" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 0, 1, 1, 3]",
          body:
            "Counting pass O(n), prefix pass O(m), lookup pass O(n) - linear, with m = max(nums). This only wins because the values are small; with huge values the sort approach is the safer choice.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[4, 0, 1, 1, 3]",
              sub: "O(n + m) time · O(m) space",
            },
          ],
        },
      ],
    },
  ],
};
