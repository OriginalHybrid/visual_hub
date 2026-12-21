import type { Lesson } from "../../lib/types";

export const threeSumSmaller: Lesson = {
  question: 259,
  statement:
    "Given an integer array `nums` and an integer `target`, count the index triplets `i < j < k` such that `nums[i] + nums[j] + nums[k] < target`. Return the number of such triplets.",
  example: {
    input: "nums = [-2, 0, 1, 3], target = 2",
    output: "2",
    explanation:
      "(-2) + 0 + 1 = -1 and (-2) + 0 + 3 = 1 are below 2; the other two triplets sum to 2 and 4.",
  },
  tags: ["Array", "Two Pointers", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Three nested loops",
      tagline: "Enumerate every triplet and count the ones whose sum beats the target.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n - 2):",
        "    for j in range(i + 1, n - 1):",
        "        for k in range(j + 1, n):",
        "            total = nums[i] + nums[j] + nums[k]",
        "            if total < target:",
        "                count += 1",
        "return count",
      ],
      code: `def three_sum_smaller(nums, target):
    n = len(nums)
    count = 0
    for i in range(n - 2):
        for j in range(i + 1, n - 1):
            for k in range(j + 1, n):
                total = nums[i] + nums[j] + nums[k]
                if total < target:
                    count += 1
    return count`,
      steps: [
        {
          title: "Three loops, every triplet",
          body:
            "A triplet is three indices in increasing order, so `i < j < k` is enumerated exactly once by three nested loops.\n\nWith `n = 4` there are C(4,3) = 4 triplets to check. `count` starts at 0 and `target = 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "count", value: "0" },
                { name: "triplets to check", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Sum the first triplet",
          body:
            "Add the values under the three pointers: `-2 + 0 + 1 = -1`.\n\nNothing is compared yet - the sum comes first.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "-2 + 0 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "-2 + 0", op: "+", right: "1", result: "-1" },
          ],
        },
        {
          title: "-1 < 2 → count it",
          body:
            "The test `total < target` passes, so this triplet is valid and `count` becomes 1.\n\nThe three cells turn green: they contributed to the answer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-2 + 0",
              op: "+",
              right: "1",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < 2 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Next triplet: k = 3",
          body:
            "`k` advances to 3 while `i` and `j` stay put, so the triplet is now `(-2, 0, 3)`.\n\nCompute: `-2 + 0 + 3 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "-2 + 0 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "-2 + 0", op: "+", right: "3", result: "1" },
          ],
        },
        {
          title: "1 < 2 → count = 2",
          body:
            "Again smaller than the target, so `count` grows to 2.\n\nTwo valid triplets so far: `(-2, 0, 1)` and `(-2, 0, 3)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "found", 1: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "-2 + 0",
              op: "+",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 2 → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 2, k = 3",
          body:
            "The inner loop moves `j` to 2 - `k` has no more room. The triplet is `(-2, 1, 3)`.\n\nCompute: `-2 + 1 + 3 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-2 + 1", op: "+", right: "3", result: "2" },
          ],
        },
        {
          title: "2 is not smaller → skip",
          body:
            "`2 < 2` is false - equal is not enough. `count` stays 2 and nothing is recorded.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 2: "active", 3: "active" },
            },
            {
              kind: "calc",
              left: "-2 + 1",
              op: "+",
              right: "3",
              result: "2",
              verdict: "too-big",
              verdictText: "2 ≥ 2 → no count",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "action", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1 → last triplet",
          body:
            "`i` advances and the final triplet is `(0, 1, 3)`.\n\nCompute: `0 + 1 + 3 = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 1: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "4 is not smaller → skip",
          body:
            "`4 < 2` is false, so `count` stays 2 and every loop is now exhausted.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 ≥ 2 → no count",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "All four triplets were checked and exactly two had a sum below the target.\n\nCorrect - but the work grows like n³: doubling the array multiplies the checks by eight.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "(-2, 0, 1) and (-2, 0, 3)" },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Fix a pair, then binary search the sorted suffix for how many third values are small enough.",
      time: "O(n² log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "count = 0",
        "for i in range(n - 2):",
        "    for j in range(i + 1, n - 1):",
        "        limit = target - nums[i] - nums[j]",
        "        k = bisect_left(nums, limit, j + 1)",
        "        count += k - j - 1",
        "return count",
      ],
      code: `import bisect
def three_sum_smaller(nums, target):
    nums.sort()
    n = len(nums)
    count = 0
    for i in range(n - 2):
        for j in range(i + 1, n - 1):
            limit = target - nums[i] - nums[j]
            k = bisect.bisect_left(nums, limit, j + 1)
            count += k - j - 1
    return count`,
      steps: [
        {
          title: "Sort once",
          body:
            "After sorting, all values below a threshold form one contiguous prefix. That turns “how many k make this triplet small?” into “where is the first value ≥ limit?” - one binary search.\n\nSorted: `[-2, 0, 1, 3]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [-2, 0, 1, 3] },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "Pair (0, 1): compute the limit",
          body:
            "For a fixed pair `(i, j)` a triplet is valid exactly when `nums[k] < target - nums[i] - nums[j]`.\n\nSo first compute the limit: `2 - (-2) - 0 = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "limit = target − nums[i] − nums[j]", left: "2 − (-2)", op: "−", right: "0", result: "4" },
          ],
        },
        {
          title: "Binary search 4 in the suffix",
          body:
            "Search only the part after `j`: indices 2..3 hold `[1, 3]`. Both are below 4, so the first value ≥ 4 would sit past the end: `k = 4`.\n\nThat means all 2 values in the suffix qualify.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              window: { from: 2, to: 3 },
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "4" },
                { name: "k = first index ≥ 4", value: "4 (past the end)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count k − j − 1",
          body:
            "The valid k values are exactly the indices `j+1 … k-1`, so their number is `k - j - 1 = 4 - 1 - 1 = 2`.\n\nThose are the triplets `(-2, 0, 1)` and `(-2, 0, 3)`; `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "new triplets", left: "4 − 1", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "0 + 2 = 2", state: "found" }] },
          ],
        },
        {
          title: "Pair (0, 2): limit = 3",
          body:
            "Next pair: `i = 0`, `j = 2`. Compute `limit = 2 - (-2) - 1 = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "limit = target − nums[i] − nums[j]", left: "2 − (-2)", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Search 3 in [3] → k = 3",
          body:
            "The suffix is just `nums[3] = 3`. It is not below 3, so the insertion point is `k = 3` and zero values qualify.\n\n`count += 3 - 2 - 1 = 0` - no triplet starts with `(-2, 1)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              window: { from: 3, to: 3 },
              states: { 0: "active", 2: "active", 3: "compare" },
            },
            { kind: "calc", label: "new triplets", left: "3 − 2", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Pair (1, 2): limit = 1",
          body:
            "Last pair: `i = 1`, `j = 2`. Compute `limit = 2 - 0 - 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "limit = target − nums[i] − nums[j]", left: "2 − 0", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Search 1 in [3] → k = 3",
          body:
            "`nums[3] = 3` is not below 1, so again `k = 3` and `count += 3 - 2 - 1 = 0`.\n\nNo pair after index 1 can reach a small enough k.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              window: { from: 3, to: 3 },
              states: { 1: "active", 2: "active", 3: "compare" },
            },
            { kind: "calc", label: "new triplets", left: "3 − 2", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "The sort costs O(n log n), then each of the ~n²/2 pairs does one O(log n) search: O(n² log n) overall - better than brute force, but the two-pointer version removes the log.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n² log n) time · O(1) extra space" }],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Fix the largest element, then squeeze i and j together - one comparison can count many triplets at once.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "count = 0",
        "for k in range(2, n):",
        "    i, j = 0, k - 1",
        "    while i < j:",
        "        total = nums[i] + nums[j] + nums[k]",
        "        if total < target:",
        "            count += j - i",
        "            i += 1",
        "        else:",
        "            j -= 1",
        "return count",
      ],
      code: `def three_sum_smaller(nums, target):
    nums.sort()
    n = len(nums)
    count = 0
    for k in range(2, n):
        i, j = 0, k - 1
        while i < j:
            total = nums[i] + nums[j] + nums[k]
            if total < target:
                count += j - i
                i += 1
            else:
                j -= 1
    return count`,
      steps: [
        {
          title: "Fix k, open the widest pair",
          body:
            "Different strategy: fix the largest element of the triplet as `nums[k]`, then find pairs `i < j < k`. Sorted order lets `i` and `j` squeeze inward.\n\nStart with `k = 2` - the smallest k with two elements before it - and the widest pair `i = 0`, `j = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute: -2 + 0 + 1",
          body:
            "Add the three cells: `-2 + 0 + 1 = -1`.\n\nStill nothing decided - just the sum.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "-2 + 0 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "-2 + 0", op: "+", right: "1", result: "-1" },
          ],
        },
        {
          title: "-1 < 2 → add j − i triplets",
          body:
            "The sum is below the target. Because the array is sorted, every `m` with `i < m ≤ j` gives `nums[i] + nums[m] + nums[k] ≤ -1` - so all `j - i = 1` pairs count at once: `count = 1`.\n\n`i` then moves to 1 and the pointers meet, ending this k.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-2 + 0",
              op: "+",
              right: "1",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < 2 → count += j − i = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "i", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "k = 3 → new window",
          body: "`k` advances to 3, so the pair window is `[0, 2]`: `i = 0`, `j = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "muted", 2: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Compute: -2 + 1 + 3",
          body: "`-2 + 1 + 3 = 2`.\n\nNow compare against the target.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "-2 + 1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "-2 + 1", op: "+", right: "3", result: "2" },
          ],
        },
        {
          title: "2 ≥ 2 → shrink j",
          body:
            "The sum is not below the target. Since `j` is the largest of the pair, only a smaller `j` can lower the sum: `j` moves from 2 to 1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "compare", 2: "out", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-2 + 1",
              op: "+",
              right: "3",
              result: "2",
              verdict: "too-big",
              verdictText: "2 is not < 2 → j -= 1",
            },
          ],
        },
        {
          title: "Compute again: -2 + 0 + 3",
          body: "With `j = 1`: `-2 + 0 + 3 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "active", 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-2 + 0", op: "+", right: "3", result: "1" },
          ],
        },
        {
          title: "1 < 2 → count = 2",
          body:
            "Below the target again, so `count += j - i = 1 - 0 = 1` → 2.\n\n`i` moves to 1 and meets `j`, ending k = 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "found", 1: "found", 3: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-2 + 0",
              op: "+",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 2 → count += j − i = 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every k is done and `count` is 2.\n\nEach pointer moves only inward, so one k costs O(k) - the total is O(n²) with O(1) extra space.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, 0, 1, 3],
              states: { 0: "found", 1: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
