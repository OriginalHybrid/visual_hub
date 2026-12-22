import type { Lesson } from "../../lib/types";

export const bitwiseORsOfSubarrays: Lesson = {
  question: 898,
  statement:
    "Given an integer array `arr`, return the number of distinct values that appear as the bitwise OR of a non-empty subarray of `arr`.",
  example: {
    input: "arr = [1, 1, 2]",
    output: "3",
    explanation: "The six subarrays OR to 1, 1, 2, 1, 3, 3 - only 1, 2 and 3 are distinct.",
  },
  tags: ["Array", "Bit Manipulation", "Hash Table"],
  approaches: [
    {
      id: "every-subarray",
      name: "Every subarray",
      tagline: "Enumerate each (start, end) pair and fold its OR from scratch.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "for i in range(n):",
        "    for j in range(i, n):",
        "        cur = 0",
        "        for k in range(i, j + 1):",
        "            cur |= arr[k]",
        "        seen.add(cur)",
        "return len(seen)",
      ],
      code: `def subarray_bitwise_ors(arr):
    seen = set()
    for i in range(len(arr)):
        for j in range(i, len(arr)):
            cur = 0
            for k in range(i, j + 1):
                cur |= arr[k]
            seen.add(cur)
    return len(seen)`,
      steps: [
        {
          title: "Three nested loops",
          body:
            "`i` picks the start, `j` the end, and `k` walks the chosen subarray to fold its OR. Nothing is reused between subarrays.\n\nWith `arr = [1, 1, 2]` there are 3 + 2 + 1 = **6** subarrays, each recomputed element by element.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no ORs yet" },
            { kind: "vars", items: [{ name: "subarrays", value: "6" }] },
          ],
        },
        {
          title: "i = 0, j = 0: fold [1]",
          body:
            "`cur` starts at 0 and absorbs the only element of `[1]`: `0 | 1 = 1`.\n\nOR keeps every bit that is already set, so `cur` can only stay the same or grow as `k` moves right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1" },
          ],
        },
        {
          title: "Store 1 in seen",
          body:
            "When the k-loop ends, the OR of `[1]` is inserted: `seen = {1}`.\n\nA set throws away duplicates - exactly what the problem asks us to count.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 0 },
              states: { 0: "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 0, j = 1: recompute [1, 1]",
          body:
            "The end moves to `j = 1`, but `cur` is thrown away and rebuilt: `0 | 1 = 1`, then `1 | 1 = 1`.\n\nTwo ORs, same value - 1 is already stored.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "|", right: "1", result: "1" },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }] },
          ],
        },
        {
          title: "i = 0, j = 2: [1, 1, 2] → 3",
          body:
            "Now `k` visits all three cells: 1 → 1 → `1 | 2 = 3`.\n\nThe longest subarray from index 0 finally produces a new value.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "|", right: "2", result: "3", verdict: "match", verdictText: "new OR" },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }] },
          ],
        },
        {
          title: "Add 3 → seen = {1, 3}",
          body:
            "`seen.add(3)` grows the set to two values.\n\nTwo starts are left: `i = 1` gives `[1]` → 1 and `[1, 2]` → 3 (repeats), while `i = 2` gives `[2]` → 2 (new).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: [1] and [1, 2]",
          body:
            "Advance the start to index 1. `[1]` folds to 1 and `[1, 2]` folds to `1 | 2 = 3`.\n\nBoth values are already stored, so `seen` does not change.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "|", right: "2", result: "3" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "i = 2: [2] adds 2",
          body:
            "The last start is index 2: `cur = 0 | 2 = 2` - a third distinct value.\n\n`seen` becomes `{1, 2, 3}`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "|", right: "2", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return len(seen) = 3",
          body:
            "All six subarrays were folded and the set holds 3 distinct ORs.\n\nThe result is correct, but the same elements were OR-ed again and again - the next approach removes that waste.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "distinct ORs of [1, 1, 2]" },
          ],
        },
      ],
    },
    {
      id: "grow-each-start",
      name: "Grow each start",
      tagline: "Fix the start and carry the OR along as the end moves right - one OR per extension.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "for i in range(n):",
        "    cur = 0",
        "    for j in range(i, n):",
        "        cur |= arr[j]",
        "        seen.add(cur)",
        "return len(seen)",
      ],
      code: `def subarray_bitwise_ors(arr):
    seen = set()
    for i in range(len(arr)):
        cur = 0
        for j in range(i, len(arr)):
            cur |= arr[j]
            seen.add(cur)
    return len(seen)`,
      steps: [
        {
          title: "One running OR per start",
          body:
            "Fix the start `i` and let `cur` carry the OR as `j` grows: each new end costs a single `|` instead of a full rescan.\n\n`cur` resets to 0 whenever a new start begins.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "cur", value: "0" }] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no ORs yet" },
          ],
        },
        {
          title: "j = 0: cur = 0 | 1",
          body:
            "`cur` is 0 and the first element is 1: `0 | 1 = 1`.\n\nThis is the OR of the subarray `[1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1" },
          ],
        },
        {
          title: "Store 1",
          body: "`seen.add(1)` → `{1}`. The window is still `[0..0]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 0 },
              states: { 0: "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "j = 1: cur = 1 | 1",
          body:
            "Extend the window by one cell: the old `cur = 1` OR-ed with the new element 1 gives `1 | 1 = 1`.\n\nNo new bits, no new value.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 1 },
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "|", right: "1", result: "1" },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }] },
          ],
        },
        {
          title: "j = 2: cur = 1 | 2",
          body:
            "The window is `[0..2]`. OR the running value with 2: `1 | 2 = 3`.\n\nIn binary 1 = `01` and 2 = `10`, so the OR is `11` = 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "|", right: "2", result: "3" },
          ],
        },
        {
          title: "Store 3 → {1, 3}",
          body:
            "Two distinct ORs so far. Every subarray starting at 0 was folded with just one OR per extension.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "cur", value: "3" }] },
          ],
        },
        {
          title: "i = 1: sweep [1] and [1, 2]",
          body:
            "A new start means `cur = 0` again. `j = 1`: `0 | 1 = 1`. `j = 2`: `1 | 2 = 3`.\n\nBoth were already seen - the same values keep coming back.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "|", right: "2", result: "3" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "i = 2: cur = 0 | 2",
          body:
            "The final start has a single subarray: `[2]`, so `cur = 0 | 2 = 2`.\n\nThis is the last missing value.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "|", right: "2", result: "2" },
          ],
        },
        {
          title: "Store 2 → {1, 2, 3}",
          body: "`seen.add(2)` completes the set. Every subarray has been folded exactly once per extension.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The set size is the answer: 3 distinct ORs.\n\nO(n²) is better than O(n³), but we still rebuild the ORs of overlapping subarrays - the next approach keeps only what ends at the current index.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-or-set",
      name: "Running OR set",
      tagline: "Keep only the ORs of subarrays ending at the current index - at most 32 of them.",
      time: "O(32 · n)",
      space: "O(32)",
      pseudocode: [
        "result, curr = set(), {0}",
        "for x in arr:",
        "    curr = {x} | {x | y for y in curr}",
        "    result |= curr",
        "return len(result)",
      ],
      code: `def subarray_bitwise_ors(arr):
    result, curr = set(), {0}
    for x in arr:
        curr = {x} | {x | y for y in curr}
        result |= curr
    return len(result)`,
      steps: [
        {
          title: "curr = ORs ending one step back",
          body:
            "Invariant: before reading `arr[i]`, `curr` holds the OR of every subarray that **ends at `i - 1`**. Initially it is `{0}` - the empty prefix, the identity of OR.\n\nThen any subarray ending at `i` is either `[i]` alone or an old one extended by `arr[i]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "hash", label: "curr", entries: [{ key: "0", value: "empty prefix", state: "muted" }] },
            { kind: "vars", items: [{ name: "result size", value: "0" }] },
          ],
        },
        {
          title: "x = 1: OR with 0",
          body:
            "First element: `x = 1`. Every value in `curr` gets OR-ed with it - only `0` is there: `1 | 0 = 1`.\n\nAnd `{x}` itself is added, which also gives 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "curr (before)", entries: [{ key: "0", value: "empty prefix" }] },
            { kind: "calc", left: "1", op: "|", right: "0", result: "1" },
          ],
        },
        {
          title: "Merge → curr = {1}",
          body:
            "Collect the results: `{1}` from the old set, and `{1}` from the singleton `x`. Duplicates collapse, so `curr = {1}`.\n\nThese are exactly the ORs of subarrays ending at index 0: just `[1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "muted", 2: "muted" },
            },
            { kind: "hash", label: "curr", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "result absorbs curr → {1}",
          body:
            "`result |= curr` adds every OR ending here to the global set. Nothing is ever removed - `result` only grows.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "curr", entries: [{ key: "1", value: "✓" }] },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "x = 1 again: 1 | 1",
          body:
            "Next element is also 1. OR it with every value in `curr = {1}`: `1 | 1 = 1`.\n\nOR is idempotent - repeating a value adds no bits.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "curr (before)", entries: [{ key: "1", value: "✓" }] },
            { kind: "calc", left: "1", op: "|", right: "1", result: "1" },
          ],
        },
        {
          title: "Still {1} - the set stays small",
          body:
            "The subarrays ending at index 1 are `[1]` and `[1, 1]`, both OR-ing to 1 - so `curr` stays `{1}`.\n\nThe set keeps only distinct values, so `result` does not change either.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "curr", entries: [{ key: "1", value: "✓" }] },
            { kind: "hash", label: "result", entries: [{ key: "1", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "subarrays ending at 1", value: "2" },
                { name: "distinct", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 2: OR with 1, and itself",
          body:
            "Now `x = 2` and `curr = {1}`: `2 | 1 = 3`. The singleton part adds `{2}` itself.\n\nSo the next set will contain 3 and 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "curr (before)", entries: [{ key: "1", value: "✓" }] },
            { kind: "calc", left: "2", op: "|", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "{x}", value: "{2}" }] },
          ],
        },
        {
          title: "Merge → curr = {2, 3}",
          body:
            "The ORs of subarrays ending at index 2: `[2]` → 2, `[1, 2]` → 3, `[1, 1, 2]` → 3.\n\nDistinct set: `{2, 3}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "curr",
              entries: [
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "result = {1, 2, 3}",
          body: "`result |= curr` adds 2 and 3 to the global set. Three distinct values in total.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "`len(result) = 3`.\n\nWhy is this fast? For a fixed end, extending a subarray left can only add bits - so at most 32 distinct ORs fit in `curr` (32-bit ints), and the whole scan is O(32 · n).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(32 · n) time · O(32) space" },
          ],
        },
      ],
    },
  ],
};
