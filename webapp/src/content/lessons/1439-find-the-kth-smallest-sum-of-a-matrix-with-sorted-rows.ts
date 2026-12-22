import type { Lesson } from "../../lib/types";

export const findTheKthSmallestSumOfAMatrixWithSortedRows: Lesson = {
  question: 1439,
  statement:
    "You are given an `m x n` matrix `mat` whose rows are sorted in non-decreasing order, and an integer `k`. Return the `k`-th smallest sum obtained by picking exactly one element from each row (equal sums from different picks are counted separately).",
  example: {
    input: "mat = [[1, 3, 11], [2, 4, 6]], k = 5",
    output: "7",
    explanation: "All sums sorted: 3, 5, 5, 7, 7, 9, 13, 15, 17 - the 5th smallest is 7.",
  },
  tags: ["Array", "Binary Search", "Heap (Priority Queue)", "Matrix"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Brute force",
      tagline: "Build every possible sum row by row, then sort and index.",
      time: "O(nᵐ log(nᵐ))",
      space: "O(nᵐ)",
      pseudocode: [
        "sums = [0]",
        "for row in mat:",
        "    sums = [s + x for s in sums for x in row]",
        "sums.sort()",
        "return sums[k - 1]",
      ],
      code: `def kth_smallest_sum(mat, k):
    sums = [0]
    for row in mat:
        sums = [s + x for s in sums for x in row]
    sums.sort()
    return sums[k - 1]`,
      steps: [
        {
          title: "Start from the empty selection",
          body:
            "`sums` holds every sum reachable using the rows processed so far. Before any row the only sum is 0.\n\nEach row multiplies the count by its length: after all `m` rows there are `n^m` sums - that is what makes the literal solution explode.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              caption: "m = 2 rows, n = 3 columns",
            },
            { kind: "array", label: "sums", values: [0] },
            { kind: "vars", items: [{ name: "combinations", value: "1" }] },
          ],
        },
        {
          title: "Row 0: 0 + each element",
          body:
            "Every old sum (just 0) meets every element of the row: `0 + 1`, `0 + 3`, `0 + 11`.\n\n`sums` becomes `[1, 3, 11]` - 3 combinations.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "sums", values: [1, 3, 11] },
            { kind: "vars", items: [{ name: "combinations", value: "3" }] },
          ],
        },
        {
          title: "Row 1: 3 × 3 = 9 sums",
          body:
            "Now each of the 3 sums meets each element of `[2, 4, 6]`: `1+2, 1+4, 1+6, 3+2, 3+4, 3+6, 11+2, 11+4, 11+6`.\n\nThe list is not sorted yet - the order follows the nested loops.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "array", label: "sums (generation order)", values: [3, 5, 7, 5, 7, 9, 13, 15, 17] },
            { kind: "vars", items: [{ name: "combinations", value: "9" }] },
          ],
        },
        {
          title: "Sort the 9 sums",
          body:
            "`sums.sort()` orders them: `[3, 5, 5, 7, 7, 9, 13, 15, 17]`.\n\nEqual sums coming from different picks stay as separate entries - duplicates count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "sums (sorted)", values: [3, 5, 5, 7, 7, 9, 13, 15, 17] },
          ],
        },
        {
          title: "k = 5 → index 4",
          body:
            "The k-th smallest sits at index `k - 1 = 4` (0-based). Counting from the left: 3, 5, 5, 7, **7**.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sums (sorted)",
              values: [3, 5, 5, 7, 7, 9, 13, 15, 17],
              states: { 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "index", value: "4" },
                { name: "value", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "Correct - but the list grows as `n^m`: 10 rows of 10 columns already means 10¹⁰ entries. The next approaches keep only the `k` smallest candidates.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sums (sorted)",
              values: [3, 5, 5, 7, 7, 9, 13, 15, 17],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "5th smallest of 9 sums" },
          ],
        },
      ],
    },
    {
      id: "pairwise-heap-merge",
      name: "Merge rows with a heap",
      tagline: "Fold rows in one at a time, keeping only the k smallest pair sums after each merge.",
      time: "O(m · k log k)",
      space: "O(k)",
      pseudocode: [
        "sums = mat[0]",
        "for row in mat[1:]:",
        "    heap = [(sums[i] + row[0], i, 0) for i in range(min(len(sums), k))]",
        "    heapify(heap)",
        "    merged = []",
        "    while len(merged) < k and heap:",
        "        total, i, j = heappop(heap)",
        "        merged.append(total)",
        "        if j + 1 < len(row):",
        "            heappush(heap, (sums[i] + row[j + 1], i, j + 1))",
        "    sums = merged",
        "return sums[k - 1]",
      ],
      code: `import heapq

def kth_smallest_sum(mat, k):
    def k_smallest_pairs(a, b):
        heap = [(a[i] + b[0], i, 0) for i in range(min(len(a), k))]
        heapq.heapify(heap)
        out = []
        while len(out) < k and heap:
            total, i, j = heapq.heappop(heap)
            out.append(total)
            if j + 1 < len(b):
                heapq.heappush(heap, (a[i] + b[j + 1], i, j + 1))
        return out

    sums = mat[0]
    for row in mat[1:]:
        sums = k_smallest_pairs(sums, row)
    return sums[k - 1]`,
      steps: [
        {
          title: "Start with row 0",
          body:
            "`sums` starts as the first row - the sums of choosing one element from it.\n\nNow fold in row 1: we need the 5 smallest sums of `sums[i] + row[j]`.",
          pseudoLine: 1,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "sums", values: [1, 3, 11] },
          ],
        },
        {
          title: "Seed the heap with each i + row[0]",
          body:
            "For every element of `sums`, push the candidate `(sums[i] + 2, i, 0)`. Each heap entry is one pair sum, and `j` remembers which column of row 1 it used.\n\nHeap: `3 = 1+2`, `5 = 3+2`, `13 = 11+2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: { "1,0": "active" },
            },
            { kind: "array", label: "sums", values: [1, 3, 11] },
            { kind: "array", label: "heap", values: ["3 (i0,j0)", "5 (i1,j0)", "13 (i2,j0)"] },
          ],
        },
        {
          title: "Pop 3 = 1 + 2",
          body:
            "The smallest candidate is 3 - append it to `merged`.\n\nIts successor in the same row is `sums[0] + row[1] = 1 + 4 = 5`, pushed back into the heap.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "array", label: "merged", values: [3] },
            { kind: "array", label: "heap", values: ["5 (i0,j1)", "5 (i1,j0)", "13 (i2,j0)"] },
          ],
        },
        {
          title: "Pop 5 = 1 + 4",
          body:
            "Two candidates tie at 5: `(5, i0)` and `(5, i1)` - the smaller `i` wins. Append 5 and push its successor `1 + 6 = 7`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "array", label: "merged", values: [3, 5] },
            { kind: "array", label: "heap", values: ["5 (i1,j0)", "7 (i0,j2)", "13 (i2,j0)"] },
          ],
        },
        {
          title: "Pop 5 = 3 + 2",
          body:
            "Append the second 5 and push `3 + 4 = 7`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            { kind: "array", label: "merged", values: [3, 5, 5] },
            { kind: "array", label: "heap", values: ["7 (i0,j2)", "7 (i1,j1)", "13 (i2,j0)"] },
          ],
        },
        {
          title: "Pop 7 = 1 + 6",
          body:
            "`j + 1 = 3` is past the end of the row, so this candidate has no successor - nothing is pushed.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "6", result: "7" },
            { kind: "array", label: "merged", values: [3, 5, 5, 7] },
            { kind: "array", label: "heap", values: ["7 (i1,j1)", "13 (i2,j0)"] },
          ],
        },
        {
          title: "Pop 7 = 3 + 4 - k reached",
          body:
            "`merged` now holds 5 sums, so the loop stops. Its successor 9 is pushed but never used.\n\n`sums` becomes `[3, 5, 5, 7, 7]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            { kind: "array", label: "merged", values: [3, 5, 5, 7, 7], states: { 4: "found" } },
            { kind: "array", label: "heap", values: ["9 (i1,j2)", "13 (i2,j0)"] },
          ],
        },
        {
          title: "Return sums[4] = 7",
          body:
            "With more rows the same merge repeats: each merge pops and pushes at most `k` times on a heap of size ≤ k, so the total is O(m · k log k).\n\n`sums[k - 1] = 7`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "array", label: "merged", values: [3, 5, 5, 7, 7], states: { 4: "found" } },
            { kind: "answer", label: "return", value: "7", sub: "k-th smallest (k = 5)" },
          ],
        },
      ],
    },
    {
      id: "binary-search-count",
      name: "Binary search on the sum",
      tagline: "Guess a sum, count how many selections fit under it, and close in on the k-th value.",
      time: "O(m · k · log(m · maxVal))",
      space: "O(m)",
      pseudocode: [
        "def dfs(r, remaining):",
        "    if remaining < 0:",
        "        return 0",
        "    if r == len(mat):",
        "        return 1",
        "    total = 0",
        "    for x in mat[r]:",
        "        cnt = dfs(r + 1, remaining - x)",
        "        if cnt == 0:",
        "            break",
        "        total = min(total + cnt, k)",
        "        if total == k:",
        "            break",
        "    return total",
        "",
        "lo = sum(row[0] for row in mat)",
        "hi = sum(row[-1] for row in mat)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if dfs(0, mid) >= k:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `def kth_smallest_sum(mat, k):
    def dfs(r, remaining):
        if remaining < 0:
            return 0
        if r == len(mat):
            return 1
        total = 0
        for x in mat[r]:
            cnt = dfs(r + 1, remaining - x)
            if cnt == 0:
                break
            total = min(total + cnt, k)
            if total == k:
                break
        return total

    lo = sum(row[0] for row in mat)
    hi = sum(row[-1] for row in mat)
    while lo < hi:
        mid = (lo + hi) // 2
        if dfs(0, mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "The answer lies between 3 and 17",
          body:
            "The smallest possible sum takes each row's first element: `1 + 2 = 3`. The largest takes each row's last: `11 + 6 = 17`.\n\nBinary search over that value range: for a candidate `mid`, count how many selections sum to ≤ mid.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: { "0,0": "active", "1,0": "active", "0,2": "active", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "17" },
              ],
            },
          ],
        },
        {
          title: "mid = 10: count sums ≤ 10",
          body:
            "`mid = (3 + 17) // 2 = 10`. The count walks the rows depth-first: with `x = 1` all of `2, 4, 6` fit (3, 5, 7) → 3. With `x = 3`: 5 and 7 fit → the count reaches `k = 5` and stops. With `x = 11` the first sum 13 would be too big - the loop would break, because the row is sorted.\n\nSo count(10) = 5, capped at k.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "10" },
                { name: "count", value: "5 (capped)" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "5 ≥ 5 → hi = 10",
          body:
            "At least 5 selections sum to ≤ 10, so the 5th smallest sum is ≤ 10 - the answer is in the lower half. `hi` becomes 10.",
          pseudoLine: 21,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "10", state: "new" },
                { name: "mid", value: "10" },
                { name: "count", value: "5 ≥ k", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 6: count sums ≤ 6",
          body:
            "`mid = (3 + 10) // 2 = 6`. With `x = 1`: 3 and 5 fit, 7 does not. With `x = 3`: 5 fits, 7 does not. With `x = 11`: 13 does not.\n\nCount = 3 < k = 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "found",
                "1,1": "compare",
                "1,2": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "6" },
                { name: "count", value: "3" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "3 < 5 → lo = 7",
          body:
            "Fewer than 5 selections fit under 6, so the answer must be at least 7. `lo` becomes 7.",
          pseudoLine: 23,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "7", state: "new" },
                { name: "hi", value: "10" },
                { name: "mid", value: "6" },
                { name: "count", value: "3 < k", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = 8: count sums ≤ 8",
          body:
            "`mid = (7 + 10) // 2 = 8`. Now `1+2, 1+4, 1+6, 3+2, 3+4` all fit - 5 selections - while `3+6 = 9` does not.\n\nCount = 5 ≥ k.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "8" },
                { name: "count", value: "5" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "5 ≥ 5 → hi = 8",
          body:
            "The answer is ≤ 8. `hi` becomes 8.",
          pseudoLine: 21,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "7" },
                { name: "hi", value: "8", state: "new" },
                { name: "mid", value: "8" },
                { name: "count", value: "5 ≥ k", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 7: count sums ≤ 7",
          body:
            "`mid = (7 + 8) // 2 = 7`. The same 5 selections fit (3, 5, 7, 5, 7); `3+6 = 9` does not.\n\nCount = 5 ≥ k.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [1, 3, 11],
                [2, 4, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "compare",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "7" },
                { name: "count", value: "5" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "5 ≥ 5 → hi = 7",
          body:
            "Still at least 5 selections under 7, so `hi` becomes 7 - now `lo = hi = 7` and the loop ends.",
          pseudoLine: 21,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "7" },
                { name: "hi", value: "7", state: "new" },
                { name: "mid", value: "7" },
                { name: "count", value: "5 ≥ k", state: "found" },
              ],
            },
          ],
        },
        {
          title: "lo = hi = 7 → return 7",
          body:
            "`lo` and `hi` meet at 7: `count(6) = 3 < 5` but `count(7) = 5 ≥ 5`, so the 5th smallest sum is exactly 7.\n\nThe search is over values, not combinations - its cost depends on `k` and the value range, not on `n^m`.",
          pseudoLine: 24,
          codeLine: 25,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "7" },
                { name: "hi", value: "7" },
                { name: "answer", value: "7", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "smallest value with count ≥ k" },
          ],
        },
      ],
    },
  ],
};
