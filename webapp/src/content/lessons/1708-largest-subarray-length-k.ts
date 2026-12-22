import type { Lesson } from "../../lib/types";

export const largestSubarrayLengthK: Lesson = {
  question: 1708,
  statement:
    "Given an integer array `nums` whose values are all distinct and an integer `k`, return the largest subarray of `nums` of length `k`. Subarrays are compared lexicographically: the first position where two subarrays differ decides which is larger.",
  example: {
    input: "nums = [1, 4, 5, 2, 3], k = 3",
    output: "[5, 2, 3]",
    explanation:
      "The length-3 subarrays are [1,4,5], [4,5,2] and [5,2,3]. The last one is largest because its first element 5 beats 4 and 1.",
  },
  tags: ["Array", "Sliding Window"],
  approaches: [
    {
      id: "brute-slices",
      name: "Brute force slices",
      tagline: "Cut out every window of length k and keep the lexicographically largest one.",
      time: "O((n − k + 1) · k)",
      space: "O(k)",
      pseudocode: [
        "best = []",
        "for i from 0 to n - k:",
        "    sub = nums[i : i + k]",
        "    if sub > best:",
        "        best = sub",
        "return best",
      ],
      code: `def largest_subarray(nums, k):
    best = []
    for i in range(len(nums) - k + 1):
        sub = nums[i:i + k]
        if sub > best:
            best = sub
    return best`,
      steps: [
        {
          title: "Three windows fit here",
          body:
            "`n = 5` and `k = 3`, so a window can start at 0, 1 or 2 - a later start would run off the end. The brute force builds all three slices and remembers the biggest.\n\n`best` starts as the empty list, which loses to every real window.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "k", value: "3" },
                { name: "windows", value: "3" },
                { name: "best", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 → sub = [1, 4, 5]",
          body: "Slice out the first window: `nums[0:3] = [1, 4, 5]`. Nothing is compared yet - we only materialise the candidate.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "sub", values: [1, 4, 5] },
          ],
        },
        {
          title: "Empty best → keep [1, 4, 5]",
          body:
            "`[1, 4, 5] > []` is trivially true, so the candidate becomes the new best: `best = [1, 4, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "best", values: [1, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "vars",
              items: [
                { name: "compare", value: "[1,4,5] > [] → True" },
                { name: "best", value: "[1, 4, 5]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1 → sub = [4, 5, 2]",
          body: "Slide the window one position right and slice again: `nums[1:4] = [4, 5, 2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "sub", values: [4, 5, 2] },
          ],
        },
        {
          title: "Compare: 4 vs 1",
          body:
            "Lists compare element by element. The first entries already differ: `4 > 1`, so `[4, 5, 2] > [1, 4, 5]` - the rest of the elements never matter here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "best", values: [1, 4, 5], states: { 0: "compare" } },
            { kind: "array", label: "sub", values: [4, 5, 2], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "sub[0] vs best[0]",
              left: "4",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "first difference decides",
            },
          ],
        },
        {
          title: "best = [4, 5, 2]",
          body: "The comparison was true, so the candidate replaces the old best.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "array", label: "best", values: [4, 5, 2], states: { 0: "found", 1: "found", 2: "found" } }],
        },
        {
          title: "i = 2 → sub = [5, 2, 3]",
          body:
            "The last window starts at `n - k = 2`: `nums[2:5] = [5, 2, 3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 2: "active", 3: "active", 4: "active" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "sub", values: [5, 2, 3] },
          ],
        },
        {
          title: "Compare: 5 vs 4",
          body: "Again the first elements differ: `5 > 4`, so `[5, 2, 3]` wins before any other element is examined.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "best", values: [4, 5, 2], states: { 0: "compare" } },
            { kind: "array", label: "sub", values: [5, 2, 3], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "sub[0] vs best[0]",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "first difference decides",
            },
          ],
        },
        {
          title: "best = [5, 2, 3]",
          body: "The final candidate is the largest, so `best` now holds `[5, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "array", label: "best", values: [5, 2, 3], states: { 0: "found", 1: "found", 2: "found" } }],
        },
        {
          title: "Return the winner",
          body: "The loop is over and `best` holds the answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[5, 2, 3]",
              sub: "largest of the 3 windows",
            },
          ],
        },
      ],
    },
    {
      id: "compare-starts",
      name: "Compare candidate starts",
      tagline: "Keep one best start index and challenge it with each later start.",
      time: "O((n − k) · k)",
      space: "O(k)",
      pseudocode: [
        "best = 0",
        "for i from 1 to n - k:",
        "    if nums[i:i+k] > nums[best:best+k]:",
        "        best = i",
        "return nums[best:best+k]",
      ],
      code: `def largest_subarray(nums, k):
    best = 0
    for i in range(1, len(nums) - k + 1):
        if nums[i:i + k] > nums[best:best + k]:
            best = i
    return nums[best:best + k]`,
      steps: [
        {
          title: "best = 0 → window [1, 4, 5]",
          body:
            "Instead of storing whole slices, remember only the start index of the best window so far. Start with index 0.\n\nIts window is `nums[0:3] = [1, 4, 5]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              window: { from: 0, to: 2 },
              pointers: [{ name: "best", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1: challenge with [4, 5, 2]",
          body: "The next start is 1. Build its window `nums[1:4] = [4, 5, 2]` and prepare to compare it with the current champion.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              pointers: [
                { name: "best", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "array", label: "best window", values: [1, 4, 5] },
            { kind: "array", label: "candidate", values: [4, 5, 2] },
          ],
        },
        {
          title: "Compare: 4 vs 1",
          body:
            "`[4, 5, 2] > [1, 4, 5]`? The first elements already answer it: `4 > 1` → True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "best window", values: [1, 4, 5], states: { 0: "compare" } },
            { kind: "array", label: "candidate", values: [4, 5, 2], states: { 0: "compare" } },
            { kind: "calc", left: "4", op: ">", right: "1", result: "True", verdict: "match", verdictText: "candidate wins" },
          ],
        },
        {
          title: "best = 1",
          body: "The candidate won, so the best start becomes 1. The old window is forgotten.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              window: { from: 1, to: 3 },
              pointers: [{ name: "best", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2: challenge with [5, 2, 3]",
          body: "Last valid start: `i = 2`, candidate `nums[2:5] = [5, 2, 3]` against the champion `[4, 5, 2]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              pointers: [
                { name: "best", index: 1, tone: "mint" },
                { name: "i", index: 2 },
              ],
            },
            { kind: "array", label: "best window", values: [4, 5, 2] },
            { kind: "array", label: "candidate", values: [5, 2, 3] },
          ],
        },
        {
          title: "Compare: 5 vs 4",
          body: "`5 > 4` → the candidate is larger again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "best window", values: [4, 5, 2], states: { 0: "compare" } },
            { kind: "array", label: "candidate", values: [5, 2, 3], states: { 0: "compare" } },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True", verdict: "match", verdictText: "candidate wins" },
          ],
        },
        {
          title: "best = 2",
          body: "The last candidate takes the lead, so `best = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              window: { from: 2, to: 4 },
              pointers: [{ name: "best", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Return nums[2:5]",
          body:
            "Slice at the winning start: `nums[2:5] = [5, 2, 3]`.\n\nWe compared `n - k` pairs of slices, each up to `k` long - the same worst case as the brute force, with less copying.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              window: { from: 2, to: 4 },
              states: { 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[5, 2, 3]", sub: "nums[best:best+k]" },
          ],
        },
      ],
    },
    {
      id: "largest-first-element",
      name: "Largest first element",
      tagline: "With distinct values the window starting at the biggest value wins - find that index only.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "start = 0",
        "for i from 1 to n - k:",
        "    if nums[i] > nums[start]:",
        "        start = i",
        "return nums[start:start+k]",
      ],
      code: `def largest_subarray(nums, k):
    start = 0
    for i in range(1, len(nums) - k + 1):
        if nums[i] > nums[start]:
            start = i
    return nums[start:start + k]`,
      steps: [
        {
          title: "Only starts 0..2 are valid",
          body:
            "A window of length `k = 3` must fit inside 5 cells, so its start is at most `n - k = 2`. Starts 3 and 4 would run past the end.\n\nHere is the key fact: two length-k subarrays starting at `i < j` have **different** first elements (all values are distinct), and the one with the larger first element is lexicographically larger. So the winner is simply the window starting at the largest value among indices 0..2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "muted", 4: "muted" },
              caption: "highlighted indices can start a length-3 window",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "k", value: "3" },
                { name: "last start", value: "n − k = 2" },
              ],
            },
          ],
        },
        {
          title: "start = 0, value 1",
          body: "Scan the valid starts and track the largest value seen. Index 0 holds 1, so `start = 0` for now.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "vars", items: [{ name: "nums[start]", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 4 > 1?",
          body: "Compare the next valid value with the current champion: `nums[1] = 4` against `nums[0] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "1", result: "True", verdict: "match", verdictText: "new champion" },
          ],
        },
        {
          title: "start = 1, value 4",
          body: "4 is bigger, so index 1 becomes the new champion.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              pointers: [{ name: "start", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "nums[start]", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 5 > 4?",
          body: "Last valid start: `nums[2] = 5` against the champion 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "start", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True", verdict: "match", verdictText: "new champion" },
          ],
        },
        {
          title: "start = 2, value 5",
          body: "5 is the maximum among the valid starts, so `start = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              pointers: [{ name: "start", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "nums[start]", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Return [5, 2, 3]",
          body:
            "Slice from the champion: `nums[2:5] = [5, 2, 3]`.\n\nOne linear scan, no window comparisons - the distinct-values guarantee did all the hard work.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 4, 5, 2, 3],
              states: { 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            { kind: "answer", label: "return", value: "[5, 2, 3]", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
