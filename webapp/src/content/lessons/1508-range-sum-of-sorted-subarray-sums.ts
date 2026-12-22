import type { Lesson } from "../../lib/types";

export const rangeSumOfSortedSubarraySums: Lesson = {
  question: 1508,
  statement:
    "Given an array `nums` of `n` positive integers, take every non-empty contiguous subarray sum and sort them in non-decreasing order. Return the sum of positions `left` through `right` (1-indexed, inclusive) of that sorted list, modulo `10^9 + 7`.",
  example: {
    input: "nums = [1, 2, 3, 4], n = 4, left = 1, right = 5",
    output: "13",
    explanation:
      "All 10 subarray sums sorted are [1, 2, 3, 3, 4, 5, 6, 7, 9, 10]; positions 1..5 add up to 1 + 2 + 3 + 3 + 4 = 13.",
  },
  tags: ["Array", "Binary Search", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Generate every subarray sum, sort the whole list, slice the requested range.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "sums = []",
        "for i from 0 to n-1:",
        "    total = 0",
        "    for j from i to n-1:",
        "        total += nums[j]",
        "        sums.append(total)",
        "sort sums",
        "return sum(sums[left-1 .. right-1])",
      ],
      code: `def range_sum(nums, n, left, right):
    sums = []
    for i in range(n):
        total = 0
        for j in range(i, n):
            total += nums[j]
            sums.append(total)
    sums.sort()
    return sum(sums[left - 1:right])`,
      steps: [
        {
          title: "Pin i = 0 and reset total",
          body:
            "Every contiguous subarray is a start `i` plus an end `j >= i`. Fix `i = 0`: `total` restarts at 0 and the inner loop extends it one element at a time.\n\nWith `n = 4` there are 4 + 3 + 2 + 1 = 10 subarrays to collect.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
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
          title: "Extend j: 1, 3, 6, 10",
          body:
            "For `j = 0..3` add `nums[j]` to `total` and append it: 1, then 1 + 2 = 3, then 3 + 3 = 6, then 6 + 4 = 10.\n\nThose are exactly the four subarrays that start at index 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 0, to: 3 },
              states: { 0: "active" },
            },
            { kind: "array", label: "sums", values: [1, 3, 6, 10] },
            { kind: "calc", label: "last append", left: "6", op: "+", right: "4", result: "10" },
          ],
        },
        {
          title: "i = 1 · append 2, 5, 9",
          body:
            "Advance the start and reset `total`. From index 1 the running sums are 2, 2 + 3 = 5, 5 + 4 = 9.\n\nThe earlier sums stay put - this run only appends.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "sums",
              values: [1, 3, 6, 10, 2, 5, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "active" },
            },
          ],
        },
        {
          title: "i = 2 and i = 3 finish",
          body:
            "From index 2: 3, then 3 + 4 = 7. From index 3: just 4. All ten sums are collected.\n\nThe list is still unsorted - the next line fixes exactly that.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "sums",
              values: [1, 3, 6, 10, 2, 5, 9, 3, 7, 4],
              states: { 7: "active", 8: "active", 9: "active" },
            },
            { kind: "vars", items: [{ name: "collected", value: "10" }] },
          ],
        },
        {
          title: "Sort the ten sums",
          body:
            "After sorting: [1, 2, 3, 3, 4, 5, 6, 7, 9, 10]. Equal sums stay adjacent and the numbers grow to the right.\n\nNow positions `left` to `right` - still 1-indexed - select one contiguous slice.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted sums",
              values: [1, 2, 3, 3, 4, 5, 6, 7, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              caption: "the small number under each cell is its 1-indexed position",
            },
          ],
        },
        {
          title: "Add positions 1..5",
          body:
            "`left = 1` and `right = 5` map to the Python slice `sums[0:5]`: 1 + 2 + 3 + 3 + 4 = 13.\n\nNo modulo needed here - 13 is far below 10^9 + 7.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted sums",
              values: [1, 2, 3, 3, 4, 5, 6, 7, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
              },
            },
            { kind: "calc", left: "1+2+3+3", op: "+", right: "4", result: "13" },
            { kind: "answer", label: "return", value: "13", sub: "positions 1..5 of the sorted sums" },
          ],
        },
      ],
    },
    {
      id: "min-heap-merge",
      name: "Min-heap merge",
      tagline: "Each start index is a sorted stream of sums; a heap merges them lazily.",
      time: "O(right log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(nums[i], i) for i in 0..n-1]",
        "heapify(heap)            # smallest sum on top",
        "ans = 0",
        "for k from 1 to right:",
        "    total, end = heappop(heap)",
        "    if k >= left: ans = (ans + total) % MOD",
        "    if end + 1 < n:",
        "        heappush(heap, (total + nums[end+1], end+1))",
        "return ans",
      ],
      code: `import heapq

def range_sum(nums, n, left, right):
    MOD = 10**9 + 7
    heap = [(x, i) for i, x in enumerate(nums)]
    heapq.heapify(heap)
    ans = 0
    for k in range(1, right + 1):
        total, end = heapq.heappop(heap)
        if k >= left:
            ans = (ans + total) % MOD
        if end + 1 < n:
            heapq.heappush(heap, (total + nums[end + 1], end + 1))
    return ans`,
      steps: [
        {
          title: "One heap entry per start",
          body:
            "Instead of materializing all 10 sums, treat each start index as a sorted stream: `nums[i]`, `nums[i] + nums[i+1]`, ... . Push every `(nums[i], i)` into a min-heap.\n\nThe heap top is always the smallest sum not yet emitted - a lazy merge of all n streams.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            {
              kind: "array",
              label: "heap · smallest on top",
              values: [1, 2, 3, 4],
              caption: "one entry per start: (sum, last index)",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Pop k = 1: sum 1",
          body:
            "Pop 1 - the subarray [1]. Position 1 lies inside [left, right] = [1, 5], so `ans = 1`.\n\nPush its extension [1, 2] = 1 + 2 = 3 back into the heap.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap · smallest on top", values: [2, 3, 3, 4] },
            { kind: "calc", label: "extend to [1, 2]", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "ans", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop k = 2: sum 2",
          body:
            "Pop 2 - the subarray [2]. `ans = 1 + 2 = 3`, then push [2, 3] = 2 + 3 = 5.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap · smallest on top", values: [3, 3, 4, 5] },
            { kind: "calc", label: "extend to [2, 3]", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "ans", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop k = 3: sum 3",
          body:
            "Pop 3 - the subarray [1, 2]. `ans = 3 + 3 = 6`, then push [1, 2, 3] = 3 + 3 = 6.\n\nA sum of 3 appears twice in the sorted list - the heap handles duplicates naturally.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap · smallest on top", values: [3, 4, 5, 6] },
            { kind: "calc", label: "extend to [1, 2, 3]", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "ans", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop k = 4: sum 3 again",
          body:
            "Pop 3 - this time the subarray [3]. `ans = 6 + 3 = 9`, then push [3, 4] = 3 + 4 = 7.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap · smallest on top", values: [4, 5, 6, 7] },
            { kind: "calc", label: "extend to [3, 4]", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "ans", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop k = 5: sum 4",
          body:
            "Pop 4 - the subarray [4]. `ans = 9 + 4 = 13`. Its end index is 3, the last one, so nothing can be pushed.\n\nWe only ever generated the first `right = 5` sums - the other five were never built.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "heap · smallest on top", values: [5, 6, 7] },
            { kind: "calc", label: "add to ans", left: "9", op: "+", right: "4", result: "13", verdict: "match", verdictText: "the fifth sum" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "ans", value: "13", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return ans",
          body:
            "Every popped sum in positions 1..5 was added: 1 + 2 + 3 + 3 + 4 = 13.\n\nOnly `right` pops happen, each O(log n): this scales far better than sorting n² sums.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "13", sub: "O(right log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-sliding-window",
      name: "Binary search + sliding window",
      tagline: "Count and sum how many subarray sums are ≤ T, then binary search T for each prefix.",
      time: "O(n log(sum(nums)))",
      space: "O(1)",
      pseudocode: [
        "# F(k) = sum of the k smallest subarray sums",
        "leq(t):                  # sliding window over nums",
        "    window [i..j] keeps its sum <= t",
        "    count += j - i + 1;  total += running sum",
        "first_k(k):",
        "    lo, hi = min(nums), sum(nums)",
        "    while lo < hi:",
        "        mid = (lo + hi) // 2",
        "        if leq(mid).count >= k: hi = mid",
        "        else: lo = mid + 1",
        "    count, total = leq(lo)",
        "    return total - lo * (count - k)",
        "return (first_k(right) - first_k(left - 1)) % MOD",
      ],
      code: `def range_sum(nums, n, left, right):
    MOD = 10**9 + 7

    def leq(t):                  # (count, total) of subarray sums <= t
        cnt = tot = win = run = i = 0
        for j, x in enumerate(nums):
            win += x
            run += x * (j - i + 1)
            while win > t:
                run -= win
                win -= nums[i]
                i += 1
            cnt += j - i + 1
            tot += run
        return cnt, tot

    def first_k(k):              # sum of the k smallest sums
        lo, hi = min(nums), sum(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if leq(mid)[0] >= k: hi = mid
            else: lo = mid + 1
        cnt, tot = leq(lo)
        return tot - lo * (cnt - k)

    return (first_k(right) - first_k(left - 1)) % MOD`,
      steps: [
        {
          title: "Answer = F(right) − F(left−1)",
          body:
            "Let `F(k)` be the sum of the `k` smallest subarray sums. Then the requested range is just `F(right) - F(left - 1)`.\n\nHere that is `F(5) - F(0)`: positions 1..5 minus the empty prefix. The hard part is `F`, and it never lists a single sum.",
          pseudoLine: 1,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "sorted sums",
              values: [1, 2, 3, 3, 4, 5, 6, 7, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "F(5) covers the highlighted prefix, F(0) is empty",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Probe mid = (1 + 10) // 2 = 5",
          body:
            "`F(k)` is computed by binary searching a value `T`: the smallest value whose `leq(T)` count reaches `k`. Every subarray sum lies between `min(nums) = 1` and `sum(nums) = 10`, so `lo = 1`, `hi = 10`.\n\nSearching on values works because the sums are too many to list, but the value range is tiny and countable.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "mid", left: "1 + 10", op: "//", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "10" },
                { name: "mid", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count sums ≤ 5: sliding window",
          body:
            "Grow a window over `nums`; whenever its sum exceeds 5, shrink from the left. Each end `j` then contributes `j - i + 1` sums - one per start still inside the window.\n\nj = 0 → 1; j = 1 → 2; j = 2 → window [2, 3] → 2; j = 3 → window [4] → 1. Total `count = 6`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 1, to: 2 },
              states: { 1: "active", 2: "active" },
              caption: "the window when j = 2: 2 + 3 = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "1" },
                { name: "j = 1", value: "2" },
                { name: "j = 2", value: "2" },
                { name: "j = 3", value: "1" },
                { name: "count", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "6 ≥ 5 → hi = 5",
          body:
            "Six sums are ≤ 5, at least the five we need, so the threshold is 5 or below: `hi = 5`.\n\nProbe again: `mid = (1 + 5) // 2 = 3`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5", state: "new" },
                { name: "mid", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count sums ≤ 3: 4",
          body:
            "Same window with limit 3: j = 0 → 1; j = 1 → 2; j = 2 → shrink twice, window [3] → 1; j = 3 → shrink twice, empty → 0. `count = 4`.\n\n4 < 5 means too few sums fit: `lo = mid + 1 = 4`.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 2, to: 2 },
              states: { 2: "active" },
              caption: "the window when j = 2: 3 alone",
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "1" },
                { name: "j = 1", value: "2" },
                { name: "j = 2", value: "1" },
                { name: "j = 3", value: "0" },
                { name: "count", value: "4" },
                { name: "lo", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count sums ≤ 4: 5 → T = 4",
          body:
            "`mid = (4 + 5) // 2 = 4`. Count sums ≤ 4: j = 0 → 1; j = 1 → 2; j = 2 → 1; j = 3 → 1, so `count = 5`.\n\n5 ≥ 5 sets `hi = 4`. Now `lo = hi = 4` and the loop stops: the threshold is `T = 4`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 3, to: 3 },
              states: { 3: "active" },
              caption: "the window when j = 3: 4 alone",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4" },
                { name: "hi", value: "4", state: "new" },
                { name: "T", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sum them: total = 13",
          body:
            "With `T = 4` fixed, sum every sum ≤ 4. The running total after each `j` is 1, 5, 3, 4 - the window sums added at each extension - giving `total = 13`.\n\n`F(5) = total - T × (count - 5) = 13 - 4 × 0 = 13`.",
          pseudoLine: 11,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "run at j = 0", value: "1" },
                { name: "run at j = 1", value: "5" },
                { name: "run at j = 2", value: "3" },
                { name: "run at j = 3", value: "4" },
                { name: "count", value: "5" },
                { name: "total", value: "13", state: "new" },
              ],
            },
            { kind: "calc", label: "F(5)", left: "13", op: "−", right: "4 × 0", result: "13" },
          ],
        },
        {
          title: "F(0) = 0",
          body:
            "For `k = 0` every probe satisfies the condition, so the binary search collapses to `T = 1`. `leq(1)` gives count 1 and total 1.\n\n`F(0) = 1 - 1 × (1 - 0) = 0` - the empty prefix contributes nothing.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "T", value: "1" },
                { name: "count", value: "1" },
                { name: "total", value: "1" },
              ],
            },
            { kind: "calc", label: "F(0)", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Return 13",
          body:
            "`(F(5) - F(0)) % (10^9 + 7) = (13 - 0) % 1000000007 = 13`.\n\nTwo binary searches, each O(log 10) probes of an O(n) window: O(n log(sum(nums))) overall, with no list of sums ever stored.",
          pseudoLine: 13,
          codeLine: 26,
          visual: [
            { kind: "answer", label: "return", value: "13", sub: "O(n log(sum(nums))) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
