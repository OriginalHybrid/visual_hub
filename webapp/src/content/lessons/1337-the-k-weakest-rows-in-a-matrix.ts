import type { Lesson } from "../../lib/types";

const MAT = [
  [1, 1, 0, 0, 0],
  [1, 1, 1, 1, 0],
  [1, 0, 0, 0, 0],
  [1, 1, 0, 0, 0],
  [1, 1, 1, 1, 1],
];

export const theKWeakestRowsInAMatrix: Lesson = {
  question: 1337,
  statement:
    "Given an `m × n` binary matrix `mat` - `1` marks a soldier, `0` a civilian, and soldiers always stand to the left of civilians in each row - plus an integer `k`, return the indices of the `k` weakest rows, weakest first. Row `i` is weaker than row `j` if it has fewer soldiers, or if the counts are equal and `i < j`.",
  example: {
    input: "mat = [[1,1,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,1,0,0,0],[1,1,1,1,1]], k = 3",
    output: "[2, 0, 3]",
    explanation:
      "Soldier counts are [2, 4, 1, 2, 5]. Ordering rows by (count, index) gives [2, 0, 3, 1, 4]; the first three are [2, 0, 3].",
  },
  tags: ["Array", "Binary Search", "Sorting", "Heap (Priority Queue)", "Matrix"],
  approaches: [
    {
      id: "count-sort",
      name: "Count + sort",
      tagline: "Count each row's soldiers, sort the (count, row) pairs, keep the first k.",
      time: "O(m·n + m log m)",
      space: "O(m)",
      pseudocode: [
        "rows = []",
        "for i, row in enumerate(mat):",
        "    rows.append((sum(row), i))",
        "rows.sort()      # by soldiers, then by row index",
        "return row indices of rows[:k]",
      ],
      code: `def k_weakest_rows(mat, k):
    rows = []
    for i, row in enumerate(mat):
        rows.append((sum(row), i))     # (soldiers, row index)
    rows.sort()                        # fewest soldiers first, then index
    return [i for _, i in rows[:k]]`,
      steps: [
        {
          title: "Row 0: 1 + 1 = 2 soldiers",
          body:
            "Every row is a run of 1s followed by 0s, so adding the row counts its soldiers: `1+1+0+0+0 = 2` for row 0.\n\nThe count is stored next to the row index, because the index is the tie-breaker.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,0": "active", "0,1": "active" },
              caption: "row 0: two soldiers, then civilians",
            },
            { kind: "vars", items: [{ name: "row 0 soldiers", value: "2" }] },
          ],
        },
        {
          title: "All five counts",
          body:
            "Same sum for the rest: row 1 → 4, row 2 → 1, row 3 → 2, row 4 → 5. The full list is `[2, 4, 1, 2, 5]`.\n\nRows 0 and 3 tie at 2 - that tie is what the next steps must resolve.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "soldiers per row",
              values: [2, 4, 1, 2, 5],
              states: { 0: "compare", 3: "compare" },
              caption: "bar i = soldiers in row i · rows 0 and 3 are tied",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "Pair count with index",
          body:
            "Each row becomes a tuple `(soldiers, row)`: `(2,0), (4,1), (1,2), (2,3), (5,4)`.\n\nKeeping the index inside the tuple means sorting cannot lose track of which row a count came from.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "row → (soldiers, index)",
              entries: [
                { key: "row 0", value: "(2, 0)" },
                { key: "row 1", value: "(4, 1)" },
                { key: "row 2", value: "(1, 2)" },
                { key: "row 3", value: "(2, 3)" },
                { key: "row 4", value: "(5, 4)" },
              ],
            },
          ],
        },
        {
          title: "Tie at 2: index decides",
          body:
            "Rows 0 and 3 both have 2 soldiers. The statement says that with equal counts the smaller index is weaker, so `(2, 0) < (2, 3)`.\n\nPython compares tuples left to right - count first, then index - exactly this rule, for free.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,0": "compare", "0,1": "compare", "3,0": "compare", "3,1": "compare" },
              caption: "rows 0 and 3: both have 2 soldiers",
            },
            {
              kind: "vars",
              items: [
                { name: "row 0", value: "(2, 0)" },
                { name: "row 3", value: "(2, 3)" },
                { name: "weaker", value: "row 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort all pairs",
          body:
            "Ascending sort gives `(1,2), (2,0), (2,3), (4,1), (5,4)` - the rows from weakest to strongest: `[2, 0, 3, 1, 4]`.\n\nEach row's soldier count is shown under it; the order is now fully decided.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rows, weakest → strongest",
              values: ["row 2", "row 0", "row 3", "row 1", "row 4"],
              indexLabels: [1, 2, 2, 4, 5],
              caption: "number under each row = its soldier count",
            },
          ],
        },
        {
          title: "Keep the first k = 3",
          body:
            "Slicing `rows[:k]` keeps `[2, 0, 3]` - the three weakest rows, already in order.\n\nThe remaining two rows are stronger, so they are thrown away.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rows, weakest → strongest",
              values: ["row 2", "row 0", "row 3", "row 1", "row 4"],
              indexLabels: [1, 2, 2, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "[2, 0, 3]", sub: "the k = 3 weakest rows" },
          ],
        },
      ],
    },
    {
      id: "column-scan",
      name: "Column scan",
      tagline: "Walk the matrix column by column; a row is finished at its first 0, so rows drop out weakest-first for free.",
      time: "O(m·n)",
      space: "O(k)",
      pseudocode: [
        "result, seen = [], set()",
        "for j in each column:",
        "    for i in each row:",
        "        if mat[i][j] == 1 or i in seen: continue",
        "        seen.add(i)",
        "        result.append(i)",
        "        if len(result) == k: return result",
        "for i in each unseen row:      # rows that are all 1s",
        "    result.append(i)",
        "    if len(result) == k: break",
        "return result",
      ],
      code: `def k_weakest_rows(mat, k):
    m, n = len(mat), len(mat[0])
    result, seen = [], set()
    for j in range(n):
        for i in range(m):
            if mat[i][j] == 1 or i in seen:
                continue
            seen.add(i)
            result.append(i)
            if len(result) == k:
                return result
    for i in range(m):
        if i not in seen:
            result.append(i)
            if len(result) == k:
                break
    return result`,
      steps: [
        {
          title: "A row is finished at its first 0",
          body:
            "Scan the matrix column by column instead of summing whole rows. Row `i` is complete the moment column `j` shows `mat[i][j] == 0` - everything before it was soldiers.\n\nRows that finish earlier are weaker. Inside one column rows are visited top to bottom, so equal counts are appended in index order.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              caption: "we read it column by column, left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "result", value: "[]" },
                { name: "seen", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "Column 0: every row still 1",
          body:
            "Column 0 is `[1,1,1,1,1]`. The guard `mat[i][j] == 1` skips every row - no row has finished yet and `result` stays empty.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,0": "active", "1,0": "active", "2,0": "active", "3,0": "active", "4,0": "active" },
              caption: "column j = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "seen", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "Column 1: row 2 shows 0",
          body:
            "Column 1 is `[1,1,0,1,1]`. Only row 2 has a 0 here, so row 2 has exactly 1 soldier - its first 0 sits at column 1.\n\nThe guard passes for row 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,1": "active", "1,1": "active", "2,1": "compare", "3,1": "active", "4,1": "active" },
              caption: "column j = 1 · row 2 hits its first 0",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "1" },
                { name: "mat[2][1]", value: "0" },
                { name: "soldiers", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Record row 2",
          body:
            "`seen.add(2)` then `result.append(2)` → `result = [2]`.\n\nLength 1 is not `k = 3`, so the scan continues.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "2,0": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[2]" },
                { name: "seen", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Column 2: rows 0 and 3 show 0",
          body:
            "Column 2 is `[0,1,0,0,1]`. Top to bottom: row 0 has a 0, row 1 has a 1, row 2 is already seen, row 3 has a 0.\n\nSo rows 0 and 3 both finish here, each with 2 soldiers - a tie, resolved by the top-to-bottom order.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,2": "compare", "1,2": "active", "2,2": "muted", "3,2": "compare", "4,2": "active" },
              caption: "column j = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "row 0 soldiers", value: "2" },
                { name: "row 3 soldiers", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Append row 0, then row 3",
          body:
            "Row 0 is added first (`result = [2, 0]`), row 3 second (`result = [2, 0, 3]`). Both have 2 soldiers, and the smaller index came first automatically.\n\nThe length is now exactly `k`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,0": "found", "0,1": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[2, 0, 3]", state: "found" },
                { name: "seen", value: "{2, 0, 3}" },
              ],
            },
          ],
        },
        {
          title: "k reached → return",
          body:
            "`len(result) == k`, so the inner loop returns immediately: `[2, 0, 3]`.\n\nRows 1 (4 soldiers) and 4 (5 soldiers) were never recorded.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "The second loop",
            text: "If k were larger than the number of rows containing a 0, the loop at the bottom would append the remaining all-1 rows in index order.",
          },
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: {
                "0,0": "found",
                "0,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
                "1,0": "out",
                "4,0": "out",
              },
            },
            { kind: "answer", label: "return", value: "[2, 0, 3]", sub: "O(m·n) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-heap",
      name: "Binary search + heap",
      tagline: "Each row is sorted, so binary search its soldier count - then keep only k rows in a max-heap.",
      time: "O(m log n + m log k)",
      space: "O(k)",
      pseudocode: [
        "heap = []                     # max-heap of the k weakest rows",
        "for i, row in enumerate(mat):",
        "    lo, hi = 0, len(row)",
        "    while lo < hi:            # find the first 0",
        "        mid = (lo + hi) // 2",
        "        if row[mid] == 1: lo = mid + 1",
        "        else:             hi = mid",
        "    heapq.heappush(heap, (-lo, -i))",
        "    if len(heap) > k: heapq.heappop(heap)",
        "return the heap rows, weakest first",
      ],
      code: `import heapq

def k_weakest_rows(mat, k):
    heap = []                     # max-heap (negated) of the k weakest rows
    for i, row in enumerate(mat):
        lo, hi = 0, len(row)
        while lo < hi:            # first 0 = number of soldiers
            mid = (lo + hi) // 2
            if row[mid] == 1:
                lo = mid + 1
            else:
                hi = mid
        heapq.heappush(heap, (-lo, -i))
        if len(heap) > k:
            heapq.heappop(heap)
    rows = sorted(heap, reverse=True)  # smallest (soldiers, row) first
    return [-i for _, i in rows]`,
      steps: [
        {
          title: "Rows are sorted → binary search",
          body:
            "Each row is 1s then 0s, so the soldier count is exactly the first index of 0. Binary search finds that boundary in `O(log n)` instead of summing `n` cells.\n\nA heap of size `k` then keeps only the weakest rows seen so far.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: MAT,
              states: { "0,0": "active", "0,1": "active", "0,2": "compare" },
              caption: "row 0: two 1s, then 0s - the count is where the 0s start",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "Row 0: probe mid = 2",
          body:
            "Start with `lo = 0`, `hi = 5` (one past the end). The probe is `mid = (0 + 5) // 2 = 2`.\n\n`row[2] = 0` - a civilian. Nothing is decided yet; the next step uses this value.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0, 0, 0],
              states: { 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid = (lo + hi) // 2", left: "(0 + 5)", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "hi", value: "5" },
                { name: "row[mid]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 → hi = 2",
          body:
            "Because `row[2]` is 0, the first 0 is at index 2 or earlier: `hi = mid = 2`. Cells 2-4 leave the search range.\n\nNow `lo = 0`, `hi = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0, 0, 0],
              states: { 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Probe mid = 1: row[1] = 1",
          body:
            "`mid = (0 + 2) // 2 = 1`. `row[1] = 1` - a soldier, so the boundary lies right of index 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0, 0, 0],
              states: { 0: "compare", 1: "active", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid = (lo + hi) // 2", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "row[mid]", value: "1" }] },
          ],
        },
        {
          title: "1 → lo = 2 → 2 soldiers",
          body:
            "Soldier at 1 → `lo = mid + 1 = 2`. Now `lo == hi == 2`, the loop ends, and the soldier count is `lo = 2`.\n\nCells 0 and 1 are soldiers; cell 2 is the first civilian.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row 0",
              values: [1, 1, 0, 0, 0],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "2" },
                { name: "soldiers", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push (-2, 0) into the heap",
          body:
            "The heap stores `(-soldiers, -row)` so Python's min-heap behaves like a max-heap: the root is always the **strongest** kept row.\n\nAfter row 0 there is one entry: `(-2, 0)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "heap (negated entries)",
              entries: [{ key: "(-2, 0)", value: "row 0 · root", state: "active" }],
            },
            { kind: "vars", items: [{ name: "heap size", value: "1" }] },
          ],
        },
        {
          title: "Rows 1 and 2 join",
          body:
            "The same binary search gives row 1 → 4 soldiers and row 2 → 1 soldier. Both are pushed: `(-4, -1)` and `(-1, -2)`.\n\nThe heap now has 3 entries, and its root is `(-4, -1)` - the strongest kept row.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "heap (negated entries)",
              entries: [
                { key: "(-4, -1)", value: "row 1 · root", state: "active" },
                { key: "(-2, 0)", value: "row 0" },
                { key: "(-1, -2)", value: "row 2" },
              ],
            },
            { kind: "vars", items: [{ name: "heap size", value: "3 = k" }] },
          ],
        },
        {
          title: "Row 3 evicts row 1",
          body:
            "Row 3 has 2 soldiers: push `(-2, -3)` → 4 entries, more than `k = 3`, so the root is popped: `(-4, -1)`, row 1.\n\nRow 3 is weaker than row 1, so row 1 cannot be among the weakest three anymore. The new root is `(-2, -3)` - row 3 is the strongest kept now, tied with row 0 but with a larger index.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "heap (negated entries)",
              entries: [
                { key: "(-2, -3)", value: "row 3 · root", state: "active" },
                { key: "(-2, 0)", value: "row 0" },
                { key: "(-1, -2)", value: "row 2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pushed", value: "(-2, -3)" },
                { name: "popped", value: "(-4, -1) = row 1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 4 (5 soldiers) is rejected",
          body:
            "Push `(-5, -4)`: it is the smallest entry, so it becomes the root - and is popped immediately. A row with 5 soldiers is stronger than everything in the heap.\n\nThe heap is unchanged: rows 3, 0, 2.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "heap (negated entries)",
              entries: [
                { key: "(-2, -3)", value: "row 3 · root", state: "active" },
                { key: "(-2, 0)", value: "row 0" },
                { key: "(-1, -2)", value: "row 2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row 4", value: "5 soldiers" },
                { name: "decision", value: "pushed, then popped", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drain the heap → [2, 0, 3]",
          body:
            "Popping a max-heap yields strongest first: row 3, row 0, row 2. Reversing puts the weakest first: `[2, 0, 3]`.\n\nThis is the optimal approach: `O(m log n)` to count every row plus `O(m log k)` heap work, storing only `k` rows.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "heap (negated entries)",
              entries: [
                { key: "(-2, -3)", value: "row 3" },
                { key: "(-2, 0)", value: "row 0" },
                { key: "(-1, -2)", value: "row 2" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 0, 3]", sub: "O(m log n + m log k) · O(k)" },
          ],
        },
      ],
    },
  ],
};
