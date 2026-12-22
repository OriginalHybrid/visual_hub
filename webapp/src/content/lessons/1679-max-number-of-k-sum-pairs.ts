import type { Lesson } from "../../lib/types";

export const maxNumberOfKSumPairs: Lesson = {
  question: 1679,
  statement:
    "You are given an integer array `nums` and an integer `k`. In one operation you pick two numbers from the array whose sum equals `k` and remove them. Return the maximum number of operations you can perform.",
  example: {
    input: "nums = [1, 2, 3, 4], k = 5",
    output: "2",
    explanation: "Remove (1, 4) and (2, 3) - both pairs sum to 5.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair, mark what is used, count the hits.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "used = [False] * n",
        "count = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if not used[i] and not used[j] and nums[i] + nums[j] == k:",
        "            used[i] = used[j] = True",
        "            count += 1",
        "            break",
        "return count",
      ],
      code: `def max_operations(nums, k):
    n = len(nums)
    used = [False] * n
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if not used[i] and not used[j] and nums[i] + nums[j] == k:
                used[i] = used[j] = True
                count += 1
                break
    return count`,
      steps: [
        {
          title: "Everyone starts available",
          body:
            "Nothing has been removed yet: `used` is all false and `count` is 0.\n\nThe outer loop pins `i`, the inner loop tries every `j` to its right - together they cover every unordered pair exactly once.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              caption: "no element is used yet",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "used", value: "[F, F, F, F]" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check (1, 2): 1 + 2",
          body:
            "`i = 0`, `j = 1`. Add the two highlighted cells first: `1 + 2 = 3`.\n\n`3 < 5`, so this pair cannot be removed - `j` simply moves right.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 + 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < k = 5",
            },
          ],
        },
        {
          title: "Check (1, 3): 1 + 3",
          body:
            "`j` moves to 2: `1 + 3 = 4`.\n\nStill below `k = 5`, so again nothing happens.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < k = 5",
            },
          ],
        },
        {
          title: "Check (1, 4): 1 + 4",
          body:
            "Now `j = 3`: `1 + 4 = 5`.\n\nThis equals `k`, so the pair is usable.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 + 4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "equals k = 5",
            },
          ],
        },
        {
          title: "Match → mark both used",
          body:
            "The condition passed, so `used[0]` and `used[3]` become true. Both cells are struck out - they can never join another pair.\n\n`nums` itself is never modified; a boolean mask remembers what is gone.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why a mask instead of deleting?",
            text: "Deleting from a Python list costs O(n) per removal. Marking a slot used is O(1), and the loops simply skip used slots.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 3: "out" },
              pointers: [
                { name: "i", index: 0, tone: "muted" },
                { name: "j", index: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "[T, F, F, T]", state: "new" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "count = 1, then break",
          body:
            "`count` increments to 1 and `break` ends the inner loop, so the outer loop advances to `i = 1`.\n\nAt most two pairs can come out of four numbers, so one is already half the maximum.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "used", value: "[T, F, F, T]" },
              ],
            },
          ],
        },
        {
          title: "Check (2, 3): 2 + 3",
          body:
            "`i = 1` now, and `j = 2`: `2 + 3 = 5`.\n\nThe sum equals `k` again.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "equals k = 5",
            },
          ],
        },
        {
          title: "Mark the second pair used",
          body:
            "`used[1] = used[2] = True` - every element is used now.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "vars",
              items: [{ name: "used", value: "[T, T, T, T]", state: "new" }],
            },
          ],
        },
        {
          title: "count = 2, break again",
          body:
            "The inner loop breaks a second time and `count` is 2.\n\nFrom here on every index is used, so no pair can ever pass the condition - the remaining iterations do nothing.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count",
          body:
            "Two pairs were removed and no more were possible: the answer is 2.\n\nEvery pair was examined in the worst case, which is why this costs O(n²).",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two pairs: (1, 4) and (2, 3)" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, then squeeze the ends together - each move discards a value that cannot work.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "left, right = 0, len(nums) - 1",
        "count = 0",
        "while left < right:",
        "    total = nums[left] + nums[right]",
        "    if total == k:",
        "        count += 1",
        "        left, right = left + 1, right - 1",
        "    elif total < k:",
        "        left += 1",
        "    else:",
        "        right -= 1",
        "return count",
      ],
      code: `def max_operations(nums, k):
    nums.sort()
    left, right = 0, len(nums) - 1
    count = 0
    while left < right:
        total = nums[left] + nums[right]
        if total == k:
            count += 1
            left, right = left + 1, right - 1
        elif total < k:
            left += 1
        else:
            right -= 1
    return count`,
      steps: [
        {
          title: "Sort the array",
          body:
            "Sorting is what makes the two-pointer trick work: small values end up left, large values right.\n\nHere `[1, 2, 3, 4]` is already sorted, but the algorithm always sorts first.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              caption: "ascending order",
            },
          ],
        },
        {
          title: "Pointers at both ends",
          body:
            "`left` sits on the smallest value, `right` on the largest, and `count = 0`.\n\nThe pair under the pointers has the biggest possible sum - that is exactly what we exploit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add the ends: 1 + 4",
          body:
            "Compute the sum of the two cells the pointers sit on: `1 + 4 = 5`.\n\n`5 == 5` - it is a match.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 + 4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "equals k = 5",
            },
          ],
        },
        {
          title: "Match → count = 1",
          body:
            "The pair is usable, so `count` becomes 1.\n\nBoth values are consumed - each number may only be used in one pair.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Shrink both ends",
          body:
            "Move `left` right and `right` left: the used pair leaves the window.\n\nNow the pointers sit on 2 and 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Add again: 2 + 3",
          body: "`2 + 3 = 5` - another exact match.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "2 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "equals k = 5",
            },
          ],
        },
        {
          title: "Match → count = 2",
          body:
            "Second pair consumed, `count` becomes 2.\n\nAll four numbers are used up.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Shrink → pointers cross",
          body:
            "After the move, `left = 2` and `right = 1` have crossed. The `while left < right` condition is false, so the loop stops.\n\nEvery sum either matched or discarded one value forever - at most `n` sums in total.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 2, tone: "muted" },
                { name: "right", index: 1, tone: "muted" },
              ],
              caption: "left = 2, right = 1 → left < right is false",
            },
          ],
        },
        {
          title: "Return count",
          body:
            "The loop is done: `return count` gives 2.\n\nSorting dominated the cost: O(n log n) time, O(1) extra space beyond the sort.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "hash-counter",
      name: "Hash map counter",
      tagline: "One pass: count what you have seen, and pair each x with a waiting k - x.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = Counter()",
        "pairs = 0",
        "for x in nums:",
        "    need = k - x",
        "    if seen[need] > 0:",
        "        seen[need] -= 1",
        "        pairs += 1",
        "    else:",
        "        seen[x] += 1",
        "return pairs",
      ],
      code: `from collections import Counter
def max_operations(nums, k):
    seen = Counter()
    pairs = 0
    for x in nums:
        need = k - x
        if seen[need] > 0:
            seen[need] -= 1
            pairs += 1
        else:
            seen[x] += 1
    return pairs`,
      steps: [
        {
          title: "Empty counter, zero pairs",
          body:
            "`seen` counts values that are still waiting for a partner, and `pairs` counts completed operations.\n\nFor each `x` we will ask: is `k - x` already waiting?",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen", entries: [], emptyHint: "no values yet" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "pairs", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1 → need = 5 − 1",
          body:
            "The perfect partner for `x` is `need = k - x`. Compute it before deciding anything: `5 - 1 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing waiting" },
            { kind: "calc", label: "need = k − x", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "4 is missing → store 1",
          body:
            "`seen[4]` is 0, so there is no partner yet. Store the current value instead: `seen[1] += 1`.\n\nIt now waits for a future 4.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "x = 2 → need = 5 − 2",
          body:
            "Next value: `need = 5 - 2 = 3`.\n\nCheck whether 3 is waiting in `seen`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "1" }] },
            { kind: "calc", label: "need = k − x", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "3 is missing → store 2",
          body:
            "No 3 in the counter, so `seen[2] += 1`. Two values are now waiting.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 3 → need = 5 − 3",
          body:
            "`need = 5 - 3 = 2` - and 2 is exactly what we stored one step ago.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "calc", label: "need = k − x", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "2 is waiting → consume it",
          body:
            "`seen[2] > 0`, so the partner is used up: `seen[2] -= 1` turns it into 0.\n\nThe waiting row is highlighted, then goes quiet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1 → 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "pairs = 1",
          body:
            "The operation completes: `pairs += 1`. The 2 is gone from the counter and the 3 we just read is not stored - it was the one that completed the pair.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 4 → need = 5 − 4",
          body:
            "`need = 5 - 4 = 1`, and 1 has been waiting since the very first step.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "need = k − x", left: "5", op: "−", right: "4", result: "1" },
          ],
        },
        {
          title: "1 is waiting → consume it",
          body:
            "`seen[1] -= 1` - the waiting 1 is used up. This completes the pair (1, 4).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "1 → 0", state: "found" },
                { key: "2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pairs = 2",
          body:
            "`pairs += 1` makes 2. The counter holds only zeros now - nothing is left waiting.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return pairs",
          body:
            "Every number was processed once and each lookup is O(1) on average: O(n) time, O(n) space.\n\nThe answer is 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
