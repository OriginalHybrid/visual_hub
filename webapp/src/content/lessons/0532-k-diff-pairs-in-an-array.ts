import type { Lesson } from "../../lib/types";

export const kDiffPairs: Lesson = {
  question: 532,
  statement:
    "Given an integer array `nums` and an integer `k`, return the number of **unique** k-diff pairs. A k-diff pair is a pair of values `(nums[i], nums[j])` with `i != j` and `|nums[i] - nums[j]| == k` - and `(a, b)` is the same pair as `(b, a)`, so each value pair is counted once.",
  example: {
    input: "nums = [3, 1, 4, 1, 5], k = 2",
    output: "2",
    explanation:
      "The unique pairs are (1, 3) and (3, 5). The repeated 1 adds a duplicate index pair but no new value pair. For k = 0 the pairs are equal values: [1, 1, 1, 1] → 1.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Brute force",
      tagline: "Try every pair and drop the matches into a set so duplicates collapse.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pairs = set()",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        d = abs(nums[i] - nums[j])",
        "        if d == k:",
        "            pairs.add((min, max))",
        "return len(pairs)",
      ],
      code: `def find_pairs(nums, k):
    pairs = set()
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            d = abs(nums[i] - nums[j])
            if d == k:
                pairs.add((min(nums[i], nums[j]), max(nums[i], nums[j])))
    return len(pairs)`,
      steps: [
        {
          title: "Pin i = 0, start j = 1",
          body:
            "Every unordered pair of indexes `i < j` is a candidate. Fix `i = 0` (value 3) and start `j` at 1 (value 1).\n\n`pairs` is a set of **value** pairs, so the same two values found in any order or from any indexes count once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "pairs", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute |3 − 1| = 2",
          body:
            "Before any decision, compute the distance of the current pair: `|3 - 1| = 2` (the bigger value minus the smaller).\n\nThe connector marks exactly the two cells being subtracted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|3 − 1|", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "equals k = 2" },
          ],
        },
        {
          title: "2 = k → record (1, 3)",
          body:
            "The distance equals `k`, so this is a k-diff pair. Store the values **sorted**: `(1, 3)`.\n\nSorting is what lets the set de-duplicate a later find of `(3, 1)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "hash", label: "pairs", entries: [{ key: "(1, 3)", value: "counted", state: "new" }] },
          ],
        },
        {
          title: "Next j: |4 − 3| = 1",
          body:
            "`j` moves to 2, value 4. The distance is `|4 - 3| = 1`, which is **less** than k.\n\nNo pair this time - the set is untouched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "|4 − 3|", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "distance",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < k = 2",
            },
            { kind: "hash", label: "pairs", entries: [{ key: "(1, 3)", value: "counted" }] },
          ],
        },
        {
          title: "1 ≠ 2 → advance j",
          body: "The distance is not k, so the inner loop simply moves on: `j = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active", 2: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "hash", label: "pairs", entries: [{ key: "(1, 3)", value: "counted" }] },
          ],
        },
        {
          title: "Duplicate: |3 − 1| = 2 again",
          body:
            "Index 3 holds another 1, so the distance is 2 again - exactly the value pair we already found.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "|3 − 1|", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "equals k = 2" },
          ],
        },
        {
          title: "Set already has (1, 3)",
          body:
            "`pairs.add((1, 3))` runs again, but a set ignores duplicates - the size stays 1.\n\nWithout the set, this repeated value pair would be counted twice.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pairs",
              entries: [{ key: "(1, 3)", value: "already there", state: "found" }],
            },
            { kind: "vars", items: [{ name: "len(pairs)", value: "1" }] },
          ],
        },
        {
          title: "Last j: |5 − 3| = 2",
          body: "`j = 4`, value 5: `|5 - 3| = 2`. Another match, this time with a brand-new value pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "|5 − 3|", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "5", op: "−", right: "3", result: "2", verdict: "match", verdictText: "equals k = 2" },
          ],
        },
        {
          title: "Add (3, 5) → return 2",
          body:
            "The set becomes `{(1, 3), (3, 5)}`. Every remaining pair (from `i = 1` on) has distance 0, 3 or 4, so nothing else is added.\n\nReturn `len(pairs) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "(1, 3)", value: "counted" },
                { key: "(3, 5)", value: "counted", state: "new" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "unique pairs (1,3) and (3,5)" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, then slide a gap [left..right] until it equals k - each move discards values that cannot work.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "count, left = 0, 0",
        "for right in range(1, n):",
        "    while left < right and nums[right] - nums[left] > k:",
        "        left += 1",
        "    diff = nums[right] - nums[left]",
        "    last_dup = right is the last copy of nums[right]",
        "    if left < right and diff == k and last_dup:",
        "        count += 1",
        "return count",
      ],
      code: `def find_pairs(nums, k):
    nums.sort()
    count, left = 0, 0
    for right in range(1, len(nums)):
        while left < right and nums[right] - nums[left] > k:
            left += 1
        diff = nums[right] - nums[left]
        last_dup = right + 1 == len(nums) or nums[right] != nums[right + 1]
        if left < right and diff == k and last_dup:
            count += 1
    return count`,
      steps: [
        {
          title: "Sort first: [1, 1, 3, 4, 5]",
          body:
            "Sorting brings equal values together - that is what makes duplicate handling possible with only two indexes.\n\n`left` starts at 0 and `right` at 1. The sorted order is 1, 1, 3, 4, 5.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 1: 1 − 1 = 0",
          body:
            "Compute the gap between the pointers: `1 - 1 = 0`.\n\nIt is smaller than k, so this pair is too close - right must move on.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "too-small", verdictText: "0 < k = 2" },
          ],
        },
        {
          title: "Too small → move right",
          body: "A gap below k can only grow by moving `right` forward: `right = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 1: "visited" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "right = 2: 3 − 1 = 2",
          body:
            "Now `3 - 1 = 2`, exactly k. Notice 3 is the last 3 in the array (index 3 holds 4), so this pair can be counted here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "3 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "equals k = 2" },
          ],
        },
        {
          title: "Count pair (1, 3)",
          body:
            "`diff == k`, `left < right`, and `last_dup` is true → `count = 1`.\n\nWhy `last_dup`? If 3 appeared twice, the same pair (1, 3) would be seen again at the second 3 and counted twice.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 0: "found", 2: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "hash", label: "pairs", entries: [{ key: "(1, 3)", value: "counted", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 3: check 4 − 1 > 2",
          body:
            "The `while` compares `nums[right] - nums[left]` with k **before** moving anything: `4 - 1 = 3` is too big.\n\nA gap above k can only shrink by moving `left` forward.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "4 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "too-big", verdictText: "3 > k = 2" },
          ],
        },
        {
          title: "Shrink left: 0 → 1 → 2",
          body:
            "First move: `left = 1`, still `4 - 1 = 3 > 2`. Second move: `left = 2`, now `4 - 3 = 1 ≤ 2` - stop.\n\nThe window `[left..right]` is now as tight as possible around 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "discarded", tone: "muted" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-small", verdictText: "1 < k = 2 → stop" },
          ],
        },
        {
          title: "right = 4: 5 − 3 = 2",
          body: "Advance `right` to 4 (value 5): `5 - 3 = 2` - a match again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 1, 3, 4, 5],
              states: { 2: "active", 3: "visited", 4: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 4, label: "5 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2", verdict: "match", verdictText: "equals k = 2" },
          ],
        },
        {
          title: "Count pair (3, 5)",
          body: "5 is the last 5, so `last_dup` holds and `count = 2`. k = 0 works too: with [1, 1, 1, 1] only the last 1 is counted, giving 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "(1, 3)", value: "counted" },
                { key: "(3, 5)", value: "counted", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "No pair is counted twice and each index is touched once after sorting: `O(n log n)` time, `O(1)` extra space (the sort is in place).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "sort + two pointers · O(n log n)" }],
        },
      ],
    },
    {
      id: "hash-complements",
      name: "Hash sets of complements",
      tagline: "One pass: for each number check whether its two possible partners were already seen.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if k < 0: return 0",
        "result, seen = set(), set()",
        "for num in nums:",
        "    if num - k in seen:",
        "        result.add(num - k)",
        "    if num + k in seen:",
        "        result.add(num)",
        "    seen.add(num)",
        "return len(result)",
      ],
      code: `def find_pairs(nums, k):
    if k < 0:
        return 0
    result, seen = set(), set()
    for num in nums:
        if num - k in seen:
            result.add(num - k)
        if num + k in seen:
            result.add(num)
        seen.add(num)
    return len(result)`,
      steps: [
        {
          title: "Two sets, first number 3",
          body:
            "`seen` holds values already processed; `result` holds the smaller value of each pair found.\n\nStart with `num = 3` and both sets empty.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "result", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "3 − 2 = 1 → not in seen",
          body:
            "The first check asks: was there an earlier value equal to `num - k`? Compute it first: `3 - 2 = 1`.\n\n`seen` is empty, so 1 is missing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "1 not found" },
          ],
        },
        {
          title: "3 + 2 = 5 → not in seen",
          body: "The second check looks the other way: `num + k = 3 + 2 = 5`. Also missing.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "5 not found" },
          ],
        },
        {
          title: "Store 3",
          body:
            "No partner for 3, so remember it: `seen = {3}`.\n\nEvery later number can now pair with it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "stored", state: "new" }] },
          ],
        },
        {
          title: "num = 1: 1 + 2 = 3 → hit",
          body:
            "Now `num = 1`. `1 - 2 = -1` misses, but `1 + 2 = 3` is exactly the 3 stored a moment ago.\n\nOne hit is enough - no need to keep looking.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 is in seen" },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "in seen", state: "found" }] },
          ],
        },
        {
          title: "Record pair (1, 3)",
          body:
            "Add the smaller value: `result.add(1)` → `result = {1}`.\n\nThe pair is stored by value, so later copies cannot inflate the count.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "in seen", state: "found" }] },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "pair (1, 3)", state: "new" }] },
          ],
        },
        {
          title: "Second 1: same pair, no change",
          body:
            "Index 3 is another 1. `1 + 2 = 3` hits again, but `result.add(1)` is a no-op - the set already contains 1.\n\nThis is exactly how duplicates are neutralized. With k = 0 the same logic gives 1 for [1, 1, 1, 1].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "already recorded" },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "already there", state: "found" }] },
          ],
        },
        {
          title: "num = 5: 5 − 2 = 3 → hit",
          body:
            "`5 - 2 = 3` is in `seen`, so the pair (3, 5) is found. (`5 + 2 = 7` misses, and 4 found nothing earlier: 2 and 6 were both missing.)",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 1, 5],
              states: { 0: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3", verdict: "match", verdictText: "3 is in seen" },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "in seen", state: "found" }, { key: "1", value: "stored" }, { key: "4", value: "stored" }] },
          ],
        },
        {
          title: "Record (3, 5)",
          body: "`result.add(5 - 2) = result.add(3)` → `result = {1, 3}`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "pair (1, 3)" },
                { key: "3", value: "pair (3, 5)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return len(result) = 2",
          body:
            "The loop is over. `result` has exactly two value pairs, no matter how many index pairs produced them - `O(n)` time, `O(n)` space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "{1, 3} → pairs (1,3) and (3,5)" }],
        },
      ],
    },
  ],
};
