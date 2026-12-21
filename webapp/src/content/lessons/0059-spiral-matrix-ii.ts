import type { Lesson } from "../../lib/types";

export const spiralMatrixII: Lesson = {
  question: 59,
  statement:
    "Given a positive integer `n`, generate an `n × n` matrix filled with the numbers from `1` to `n²` in spiral order. Start at the top-left cell, move right, and turn clockwise whenever the next cell would leave the grid or is already filled.",
  example: {
    input: "n = 3",
    output: "[[1,2,3],[8,9,4],[7,6,5]]",
    explanation: "Walking right, down, left and up around the border writes 1-8; 9 lands in the center.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "walk-and-turn",
      name: "Walk and turn",
      tagline: "Simulate the walker literally: write the number, look ahead, and turn clockwise when blocked.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "matrix = n x n grid of zeros",
        "dirs = [right, down, left, up]",
        "r = c = d = 0",
        "for num from 1 to n*n:",
        "    matrix[r][c] = num",
        "    nr, nc = r + dr, c + dc",
        "    if (nr, nc) is outside the grid or already filled:",
        "        d = (d + 1) % 4              # turn clockwise",
        "        nr, nc = r + dr, c + dc      # step in the new direction",
        "    r, c = nr, nc",
        "return matrix",
      ],
      code: `def generate_matrix(n):
    matrix = [[0] * n for _ in range(n)]
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]  # right, down, left, up
    r = c = d = 0
    for num in range(1, n * n + 1):
        matrix[r][c] = num
        nr, nc = r + dirs[d][0], c + dirs[d][1]
        if not (0 <= nr < n and 0 <= nc < n) or matrix[nr][nc]:
            d = (d + 1) % 4
            nr, nc = r + dirs[d][0], c + dirs[d][1]
        r, c = nr, nc
    return matrix`,
      steps: [
        {
          title: "Start at (0,0) facing right",
          body:
            "The grid starts as n × n zeros and the walker starts in the top-left corner. `dirs` lists the four directions in clockwise order - right, down, left, up - and `d` picks one.\n\nNothing is written yet; only the starting position is set.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
              caption: "the walker starts here",
            },
            {
              kind: "hash",
              label: "dirs",
              entries: [
                { key: "0", value: "right (0, 1)", state: "active" },
                { key: "1", value: "down (1, 0)" },
                { key: "2", value: "left (0, -1)" },
                { key: "3", value: "up (-1, 0)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "r", value: "0" },
                { name: "c", value: "0" },
                { name: "d", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Write 1 at (0,0)",
          body:
            "Every loop turn writes the current number into the current cell first: `matrix[r][c] = num`. With `num = 1` the corner becomes 1.\n\nThe next cell is computed only after this write.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "1" }] },
          ],
        },
        {
          title: "Check the next cell (0,1)",
          body:
            "`nr, nc = r + dr, c + dc` gives `(0 + 0, 0 + 1) = (0, 1)`. It is inside the grid and still holds 0.\n\nSo the `if` is false: keep the direction and move there.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(0 + 0, 0 + 1) = (0, 1)" },
                { name: "inside grid", value: "yes" },
                { name: "matrix[0][1]", value: "0 → free" },
              ],
            },
          ],
        },
        {
          title: "Fill right: 2, 3 → turn down",
          body:
            "2 goes at (0,1) and 3 at (0,2). The next candidate is `(0, 3)`: `nc = 3` fails `nc < n`, so the first half of the condition fires.\n\nTurn clockwise: `d = (0 + 1) % 4 = 1`, and the new step is `(1, 2)` - down the right edge.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(0, 3)" },
                { name: "0 <= nc < n", value: "0 <= 3 < 3 → false" },
                { name: "d", value: "0 → 1 (down)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Fill down: 4, 5 → turn left",
          body:
            "4 at (1,2), 5 at (2,2). Candidate `(3, 2)`: `nr = 3` fails `nr < n`, so turn again - `d = 2`, left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [0, 0, 5],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(3, 2)" },
                { name: "0 <= nr < n", value: "0 <= 3 < 3 → false" },
                { name: "d", value: "1 → 2 (left)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Fill left: 6, 7 → turn up",
          body:
            "6 at (2,1), 7 at (2,0). Candidate `(2, -1)`: `nc = -1` fails `0 <= nc`, so turn - `d = 3`, up.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [7, 6, 5],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found", "2,1": "found", "2,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(2, -1)" },
                { name: "0 <= nc", value: "0 <= -1 → false" },
                { name: "d", value: "2 → 3 (up)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Up: 8 → turn at a filled cell",
          body:
            "8 at (1,0). Candidate `(0, 0)` is inside the grid - but `matrix[0][0]` already holds 1, so the second half of the `or` fires.\n\nTurn: `d = 4 % 4 = 0`, right. This is why the check needs both halves: the edge AND old numbers can block the path.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 0, 4],
                [7, 6, 5],
              ],
              states: { "0,0": "visited", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(0, 0)" },
                { name: "inside grid", value: "yes" },
                { name: "matrix[0][0]", value: "1 → filled" },
                { name: "d", value: "3 → 0 (right)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Center: 9 → done",
          body:
            "9 at (1,1). The candidate `(1, 2)` is filled, so a turn would happen - but `num` has reached `n² = 9` and the `for` loop ends first.\n\nEvery cell was written exactly once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
              states: { "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "9" },
                { name: "n * n", value: "9" },
                { name: "action", value: "loop ends", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "The result is the grid we filled, returned row by row. The walk touched each of the n² cells once, so the work is O(n²).",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
            },
            { kind: "answer", label: "return", value: "[[1, 2, 3], [8, 9, 4], [7, 6, 5]]", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "layers",
      name: "Ring by ring",
      tagline: "Treat the matrix as nested rings: fill each ring's four sides, then step inward.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "matrix = n x n zeros",
        "num = 1",
        "for layer in 0 .. (n+1)//2 - 1:",
        "    first, last = layer, n - 1 - layer",
        "    fill top row    → (first, first..last)",
        "    fill right col  ↓ (first+1..last, last)",
        "    fill bottom row ← (last, last-1..first)",
        "    fill left col   ↑ (last-1..first+1, first)",
        "return matrix",
      ],
      code: `def generate_matrix(n):
    matrix = [[0] * n for _ in range(n)]
    num = 1
    for layer in range((n + 1) // 2):
        first, last = layer, n - 1 - layer
        for j in range(first, last + 1):          # top row, left to right
            matrix[first][j] = num
            num += 1
        for i in range(first + 1, last + 1):      # right column, top to bottom
            matrix[i][last] = num
            num += 1
        for j in range(last - 1, first - 1, -1):  # bottom row, right to left
            matrix[last][j] = num
            num += 1
        for i in range(last - 1, first, -1):      # left column, bottom to top
            matrix[i][first] = num
            num += 1
    return matrix`,
      steps: [
        {
          title: "Ring 0: first = 0, last = 2",
          body:
            "A spiral is a sequence of rings around the center. For `n = 3` there are `(3 + 1) // 2 = 2` rings: the outer border and the center.\n\nFor each ring, `first` is its top/left edge and `last` its bottom/right edge. The highlighted cells are everything ring 0 will touch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,2": "active",
                "2,2": "active",
                "2,1": "active",
                "2,0": "active",
                "1,0": "active",
              },
              caption: "ring 0 = the whole border",
            },
            { kind: "calc", label: "number of rings", left: "3 + 1", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "layer", value: "0" },
                { name: "first", value: "0" },
                { name: "last", value: "2" },
                { name: "num", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Top row →: 1, 2, 3",
          body:
            "The first side is the top row, left to right: `matrix[0][0] = 1`, `matrix[0][1] = 2`, `matrix[0][2] = 3`.\n\n`num` advances after every write, so it is already 4 for the next side.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "1 → 4" }] },
          ],
        },
        {
          title: "Right column ↓: 4, 5",
          body:
            "The right column starts one row below the corner (`first + 1`) and runs through `last`: `matrix[1][2] = 4`, `matrix[2][2] = 5`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [0, 0, 5],
              ],
              states: { "0,2": "found", "1,2": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "4 → 6" }] },
          ],
        },
        {
          title: "Bottom row ←: 6, 7",
          body:
            "The bottom row runs right to left, but starts at `last - 1`: the corner `(2, 2)` already holds 5, so it must not be overwritten.\n\n`matrix[2][1] = 6`, then `matrix[2][0] = 7`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [7, 6, 5],
              ],
              states: { "2,2": "visited", "2,1": "found", "2,0": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "6 → 8" }, { name: "j order", value: "1 → 0" }] },
          ],
        },
        {
          title: "Left column ↑: 8",
          body:
            "The left column runs bottom to top starting at `last - 1` and stopping before `first`: only `i = 1` remains, so `matrix[1][0] = 8`.\n\nThe corners `(0, 0)` and `(2, 0)` already hold 1 and 7.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 0, 4],
                [7, 6, 5],
              ],
              states: { "0,0": "visited", "2,0": "visited", "1,0": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "8 → 9" }, { name: "i order", value: "1" }] },
          ],
        },
        {
          title: "Ring 1 collapses: first = last = 1",
          body:
            "`layer = 1` gives `first = 1` and `last = 1` - the center cell. Compute the four ranges before writing anything:\n\ntop `range(1, 2) = [1]`, right `range(2, 2) = []`, bottom `range(0, 0, -1) = []`, left `range(0, 1, -1) = []`.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why no guards are needed",
            text: "For a 1-cell ring the last three ranges are empty, so their loops write nothing. The ranges themselves protect the center - no if-statements required.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 0, 4],
                [7, 6, 5],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "2,1": "muted",
                "2,0": "muted",
                "1,0": "muted",
                "1,1": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "last", value: "1" },
                { name: "top", value: "range(1, 2) = [1]" },
                { name: "right", value: "range(2, 2) = []" },
                { name: "bottom", value: "range(0, 0, -1) = []" },
                { name: "left", value: "range(0, 1, -1) = []" },
              ],
            },
          ],
        },
        {
          title: "The center gets 9",
          body:
            "The only non-empty range writes `matrix[1][1] = 9`. Now `num = 10` and every ring has been filled - the loop ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
              states: { "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "9 → 10" }, { name: "action", value: "loop ends", state: "active" }] },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "Each number is written exactly once, so the total work is n² writes - O(n²).",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
            },
            { kind: "answer", label: "return", value: "[[1, 2, 3], [8, 9, 4], [7, 6, 5]]", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "shrinking-boundaries",
      name: "Four shrinking boundaries",
      tagline: "Keep top, bottom, left and right walls; fill one side per loop and pull every wall inward.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "matrix = n x n zeros",
        "left, right, top, bottom, num = 0, n-1, 0, n-1, 1",
        "while left <= right and top <= bottom:",
        "    fill top row    → (top, left..right)",
        "    fill right col  ↓ (top+1 .. bottom-1, right)",
        "    if top < bottom: fill bottom row ← (bottom, right..left)",
        "    if left < right: fill left col   ↑ (bottom-1 .. top+1, left)",
        "    shrink: top+1, bottom-1, left+1, right-1",
        "return matrix",
      ],
      code: `def generate_matrix(n):
    matrix = [[0] * n for _ in range(n)]
    left, right, top, bottom, num = 0, n - 1, 0, n - 1, 1
    while left <= right and top <= bottom:
        for j in range(left, right + 1):              # top row →
            matrix[top][j] = num; num += 1
        for i in range(top + 1, bottom):              # right column ↓
            matrix[i][right] = num; num += 1
        for j in reversed(range(left, right + 1)):    # bottom row ←
            if top < bottom:
                matrix[bottom][j] = num; num += 1
        for i in reversed(range(top + 1, bottom)):    # left column ↑
            if left < right:
                matrix[i][left] = num; num += 1
        top, bottom = top + 1, bottom - 1
        left, right = left + 1, right - 1
    return matrix`,
      steps: [
        {
          title: "Four walls around the grid",
          body:
            "Instead of following the walker, keep a rectangle of unwritten cells: `top`, `bottom`, `left`, `right`. Each loop fills its border and pulls all four walls inward.\n\nInitially the rectangle is the whole grid, and `num = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "the walls: top 0 · bottom 2 · left 0 · right 2",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "bottom", value: "2" },
                { name: "left", value: "0" },
                { name: "right", value: "2" },
                { name: "num", value: "1" },
                { name: "while", value: "0 <= 2 and 0 <= 2 → true" },
              ],
            },
          ],
        },
        {
          title: "Top row →: 1, 2, 3",
          body:
            "`j` runs from `left` to `right` inclusive along row `top`: (0,0) = 1, (0,1) = 2, (0,2) = 3.\n\nAfter this side the top row is done forever - the next ring will start one row lower.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "vars", items: [{ name: "num", value: "next 4" }] },
          ],
        },
        {
          title: "Right column ↓: 4",
          body:
            "The right column uses `range(top + 1, bottom)` - it deliberately stops **before** `bottom`. Only `i = 1` runs, so `matrix[1][2] = 4`.\n\nThe bottom-right corner stays free for the bottom row.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [0, 0, 0],
              ],
              states: { "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "i range", value: "range(1, 2) → [1]" }, { name: "num", value: "next 5" }] },
          ],
        },
        {
          title: "Is there a bottom row? 0 < 2",
          body:
            "Before writing the bottom row, check `top < bottom`: with `top = 0` and `bottom = 2` it is true, so a real row exists and the highlighted cells will be written.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [0, 0, 0],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "candidates for the bottom row",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "bottom", value: "2" },
                { name: "top < bottom", value: "0 < 2 → true", state: "found" },
                { name: "action", value: "write the row" },
              ],
            },
          ],
        },
        {
          title: "Bottom row ←: 5, 6, 7",
          body:
            "The guard passed, so `j` walks 2 → 1 → 0: (2,2) = 5, (2,1) = 6, (2,0) = 7.\n\nNow the whole bottom edge is filled, corners included.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [7, 6, 5],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "j order", value: "2 → 1 → 0" }, { name: "num", value: "next 8" }] },
          ],
        },
        {
          title: "Is there a left column? 0 < 2",
          body:
            "The second guard is `left < right`. Here `0 < 2` is true, so the left column still exists and will be written bottom to top.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [0, 0, 4],
                [7, 6, 5],
              ],
              states: { "1,0": "compare" },
              caption: "candidate for the left column",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "2" },
                { name: "left < right", value: "0 < 2 → true", state: "found" },
                { name: "action", value: "write the column" },
              ],
            },
          ],
        },
        {
          title: "Left column ↑: 8",
          body:
            "`i` runs from `bottom - 1` down to `top + 1`: only `i = 1`, so `matrix[1][0] = 8`.\n\nThe corners (0,0) and (2,0) are skipped because they already hold 1 and 7.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 0, 4],
                [7, 6, 5],
              ],
              states: { "1,0": "found" },
            },
            { kind: "vars", items: [{ name: "i range", value: "reversed(range(1, 2)) → [1]" }, { name: "num", value: "next 9" }] },
          ],
        },
        {
          title: "Shrink the walls",
          body:
            "One ring is complete, so every wall moves one step inward: `top = 1`, `bottom = 1`, `left = 1`, `right = 1`.\n\nThe `while` condition is checked again: `1 <= 1 and 1 <= 1` is still true, so the loop continues - now around a single cell.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 0, 4],
                [7, 6, 5],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "2,1": "muted",
                "2,0": "muted",
                "1,0": "muted",
                "1,1": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "1" },
                { name: "bottom", value: "1" },
                { name: "left", value: "1" },
                { name: "right", value: "1" },
                { name: "while", value: "1 <= 1 and 1 <= 1 → true" },
              ],
            },
          ],
        },
        {
          title: "Inner ring: write 9",
          body:
            "The top row of the shrunken rectangle is just `j = 1`, so `matrix[1][1] = 9`. The next three sides are then prepared by their loops.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
              states: { "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "j range", value: "range(1, 2) → [1]" }, { name: "num", value: "next 10" }] },
          ],
        },
        {
          title: "Guards block empty sides",
          body:
            "The right column is `range(2, 1)` - empty. The bottom guard asks `top < bottom`, which is `1 < 1` → false, and the left guard asks `left < right`, also false.\n\nWithout those guards the loops would overwrite 9 with 10, 11, 12. Then the walls shrink to `top = 2, bottom = 0` and the `while` condition fails - the grid is complete.",
          pseudoLine: 6,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The center is the tricky part",
            text: "When the rectangle is 1×1, the bottom row and left column are the same cell as the top row. The guards are what stop them from writing it again.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,2": "muted",
                "2,2": "muted",
                "2,1": "muted",
                "2,0": "muted",
                "1,0": "muted",
                "1,1": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "right col", value: "range(2, 1) → empty" },
                { name: "top < bottom", value: "1 < 1 → false" },
                { name: "left < right", value: "1 < 1 → false" },
              ],
            },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "Boundaries crossed (`left = 2 > right = 0`), so the while loop is over and the matrix is returned. Every cell was written once - O(n²) time.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [8, 9, 4],
                [7, 6, 5],
              ],
            },
            { kind: "answer", label: "return", value: "[[1, 2, 3], [8, 9, 4], [7, 6, 5]]", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
