import type { Lesson } from "../../lib/types";

export const findAnagramMappings: Lesson = {
  question: 760,
  statement:
    "Given two integer arrays `nums1` and `nums2` where `nums2` is an anagram of `nums1`, return a mapping `P` such that `P[i]` is the index in `nums2` of the element `nums1[i]`. If several mappings are valid, return any of them.",
  example: {
    input: "nums1 = [12, 28, 46, 32, 50], nums2 = [50, 12, 32, 46, 28]",
    output: "[1, 4, 3, 2, 0]",
    explanation:
      "nums2[1] = 12, nums2[4] = 28, nums2[3] = 46, nums2[2] = 32, nums2[0] = 50 - one position per value.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "brute-force-scan",
      name: "Brute force scan",
      tagline: "For each value of nums1, walk nums2 from the left until the same value shows up.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "result, used = [], set()",
        "for x in nums1:",
        "    for j, y in enumerate(nums2):",
        "        if y == x and j not in used:",
        "            result.append(j)",
        "            used.add(j)",
        "            break",
        "return result",
      ],
      code: `def anagram_mappings(nums1, nums2):
    result = []
    used = set()
    for x in nums1:
        for j, y in enumerate(nums2):
            if y == x and j not in used:
                result.append(j)
                used.add(j)
                break
    return result`,
      steps: [
        {
          title: "Take x = 12, start j at 0",
          body:
            "The most literal idea: for each value in nums1, walk nums2 from the left until the same value appears. `used` remembers indices already handed out, so duplicate values get different positions.\n\nThe first x is nums1[0] = 12.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "12" },
                { name: "result", value: "[]" },
                { name: "used", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "50 == 12? No → j moves on",
          body:
            "Compare nums2[0] = 50 with x = 12: `50 == 12` is False, so this cell cannot be the answer. `j` advances to 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              left: "50",
              op: "==",
              right: "12",
              result: "False",
              verdict: "too-big",
              verdictText: "different value → next j",
            },
          ],
        },
        {
          title: "12 == 12 → found at j = 1",
          body:
            "Now compare nums2[1] = 12 with x: `12 == 12` is True, and index 1 is not in `used`. The match is confirmed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              left: "12",
              op: "==",
              right: "12",
              result: "True",
              verdict: "match",
              verdictText: "same value, index still free",
            },
          ],
        },
        {
          title: "Append 1 → result = [1]",
          body:
            "The match is recorded: `result` gets j = 1 and `used` gets {1}. `break` ends the inner loop and x moves on to 28.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "used", value: "{1}", state: "found" }] },
          ],
        },
        {
          title: "x = 28: scan to j = 4",
          body:
            "Walk nums2 again: 50, 12, 32, 46 all differ from 28. At j = 4 compute `28 == 28` → True, so the position is found.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "calc",
              left: "28",
              op: "==",
              right: "28",
              result: "True",
              verdict: "match",
              verdictText: "found at 4",
            },
          ],
        },
        {
          title: "Append 4 → result = [1, 4]",
          body: "The index is known, so append it: `result` becomes [1, 4] and `used` becomes {1, 4}.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: [1, 4], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "The remaining three repeat the scan",
          body:
            "46 is found at j = 3, 32 at j = 2, 50 at j = 0 - each by the same compare-then-append loop.\n\n`result` = [1, 4, 3, 2, 0]. Nothing is reused between values, so the scans overlap heavily.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "With n values and n positions the nested loop can do about n² comparisons. The map approaches below do one pass instead.",
          },
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "array", label: "result", values: [1, 4, 3, 2, 0] },
          ],
        },
        {
          title: "Return [1, 4, 3, 2, 0]",
          body:
            "Every value is paired with a position. The nested loop can compare each x against almost every index of nums2, so the worst case is O(n²).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 4, 3, 2, 0]",
              sub: "P[i] = index of nums1[i] in nums2",
            },
          ],
        },
      ],
    },
    {
      id: "sort-both-by-value",
      name: "Sort both sides by value",
      tagline: "Read both arrays in sorted-by-value order: equal values line up one-to-one, so the indices pair up too.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "order1 = indices of nums1 sorted by value",
        "order2 = indices of nums2 sorted by value",
        "result = [0] * len(nums1)",
        "for i, j in zip(order1, order2):",
        "    result[i] = j",
        "return result",
      ],
      code: `def anagram_mappings(nums1, nums2):
    order1 = sorted(range(len(nums1)), key=lambda i: nums1[i])
    order2 = sorted(range(len(nums2)), key=lambda j: nums2[j])
    result = [0] * len(nums1)
    for i, j in zip(order1, order2):
        result[i] = j
    return result`,
      steps: [
        {
          title: "Sort nums1's indices by value",
          body:
            "If both arrays are read in sorted-by-value order, equal values line up one-to-one. Build the index order of nums1: values 12, 28, 32, 46, 50 belong to indices 0, 1, 3, 2, 4.\n\nEach cell shows an index; the small label under it is the value at that index.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [12, 28, 46, 32, 50] },
            {
              kind: "array",
              label: "order1 (indices, sorted by value)",
              values: [0, 1, 3, 2, 4],
              indexLabels: [12, 28, 32, 46, 50],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "cell = original index · label = value",
            },
          ],
        },
        {
          title: "Sort nums2's indices by value",
          body:
            "Same for nums2: value 12 sits at 1, 28 at 4, 32 at 2, 46 at 3, 50 at 0 → order2 = [1, 4, 2, 3, 0].",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums2", values: [50, 12, 32, 46, 28] },
            {
              kind: "array",
              label: "order2 (indices, sorted by value)",
              values: [1, 4, 2, 3, 0],
              indexLabels: [12, 28, 32, 46, 50],
              caption: "cell = original index · label = value",
            },
          ],
        },
        {
          title: "Zip the two orders",
          body:
            "Position by position the values are equal (both orders are sorted), so each pair `(i, j)` says: nums1[i] and nums2[j] are the same number. The pairs are (0,1), (1,4), (3,2), (2,3), (4,0).\n\nNow write `result[i] = j` for each pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "pairs (i ↔ j)",
              values: ["0↔1", "1↔4", "3↔2", "2↔3", "4↔0"],
            },
            { kind: "array", label: "result", values: [0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "First two pairs fill result[0] and result[1]",
          body:
            "Pair (0, 1): result[0] = 1. Pair (1, 4): result[1] = 4. The pair index is the position in nums1, the paired index is the position in nums2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 4, 0, 0, 0],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
          ],
        },
        {
          title: "Next two pairs swap positions",
          body:
            "Pair (3, 2) writes result[3] = 2, and pair (2, 3) writes result[2] = 3 - values are assigned to the **original** index i, not in sorted order.\n\nresult = [1, 4, 3, 2, 0].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 4, 3, 2, 0],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Last pair → return",
          body:
            "Pair (4, 0) gives result[4] = 0. Done: [1, 4, 3, 2, 0]. Both sorts dominate at O(n log n), and duplicates stay correct because equal values are paired in sorted runs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: [1, 4, 3, 2, 0], states: { 4: "found" } },
            {
              kind: "answer",
              label: "return",
              value: "[1, 4, 3, 2, 0]",
              sub: "O(n log n) · pair indices by sorted value",
            },
          ],
        },
      ],
    },
    {
      id: "index-map",
      name: "Index map",
      tagline: "Walk nums2 once and remember where each value lives; then every lookup in nums1 is O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "where = {}                       # value -> list of indices in nums2",
        "for i, x in enumerate(nums2):",
        "    where.setdefault(x, []).append(i)",
        "result = []",
        "for x in nums1:",
        "    result.append(where[x].pop())",
        "return result",
      ],
      code: `def anagram_mappings(nums1, nums2):
    where = {}
    for i, x in enumerate(nums2):
        where.setdefault(x, []).append(i)
    result = []
    for x in nums1:
        result.append(where[x].pop())
    return result`,
      steps: [
        {
          title: "Scan nums2: 50 is at 0",
          body:
            "Flip the question: instead of searching nums2 for every value of nums1, walk nums2 **once** and remember where each value lives: `where[value].append(index)`.\n\nFirst: where[50] = [0]. A list is stored because a value may repeat.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why a list",
            text: "If 46 appeared twice in nums2, where[46] would hold both indices and pop() would hand them out one at a time - one per occurrence in nums1.",
          },
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "where", entries: [{ key: "50", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "12 is at 1",
          body:
            "`where[12] = [1]`. The map now answers 'where is 12?' in one lookup instead of a scan.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [50, 12, 32, 46, 28],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "where",
              entries: [
                { key: "50", value: "[0]" },
                { key: "12", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Finish the map: 32 → 2, 46 → 3, 28 → 4",
          body:
            "After one full pass: where = {50: [0], 12: [1], 32: [2], 46: [3], 28: [4]}. Every value knows its position(s) - this is the only pass over nums2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "where (complete)",
              entries: [
                { key: "50", value: "[0]" },
                { key: "12", value: "[1]" },
                { key: "32", value: "[2]" },
                { key: "46", value: "[3]" },
                { key: "28", value: "[4]" },
              ],
            },
          ],
        },
        {
          title: "x = 12: look up [1], pop → 1",
          body:
            "Now walk nums1. For 12 the map holds [1]; `pop()` removes and returns it, so `result` gets 1.\n\nLookup happens before the append: the index is known first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "where[12]", entries: [{ key: "12", value: "[1]", state: "found" }] },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "x = 28 → 4",
          body: "where[28] is [4], so append 4: result = [1, 4].",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "where[28]", entries: [{ key: "28", value: "[4]", state: "found" }] },
            { kind: "array", label: "result", values: [1, 4], states: { 1: "found" } },
          ],
        },
        {
          title: "x = 46 → 3",
          body: "where[46] is [3], so append 3: result = [1, 4, 3].",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "hash", label: "where[46]", entries: [{ key: "46", value: "[3]", state: "found" }] },
            { kind: "array", label: "result", values: [1, 4, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "x = 32 → 2",
          body:
            "where[32] is [2], so append 2: result = [1, 4, 3, 2]. Note the output position 3 holds 2 while output position 2 holds 3 - the mapping is a permutation, not sorted order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "hash", label: "where[32]", entries: [{ key: "32", value: "[2]", state: "found" }] },
            { kind: "array", label: "result", values: [1, 4, 3, 2], states: { 3: "found" } },
          ],
        },
        {
          title: "x = 50 → 0",
          body:
            "where[50] is [0], so append 0. Every lookup is O(1) on average and both arrays are scanned once: O(n) time, O(n) space - the optimal approach.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [12, 28, 46, 32, 50],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "hash", label: "where[50]", entries: [{ key: "50", value: "[0]", state: "found" }] },
            {
              kind: "answer",
              label: "return",
              value: "[1, 4, 3, 2, 0]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
