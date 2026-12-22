import type { Lesson } from "../../lib/types";

export const findKthSmallestPairDistance: Lesson = {
  question: 719,
  statement:
    "The distance of a pair of integers `a` and `b` is `|a - b|`. Given an integer array `nums` and an integer `k`, return the k-th smallest distance among all pairs `(i, j)` with `i < j`.",
  example: {
    input: "nums = [1,3,1], k = 1",
    output: "0",
    explanation:
      "The pair distances are |1-3| = 2, |1-1| = 0 and |3-1| = 2. Sorted: 0, 2, 2 - the 1st smallest is 0.",
  },
  tags: ["Array", "Binary Search", "Sorting", "Two Pointers"],
  approaches: [
    {
      id: "all-pairs",
      name: "All pairs + sort",
      tagline: "Compute every pair distance, sort the list, and pick the k-th one.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "distances = []",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        distances.append(abs(nums[i] - nums[j]))",
        "distances.sort()",
        "return distances[k - 1]",
      ],
      code: `def smallest_distance_pair(nums, k):
    distances = []
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            distances.append(abs(nums[i] - nums[j]))
    distances.sort()
    return distances[k - 1]`,
      steps: [
        {
          title: "Collect every pair",
          body:
            "A pair is two different indexes `i < j`. For n = 3 there are n(n-1)/2 = **3** pairs: (0,1), (0,2) and (1,2).\n\nWe will compute all of their distances, sort them, and read the k-th - here `k = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 1] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "distances", value: "[]" },
                { name: "pairs", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pair (0,1): |1 - 3| = 2",
          body:
            "Indexes 0 and 1 hold 1 and 3. The distance is the absolute difference, larger minus smaller: `3 - 1 = 2`.\n\nAppend 2 to the list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|1-3|", tone: "amber" }],
            },
            { kind: "calc", label: "distance = |nums[i] - nums[j]|", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "distances", value: "[2]" }] },
          ],
        },
        {
          title: "Pair (0,2): |1 - 1| = 0",
          body:
            "Indexes 0 and 2 both hold 1. Equal values give the smallest possible distance: `1 - 1 = 0`.\n\nAppend 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "|1-1|", tone: "amber" }],
            },
            { kind: "calc", label: "distance = |nums[i] - nums[j]|", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "distances", value: "[2, 0]" }] },
          ],
        },
        {
          title: "Pair (1,2): |3 - 1| = 2",
          body:
            "Last pair: indexes 1 and 2 hold 3 and 1. `3 - 1 = 2`.\n\nAll three distances are collected: `[2, 0, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "|3-1|", tone: "amber" }],
            },
            { kind: "calc", label: "distance = |nums[i] - nums[j]|", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "distances", value: "[2, 0, 2]" }] },
          ],
        },
        {
          title: "Sort: [0, 2, 2]",
          body:
            "Sorting lines the distances up from smallest to largest, so the k-th smallest sits at a known index instead of somewhere in the middle.\n\n`[2, 0, 2]` becomes `[0, 2, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "distances (sorted)",
              values: [0, 2, 2],
              states: { 0: "active" },
              caption: "smallest first",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }, { name: "target index", value: "k - 1 = 0" }] },
          ],
        },
        {
          title: "Return distances[0] = 0",
          body:
            "`k = 1` is 1-based while Python is 0-based, so read `distances[k - 1] = distances[0] = 0`.\n\nThe answer is 0 - but we paid for it with n²/2 distances and a full sort.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "distances (sorted)",
              values: [0, 2, 2],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "k-1", index: 0, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "0", sub: "the k-th smallest pair distance" },
          ],
        },
      ],
    },
    {
      id: "binary-search-bisect",
      name: "Binary search + bisect count",
      tagline: "Binary search the answer: for a guessed distance, count pairs within it using bisect.",
      time: "O(n log n · log W)",
      space: "O(log n)",
      pseudocode: [
        "nums.sort()",
        "lo, hi = 0, max(nums) - min(nums)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    count = 0",
        "    for right in 0..n-1:",
        "        count += pairs ending at right with distance <= mid",
        "    if count >= k: hi = mid",
        "    else: lo = mid + 1",
        "return lo",
      ],
      code: `from bisect import bisect_left

def smallest_distance_pair(nums, k):
    nums.sort()
    lo, hi = 0, nums[-1] - nums[0]
    while lo < hi:
        mid = (lo + hi) // 2
        count = 0
        for right in range(len(nums)):
            count += right - bisect_left(nums, nums[right] - mid, 0, right)
        if count >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Sort nums first",
          body:
            "Binary search only works on sorted data: `[1, 3, 1]` becomes `[1, 1, 3]`.\n\nSorting also groups equal values together - exactly what the counting step will exploit.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "duplicates are now neighbours",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Search range: lo = 0, hi = 3 - 1",
          body:
            "A pair distance is never negative, and can never exceed `max - min`. So the answer must lie between 0 and 2 - both ends are possible answers.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "hi = max - min", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "2" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body:
            "Probe the middle distance 1. If at least k pairs are within 1, the answer is ≤ 1 and the right half can be discarded; otherwise the answer must be larger.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "0 + 2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "mid", value: "1" }, { name: "goal", value: "count ≥ k = 1" }] },
          ],
        },
        {
          title: "right = 1: cutoff 1 - 1 = 0",
          body:
            "For a fixed `right`, every valid start `j` satisfies `nums[j] >= nums[right] - mid`. In a sorted array those starts form a suffix, and `bisect_left` finds its first index instantly.\n\nFor right = 1: cutoff 1 - 1 = 0, first index ≥ 0 is 0, so `right - 0 = 1` pair.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "cutoff = nums[right] - mid", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "pairs per right",
              entries: [
                { key: "right = 0", value: "0" },
                { key: "right = 1", value: "1 - 0 = 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "right = 2: cutoff 3 - 1 = 2",
          body:
            "`bisect_left(nums, 2, 0, 2)` scans only `[1, 1]` and returns 2 - both values are below the cutoff. Pairs added: `2 - 2 = 0`.\n\nTotal count stays 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "cutoff = nums[right] - mid", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "pairs per right",
              entries: [
                { key: "right = 0", value: "0" },
                { key: "right = 1", value: "1" },
                { key: "right = 2", value: "2 - 2 = 0", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "count 1 ≥ k 1 → hi = mid",
          body:
            "At least one pair is within 1, so 1 is a valid upper bound for the answer - but the answer might be smaller. Keep the left half: `hi = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "≥", right: "1", result: "true", verdict: "match", verdictText: "count ≥ k" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body: "Probe again inside the narrowed range `[0, 1]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "0 + 1", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "1" }, { name: "mid", value: "0" }] },
          ],
        },
        {
          title: "Count pairs with distance ≤ 0",
          body:
            "right = 1: cutoff `1 - 0 = 1`, bisect gives 0 → 1 pair. right = 2: cutoff `3 - 0 = 3`, bisect over `[1, 1]` gives 2 → 0 pairs.\n\nTotal count: 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "cutoff = nums[right] - mid", left: "3", op: "−", right: "0", result: "3" },
            {
              kind: "hash",
              label: "pairs per right",
              entries: [
                { key: "right = 0", value: "0" },
                { key: "right = 1", value: "1 - 0 = 1", state: "new" },
                { key: "right = 2", value: "2 - 2 = 0" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "count 1 ≥ k 1 → hi = 0",
          body: "The count still reaches k at distance 0, so the answer cannot be bigger than 0. `hi` drops to 0.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "≥", right: "1", result: "true", verdict: "match", verdictText: "count ≥ k" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "lo = hi = 0 → return 0",
          body:
            "The range collapsed to a single value. `lo` is the smallest distance for which the count reaches k - which is exactly the k-th smallest distance.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "found", 1: "found" },
              caption: "the duplicate pair has distance 0",
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n log n · log W) time · O(log n) stack space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-two-pointers",
      name: "Binary search + two pointers",
      tagline: "Same binary search on the answer, but count pairs with a sliding window in O(n).",
      time: "O(n log n + n log W)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "lo, hi = 0, max(nums) - min(nums)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    count, left = 0, 0",
        "    for right in 0..n-1:",
        "        while nums[right] - nums[left] > mid:",
        "            left += 1",
        "        count += right - left",
        "    if count >= k:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `def smallest_distance_pair(nums, k):
    nums.sort()
    lo, hi = 0, nums[-1] - nums[0]
    while lo < hi:
        mid = (lo + hi) // 2
        count, left = 0, 0
        for right in range(len(nums)):
            while nums[right] - nums[left] > mid:
                left += 1
            count += right - left
        if count >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Sort nums",
          body:
            "The same answer-space binary search, but the count will be computed with two pointers instead of bisect: `[1, 3, 1]` → `[1, 1, 3]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Range: lo = 0, hi = 3 - 1 = 2",
          body: "Distances live between 0 and `max - min`, so the answer is somewhere in `[0, 2]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "hi = max - min", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body: "Guess distance 1 and count how many pairs are at most that far apart.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mid", left: "0 + 2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "mid", value: "1" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "right = 1: 1 - 1 = 0 ≤ 1",
          body:
            "`left` is the first index still close enough to `right`. The difference `nums[right] - nums[left]` decides whether the window is valid.\n\nright = 1: `1 - 1 = 0`, which is within mid = 1, so the window stays and adds `right - left = 1 - 0 = 1` pair.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "0 ≤ mid 1 → keep left" },
            { kind: "vars", items: [{ name: "added", value: "1 - 0 = 1" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "right = 2: 3 - 1 = 2 > 1",
          body:
            "nums[right] = 3 and nums[left] = 1. The difference `3 - 1 = 2` is larger than mid, so this pair is too far apart - `left` must move right.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "compare", 1: "muted", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > mid 1 → left += 1",
            },
            { kind: "vars", items: [{ name: "left", value: "0 → 1" }] },
          ],
        },
        {
          title: "Still 3 - 1 = 2 > 1 → left = 2",
          body:
            "At left = 1 the difference is still `3 - 1 = 2` > 1, so `left` moves once more. Now `3 - 3 = 0` fits, but the window `[2..2]` adds `2 - 2 = 0` pairs.\n\nTotal count stays 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "left = right", index: 2, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "too-big", verdictText: "left 1 → 2" },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "0 ≤ mid 1 → stop" },
            { kind: "vars", items: [{ name: "added", value: "2 - 2 = 0" }, { name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "count 1 ≥ k 1 → hi = 1",
          body: "Distance 1 already contains k pairs, so the answer is at most 1. Keep the left half.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "≥", right: "1", result: "true", verdict: "match", verdictText: "count ≥ k" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "1", state: "found" }] },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body: "Narrowed to `[0, 1]` - probe 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "calc", label: "mid", left: "0 + 1", op: "//", right: "2", result: "0" }],
        },
        {
          title: "Count pairs within 0",
          body:
            "right = 1: `1 - 1 = 0` ≤ 0 → add 1 pair. right = 2: `3 - 1 = 2` > 0 twice, so `left` lands on 2 and adds `2 - 2 = 0`.\n\nTotal count: 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [{ name: "left = right", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "too-big", verdictText: "2 > mid 0" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }, { name: "added at right 2", value: "0" }] },
          ],
        },
        {
          title: "count 1 ≥ k 1 → hi = 0",
          body: "Even distance 0 has k pairs, so the answer is 0 or less - and it cannot be less than 0. `hi = 0`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "≥", right: "1", result: "true", verdict: "match", verdictText: "count ≥ k" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "0", state: "found" }] },
          ],
        },
        {
          title: "lo = hi → return 0",
          body:
            "The search range is a single value, so it must be the k-th smallest distance. Each count took O(n) with two pointers, and there are O(log W) probes - the optimal bound.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3],
              states: { 0: "found", 1: "found" },
              caption: "distance 0 comes from the duplicate 1s",
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n log n + n log W) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
