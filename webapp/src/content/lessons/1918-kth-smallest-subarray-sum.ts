import type { Lesson } from "../../lib/types";

export const kthSmallestSubarraySum: Lesson = {
  question: 1918,
  statement:
    "Given an integer array `nums` of positive integers and an integer `k`, return the k-th smallest sum among all non-empty contiguous subarrays of `nums`. Equal sums count separately: every subarray occupies its own rank.",
  example: {
    input: "nums = [2, 1, 3], k = 4",
    output: "3",
    explanation:
      "The six subarray sums are 2, 3, 6, 1, 4, 3. Sorted: 1, 2, 3, 3, 4, 6 - the 4th smallest is 3.",
  },
  tags: ["Array", "Binary Search", "Sliding Window", "Prefix Sum"],
  approaches: [
    {
      id: "enumerate-sort",
      name: "Enumerate + sort",
      tagline: "Collect every subarray sum, sort them, and pick the k-th.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "sums = []",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(i, n):",
        "        total += nums[j]",
        "        sums.append(total)",
        "sums.sort()",
        "return sums[k - 1]",
      ],
      code: `def kth_smallest_subarray_sum(nums, k):
    sums = []
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            sums.append(total)
    sums.sort()
    return sums[k - 1]`,
      steps: [
        {
          title: "Fix a start, extend right",
          body:
            "Every subarray is a window `[i..j]`. Pin `i = 0` and let `j` sweep right; `total` keeps the running sum of the window, so each extension costs one addition.\n\n`sums` starts empty - all six sums of [2, 1, 3] will land there.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "sums", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "j = 0: append 2",
          body:
            "`total = 0 + nums[0] = 2`, and the window [0..0] is a valid subarray, so 2 is appended.\n\n`sums = [2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "array", label: "sums", values: [2], states: { 0: "active" } },
          ],
        },
        {
          title: "j = 1: 2 + 1 = 3",
          body:
            "Extend the window to [0..1]: `total = 2 + 1 = 3`, then append it.\n\n`sums = [2, 3]` - two sums, each from a contiguous window.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "2 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "array", label: "sums", values: [2, 3], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "j = 2: 3 + 3 = 6",
          body:
            "The window is now the whole array [0..2]: `total = 3 + 3 = 6`.\n\n`sums = [2, 3, 6]`; `j` has reached the end, so `i` advances.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
              connectors: [{ from: 1, to: 2, label: "3 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "array",
              label: "sums",
              values: [2, 3, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "i = 1: restart at 1",
          body:
            "`total` resets to 0 and the window [1..1] gives `0 + 1 = 1`.\n\n`sums = [2, 3, 6, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "sums",
              values: [2, 3, 6, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
          ],
        },
        {
          title: "j = 2: 1 + 3 = 4",
          body:
            "Extend to [1..2]: `1 + 3 = 4`.\n\n`sums = [2, 3, 6, 1, 4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "array",
              label: "sums",
              values: [2, 3, 6, 1, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
            },
          ],
        },
        {
          title: "i = 2: the last window",
          body:
            "Only [2..2] is left: `total = 3`.\n\n`sums = [2, 3, 6, 1, 4, 3]` - exactly `n(n+1)/2 = 6` sums for n = 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "array",
              label: "sums",
              values: [2, 3, 6, 1, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
            },
            { kind: "vars", items: [{ name: "n(n+1)/2", value: "6" }] },
          ],
        },
        {
          title: "Sort all six sums",
          body:
            "`[2, 3, 6, 1, 4, 3]` sorted is `[1, 2, 3, 3, 4, 6]`. Equal sums stay as separate entries - each came from a different subarray.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sums (sorted)",
              values: [1, 2, 3, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "k = 4 → index 3",
          body:
            "Python is zero-based, so the k-th smallest is `sums[k - 1] = sums[3] = 3`.\n\nTwo different subarrays ([0..1] and [2..2]) both sum to 3 - either way the 4th smallest value is 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sums (sorted)",
              values: [1, 2, 3, 3, 4, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted" },
              pointers: [{ name: "k - 1", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "4th smallest of 6 subarray sums" },
          ],
        },
      ],
    },
    {
      id: "heap-merge",
      name: "Min-heap merge",
      tagline: "Each start index is a sorted chain of sums - merge the chains and pop k times.",
      time: "O(n + k log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(nums[i], i, i) for i in range(n)]",
        "heapify(heap)",
        "for _ in range(k - 1):",
        "    total, start, end = heappop(heap)",
        "    if end + 1 < n:",
        "        heappush(heap, (total + nums[end + 1], start, end + 1))",
        "return heap[0][0]",
      ],
      code: `import heapq
def kth_smallest_subarray_sum(nums, k):
    heap = [(nums[i], i, i) for i in range(len(nums))]
    heapq.heapify(heap)
    for _ in range(k - 1):
        total, start, end = heapq.heappop(heap)
        if end + 1 < len(nums):
            heapq.heappush(heap, (total + nums[end + 1], start, end + 1))
    return heap[0][0]`,
      steps: [
        {
          title: "Each start is a sorted chain",
          body:
            "For a fixed start `i`, extending the window only adds positive values, so the sums starting at `i` grow: 2 → 3 → 6, 1 → 4, 3.\n\nThe heap keeps the first (smallest) sum of every chain, so its top is always the next smallest subarray sum overall.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              caption: "positive values - sums only grow when a window extends",
            },
            {
              kind: "vars",
              items: [
                { name: "chain 0", value: "2 → 3 → 6" },
                { name: "chain 1", value: "1 → 4" },
                { name: "chain 2", value: "3" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "heapify: 1 rises to the top",
          body:
            "After `heapify`, the smallest entry sits at index 0: `(1, start 1, end 1)`. The other two are still there, just reordered.\n\nThe array below lists the heap contents with the top first - only the top is guaranteed to be the minimum.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "heap: (sum, start, end)",
              values: ["1 (1..1)", "2 (0..0)", "3 (2..2)"],
              states: { 0: "active" },
              caption: "top = index 0 = smallest sum",
            },
          ],
        },
        {
          title: "Pop #1: 1 from [1..1]",
          body:
            "The smallest sum is 1, from the window [1..1]. Pop it, then extend that window one step right and push the next sum of the chain: `1 + 3 = 4`.\n\nThe heap now holds 2, 3 and 4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 1: "active" },
              window: { from: 1, to: 1 },
              pointers: [{ name: "start", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "array",
              label: "heap after",
              values: ["2 (0..0)", "3 (2..2)", "4 (1..2)"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Pop #2: 2 from [0..0]",
          body:
            "Next smallest is 2 from [0..0]. Extend it: `2 + 1 = 3`, pushed as a new candidate.\n\nThere are now two 3s in the heap - they are different subarrays, so both stay.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "heap after",
              values: ["3 (0..1)", "4 (1..2)", "3 (2..2)"],
              states: { 0: "active", 2: "compare" },
            },
          ],
        },
        {
          title: "Pop #3: 3 from [0..1]",
          body:
            "The tie between the two 3s breaks on the start index: `(3, 0, 1)` is popped. Extending it gives `3 + 3 = 6`.\n\nHeap now: 3, 4, 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "array",
              label: "heap after",
              values: ["3 (2..2)", "4 (1..2)", "6 (0..2)"],
              states: { 0: "active", 2: "muted" },
            },
          ],
        },
        {
          title: "Three pops done → return top",
          body:
            "`k - 1 = 3` pops have happened, so the smallest sum still in the heap is the 4th smallest overall: `heap[0][0] = 3` from [2..2].\n\nNote the duplicate: the previous 3 was [0..1] and this 3 is [2..2] - equal values, separate ranks.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["3 (2..2)", "4 (1..2)", "6 (0..2)"],
              states: { 0: "found" },
              pointers: [{ name: "heap[0]", index: 0, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "the 4th smallest sum sits at the top" },
          ],
        },
      ],
    },
    {
      id: "binary-search-count",
      name: "Binary search + sliding window",
      tagline: "Guess a sum x, count subarrays with sum ≤ x in O(n), and narrow the range until k fits.",
      time: "O(n log(sum(nums)))",
      space: "O(1)",
      pseudocode: [
        "count(x) = number of subarrays with sum <= x:",
        "    curr = left = count = 0",
        "    for right in range(n):",
        "        curr += nums[right]",
        "        while curr > x:",
        "            curr -= nums[left]; left += 1",
        "        count += right - left + 1",
        "    return count",
        "lo, hi = min(nums), sum(nums)",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if count(mid) >= k: hi = mid - 1",
        "    else: lo = mid + 1",
        "return lo",
      ],
      code: `def kth_smallest_subarray_sum(nums, k):
    def count_at_most(x):
        count = curr = left = 0
        for right in range(len(nums)):
            curr += nums[right]
            while curr > x:
                curr -= nums[left]
                left += 1
            count += right - left + 1
        return count
    left, right = min(nums), sum(nums)
    while left <= right:
        mid = left + (right - left) // 2
        if count_at_most(mid) >= k:
            right = mid - 1
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "The answer lies in [min, sum]",
          body:
            "No subarray sum can be smaller than `min(nums) = 1` or larger than the sum of everything = 6. Binary search that range: `mid = (1 + 6) // 2 = 3`.\n\nFor a candidate x we count how many subarray sums are ≤ x. If that count is at least k, the answer is ≤ x.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [2, 1, 3] },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "6" },
                { name: "mid", value: "3", state: "active" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "right = 0: window [0..0]",
          body:
            "`curr = 0 + 2 = 2`, which is ≤ 3, so the window [0..0] stays valid. Every subarray ending at `right` and starting anywhere in [left..right] is counted: `right - left + 1 = 1`.\n\n`count = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2" },
                { name: "count", value: "1", state: "new" },
                { name: "x", value: "3" },
              ],
            },
          ],
        },
        {
          title: "right = 1: 2 + 1 = 3 ≤ 3",
          body:
            "Add the next value: `curr = 2 + 1 = 3`. Still ≤ x, so no shrinking. The new subarrays ending at 1 are [0..1] and [1..1]: `count += 2`.\n\n`count = 1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "≤ x = 3 → window valid",
            },
            { kind: "vars", items: [{ name: "count", value: "1 + 2 = 3", state: "new" }] },
          ],
        },
        {
          title: "right = 2: 3 + 3 = 6 > 3",
          body:
            "Add 3: `curr = 3 + 3 = 6`, which is now **greater** than x = 3. The window [0..2] is too big, so the while loop must shrink it from the left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "active", 1: "active", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > x = 3",
            },
          ],
        },
        {
          title: "Shrink until it fits",
          body:
            "Drop the leftmost value and move `left` right: `6 - 2 = 4`, still > 3 → `4 - 1 = 3`, now ≤ 3. `left` ends at 2.\n\nEach drop removes subarrays that start before `left` - exactly the ones that were too big.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              window: { from: 2, to: 2 },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "still > 3",
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "≤ 3 → stop shrinking",
            },
          ],
        },
        {
          title: "Count the final window",
          body:
            "The window [2..2] is valid, so every subarray ending at 2 that starts in [2..2] is counted: `count += 2 - 2 + 1 = 1`.\n\n`count(3) = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              window: { from: 2, to: 2 },
            },
            { kind: "vars", items: [{ name: "count(3)", value: "3 + 1 = 4", state: "new" }] },
          ],
        },
        {
          title: "count(3) = 4 ≥ k → hi = 2",
          body:
            "At least k = 4 subarray sums are ≤ 3, so 3 is a valid upper bound - but maybe something smaller also works. Set `hi = mid - 1 = 2`.\n\nThe search range becomes [1, 2].",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "count(3)", value: "4" },
                { name: "k", value: "4" },
                { name: "decision", value: "4 ≥ 4 → hi = 2", state: "active" },
                { name: "new range", value: "[1, 2]" },
              ],
            },
          ],
        },
        {
          title: "mid = 1: only 1 sum fits → lo = 2",
          body:
            "With x = 1 only the subarray [1] has sum ≤ 1, so `count(1) = 1 < 4`. Too few - the answer must be larger than 1, so `lo = mid + 1 = 2`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "out", 1: "found", 2: "out" },
              caption: "the only window with sum ≤ 1",
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "1" },
                { name: "count(1)", value: "1" },
                { name: "decision", value: "1 < 4 → lo = 2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = 2: two sums fit → lo = 3",
          body:
            "With x = 2 the fitting subarrays are [2] and [1]: `count(2) = 2 < 4` again. `lo = 2 + 1 = 3`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "2" },
                { name: "count(2)", value: "2" },
                { name: "decision", value: "2 < 4 → lo = 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "lo = 3 > hi = 2 → return 3",
          body:
            "The range is empty: every value below 3 had fewer than k sums, and 3 has at least k. `lo` converged on the smallest valid x.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "found" },
                { name: "hi", value: "2", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "smallest x with count(x) ≥ k" },
          ],
        },
      ],
    },
  ],
};
