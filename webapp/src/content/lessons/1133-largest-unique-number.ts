import type { Lesson } from "../../lib/types";

export const largestUniqueNumber: Lesson = {
  question: 1133,
  statement:
    "Given an integer array `nums`, return the largest integer that appears exactly once. If no integer appears exactly once, return `-1`.",
  example: {
    input: "nums = [5,7,3,9,4,9,8,3,1]",
    output: "8",
    explanation: "The values that occur once are 1, 4, 5, 7 and 8 - the largest is 8.",
  },
  tags: ["Array", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every value, rescan the array to count it, and keep the largest unique one.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for x in nums:",
        "    count = 0",
        "    for y in nums:",
        "        if y == x:",
        "            count += 1",
        "    if count == 1:",
        "        best = max(best, x)",
        "return best",
      ],
      code: `def largest_unique_number(nums):
    best = -1
    for x in nums:
        count = 0
        for y in nums:
            if y == x:
                count += 1
        if count == 1:
            best = max(best, x)
    return best`,
      steps: [
        {
          title: "x = 5: count 1 → best = 5",
          body:
            "For every `x`, scan the whole array and count equal values. `x = nums[0] = 5`: only index 0 matches, so `count = 1`.\n\nA count of 1 means 5 is unique, so `best = max(-1, 5) = 5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "count", value: "1", state: "found" },
                { name: "best", value: "max(-1, 5) = 5" },
              ],
            },
          ],
        },
        {
          title: "x = 7: count 1 → best = 7",
          body:
            "`x = nums[1] = 7` also appears once. Compare with the current best: `best = max(5, 7) = 7`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "count", value: "1", state: "found" },
                { name: "best", value: "max(5, 7) = 7" },
              ],
            },
          ],
        },
        {
          title: "x = 3: count 2 → skip",
          body:
            "`x = nums[2] = 3` appears at indices 2 and 7, so `count = 2`.\n\nNot unique - `best` stays 7.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "compare", 8: "muted" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "count", value: "2", state: "muted" },
                { name: "best", value: "stays 7" },
              ],
            },
          ],
        },
        {
          title: "x = 9: count 2 → skip",
          body:
            "`x = nums[3] = 9` appears at indices 3 and 5: `count = 2`, so it is skipped too.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "muted", 5: "compare", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "9" },
                { name: "count", value: "2", state: "muted" },
                { name: "best", value: "stays 7" },
              ],
            },
          ],
        },
        {
          title: "x = 4: unique, but 4 < 7",
          body:
            "`x = nums[4] = 4` is unique (`count = 1`), yet `max(7, 4) = 7` - a unique value only wins if it is larger than the current best.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "x", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "count", value: "1", state: "found" },
                { name: "best", value: "max(7, 4) = 7" },
              ],
            },
          ],
        },
        {
          title: "x = 8: count 1 → best = 8",
          body:
            "`x = nums[6] = 8` is unique and `8 > 7`, so `best = max(7, 8) = 8`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "active", 7: "muted", 8: "muted" },
              pointers: [{ name: "x", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "8" },
                { name: "count", value: "1", state: "found" },
                { name: "best", value: "max(7, 8) = 8" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "The remaining values `9` and `3` are duplicates, and `1` is unique but smaller than 8. The final best is 8.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "found", 7: "muted", 8: "muted" },
            },
            { kind: "answer", label: "return", value: "8", sub: "largest value with count 1" },
          ],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + scan runs",
      tagline: "Sort descending so duplicates become neighbours - the first lone value is the answer.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums, reverse=True)",
        "for i in range(len(nums)):",
        "    left_ok = i == 0 or nums[i - 1] != nums[i]",
        "    right_ok = i == len(nums) - 1 or nums[i + 1] != nums[i]",
        "    if left_ok and right_ok:",
        "        return nums[i]",
        "return -1",
      ],
      code: `def largest_unique_number(nums):
    nums = sorted(nums, reverse=True)
    for i in range(len(nums)):
        left_ok = i == 0 or nums[i - 1] != nums[i]
        right_ok = i == len(nums) - 1 or nums[i + 1] != nums[i]
        if left_ok and right_ok:
            return nums[i]
    return -1`,
      steps: [
        {
          title: "Sort descending",
          body:
            "After sorting largest-first, equal values sit next to each other. A value is unique exactly when neither neighbour (where one exists) equals it - and the first such value from the left is the largest.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [9, 9, 8, 7, 5, 4, 3, 3, 1],
              caption: "largest → smallest",
            },
          ],
        },
        {
          title: "i = 0: right neighbour 9 → skip",
          body:
            "Check the right side: `nums[1] != nums[0]` is `9 != 9` → False. A value with an equal neighbour is a duplicate.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [9, 9, 8, 7, 5, 4, 3, 3, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "9", op: "≠", right: "9", result: "False", verdictText: "right neighbour equal → skip" },
          ],
        },
        {
          title: "i = 1: left neighbour 9 → skip",
          body:
            "`nums[0] != nums[1]` is `9 != 9` → False. The left check alone is enough to reject this 9.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [9, 9, 8, 7, 5, 4, 3, 3, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "9", op: "≠", right: "9", result: "False", verdictText: "left neighbour equal → skip" },
          ],
        },
        {
          title: "i = 2: left 9 ≠ 8 → True",
          body:
            "Now `nums[1] != nums[2]` is `9 != 8` → True - the 8 has no equal neighbour on the left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [9, 9, 8, 7, 5, 4, 3, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "9", op: "≠", right: "8", result: "True", verdict: "match", verdictText: "no duplicate on the left" },
          ],
        },
        {
          title: "i = 2: right 7 ≠ 8 → True",
          body:
            "`nums[3] != nums[2]` is `7 != 8` → True. Both sides are clean, so 8 is unique.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [9, 9, 8, 7, 5, 4, 3, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "7", op: "≠", right: "8", result: "True", verdict: "match", verdictText: "no duplicate on the right" },
          ],
        },
        {
          title: "Return 8",
          body:
            "`left_ok` and `right_ok` are both True, so we return `nums[2] = 8` immediately. Because the array is descending, the first unique value we meet is the largest one.\n\nIf the loop found nothing, we would return -1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [9, 9, 8, 7, 5, 4, 3, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "answer", label: "return", value: "8", sub: "first value with no equal neighbour" },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter",
      tagline: "Tally every value once, keep the values with count 1, and take their maximum.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "counts = Counter(nums)        # value -> occurrences",
        "unique = [v for v, c in counts.items() if c == 1]",
        "return max(unique, default=-1)",
      ],
      code: `from collections import Counter

def largest_unique_number(nums):
    counts = Counter(nums)
    unique = [v for v, c in counts.items() if c == 1]
    return max(unique, default=-1)`,
      steps: [
        {
          title: "Start an empty tally",
          body:
            "Instead of rescanning the array for each `x`, make one pass and tally occurrences in a dictionary: value → count.\n\nThe map starts empty; every value will add a row or bump an existing count.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "one pass will fill this" },
          ],
        },
        {
          title: "One pass fills the tally",
          body:
            "After visiting every element: 5, 7, 4, 8 and 1 have count 1, while 3 and 9 were each seen twice.\n\nThis is the whole O(n) cost - no nested scan.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 3, 9, 4, 9, 8, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "1" },
                { key: "7", value: "1" },
                { key: "3", value: "2" },
                { key: "9", value: "2" },
                { key: "4", value: "1" },
                { key: "8", value: "1" },
                { key: "1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Keep only count == 1",
          body:
            "Filter the map: rows with count 1 survive, rows with count 2 are thrown away. That leaves `[5, 7, 4, 8, 1]` in the order they were first seen.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "5", value: "1", state: "found" },
                { key: "7", value: "1", state: "found" },
                { key: "3", value: "2", state: "muted" },
                { key: "9", value: "2", state: "muted" },
                { key: "4", value: "1", state: "found" },
                { key: "8", value: "1", state: "found" },
                { key: "1", value: "1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "unique",
              values: [5, 7, 4, 8, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
          ],
        },
        {
          title: "Largest candidate: 8",
          body:
            "Compare the five survivors: `5`, `7`, `4`, `8`, `1` - the largest is **8**, so `max(unique) = 8`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: [5, 7, 4, 8, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "5, 7, 4, 8, 1" },
                { name: "max", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "Return the maximum of the unique values: `8`.\n\n`default=-1` quietly handles the empty case: if every value repeated, `max` would receive no arguments and return -1.",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Counting is one pass and the filter plus max is another - O(n) total. Sorting would cost O(n log n) for the same answer.",
          },
          visual: [{ kind: "answer", label: "return", value: "8", sub: "max of the values with count 1" }],
        },
      ],
    },
  ],
};
