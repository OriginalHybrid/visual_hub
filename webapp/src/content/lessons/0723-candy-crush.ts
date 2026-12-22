import type { Lesson } from "../../lib/types";

export const candyCrush: Lesson = {
  question: 723,
  statement:
    "Candy Crush, the match-3 game. Given an `m × n` board of candy types, repeatedly crush every horizontal or vertical run of three or more equal candies, let the remaining candies fall straight down, and repeat until nothing matches. Return the settled board, where `0` marks an empty cell. Runs of 3 count even inside longer runs.",
  example: {
    input: "board = [[1,2,3],[1,2,3],[4,4,4],[1,5,6]]",
    output: "[[0,0,0],[0,2,3],[0,2,3],[0,5,6]]",
    explanation: "The 4s in row 2 crush first; the drop stacks the three 1s in column 0, and they crush on the next pass.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "collect-clear-drop",
      name: "Collect, clear, drop",
      tagline: "Scan the whole board for matches, clear them all at once, let columns fall, repeat until a pass finds nothing.",
      time: "O((R·C)²)",
      space: "O(R·C)",
      pseudocode: [
        "while True:",
        "    crushed = set()",
        "    for every horizontal triple:",
        "        add its three cells to crushed",
        "    for every vertical triple:",
        "        add its three cells to crushed",
        "    if crushed is empty: return board",
        "    set every crushed cell to 0",
        "    for each column:",
        "        keep its non-zero values, in order",
        "        put them at the bottom, zeros on top",
      ],
      code: `def candy_crush(board):
    rows, cols = len(board), len(board[0])
    while True:
        crushed = set()
        for r in range(rows):
            for c in range(cols - 2):
                if board[r][c] and board[r][c] == board[r][c+1] == board[r][c+2]:
                    crushed |= {(r, c), (r, c+1), (r, c+2)}
        for r in range(rows - 2):
            for c in range(cols):
                if board[r][c] and board[r][c] == board[r+1][c] == board[r+2][c]:
                    crushed |= {(r, c), (r+1, c), (r+2, c)}
        if not crushed:
            return board
        for r, c in crushed:
            board[r][c] = 0
        for c in range(cols):
            kept = [board[r][c] for r in range(rows) if board[r][c]]
            kept = [0] * (rows - len(kept)) + kept
            for r in range(rows):
                board[r][c] = kept[r]
    return board`,
      steps: [
        {
          title: "One pass: find, clear, drop",
          body:
            "A single pass does three jobs: find every run of 3+ equal candies, clear them, and let the columns fall. Clearing can create **new** runs, so the pass repeats until a scan finds nothing.\n\nStart with the board and its size.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [4, 4, 4],
                [1, 5, 6],
              ],
              caption: "4 rows × 3 columns",
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "4" },
                { name: "cols", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 4 == 4 == 4",
          body:
            "The horizontal scan slides a window of three across every row. In row 2 it reads `4, 4, 4` - all equal and not zero, so this is a match.\n\nOnly the values are compared here; nothing is cleared yet.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [4, 4, 4],
                [1, 5, 6],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "the window being checked",
            },
            {
              kind: "vars",
              items: [
                { name: "board[2][0..2]", value: "4, 4, 4" },
                { name: "equal and non-zero", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Columns: no runs",
          body:
            "The vertical scan does the same window check down each column: column 0 is `1, 1, 4, 1`, column 1 is `2, 2, 4, 5`, column 2 is `3, 3, 4, 6`.\n\nNo three consecutive values are equal, so nothing is added. Rows and columns are scanned independently - both must finish before anything is cleared.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [4, 4, 4],
                [1, 5, 6],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "3,0": "compare" },
              caption: "column 0 under the microscope",
            },
            {
              kind: "vars",
              items: [
                { name: "column 0", value: "1, 1, 4, 1 → no run" },
                { name: "column 1", value: "2, 2, 4, 5 → no run" },
                { name: "column 2", value: "3, 3, 4, 6 → no run" },
              ],
            },
          ],
        },
        {
          title: "crushed = 3 cells",
          body:
            "The set holds the union of every match: `(2,0), (2,1), (2,2)`. Because it is not empty, `if not crushed` is false - the loop continues instead of returning.\n\nCollecting first also means a cell shared by a row run and a column run is cleared once.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [4, 4, 4],
                [1, 5, 6],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "crushed",
              entries: [
                { key: "(2,0)", value: "4", state: "new" },
                { key: "(2,1)", value: "4", state: "new" },
                { key: "(2,2)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Zero the crushed cells",
          body:
            "Every cell in the set becomes `0` - an empty space. The board now has a hole in row 2.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [0, 0, 0],
                [1, 5, 6],
              ],
              states: { "2,0": "out", "2,1": "out", "2,2": "out" },
            },
          ],
        },
        {
          title: "Columns fall",
          body:
            "For each column, keep the non-zero values in order and place them at the bottom; the gaps become zeros on top.\n\nColumn 0 `[1, 1, 0, 1]` → `[0, 1, 1, 1]`, column 1 `[2, 2, 0, 5]` → `[0, 2, 2, 5]`, column 2 `[3, 3, 0, 6]` → `[0, 3, 3, 6]`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board after the drop",
              rows: [
                [0, 0, 0],
                [1, 2, 3],
                [1, 2, 3],
                [1, 5, 6],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "column 0", value: "1,1,0,1 → 0,1,1,1" },
                { name: "column 1", value: "2,2,0,5 → 0,2,2,5" },
                { name: "column 2", value: "3,3,0,6 → 0,3,3,6" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: column 0 is 1, 1, 1",
          body:
            "Back to the top of the loop. The row scan finds nothing, but the vertical scan sees column 0: rows 1-3 are all `1` - a run created by the fall.\n\nThis is why the pass repeats: the drop rearranged candies into a group that did not exist before.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [1, 2, 3],
                [1, 2, 3],
                [1, 5, 6],
              ],
              states: { "1,0": "compare", "2,0": "compare", "3,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "board[1..3][0]", value: "1, 1, 1" },
                { name: "equal and non-zero", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Clear the new run",
          body:
            "The three 1s join the set and are zeroed: `(1,0), (2,0), (3,0)`. Column 0 is empty from top to bottom, so the following drop changes nothing there - the other columns keep their values.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [0, 2, 3],
                [0, 2, 3],
                [0, 5, 6],
              ],
              states: { "1,0": "out", "2,0": "out", "3,0": "out" },
            },
            {
              kind: "hash",
              label: "crushed",
              entries: [
                { key: "(1,0)", value: "1", state: "new" },
                { key: "(2,0)", value: "1", state: "new" },
                { key: "(3,0)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pass 3 finds nothing → return",
          body:
            "The next scan finds no run at all, so `crushed` stays empty and `if not crushed` returns the board.\n\nEvery pass either clears at least one candy or ends the loop, so the board always settles.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "final board",
              rows: [
                [0, 0, 0],
                [0, 2, 3],
                [0, 2, 3],
                [0, 5, 6],
              ],
              states: { "0,0": "muted", "1,0": "muted", "2,0": "muted", "3,0": "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0,0],[0,2,3],[0,2,3],[0,5,6]]",
              sub: "two crushes, then a clean pass",
            },
          ],
        },
      ],
    },
    {
      id: "sign-marking",
      name: "Sign-marking in place",
      tagline: "Mark matches by flipping their sign, so the scan never destroys a run it has not finished reading.",
      time: "O((R·C)²)",
      space: "O(1)",
      pseudocode: [
        "while changed:",
        "    changed = False",
        "    for every horizontal triple:",
        "        mark its cells negative",
        "    for every vertical triple:",
        "        mark its cells negative",
        "    for each column, bottom-up:",
        "        copy positive cells down with a write pointer",
        "        zero the cells left above the pointer",
        "return board",
      ],
      code: `def candy_crush(board):
    rows, cols = len(board), len(board[0])
    changed = True
    while changed:
        changed = False
        for r in range(rows):
            for c in range(cols - 2):
                if abs(board[r][c]) == abs(board[r][c+1]) == abs(board[r][c+2]) != 0:
                    board[r][c] = board[r][c+1] = board[r][c+2] = -abs(board[r][c])
                    changed = True
        for r in range(rows - 2):
            for c in range(cols):
                if abs(board[r][c]) == abs(board[r+1][c]) == abs(board[r+2][c]) != 0:
                    board[r][c] = board[r+1][c] = board[r+2][c] = -abs(board[r][c])
                    changed = True
        for c in range(cols):
            write = rows - 1
            for r in reversed(range(rows)):
                if board[r][c] > 0:
                    board[write][c] = board[r][c]
                    write -= 1
            for r in range(write + 1):
                board[r][c] = 0
    return board`,
      steps: [
        {
          title: "Mark first, clear later",
          body:
            "Instead of clearing matches immediately, mark them by flipping the sign: `4` becomes `-4`. The board keeps its shape for the whole scan, so a run crossing another run is still read correctly.\n\n`changed` records whether this pass marked anything.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [4, 4, 4],
                [1, 5, 6],
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True" }] },
          ],
        },
        {
          title: "Row 2: 4 == 4 == 4",
          body:
            "The window check runs on **absolute values**: `abs(4) == abs(4) == abs(4)` and none of them is zero. Row 2 matches.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [4, 4, 4],
                [1, 5, 6],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "abs values", value: "4, 4, 4" },
                { name: "equal and non-zero", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Mark them −4",
          body:
            "All three cells get `-abs(value)`. They are still the same candies - only the sign changed - and `changed` flips to `True`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [-4, -4, -4],
                [1, 5, 6],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "The column scan still sees 4",
          body:
            "Column 0 is now `1, 1, -4, 1`. Because every comparison uses `abs()`, the marked cell still reads as `4` - the vertical scan is not fooled.\n\nNo vertical run exists, and `changed` is already true.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [1, 2, 3],
                [1, 2, 3],
                [-4, -4, -4],
                [1, 5, 6],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "compare", "3,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "abs(-4)", value: "4" },
                { name: "column 0 (abs)", value: "1, 1, 4, 1 → no run" },
              ],
            },
          ],
        },
        {
          title: "Compress each column downward",
          body:
            "For column 0 the write pointer starts at the bottom (`write = 3`). Scanning up: the `1` at row 3 stays, the marked `-4` is skipped, and the two `1`s above slide down. Then everything above `write` is zeroed.\n\nColumn 0 `[1, 1, -4, 1]` → `[0, 1, 1, 1]`, no extra list needed.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board after the drop",
              rows: [
                [0, 0, 0],
                [1, 2, 3],
                [1, 2, 3],
                [1, 5, 6],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r = 3 · 1 > 0", value: "write 3 → 2" },
                { name: "r = 2 · −4", value: "skip" },
                { name: "r = 1 · 1 > 0", value: "write 2 → 1" },
                { name: "r = 0 · 1 > 0", value: "write 1 → 0" },
                { name: "zero rows above", value: "row 0" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: column 0 = 1, 1, 1",
          body:
            "`changed` was true, so the loop runs again. The horizontal scan is clean; the vertical scan finds rows 1-3 of column 0 all equal to `1`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [1, 2, 3],
                [1, 2, 3],
                [1, 5, 6],
              ],
              states: { "1,0": "compare", "2,0": "compare", "3,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "abs values", value: "1, 1, 1" },
                { name: "equal and non-zero", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Mark the column",
          body: "The three 1s become `-1`, exactly like the row before.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [-1, 2, 3],
                [-1, 2, 3],
                [-1, 5, 6],
              ],
              states: { "1,0": "found", "2,0": "found", "3,0": "found" },
            },
          ],
        },
        {
          title: "Drop again",
          body:
            "Column 0 has no positive value left, so the write pointer never moves and the zeroing loop clears the whole column.\n\nThe board is now fully settled.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [0, 0, 0],
                [0, 2, 3],
                [0, 2, 3],
                [0, 5, 6],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "write", value: "stays 3" },
                { name: "zero rows 0..3", value: "4 cells" },
              ],
            },
          ],
        },
        {
          title: "Nothing marked → return",
          body:
            "The next pass marks nothing, `changed` stays `False`, and `while changed` ends. Only the board itself was ever modified - O(1) extra space.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "final board",
              rows: [
                [0, 0, 0],
                [0, 2, 3],
                [0, 2, 3],
                [0, 5, 6],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0,0],[0,2,3],[0,2,3],[0,5,6]]",
              sub: "O((R·C)²) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
