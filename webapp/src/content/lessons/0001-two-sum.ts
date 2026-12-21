import type { Lesson } from "../../lib/types";

export const twoSum: Lesson = {
  question: 1,
  statement:
    "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Exactly one answer exists, and you may not use the same element twice.",
  example: {
    input: "nums = [2, 7, 11, 15], target = 9",
    output: "[0, 1]",
    explanation: "nums[0] + nums[1] = 2 + 7 = 9.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every pair. Nothing stored, nothing skipped.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if nums[i] + nums[j] == target:",
        "            return [i, j]",
        "return []    # no pair found",
      ],
      code: `def two_sum(nums, target):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
      steps: [
        {
          title: "Pin i, then scan j to its right",
          body:
            "We need two **different** indexes `i < j` whose values add to `target`. Pin `i = 0` and let `j` walk over every index after it.\n\nWith `n = 4` there are 4·3/2 = **6 possible pairs**. We simply check them all, one by one.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "9" },
                { name: "n", value: "4" },
                { name: "pairs left", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Add the current pair: 2 + 7",
          body:
            "`j` starts right after `i`, so the current pair is `nums[0] = 2` and `nums[1] = 7`. Add exactly those two cells - both are highlighted, and the arc connects them: `2 + 7 = 9`.\n\nNow compare the sum with `target = 9`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "7",
              result: "9",
              verdict: "match",
              verdictText: "equals target 9 → matched",
            },
          ],
        },
        {
          title: "Match → return [i, j]",
          body:
            "The sum equals `target`, so this pair is the answer: return `[0, 1]`.\n\nIf it had **not** matched, `j` would move right; when `j` ran out, `i` would advance and the whole scan would repeat. That is the full brute-force story - correct, but slow.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the “easy” approach",
            text: "Worst case (answer at the very end, or no answer) checks ~n²/2 pairs. For n = 10,000 that is about 50 million additions.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "[0, 1]", sub: "2 + 7 = 9" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, then squeeze the ends together. Each move discards a value that cannot work.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pairs = sorted (value, index) pairs",
        "left, right = 0, n - 1",
        "while left < right:",
        "    total = pairs[left] + pairs[right]",
        "    if total == target: return indices",
        "    if total < target: left += 1",
        "    else: right -= 1",
        "return []",
      ],
      code: `def two_sum(nums, target):
    pairs = sorted((v, i) for i, v in enumerate(nums))
    left, right = 0, len(pairs) - 1
    while left < right:
        total = pairs[left][0] + pairs[right][0]
        if total == target:
            return sorted([pairs[left][1], pairs[right][1]])
        if total < target:
            left += 1
        else:
            right -= 1
    return []`,
      steps: [
        {
          title: "Sort, keeping the original indexes",
          body:
            "Pair every value with the index it came from, then sort by value. Now `left` sits on the smallest value and `right` on the largest.\n\nBoth pointer positions are highlighted on the array - that is the working range we are about to shrink.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [2, 7, 11, 15],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              indexLabels: [0, 1, 2, 3],
              caption: "the small number under each cell is its original index",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "9" },
                { name: "nums[left]", value: "2" },
                { name: "nums[right]", value: "15", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Add the two ends: 2 + 15",
          body:
            "First we just compute the sum of the two cells the pointers point at - nothing else happens yet.\n\n`2 + 15 = 17`. The arc shows which two cells were added.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [2, 7, 11, 15],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "2 + 15", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "15",
              result: "17",
              verdict: "too-big",
              verdictText: "17 > target 9",
            },
          ],
        },
        {
          title: "17 is too big → move right inward",
          body:
            "Now we use the sorted order. **15 is the largest value left**, so anything it pairs with is at least 2 - every sum with 15 is at least 17. It can never reach 9.\n\nSo 15 is useless: discard it and move `right` one step left, onto 11.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "Sorted order means moving right left can only make the sum smaller. We never lose a pair that could equal the target.",
          },
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [2, 7, 11, 15],
              states: { 0: "active", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, tone: "muted", label: "discarded" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "15",
              result: "17",
              verdict: "too-big",
              verdictText: "still > 9 · move right",
            },
          ],
        },
        {
          title: "Add again: 2 + 11",
          body:
            "With `right` on 11, compute the new sum: `2 + 11 = 13`.\n\nBoth cells are highlighted again - always the pair the pointers currently sit on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [2, 7, 11, 15],
              states: { 0: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 + 11", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "11",
              result: "13",
              verdict: "too-big",
              verdictText: "13 > target 9",
            },
          ],
        },
        {
          title: "13 is still too big → move right again",
          body:
            "Same reasoning: `13 > 9`, and 11 is now the largest remaining value. Discard it and move `right` onto 7.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [2, 7, 11, 15],
              states: { 0: "active", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, tone: "muted", label: "discarded" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "11",
              result: "13",
              verdict: "too-big",
              verdictText: "still > 9 · move right",
            },
          ],
        },
        {
          title: "Add: 2 + 7 = 9 → match",
          body:
            "`2 + 7 = 9` equals the target. Return the **original** indexes stored with these values: `[0, 1]`.\n\nNotice the pattern: every sum either matched or let us throw away one value forever. At most `n` sums are computed.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted values",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 0, tone: "mint" },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "7",
              result: "9",
              verdict: "match",
              verdictText: "equals target 9 → return",
            },
            { kind: "answer", label: "return", value: "[0, 1]", sub: "the original indices of 2 and 7" },
          ],
        },
      ],
    },
    {
      id: "hash-map",
      name: "Hash map",
      tagline: "One pass. Remember every value you've seen so the next one can look up its complement instantly.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = {}                # value -> index",
        "for i, num in enumerate(nums):",
        "    need = target - num",
        "    if need in seen:",
        "        return [seen[need], i]",
        "    seen[num] = i",
        "return []",
      ],
      code: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []`,
      steps: [
        {
          title: "i = 0 · what number do we need?",
          body:
            "Instead of comparing pairs, flip the question: for the current number, the perfect partner is `need = target - num`.\n\nAt `i = 0`, `num = 2`, so `need = 9 - 2 = 7`. Compute it first - then go look for it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing seen yet" },
            { kind: "calc", label: "need = target − num", left: "9", op: "−", right: "2", result: "7" },
          ],
        },
        {
          title: "Look 7 up in seen → miss",
          body:
            "`seen` is empty, so `7` is not there. This lookup is the whole trick: one dictionary probe instead of scanning the array again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "7 not found" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "2" },
                { name: "need", value: "7" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Remember 2 for later",
          body:
            "No match, so store the current value with its index: `seen[2] = 0`. The cell becomes a dashed “remembered” cell and the map grows by one row.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · need = 9 − 7 = 2",
          body:
            "Move to the next number. `num = 7`, so `need = 9 - 7 = 2`.\n\nAnd 2 is exactly the value we stored one step ago.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "0" }] },
            { kind: "calc", label: "need = target − num", left: "9", op: "−", right: "7", result: "2" },
          ],
        },
        {
          title: "2 is in seen → match!",
          body:
            "Look up 2 in the map: found at index 0. That means `nums[0] + nums[1] = 2 + 7 = 9`.\n\nBoth contributing cells are highlighted, and the matching map row turns green.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "One pass, O(1) lookups",
            text: "Each value is inserted once and queried once. Dictionary lookups are constant time on average, so the whole loop is O(n).",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "stored", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 7", tone: "mint" }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "0", state: "found" }] },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "7",
              result: "9",
              verdict: "match",
              verdictText: "equals target 9",
            },
          ],
        },
        {
          title: "Return [0, 1]",
          body:
            "Return the stored index and the current index: `[seen[2], 1] = [0, 1]`. Every element was touched at most once - this is the optimal approach.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 7, 11, 15],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "[0, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
