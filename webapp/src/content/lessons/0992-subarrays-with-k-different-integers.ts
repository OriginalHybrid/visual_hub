import type { Lesson } from "../../lib/types";

const NUMS = [1, 2, 1, 2, 3];

export const subarraysWithKDifferentIntegers: Lesson = {
  question: 992,
  statement:
    "Given an integer array `nums` and an integer `k`, return the number of subarrays that contain exactly `k` different integers. A subarray is a contiguous, non-empty slice of `nums`.",
  example: {
    input: "nums = [1,2,1,2,3], k = 2",
    output: "7",
    explanation:
      "Good subarrays: [1,2], [1,2,1], [1,2,1,2] (start 0) · [2,1], [2,1,2] (start 1) · [1,2] (start 2) · [2,3] (start 3).",
  },
  tags: ["Array", "Hash Table", "Sliding Window", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every start and every end, counting distinct values with a set.",
      time: "O(n²)",
      space: "O(k)",
      pseudocode: [
        "total = 0",
        "for i in range(n):",
        "    seen = set()",
        "    for j from i to n-1:",
        "        seen.add(nums[j])",
        "        if len(seen) == k:",
        "            total += 1",
        "        elif len(seen) > k:",
        "            break",
        "return total",
      ],
      code: `def subarrays_with_k_distinct(nums, k):
    total = 0
    for i in range(len(nums)):
        seen = set()
        for j in range(i, len(nums)):
            seen.add(nums[j])
            if len(seen) == k:
                total += 1
            elif len(seen) > k:
                break
    return total`,
      steps: [
        {
          title: "Every start, every end",
          body:
            "A subarray is decided by two indexes: a start `i` and an end `j >= i`. The literal solution tries every pair.\n\nFix `i = 0`, keep an empty `seen` set, and let `j` grow. `total` counts the slices that end up with exactly `k = 2` distinct values.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no values yet" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: only 1 distinct",
          body:
            "Add `nums[0] = 1`: `seen = {1}`, size 1. The check `1 == 2` is False, and `1 > 2` is False too, so neither branch fires - the window is simply too small.\n\n`j` moves on.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }] },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "fewer than k → keep growing",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "j = 1: 2 distinct → count",
          body:
            "Add `nums[1] = 2`: `seen = {1, 2}`, size 2. The check `2 == 2` is True, so `[1, 2]` is good and `total = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "exactly k → count it",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 2, 3: duplicates count too",
          body:
            "The next values, 1 and 2, are already in `seen`, so its size stays 2. The same check `2 == 2` passes twice more: `total` goes 1 → 2 → 3.\n\n`[1,2,1]` and `[1,2,1,2]` are good - repeating a value never changes the distinct count.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "j = 4: 3 distinct → break",
          body:
            "Add `nums[4] = 3`: `seen = {1, 2, 3}`, size 3. Now `3 == 2` is False, but the `elif` computes `3 > 2` → True.\n\nEvery longer subarray from start 0 would contain these same 3 values, so `break` is safe. Start 0 contributed 3 good subarrays.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "more than k → break",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Next starts add 2 + 1 + 1",
          body:
            "Reset `seen` and repeat from `i = 1`: `[2,1]` and `[2,1,2]` are good → +2. From `i = 2`: `[1,2]` → +1. From `i = 3`: `[2,3]` → +1. Start `i = 4` has only `[3]`, one distinct, so nothing.\n\nRunning total: `3 + 2 + 1 + 1 = 7`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
              caption: "starting at i = 1: two good windows inside [1..3]",
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
              verdict: "match",
              verdictText: "start 0 + the other starts",
            },
            { kind: "vars", items: [{ name: "total", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "All starts are exhausted, so the final `total` is the answer: 7 subarrays with exactly 2 different integers.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: NUMS },
            { kind: "answer", label: "return", value: "7", sub: "O(n²) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "at-most-k",
      name: "At most k minus at most k−1",
      tagline: "Two easy sliding windows: count everything with ≤ k values, subtract everything with ≤ k−1.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "def at_most(limit):",
        "    count = {}",
        "    left = total = 0",
        "    for right in range(n):",
        "        count[nums[right]] += 1",
        "        while len(count) > limit:",
        "            drop nums[left] from count; left += 1",
        "        total += right - left + 1",
        "    return total",
        "return at_most(k) - at_most(k - 1)",
      ],
      code: `def subarrays_with_k_distinct(nums, k):
    def at_most(limit):
        count = {}
        left = total = 0
        for right, x in enumerate(nums):
            count[x] = count.get(x, 0) + 1
            while len(count) > limit:
                count[nums[left]] -= 1
                if count[nums[left]] == 0:
                    del count[nums[left]]
                left += 1
            total += right - left + 1
        return total
    return at_most(k) - at_most(k - 1)`,
      steps: [
        {
          title: "Exactly k = at most k minus at most k−1",
          body:
            "Counting windows with **exactly** 2 distinct values directly is awkward. Counting windows with **at most** 2 is a plain sliding window - and so is at most 1.\n\nEvery window with at most 2 values either has exactly 2 or at most 1, so `exactly(2) = at_most(2) - at_most(1)`. The last line of the code is that subtraction; the helper does the work.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "nums", values: NUMS },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "at most k", value: "?" },
                { name: "at most k−1", value: "?" },
                { name: "exactly k", value: "difference" },
              ],
            },
          ],
        },
        {
          title: "at_most(2) · right = 0: total 1",
          body:
            "The helper starts with `limit = 2`, an empty `count`, `left = 0` and `total = 0`. Add `nums[0] = 1` → `count = {1: 1}`.\n\nSize check first: `1 > 2` is False, so nothing is removed. The window `[0..0]` has `0 - 0 + 1 = 1` element, so `total = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
            { kind: "calc", label: "total += right − left + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "right = 1: window [0..1] → total 3",
          body:
            "Add `nums[1] = 2` → `count = {1: 1, 2: 1}`. The check `2 > 2` is False again, so `left` stays 0.\n\nThe window now has 2 elements, and both end at index 1: `total = 1 + 2 = 3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            { kind: "calc", label: "total += right − left + 1", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "right = 2, 3: still 2 keys → total 10",
          body:
            "Both new values are repeats, so `count` keeps exactly 2 keys - `{1: 2, 2: 2}` - and `2 > 2` stays False: `left` never moves.\n\nWindow lengths are 3 and 4, so `total` goes 3 → 6 → 10. at_most counts *every* valid window, duplicates included.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            { kind: "calc", label: "total += 4", left: "6", op: "+", right: "4", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "right = 4: add 3 → 3 > 2",
          body:
            "`nums[4] = 3` is new: `count = {1: 2, 2: 2, 3: 1}`. This time the check computes `3 > 2` → True, so the window is invalid and the `while` loop must shrink it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 4: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "shrink from the left",
            },
          ],
        },
        {
          title: "Shrink until 2 keys remain",
          body:
            "First removal: `1: 2 → 1`, `left = 1`, still 3 keys. Second: `2: 2 → 1`, `left = 2`, still 3. Third: `1: 1 → 0` - the key is deleted - and `left = 3`.\n\nRecheck: `2 > 2` is False, the window is valid again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [{ name: "left", index: 3 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "Add the 2 windows → total 12",
          body:
            "The valid window is `[3..4]`, so `right - left + 1 = 4 - 3 + 1 = 2` windows end at index 4.\n\n`total = 10 + 2 = 12`, and at_most(2) is done.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "left", index: 3 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", left: "10", op: "+", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "total", value: "12", state: "new" }] },
          ],
        },
        {
          title: "at_most(1) counts 5 windows",
          body:
            "Run the same helper with `limit = 1`: after every add the loop shrinks until only `nums[right]` is left, so `left` always ends equal to `right`. Each index then contributes exactly one window - 5 indexes, `total = 5`.\n\nThese are the five single-value windows.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "left", index: 4 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 4, to: 4 },
            },
            { kind: "hash", label: "count", entries: [{ key: "3", value: "1" }] },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "12 − 5 = 7",
          body:
            "`at_most(2) - at_most(1) = 12 - 5 = 7` subarrays with exactly 2 distinct integers. Each helper is O(n) with O(k) space.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "12",
              op: "−",
              right: "5",
              result: "7",
              verdict: "match",
              verdictText: "exactly k",
            },
            { kind: "answer", label: "return", value: "7", sub: "at_most(2) − at_most(1) = 12 − 5" },
          ],
        },
      ],
    },
    {
      id: "two-windows",
      name: "Two windows, one pass",
      tagline: "Track the widest ≤ k window and the widest ≤ k−1 window at once; their left edges differ by exactly the count.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "count_k, count_km1 = {}, {}",
        "left_k = left_km1 = 0",
        "total = 0",
        "for right, x in enumerate(nums):",
        "    count_k[x] += 1",
        "    while len(count_k) > k:",
        "        drop nums[left_k]; left_k += 1",
        "    count_km1[x] += 1",
        "    while len(count_km1) >= k:",
        "        drop nums[left_km1]; left_km1 += 1",
        "    total += left_km1 - left_k",
        "return total",
      ],
      code: `def subarrays_with_k_distinct(nums, k):
    count_k, count_km1 = {}, {}
    left_k = left_km1 = 0
    total = 0
    for right, x in enumerate(nums):
        count_k[x] = count_k.get(x, 0) + 1
        while len(count_k) > k:
            count_k[nums[left_k]] -= 1
            if count_k[nums[left_k]] == 0:
                del count_k[nums[left_k]]
            left_k += 1
        count_km1[x] = count_km1.get(x, 0) + 1
        while len(count_km1) >= k:
            count_km1[nums[left_km1]] -= 1
            if count_km1[nums[left_km1]] == 0:
                del count_km1[nums[left_km1]]
            left_km1 += 1
        total += left_km1 - left_k
    return total`,
      steps: [
        {
          title: "Two left edges, one pass",
          body:
            "Keep two windows ending at `right`: A is the widest window with at most `k` distinct values (it starts at `left_k`) and B the widest with at most `k−1` (it starts at `left_km1`). Because B's rule is stricter, `left_km1 >= left_k`.\n\nEvery start `s` with `left_k <= s < left_km1` gives a window with exactly k distinct values - `left_km1 - left_k` starts in total. That difference is this `right`'s contribution.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 0, tone: "mint" },
                { name: "right", index: 0, tone: "muted" },
              ],
            },
            { kind: "hash", label: "count_k", entries: [], emptyHint: "at most k" },
            { kind: "hash", label: "count_km1", entries: [], emptyHint: "at most k−1" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: both windows [0..0]",
          body:
            "Add 1 to both maps: `count_k = {1: 1}` and `count_km1 = {1: 1}`. Compute both checks before deciding: `1 > 2` is False (A does not shrink) and `1 >= 2` is False (B does not shrink).\n\n`total += 0 - 0 = 0` - a single value can never have 2 distinct integers.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "active" },
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 0, tone: "mint" },
                { name: "right", index: 0, tone: "muted" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count_k", entries: [{ key: "1", value: "1" }] },
            { kind: "hash", label: "count_km1", entries: [{ key: "1", value: "1" }] },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
            { kind: "calc", left: "1", op: "≥", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "right = 1: B shrinks past 1",
          body:
            "Add 2: both maps become `{1: 1, 2: 1}`. A's check `2 > 2` is False, so `left_k` stays 0.\n\nB's check `2 >= 2` is True → remove `nums[0] = 1` → `{2: 1}`, `left_km1 = 1`. Recheck: `1 >= 2` is False, stop.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 1, tone: "mint" },
                { name: "right", index: 1, tone: "muted" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count_k",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "hash", label: "count_km1", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True" },
          ],
        },
        {
          title: "right = 1: how many exact windows?",
          body:
            "The exact-2 windows ending at index 1 start at `left_k = 0` but before `left_km1 = 1`: only start 0, i.e. `[1,2]`.\n\n`total += left_km1 - left_k = 1 - 0 = 1`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 1, tone: "mint" },
                { name: "right", index: 1, tone: "muted" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 2: B shrinks past 2",
          body:
            "Add 1: `count_k = {1: 2, 2: 1}` (still 2 keys) and `count_km1 = {2: 1, 1: 1}`. A's check `2 > 2` is False.\n\nB's check `2 >= 2` is True → remove `nums[1] = 2` → `{1: 1}`, `left_km1 = 2`; recheck `1 >= 2` is False. `total += 2 - 0 = 2` → 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 1: "out", 2: "active" },
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 2, tone: "mint" },
                { name: "right", index: 2, tone: "muted" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count_k",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "hash", label: "count_km1", entries: [{ key: "1", value: "1", state: "new" }] },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "right = 3: B shrinks past 1",
          body:
            "Add 2: `count_k = {1: 2, 2: 2}` and `count_km1 = {1: 1, 2: 1}`. A still has 2 keys. B computes `2 >= 2` → True → remove `nums[2] = 1` → `{2: 1}`, `left_km1 = 3`; `1 >= 2` stops.\n\n`total += 3 - 0 = 3` → 6.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 2: "out", 3: "active" },
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 3, tone: "mint" },
                { name: "right", index: 3, tone: "muted" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count_k",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "hash", label: "count_km1", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "right = 4: A has 3 keys",
          body:
            "Add 3: `count_k = {1: 2, 2: 2, 3: 1}`. The check `3 > 2` is True → remove `nums[0] = 1` → `{1: 1, 2: 2, 3: 1}`, `left_k = 1`.\n\nRecheck: still 3 keys, so keep shrinking.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 4: "active" },
              pointers: [
                { name: "left_k", index: 0 },
                { name: "left_km1", index: 3, tone: "mint" },
                { name: "right", index: 4, tone: "muted" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "count_k",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "hash", label: "count_km1", entries: [{ key: "2", value: "1" }] },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "shrink A",
            },
          ],
        },
        {
          title: "Keep dropping → A = [3..4]",
          body:
            "Remove `nums[1] = 2` → `left_k = 2`, still 3 keys. Remove `nums[2] = 1` → `left_k = 3`, now `count_k = {2: 1, 3: 1}` and `2 > 2` is False.\n\nA is the window `[3..4] = [2, 3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [
                { name: "left_k", index: 3 },
                { name: "left_km1", index: 3, tone: "mint" },
                { name: "right", index: 4, tone: "muted" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "count_k",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "hash", label: "count_km1", entries: [{ key: "2", value: "1" }] },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "right = 4: B shrinks too",
          body:
            "Add 3 to B: `{2: 1, 3: 1}`. The check `2 >= 2` is True → remove `nums[3] = 2` → `{3: 1}`, `left_km1 = 4`; `1 >= 2` stops.\n\n`total += 4 - 3 = 1` → 7. Only `[2,3]` ends here with exactly 2 distinct values.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "found" },
              pointers: [
                { name: "left_k", index: 3 },
                { name: "left_km1", index: 4, tone: "mint" },
                { name: "right", index: 4, tone: "muted" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "count_k",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "hash", label: "count_km1", entries: [{ key: "3", value: "1", state: "new" }] },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "Both left pointers only move forward, so every index enters and leaves each window once: O(n) time with O(k) space.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: NUMS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "7", sub: "one pass · two windows" },
          ],
        },
      ],
    },
  ],
};
