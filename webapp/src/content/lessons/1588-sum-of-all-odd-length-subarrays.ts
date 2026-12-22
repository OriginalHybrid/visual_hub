import type { Lesson } from "../../lib/types";

export const sumOfAllOddLengthSubarrays: Lesson = {
  question: 1588,
  statement:
    "Given an array of positive integers `arr`, return the sum of all possible odd-length subarrays of `arr`. A subarray is a contiguous subsequence of the array.",
  example: {
    input: "arr = [1, 4, 2, 5, 3]",
    output: "58",
    explanation:
      "The odd-length subarrays are [1], [4], [2], [5], [3], [1,4,2], [4,2,5], [2,5,3] and [1,4,2,5,3]; their sums are 1 + 4 + 2 + 5 + 3 + 7 + 11 + 10 + 15 = 58.",
  },
  tags: ["Array", "Prefix Sum", "Sliding Window"],
  approaches: [
    {
      id: "brute-slices",
      name: "Brute force",
      tagline: "Every start, every odd length, and a fresh sum of each slice.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i from 0 to n-1:             # where the subarray starts",
        "    for j from i to n-1 step 2:   # j - i even → odd length",
        "        piece = sum(arr[i..j])",
        "        total += piece",
        "return total",
      ],
      code: `def sum_odd_length_subarrays(arr):
    total = 0
    for i in range(len(arr)):
        for j in range(i, len(arr), 2):
            total += sum(arr[i:j + 1])
    return total`,
      steps: [
        {
          title: "Every start, every odd length",
          body:
            "Fix a start `i`, then let `j` jump by 2: `i`, `i+2`, `i+4`, ... Every window `arr[i:j+1]` has odd length by construction.\n\nWith `n = 5` that is 5 windows of length 1, 3 of length 3 and 1 of length 5 - **9 slices**, each summed from scratch.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
              caption: "j jumps by 2, so the window always has odd length",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: [1]",
          body:
            "The first slice is a single cell: `arr[0:1] = [1]`, which sums to 1. So `total = 0 + 1 = 1`.\n\n`j` now jumps two cells to the right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 0, j = 2: [1, 4, 2]",
          body:
            "The window grew by two cells. Add all three values: `1 + 4 + 2 = 7`, so `total = 1 + 7 = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "1 + 4 + 2", result: "7" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "new" }] },
          ],
        },
        {
          title: "i = 0, j = 4: the whole array",
          body:
            "The last window starting at 0 has length 5: `1 + 4 + 2 + 5 + 3 = 15`, so `total = 8 + 15 = 23`.\n\n`i` moves to 1 and the inner loop restarts.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "1 + 4 + 2 + 5 + 3", result: "15" },
            { kind: "vars", items: [{ name: "total", value: "23", state: "new" }] },
          ],
        },
        {
          title: "i = 1, j = 1: [4]",
          body: "New start, fresh window: `[4]` sums to 4, so `total = 23 + 4 = 27`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "27", state: "new" }] },
          ],
        },
        {
          title: "i = 1, j = 3: [4, 2, 5]",
          body:
            "`4 + 2 + 5 = 11`, so `total = 27 + 11 = 38`.\n\nNotice `j = 2` was skipped: length 2 is even, and only odd lengths are summed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "4 + 2 + 5", result: "11" },
            { kind: "vars", items: [{ name: "total", value: "38", state: "new" }] },
          ],
        },
        {
          title: "i = 2, j = 2: [2]",
          body: "`[2]` sums to 2, so `total = 38 + 2 = 40`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "40", state: "new" }] },
          ],
        },
        {
          title: "i = 2, j = 4: [2, 5, 3]",
          body: "`2 + 5 + 3 = 10`, so `total = 40 + 10 = 50`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active", 4: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "2 + 5 + 3", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "50", state: "new" }] },
          ],
        },
        {
          title: "i = 3, j = 3: [5]",
          body: "The only odd window starting at 3 is the single cell `[5]`, so `total = 50 + 5 = 55`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "55", state: "new" }] },
          ],
        },
        {
          title: "i = 4, j = 4: [3]",
          body: "The last window is `[3]`, so `total = 55 + 3 = 58`. Both loops are now exhausted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", label: "piece = sum(arr[i..j])", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "58", state: "new" }] },
          ],
        },
        {
          title: "Return 58",
          body: "All 9 odd-length subarrays were added exactly once. Correct - but each slice was re-summed, which is why this is O(n³).",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "58", sub: "sum of all 9 odd-length subarrays" },
          ],
        },
      ],
    },
    {
      id: "running-sum",
      name: "Running sum",
      tagline: "Grow the window one cell at a time and reuse the sum you already have.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i from 0 to n-1:",
        "    running = 0",
        "    for j from i to n-1:",
        "        running += arr[j]",
        "        if (j - i + 1) is odd:",
        "            total += running",
        "return total",
      ],
      code: `def sum_odd_length_subarrays(arr):
    total = 0
    for i in range(len(arr)):
        running = 0
        for j in range(i, len(arr)):
            running += arr[j]
            if (j - i + 1) % 2 == 1:
                total += running
    return total`,
      steps: [
        {
          title: "Reuse the sum as j grows",
          body:
            "Instead of re-summing each slice, keep `running` = sum of `arr[i..j]`. Extending the window by one cell costs a single addition.\n\nEvery start and end is still visited, but only windows of odd length are added to `total`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "running", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: 0 + 1 = 1, length 1 → add",
          body:
            "Extend the window to index 0: `running = 0 + 1 = 1`. The window length is `j - i + 1 = 1`, which is odd, so `total = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "running += arr[j]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1", state: "active" },
                { name: "parity", value: "odd", state: "found" },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 1: 1 + 4 = 5, length 2 → skip",
          body:
            "`running = 1 + 4 = 5`. Now `j - i + 1 = 2` is even, so the `if` fails and `total` stays 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "running += arr[j]", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2", state: "active" },
                { name: "parity", value: "even", state: "muted" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j = 2: 5 + 2 = 7, length 3 → add",
          body: "`running = 5 + 2 = 7`, length 3 is odd, so `total = 1 + 7 = 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "running += arr[j]", left: "5", op: "+", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "3", state: "active" },
                { name: "parity", value: "odd", state: "found" },
                { name: "total", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 3: 7 + 5 = 12, length 4 → skip",
          body: "`running = 7 + 5 = 12`, length 4 is even, so `total` stays 8.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "running += arr[j]", left: "7", op: "+", right: "5", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "4", state: "active" },
                { name: "parity", value: "even", state: "muted" },
                { name: "total", value: "8" },
              ],
            },
          ],
        },
        {
          title: "j = 4: 12 + 3 = 15, length 5 → add",
          body:
            "`running = 12 + 3 = 15`, length 5 is odd, so `total = 8 + 15 = 23`.\n\n`i = 0` is done: every window starting at 0 was handled with five additions.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "running += arr[j]", left: "12", op: "+", right: "3", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "length", value: "5", state: "active" },
                { name: "parity", value: "odd", state: "found" },
                { name: "total", value: "23", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: add [4] and [4, 2, 5]",
          body:
            "Reset `running = 0` and walk again: 4 (odd → +4), 6 (even), 11 (odd → +11), 14 (even).\n\n`total = 23 + 4 + 11 = 38`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "running at j = 3", left: "4 + 2", op: "+", right: "5", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "odd windows added", value: "4, 11" },
                { name: "total", value: "38", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: add [2] and [2, 5, 3]",
          body:
            "`running` goes 2 (odd → +2), 7 (even), 10 (odd → +10).\n\n`total = 38 + 2 + 10 = 50`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "running at j = 4", left: "2 + 5", op: "+", right: "3", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "odd windows added", value: "2, 10" },
                { name: "total", value: "50", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: add [5]",
          body: "`running` goes 5 (odd → +5), 8 (even). `total = 50 + 5 = 55`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 4 },
            },
            { kind: "calc", label: "running at j = 3", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "55", state: "new" }] },
          ],
        },
        {
          title: "i = 4: add [3]",
          body: "The last start has one window: 3 (odd → +3). `total = 55 + 3 = 58`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", label: "running at j = 4", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "58", state: "new" }] },
          ],
        },
        {
          title: "Return 58",
          body: "Same answer as brute force, but each window now costs one addition instead of a full slice sum - O(n²) instead of O(n³).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "58", sub: "one addition per window" },
          ],
        },
      ],
    },
    {
      id: "contribution",
      name: "Contribution formula",
      tagline: "Count how many odd-length subarrays contain each element, then multiply.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i, x in enumerate(arr):",
        "    left = i + 1",
        "    right = n - i",
        "    odd_count = ceil(left * right / 2)",
        "    total += x * odd_count",
        "return total",
      ],
      code: `def sum_odd_length_subarrays(arr):
    total, n = 0, len(arr)
    for i, x in enumerate(arr):
        left, right = i + 1, n - i
        odd_count = (left * right + 1) // 2
        total += x * odd_count
    return total`,
      steps: [
        {
          title: "Count, don't enumerate",
          body:
            "Flip the question: for each element, **how many odd-length subarrays contain it?** A subarray containing index `i` is chosen by a start in `[0..i]` (`left = i + 1` options) and an end in `[i..n-1]` (`right = n - i` options), so there are `left * right` of them.\n\nOdd lengths alternate as the end moves, so exactly half - rounded up - are odd.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 × 5 = 5 subarrays",
          body:
            "`left = 1`, `right = 5` → 5 subarrays contain `arr[0]`. Their lengths are 1, 2, 3, 4, 5, so `ceil(5 / 2) = 3` are odd.\n\nEach of those 3 contains the value 1: contribution `1 × 3 = 3`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "left × right", left: "1", op: "×", right: "5", result: "5" },
            { kind: "calc", label: "x × odd_count", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "5" },
                { name: "odd_count", value: "(5 + 1) // 2 = 3", state: "active" },
                { name: "total", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 × 4 = 8 subarrays",
          body:
            "`left = 2`, `right = 4` → 8 subarrays contain `arr[1]`, and `ceil(8 / 2) = 4` have odd length.\n\nContribution `4 × 4 = 16` → `total = 3 + 16 = 19`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "left × right", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", label: "x × odd_count", left: "4", op: "×", right: "4", result: "16" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "4" },
                { name: "odd_count", value: "(8 + 1) // 2 = 4", state: "active" },
                { name: "total", value: "19", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 × 3 = 9 subarrays",
          body:
            "`left = 3`, `right = 3` → 9 subarrays contain `arr[2]`, and `ceil(9 / 2) = 5` are odd - with an odd product, one extra window is odd.\n\nContribution `2 × 5 = 10` → `total = 19 + 10 = 29`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "left × right", left: "3", op: "×", right: "3", result: "9" },
            { kind: "calc", label: "x × odd_count", left: "2", op: "×", right: "5", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "3" },
                { name: "odd_count", value: "(9 + 1) // 2 = 5", state: "active" },
                { name: "total", value: "29", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 4 × 2 = 8 subarrays",
          body:
            "`left = 4`, `right = 2` → 8 subarrays, `ceil(8 / 2) = 4` of them odd.\n\nContribution `5 × 4 = 20` → `total = 29 + 20 = 49`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "left × right", left: "4", op: "×", right: "2", result: "8" },
            { kind: "calc", label: "x × odd_count", left: "5", op: "×", right: "4", result: "20" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "2" },
                { name: "odd_count", value: "(8 + 1) // 2 = 4", state: "active" },
                { name: "total", value: "49", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 5 × 1 = 5 subarrays",
          body:
            "`left = 5`, `right = 1` → 5 subarrays, `ceil(5 / 2) = 3` odd.\n\nContribution `3 × 3 = 9` → `total = 49 + 9 = 58`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "left × right", left: "5", op: "×", right: "1", result: "5" },
            { kind: "calc", label: "x × odd_count", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "right", value: "1" },
                { name: "odd_count", value: "(5 + 1) // 2 = 3", state: "active" },
                { name: "total", value: "58", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 58",
          body:
            "Each element was visited once: O(n) time, O(1) space. The sum of the contributions equals the brute-force total exactly - 3 + 16 + 10 + 20 + 9 = 58.",
          pseudoLine: 7,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why half rounded up",
            text: "For a fixed element, each start contributes either ceil(right/2) or floor(right/2) odd lengths. When left*right is even the two groups cancel exactly; when it is odd, the extra start supplies the missing half - so the count is always ceil(left*right/2).",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 4, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "58", sub: "3 + 16 + 10 + 20 + 9 · O(n) time" },
          ],
        },
      ],
    },
  ],
};
