import type { Lesson } from "../../lib/types";

export const rotatingTheBox: Lesson = {
  question: 1861,
  statement:
    "`box` is an m × n grid of `#` (stone), `*` (obstacle) and `.` (empty). Rotate it 90° clockwise and let gravity pull every stone down until it rests on the bottom, an obstacle, or another stone. Return the resulting n × m grid.",
  example: {
    input: 'box = [["#",".","#"]]',
    output: '[["."],["#"],["#"]]',
    explanation:
      "The single row becomes a column [#, ., #]. Gravity makes the top stone fall onto the middle cell, where the bottom stone stops it.",
  },
  tags: ["Array", "Matrix", "Two Pointers"],
  approaches: [
    {
      id: "rotate-then-fall",
      name: "Rotate first, then let stones fall",
      tagline: "Do exactly what the problem says: rotate the grid, then bubble every stone down.",
      time: "O(n²·m)",
      space: "O(mn)",
      pseudocode: [
        'res = n × m grid of "."',
        "for each (i, j): res[j][m-1-i] = box[i][j]    # rotate clockwise",
        "for each column c:",
        "    repeat until a pass moves nothing:",
        "        for r from n-1 down to 1:",
        '            if res[r][c] == "." and res[r-1][c] == "#":',
        "                swap the two cells",
        "return res",
      ],
      code: `def rotate_the_box(box):
    m, n = len(box), len(box[0])
    res = [["."] * m for _ in range(n)]
    for i in range(m):
        for j in range(n):
            res[j][m - 1 - i] = box[i][j]
    for c in range(m):
        moved = True
        while moved:
            moved = False
            for r in range(n - 1, 0, -1):
                if res[r][c] == "." and res[r - 1][c] == "#":
                    res[r][c], res[r - 1][c] = "#", "."
                    moved = True
    return res`,
      steps: [
        {
          title: "The rotated shape is 3 × 1",
          body:
            "A 1 × 3 box becomes a 3 × 1 box: the only row becomes the only column.\n\nStart with an empty grid of dots and fill it cell by cell.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [["#", ".", "#"]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "matrix",
              label: "res (3 × 1)",
              rows: [["."], ["."], ["."]],
              caption: "same data, rotated frame",
            },
          ],
        },
        {
          title: "Copy every cell to its rotated home",
          body:
            "Clockwise rotation sends `box[i][j]` to `res[j][m-1-i]`. With one row, `m-1-i = 0`, so the row is simply copied into the column: [#, ., #].",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [["#", ".", "#"]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
            },
            {
              kind: "matrix",
              label: "res",
              rows: [["#"], ["."], ["#"]],
              states: { "0,0": "found", "1,0": "active", "2,0": "found" },
              caption: "now gravity acts downward on this column",
            },
          ],
        },
        {
          title: "Settle pass starts at the bottom",
          body:
            "Scan `r` from 2 down to 1. The cell at `r = 2` holds a stone and sits on the floor - it cannot move, so the pass continues upward.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [["#"], ["."], ["#"]],
              states: { "2,0": "active", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "2" },
                { name: "moved", value: "False" },
              ],
            },
          ],
        },
        {
          title: "r = 1: '.' with '#' above → swap",
          body:
            "`res[1][0]` is empty and `res[0][0]` is a stone, so the stone drops one cell: [#, ., #] → [., #, #]. Mark the pass as moved so the loop runs again.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [["."], ["#"], ["#"]],
              states: { "0,0": "out", "1,0": "found", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1" },
                { name: "moved", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "A second pass moves nothing",
          body:
            "`moved` was True, so the while loop scans again. This time no empty cell has a stone directly above it: `moved` stays False and the settling ends.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [["."], ["#"], ["#"]],
              states: { "0,0": "out", "1,0": "found", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pass", value: "2" },
                { name: "moved", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the settled grid",
          body:
            "The stable grid is [[\".\"], [\"#\"], [\"#\"]]. Each stone moves at most one cell per pass, so the worst case is about n passes - correct, but slower than needed.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [["."], ["#"], ["#"]],
              states: { "1,0": "found", "2,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["."],["#"],["#"]]',
              sub: "rotated and settled",
            },
          ],
        },
      ],
    },
    {
      id: "row-gravity-then-rotate",
      name: "Let stones fall in each row, then rotate",
      tagline: "Gravity to the right is one write pointer per row; the rotation is a plain index map.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "for i in range(m):",
        "    empty = n - 1",
        "    for j from n-1 down to 0:",
        '        if box[i][j] == "*": empty = j - 1',
        '        elif box[i][j] == "#":',
        "            swap box[i][j], box[i][empty]",
        "            empty -= 1",
        "rotate the settled box into res",
        "return res",
      ],
      code: `def rotate_the_box(box):
    m, n = len(box), len(box[0])
    for i in range(m):
        empty = n - 1
        for j in range(n - 1, -1, -1):
            if box[i][j] == "*":
                empty = j - 1
            elif box[i][j] == "#":
                box[i][j], box[i][empty] = box[i][empty], box[i][j]
                empty -= 1
    res = [["."] * m for _ in range(n)]
    for i in range(m):
        for j in range(n):
            res[j][m - 1 - i] = box[i][j]
    return res`,
      steps: [
        {
          title: "Row 0: start at the right edge",
          body:
            "In the rotated box gravity points down, which is exactly to the right in the original rows. So settle each row to the right first.\n\n`empty` is the rightmost free cell. At `j = 3` we see a dot: nothing to do, keep scanning left.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                ["#", ".", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "3" },
                { name: "empty", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Obstacle at j = 2 resets empty",
          body:
            "A `*` never moves, and nothing can fall through it. The next stone in this row must stop just before it: `empty = j - 1 = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                ["#", ".", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,2": "active", "0,3": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "empty", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "j = 1 is empty → skip",
          body:
            "The cell at `j = 1` is already a dot, so there is no stone to move. The write pointer stays at 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                ["#", ".", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,1": "active", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "empty", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Stone at j = 0 slides to 1",
          body:
            "`box[0][0]` is a stone and `empty = 1`, so swap them: the row becomes [., #, *, .] and `empty` moves to 0.\n\nThat is the whole gravity rule: stones pack against the obstacle, dots stay on the left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                [".", "#", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,0": "out", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "empty", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 1: obstacle pins empty at 1",
          body:
            "The second row starts the same way. `j = 3` is a dot (skipped), and at `j = 2` the obstacle sets `empty = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                [".", "#", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "1,2": "active", "1,3": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "2" },
                { name: "empty", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "j = 1: stone is already in place",
          body:
            "`box[1][1]` is a stone and `empty` is also 1, so the swap changes nothing - but `empty` still moves left to 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                [".", "#", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "empty", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "j = 0: same, empty moves to −1",
          body:
            "The last stone swaps with itself too. `empty = -1` only means the row is finished - no cell is ever read at that index.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                [".", "#", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "empty", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Rotate the settled box",
          body:
            "Every stone is now resting to the right, so rotate once: `res[j][m-1-i] = box[i][j]`. Down in `res` corresponds to right in `box`, which is why settling first is safe.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "box (settled)",
              rows: [
                [".", "#", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "matrix",
              label: "res",
              rows: [
                ["#", "."],
                ["#", "#"],
                ["*", "*"],
                [".", "."],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found", "2,0": "visited", "2,1": "visited" },
            },
          ],
        },
        {
          title: "Return the rotated grid",
          body:
            "One pass over the box for gravity and one for the rotation - linear in the number of cells.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '[["#","."],["#","#"],["*","*"],[".","."]]',
              sub: "O(mn) time",
            },
          ],
        },
      ],
    },
    {
      id: "direct-write",
      name: "Write every stone straight into its final cell",
      tagline: "One scan per row: k tracks the landing row, so no settling or second pass is needed.",
      time: "O(mn)",
      space: "O(mn) output · O(1) extra",
      pseudocode: [
        'res = n × m grid of "."',
        "for i in range(m):",
        "    k = n - 1                    # row where the next stone lands",
        "    for j from n-1 down to 0:",
        '        if box[i][j] == ".": continue',
        '        if box[i][j] == "*": k = j',
        "        res[k][m-1-i] = box[i][j]",
        "        k -= 1",
        "return res",
      ],
      code: `def rotate_the_box(box):
    m, n = len(box), len(box[0])
    res = [["."] * m for _ in range(n)]
    for i in range(m):
        k = n - 1
        for j in range(n - 1, -1, -1):
            if box[i][j] == ".":
                continue
            if box[i][j] == "*":
                k = j
            res[k][m - 1 - i] = box[i][j]
            k -= 1
    return res`,
      steps: [
        {
          title: "Row 0: start with k = 3",
          body:
            "Instead of moving stones, decide where each one lands and write it there. `k` is the lowest free row for this original row.\n\nAt `j = 3` the cell is a dot: skip it, `k` stays 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                ["#", ".", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,3": "active" },
            },
            {
              kind: "matrix",
              label: "res",
              rows: [
                [".", "."],
                [".", "."],
                [".", "."],
                [".", "."],
              ],
              caption: "every slot starts empty",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "3" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Obstacle at j = 2 pins k = 2",
          body:
            "A `*` is the floor for everything above it, so the next landing row becomes `k = j = 2`. The obstacle itself will occupy that slot.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                ["#", ".", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "k", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "The obstacle lands at res[2][1]",
          body:
            "Write `*` into row `k = 2` of the last column (`m-1-i = 1`), then decrement: `k = 1`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [
                [".", "."],
                [".", "."],
                [".", "*"],
                [".", "."],
              ],
              states: { "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "k", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Stone at j = 1 lands at k = 1",
          body:
            "The stone drops onto the obstacle: `res[1][1] = \"#\"`, then `k = 0`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [
                [".", "."],
                [".", "#"],
                [".", "*"],
                [".", "."],
              ],
              states: { "1,1": "found", "2,1": "visited" },
            },
            { kind: "vars", items: [{ name: "k", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Stone at j = 0 lands at k = 0",
          body:
            "The last stone of row 0 fills the top slot: `res[0][1] = \"#\"`, `k = -1`. Row 0 is done.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [
                [".", "#"],
                [".", "#"],
                [".", "*"],
                [".", "."],
              ],
              states: { "0,1": "found", "1,1": "visited", "2,1": "visited" },
            },
            { kind: "vars", items: [{ name: "k", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Row 1: obstacle pins k = 2 again",
          body:
            "`j = 3` is a dot (skip). At `j = 2` the obstacle sets `k = 2` for the second column (`m-1-i = 0`).",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "box",
              rows: [
                ["#", ".", "*", "."],
                ["#", "#", "*", "."],
              ],
              states: { "1,2": "active", "1,3": "muted" },
            },
            {
              kind: "matrix",
              label: "res",
              rows: [
                [".", "#"],
                [".", "#"],
                [".", "*"],
                [".", "."],
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Column 0 fills from the bottom up",
          body:
            "Write `*` at `res[2][0]`, then the stone at `j = 1` at `res[1][0]`, then the stone at `j = 0` at `res[0][0]`. `k` walks 2 → 1 → 0 → -1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [
                ["#", "#"],
                ["#", "#"],
                ["*", "*"],
                [".", "."],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
            },
            { kind: "vars", items: [{ name: "k", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Return the finished grid",
          body:
            "Each cell of `box` is read once and each stone is written once: O(mn) time, and the only memory beyond the answer is `k`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "res",
              rows: [
                ["#", "#"],
                ["#", "#"],
                ["*", "*"],
                [".", "."],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["#","."],["#","#"],["*","*"],[".","."]]',
              sub: "O(mn) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
