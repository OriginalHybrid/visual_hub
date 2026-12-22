import type { Lesson } from "../../lib/types";

export const rectangleAreaII: Lesson = {
  question: 850,
  statement:
    "Given a list of axis-aligned rectangles `[x1, y1, x2, y2]`, return the total area covered by at least one rectangle. Overlapping regions are counted once. Return the answer modulo 10⁹ + 7.",
  example: {
    input: "rectangles = [[0,0,2,2],[1,0,2,3],[1,0,3,1]]",
    output: "6",
    explanation:
      "R1 covers a 2 × 2 square; R2 adds one unit above it and R3 adds one unit to its right: 4 + 1 + 1 = 6.",
  },
  tags: ["Array", "Sweep Line", "Segment Tree", "Geometry"],
  approaches: [
    {
      id: "x-slabs",
      name: "Slice by x, merge y",
      tagline: "Cut the plane at every x edge; each slab is just width × merged y-length.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "xs = sorted(unique x edges)",
        "area = 0",
        "for each slab [xs[i], xs[i+1]):",
        "    width = xs[i+1] - xs[i]",
        "    spans = [(y1, y2) for rects covering the slab]",
        "    height = union length of spans",
        "    area += width * height",
        "return area % (10**9 + 7)",
      ],
      code: `def rectangle_area(rectangles):
    xs = sorted({x for x1, y1, x2, y2 in rectangles for x in (x1, x2)})
    area = 0
    for i in range(len(xs) - 1):
        left, width = xs[i], xs[i + 1] - xs[i]
        spans = sorted((y1, y2) for x1, y1, x2, y2 in rectangles
                       if x1 <= left and x2 >= xs[i + 1])
        height, end = 0, None
        for y1, y2 in spans:
            if end is None or y1 > end:
                height += y2 - y1
                end = y2
            elif y2 > end:
                height += y2 - end
                end = y2
        area += width * height
    return area % (10**9 + 7)`,
      steps: [
        {
          title: "Cut the plane at every x edge",
          body:
            "Coverage only changes at a rectangle's own x edges. Collect every `x1` and `x2` - here `{0, 1, 2, 3}` - and sort them. Between two consecutive edges nothing starts or ends, so each slab `[xs[i], xs[i+1])` can be measured on its own.\n\nThat gives 3 slabs: `[0,1)`, `[1,2)`, `[2,3)`. Their areas simply add up.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]" },
                { key: "R2", value: "[1, 0, 2, 3]" },
                { key: "R3", value: "[1, 0, 3, 1]" },
              ],
            },
            {
              kind: "array",
              label: "xs",
              values: [0, 1, 2, 3],
              caption: "slab i spans [xs[i], xs[i+1])",
            },
            {
              kind: "vars",
              items: [
                { name: "area", value: "0" },
                { name: "slabs", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Slab [0,1): only R1 covers it",
          body:
            "A rectangle covers the slab when `x1 <= 0` and `x2 >= 1`. R1 `[0,0,2,2]` qualifies; R2 and R3 both start at x = 1, so they miss it.\n\nThe only y-span is `[0, 2]`, so the merged height is `2 - 0 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]", state: "active" },
                { key: "R2", value: "[1, 0, 2, 3]", state: "muted" },
                { key: "R3", value: "[1, 0, 3, 1]", state: "muted" },
              ],
            },
            { kind: "hash", label: "y-spans", entries: [{ key: "[0, 2]", value: "from R1" }] },
            {
              kind: "vars",
              items: [
                { name: "width", value: "1" },
                { name: "height", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Slab [0,1) area: 1 × 2",
          body:
            "Multiply the slab width by the merged height: `1 × 2 = 2`. The first slab contributes 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [0, 1, 2, 3],
              window: { from: 0, to: 1 },
              caption: "measuring slab [0,1)",
            },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "area", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Slab [1,2): three rectangles overlap",
          body:
            "Now `x1 <= 1` and `x2 >= 2` holds for all three rectangles, giving the y-spans `[0,1]`, `[0,2]` and `[0,3]`.\n\nThey all overlap, so adding them naively would count the same pixels several times - first they must be merged.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]", state: "active" },
                { key: "R2", value: "[1, 0, 2, 3]", state: "active" },
                { key: "R3", value: "[1, 0, 3, 1]", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "y-spans (sorted)",
              entries: [
                { key: "[0, 1]", value: "from R3" },
                { key: "[0, 2]", value: "from R1" },
                { key: "[0, 3]", value: "from R2" },
              ],
            },
            { kind: "vars", items: [{ name: "width", value: "1" }] },
          ],
        },
        {
          title: "Merge the spans → height 3",
          body:
            "Sweep the sorted spans: `[0,1]` opens a block of height 1. `[0,2]` starts before the block ends, so the end extends 1 → 2 and height grows to 2. `[0,3]` extends 2 → 3, height 3.\n\nThe merged interval is `[0,3]` - three units covered once each, not 1 + 2 + 3.",
          pseudoLine: 6,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Overlap is extension, not addition",
            text: "When the next span starts inside the current block, only the part beyond the current end is new: height += y2 - end.",
          },
          visual: [
            {
              kind: "hash",
              label: "y-spans (sorted)",
              entries: [
                { key: "[0, 1]", value: "open block · end 1", state: "muted" },
                { key: "[0, 2]", value: "extend end 1 → 2", state: "active" },
                { key: "[0, 3]", value: "extend end 2 → 3", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "merged", value: "[0, 3]", state: "found" },
                { name: "height", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Slab [1,2) area: 1 × 3",
          body: "`1 × 3 = 3`, so the running total becomes `2 + 3 = 5`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [0, 1, 2, 3],
              window: { from: 1, to: 2 },
              caption: "measuring slab [1,2)",
            },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "area", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Slab [2,3): only R3 remains",
          body:
            "R1 and R2 end at x = 2, so only R3 `[1,0,3,1]` spans this slab. Its y-span `[0,1]` merges trivially to height 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]", state: "muted" },
                { key: "R2", value: "[1, 0, 2, 3]", state: "muted" },
                { key: "R3", value: "[1, 0, 3, 1]", state: "active" },
              ],
            },
            { kind: "hash", label: "y-spans", entries: [{ key: "[0, 1]", value: "from R3" }] },
            {
              kind: "vars",
              items: [
                { name: "width", value: "1" },
                { name: "height", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Slab [2,3) area: 1 × 1",
          body: "`1 × 1 = 1`, so the total is `5 + 1 = 6`. Every slab has been measured.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "xs",
              values: [0, 1, 2, 3],
              window: { from: 2, to: 3 },
              caption: "measuring slab [2,3)",
            },
            { kind: "calc", label: "width × height", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "area", value: "6", state: "active" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Summing the slabs gives the union area: 2 + 3 + 1 = 6. Overlaps were never double-counted because each slab's y-spans were merged before multiplying.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "2 + 3 + 1 across three slabs" },
          ],
        },
      ],
    },
    {
      id: "compressed-grid",
      name: "Coordinate compression grid",
      tagline: "Compress every edge, then mark whole cells in a tiny boolean grid.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "xs = sorted(unique x edges)",
        "ys = sorted(unique y edges)",
        "grid = (len(xs)-1) × (len(ys)-1) booleans, all False",
        "for x1, y1, x2, y2 in rectangles:",
        "    for each cell (i, j):",
        "        if x1 <= xs[i] and xs[i+1] <= x2 and y1 <= ys[j] and ys[j+1] <= y2:",
        "            grid[i][j] = True",
        "area = sum of (xs[i+1]-xs[i]) * (ys[j+1]-ys[j]) over True cells",
        "return area % (10**9 + 7)",
      ],
      code: `def rectangle_area(rectangles):
    xs = sorted({x for x1, y1, x2, y2 in rectangles for x in (x1, x2)})
    ys = sorted({y for x1, y1, x2, y2 in rectangles for y in (y1, y2)})
    grid = [[False] * (len(ys) - 1) for _ in range(len(xs) - 1)]
    for x1, y1, x2, y2 in rectangles:
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                if x1 <= xs[i] and xs[i + 1] <= x2 and y1 <= ys[j] and ys[j + 1] <= y2:
                    grid[i][j] = True
    area = 0
    for i in range(len(xs) - 1):
        for j in range(len(ys) - 1):
            if grid[i][j]:
                area += (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j])
    return area % (10**9 + 7)`,
      steps: [
        {
          title: "Compress the x edges",
          body:
            "Keep only the edges instead of continuous coordinates: `xs = [0, 1, 2, 3]`. Every rectangle boundary lies on one of them.\n\nBetween consecutive edges coverage is constant, so one cell can represent a whole vertical strip.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]" },
                { key: "R2", value: "[1, 0, 2, 3]" },
                { key: "R3", value: "[1, 0, 3, 1]" },
              ],
            },
            {
              kind: "array",
              label: "xs",
              values: [0, 1, 2, 3],
              caption: "4 edges → 3 x-strips",
            },
          ],
        },
        {
          title: "Compress y → a 3 × 3 grid",
          body:
            "Do the same for y: `ys = [0, 1, 2, 3]`. The grid has `(4-1) × (4-1) = 3 × 3` cells, all empty at the start.\n\nCell `(i, j)` covers `[xs[i], xs[i+1]) × [ys[j], ys[j+1])`, so its area is `dx × dy` - here every cell is 1 × 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "ys", values: [0, 1, 2, 3], caption: "4 edges → 3 y-strips" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "row j = y-strip j, column i = x-strip i (y grows upward)",
            },
            { kind: "vars", items: [{ name: "cells", value: "3 × 3 = 9" }] },
          ],
        },
        {
          title: "Mark R1: x-strips 0-1, y-strips 0-1",
          body:
            "R1 is `[0,0,2,2]`: its x edges 0 and 2 map to x-strips `i = 0, 1`, and the same for y. Four cells get marked.\n\nCheck cell (0,0): `0 <= 0`, `1 <= 2`, `0 <= 0`, `1 <= 2` - all true.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]", state: "active" },
                { key: "R2", value: "[1, 0, 2, 3]", state: "muted" },
                { key: "R3", value: "[1, 0, 3, 1]", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "marked", value: "4 / 9" }] },
          ],
        },
        {
          title: "Mark R2: y-strips 0-2",
          body:
            "R2 is `[1,0,2,3]`: x-strips `i = 1` only, y-strips `j = 0, 1, 2`.\n\nTwo of those cells are already marked from R1 - only `(1, 2)` is new, so the marked count goes 4 → 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]", state: "muted" },
                { key: "R2", value: "[1, 0, 2, 3]", state: "active" },
                { key: "R3", value: "[1, 0, 3, 1]", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,1": "active",
              },
            },
            { kind: "vars", items: [{ name: "marked", value: "5 / 9" }] },
          ],
        },
        {
          title: "Mark R3: x-strips 1-2, y-strip 0",
          body:
            "R3 is `[1,0,3,1]`: x-strips `i = 1, 2` and y-strip `j = 0`. Cell `(1, 0)` was already marked, `(2, 0)` is new.\n\nNow 6 of the 9 cells are covered.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "rectangles",
              entries: [
                { key: "R1", value: "[0, 0, 2, 2]", state: "muted" },
                { key: "R2", value: "[1, 0, 2, 3]", state: "muted" },
                { key: "R3", value: "[1, 0, 3, 1]", state: "active" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,1": "found",
                "0,2": "active",
              },
            },
            { kind: "vars", items: [{ name: "marked", value: "6 / 9" }] },
          ],
        },
        {
          title: "Sum the marked cells",
          body:
            "Every marked cell contributes its own area. Here each is `1 × 1 = 1` and 6 are marked, so the total is `6 × 1 = 6`.\n\nWith uneven coordinates each cell would contribute `dx_i × dy_j` instead - same loop, different weights.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid (covered)",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,1": "found",
                "0,2": "found",
              },
            },
            { kind: "calc", label: "sum", left: "6", op: "×", right: "1", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "6 marked cells × 1 each" },
          ],
        },
      ],
    },
    {
      id: "sweep-segment-tree",
      name: "Sweep line + segment tree",
      tagline: "Sweep y upward, keep the covered x-length in a segment tree, add length × dy per strip.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = [(y1, +1, x1, x2), (y2, -1, x1, x2) for each rect]",
        "xs = sorted(unique x edges)",
        "sort events by y",
        "tree over xs keeps the covered length",
        "area, prev_y = 0, events[0].y",
        "for y, delta, x1, x2 in events:",
        "    area += tree.covered * (y - prev_y)",
        "    tree.update(x1, x2, delta)",
        "    prev_y = y",
        "return area % (10**9 + 7)",
      ],
      code: `def rectangle_area(rectangles):
    events, xs = [], set()
    for x1, y1, x2, y2 in rectangles:
        events += [(y1, 1, x1, x2), (y2, -1, x1, x2)]
        xs |= {x1, x2}
    xs = sorted(xs)
    at = {x: i for i, x in enumerate(xs)}
    count, length = [0] * 4 * len(xs), [0] * 4 * len(xs)
    def update(node, lo, hi, i, j, delta):
        if i >= hi or j <= lo:
            return
        if i <= lo and hi <= j:
            count[node] += delta
        else:
            mid = (lo + hi) // 2
            update(node * 2, lo, mid, i, j, delta)
            update(node * 2 + 1, mid, hi, i, j, delta)
        length[node] = (xs[hi] - xs[lo] if count[node] else
                        length[node * 2] + length[node * 2 + 1])
    events.sort()
    area, prev = 0, events[0][0]
    for y, delta, x1, x2 in events:
        area += length[1] * (y - prev)
        update(1, 0, len(xs) - 1, at[x1], at[x2], delta)
        prev = y
    return area % (10**9 + 7)`,
      steps: [
        {
          title: "Turn rectangles into events",
          body:
            "Sweep a horizontal line upward. A rectangle is born at `y1` and dies at `y2`, so emit `(y1, +1, x1, x2)` and `(y2, -1, x1, x2)`.\n\nSorted events: y = 0 opens `[0,2] [1,2] [1,3]`, y = 1 closes `[1,3]`, y = 2 closes `[0,2]`, y = 3 closes `[1,2]`. The x edges `0, 1, 2, 3` split into three elementary segments.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "y = 0", value: "+[0,2] +[1,2] +[1,3]", state: "new" },
                { key: "y = 1", value: "−[1,3]" },
                { key: "y = 2", value: "−[0,2]" },
                { key: "y = 3", value: "−[1,2]" },
              ],
            },
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              caption: "elementary segments between the x edges",
            },
          ],
        },
        {
          title: "y = 0: open all three ranges",
          body:
            "The three opens cover `[0,2]`, `[1,2]` and `[1,3]`. Segment `[1,2)` is hit three times, but coverage is boolean - it still counts once.\n\nUnion: `[0,1) ∪ [1,2) ∪ [2,3) = [0,3)`, covered length **3**. Since `dy = 0` here, no area is added.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "counts: 1 · 3 · 1 - any count > 0 covers it",
            },
            {
              kind: "hash",
              label: "active ranges",
              entries: [
                { key: "[0, 2]", value: "1 rect" },
                { key: "[1, 2]", value: "1 rect" },
                { key: "[1, 3]", value: "1 rect" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "covered", value: "3", state: "found" },
                { name: "area", value: "0" },
              ],
            },
          ],
        },
        {
          title: "y = 1: add 3 × 1",
          body:
            "Before removing anything: the sweep line moved from y = 0 to y = 1 with covered length 3. That strip is `3 × 1 = 3` of area.\n\nOnly then is the event at y = 1 processed.",
          pseudoLine: 7,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "covered length still 3",
            },
            { kind: "calc", label: "covered × dy", left: "3", op: "×", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "area", value: "3", state: "active" },
                { name: "prev_y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Close [1,3]: covered 3 → 2",
          body:
            "The rectangle ending at y = 1 removes its x-range. Segment `[2,3)` loses its only cover; `[0,1)` and `[1,2)` are still held by `[0,2]` (and `[1,2]`).\n\nNew covered length: `[0,2)` = **2**.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "found", 1: "found", 2: "out" },
              caption: "counts: 1 · 2 · 0",
            },
            {
              kind: "hash",
              label: "active ranges",
              entries: [
                { key: "[0, 2]", value: "1 rect" },
                { key: "[1, 2]", value: "1 rect" },
              ],
            },
            { kind: "vars", items: [{ name: "covered", value: "2", state: "found" }] },
          ],
        },
        {
          title: "y = 2: add 2 × 1",
          body: "Between y = 1 and y = 2 the covered length was 2, so add `2 × 1 = 2`. Running area: `3 + 2 = 5`.",
          pseudoLine: 7,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "found", 1: "found", 2: "out" },
              caption: "covered length 2",
            },
            { kind: "calc", label: "covered × dy", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "area", value: "5", state: "active" },
                { name: "prev_y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Close [0,2]: covered 2 → 1",
          body:
            "Remove `[0,2]`. Only `[1,2)` remains, held by R2's `[1,2]`.\n\nCovered length: **1**.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "out", 1: "found", 2: "out" },
              caption: "counts: 0 · 1 · 0",
            },
            { kind: "hash", label: "active ranges", entries: [{ key: "[1, 2]", value: "1 rect" }] },
            { kind: "vars", items: [{ name: "covered", value: "1", state: "found" }] },
          ],
        },
        {
          title: "y = 3: add 1 × 1",
          body: "The last strip: covered length 1 over `dy = 1`, so `1 × 1 = 1`. Total area: `5 + 1 = 6`.",
          pseudoLine: 7,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "out", 1: "found", 2: "out" },
              caption: "covered length 1",
            },
            { kind: "calc", label: "covered × dy", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "area", value: "6", state: "active" },
                { name: "prev_y", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Close [1,2]: covered → 0",
          body: "The final event empties the sweep line - covered length 0, no area left behind.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "x-segments",
              values: ["[0,1)", "[1,2)", "[2,3)"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "counts: 0 · 0 · 0",
            },
            { kind: "hash", label: "active ranges", entries: [], emptyHint: "nothing active" },
            { kind: "vars", items: [{ name: "covered", value: "0" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Each strip contributed `covered × dy`: 3 + 2 + 1 = 6. The segment tree answers 'how much x is covered?' in O(log n) after each update, so the whole sweep is O(n log n).",
          pseudoLine: 10,
          codeLine: 26,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
