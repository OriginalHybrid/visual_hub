import type { Lesson } from "../../lib/types";

export const spiralMatrixIII: Lesson = {
  question: 885,
  statement:
    "You start at `(rStart, cStart)` on a `rows x cols` grid and walk clockwise in a spiral: east first, then south, west, north, widening as you go. Every time you stand on a cell inside the grid, record it. Return all `rows * cols` cells in recorded order.",
  example: {
    input: "rows = 1, cols = 4, rStart = 0, cStart = 0",
    output: "[[0,0],[0,1],[0,2],[0,3]]",
    explanation:
      "The grid is a single row. The spiral wanders far outside it, but after the start only (0,1), (0,2) and (0,3) ever land inside - in that order.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "step-lengths",
      name: "Walk with growing step lengths",
      tagline: "Go 1 east, 1 south, 2 west, 2 north, 3 east, ... and record every in-bounds cell.",
      time: "O(max(rows, cols)²)",
      space: "O(1) extra",
      pseudocode: [
        "result = [[r_start, c_start]]",
        "r, c = r_start, c_start",
        "dirs = [east, south, west, north]",
        "length, d = 1, 0",
        "while len(result) < rows * cols:",
        "    repeat 2 times:",
        "        dr, dc = dirs[d % 4]",
        "        repeat length times:",
        "            r, c = r + dr, c + dc",
        "            if 0 <= r < rows and 0 <= c < cols:",
        "                result.append([r, c])",
        "        d += 1",
        "    length += 1",
        "return result",
      ],
      code: `def spiral_matrix_iii(rows, cols, r_start, c_start):
    result = [[r_start, c_start]]
    r, c = r_start, c_start
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]  # east, south, west, north
    length, d = 1, 0
    while len(result) < rows * cols:
        for _ in range(2):
            dr, dc = dirs[d % 4]
            for _ in range(length):
                r, c = r + dr, c + dc
                if 0 <= r < rows and 0 <= c < cols:
                    result.append([r, c])
            d += 1
        length += 1
    return result`,
      steps: [
        {
          title: "Start at (0,0)",
          body:
            "The start cell is inside the grid, so it is recorded immediately: `result = [[0, 0]]`.\n\nNow the walk begins with step length 1, heading east.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "active" },
              caption: "cell values are row,col",
            },
            {
              kind: "vars",
              items: [
                { name: "rows, cols", value: "1, 4" },
                { name: "r, c", value: "0, 0" },
                { name: "length, dir", value: "1, east" },
              ],
            },
          ],
        },
        {
          title: "East 1: (0,1) is inside → append",
          body:
            "Take one step east: `(r, c) = (0 + 0, 0 + 1) = (0, 1)`. Check the bounds first - `0 <= 0 < 1` and `0 <= 1 < 4` are both true - then append.\n\n`result` grows to 2 cells. The turn is south.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(0, 1)" },
                { name: "row check", value: "0 <= 0 < 1 yes" },
                { name: "col check", value: "0 <= 1 < 4 yes" },
                { name: "result", value: "[[0,0],[0,1]]" },
              ],
            },
          ],
        },
        {
          title: "South 1: (1,1) is outside",
          body:
            "Step south: `(0 + 1, 1 + 0) = (1, 1)`. The row check becomes `0 <= 1 < 1`, which is false - row 1 does not exist in a 1-row grid.\n\nNothing is appended. The length-1 pair is done, so the step length becomes 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found" },
              caption: "the walker is below the only row",
            },
            {
              kind: "vars",
              items: [
                { name: "next", value: "(1, 1)" },
                { name: "row check", value: "0 <= 1 < 1 no" },
                { name: "col check", value: "0 <= 1 < 4 yes" },
                { name: "length", value: "1 → 2" },
              ],
            },
          ],
        },
        {
          title: "Length 2: west then north - all outside",
          body:
            "West for 2: `(1, 0)` and `(1, -1)` - both fail the row check. North for 2: `(0, -1)` fails the column check and `(-1, -1)` fails both.\n\nFour candidates, zero appends. The spiral is still wandering around the single real row.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "west", value: "(1,0) (1,-1) - row no" },
                { name: "north", value: "(0,-1) col no · (-1,-1) no" },
                { name: "result", value: "2 cells" },
                { name: "length", value: "2 → 3" },
              ],
            },
          ],
        },
        {
          title: "East 3: the whole leg is above the grid",
          body:
            "From `(-1, -1)` the walk turns east and moves 3: `(-1, 0)`, `(-1, 1)`, `(-1, 2)`. Every one has row -1, so every row check is `0 <= -1 < 1` - false.\n\nStill nothing appended.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found" },
              caption: "row -1 is above the grid",
            },
            {
              kind: "vars",
              items: [
                { name: "row check", value: "0 <= -1 < 1 no" },
                { name: "result", value: "2 cells" },
              ],
            },
          ],
        },
        {
          title: "South 3: (0,2) lands inside",
          body:
            "The south leg visits `(0, 2)`, `(1, 2)`, `(2, 2)`. Only the first passes both checks: `0 <= 0 < 1` and `0 <= 2 < 4`.\n\nIt is appended - 3 of 4 cells collected - and the walk turns west.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "visited", value: "(0,2) - row yes, col yes" },
                { name: "rejected", value: "(1,2) (2,2) - row no" },
                { name: "result", value: "[[0,0],[0,1],[0,2]]" },
              ],
            },
          ],
        },
        {
          title: "Length 4: west then north - all outside",
          body:
            "West along row 2: `(2, 1)` down to `(2, -2)` - row 2 is out. North along column -2: every column check `0 <= -2 < 4` fails.\n\nNo appends. The step length becomes 5.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "west row", value: "2 - no" },
                { name: "north col", value: "-2 - no" },
                { name: "result", value: "3 cells" },
              ],
            },
          ],
        },
        {
          title: "Length 5: last cell (0,3) found",
          body:
            "East 5 runs along row -2 - all outside. South 5 starts at `(-1, 3)` (row -1, outside), then reaches `(0, 3)`: `0 <= 0 < 1` and `0 <= 3 < 4` both hold.\n\nAppend it - 4 of 4 cells - and the `while` condition ends the walk.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "visited", value: "(0,3) - row yes, col yes" },
                { name: "collected", value: "4 / 4" },
              ],
            },
          ],
        },
        {
          title: "Return the recorded cells",
          body:
            "The recorded order is exactly the spiral order restricted to the grid. The walk itself is O(max(rows, cols)²) steps in the worst case, even when the grid is thin.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[0,1],[0,2],[0,3]]",
              sub: "O(max(rows, cols)²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "turn-counter",
      name: "Turn after a fixed number of steps",
      tagline: "Keep one direction vector and rotate it: each side lasts side // 2 + 1 steps.",
      time: "O(max(rows, cols)²)",
      space: "O(1) extra",
      pseudocode: [
        "r, c = r_start, c_start",
        "result = [[r, c]]",
        "dr, dc = 0, 1            # east",
        "side, steps = 0, 0",
        "while len(result) < rows * cols:",
        "    r, c = r + dr, c + dc",
        "    steps += 1",
        "    if 0 <= r < rows and 0 <= c < cols:",
        "        result.append([r, c])",
        "    if steps == side // 2 + 1:",
        "        dr, dc = dc, -dr",
        "        side, steps = side + 1, 0",
        "return result",
      ],
      code: `def spiral_matrix_iii(rows, cols, r_start, c_start):
    r, c = r_start, c_start
    result = [[r, c]]
    dr, dc = 0, 1            # east
    side, steps = 0, 0
    while len(result) < rows * cols:
        r, c = r + dr, c + dc
        steps += 1
        if 0 <= r < rows and 0 <= c < cols:
            result.append([r, c])
        if steps == side // 2 + 1:
            dr, dc = dc, -dr
            side, steps = side + 1, 0
    return result`,
      steps: [
        {
          title: "Start facing east",
          body:
            "Instead of two nested step loops, track a direction vector `(dr, dc)` and how many steps the current side has lasted.\n\n`side = 0` means the first side, and `steps = 0` before moving.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dr, dc", value: "0, 1 (east)" },
                { name: "side", value: "0" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Move east to (0,1) → append",
          body:
            "`(r, c) = (0 + 0, 0 + 1) = (0, 1)` and `steps` becomes 1. The bounds `0 <= 0 < 1` and `0 <= 1 < 4` hold, so the cell is recorded.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 1" },
                { name: "bounds", value: "row yes · col yes" },
                { name: "result", value: "[[0,0],[0,1]]" },
              ],
            },
          ],
        },
        {
          title: "steps 1 = 0//2 + 1 → turn south",
          body:
            "Now the turn rule: the first side lasts `side // 2 + 1 = 0 // 2 + 1 = 1` step, and `steps` has reached 1.\n\nRotate the direction clockwise: `(dr, dc) = (dc, -dr) = (1, 0)` - south. `side` becomes 1 and `steps` resets to 0.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "side // 2 + 1", value: "0 // 2 + 1 = 1" },
                { name: "steps", value: "1" },
                { name: "turn", value: "east → south" },
                { name: "side, steps", value: "1, 0" },
              ],
            },
          ],
        },
        {
          title: "Move south to (1,1): outside",
          body:
            "`(r, c) = (0 + 1, 1 + 0) = (1, 1)`, `steps = 1`. The row check `0 <= 1 < 1` fails, so nothing is appended.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "1, 1" },
                { name: "bounds", value: "row no · col yes" },
              ],
            },
          ],
        },
        {
          title: "steps 1 = 1//2 + 1 → turn west",
          body:
            "`1 // 2 + 1 = 0 + 1 = 1 = steps`, so the south side ends after one step. Rotate to `(0, -1)` - west - with `side = 2`, `steps = 0`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "side // 2 + 1", value: "1 // 2 + 1 = 1" },
                { name: "steps", value: "1" },
                { name: "turn", value: "south → west" },
              ],
            },
          ],
        },
        {
          title: "Two steps west: both outside",
          body:
            "Move to `(1, 0)` then `(1, -1)` - row 1 fails both times. At `steps = 2`, the rule `2 // 2 + 1 = 2` fires and the walk turns north.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "visited", value: "(1,0) (1,-1) - row no" },
                { name: "2 // 2 + 1", value: "2 = steps → turn" },
                { name: "turn", value: "west → north" },
              ],
            },
          ],
        },
        {
          title: "Two steps north: both outside",
          body:
            "`(0, -1)` fails the column check, `(-1, -1)` fails both. `steps = 2` and `3 // 2 + 1 = 2`, so turn east with `side = 4`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "visited", value: "(0,-1) (-1,-1) - outside" },
                { name: "3 // 2 + 1", value: "2 = steps → turn" },
                { name: "turn", value: "north → east" },
              ],
            },
          ],
        },
        {
          title: "Three steps east: all above the grid",
          body:
            "`(-1, 0)`, `(-1, 1)`, `(-1, 2)` - every row check fails. At `steps = 3`, `4 // 2 + 1 = 3`, so turn south.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "visited", value: "row -1 - outside" },
                { name: "4 // 2 + 1", value: "3 = steps → turn" },
                { name: "turn", value: "east → south" },
              ],
            },
          ],
        },
        {
          title: "South 3: (0,2) is recorded",
          body:
            "`(0, 2)` passes both checks and is appended; `(1, 2)` and `(2, 2)` fail the row check. With `steps = 3 = 5 // 2 + 1`, the walk turns west.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[[0,0],[0,1],[0,2]]" },
                { name: "5 // 2 + 1", value: "3 = steps → turn" },
              ],
            },
          ],
        },
        {
          title: "Rings 4 and 5: still outside",
          body:
            "West 4 and north 4 are all outside; the north side ends at `4 = 7 // 2 + 1`, turning east. East 5 is outside too, and `5 = 8 // 2 + 1` turns south.\n\nEvery bounds check fails, so the recorded list still has 3 cells.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "side budget", value: "side // 2 + 1" },
                { name: "result", value: "3 cells" },
                { name: "turn", value: "east → south" },
              ],
            },
          ],
        },
        {
          title: "South 5: (0,3) is recorded → done",
          body:
            "The south leg visits `(-1, 3)` (outside) and then `(0, 3)`: `0 <= 0 < 1` and `0 <= 3 < 4` hold, so it is appended.\n\nThat is 4 of 4 cells - the while loop stops.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "visited", value: "(0,3) - row yes, col yes" },
                { name: "collected", value: "4 / 4" },
              ],
            },
          ],
        },
        {
          title: "Return the recorded cells",
          body:
            "The turn rule replaces the nested step loops with one counter. The number of moves is still the size of the spiral, O(max(rows, cols)²).",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[0,1],[0,2],[0,3]]",
              sub: "O(max(rows, cols)²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "clip-segments",
      name: "Clip each spiral segment",
      tagline: "Describe the spiral as four straight segments per ring, then keep only the part of each segment that intersects the grid.",
      time: "O(rows · cols)",
      space: "O(1) extra",
      pseudocode: [
        "result = [[r_start, c_start]]",
        "k = 1",
        "while len(result) < rows * cols:",
        "    ring = four segments of ring k   # east, south, west, north",
        "    for r1, c1, r2, c2 in ring:",
        "        if horizontal and 0 <= r1 < rows:",
        "            lo, hi = clamp(c1, c2) to [0, cols - 1]",
        "            append [r1, c] for c in lo..hi in walking order",
        "        elif vertical and 0 <= c1 < cols:",
        "            lo, hi = clamp(r1, r2) to [0, rows - 1]",
        "            append [r, c1] for r in lo..hi in walking order",
        "    k += 1",
        "return result",
      ],
      code: `def spiral_matrix_iii(rows, cols, r_start, c_start):
    result = [[r_start, c_start]]
    k = 1
    while len(result) < rows * cols:
        ring = [
            (r_start - k + 1, c_start - k + 2, r_start - k + 1, c_start + k),  # east
            (r_start - k + 2, c_start + k, r_start + k, c_start + k),          # south
            (r_start + k, c_start + k - 1, r_start + k, c_start - k),          # west
            (r_start + k - 1, c_start - k, r_start - k, c_start - k),          # north
        ]
        for r1, c1, r2, c2 in ring:
            if r1 == r2 and 0 <= r1 < rows:
                step = 1 if c2 >= c1 else -1
                lo, hi = sorted((c1, c2))
                result += [[r1, c] for c in range(max(lo, 0), min(hi, cols - 1) + 1)[::step]]
            elif c1 == c2 and 0 <= c1 < cols:
                step = 1 if r2 >= r1 else -1
                lo, hi = sorted((r1, r2))
                result += [[r, c1] for r in range(max(lo, 0), min(hi, rows - 1) + 1)[::step]]
        k += 1
    return result`,
      steps: [
        {
          title: "Ring 1 has four segments",
          body:
            "The outward spiral is made of rings. Ring `k` is four straight segments - east, south, west, north - and each one can be described by its two endpoints.\n\nFor `k = 1` around `(0,0)`: east `(0,1)→(0,1)`, south `(1,1)→(1,1)`, west `(1,0)→(1,-1)`, north `(0,-1)→(-1,-1)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "east", value: "(0,1) → (0,1)" },
                { name: "south", value: "(1,1) → (1,1)" },
                { name: "west", value: "(1,0) → (1,-1)" },
                { name: "north", value: "(0,-1) → (-1,-1)" },
              ],
            },
          ],
        },
        {
          title: "East: row 0 inside, clamp columns to 1..1",
          body:
            "First test the row: `0 <= 0 < 1` is true. The segment covers columns 1 to 1, so clamp them to the grid: `lo = max(1, 0) = 1`, `hi = min(1, 3) = 1`.\n\nThe interval is not empty, so append `(0,1)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 0 in [0,1)", value: "yes" },
                { name: "columns", value: "max(1,0)=1 .. min(1,3)=1" },
                { name: "append", value: "(0,1)" },
              ],
            },
          ],
        },
        {
          title: "South: column 1 inside, but rows clamp empty",
          body:
            "The column test `0 <= 1 < 4` passes, so clip the row range 1..1 to `[0, rows-1] = [0,0]`: `lo = max(1, 0) = 1`, `hi = min(1, 0) = 0`.\n\n`lo > hi`, so the intersection is empty and nothing is appended.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "col 1 in [0,4)", value: "yes" },
                { name: "rows", value: "max(1,0)=1 .. min(1,0)=0" },
                { name: "interval 1..0", value: "empty → none" },
              ],
            },
          ],
        },
        {
          title: "West: row 1 is outside",
          body:
            "The west segment lies on row 1: `0 <= 1 < 1` is false, so the whole segment is skipped - no stepping through it at all.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "west row 1", value: "0 <= 1 < 1 no" },
                { name: "result", value: "[[0,0],[0,1]]" },
              ],
            },
          ],
        },
        {
          title: "North: column -1 is outside",
          body:
            "The north segment lies on column -1: `0 <= -1 < 4` is false, so it is skipped too. That is the point of clipping.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "north col -1", value: "0 <= -1 < 4 no" },
                { name: "result", value: "[[0,0],[0,1]]" },
              ],
            },
          ],
        },
        {
          title: "Ring 2 east: row -1 is outside",
          body:
            "For `k = 2` the east segment is `(-1, 0) → (-1, 2)`. The row check `0 <= -1 < 1` fails, so the segment contributes nothing.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "east", value: "(-1,0) → (-1,2)" },
                { name: "row -1", value: "outside → skip" },
              ],
            },
          ],
        },
        {
          title: "Ring 2 south: clamp rows to 0..0 → append (0,2)",
          body:
            "The south segment is `(0, 2) → (2, 2)`. Column 2 is inside, and clipping rows 0..2 to `[0,0]` gives `lo = max(0,0) = 0`, `hi = min(2,0) = 0`.\n\nThe intersection is exactly `(0,2)`, so append it - 3 of 4 cells.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "col 2 in [0,4)", value: "yes" },
                { name: "rows", value: "max(0,0)=0 .. min(2,0)=0" },
                { name: "append", value: "(0,2)" },
              ],
            },
          ],
        },
        {
          title: "Ring 2 west: row 2 is outside",
          body: "The west segment lies on row 2, so the row test rejects it.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [{ name: "west row 2", value: "0 <= 2 < 1 no" }],
            },
          ],
        },
        {
          title: "Ring 2 north: column -2 is outside",
          body: "The north segment lies on column -2, so the column test rejects it.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [{ name: "north col -2", value: "0 <= -2 < 4 no" }],
            },
          ],
        },
        {
          title: "Ring 3 east: row -2 is outside",
          body: "The east segment lies on row -2, so the row test rejects it immediately.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [{ name: "east row -2", value: "0 <= -2 < 1 no" }],
            },
          ],
        },
        {
          title: "Ring 3 south: clamp to 0..0 → append (0,3)",
          body:
            "The south segment is `(-1, 3) → (3, 3)`. Column 3 is inside; clipping rows -1..3 to `[0,0]` leaves exactly `(0,3)`.\n\nThat is the fourth cell - the grid is complete.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "col 3 in [0,4)", value: "yes" },
                { name: "rows", value: "max(-1,0)=0 .. min(3,0)=0" },
                { name: "collected", value: "4 / 4" },
              ],
            },
          ],
        },
        {
          title: "Return the recorded cells",
          body:
            "Only cells inside the grid are ever appended, and each ring is touched once - so the walk does O(rows · cols) useful work instead of stepping through the whole outside square.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid (1 x 4)",
              rows: [["(0,0)", "(0,1)", "(0,2)", "(0,3)"]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[0,1],[0,2],[0,3]]",
              sub: "O(rows · cols) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
