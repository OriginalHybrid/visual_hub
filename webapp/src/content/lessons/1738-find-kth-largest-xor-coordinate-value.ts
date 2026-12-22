import type { Lesson } from "../../lib/types";

export const findKthLargestXORCoordinateValue: Lesson = {
  question: 1738,
  statement:
    "You are given an `m × n` matrix of non-negative integers and an integer `k`. The value of coordinate `(a, b)` is the XOR of every `matrix[i][j]` with `i ≤ a` and `j ≤ b`. Return the k-th largest of all `m · n` coordinate values (1-indexed).",
  example: {
    input: "matrix = [[5,2],[1,6]], k = 1",
    output: "7",
    explanation: "The coordinate values are 5, 7, 4 and 0, so the largest is 7.",
  },
  tags: ["Array", "Bit Manipulation", "Matrix", "Prefix Sum", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force rectangles",
      tagline: "For every coordinate, XOR its whole top-left rectangle from scratch.",
      time: "O(m² · n²)",
      space: "O(m · n)",
      pseudocode: [
        "values = []",
        "for i in range(m):",
        "    for j in range(n):",
        "        x = 0",
        "        for r in range(i + 1):",
        "            for c in range(j + 1):",
        "                x ^= matrix[r][c]",
        "        values.append(x)",
        "values.sort(reverse=True)",
        "return values[k - 1]",
      ],
      code: `def kth_largest_xor(matrix, k):
    m, n = len(matrix), len(matrix[0])
    values = []
    for i in range(m):
        for j in range(n):
            x = 0
            for r in range(i + 1):
                for c in range(j + 1):
                    x ^= matrix[r][c]
            values.append(x)
    values.sort(reverse=True)
    return values[k - 1]`,
      steps: [
        {
          title: "Every coordinate XORs a rectangle",
          body:
            "For coordinate `(a, b)` take every cell with row ≤ a and column ≤ b and XOR them together. With a 2×2 matrix there are 4 coordinates, and `(1,1)` touches all 4 cells.\n\nWe compute each coordinate from scratch - no rectangle result is reused.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "1,1": "active" },
              caption: "coordinate (1,1) reads all four cells",
            },
            {
              kind: "vars",
              items: [
                { name: "m × n", value: "2 × 2" },
                { name: "coordinates", value: "4" },
                { name: "values", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "(0,0): 0 ^ 5 = 5",
          body:
            "The smallest rectangle is a single cell. `x` starts at 0 and absorbs `matrix[0][0]`: `0 ^ 5 = 5`.\n\nRecord 5 as the first coordinate value.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", left: "0", op: "^", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "values", value: "[5]" }] },
          ],
        },
        {
          title: "(0,1): 5 ^ 2 = 7",
          body:
            "Row 0, columns 0 through 1: the rectangle grows by the cell 2.\n\n`5 ^ 2 = 7` - now 7 is the largest value so far.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "calc", left: "5", op: "^", right: "2", result: "7" },
            { kind: "vars", items: [{ name: "values", value: "[5, 7]" }] },
          ],
        },
        {
          title: "(1,0): 5 ^ 1 = 4",
          body:
            "Column 0, rows 0 through 1: reuse nothing, XOR the two cells again.\n\n`5 ^ 1 = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "visited", "1,0": "active" },
            },
            { kind: "calc", left: "5", op: "^", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "values", value: "[5, 7, 4]" }] },
          ],
        },
        {
          title: "(1,1): all four cells",
          body:
            "The full matrix: `5 ^ 2 ^ 1 ^ 6`. Work left to right: `5 ^ 2 = 7`, `7 ^ 1 = 6`, `6 ^ 6 = 0`.\n\nSo the last coordinate value is 0.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            { kind: "calc", left: "5 ^ 2 ^ 1", op: "^", right: "6", result: "0" },
            { kind: "vars", items: [{ name: "values", value: "[5, 7, 4, 0]" }] },
          ],
        },
        {
          title: "Sort descending",
          body:
            "The four values are `[5, 7, 4, 0]`; sorting gives `[7, 5, 4, 0]`.\n\nEvery coordinate was computed independently, so overlapping rectangles were XORed again and again - O(m²n²) work.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "sorted values",
              values: [7, 5, 4, 0],
              states: { 0: "active" },
              caption: "largest on the left",
            },
          ],
        },
        {
          title: "k = 1 → 7",
          body:
            "The k-th largest is the value at index `k - 1`: with `k = 1` that is 7.\n\nThe next approach computes each rectangle in O(1) from rectangles already computed.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "sorted values",
              values: [7, 5, 4, 0],
              states: { 0: "found" },
              caption: "k = 1 picks index 0",
            },
            { kind: "answer", label: "return", value: "7", sub: "the largest coordinate value" },
          ],
        },
      ],
    },
    {
      id: "prefix-xor-sort",
      name: "Prefix XOR + sort",
      tagline: "Build each rectangle from its neighbours with inclusion-exclusion, then sort all values.",
      time: "O(m · n log(m · n))",
      space: "O(m · n)",
      pseudocode: [
        "P = (m + 1) x (n + 1) grid of 0s",
        "for i in range(1, m + 1):",
        "    for j in range(1, n + 1):",
        "        P[i][j] = P[i-1][j] ^ P[i][j-1] ^ P[i-1][j-1] ^ matrix[i-1][j-1]",
        "values = [P[i][j] for all i, j from 1]",
        "values.sort(reverse=True)",
        "return values[k - 1]",
      ],
      code: `def kth_largest_xor(matrix, k):
    m, n = len(matrix), len(matrix[0])
    P = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            P[i][j] = P[i - 1][j] ^ P[i][j - 1] ^ P[i - 1][j - 1] ^ matrix[i - 1][j - 1]
    values = [P[i][j] for i in range(1, m + 1) for j in range(1, n + 1)]
    values.sort(reverse=True)
    return values[k - 1]`,
      steps: [
        {
          title: "Pad the grid with a zero border",
          body:
            "Store the prefix XORs in `P`, a `(m + 1) × (n + 1)` grid initialized to zeros. `P[i][j]` will hold the XOR of the rectangle ending at `matrix[i-1][j-1]`.\n\nThe extra zero row and column mean the formula never needs special cases for the first row or column.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              caption: "the input - P is a separate grid, one row and column larger",
            },
            {
              kind: "vars",
              items: [
                { name: "P size", value: "3 × 3" },
                { name: "P border", value: "all 0" },
              ],
            },
          ],
        },
        {
          title: "(1,1): 0 ^ 0 ^ 0 ^ 5 = 5",
          body:
            "`P[1][1] = P[0][1] ^ P[1][0] ^ P[0][0] ^ matrix[0][0]` - the three neighbours above, left and diagonal are all 0.\n\n`0 ^ 0 ^ 0 ^ 5 = 5`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "active" },
            },
            { kind: "matrix", label: "P", rows: [["5", "·"], ["·", "·"]], states: { "0,0": "found" } },
            { kind: "calc", left: "0 ^ 0 ^ 0", op: "^", right: "5", result: "5" },
          ],
        },
        {
          title: "(1,2): 0 ^ 5 ^ 0 ^ 2 = 7",
          body:
            "Above is `P[0][2] = 0`, left is `P[1][1] = 5`, and the diagonal `P[0][1] = 0`.\n\n`0 ^ 5 ^ 0 ^ 2 = 7` - the XOR of row 0, columns 0-1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "matrix", label: "P", rows: [["5", "7"], ["·", "·"]], states: { "0,1": "found" } },
            { kind: "calc", left: "0 ^ 5 ^ 0", op: "^", right: "2", result: "7" },
          ],
        },
        {
          title: "(2,1): 5 ^ 0 ^ 0 ^ 1 = 4",
          body:
            "Above is `P[1][1] = 5`, left is `P[2][0] = 0`, diagonal `P[1][0] = 0`.\n\n`5 ^ 0 ^ 0 ^ 1 = 4` - column 0, rows 0-1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "visited", "1,0": "active" },
            },
            { kind: "matrix", label: "P", rows: [["5", "7"], ["4", "·"]], states: { "1,0": "found" } },
            { kind: "calc", left: "5 ^ 0 ^ 0", op: "^", right: "1", result: "4" },
          ],
        },
        {
          title: "(2,2): 7 ^ 4 ^ 5 ^ 6 = 0",
          body:
            "`P[1][2] = 7` and `P[2][1] = 4` both already contain the top-left rectangle, so their overlap `P[1][1] = 5` was XORed twice and cancels - XOR it back once, then add the new cell 6.\n\n`7 ^ 4 ^ 5 ^ 6`: `7 ^ 4 = 3`, `3 ^ 5 = 6`, `6 ^ 6 = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "active" },
            },
            { kind: "matrix", label: "P", rows: [["5", "7"], ["4", "0"]], states: { "1,1": "found" } },
            { kind: "calc", left: "7 ^ 4 ^ 5", op: "^", right: "6", result: "0" },
          ],
        },
        {
          title: "Collect and sort",
          body:
            "The four prefix values are `[5, 7, 4, 0]`; sorted descending: `[7, 5, 4, 0]`.\n\nBuilding `P` takes O(mn); sorting all m·n values takes O(mn log(mn)).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "sorted values",
              values: [7, 5, 4, 0],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "k = 1 → 7",
          body:
            "Index `k - 1 = 0` gives 7.\n\nMuch faster than rescanning rectangles - but when `k` is small we do not need a full sort at all.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "sorted values",
              values: [7, 5, 4, 0],
              states: { 0: "found" },
              caption: "k = 1 picks index 0",
            },
            { kind: "answer", label: "return", value: "7", sub: "prefix XOR grid · sorted" },
          ],
        },
      ],
    },
    {
      id: "prefix-xor-heap",
      name: "Prefix XOR + min-heap",
      tagline: "Keep only the k largest values in a min-heap - the root is the answer.",
      time: "O(m · n log k)",
      space: "O(m · n + k)",
      pseudocode: [
        "P = (m + 1) x (n + 1) grid of 0s",
        "heap = []                            # min-heap of the k largest seen",
        "for i in range(1, m + 1):",
        "    for j in range(1, n + 1):",
        "        P[i][j] = P[i-1][j] ^ P[i][j-1] ^ P[i-1][j-1] ^ matrix[i-1][j-1]",
        "        push P[i][j] into heap",
        "        if len(heap) > k: pop the smallest",
        "return heap[0]                        # k-th largest",
      ],
      code: `import heapq

def kth_largest_xor(matrix, k):
    m, n = len(matrix), len(matrix[0])
    P = [[0] * (n + 1) for _ in range(m + 1)]
    heap = []
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            P[i][j] = P[i - 1][j] ^ P[i][j - 1] ^ P[i - 1][j - 1] ^ matrix[i - 1][j - 1]
            heapq.heappush(heap, P[i][j])
            if len(heap) > k:
                heapq.heappop(heap)
    return heap[0]`,
      steps: [
        {
          title: "Keep only the k best values",
          body:
            "A min-heap of size at most `k` is enough: push every coordinate value, and whenever the heap grows past `k`, pop its smallest. Whatever survives, the root is the k-th largest.\n\nWith `k = 1` the heap just tracks the maximum.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [5, 2],
                [1, 6],
              ],
              caption: "the input matrix - P is built exactly as before",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "heap", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "(1,1): P = 5, push",
          body:
            "`P[1][1] = 0 ^ 0 ^ 0 ^ 5 = 5`. Push it: the heap holds `[5]`, which is the largest value so far.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "P", rows: [["5", "·"], ["·", "·"]], states: { "0,0": "found" } },
            { kind: "calc", left: "0 ^ 0 ^ 0", op: "^", right: "5", result: "5" },
            {
              kind: "array",
              label: "heap",
              values: [5],
              pointers: [{ name: "min", index: 0 }],
              caption: "size 1 ≤ k",
            },
          ],
        },
        {
          title: "(1,2): P = 7, evict 5",
          body:
            "`P[1][2] = 0 ^ 5 ^ 0 ^ 2 = 7`. Push 7 → heap `[5, 7]`, size 2 > k = 1, so pop the minimum 5.\n\nThe heap is `[7]` again - always the best value seen so far.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "P", rows: [["5", "7"], ["·", "·"]], states: { "0,1": "found" } },
            { kind: "calc", left: "0 ^ 5 ^ 0", op: "^", right: "2", result: "7" },
            {
              kind: "array",
              label: "heap",
              values: [5, 7],
              states: { 0: "out" },
              pointers: [{ name: "min", index: 0 }],
              caption: "push 7, then evict the minimum 5",
            },
          ],
        },
        {
          title: "(2,1): P = 4, evict 4",
          body:
            "`P[2][1] = 5 ^ 0 ^ 0 ^ 1 = 4`. Push 4 → `[4, 7]`, pop the minimum 4 → `[7]`.\n\nThe 4 cannot be the k-th largest while 7 is present.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "P", rows: [["5", "7"], ["4", "·"]], states: { "1,0": "found" } },
            { kind: "calc", left: "5 ^ 0 ^ 0", op: "^", right: "1", result: "4" },
            {
              kind: "array",
              label: "heap",
              values: [4, 7],
              states: { 0: "out" },
              pointers: [{ name: "min", index: 0 }],
              caption: "push 4, then evict the minimum 4",
            },
          ],
        },
        {
          title: "(2,2): P = 0, evict 0",
          body:
            "`P[2][2] = 7 ^ 4 ^ 5 ^ 6 = 0`. Push 0 → `[0, 7]`, pop 0 → `[7]`.\n\nAll four coordinates are processed.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "P", rows: [["5", "7"], ["4", "0"]], states: { "1,1": "found" } },
            { kind: "calc", left: "7 ^ 4 ^ 5", op: "^", right: "6", result: "0" },
            {
              kind: "array",
              label: "heap",
              values: [0, 7],
              states: { 0: "out" },
              pointers: [{ name: "min", index: 0 }],
              caption: "push 0, then evict the minimum 0",
            },
          ],
        },
        {
          title: "Return heap[0] = 7",
          body:
            "The root of the min-heap is the smallest of the k kept values - exactly the k-th largest overall: 7.\n\nTime O(mn log k), space O(k) on top of the prefix grid - a win over sorting when k is small.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [7],
              pointers: [{ name: "min", index: 0 }],
              caption: "the k-th largest survives at the root",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(mn log k) time · O(k) heap space" },
          ],
        },
      ],
    },
  ],
};
