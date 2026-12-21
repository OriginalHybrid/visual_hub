import type { Lesson } from "../../lib/types";

const IMAGE = [
  ["0", "0", "1", "0"],
  ["0", "1", "1", "0"],
  ["0", "1", "0", "0"],
];

const BLACK: Record<string, "found"> = {
  "0,2": "found",
  "1,1": "found",
  "1,2": "found",
  "2,1": "found",
};

export const smallestRectangleEnclosingBlackPixels: Lesson = {
  question: 302,
  statement:
    "Given an `m × n` binary matrix `image` where `1` marks a black pixel and `0` a white one - all black pixels are connected 4-directionally and at least one exists - and the coordinates `(x, y)` of one black pixel (row `x`, column `y`), return the area of the smallest axis-aligned rectangle that encloses every black pixel.",
  example: {
    input: 'image = [["0","0","1","0"],["0","1","1","0"],["0","1","0","0"]], x = 0, y = 2',
    output: "6",
    explanation:
      "The black pixels span rows 0-2 (3 rows) and columns 1-2 (2 columns), so the rectangle is 3 × 2 = 6.",
  },
  tags: ["Array", "Binary Search", "Depth-First Search", "Matrix"],
  approaches: [
    {
      id: "full-scan",
      name: "Full scan",
      tagline: "Visit every cell and shrink a bounding box around the black ones.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "top, bottom = m, -1",
        "left, right = n, -1",
        "for r in 0..m-1:",
        "    for c in 0..n-1:",
        '        if image[r][c] == "1":',
        "            top, bottom = min(top, r), max(bottom, r)",
        "            left, right = min(left, c), max(right, c)",
        "return (right-left+1) * (bottom-top+1)",
      ],
      code: `def min_area(image, x, y):
    m, n = len(image), len(image[0])
    top, bottom = m, -1
    left, right = n, -1
    for r in range(m):
        for c in range(n):
            if image[r][c] == "1":
                top, bottom = min(top, r), max(bottom, r)
                left, right = min(left, c), max(right, c)
    return (right - left + 1) * (bottom - top + 1)`,
      steps: [
        {
          title: "Four bounds, two sentinels",
          body:
            "The answer rectangle is fully described by four numbers: `top`, `bottom`, `left`, `right`. Start `top`/`left` at `m`/`n` - larger than any real index - and `bottom`/`right` at -1, so the first black pixel always replaces them.\n\nThe whole plan is then one full scan: every `1` widens the box.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              caption: "x is the row, y is the column - rows top to bottom, columns left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "4" },
                { name: "top", value: "3" },
                { name: "bottom", value: "-1" },
                { name: "left", value: "4" },
                { name: "right", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Scan reaches (0, 2): black",
          body:
            "Cells are visited in reading order, row by row. The first `1` is at row 0, column 2 - exactly the black pixel we were handed.\n\nThe check `image[0][2] == '1'` passes, so the four bounds are about to be updated.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "2" },
                { name: "image[0][2]", value: "'1'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Fold it into top and bottom",
          body:
            "`top = min(3, 0) = 0` and `bottom = max(-1, 0) = 0` - the vertical span is now just row 0.\n\nBoth values are computed first; nothing is decided yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: { "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "min(3, 0) = 0", state: "new" },
                { name: "bottom", value: "max(-1, 0) = 0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Same for left and right",
          body:
            "`left = min(4, 2) = 2` and `right = max(-1, 2) = 2`. After one black pixel the box is exactly that pixel: rows 0..0, columns 2..2.\n\nEvery later black pixel can only widen this box.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: { "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "min(4, 2) = 2", state: "new" },
                { name: "right", value: "max(-1, 2) = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The rest only widen it",
          body:
            "Row 1 adds (1,1) and (1,2); row 2 adds (2,1). Folding them in gives `bottom = max(1, 2) = 2` and `left = min(2, 1) = 1`; `top` stays 0 and `right` stays 2.\n\nAll four black pixels now sit inside rows 0-2, columns 1-2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: BLACK,
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "bottom", value: "max(1, 2) = 2", state: "new" },
                { name: "left", value: "min(2, 1) = 1", state: "new" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Area from the bounds",
          body:
            "Width = `right - left + 1` = 2 - 1 + 1 = 2 (two columns), height = `bottom - top + 1` = 2 - 0 + 1 = 3 (three rows).\n\nMultiply the two spans: 2 × 3 = 6.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: BLACK,
              caption: "the enclosing rectangle: rows 0-2, columns 1-2",
            },
            {
              kind: "vars",
              items: [
                { name: "width", value: "2 − 1 + 1 = 2" },
                { name: "height", value: "2 − 0 + 1 = 3" },
              ],
            },
            {
              kind: "calc",
              label: "area",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "the smallest enclosing rectangle",
            },
            { kind: "answer", label: "return", value: "6", sub: "3 rows × 2 columns" },
          ],
        },
      ],
    },
    {
      id: "flood-fill",
      name: "Flood fill",
      tagline: "All black pixels are connected - so walk the black region from (x, y) and ignore the white.",
      time: "O(k) black pixels",
      space: "O(k) for the stack",
      pseudocode: [
        "stack = [(x, y)]; mark (x, y) visited",
        "top, bottom, left, right = x, x, y, y",
        "while stack:",
        "    r, c = stack.pop()",
        "    top, bottom = min(top, r), max(bottom, r)",
        "    left, right = min(left, c), max(right, c)",
        "    for (nr, nc) in neighbours of (r, c):",
        '        if in bounds and grid[nr][nc] == "1":',
        "            mark visited; stack.append((nr, nc))",
        "return (right-left+1) * (bottom-top+1)",
      ],
      code: `def min_area(image, x, y):
    m, n = len(image), len(image[0])
    grid = [row[:] for row in image]
    grid[x][y] = "0"
    stack = [(x, y)]
    top, bottom, left, right = x, x, y, y
    while stack:
        r, c = stack.pop()
        top, bottom = min(top, r), max(bottom, r)
        left, right = min(left, c), max(right, c)
        for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == "1":
                grid[nr][nc] = "0"
                stack.append((nr, nc))
    return (right - left + 1) * (bottom - top + 1)`,
      steps: [
        {
          title: "Seed the stack at (0, 2)",
          body:
            "The black pixels form one connected region, so there is no reason to scan white space: start at the given pixel and walk only through black neighbours. Mark (0,2) as visited immediately so it is never pushed twice.\n\nThe stack holds the pixels still to process.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(0, 2)", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Bounds start as that pixel",
          body:
            "Because (0,2) is black, the answer box can start as that single pixel: `top = bottom = x = 0` and `left = right = y = 2`.\n\nEach popped pixel gets folded into these four numbers.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "bottom", value: "0" },
                { name: "left", value: "2" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop (0, 2), push (1, 2)",
          body:
            "Pop the only entry: `(r, c) = (0, 2)`. Its four neighbours are (-1,2) out of bounds, (1,2) black, (0,1) white and (0,3) white.\n\nOnly (1,2) qualifies, so it is marked and pushed.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "visited", "1,2": "compare", "0,1": "muted", "0,3": "muted" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 2)", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "neighbour", value: "(1, 2)" },
                { name: "grid[1][2]", value: "'1'", state: "found" },
                { name: "action", value: "push", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pop (1, 2): bottom = 1",
          body:
            "Pop (1,2) and fold it in: `top = min(0, 1) = 0` and `bottom = max(0, 1) = 1`; `left` and `right` stay 2 because the column is unchanged.\n\nThe stack is empty for a moment - the neighbour check comes next.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "visited", "1,2": "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "top", value: "min(0, 1) = 0" },
                { name: "bottom", value: "max(0, 1) = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Push (1, 1)",
          body:
            "Neighbours of (1,2): (2,2) white, (0,2) already visited, (1,3) white, (1,1) black.\n\nSo (1,1) is marked and pushed - the stack never holds white cells.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "visited", "1,2": "visited", "1,1": "compare", "2,2": "muted", "1,3": "muted" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 1)", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "neighbour", value: "(1, 1)" },
                { name: "grid[1][1]", value: "'1'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop (1, 1): left = 1",
          body:
            "Fold (1,1) in: `left = min(2, 1) = 1`; `top`, `bottom` and `right` are unchanged (0, 1, 2).\n\nIts neighbour (2,1) is black, so it is pushed and will be popped next.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "visited", "1,1": "active", "1,2": "visited", "2,1": "compare" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "left", value: "min(2, 1) = 1", state: "new" }],
            },
          ],
        },
        {
          title: "Pop (2, 1): bottom = 2",
          body:
            "Last entry: `(2, 1)`. `bottom = max(1, 2) = 2`; `top = 0`, `left = 1`, `right = 2` stay put.\n\nAll four neighbours are out of bounds, white or visited, so nothing is pushed. The stack is empty and the loop ends.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: { "0,2": "visited", "1,1": "visited", "1,2": "visited", "2,1": "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "bottom", value: "max(1, 2) = 2", state: "new" }],
            },
          ],
        },
        {
          title: "Area from the bounds",
          body:
            "Every black pixel was visited exactly once, and the bounds are rows 0-2, columns 1-2.\n\nWidth = 2 - 1 + 1 = 2, height = 2 - 0 + 1 = 3, area = 2 × 3 = 6.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: IMAGE,
              states: BLACK,
            },
            {
              kind: "vars",
              items: [
                { name: "width", value: "2 − 1 + 1 = 2" },
                { name: "height", value: "2 − 0 + 1 = 3" },
              ],
            },
            {
              kind: "calc",
              label: "area",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "visited every black pixel",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(k) time over k black pixels" },
          ],
        },
      ],
    },
    {
      id: "binary-search-edges",
      name: "Binary search the edges",
      tagline: "Each edge is a transition between 'has a black pixel' and 'empty' - bisect it.",
      time: "O(m log n + n log m)",
      space: "O(1)",
      pseudocode: [
        "col(c) = column c contains a black pixel",
        "row(r) = row r contains a black pixel",
        "first_true(lo, hi, pred) = smallest i in [lo, hi] with pred(i), else hi+1",
        "left   = first_true(0, y - 1, col)          # y if none",
        "right  = first_true(y + 1, n - 1, not col)  # n if none",
        "top    = first_true(0, x - 1, row)          # x if none",
        "bottom = first_true(x + 1, m - 1, not row)  # m if none",
        "return (right - left) * (bottom - top)",
      ],
      code: `def min_area(image, x, y):
    m, n = len(image), len(image[0])
    col = lambda c: any(image[r][c] == "1" for r in range(m))
    row = lambda r: "1" in image[r]
    def first_true(lo, hi, pred):
        # smallest i in [lo, hi] with pred(i); hi+1 if none
        while lo <= hi:
            mid = (lo + hi) // 2
            if pred(mid):
                hi = mid - 1
            else:
                lo = mid + 1
        return lo
    left = first_true(0, y - 1, col)
    right = first_true(y + 1, n - 1, lambda c: not col(c))
    top = first_true(0, x - 1, row)
    bottom = first_true(x + 1, m - 1, lambda r: not row(r))
    return (right - left) * (bottom - top)`,
      steps: [
        {
          title: "Connected black → one block per axis",
          body:
            "Because every black pixel is reachable from (x,y), the columns containing a `1` form one contiguous block - and so do the rows. Here columns 1-2 and rows 0-2.\n\nSo each edge is a boundary between 'has a black pixel' and 'empty', and a boundary can be found with binary search instead of a scan.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: BLACK,
            },
            {
              kind: "array",
              label: "column has a 1?",
              values: [0, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "row has a 1?",
              values: [1, 1, 1],
              indexLabels: [0, 1, 2],
            },
          ],
        },
        {
          title: "Left edge: mid = (0 + 1) // 2 = 0",
          body:
            "For the left edge, search columns `[0, y-1] = [0, 1]` for the first column that has a black pixel. `lo = 0`, `hi = 1`, so `mid = (0 + 1) // 2 = 0`.\n\nNow look up column 0: it is all white.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "column has a 1?",
              values: [0, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
                { name: "mid", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 1",
              op: "//",
              right: "2",
              result: "0",
            },
            { kind: "vars", items: [{ name: "col(0)", value: "0 → no black pixel", state: "muted" }] },
          ],
        },
        {
          title: "Empty at 0 → lo = mid + 1 = 1",
          body:
            "`col(0)` is false, so the first black column must be to the right: `lo = mid + 1 = 1`.\n\nNow `lo == hi == 1`, the only candidate left.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "column has a 1?",
              values: [0, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "lo = mid + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "col(1) is black → left = 1",
          body:
            "With `lo = hi = 1`, `mid = 1` and `col(1) = 1`. The predicate holds, so `hi = mid - 1 = 0`: now `lo = 1 > hi = 0` and the loop stops, returning `lo = 1`.\n\nColumn 1 is the leftmost black column.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "column has a 1?",
              values: [0, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
                { name: "mid", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "hi = mid − 1",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right edge: column 3 is empty → right = 3",
          body:
            "For the right edge, search `[y+1, n-1] = [3, 3]` for the first column **without** a black pixel. `mid = 3`, `not col(3)` is true, so `hi = 2` and the loop ends, returning 3.\n\n`right = 3` is one past the last black column - that is why no +1 is needed later.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "column has a 1?",
              values: [0, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found", 2: "found", 3: "compare" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "mid", index: 3, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "hi = mid − 1",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "right", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Top edge: [0, -1] is empty → top = 0",
          body:
            "`x = 0`, so the top search range is `[0, -1]`. The condition `0 <= -1` is false immediately and `first_true` returns `lo = 0` without a single lookup.\n\nRow 0 is already the top of the black region.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "row has a 1?",
              values: [1, 1, 1],
              indexLabels: [0, 1, 2],
            },
            {
              kind: "vars",
              items: [
                { name: "search range", value: "[0, -1] → empty", state: "muted" },
                { name: "top", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Bottom edge: mid = 1 → lo = 2",
          body:
            "Search rows `[x+1, m-1] = [1, 2]` for the first row **without** a black pixel. `mid = (1 + 2) // 2 = 1` and `row(1)` has a `1`, so the predicate is false: `lo = mid + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row has a 1?",
              values: [1, 1, 1],
              indexLabels: [0, 1, 2],
              states: { 1: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
                { name: "mid", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "1 + 2",
              op: "//",
              right: "2",
              result: "1",
            },
            { kind: "vars", items: [{ name: "row(1)", value: "1 → black", state: "found" }] },
          ],
        },
        {
          title: "Bottom edge: mid = 2 → lo = 3, bottom = 3",
          body:
            "Now `lo = 2`, `hi = 2`, so `mid = 2` and `row(2)` is black too: `lo = 3`.\n\nThe range is exhausted, `first_true` returns 3, and `bottom = 3` is one past the last black row (row 2).",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "row has a 1?",
              values: [1, 1, 1],
              indexLabels: [0, 1, 2],
              states: { 1: "found", 2: "compare" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
                { name: "mid", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "lo = mid + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            { kind: "vars", items: [{ name: "bottom", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Area from the bounds",
          body:
            "Width = `right - left` = 3 - 1 = 2, height = `bottom - top` = 3 - 0 = 3 - both differences are already exact spans.\n\nArea = 2 × 3 = 6. Four binary searches, each O(log n) or O(log m) lookups of O(n) or O(m), beat scanning every cell when the image is huge.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: IMAGE,
              states: BLACK,
              caption: "rows 0-2, columns 1-2",
            },
            {
              kind: "vars",
              items: [
                { name: "left / right", value: "1 / 3 → width 2" },
                { name: "top / bottom", value: "0 / 3 → height 3" },
              ],
            },
            {
              kind: "calc",
              label: "area",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "same answer, far fewer lookups",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m log n + n log m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
