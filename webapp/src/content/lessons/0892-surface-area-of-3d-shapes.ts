import type { Lesson } from "../../lib/types";

export const surfaceAreaOf3DShapes: Lesson = {
  question: 892,
  statement:
    "You are given an `n × n` grid where `grid[i][j]` unit cubes are stacked on the cell `(i, j)`. Return the total surface area of the 3D shape they form - every square face that is not glued to another cube counts.",
  example: {
    input: "grid = [[1,2],[3,4]]",
    output: "34",
    explanation:
      "Four towers of height 1, 2, 3 and 4. The outer faces add up to 34; faces where two cubes touch are hidden.",
  },
  tags: ["Array", "Math", "Geometry", "Matrix"],
  approaches: [
    {
      id: "cube-set",
      name: "Every cube, every face",
      tagline: "Materialize each unit cube, then count the 6 neighbours it is missing.",
      time: "O(C), C = total cubes",
      space: "O(C)",
      pseudocode: [
        "cubes = {(i, j, k) for k < grid[i][j]}",
        "area = 0",
        "for each cube (i, j, k) in cubes:",
        "    for each of the 6 directions (di, dj, dk):",
        "        if (i+di, j+dj, k+dk) not in cubes:",
        "            area += 1",
        "return area",
      ],
      code: `def surface_area(grid):
    n = len(grid)
    cubes = set()
    for i in range(n):
        for j in range(n):
            for k in range(grid[i][j]):
                cubes.add((i, j, k))
    dirs = ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))
    area = 0
    for (i, j, k) in cubes:
        for di, dj, dk in dirs:
            if (i + di, j + dj, k + dk) not in cubes:
                area += 1
    return area`,
      steps: [
        {
          title: "Towers are stacks of cubes",
          body:
            "Each cell is a tower: `grid[i][j]` unit cubes standing on the same square, at levels `k = 0 … v-1`. For `[[1,2],[3,4]]` the shape is 1 + 2 + 3 + 4 = **10 cubes**.\n\nMaterializing every cube as a coordinate makes the face checks simple membership tests.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              caption: "grid[i][j] = cubes stacked at (i, j)",
            },
            { kind: "vars", items: [{ name: "cubes", value: "1 + 2 + 3 + 4 = 10" }] },
          ],
        },
        {
          title: "Store all 10 coordinates",
          body:
            "The triple loop inserts `(i, j, k)` for every level of every tower - the 4-high corner alone contributes `(1,1,0)` through `(1,1,3)`.\n\nOnce the set is built, asking 'is there a cube here?' costs O(1).",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "1,1": "active" },
              caption: "the tallest tower, level by level",
            },
            {
              kind: "hash",
              label: "cubes",
              entries: [
                { key: "(0,0,0)", value: "k=0" },
                { key: "(0,1,0)", value: "k=0" },
                { key: "(0,1,1)", value: "k=1" },
                { key: "(1,0,0)", value: "k=0" },
                { key: "(1,0,1)", value: "k=1" },
                { key: "(1,0,2)", value: "k=2" },
                { key: "(1,1,0)", value: "k=0" },
                { key: "(1,1,1)", value: "k=1" },
                { key: "(1,1,2)", value: "k=2" },
                { key: "(1,1,3)", value: "k=3" },
              ],
            },
          ],
        },
        {
          title: "Cube (0,0,0): probe 6 neighbours",
          body:
            "Take the corner cube. A face is exposed when the cube one step in that direction is missing.\n\nRight `(0,1,0)` and below `(1,0,0)` are occupied; the other four directions are empty or outside the grid.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active" },
            },
            {
              kind: "hash",
              label: "neighbours of (0,0,0)",
              entries: [
                { key: "+i (1,0,0)", value: "cube", state: "found" },
                { key: "−i (−1,0,0)", value: "outside", state: "muted" },
                { key: "+j (0,1,0)", value: "cube", state: "found" },
                { key: "−j (0,−1,0)", value: "outside", state: "muted" },
                { key: "+k (0,0,1)", value: "empty" },
                { key: "−k (0,0,−1)", value: "outside", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "6 faces − 2 glued = 4",
          body:
            "Two neighbours are occupied, so exactly 2 of the 6 faces are glued and 4 stay exposed.\n\nThe loop adds 4 for this cube.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "cube (0,0,0)",
              left: "6",
              op: "−",
              right: "2",
              result: "4",
            },
          ],
        },
        {
          title: "A buried cube: (1,1,1)",
          body:
            "Deeper inside, `(1,1,1)` touches four neighbours - above `(1,1,2)`, below `(1,1,0)`, left `(1,0,1)` and up `(0,1,1)`. Only `6 − 4 = 2` faces survive.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "1,1": "active" },
            },
            { kind: "calc", label: "cube (1,1,1)", left: "6", op: "−", right: "4", result: "2" },
          ],
        },
        {
          title: "The top cube: (1,1,3)",
          body:
            "The highest cube has just one neighbour below it, so `6 − 1 = 5` faces are exposed - including the entire top of the shape.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "1,1": "active" },
            },
            { kind: "calc", label: "cube (1,1,3)", left: "6", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "Sum the ten cubes",
          body:
            "Adding every cube's exposed faces: `4 + 3 + 4 + 3 + 3 + 4 + 3 + 2 + 3 + 5 = 34`.\n\nCorrect, but it stores one entry per cube. The next approaches compute the same number straight from the grid.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
            },
            { kind: "answer", label: "return", value: "34", sub: "10 cubes · every face checked once" },
          ],
        },
      ],
    },
    {
      id: "tower-formula",
      name: "Towers, then subtract glued pairs",
      tagline: "Count each tower as if alone (4v + 2), then remove the two faces at every contact.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "area = 0",
        "for each tower with height v > 0:",
        "    area += 4 * v + 2        # sides + top + bottom",
        "for each right/down neighbour pair (a, b):",
        "    shared = min(a, b)       # touching squares",
        "    area -= 2 * shared      # one glued face per square, both sides",
        "return area",
      ],
      code: `def surface_area(grid):
    n = len(grid)
    area = 0
    for i in range(n):
        for j in range(n):
            v = grid[i][j]
            if v > 0:
                area += 4 * v + 2
    for i in range(n):
        for j in range(n):
            for di, dj in ((1, 0), (0, 1)):
                ni, nj = i + di, j + dj
                if ni < n and nj < n:
                    area -= 2 * min(grid[i][j], grid[ni][nj])
    return area`,
      steps: [
        {
          title: "One tower alone: 4v + 2",
          body:
            "A tower `v` cubes high has `v` side squares in each of four directions - `4v` - plus one top and one bottom: `4v + 2`.\n\nFor the corner `v = 1`: `4 + 2 = 6`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "tower (0,0)", left: "4×1", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "All four towers: 48",
          body:
            "Repeat for every tower: `4·1+2 = 6`, `4·2+2 = 10`, `4·3+2 = 14`, `4·4+2 = 18`.\n\n`6 + 10 + 14 + 18 = 48` - but glued faces are counted twice, once on each tower.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "(0,0)", value: "6" },
                { name: "(0,1)", value: "10" },
                { name: "(1,0)", value: "14" },
                { name: "(1,1)", value: "18" },
                { name: "total", value: "48", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row neighbours share min(heights)",
          body:
            "Two adjacent towers of height `a` and `b` touch over `min(a, b)` squares - the shorter one limits the contact - and each contact hides **two** faces.\n\nRow 0: `min(1,2) = 1` → 2 faces. Row 1: `min(3,4) = 3` → 6 faces.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "row 0", left: "min(1,2)", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "row 1", left: "min(3,4)", op: "×", right: "2", result: "6" },
          ],
        },
        {
          title: "Column neighbours too",
          body:
            "Same rule going down: `min(1,3) = 1` → 2 faces, and `min(2,4) = 2` → 4 faces.\n\nLooking only right and down visits every unordered neighbour pair exactly once - no contact is subtracted twice.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "compare", "1,0": "compare", "0,1": "active", "1,1": "active" },
            },
            { kind: "calc", label: "column 0", left: "min(1,3)", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "column 1", left: "min(2,4)", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "48 − 14 = 34",
          body:
            "Hidden faces: `2 + 6 + 2 + 4 = 14`. Subtract them from the tower sum: `48 − 14 = 34`.\n\nTwo passes over the grid and a handful of variables - no extra memory.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "hidden", value: "14", state: "found" }] },
            {
              kind: "calc",
              label: "final",
              left: "48",
              op: "−",
              right: "14",
              result: "34",
              verdict: "match",
              verdictText: "surface area",
            },
            { kind: "answer", label: "return", value: "34", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "directional-sweep",
      name: "Sweep four directions",
      tagline: "For each cell add what sticks out of each side, plus top and bottom - no subtractions at all.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "area = 0",
        "for each cell (i, j) with height v:",
        "    if v > 0: area += 2          # top and bottom",
        "    for each neighbour height h (0 outside the grid):",
        "        area += max(0, v - h)   # side faces sticking out",
        "return area",
      ],
      code: `def surface_area(grid):
    n = len(grid)
    area = 0
    for i in range(n):
        for j in range(n):
            v = grid[i][j]
            if v > 0:
                area += 2
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                ni, nj = i + di, j + dj
                h = grid[ni][nj] if 0 <= ni < n and 0 <= nj < n else 0
                area += max(0, v - h)
    return area`,
      steps: [
        {
          title: "A side face belongs to the taller tower",
          body:
            "When towers `v` and `h` touch, they overlap for `min(v, h)` levels. The taller one keeps `v − min(v, h) = max(0, v − h)` exposed side squares.\n\nSo each cell adds `max(0, v − h)` per neighbour (height 0 outside the grid), plus 2 for top and bottom when `v > 0`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "heights", rows: [[1, 2], [3, 4]] },
            { kind: "vars", items: [{ name: "outside", value: "h = 0" }] },
          ],
        },
        {
          title: "(0,0): v = 1 → 4",
          body:
            "Neighbour heights: up 0, down 3, left 0, right 2. Each side contributes `max(0, v − h)`:\n\n`up 1−0 = 1`, `down 1−3 → 0`, `left 1−0 = 1`, `right 1−2 → 0` - two sides. Plus top and bottom: `2 + 2 = 4`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up (h=0)", value: "1" },
                { name: "down (h=3)", value: "0" },
                { name: "left (h=0)", value: "1" },
                { name: "right (h=2)", value: "0" },
              ],
            },
            { kind: "calc", label: "sides + caps", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "(0,1): v = 2 → 7",
          body:
            "Neighbours: up 0, down 4, left 1, right 0. Sides: `2−0 = 2`, `2−4 → 0`, `2−1 = 1`, `2−0 = 2` → 5.\n\n`5 + 2 = 7`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,1": "active", "0,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up (h=0)", value: "2" },
                { name: "down (h=4)", value: "0" },
                { name: "left (h=1)", value: "1" },
                { name: "right (h=0)", value: "2" },
              ],
            },
            { kind: "calc", label: "sides + caps", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "(1,0): v = 3 → 10",
          body:
            "Neighbours: up 1, down 0, left 0, right 4. Sides: `3−1 = 2`, `3−0 = 3`, `3−0 = 3`, `3−4 → 0` → 8.\n\n`8 + 2 = 10`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "1,0": "active", "0,0": "compare", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up (h=1)", value: "2" },
                { name: "down (h=0)", value: "3" },
                { name: "left (h=0)", value: "3" },
                { name: "right (h=4)", value: "0" },
              ],
            },
            { kind: "calc", label: "sides + caps", left: "8", op: "+", right: "2", result: "10" },
          ],
        },
        {
          title: "(1,1): v = 4 → 13",
          body:
            "Neighbours: up 2, down 0, left 3, right 0. Sides: `4−2 = 2`, `4−0 = 4`, `4−3 = 1`, `4−0 = 4` → 11.\n\n`11 + 2 = 13`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up (h=2)", value: "2" },
                { name: "down (h=0)", value: "4" },
                { name: "left (h=3)", value: "1" },
                { name: "right (h=0)", value: "4" },
              ],
            },
            { kind: "calc", label: "sides + caps", left: "11", op: "+", right: "2", result: "13" },
          ],
        },
        {
          title: "Sum: 4 + 7 + 10 + 13 = 34",
          body:
            "Every face is counted exactly once, by the cell that owns it: `4 + 7 + 10 + 13 = 34`.\n\nOne pass over the grid, constant extra space - the optimal approach.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [[1, 2], [3, 4]],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "34", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
