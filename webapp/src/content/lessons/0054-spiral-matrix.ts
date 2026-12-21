import type { Lesson } from "../../lib/types";

export const spiralMatrix: Lesson = {
  question: 54,
  statement:
    "Given an `m x n` matrix, return all of its elements in spiral order: start at the top-left and go right, then down, left, up, and keep winding inward.",
  example: {
    input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
    output: "[1,2,3,6,9,8,7,4,5]",
    explanation: "Top row 1 2 3, right side 6 9, bottom row 8 7, left side 4, then the centre 5.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "walk-and-turn",
      name: "Walk, mark, turn",
      tagline:
        "Actually walk the spiral: step in the current direction until the next cell is out of bounds or visited, then turn clockwise.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "if matrix is empty: return []",
        "m, n = rows, cols",
        "seen = m x n grid of False",
        "dirs = [right, down, left, up]",
        "r = c = d = 0; result = []",
        "repeat m*n times:",
        "    result.append(matrix[r][c]); seen[r][c] = True",
        "    nr, nc = r + dirs[d]",
        "    if (nr, nc) is outside or seen:",
        "        d = (d + 1) % 4; nr, nc = r + dirs[d]",
        "    r, c = nr, nc",
        "return result",
      ],
      code: `def spiral_order(matrix):
    if not matrix:
        return []
    m, n = len(matrix), len(matrix[0])
    seen = [[False] * n for _ in range(m)]
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]  # right, down, left, up
    r = c = d = 0
    result = []
    for _ in range(m * n):
        result.append(matrix[r][c])
        seen[r][c] = True
        nr, nc = r + dirs[d][0], c + dirs[d][1]
        if not (0 <= nr < m and 0 <= nc < n and not seen[nr][nc]):
            d = (d + 1) % 4
            nr, nc = r + dirs[d][0], c + dirs[d][1]
        r, c = nr, nc
    return result`,
      steps: [
        {
          title: "Start at (0,0), facing right",
          body:
            "The most literal way to draw a spiral is to walk it. Keep a direction and step forward until the next cell would leave the grid or was already visited - then turn clockwise.\n\nEverything starts at the top-left corner with direction right and an all-`False` seen grid.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "active" },
              caption: "the walker starts on the 1",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 0" },
                { name: "dir", value: "→ right" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Visit (0,0): append 1",
          body:
            "Take the cell under the walker: append `matrix[0][0] = 1` to the result and mark it seen.\n\nNow the walker must work out where its next step would land before moving.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited" },
              caption: "seen[0][0] = True",
            },
            { kind: "vars", items: [{ name: "result", value: "[1]" }] },
          ],
        },
        {
          title: "Candidate (0,1) is free → move",
          body:
            "From `(0,0)` facing right the candidate is `(0 + 0, 0 + 1) = (0, 1)`. It is inside the grid and not seen, so the walker steps onto it.\n\nThis candidate check is the only decision the walk ever makes.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "active" },
              caption: "candidate (0,1) passes both checks",
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(0, 1)" },
                { name: "in bounds?", value: "yes" },
                { name: "seen?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Sweep right: append 2, 3",
          body:
            "Keep stepping right while the next cell is free: visit `(0,1)` then `(0,2)`, appending 2 and 3.\n\nThe whole top row is now marked seen and the result is `[1, 2, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
              caption: "the top row is consumed",
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "Right edge: (0,3) outside → turn down",
          body:
            "From `(0,2)` the candidate is `(0, 3)`. The column check `0 <= nc < n` becomes `0 <= 3 < 3`, which is false - that cell does not exist.\n\nSo the walker turns clockwise: direction down, new candidate `(1, 2)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active" },
              caption: "col 3 is outside the 3-wide grid",
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(0, 3)" },
                { name: "in bounds?", value: "no · 3 = n" },
                { name: "turn", value: "down" },
                { name: "candidate", value: "(1, 2)" },
              ],
            },
          ],
        },
        {
          title: "Visit (1,2): append 6",
          body:
            "`matrix[1][2] = 6` is appended and marked. The next candidate `(2, 2)` is still free, so the walker keeps going down.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "visited" },
              caption: "next candidate (2,2) is free",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 6]" },
                { name: "dir", value: "↓ down" },
              ],
            },
          ],
        },
        {
          title: "Visit (2,2): append 9, turn left",
          body:
            "`matrix[2][2] = 9`. Now the candidate `(3, 2)` fails the row check (`3 < m = 3` is false), so turn clockwise again: direction left, candidate `(2, 1)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "active",
              },
              caption: "row 3 is outside the 3-tall grid",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 6, 9]" },
                { name: "next", value: "(3, 2)" },
                { name: "in bounds?", value: "no · 3 = m" },
                { name: "turn", value: "left → (2, 1)" },
              ],
            },
          ],
        },
        {
          title: "Bottom row: append 8, 7",
          body:
            "Walking left visits `(2,1) = 8` and `(2,0) = 7`. The candidate `(2, -1)` is outside, so the walker turns up toward `(1, 0)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "visited",
                "2,1": "visited",
                "2,0": "active",
              },
              caption: "the bottom row is consumed",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 6, 9, 8, 7]" },
                { name: "next", value: "(2, -1) outside" },
                { name: "turn", value: "up → (1, 0)" },
              ],
            },
          ],
        },
        {
          title: "Visit (1,0): append 4, turn right",
          body:
            "`matrix[1][0] = 4`. The candidate `(0, 0)` is inside but already seen, so turn clockwise once more: direction right, candidate `(1, 1)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "visited",
                "2,1": "visited",
                "2,0": "visited",
                "1,0": "active",
              },
              caption: "(0,0) is already seen, so the walk turns",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 6, 9, 8, 7, 4]" },
                { name: "next", value: "(0, 0)" },
                { name: "seen?", value: "yes → turn" },
                { name: "candidate", value: "(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "Visit (1,1): append 5 - done",
          body:
            "`matrix[1][1] = 5` is the ninth and last cell, so the `for` loop ends. Every cell was appended exactly once.\n\nA candidate check still runs, but the loop count stops the walk.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "active",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 6, 9, 8, 7, 4, 5]" },
                { name: "cells", value: "9 / 9" },
              ],
            },
          ],
        },
        {
          title: "Return the spiral",
          body:
            "The result holds every element in spiral order. Each cell is visited once and `seen` costs m·n booleans, so the walk is O(m·n) time and O(m·n) space.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,2,3,6,9,8,7,4,5]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "peel-and-rotate",
      name: "Peel the top row and rotate",
      tagline:
        "Take the top row, then rotate the rest 90° counter-clockwise - the spiral reappears as repeated top rows.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "result = []",
        "while matrix is not empty:",
        "    result += matrix.pop(0)        # top row, left to right",
        "    if matrix is empty or matrix[0] is empty: break",
        "    matrix = rotate 90° counter-clockwise",
        "return result",
      ],
      code: `def spiral_order(matrix):
    result = []
    while matrix:
        result += matrix.pop(0)
        if not matrix or not matrix[0]:
            break
        matrix = [list(row) for row in zip(*matrix)][::-1]
    return result`,
      steps: [
        {
          title: "One rule: top row, then rotate",
          body:
            "If we always take the top row left-to-right and then rotate the remaining matrix 90° counter-clockwise, the next side of the spiral becomes the new top row.\n\nRepeat until nothing is left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              caption: "the full 3 x 3 grid",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop the top row: 1 2 3",
          body:
            "`matrix.pop(0)` removes and returns `[1, 2, 3]`, which is concatenated to `result`.\n\nThe matrix shrinks to two rows.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "popped",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "matrix",
              label: "matrix now",
              rows: [
                [4, 5, 6],
                [7, 8, 9],
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "Rotate the rest 90° counter-clockwise",
          body:
            "`zip(*matrix)` turns rows into columns: `(4,7) (5,8) (6,9)`. Reversing those rows puts the last column on top - exactly a counter-clockwise rotation.\n\nThe old right column is now the top row.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [
                [4, 5, 6],
                [7, 8, 9],
              ],
              caption: "zip(*) → columns (4,7) (5,8) (6,9)",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [
                [6, 9],
                [5, 8],
                [4, 7],
              ],
              caption: "rows reversed: the old right column is on top",
            },
          ],
        },
        {
          title: "Pop again: 6 9",
          body: "The new top row is `[6, 9]` - the right side of the spiral. Append it and keep going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "popped",
              values: [6, 9],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "matrix",
              label: "matrix now",
              rows: [
                [5, 8],
                [4, 7],
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 6, 9]" }] },
          ],
        },
        {
          title: "Rotate again",
          body:
            "`zip(*[[5,8],[4,7]])` gives `(5,4) (8,7)`; reversed, the matrix becomes `[[8, 7], [5, 4]]`.\n\nThe bottom row of the spiral is now on top.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [
                [5, 8],
                [4, 7],
              ],
              caption: "columns (5,4) (8,7)",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [
                [8, 7],
                [5, 4],
              ],
            },
          ],
        },
        {
          title: "Pop 8 7",
          body: "The top row is now `[8, 7]`, the bottom side of the spiral. One column remains.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "popped",
              values: [8, 7],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "matrix",
              label: "matrix now",
              rows: [[5, 4]],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 6, 9, 8, 7]" }] },
          ],
        },
        {
          title: "Rotate the last row into a column",
          body:
            "`zip(*[[5,4]])` gives the single-element columns `(5,)` and `(4,)`; reversed, the matrix is `[[4], [5]]`.\n\nThe left side of the spiral is now on top.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "before",
              rows: [[5, 4]],
              caption: "columns (5,) (4,)",
            },
            {
              kind: "matrix",
              label: "after",
              rows: [[4], [5]],
            },
          ],
        },
        {
          title: "Pop 4, rotate, pop 5",
          body:
            "Pop `[4]`, leaving `[[5]]`. The guard sees a non-empty matrix, rotating `[[5]]` keeps it as is, and the next pop takes `[5]`.\n\nThe matrix is now empty, so the `while` loop stops.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "popped",
              values: [4, 5],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 6, 9, 8, 7, 4, 5]" },
                { name: "matrix", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Return the spiral",
          body:
            "Every element was consumed exactly once. `zip` touches each remaining cell per rotation, so total work is O(m·n) - but each rotation allocates a new matrix.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1,2,3,6,9,8,7,4,5]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "shrinking-walls",
      name: "Shrink the walls",
      tagline: "Print one ring at a time inside four walls, then move each wall inward.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "top, bottom = 0, m - 1; left, right = 0, n - 1",
        "while top <= bottom and left <= right:",
        "    append matrix[top][left..right]; top += 1",
        "    append matrix[top..bottom][right]; right -= 1",
        "    if top <= bottom:",
        "        append matrix[bottom][right..left]; bottom -= 1",
        "    if left <= right:",
        "        append matrix[top..bottom][left]; left += 1",
        "return result",
      ],
      code: `def spiral_order(matrix):
    if not matrix:
        return []
    result = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            result.append(matrix[top][j])
        top += 1
        for i in range(top, bottom + 1):
            result.append(matrix[i][right])
        right -= 1
        if top <= bottom:
            for j in range(right, left - 1, -1):
                result.append(matrix[bottom][j])
            bottom -= 1
        if left <= right:
            for i in range(bottom, top - 1, -1):
                result.append(matrix[i][left])
            left += 1
    return result`,
      steps: [
        {
          title: "Four walls around the matrix",
          body:
            "Instead of walking cell by cell, treat the unvisited region as a rectangle with four walls: `top`, `bottom`, `left`, `right`.\n\nEach pass prints one full ring, then the walls move inward.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              caption: "walls: top=0 bottom=2 left=0 right=2",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "0" },
                { name: "bottom", value: "2" },
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Top wall: 1 2 3",
          body:
            "Walk `matrix[0]` from `left = 0` to `right = 2` and append each value: 1, 2, 3.\n\nThe top row is finished forever.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
              caption: "row 0 printed left → right",
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "top = 1 - still a valid band?",
          body:
            "After printing the top row, `top += 1` moves the wall down to row 1.\n\nBefore printing the right column we rely on `top <= bottom` (`1 <= 2`): there is still at least one row inside the band.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out" },
              caption: "row 0 is outside the remaining band",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "1" },
                { name: "top ≤ bottom", value: "1 ≤ 2 ✓" },
              ],
            },
          ],
        },
        {
          title: "Right wall: 6 9",
          body:
            "Walk column `right = 2` from `top = 1` down to `bottom = 2`: append 6 and 9.\n\nThe right side of the spiral is done.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,2": "found",
                "2,2": "found",
              },
              caption: "col 2 printed top → bottom",
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 6, 9]" }] },
          ],
        },
        {
          title: "right = 1 - check bottom wall",
          body:
            "`right -= 1` leaves `right = 1`. The bottom row may only be printed if `top <= bottom` - otherwise a single remaining row would be printed twice.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,2": "found",
                "2,2": "found",
              },
              caption: "col 2 is outside the remaining band",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1" },
                { name: "top ≤ bottom", value: "1 ≤ 2 ✓" },
              ],
            },
          ],
        },
        {
          title: "Bottom wall: 8 7",
          body:
            "Walk `matrix[2]` from `right = 1` back to `left = 0`: append 8 and 7.\n\nThen `bottom -= 1` removes the finished row.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
              },
              caption: "row 2 printed right → left",
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 6, 9, 8, 7]" }] },
          ],
        },
        {
          title: "bottom = 1 - check left wall",
          body:
            "`bottom -= 1` leaves `bottom = 1`. The left column is printed only if `left <= right` (`0 <= 1`), so it is safe here too.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
              },
              caption: "row 2 is outside the remaining band",
            },
            {
              kind: "vars",
              items: [
                { name: "bottom", value: "1" },
                { name: "left ≤ right", value: "0 ≤ 1 ✓" },
              ],
            },
          ],
        },
        {
          title: "Left wall: 4",
          body: "Walk column `left = 0` from `bottom = 1` up to `top = 1`: append 4. Then `left += 1`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "found",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
              },
              caption: "col 0 printed bottom → top",
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 6, 9, 8, 7, 4]" }] },
          ],
        },
        {
          title: "Walls close in to the centre",
          body:
            "`left += 1` leaves `left = 1`. The while condition `top <= bottom and left <= right` is `1 <= 1 and 1 <= 1` - true, so one last cell remains.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "found",
                "1,2": "found",
                "2,2": "found",
                "2,1": "found",
                "2,0": "found",
                "1,1": "active",
              },
              caption: "only the centre is inside all four walls",
            },
            {
              kind: "vars",
              items: [
                { name: "top / bottom", value: "1 / 1" },
                { name: "left / right", value: "1 / 1" },
                { name: "loop again?", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Centre cell: 5",
          body:
            "The top row of the band is just `(1,1)`: append 5, then `top = 2`. The right column range is empty, both guards fail, and the loop exits.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[1, 2, 3, 6, 9, 8, 7, 4, 5]" }],
            },
          ],
        },
        {
          title: "Return the spiral",
          body:
            "Each cell is appended exactly once - the four walls only ever move inward - so the ring method is O(m·n) time with O(1) extra space beyond the output.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: [
                [1, 2, 3],
                [4, 5, 6],
                [7, 8, 9],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,2,3,6,9,8,7,4,5]",
              sub: "O(m·n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
