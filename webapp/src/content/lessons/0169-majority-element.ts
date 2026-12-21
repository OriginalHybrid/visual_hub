import type { Lesson } from "../../lib/types";

export const majorityElement: Lesson = {
  question: 169,
  statement:
    "Given an array `nums` of size `n`, return the majority element - the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.",
  example: {
    input: "nums = [3, 2, 3]",
    output: "3",
    explanation: "3 appears 2 times and 2 > ⌊3 / 2⌋ = 1. In [2, 2, 1, 1, 1, 2, 2] the answer is 2.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Counting"],
  approaches: [
    {
      id: "brute",
      name: "Check every candidate",
      tagline: "For each value, rescan the whole array and count it. Stop when a count passes n / 2.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "for x in nums:",
        "    count = 0",
        "    for y in nums:",
        "        if y == x: count += 1",
        "    if count > n // 2: return x",
        "return -1",
      ],
      code: `def majority_element(nums):
    n = len(nums)
    for x in nums:
        count = 0
        for y in nums:
            if y == x:
                count += 1
        if count > n // 2:
            return x
    return -1`,
      steps: [
        {
          title: "Try x = 3 as a candidate",
          body:
            "Every element is a possible majority, so the brute force tests each one. Take `x = nums[0] = 3` and prepare to rescan the whole array.\n\n`n = 3`, and `count` restarts at 0 for every candidate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "candidate", value: "3" }] },
          ],
        },
        {
          title: "Reset count and scan y from 0",
          body:
            "For this candidate `count = 0`, and the inner loop walks `y` over every index again.\n\nNothing is remembered between candidates - that is what makes this version slow.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "y = 3: 3 == 3 → count = 1",
          body:
            "Compare the cell under `y` with the candidate: `3 == 3` is true. Compute the new count: `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "y == x", value: "3 == 3 → true" }] },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "y = 2: 2 == 3 → count stays 1",
          body: "Next cell: `2 == 3` is false, so the count is untouched: it stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "y == x", value: "2 == 3 → false" }, { name: "count", value: "1" }],
            },
          ],
        },
        {
          title: "y = 3: 3 == 3 → count = 2",
          body:
            "The last cell matches again: `3 == 3` is true, so `count = 1 + 1 = 2`.\n\nThe full scan is done and 3 was seen twice.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "y == x", value: "3 == 3 → true" }] },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Compare with half: 3 // 2 = 1",
          body:
            "Before deciding anything, compute the threshold: `n // 2 = 3 // 2 = 1`. A majority needs a count **greater than** this, not equal.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "n // 2", left: "3", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "2 > 1 → return 3",
          body:
            "The count 2 is greater than 1, so 3 is the majority element: return it.\n\nWorst case every candidate rescans the array: O(n²) time.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "With n values each candidate does a full n-cell scan: n · n comparisons. For n = 10⁵ that is 10¹⁰ checks.",
          },
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 3], states: { 0: "found", 1: "muted", 2: "found" } },
            {
              kind: "vars",
              items: [{ name: "count", value: "2", state: "found" }, { name: "n // 2", value: "1" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "count 2 > 1" },
          ],
        },
      ],
    },
    {
      id: "sort-middle",
      name: "Sort and take the middle",
      tagline: "The majority fills more than half the sorted array, so it must cover the middle index.",
      time: "O(n log n)",
      space: "O(n) for the sort buffer",
      pseudocode: ["nums.sort()", "mid = len(nums) // 2", "return nums[mid]"],
      code: `def majority_element(nums):
    nums.sort()
    mid = len(nums) // 2
    return nums[mid]`,
      steps: [
        {
          title: "Sort: equal values become neighbours",
          body:
            "`nums.sort()` turns `[3, 2, 3]` into `[2, 3, 3]`. Equal values are now adjacent, so the majority forms one contiguous block.\n\nIts length is what decides everything.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [2, 3, 3], states: { 1: "visited", 2: "visited" } },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "The majority block: two 3s",
          body:
            "In sorted order all copies of 3 sit together: the window covers indices 1..2, so the block has length 2.\n\nThat length is what we compare with half the array.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 3, 3],
              window: { from: 1, to: 2 },
              states: { 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "block(3)", value: "2" }] },
          ],
        },
        {
          title: "2 is longer than 3 / 2 = 1.5",
          body:
            "Compute half the array: `3 / 2 = 1.5`. Since `2 > 1.5`, the block is longer than half - and a block longer than half cannot avoid the middle index `n // 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "3", op: "/", right: "2", result: "1.5" },
            { kind: "vars", items: [{ name: "2 > 1.5", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Middle index: 3 // 2 = 1",
          body:
            "Compute the index to read: `len(nums) // 2 = 3 // 2 = 1`.\n\nIndex 1 lies inside the block of 3s.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 3, 3],
              pointers: [{ name: "mid", index: 1 }],
              states: { 1: "compare" },
            },
            { kind: "calc", left: "3", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "nums[1] = 3",
          body:
            "Read the cell under `mid`: `nums[1] = 3`.\n\nBecause the majority block covers the middle, whatever sits there is the majority element - no counting needed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 3, 3],
              states: { 0: "out", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "nums[mid]", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3 - O(n log n)",
          body:
            "The middle cell is the answer for the first example: 3.\n\nThe same idea on `[2, 2, 1, 1, 1, 2, 2]` gives sorted `[1, 1, 2, 2, 2, 2, 2]`, index 3 → 2. Sorting dominates the cost, and it rearranges the input; the counting approaches avoid both.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "time", value: "O(n log n)" },
                { name: "space", value: "O(n) sort buffer" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "sorted[3 // 2]" },
          ],
        },
      ],
    },
    {
      id: "hash-counts",
      name: "Hash map counts",
      tagline: "Tally each value as you scan and return the first tally that passes n / 2.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "half = len(nums) // 2",
        "for x in nums:",
        "    counts[x] = counts.get(x, 0) + 1",
        "    if counts[x] > half:",
        "        return x",
      ],
      code: `def majority_element(nums):
    counts = {}
    half = len(nums) // 2
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
        if counts[x] > half:
            return x`,
      steps: [
        {
          title: "Set up counts and half",
          body:
            "`half = len(nums) // 2 = 3 // 2 = 1`: a majority must appear more than 1 time, so at least twice. `counts` starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "half", left: "3", op: "//", right: "2", result: "1" },
            { kind: "hash", label: "counts", entries: [], emptyHint: "nothing counted yet" },
            { kind: "array", label: "nums", values: [3, 2, 3], pointers: [{ name: "x", index: 0 }] },
          ],
        },
        {
          title: "x = 3: counts[3] = 0 + 1 = 1",
          body: "`counts.get(3, 0)` finds nothing and falls back to 0: `0 + 1 = 1`.\n\nA new row appears in the map.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "counts", entries: [{ key: "3", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Is 1 > 1? No",
          body:
            "Compare the tally with `half`: `counts[3] = 1` and `half = 1`. `1 > 1` is false - 3 has not reached a majority yet.\n\nKeep scanning.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "counts[3]", value: "1" },
                { name: "half", value: "1" },
                { name: "1 > 1", value: "false", state: "muted" },
              ],
            },
            { kind: "hash", label: "counts", entries: [{ key: "3", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = 2: counts[2] = 0 + 1 = 1",
          body: "2 is new too: `counts.get(2, 0) + 1 = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "3", value: "1" }, { key: "2", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Is 1 > 1? No again",
          body: "`counts[2] = 1` is still not above `half = 1`, so the scan continues.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "counts[2]", value: "1" },
                { name: "half", value: "1" },
                { name: "1 > 1", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 3 again: counts[3] = 1 + 1 = 2",
          body:
            "The stored count for 3 is 1, so the tally becomes `1 + 1 = 2`.\n\nBefore returning anything, compare again: is 2 above `half = 1`?",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "3", value: "2", state: "active" }, { key: "2", value: "1" }],
            },
          ],
        },
        {
          title: "2 > 1 → return 3",
          body:
            "The count passed `half`, so 3 is the majority element and the function returns immediately.\n\nEvery element was visited once: O(n) time and O(n) space for the map.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 3], states: { 0: "found", 1: "muted", 2: "found" } },
            {
              kind: "vars",
              items: [{ name: "counts[3]", value: "2", state: "found" }, { name: "half", value: "1" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "appears 2 > 3/2 times" },
          ],
        },
      ],
    },
    {
      id: "boyer-moore",
      name: "Boyer-Moore voting",
      tagline: "Pair each candidate with a different value and cancel them - the majority survives every cancellation.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "candidate, count = None, 0",
        "for x in nums:",
        "    if count == 0:",
        "        candidate = x",
        "    if x == candidate:",
        "        count += 1",
        "    else:",
        "        count -= 1",
        "return candidate",
      ],
      code: `def majority_element(nums):
    candidate, count = None, 0
    for x in nums:
        if count == 0:
            candidate = x
        if x == candidate:
            count += 1
        else:
            count -= 1
    return candidate`,
      steps: [
        {
          title: "Start with no candidate",
          body:
            "Boyer-Moore keeps one `candidate` and one `count`. Start with `candidate = None, count = 0`.\n\nA value and a different value cancel each other. The majority cannot be fully cancelled because it has more copies than everything else combined.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 2, 3] },
            {
              kind: "vars",
              items: [{ name: "candidate", value: "None" }, { name: "count", value: "0" }],
            },
          ],
        },
        {
          title: "x = 3: count is 0 → adopt 3",
          body:
            "The check `count == 0` comes first. It is true, so the current value becomes the candidate: `candidate = 3`.\n\nWhatever was cancelled before cannot contain the majority, so any value is a fine fresh candidate.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count == 0", value: "true", state: "active" },
                { name: "candidate", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare 3 with 3 → equal",
          body:
            "Now test `x == candidate`: `3 == 3` is true.\n\nEqual means this copy supports the candidate, so the count will grow.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "compare" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x == candidate", value: "3 == 3 → true" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "count = 0 + 1 = 1",
          body: "The supporting copy is counted: `0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "candidate", value: "3" }] },
          ],
        },
        {
          title: "x = 2: count 1 ≠ 0 → keep 3",
          body:
            "Move to the next value, 2. `count == 0` is false now, so the candidate is not replaced.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "candidate", value: "3" }] },
          ],
        },
        {
          title: "Compare 2 with 3 → different",
          body: "`2 == 3` is false. A different value has arrived - it cancels one supporting copy.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "vars", items: [{ name: "x == candidate", value: "2 == 3 → false" }] },
          ],
        },
        {
          title: "Cancel: count = 1 − 1 = 0",
          body:
            "The else branch subtracts one: `1 - 1 = 0`. The 3 and the 2 annihilate each other.\n\nA count of 0 means the next value will start fresh.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "muted", 1: "muted" },
              connectors: [{ from: 0, to: 1, label: "cancel", tone: "muted" }],
            },
            { kind: "calc", label: "count", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "x = 3: count is 0 → adopt 3",
          body: "The last value is 3 and the count is back to 0, so 3 becomes the candidate again: `candidate = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count == 0", value: "true" },
                { name: "candidate", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 == 3 → count = 1",
          body:
            "The last copy supports the candidate: `3 == 3` is true, so `count = 0 + 1 = 1`.\n\nThe array is exhausted.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "compare" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "vars", items: [{ name: "x == candidate", value: "3 == 3 → true" }] },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Return candidate = 3",
          body:
            "The loop ends and the candidate is returned: 3.\n\nThe guarantee: a cancellation removes one majority copy together with one non-majority copy, or two non-majority copies. The majority always outnumbers the rest, so it can never be fully cancelled.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why it works",
            text: "After any prefix, if the count is 0 the prefix is perfectly paired, so the majority of the whole array is still a majority of the suffix.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 3],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
