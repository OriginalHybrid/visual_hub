import type { Lesson } from "../../lib/types";

export const maxSumOfRectangleNoLargerThanK: Lesson = {
  question: 363,
  statement:
    "Given an `m × n` matrix and an integer `k`, return the maximum sum of a rectangle inside the matrix such that the sum is no larger than `k`. At least one rectangle always qualifies.",
  example: {
    input: "matrix = [[1,0,1],[0,-2,3]], k = 2",
    output: "2",
    explanation:
      "The top row [1, 0, 1] sums to 2, and columns 1-2 across both rows (0 + 1 - 2 + 3) also sum to 2.",
  },
  tags: ["Array", "Binary Search", "Matrix", "Prefix Sum", "Ordered Set"],
  approaches: [
    {
      id: "every-rectangle",
      name: "Every rectangle",
      tagline: "Four loops pick top, bottom, left and right, then add up the cells inside.",
      time: "O(m²n² · mn)",
      space: "O(1)",
      pseudocode: [
        "best = -infinity",
        "for r1 in 0..m-1:",
        "    for r2 in r1..m-1:",
        "        for c1 in 0..n-1:",
        "            for c2 in c1..n-1:",
        "                total = sum of the cells in rows r1..r2, cols c1..c2",
        "                if total <= k:",
        "                    best = max(best, total)",
        "return best",
      ],
      code: `def max_sum(matrix, k):
    m, n = len(matrix), len(matrix[0])
    best = float('-inf')
    for r1 in range(m):
        for r2 in range(r1, m):
            for c1 in range(n):
                for c2 in range(c1, n):
                    total = sum(
                        matrix[r][c]
                        for r in range(r1, r2 + 1)
                        for c in range(c1, c2 + 1)
                    )
                    if total <= k:
                        best = max(best, total)
    return best`,
      steps: [
        {
          title: "Every rectangle is a candidate",
          body:
            "A rectangle is chosen by four numbers: top row `r1`, bottom row `r2`, left column `c1`, right column `c2`. The four loops enumerate them all.\n\nFor each one we add its cells and keep it if the sum is at most `k = 2`. Start with `best = -infinity` so the first valid rectangle always wins.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "best", value: "-infinity" },
              ],
            },
          ],
        },
        {
          title: "Rectangle (0,0)-(0,0): sum 1",
          body:
            "The smallest rectangle is a single cell: row 0, column 0. Its only cell is 1.\n\n`1 ≤ 2`, so it is a valid candidate.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "0,0": "active" } },
            { kind: "calc", label: "single cell", left: "cell(0,0)", op: "=", right: "1", result: "1", verdict: "too-small", verdictText: "1 ≤ k → keep" },
          ],
        },
        {
          title: "best = 1",
          body:
            "The candidate qualifies, so `best = max(-infinity, 1) = 1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "0,0": "visited" } },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Top row (0,0)-(0,2): sum 2",
          body:
            "Widen the same top row to all three columns: `1 + 0 + 1`. The two 1s contribute, the 0 does not.\n\nThe total is exactly 2 - still within `k`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 0, 1], [0, -2, 3]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 ≤ 2, touches k" },
          ],
        },
        {
          title: "best = 2",
          body:
            "2 beats 1, so `best` becomes 2. This is already the final answer - but the loops do not know that, they must try every rectangle.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "0,0": "found", "0,1": "found", "0,2": "found" } },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Whole matrix: sum 3 > k",
          body:
            "Take rows 0-1 and columns 0-2: `1 + 0 + 1 + 0 - 2 + 3 = 3`.\n\n3 is larger than `k = 2`, so this rectangle is rejected.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 0, 1], [0, -2, 3]],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            { kind: "calc", left: "1 + 0 + 1 + 0 - 2", op: "+", right: "3", result: "3", verdict: "too-big", verdictText: "3 > 2 → reject" },
          ],
        },
        {
          title: "Rejected: best stays 2",
          body:
            "The `if total <= k` test fails, so the update line is skipped. `best` remains 2.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 0, 1], [0, -2, 3]],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
              },
              caption: "whole-matrix rectangle: sum 3, discarded",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Single cell 3: still too big",
          body:
            "The bottom-right cell alone is 3, and `3 > 2` - rejected again. Including the -2 to its left only gives 1, which is valid but smaller than 2.\n\nThe other rectangles never beat 2 either.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "1,2": "active" } },
            { kind: "calc", left: "cell(1,2)", op: "=", right: "3", result: "3", verdict: "too-big", verdictText: "3 > k" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "All 18 rectangles have been checked: 3 row ranges times 6 column ranges. The best valid sum is 2.\n\nFor a 200 × 200 matrix that is billions of cell additions - the next approaches fix exactly that.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 0, 1], [0, -2, 3]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "max rectangle sum ≤ 2" },
          ],
        },
      ],
    },
    {
      id: "row-compression",
      name: "Row compression + prefix pairs",
      tagline: "Collapse any row range into one array, then test every column range by subtracting two prefix sums.",
      time: "O(m² · n²)",
      space: "O(n)",
      pseudocode: [
        "best = -infinity",
        "for top in 0..m-1:",
        "    col_sums = [0] * n",
        "    for bottom in top..m-1:",
        "        for c in 0..n-1:",
        "            col_sums[c] += matrix[bottom][c]",
        "        prefix = [0]",
        "        for v in col_sums:",
        "            prefix.append(prefix[-1] + v)",
        "        for j in 1..n:",
        "            for i in 0..j-1:",
        "                total = prefix[j] - prefix[i]",
        "                if total <= k:",
        "                    best = max(best, total)",
        "return best",
      ],
      code: `def max_sum(matrix, k):
    m, n = len(matrix), len(matrix[0])
    best = float('-inf')
    for top in range(m):
        col_sums = [0] * n
        for bottom in range(top, m):
            for c in range(n):
                col_sums[c] += matrix[bottom][c]
            prefix = [0]
            for v in col_sums:
                prefix.append(prefix[-1] + v)
            for j in range(1, n + 1):
                for i in range(j):
                    total = prefix[j] - prefix[i]
                    if total <= k:
                        best = max(best, total)
    return best`,
      steps: [
        {
          title: "Compress rows 0-0 into one array",
          body:
            "Fix `top = 0` and `bottom = 0`: the rectangle uses only row 0. Add that row column by column into `col_sums = [1, 0, 1]`.\n\nFrom now on, a rectangle spanning these rows and columns `i..j-1` is just the contiguous subarray sum `col_sums[i:j]`. The 2D problem became 1D.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "0,0": "active", "0,1": "active", "0,2": "active" } },
            { kind: "array", label: "col_sums", values: [1, 0, 1] },
          ],
        },
        {
          title: "Prefix sums: [0, 1, 1, 2]",
          body:
            "A subarray sum from column `i` to `j-1` equals `prefix[j] - prefix[i]`. Build `prefix` by accumulating `col_sums`: `0, 1, 1, 2`.\n\nThe leading 0 stands for the empty prefix, so even `i = 0` has something to subtract.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "prefix", values: [0, 1, 1, 2], indexLabels: ["P0", "P1", "P2", "P3"] },
            { kind: "array", label: "col_sums", values: [1, 0, 1], states: { 0: "visited", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "Pair (i=0, j=3): 2 - 0 = 2",
          body:
            "Try every pair of prefix indices with `i < j`. For `i = 0, j = 3`: `prefix[3] - prefix[0] = 2 - 0 = 2` - the sum of the whole top row.\n\n`2 ≤ k`, so `best` becomes 2.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 2],
              indexLabels: ["P0", "P1", "P2", "P3"],
              states: { 0: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "P3", op: "−", right: "P0", result: "2", verdict: "match", verdictText: "2 ≤ k → best = 2" },
          ],
        },
        {
          title: "Extend bottom to row 1",
          body:
            "Now `bottom = 1`: add row 1 into `col_sums`: `[1+0, 0-2, 1+3] = [1, -2, 4]`.\n\nThis one array represents every rectangle that spans both rows and any column range.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 0, 1], [0, -2, 3]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "array", label: "col_sums", values: [1, -2, 4] },
          ],
        },
        {
          title: "Prefix sums: [0, 1, -1, 3]",
          body:
            "Accumulate again: `0`, `1`, `1 - 2 = -1`, `-1 + 4 = 3`. The last value is the sum of the whole matrix, as expected.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "prefix", values: [0, 1, -1, 3], indexLabels: ["P0", "P1", "P2", "P3"] },
            { kind: "array", label: "col_sums", values: [1, -2, 4], states: { 0: "visited", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "j=3, i=0: 3 - 0 = 3 > k",
          body:
            "`prefix[3] - prefix[0] = 3 - 0 = 3`. This rectangle spans both rows and all columns - the whole matrix.\n\n`3 > 2`, rejected.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, -1, 3],
              indexLabels: ["P0", "P1", "P2", "P3"],
              states: { 0: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "P3", op: "−", right: "P0", result: "3", verdict: "too-big", verdictText: "3 > k → skip" },
          ],
        },
        {
          title: "j=3, i=1: 3 - 1 = 2 → tie",
          body:
            "`prefix[3] - prefix[1] = 3 - 1 = 2`. Columns 1-2 across both rows: `0 + 1 - 2 + 3 = 2`.\n\nIt ties `best = 2`. The remaining pair `i = 2` gives `3 - (-1) = 4`, also rejected.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, -1, 3],
              indexLabels: ["P0", "P1", "P2", "P3"],
              states: { 1: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "P3", op: "−", right: "P1", result: "2", verdict: "match", verdictText: "2 ≤ k → tie" },
          ],
        },
        {
          title: "top = 1, bottom = 1: best stays 2",
          body:
            "Only the bottom row now: `col_sums = [0, -2, 3]`, `prefix = [0, 0, -2, 1]`. The best pair is `1 - 0 = 1` (columns 1-2 of row 1: `-2 + 3 = 1`), below 2.\n\nEvery row pair has been scanned and nothing beat 2.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "1,0": "active", "1,1": "active", "1,2": "active" } },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, -2, 1],
              indexLabels: ["P0", "P1", "P2", "P3"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "P3", op: "−", right: "P0", result: "1", verdict: "too-small", verdictText: "1 < 2 → no change" },
          ],
        },
        {
          title: "Return 2",
          body:
            "Same answer as brute force, but each row pair now costs `O(n²)` prefix pairs instead of re-adding `O(mn)` cells - `O(m²n²)` total, `O(n)` space.\n\nThe inner `n²` is the last thing left to remove.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(m² · n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sorted-prefix-bisect",
      name: "Sorted prefix + binary search",
      tagline: "Keep earlier prefix sums sorted; for each new prefix, bisect to the smallest one ≥ prefix − k.",
      time: "O(m² · n log n)",
      space: "O(n)",
      pseudocode: [
        "best = -infinity",
        "for top in 0..m-1:",
        "    col_sums = [0] * n",
        "    for bottom in top..m-1:",
        "        for c in 0..n-1:",
        "            col_sums[c] += matrix[bottom][c]",
        "        prefix = 0",
        "        seen = [0]                   # sorted earlier prefix sums",
        "        for v in col_sums:",
        "            prefix += v",
        "            need = prefix - k        # a previous prefix must be ≥ need",
        "            i = bisect_left(seen, need)",
        "            if i < len(seen):",
        "                best = max(best, prefix - seen[i])",
        "            insort(seen, prefix)",
        "return best",
      ],
      code: `from bisect import bisect_left, insort

def max_sum(matrix, k):
    m, n = len(matrix), len(matrix[0])
    best = float('-inf')
    for top in range(m):
        col_sums = [0] * n
        for bottom in range(top, m):
            for c in range(n):
                col_sums[c] += matrix[bottom][c]
            prefix = 0
            seen = [0]
            for v in col_sums:
                prefix += v
                need = prefix - k
                i = bisect_left(seen, need)
                if i < len(seen):
                    best = max(best, prefix - seen[i])
                insort(seen, prefix)
    return best`,
      steps: [
        {
          title: "Sorted prefixes: the key idea",
          body:
            "A rectangle sum is `prefix[j] - prefix[i]` for some earlier `i`. We want the largest such value with `prefix[j] - prefix[i] ≤ k`, which means `prefix[i] ≥ prefix[j] - k`.\n\nIf the earlier prefixes are kept **sorted**, the smallest one ≥ `prefix[j] - k` is one binary search away - and it yields the largest valid sum. Start: `col_sums = [1, 0, 1]`, `prefix = 0`, `seen = [0]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "0,0": "active", "0,1": "active", "0,2": "active" } },
            { kind: "array", label: "col_sums", values: [1, 0, 1] },
            { kind: "array", label: "seen (sorted)", values: [0] },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "best", value: "-infinity" }] },
          ],
        },
        {
          title: "v = 1: prefix 1, need -1",
          body:
            "`prefix` becomes 1. `need = prefix - k = 1 - 2 = -1`. `bisect_left([0], -1)` returns index 0, pointing at 0.\n\nCandidate `= 1 - 0 = 1` → `best = 1`. Insert 1: `seen = [0, 1]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [0, 1], states: { 0: "active", 1: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", label: "candidate = prefix − seen[i]", left: "1", op: "−", right: "0", result: "1", verdict: "too-small", verdictText: "1 ≤ 2 → best = 1" },
          ],
        },
        {
          title: "v = 0: prefix stays 1",
          body:
            "The next column value is 0, so `prefix` is still 1 and `need` is still -1. The binary search finds the same 0 and the candidate is again 1 - no improvement.\n\nInsert the duplicate: `seen = [0, 1, 1]`. Duplicates are harmless, they only make the array longer.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [0, 1, 1], states: { 0: "active", 1: "muted", 2: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "too-small", verdictText: "1 < best → no change" },
          ],
        },
        {
          title: "v = 1: prefix 2, need 0",
          body:
            "`prefix = 2`, `need = 0`. `bisect_left([0, 1, 1], 0) = 0` → `seen[0] = 0`.\n\nCandidate `= 2 - 0 = 2` → `best = 2`. Insert 2: `seen = [0, 1, 1, 2]`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [0, 1, 1, 2], states: { 0: "found", 3: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "2 ≤ 2 → best = 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "bottom = 1: col_sums [1, -2, 4]",
          body:
            "Extend the row range: add row 1 into `col_sums`: `[1+0, 0-2, 1+3] = [1, -2, 4]`.\n\n`seen` restarts as `[0]` for this new row pair - it only ever holds prefixes of the current column sums.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [[1, 0, 1], [0, -2, 3]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "array", label: "col_sums", values: [1, -2, 4] },
          ],
        },
        {
          title: "v = 1: first candidate of the pair",
          body:
            "`seen` restarts as `[0]` for this row pair. First column: `prefix = 1`, `need = -1`, `bisect_left([0], -1) = 0` → candidate `1 - 0 = 1`.\n\nInsert: `seen = [0, 1]`.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [0, 1], states: { 0: "active", 1: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "too-small", verdictText: "1 < best" },
          ],
        },
        {
          title: "v = -2: prefix -1, need -3",
          body:
            "`prefix = 1 - 2 = -1`. `need = -1 - 2 = -3`, smaller than everything in `seen`, so `bisect_left` returns 0 → candidate `-1 - 0 = -1`.\n\nInsert -1 at the front: `seen = [-1, 0, 1]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [-1, 0, 1], states: { 0: "active", 1: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "-1", op: "−", right: "0", result: "-1" },
          ],
        },
        {
          title: "v = 4: bisect lands on 1",
          body:
            "`prefix = -1 + 4 = 3`, `need = 3 - 2 = 1`. In the sorted array `[-1, 0, 1]`, `bisect_left(..., 1) = 2`, so `seen[2] = 1`.\n\nCandidate `= 3 - 1 = 2` - a tie, `best` stays 2. Insert 3: `seen = [-1, 0, 1, 3]`. A linear scan would have tested all four prefixes; binary search tested two.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "array", label: "seen (sorted)", values: [-1, 0, 1, 3], states: { 2: "found", 3: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "2 ≤ 2 → tie" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Last row pair → return 2",
          body:
            "`top = 1, bottom = 1`: `col_sums = [0, -2, 3]`, prefixes `0, 0, -2, 1`. At `prefix = 1`, `need = -1` and `bisect_left([-2, 0, 0], -1) = 1` → candidate `1 - 0 = 1`, below 2.\n\nEvery row pair is done. Each insertion and query is `O(log n)`, so the total is `O(m² · n log n)` with `O(n)` space.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "matrix", rows: [[1, 0, 1], [0, -2, 3]], states: { "1,0": "visited", "1,1": "visited", "1,2": "visited" } },
            {
              kind: "array",
              label: "seen (sorted)",
              values: [-2, 0, 0, 1],
              states: { 1: "found", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m² · n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
