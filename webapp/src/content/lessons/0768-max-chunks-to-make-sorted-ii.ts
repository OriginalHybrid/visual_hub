import type { Lesson } from "../../lib/types";

export const maxChunksToMakeSortedII: Lesson = {
  question: 768,
  statement:
    "Given an integer array `arr`, split it into some number of contiguous chunks and sort each chunk individually. Return the maximum number of chunks such that concatenating the sorted chunks produces the fully sorted array. The array may contain duplicates.",
  example: {
    input: "arr = [5, 4, 3, 2, 1]",
    output: "1",
    explanation:
      "The array is fully descending, so no cut is safe: the single chunk sorts to [1, 2, 3, 4, 5]. For [2, 1, 3, 4, 4] the answer is 4: [2, 1], [3], [4], [4].",
  },
  tags: ["Array", "Stack", "Greedy", "Sorting", "Monotonic Stack"],
  approaches: [
    {
      id: "resort-every-prefix",
      name: "Brute force: re-sort every prefix",
      tagline: "A cut after i is valid only if the first i+1 elements are exactly the smallest i+1 values - so just check it.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "target = sorted(arr)",
        "chunks = 1                    # the whole array is always one chunk",
        "for i in range(n - 1):",
        "    if sorted(arr[:i+1]) == target[:i+1]:",
        "        chunks += 1",
        "return chunks",
      ],
      code: `def max_chunks(arr):
    target = sorted(arr)
    chunks = 1
    for i in range(len(arr) - 1):
        if sorted(arr[:i + 1]) == target[:i + 1]:
            chunks += 1
    return chunks`,
      steps: [
        {
          title: "Sort a copy as the target",
          body:
            "After all chunks are sorted and glued together, the result must be the fully sorted array - call it `target`.\n\nSo a cut after index `i` is valid exactly when `arr[:i+1]`, sorted, equals `target[:i+1]`: the left part already holds the smallest values. Start with `chunks = 1` for the whole array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [5, 4, 3, 2, 1] },
            { kind: "array", label: "target = sorted(arr)", values: [1, 2, 3, 4, 5] },
            { kind: "vars", items: [{ name: "chunks", value: "1" }] },
          ],
        },
        {
          title: "i = 0: [5] vs [1]",
          body:
            "Sorted prefix `[5]`, target prefix `[1]`. Unequal - a cut here would leave `5` on the left of `1`, and no later sorting can fix that.\n\nNo cut, `chunks` stays 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "sorted(arr[:i+1])", value: "[5]" },
                { name: "target[:i+1]", value: "[1]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: [4, 5] vs [1, 2]",
          body:
            "The prefix now holds `5, 4` - sorted `[4, 5]`. The smallest two values are `[1, 2]`.\n\nStill unequal, still no cut.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "sorted(arr[:i+1])", value: "[4, 5]" },
                { name: "target[:i+1]", value: "[1, 2]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: [3, 4, 5] vs [1, 2, 3]",
          body:
            "Sorted prefix `[3, 4, 5]` vs target `[1, 2, 3]`. Both sides contain a 3, but the prefix has 4 and 5 where the target expects 1 and 2.\n\nNo cut.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "sorted(arr[:i+1])", value: "[3, 4, 5]" },
                { name: "target[:i+1]", value: "[1, 2, 3]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: [2, 3, 4, 5] vs [1, 2, 3, 4]",
          body:
            "The last possible cut: prefix `[2, 3, 4, 5]` against `[1, 2, 3, 4]`. The `1` still sits in the right part, so cutting would strand it on the wrong side.\n\nUnequal again - the loop ends with `chunks = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "sorted(arr[:i+1])", value: "[2, 3, 4, 5]" },
                { name: "target[:i+1]", value: "[1, 2, 3, 4]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "No cut passed, so the array is one single chunk: sort it all and the result is `target`.\n\nThe same check on `[2, 1, 3, 4, 4]` passes after i = 1, 2 and 3, giving 4 chunks - the second example.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Each prefix is sorted again from scratch: O(n² log n) time. The next approaches reuse work instead of repeating it.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one chunk: the whole array" },
          ],
        },
      ],
    },
    {
      id: "sort-indices",
      name: "Sort indices, track the farthest position",
      tagline: "Walk the values in sorted order. When the rightmost original index seen so far is the current rank, a chunk closes.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "idxs = indices of arr sorted by (value, index)",
        "chunks, max_i = 0, 0",
        "for i, idx in enumerate(idxs):",
        "    max_i = max(max_i, idx)",
        "    if max_i == i:",
        "        chunks += 1",
        "return chunks",
      ],
      code: `def max_chunks(arr):
    idxs = sorted(range(len(arr)), key=lambda i: (arr[i], i))
    chunks, max_i = 0, 0
    for i, idx in enumerate(idxs):
        max_i = max(max_i, idx)
        if max_i == i:
            chunks += 1
    return chunks`,
      steps: [
        {
          title: "Sort the indexes, not the values",
          body:
            "Take the positions `0..n-1` and sort them by the value they hold: value 1 is at position 4, value 2 at position 3, and so on - `idxs = [4, 3, 2, 1, 0]`.\n\n`idxs[i]` answers: where does the i-th smallest value live in the original array?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [5, 4, 3, 2, 1] },
            {
              kind: "array",
              label: "idxs",
              values: [4, 3, 2, 1, 0],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              caption: "position of the 1st, 2nd, ... smallest value",
            },
            { kind: "vars", items: [{ name: "chunks", value: "0" }, { name: "max_i", value: "0" }] },
          ],
        },
        {
          title: "i = 0: idx 4 → max_i 4",
          body:
            "The smallest value lives at position 4. Computing `max_i = max(0, 4) = 4` first, we then compare `4 == 0`? No: the smallest value is still four positions away from where it must end up.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "idxs",
              values: [4, 3, 2, 1, 0],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "idx", value: "4" }, { name: "max_i", value: "max(0, 4) = 4", state: "active" }] },
            { kind: "calc", left: "4", op: "==", right: "0", result: "False", verdict: "too-big", verdictText: "max_i is ahead of i → chunk still open" },
          ],
        },
        {
          title: "i = 1: idx 3 → max_i stays 4",
          body:
            "The 2nd smallest value (2) sits at position 3. `max(4, 3) = 4` - the right edge does not move left.\n\nCompare `4 == 1`? No. A cut after 1 would still have value 1 on the wrong side.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "idxs",
              values: [4, 3, 2, 1, 0],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "idx", value: "3" }, { name: "max_i", value: "max(4, 3) = 4", state: "active" }] },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "4 > 1 → no chunk yet" },
          ],
        },
        {
          title: "i = 2: idx 2 → max_i stays 4",
          body:
            "The 3rd smallest value (3) happens to sit at position 2. But the two smaller values are still at 3 and 4, so `max(4, 2) = 4`.\n\n`4 == 2`? No.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "idxs",
              values: [4, 3, 2, 1, 0],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "idx", value: "2" }, { name: "max_i", value: "max(4, 2) = 4", state: "active" }] },
            { kind: "calc", left: "4", op: "==", right: "2", result: "False", verdict: "too-big", verdictText: "4 > 2 → no chunk yet" },
          ],
        },
        {
          title: "i = 3: idx 1 → max_i stays 4",
          body:
            "The 4th smallest value (4) is at position 1, so `max(4, 1) = 4`.\n\n`4 == 3`? No - one more position to go.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "idxs",
              values: [4, 3, 2, 1, 0],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "idx", value: "1" }, { name: "max_i", value: "max(4, 1) = 4", state: "active" }] },
            { kind: "calc", left: "4", op: "==", right: "3", result: "False", verdict: "too-big", verdictText: "4 > 3 → no chunk yet" },
          ],
        },
        {
          title: "i = 4: max_i = 4 = i → one chunk",
          body:
            "The largest value lives at position 0: `max(4, 0) = 4`. Now `4 == 4` - every one of the five smallest values is inside positions `0..4`, the whole array.\n\nOne chunk closes, `chunks = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "idxs",
              values: [4, 3, 2, 1, 0],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "max_i", value: "max(4, 0) = 4" }, { name: "chunks", value: "1", state: "found" }] },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "chunk closed!" },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only one chunk ever closed, so the answer is 1.\n\nWhy it works: `max_i == i` means the i+1 smallest values all live in positions `0..i` - they occupy exactly that prefix, so nothing crosses the cut. For `[2, 1, 3, 4, 4]`, `idxs = [1, 0, 2, 3, 4]` closes at i = 1, 2, 3, 4 → 4 chunks.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "prefix-max-suffix-min",
      name: "Prefix max vs suffix min",
      tagline: "A cut is safe exactly when the largest value on the left is at most the smallest value on the right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(arr)",
        "suffix_min = copy of arr",
        "for i from n-2 down to 0:",
        "    suffix_min[i] = min(arr[i], suffix_min[i+1])",
        "chunks, prefix_max = 1, arr[0]",
        "for i in 0..n-2:",
        "    prefix_max = max(prefix_max, arr[i])",
        "    if prefix_max <= suffix_min[i+1]:",
        "        chunks += 1",
        "return chunks",
      ],
      code: `def max_chunks(arr):
    n = len(arr)
    suffix_min = arr[:]
    for i in range(n - 2, -1, -1):
        suffix_min[i] = min(arr[i], suffix_min[i + 1])
    chunks, prefix_max = 1, arr[0]
    for i in range(n - 1):
        prefix_max = max(prefix_max, arr[i])
        if prefix_max <= suffix_min[i + 1]:
            chunks += 1
    return chunks`,
      steps: [
        {
          title: "The cut condition",
          body:
            "A cut after `i` is safe iff every value on the left is ≤ every value on the right - that is, `max(arr[:i+1]) <= min(arr[i+1:])`.\n\nIf it holds, the left chunk can never need a value from the right chunk. So precompute all suffix minima once, then sweep with a running prefix maximum.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "array", label: "arr", values: [5, 4, 3, 2, 1] }],
        },
        {
          title: "Suffix minima, right to left",
          body:
            "Start at the last cell: `suffix_min[4] = 1`. Then each step takes the smaller of the current value and the minimum to its right - here `min(2, 1) = 1` for index 3, and so on.\n\nThe result `[1, 1, 1, 1, 1]` says: from every position onward, the smallest value is 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              pointers: [{ name: "i", index: 3 }],
              states: { 3: "active" },
            },
            {
              kind: "array",
              label: "suffix_min",
              values: [1, 1, 1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "visited" },
            },
            { kind: "calc", label: "suffix_min[3]", left: "2", op: "min", right: "1", result: "1" },
          ],
        },
        {
          title: "Start the sweep",
          body:
            "Initialize `chunks = 1` (the whole array is one chunk at minimum) and `prefix_max = arr[0] = 5`.\n\nNow walk `i` from left to right: grow the prefix max, then test it against the suffix minimum just past the cut.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "chunks", value: "1" },
                { name: "prefix_max", value: "5" },
              ],
            },
            { kind: "array", label: "arr", values: [5, 4, 3, 2, 1], pointers: [{ name: "i", index: 0 }] },
          ],
        },
        {
          title: "i = 0: 5 ≤ 1?",
          body:
            "First compute the new prefix max: `max(5, 5) = 5`. Then the test: `5 ≤ suffix_min[1] = 1`?\n\nNo - the `1` at the end is smaller than `5`, so a cut here would put a big value before a small one.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "array", label: "suffix_min", values: [1, 1, 1, 1, 1], states: { 1: "compare" } },
            { kind: "calc", left: "5", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "5 > 1 → no cut" },
          ],
        },
        {
          title: "i = 1: still 5 ≤ 1?",
          body:
            "`prefix_max = max(5, 4) = 5` - the 4 cannot raise a maximum that is already 5. Compare `5 ≤ suffix_min[2] = 1`.\n\nNo again. The big value at the front keeps the prefix maximum pinned at 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "array", label: "suffix_min", values: [1, 1, 1, 1, 1], states: { 2: "compare" } },
            { kind: "calc", left: "5", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "5 > 1 → no cut" },
          ],
        },
        {
          title: "i = 3: last chance, 5 ≤ 1?",
          body:
            "i = 2 gave the same answer. At i = 3: `max(5, 2) = 5` and `5 ≤ suffix_min[4] = 1`?\n\nNo. Every cut position failed, so the loop ends with `chunks = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [5, 4, 3, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            { kind: "array", label: "suffix_min", values: [1, 1, 1, 1, 1], states: { 4: "compare" } },
            { kind: "calc", left: "5", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "5 > 1 → no cut" },
          ],
        },
        {
          title: "Return 1",
          body:
            "One pass for the suffix minima, one pass for the cuts: `O(n)` time and `O(n)` space - the fastest approach here.\n\nOn `[2, 1, 3, 4, 4]` the suffix minima are `[1, 1, 3, 4, 4]`; the cuts at i = 1, 2, 3 all satisfy `prefix_max ≤ suffix_min[i+1]` (2 ≤ 3, 3 ≤ 4, 4 ≤ 4), giving 4 chunks.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why ≤ and not <",
            text: "Equal values may be split: if the same number sits on both sides, sorting each chunk still reproduces the sorted array.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
