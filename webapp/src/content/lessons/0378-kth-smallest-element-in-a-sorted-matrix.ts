import type { Lesson } from "../../lib/types";

export const kthSmallestInSortedMatrix: Lesson = {
  question: 378,
  statement:
    "Given an `n x n` matrix where every row and every column is sorted in ascending order, return the `k`-th smallest element of the matrix. It is the k-th smallest in fully sorted order, not the k-th distinct value.",
  example: {
    input: "matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8",
    output: "13",
    explanation: "Sorted: 1, 5, 9, 10, 11, 12, 13, 13, 15 - the 8th value is 13 (13 appears twice).",
  },
  tags: ["Array", "Binary Search", "Heap (Priority Queue)", "Matrix", "Sorting"],
  approaches: [
    {
      id: "flatten-sort",
      name: "Flatten and sort",
      tagline: "Copy every cell into one list, sort it, and take index k - 1. The most literal reading of the problem.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: [
        "values = []",
        "for row in matrix:",
        "    values.extend(row)",
        "values.sort()",
        "return values[k - 1]",
      ],
      code: `def kth_smallest(matrix, k):
    values = []
    for row in matrix:
        values.extend(row)
    values.sort()
    return values[k - 1]`,
      steps: [
        {
          title: "Start: values = [], k = 8",
          body:
            "The problem asks for the 8th smallest value in sorted order. The most literal plan: copy every cell into one list, sort it, and index it.\n\n`k` is 1-based, so the answer will sit at index `k - 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              caption: "3 x 3, rows and columns sorted",
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }, { name: "k", value: "8" }] },
          ],
        },
        {
          title: "Row 0 → values = [1, 5, 9]",
          body:
            "`values.extend(row)` appends the whole first row at once: `[1, 5, 9]`.\n\nThe matrix is copied in row-major order, so rows arrive one after another.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "values", values: [1, 5, 9] },
          ],
        },
        {
          title: "Rows 1 and 2 → nine values, unsorted",
          body:
            "Extending with `[10, 11, 13]` then `[12, 13, 15]` gives `[1, 5, 9, 10, 11, 13, 12, 13, 15]`.\n\nNotice 12 lands after 13 - row-major order is not sorted even though every row and column is.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "values",
              values: [1, 5, 9, 10, 11, 13, 12, 13, 15],
              states: { 5: "compare", 6: "active" },
              caption: "13 before 12 - the list is not sorted",
            },
          ],
        },
        {
          title: "Sort the nine values",
          body:
            "`values.sort()` puts everything in order: `[1, 5, 9, 10, 11, 12, 13, 13, 15]`.\n\nSorting the whole matrix is the expensive part - the next approaches never do it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 5, 9, 10, 11, 13, 12, 13, 15],
              states: { 5: "muted", 6: "muted" },
            },
            {
              kind: "array",
              label: "after sort",
              values: [1, 5, 9, 10, 11, 12, 13, 13, 15],
              states: { 5: "found", 6: "found" },
            },
          ],
        },
        {
          title: "k − 1 = 8 − 1 = 7",
          body: "Python indexes from 0 but `k` counts from 1, so the 8th smallest is `values[7]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "index", left: "8", op: "−", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "k", value: "8" }, { name: "index", value: "7", state: "active" }] },
          ],
        },
        {
          title: "values[7] = 13",
          body:
            "Index 7 holds 13. It appears twice (at 6 and 7), but both copies sit at their sorted positions, so the k-th smallest is still well defined.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 5, 9, 10, 11, 12, 13, 13, 15],
              states: { 7: "found" },
              pointers: [{ name: "k-1", index: 7 }],
            },
            { kind: "answer", label: "return", value: "13", sub: "sorted values index 7" },
          ],
        },
      ],
    },
    {
      id: "heap-frontier",
      name: "Min-heap frontier",
      tagline: "Pop the smallest known cell k times; each pop reveals its right and bottom neighbours - the frontier of a sorted matrix.",
      time: "O(k log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(matrix[0][0], 0, 0)]",
        "value = 0",
        "for _ in range(k):",
        "    value, i, j = heappop(heap)",
        "    if j + 1 < n:",
        "        heappush(heap, (matrix[i][j + 1], i, j + 1))",
        "    if j == 0 and i + 1 < n:",
        "        heappush(heap, (matrix[i + 1][0], i + 1, 0))",
        "return value",
      ],
      code: `import heapq

def kth_smallest(matrix, k):
    n = len(matrix)
    heap = [(matrix[0][0], 0, 0)]
    value = 0
    for _ in range(k):
        value, i, j = heapq.heappop(heap)
        if j + 1 < n:
            heapq.heappush(heap, (matrix[i][j + 1], i, j + 1))
        if j == 0 and i + 1 < n:
            heapq.heappush(heap, (matrix[i + 1][0], i + 1, 0))
    return value`,
      steps: [
        {
          title: "Seed the heap with the top-left cell",
          body:
            "A heap hands back its minimum in O(log n). Start it with only `(1, 0, 0)` - the smallest cell of the matrix.\n\nAs cells are popped, their right and bottom neighbours are pushed. The heap always holds the frontier between taken and untaken cells.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "heap (smallest first)", values: [1], caption: "entries are (value, row, col)" },
            { kind: "vars", items: [{ name: "value", value: "0" }, { name: "pops", value: "0" }] },
          ],
        },
        {
          title: "Pop 1 - the 1st smallest",
          body:
            "`heappop` removes the minimum: `1`. That is the 1st smallest value.\n\nIts neighbours must now enter the heap so the next minimum can be found.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "found" },
            },
            { kind: "array", label: "heap", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "value", value: "1", state: "found" }, { name: "pops", value: "1" }] },
          ],
        },
        {
          title: "Right neighbour: 1 < 3 → push 5",
          body:
            "Check the guard first: `j + 1 = 1 < 3` is true, so `matrix[0][1] = 5` is pushed.\n\nThe guard is what keeps the heap inside the matrix - every cell is pushed at most once.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "j + 1 < n", left: "1", op: "<", right: "3", result: "True" },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "found", "0,1": "compare" },
            },
            { kind: "array", label: "heap", values: [5], states: { 0: "active" } },
          ],
        },
        {
          title: "j == 0 → also push the cell below: 10",
          body:
            "Because the popped cell was in column 0, its bottom neighbour is on the frontier too. Guard: `i + 1 = 1 < 3` is true, so `matrix[1][0] = 10` is pushed.\n\nThis `j == 0` rule is what makes every cell reachable exactly once.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "i + 1 < n", left: "1", op: "<", right: "3", result: "True" },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "found", "0,1": "compare", "1,0": "compare" },
            },
            { kind: "array", label: "heap", values: [5, 10] },
          ],
        },
        {
          title: "Pop 5 - the 2nd smallest",
          body:
            "The heap's minimum is 5, so the sorted sequence continues: 1, 5.\n\nIts right neighbour 9 is next in row 0.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "compare" },
            },
            { kind: "array", label: "heap", values: [5, 10], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "value", value: "5", state: "found" }, { name: "pops", value: "2" }] },
          ],
        },
        {
          title: "Push 9 (right of 5)",
          body:
            "`j + 1 = 2 < 3` is true → push `matrix[0][2] = 9`. The column is 1, not 0, so nothing below is pushed.\n\nHeap: `[9, 10]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "j + 1 < n", left: "2", op: "<", right: "3", result: "True" },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,1": "found", "0,2": "compare", "1,0": "compare" },
            },
            { kind: "array", label: "heap", values: [9, 10] },
          ],
        },
        {
          title: "3rd pop: 9 - row 0 is exhausted",
          body:
            "The 3rd pop is 9. Its right guard: `j + 1 = 3 < 3` is false, so nothing is pushed. Heap: `[10]`.\n\nThe sorted order so far: 1, 5, 9.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "j + 1 < n", left: "3", op: "<", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "compare" },
            },
            { kind: "array", label: "heap", values: [9, 10], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "pops", value: "3" }] },
          ],
        },
        {
          title: "Pops 4-6: 10, 11, 12",
          body:
            "Popping 10 pushes 11 (right) and 12 (below, since j == 0) → heap `[11, 12]`.\n\nPopping 11 pushes 13 → `[12, 13]`. Popping 12 pushes 13 → `[13, 13]`. Six values are out: 1, 5, 9, 10, 11, 12.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "1,2": "compare",
                "2,1": "compare",
              },
            },
            { kind: "array", label: "heap", values: [13, 13] },
            { kind: "vars", items: [{ name: "value", value: "12" }, { name: "pops", value: "6" }] },
          ],
        },
        {
          title: "7th pop: 13 - right guard fails",
          body:
            "Pop 13 from row 1, column 2. `j + 1 = 3 < 3` is false, so there is no right neighbour; the column is not 0 either, so nothing below. Heap: `[13]`.\n\nSeven values out, one more to go.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "j + 1 < n", left: "3", op: "<", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "1,2": "found", "2,1": "compare" },
            },
            { kind: "array", label: "heap", values: [13, 13], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "pops", value: "7" }] },
          ],
        },
        {
          title: "8th pop: 13 → answer",
          body:
            "The last pop is `matrix[2][1] = 13` - the 8th smallest value. Its right neighbour 15 is pushed, but k is already reached.\n\nThe popped order 1, 5, 9, 10, 11, 12, 13, 13 is exactly the sorted prefix of the matrix.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "2,1": "found", "2,2": "compare" },
            },
            { kind: "array", label: "heap after the push", values: [15] },
            { kind: "vars", items: [{ name: "pops", value: "8", state: "found" }] },
            { kind: "answer", label: "return", value: "13", sub: "the 8th popped value" },
          ],
        },
      ],
    },
    {
      id: "binary-search-value",
      name: "Binary search on the value",
      tagline: "Guess a value, count how many cells are ≤ it with one staircase walk, and halve the value range until the count reaches k.",
      time: "O(n log(max − min))",
      space: "O(1)",
      pseudocode: [
        "def count_leq(mid):",
        "    total, r, c = 0, n - 1, 0",
        "    while r >= 0 and c < n:",
        "        if matrix[r][c] <= mid:",
        "            total += r + 1      # the whole column above fits",
        "            c += 1",
        "        else:",
        "            r -= 1",
        "    return total",
        "lo, hi = matrix[0][0], matrix[-1][-1]",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if count_leq(mid) >= k:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `def kth_smallest(matrix, k):
    n = len(matrix)
    def count_leq(mid):
        total, r, c = 0, n - 1, 0
        while r >= 0 and c < n:
            if matrix[r][c] <= mid:
                total += r + 1
                c += 1
            else:
                r -= 1
        return total
    lo, hi = matrix[0][0], matrix[-1][-1]
    while lo < hi:
        mid = (lo + hi) // 2
        if count_leq(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Search range: lo = 1, hi = 15",
          body:
            "The answer is one of the matrix values, so binary search the value range `[matrix[0][0], matrix[-1][-1]] = [1, 15]`.\n\nEach probe asks a counting question instead of an indexing one: how many values are ≤ mid?",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "0,0": "active", "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "15" }] },
          ],
        },
        {
          title: "mid = (1 + 15) // 2 = 8",
          body:
            "Compute the probe value: `(1 + 15) // 2 = 8`.\n\nNothing is decided yet - first count how many matrix values are ≤ 8.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "(1 + 15)", op: "//", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "15" }, { name: "mid", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Count ≤ 8: walk from the bottom-left",
          body:
            "Start at `(2, 0) = 12`: too big, and the rest of its row is bigger - move **up**. `(1, 0) = 10`: too big - up. `(0, 0) = 1`: fits, and the whole column above fits too (`r + 1 = 1`), so add 1 and move **right**. `(0, 1) = 5`: fits → add 1 (total 2), right. `(0, 2) = 9`: too big → up, out of the matrix.\n\n`count = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix (mid = 8)",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: { "2,0": "compare", "1,0": "compare", "0,0": "found", "0,1": "found", "0,2": "compare" },
              caption: "found = counted · compare = too big, moved up",
            },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count ≤ 8", value: "2", state: "found" }] },
          ],
        },
        {
          title: "2 ≥ 8? No → lo = 8 + 1 = 9",
          body:
            "Too few values are ≤ 8, so the answer must be larger than 8: `lo = mid + 1`. Compute it: `8 + 1 = 9`.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "2", op: "≥", right: "8", result: "False" },
            { kind: "calc", left: "8", op: "+", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "lo", value: "9", state: "active" }, { name: "hi", value: "15" }] },
          ],
        },
        {
          title: "mid = (9 + 15) // 2 = 12",
          body: "New probe in `[9, 15]`: `(9 + 15) // 2 = 12`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "(9 + 15)", op: "//", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "lo", value: "9" }, { name: "hi", value: "15" }, { name: "mid", value: "12", state: "active" }] },
          ],
        },
        {
          title: "Count ≤ 12: 6 values",
          body:
            "`(2, 0) = 12` fits → add `r + 1 = 3` (column 0), right. `(2, 1) = 13` too big → up. `(1, 1) = 11` fits → add 2 (total 5), right. `(1, 2) = 13` too big → up. `(0, 2) = 9` fits → add 1 (total 6), right, out.\n\n`count = 3 + 2 + 1 = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix (mid = 12)",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "found",
                "0,1": "found",
                "1,1": "found",
                "0,2": "found",
                "2,1": "compare",
                "1,2": "compare",
              },
              caption: "six cells are ≤ 12",
            },
            { kind: "calc", label: "count", left: "3 + 2", op: "+", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "count ≤ 12", value: "6", state: "found" }] },
          ],
        },
        {
          title: "6 ≥ 8? No → lo = 12 + 1 = 13",
          body: "Still too few - the answer is above 12: `lo = 13`.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "6", op: "≥", right: "8", result: "False" },
            { kind: "calc", left: "12", op: "+", right: "1", result: "13" },
            { kind: "vars", items: [{ name: "lo", value: "13", state: "active" }, { name: "hi", value: "15" }] },
          ],
        },
        {
          title: "mid = (13 + 15) // 2 = 14",
          body: "Probe `[13, 15]` at its middle: `(13 + 15) // 2 = 14`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "(13 + 15)", op: "//", right: "2", result: "14" },
            { kind: "vars", items: [{ name: "lo", value: "13" }, { name: "hi", value: "15" }, { name: "mid", value: "14", state: "active" }] },
          ],
        },
        {
          title: "Count ≤ 14: 8 values",
          body:
            "`(2, 0) = 12` fits → +3. `(2, 1) = 13` fits → +3 (total 6), right. `(2, 2) = 15` too big → up. `(1, 2) = 13` fits → +2 (total 8), right, out.\n\n`count = 3 + 3 + 2 = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix (mid = 14)",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "found",
                "0,1": "found",
                "1,1": "found",
                "2,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "compare",
              },
              caption: "eight cells are ≤ 14",
            },
            { kind: "calc", label: "count", left: "3 + 3", op: "+", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "count ≤ 14", value: "8", state: "found" }] },
          ],
        },
        {
          title: "8 ≥ 8 → hi = 14",
          body:
            "At least 8 values are ≤ 14, so the answer is ≤ 14: `hi = mid`. Compute the comparison first: `8 ≥ 8` is True.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "8", op: "≥", right: "8", result: "True" },
            { kind: "vars", items: [{ name: "lo", value: "13" }, { name: "hi", value: "14", state: "active" }] },
          ],
        },
        {
          title: "mid = 13: count 8 → hi = 13",
          body:
            "`(13 + 14) // 2 = 13`. Counting ≤ 13: `(2, 0) = 12` → +3; `(2, 1) = 13` → +3 (6); `(2, 2) = 15` too big → up; `(1, 2) = 13` → +2 (8). `8 ≥ 8` is True, so `hi = 13`.\n\nNow `lo == hi = 13` and the loop stops.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "mid", left: "(13 + 14)", op: "//", right: "2", result: "13" },
            { kind: "calc", label: "compare", left: "8", op: "≥", right: "8", result: "True" },
            {
              kind: "matrix",
              label: "matrix (mid = 13)",
              rows: [
                [1, 5, 9],
                [10, 11, 13],
                [12, 13, 15],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "2,0": "found",
                "0,1": "found",
                "1,1": "found",
                "2,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "compare",
              },
            },
            { kind: "vars", items: [{ name: "lo", value: "13" }, { name: "hi", value: "13", state: "found" }] },
          ],
        },
        {
          title: "Return lo = 13",
          body:
            "Binary search converged on 13 - the smallest value v with `count(v) ≥ 8`, which is exactly the 8th smallest element.\n\nEach probe walks at most 2n cells and the value range halves every step: O(n log(max − min)) time, O(1) space.",
          pseudoLine: 17,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "13", sub: "O(n log(max − min)) time · O(1) space" }],
        },
      ],
    },
  ],
};
