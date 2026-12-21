import type { Lesson } from "../../lib/types";

export const containsDuplicate: Lesson = {
  question: 217,
  statement:
    "Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.",
  example: {
    input: "nums = [1,2,3,1]",
    output: "true",
    explanation: "1 appears at index 0 and again at index 3.",
  },
  tags: ["Array", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Compare every pair until two values are equal.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        if nums[i] == nums[j]:",
        "            return True",
        "return False",
      ],
      code: `def contains_duplicate(nums):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] == nums[j]:
                return True
    return False`,
      steps: [
        {
          title: "Pin i = 0, start j = 1",
          body:
            "Every pair of positions `i < j` is a candidate. Fix `i = 0` and let `j` walk over every index to its right.\n\nWith `n = 4` that is 4·3/2 = **6 pairs** to try.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Compare 1 and 2",
          body:
            "The current pair is `nums[0] = 1` and `nums[1] = 2`. The comparison is computed first: `1 == 2` is `False`.\n\nNothing is equal, so `j` simply moves on.",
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
            },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "1 vs 3 → still different",
          body: "`j = 2` now: `1 == 3` is `False` again. Only the cell under `j` changes.",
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
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "1 vs 1 → equal!",
          body:
            "`j = 3`: this time `nums[3] = 1` equals `nums[0] = 1`, so `1 == 1` is `True`.\n\nThe condition fires - but first we finish computing, then act.",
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
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "duplicate found",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The pair matched, so the function returns `True` immediately - the remaining pairs are never checked.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why this is the slow version",
            text: "Worst case (all values distinct) checks n·(n−1)/2 pairs. For n = 100,000 that is about 5 billion comparisons.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 3: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "True", sub: "nums[0] == nums[3]" },
          ],
        },
      ],
    },
    {
      id: "sort-adjacent",
      name: "Sort + check neighbors",
      tagline: "Sort once - then duplicates are forced to sit next to each other.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "for i in 1..n-1:",
        "    if nums[i] == nums[i-1]:",
        "        return True",
        "return False",
      ],
      code: `def contains_duplicate(nums):
    nums.sort()
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            return True
    return False`,
      steps: [
        {
          title: "Sort the array",
          body:
            "Sorting groups equal values together: `[1,2,3,1]` becomes `[1,1,2,3]`.\n\nAfter this, a duplicate can only ever hide in two neighboring cells.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 3],
              states: { 0: "compare", 1: "compare" },
              caption: "the two 1s are now neighbors",
            },
            { kind: "vars", items: [{ name: "comparisons", value: "n − 1 = 3" }] },
          ],
        },
        {
          title: "Only adjacent pairs matter",
          body:
            "`i` runs from 1: each cell is compared with the one on its left. That is only `n − 1 = 3` comparisons instead of 6.\n\nStart with `i = 1`, so the first pair is `nums[1]` and `nums[0]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "pair 1", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "pairs", value: "3" }] },
          ],
        },
        {
          title: "Compare 1 with 1 → equal",
          body:
            "Compute the comparison: `nums[1] == nums[0]` is `1 == 1`, which is `True`.\n\nTwo equal neighbors means the value occurs at least twice.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "1 == 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "adjacent duplicate",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The neighbors matched, so return `True`.\n\nHad they differed, `i` would advance and compare the next neighbor pair; if the loop finished without a match, the array would be duplicate-free and the function would return `False`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [1, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set",
      tagline: "One pass: remember each value, and check before inserting.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "for num in nums:",
        "    if num in seen:",
        "        return True",
        "    seen.add(num)",
        "return False",
      ],
      code: `def contains_duplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False`,
      steps: [
        {
          title: "Start with an empty set",
          body:
            "A set answers “have I met this before?” in O(1) on average. Walk the array once, remembering values as you go.\n\nFirst value is `1`, and `seen` is empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty set" },
            { kind: "vars", items: [{ name: "num", value: "1" }] },
          ],
        },
        {
          title: "Check 1 in seen → miss",
          body:
            "Look the value up **before** storing anything: `1 in seen` is `False`, because the set is empty.\n\nNo duplicate yet - the next line will insert it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "1 not found" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "num in seen?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Remember 1",
          body:
            "The lookup missed, so insert it: `seen.add(1)`. From now on a second 1 would be detected instantly.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "2: check → miss",
          body: "Next value `2`: `2 in seen` is `False`. Same rhythm - check first, insert after.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "num", value: "2" },
                { name: "num in seen?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Remember 2",
          body: "Insert 2. The set now holds every value from the first two positions.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3: check → miss",
          body: "`3 in seen` is `False` as well - nothing stored so far equals 3.",
          pseudoLine: 3,
          codeLine: 4,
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
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "3" },
                { name: "num in seen?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Remember 3",
          body: "Insert 3. Three values remembered, all distinct so far.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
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
          ],
        },
        {
          title: "1 again: check → FOUND",
          body:
            "The last value is `1`. Before inserting, check: `1 in seen` is `True` - it was stored at index 0.\n\nThe check-before-insert order is what catches it: the set already knows this value.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "stored", index: 0, tone: "mint" },
                { name: "i", index: 3 },
              ],
              connectors: [{ from: 0, to: 3, label: "1 == 1", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "num in seen?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "A value was already in the set, so return `True` - the rest of the array is never touched.\n\nThe reference one-liner `len(nums) > len(set(nums))` is the same idea without the early exit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 3: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
