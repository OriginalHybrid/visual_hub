import type { Lesson } from "../../lib/types";

export const kthSmallestInMultiplicationTable: Lesson = {
  question: 668,
  statement:
    "Given three integers `m`, `n` and `k`, return the `k`-th smallest element of the `m × n` multiplication table, where the cell at row `i`, column `j` (both 1-based) holds `i * j`. `k` is 1-indexed and may be as large as `m * n`.",
  example: {
    input: "m = 3, n = 3, k = 5",
    output: "3",
    explanation:
      "The table values sorted are 1, 2, 2, 3, 3, 4, 6, 6, 9 - the 5th smallest is 3.",
  },
  tags: ["Binary Search", "Math", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "sort-everything",
      name: "Collect and sort",
      tagline: "Materialize all m·n products, sort them, and index k - 1. The most literal reading.",
      time: "O(m·n log(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "values = []",
        "for i in range(1, m + 1):",
        "    for j in range(1, n + 1):",
        "        values.append(i * j)",
        "values.sort()",
        "return values[k - 1]",
      ],
      code: `def find_kth_number(m, n, k):
    values = []
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            values.append(i * j)
    values.sort()
    return values[k - 1]`,
      steps: [
        {
          title: "The whole table",
          body:
            "Row `i` is the multiples of `i`: `i, 2i, ..., ni`. With `m = 3, n = 3` there are `3 × 3 = 9` cells - the complete multiplication table.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              caption: "cell (i, j) = i × j",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "k", value: "5" },
                { name: "cells", value: "m × n = 9" },
              ],
            },
          ],
        },
        {
          title: "Flatten row by row",
          body:
            "The double loop appends every product into one flat list - row 1 first, then row 2, then row 3.\n\nNothing is ordered yet; the list is just the table read left-to-right, top-to-bottom.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 2, 4, 6, 3, 6, 9],
              caption: "row-major order - duplicates kept",
            },
          ],
        },
        {
          title: "Sort all 9 values",
          body:
            "`values.sort()` orders the list ascending. Duplicates stay: 2 appears twice, 3 twice, 6 twice.\n\nThe k-th smallest is now simply the element at position `k - 1` from the left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 2, 3, 3, 4, 6, 6, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
            },
          ],
        },
        {
          title: "k = 5 → index 5 - 1 = 4",
          body:
            "The problem counts from 1, Python indexes from 0, so the 5th smallest lives at index 4. Compute the index before looking it up.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 2, 3, 3, 4, 6, 6, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "active" },
              pointers: [{ name: "k-1", index: 4 }],
            },
          ],
        },
        {
          title: "values[4] = 3",
          body:
            "The cell at index 4 holds 3 - the 5th smallest element. Correct, but we sorted all 9 values to get one; a big table would cost `m·n` memory. The next approaches avoid materializing it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 2, 3, 3, 4, 6, 6, 9],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "values[5 - 1]" },
          ],
        },
      ],
    },
    {
      id: "merge-rows-heap",
      name: "Merge rows with a heap",
      tagline: "Every row is already sorted - so merge the m rows lazily and pop exactly k times.",
      time: "O(k log m)",
      space: "O(m)",
      pseudocode: [
        "heap = [(i, i, 1) for i in range(1, m + 1)]",
        "heapify(heap)",
        "for _ in range(k):",
        "    value, row, col = heappop(heap)",
        "    if col + 1 <= n:",
        "        heappush(heap, (row * (col + 1), row, col + 1))",
        "return value",
      ],
      code: `import heapq

def find_kth_number(m, n, k):
    heap = [(i, i, 1) for i in range(1, m + 1)]
    heapq.heapify(heap)
    for _ in range(k):
        value, row, col = heapq.heappop(heap)
        if col + 1 <= n:
            heapq.heappush(heap, (row * (col + 1), row, col + 1))
    return value`,
      steps: [
        {
          title: "One cursor per row",
          body:
            "Each row is sorted, so the k-th smallest overall is the k-th value of the merged rows. Instead of merging everything, keep the **front** of every row in a min-heap: tuples `(value, row, col)`.\n\nWith `m = 3` rows the heap starts as `(1,1,1), (2,2,1), (3,3,1)` - the first value of each row.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              caption: "each row is sorted left to right",
            },
            {
              kind: "hash",
              label: "min-heap (row → next value)",
              entries: [
                { key: "row 1", value: "1" },
                { key: "row 2", value: "2" },
                { key: "row 3", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → count 1",
          body:
            "The heap front values are `{1, 2, 3}`; the smallest is 1. Pop `(1, row 1, col 1)` - it is the 1st smallest overall - and push row 1's next value `1 × 2 = 2`.\n\nThe popped stream grows to the right; the table cell is used up.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: { "0,0": "out" },
            },
            {
              kind: "hash",
              label: "min-heap (row → next value)",
              entries: [
                { key: "row 1", value: "2", state: "new" },
                { key: "row 2", value: "2" },
                { key: "row 3", value: "3" },
              ],
            },
            { kind: "array", label: "popped (sorted stream)", values: [1], indexLabels: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "k", value: "5" }] },
          ],
        },
        {
          title: "Pop 2 → count 2",
          body:
            "Front values are `{2, 2, 3}`; the smallest is 2. Ties are broken by row number, so `(2, row 1, col 2)` comes out first. Push row 1's next value `1 × 3 = 3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: { "0,0": "out", "0,1": "out" },
            },
            {
              kind: "hash",
              label: "min-heap (row → next value)",
              entries: [
                { key: "row 1", value: "3", state: "new" },
                { key: "row 2", value: "2" },
                { key: "row 3", value: "3" },
              ],
            },
            { kind: "array", label: "popped (sorted stream)", values: [1, 2], indexLabels: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "k", value: "5" }] },
          ],
        },
        {
          title: "Pop 2 again → count 3",
          body:
            "Front values are `{3, 2, 3}` - the 2 here belongs to row 2. Pop it and push `2 × 2 = 4`.\n\nTwo different cells produced the value 2; both count separately in the 1..9 ranking.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "out" },
            },
            {
              kind: "hash",
              label: "min-heap (row → next value)",
              entries: [
                { key: "row 1", value: "3" },
                { key: "row 2", value: "4", state: "new" },
                { key: "row 3", value: "3" },
              ],
            },
            { kind: "array", label: "popped (sorted stream)", values: [1, 2, 2], indexLabels: [1, 2, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "k", value: "5" }] },
          ],
        },
        {
          title: "Pop 3 → row 1 exhausted",
          body:
            "Smallest of `{3, 4, 3}` is 3, from row 1's last column. Now check the push condition: `col + 1 = 4` is **not** ≤ `n = 3`, so nothing is pushed - row 1 is finished.\n\nCount reaches 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "out" },
            },
            {
              kind: "hash",
              label: "min-heap (row → next value)",
              entries: [
                { key: "row 1", value: "exhausted", state: "muted" },
                { key: "row 2", value: "4" },
                { key: "row 3", value: "3" },
              ],
            },
            { kind: "array", label: "popped (sorted stream)", values: [1, 2, 2, 3], indexLabels: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "vars", items: [{ name: "count", value: "4" }, { name: "k", value: "5" }] },
          ],
        },
        {
          title: "Pop 3 → count 5 = k → return",
          body:
            "Smallest of `{4, 3}` is 3, from row 3. This is the 5th pop, so `count = 5 = k` - return it.\n\nOnly 5 pops instead of sorting all 9 cells, and the heap never holds more than `m` entries.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "out", "2,0": "found" },
            },
            {
              kind: "hash",
              label: "min-heap (row → next value)",
              entries: [
                { key: "row 2", value: "4" },
                { key: "row 3", value: "6", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "popped (sorted stream)",
              values: [1, 2, 2, 3, 3],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "k = 5", index: 4, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "the 5th popped value" },
          ],
        },
      ],
    },
    {
      id: "binary-search-count",
      name: "Binary search on the value",
      tagline: "Guess a value x, count how many cells are ≤ x in O(m), and keep the smallest x whose count reaches k.",
      time: "O(m log(m·n))",
      space: "O(1)",
      pseudocode: [
        "def count(x):",
        "    return sum(min(x // i, n) for i in range(1, m + 1))",
        "left, right = 1, m * n",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if count(mid) >= k:",
        "        right = mid - 1",
        "    else:",
        "        left = mid + 1",
        "return left",
      ],
      code: `def find_kth_number(m, n, k):
    def count(x):
        return sum(min(x // i, n) for i in range(1, m + 1))

    left, right = 1, m * n
    while left <= right:
        mid = (left + right) // 2
        if count(mid) >= k:
            right = mid - 1
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "Count instead of list",
          body:
            "Row `i` contains `i, 2i, ..., ni`. How many of them are `≤ x`? Exactly those with `j ≤ x / i`, capped at `n`: `min(x // i, n)`.\n\nSumming over the rows gives `count(x)` - the number of table cells `≤ x` - in `O(m)` time and no memory. The k-th smallest is the **smallest x with count(x) ≥ k**, and `count` only grows with `x`, so binary search applies.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              caption: "row i is sorted - values ≤ x form a prefix of each row",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "k", value: "5" },
                { name: "search range", value: "[1, 9]" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 9) // 2 = 5",
          body:
            "The answer is somewhere between 1 and `m · n = 9`. Probe the middle: `(1 + 9) // 2 = 5`.\n\nNow count how many table values are `≤ 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid = (left + right) // 2", left: "(1 + 9)", op: "//", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "9" },
                { name: "mid", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "count(5) = 3 + 2 + 1 = 6",
          body:
            "Per row: `min(5 // 1, 3) = 3`, `min(5 // 2, 3) = 2`, `min(5 // 3, 3) = 1`. Total 6 cells are `≤ 5` - the highlighted ones.\n\nSo at least 6 values are no larger than 5, which is more than k = 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "1,2": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "6 cells ≤ 5",
            },
            {
              kind: "hash",
              label: "per-row counts",
              entries: [
                { key: "row 1", value: "min(5 // 1, 3) = 3" },
                { key: "row 2", value: "min(5 // 2, 3) = 2" },
                { key: "row 3", value: "min(5 // 3, 3) = 1" },
              ],
            },
            { kind: "vars", items: [{ name: "count(5)", value: "3 + 2 + 1 = 6" }] },
          ],
        },
        {
          title: "6 ≥ 5 → right = 4",
          body:
            "Compare before deciding: `6 ≥ k = 5` is true, so the answer is at most 5 - discard everything above: `right = mid - 1 = 4`.\n\nNote count can overshoot k: 5 itself is not even a table value (no `i · j = 5` with `i, j ≤ 3`). That is why we search for the *smallest* x with `count(x) ≥ k` instead of an exact match.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "6", op: ">=", right: "5", result: "True", verdict: "too-big", verdictText: "answer ≤ 5 → drop the upper half" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "4 (was 9)" },
                { name: "discarded", value: "6, 7, 8, 9" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 4) // 2 = 2",
          body: "Halve again: the interval is `[1, 4]`, so the probe is `(1 + 4) // 2 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid = (left + right) // 2", left: "(1 + 4)", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "4" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "count(2) = 2 + 1 + 0 = 3",
          body:
            "Per row: `min(2 // 1, 3) = 2`, `min(2 // 2, 3) = 1`, `min(2 // 3, 3) = 0`. Only 3 cells are `≤ 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "0,2": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "3 cells ≤ 2",
            },
            {
              kind: "hash",
              label: "per-row counts",
              entries: [
                { key: "row 1", value: "min(2 // 1, 3) = 2" },
                { key: "row 2", value: "min(2 // 2, 3) = 1" },
                { key: "row 3", value: "min(2 // 3, 3) = 0" },
              ],
            },
            { kind: "vars", items: [{ name: "count(2)", value: "2 + 1 + 0 = 3" }] },
          ],
        },
        {
          title: "3 < 5 → left = 3",
          body:
            "`3 < k = 5` is true: fewer than 5 values are ≤ 2, so the answer must be bigger. Discard the lower half with `left = mid + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "answer > 2 → drop the lower half" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3 (was 1)" },
                { name: "right", value: "4" },
                { name: "discarded", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 4) // 2 = 3",
          body: "The interval is now `[3, 4]`, so the probe is `(3 + 4) // 2 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid = (left + right) // 2", left: "(3 + 4)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "4" },
                { name: "mid", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "count(3) = 3 + 1 + 1 = 5",
          body:
            "Per row: `min(3 // 1, 3) = 3`, `min(3 // 2, 3) = 1`, `min(3 // 3, 3) = 1`. Exactly 5 cells are `≤ 3` - and k is 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                [1, 2, 3],
                [2, 4, 6],
                [3, 6, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "2,0": "found",
                "1,1": "muted",
                "1,2": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "5 cells ≤ 3",
            },
            {
              kind: "hash",
              label: "per-row counts",
              entries: [
                { key: "row 1", value: "min(3 // 1, 3) = 3" },
                { key: "row 2", value: "min(3 // 2, 3) = 1" },
                { key: "row 3", value: "min(3 // 3, 3) = 1" },
              ],
            },
            { kind: "vars", items: [{ name: "count(3)", value: "3 + 1 + 1 = 5" }] },
          ],
        },
        {
          title: "5 ≥ 5 → right = 2",
          body:
            "`5 ≥ 5` is true, so 3 is a candidate - but maybe a smaller value also reaches count 5? Shrink the upper side: `right = 2`.\n\nNow `left = 3 > right = 2`: the interval is empty.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: ">=", right: "5", result: "True", verdict: "match", verdictText: "count reaches k → keep 3 as candidate" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "2 (was 4)" },
                { name: "interval", value: "empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return left = 3",
          body:
            "When the loop ends, `left` is the first value whose count reached k: `count(2) = 3 < 5` and `count(3) = 5 ≥ 5`.\n\nEach probe costs `O(m)` and the range `[1, m·n]` halves each time - `O(m log(m·n))` total, with `O(1)` extra space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate values",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "left", index: 2, tone: "mint" }],
              caption: "smallest x with count(x) ≥ 5",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m log(m·n)) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
