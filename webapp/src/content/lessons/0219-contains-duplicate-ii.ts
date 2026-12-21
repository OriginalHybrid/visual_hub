import type { Lesson } from "../../lib/types";

export const containsDuplicateII: Lesson = {
  question: 219,
  statement:
    "Given an integer array `nums` and an integer `k`, return `true` if there are two distinct indices `i` and `j` such that `nums[i] == nums[j]` and `abs(i - j) <= k`. Return `false` otherwise.",
  example: {
    input: "nums = [1, 2, 3, 1], k = 3",
    output: "true",
    explanation: "nums[0] == nums[3] == 1 and |3 - 0| = 3 <= 3.",
  },
  tags: ["Array", "Hash Table", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force pairs",
      tagline: "Compare every pair and check both equality and distance.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if nums[i] == nums[j] and j - i <= k:",
        "            return True",
        "return False",
      ],
      code: `def contains_nearby_duplicate(nums, k):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] == nums[j] and j - i <= k:
                return True
    return False`,
      steps: [
        {
          title: "Pin i, scan every j to the right",
          body:
            "A nearby duplicate is two **equal** values at two indexes that are **close**. The most literal plan: fix the left index `i`, then try every `j > i`.\n\nWith `n = 4` there are 4·3/2 = 6 pairs to try, each checked for equality and distance.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "n", value: "4" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "j = 1: compare 1 with 2",
          body:
            "Highlight exactly the two cells being compared: `nums[0] = 1` and `nums[1] = 2`. They differ, so the `and` short-circuits - the distance is not even computed for this pair.\n\n`j` moves one step right.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "1 vs 2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "nums[j]", value: "2" },
                { name: "equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 2: compare 1 with 3",
          body:
            "Next pair: `1` vs `3`. Still different, so again there is no distance to measure.\n\nThe only remaining partner for `i = 0` is index 3 - which also holds 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 vs 3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "nums[j]", value: "3" },
                { name: "equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 3: 1 equals 1 - measure the gap",
          body:
            "Now `nums[0] == nums[3] == 1`. Equality alone is not enough - the pair must also be close. Before any decision, compute the index distance: `j - i = 3 - 0 = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 == 1", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "index distance",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
            },
          ],
        },
        {
          title: "3 ≤ k = 3 → return true",
          body:
            "The distance is exactly 3 and `k = 3`, so `3 <= 3` is true. Both conditions hold: return `True`.\n\nHad the distance been 4, this pair would be rejected and the scan would continue with the next `j`, then the next `i`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 3: "found", 1: "muted", 2: "muted" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 == 1", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "index distance",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ k = 3",
            },
            { kind: "answer", label: "return", value: "true", sub: "indices 0 and 3 both hold 1" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-set",
      name: "Sliding window set",
      tagline: "Keep a set of the last k values - a repeat inside it is automatically nearby.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "window = set()",
        "for i, num in enumerate(nums):",
        "    if i > k:",
        "        window.remove(nums[i - k - 1])",
        "    if num in window:",
        "        return True",
        "    window.add(num)",
        "return False",
      ],
      code: `def contains_nearby_duplicate(nums, k):
    window = set()
    for i, num in enumerate(nums):
        if i > k:
            window.remove(nums[i - k - 1])
        if num in window:
            return True
        window.add(num)
    return False`,
      steps: [
        {
          title: "Keep only the last k values",
          body:
            "Flip the problem around: a duplicate is nearby exactly when a value **repeats inside k + 1 consecutive positions**.\n\nSo keep a set of at most `k` recent values - just before checking `nums[i]`, the set holds values from `nums[i-k..i-1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "window", entries: [], emptyHint: "empty - nothing recent yet" },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "i = 0: add 1",
          body:
            "`1` is not in the window, so add it. From now on the set answers the question *have I seen this value in the last k positions?* in a single probe.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "window", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 1, 2: add 2 and 3",
          body:
            "Neither `2` nor `3` is present, so the window simply grows to `{1, 2, 3}`. No repeat has appeared yet, so no pair can be nearby.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "i = 3: evict first? 3 > k = 3 is no",
          body:
            "When `i > k`, the value at `i - k - 1` is too far behind and must leave the window before the check.\n\nHere `3 > 3` is false, so nothing is evicted. With `k = 2`, index 0 would be removed first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "k", value: "3" },
                { name: "i > k", value: "no", state: "muted" },
                { name: "evict", value: "nothing" },
              ],
            },
          ],
        },
        {
          title: "i = 3: is 1 in the window?",
          body:
            "Probe the set: `1` is there, added at index 0. Because the set only ever holds the previous k indexes, any repeat found here is automatically nearby - and `3 - 0 = 3 <= 3` confirms it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 3: "active" },
              pointers: [
                { name: "stored", index: 0, tone: "mint" },
                { name: "i", index: 3 },
              ],
              connectors: [{ from: 0, to: 3, label: "1 repeats", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            {
              kind: "calc",
              label: "index distance",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ k = 3",
            },
          ],
        },
        {
          title: "Return true",
          body:
            "A value repeated inside the window, so the answer is `True`. Every element enters and leaves the set at most once - linear time, and the set never holds more than k values.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(k) space" }],
        },
      ],
    },
    {
      id: "hash-last-index",
      name: "Hash of last index",
      tagline: "Remember where each value was last seen - a repeat is one subtraction away from a verdict.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "last = {}",
        "for i, num in enumerate(nums):",
        "    if num in last:",
        "        if i - last[num] <= k:",
        "            return True",
        "    last[num] = i",
        "return False",
      ],
      code: `def contains_nearby_duplicate(nums, k):
    last = {}
    for i, num in enumerate(nums):
        if num in last:
            if i - last[num] <= k:
                return True
        last[num] = i
    return False`,
      steps: [
        {
          title: "Value → last index seen",
          body:
            "Instead of a set of values, remember **where** each value was last seen: `last[value] = index`. When a value repeats, the gap is just `i - last[num]` - one subtraction.\n\nThe map starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [], emptyHint: "no values seen yet" },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "i = 0: store 1 → 0",
          body:
            "`1` is not in `last`, so record its index: `last[1] = 0`. If 1 shows up again, this row is the reference point.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "1", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 1, 2: store 2 → 1, 3 → 2",
          body:
            "Each new value is recorded with its index. The map now remembers everything seen so far, always at the **latest** index.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 1 was seen at 0",
          body:
            "`num = 1` is already a key in `last`, pointing at index 0. That single dictionary probe gives us the previous index of this value.\n\nNow the distance can be computed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 3: "active" },
              pointers: [
                { name: "stored", index: 0, tone: "mint" },
                { name: "i", index: 3 },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Distance: 3 − 0 = 3",
          body:
            "Current index minus stored index: `i - last[1] = 3 - 0 = 3`. Just the arithmetic - no verdict yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "stored", index: 0 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "i − last[1]", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "calc", label: "i − last[1]", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "3 ≤ k = 3 → return true",
          body:
            "The distance 3 is within `k = 3`, so return `True` immediately. If it had been larger, `last[1]` would be updated to 3 and the loop would continue - always keeping the most recent index.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why update last[num]?",
            text: "The closest repeat is always against the most recent occurrence, so overwriting the old index can only help the next comparison.",
          },
          visual: [
            {
              kind: "calc",
              label: "i − last[1]",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ k = 3",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
