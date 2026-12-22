import type { CellState, Lesson } from "../../lib/types";

/** Mock 8x8 sea. Row 0 is y = 7 and row 7 is y = 0; ships sit at the listed (x, y) points. */
const SIZE = 8;
const SHIPS: [number, number][] = [
  [1, 1],
  [2, 2],
  [3, 3],
  [5, 5],
];

const seaRows: string[][] = Array.from({ length: SIZE }, (_, r) =>
  Array.from({ length: SIZE }, (_, c) => (SHIPS.some(([x, y]) => x === c && y === SIZE - 1 - r) ? "S" : "·")),
);

interface Query {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  state: CellState;
}

/** Mark query rectangles on the mock sea; every cell outside them is muted. */
const seaStates = (rects: Query[]): Record<string, CellState> => {
  const out: Record<string, CellState> = {};
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const y = SIZE - 1 - r;
      const hit = [...rects].reverse().find((q) => c >= q.x0 && c <= q.x1 && y >= q.y0 && y <= q.y1);
      if (SHIPS.some(([x, sy]) => x === c && sy === y)) {
        out[`${r},${c}`] = hit ? "found" : "out";
      } else {
        out[`${r},${c}`] = hit ? hit.state : "muted";
      }
    }
  }
  return out;
};

const rect = (x0: number, y0: number, x1: number, y1: number, state: CellState = "active"): Query => ({
  x0,
  y0,
  x1,
  y1,
  state,
});

const CAPTION = "mock 8×8 sea · x = 0→7 left to right · y = 7 at the top down to 0 · S = ship";

export const numberOfShipsInARectangle: Lesson = {
  question: 1274,
  statement:
    "Count the ships inside the rectangle between `bottomLeft` and `topRight`. This is an interactive problem: the sea is hidden and the only question you may ask is `sea.hasShips(topRight, bottomLeft)` - does that rectangle contain at least one ship? There are at most 10 ships on a grid of up to 1000×1000 and at most 400 questions, so you must prune whole regions instead of probing cells.",
  example: {
    input: "ships = [[1,1],[2,2],[3,3],[5,5]], topRight = [4,4], bottomLeft = [0,0]",
    output: "3",
    explanation: "Ships (1,1), (2,2) and (3,3) lie inside [0,0]..[4,4]; (5,5) is outside the rectangle.",
  },
  tags: ["Divide and Conquer", "Recursion", "Interactive"],
  approaches: [
    {
      id: "cell-scan",
      name: "Scan every cell",
      tagline: "Ask hasShips about each cell of the rectangle - exact, but one call per cell.",
      time: "O(m·n) calls",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for x from bottomLeft.x to topRight.x:",
        "    for y from bottomLeft.y to topRight.y:",
        "        if sea.hasShips((x, y), (x, y)):",
        "            count += 1",
        "return count",
      ],
      code: `def count_ships(sea, topRight, bottomLeft):
    count = 0
    for x in range(bottomLeft.x, topRight.x + 1):
        for y in range(bottomLeft.y, topRight.y + 1):
            if sea.hasShips(Point(x, y), Point(x, y)):
                count += 1
    return count`,
      steps: [
        {
          title: "Probe one cell: (0, 0)",
          body:
            "`hasShips` takes a rectangle, and a single cell is the rectangle whose two corners are the same point: `hasShips((0, 0), (0, 0))` asks “is there a ship at (0, 0)?”. (`Point` is the API's `(x, y)` pair type.)\n\nThe answer is False - `count` stays 0 and the scan moves on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 0, 0)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((0,0),(0,0))", value: "False", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First hit at (1, 1)",
          body:
            "The loops reach x = 1, y = 1 - and this probe returns True. The body runs `count += 1`, so `count` becomes 1.\n\nOne True per ship cell makes the count exact.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(1, 1, 1, 1)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((1,1),(1,1))", value: "True", state: "found" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second ship: (2, 2)",
          body:
            "Scanning x-then-y, the next hit is (2, 2): `count` becomes 2.\n\nEach cell is probed exactly once, so two ships means exactly two Trues.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(2, 2, 2, 2)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((2,2),(2,2))", value: "True", state: "found" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Third ship: (3, 3)",
          body:
            "One more True at (3, 3) → `count` = 3. Note that (5, 5) is never asked about: it lies outside [0,0]..[4,4], and the loops only visit cells of the given rectangle.\n\nThe remaining cells of the rectangle are water, so the count will not change again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(3, 3, 3, 3)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((3,3),(3,3))", value: "True", state: "found" },
                { name: "count", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 3 - and the bill",
          body:
            "The loops end after 5 × 5 = **25** cells and every cell cost one hasShips call. The answer is 3.\n\nA 1000×1000 sea would cost 1,000,000 calls while the problem allows only 400. Probing cells cannot scale - the next approaches ask about whole rectangles.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 4, 4)]),
              caption: CAPTION,
            },
            { kind: "answer", label: "return", value: "3", sub: "25 hasShips calls on a 5×5 rectangle" },
          ],
        },
      ],
    },
    {
      id: "half-split",
      name: "Split in half",
      tagline: "Recursively halve one dimension: ask about a half, recurse only when the answer is True.",
      time: "O(s·(log m + log n)) calls",
      space: "O(log m + log n)",
      pseudocode: [
        "def count(topRight, bottomLeft):",
        "    if not sea.hasShips(topRight, bottomLeft):",
        "        return 0",
        "    if topRight == bottomLeft:",
        "        return 1",
        "    if topRight.x > bottomLeft.x:",
        "        mid = (topRight.x + bottomLeft.x) // 2",
        "        left = count((mid, topRight.y), bottomLeft)",
        "        right = count(topRight, (mid + 1, bottomLeft.y))",
        "        return left + right",
        "    mid = (topRight.y + bottomLeft.y) // 2",
        "    lower = count((topRight.x, mid), bottomLeft)",
        "    upper = count(topRight, (bottomLeft.x, mid + 1))",
        "    return lower + upper",
      ],
      code: `def count_ships(sea, topRight, bottomLeft):
    if not sea.hasShips(topRight, bottomLeft):
        return 0
    if topRight.x == bottomLeft.x and topRight.y == bottomLeft.y:
        return 1
    if topRight.x > bottomLeft.x:
        mid = (topRight.x + bottomLeft.x) // 2
        left = count_ships(sea, Point(mid, topRight.y), bottomLeft)
        right = count_ships(sea, topRight, Point(mid + 1, bottomLeft.y))
        return left + right
    mid = (topRight.y + bottomLeft.y) // 2
    lower = count_ships(sea, Point(topRight.x, mid), bottomLeft)
    upper = count_ships(sea, topRight, Point(bottomLeft.x, mid + 1))
    return lower + upper`,
      steps: [
        {
          title: "Ask about the whole rectangle",
          body:
            "Every call starts with one question about its whole rectangle: `hasShips((4, 4), (0, 0))` → True. Ships live inside, so this region cannot be skipped.\n\nTrue does not reveal **how many** - only that splitting is worth it.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 4, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((4,4),(0,0))", value: "True", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count((4,4), (0,0))", args: "whole rectangle", state: "active" }],
            },
          ],
        },
        {
          title: "Halve the x-range: mid = 2",
          body:
            "The rectangle is not a single cell and its width is 4, so line 6 splits along x: `mid = (4 + 0) // 2 = 2`.\n\nLeft half x ∈ [0, 2], right half x ∈ [3, 4] - both keep the full y-range.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 2, 4), rect(3, 0, 4, 4, "compare")]),
              caption: CAPTION,
            },
            { kind: "calc", label: "mid_x", left: "(4 + 0)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Left half → True",
          body:
            "Query the left half: `hasShips((2, 4), (0, 0))` → True - at least one ship is inside (the matrix shows which ones). So the left recursive call runs.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 2, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((2,4),(0,0))", value: "True", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count((2,4), (0,0))", args: "left half", state: "active" },
                { name: "count((4,4), (0,0))", args: "waiting on both halves", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right half → True",
          body:
            "`hasShips((4, 4), (3, 0))` → True as well. Both halves contain a ship, so both recursive calls run and their results will be added on line 10.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 2, 4), rect(3, 0, 4, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "left hasShips", value: "True", state: "found" },
                { name: "right hasShips", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Inside the left half: mid = 1",
          body:
            "The call on [0..2]×[0..4] repeats the routine: width 2 > 0 → `mid = (2 + 0) // 2 = 1`.\n\nThe halves are now x ∈ [0, 1] and x ∈ [2, 2].",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 1, 4), rect(2, 0, 2, 4, "compare")]),
              caption: CAPTION,
            },
            { kind: "calc", label: "mid_x", left: "(2 + 0)", op: "//", right: "2", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count((2,4), (0,0))", args: "splitting", state: "active" },
                { name: "count((4,4), (0,0))", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left-left half → True",
          body:
            "`hasShips((1, 4), (0, 0))` → True - (1, 1) is inside. Recurse again with width 1.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 1, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((1,4),(0,0))", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "The column [2..2] → True",
          body:
            "`hasShips((2, 4), (2, 0))` → True - (2, 2) is inside. This half is one column wide, so the next split has to be along y.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 1, 4), rect(2, 0, 2, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((2,4),(2,0))", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Column split: mid_y = 2",
          body:
            "x is already a single value, so line 11 halves y: `mid_y = (4 + 0) // 2 = 2`.\n\nLower part y ∈ [0, 2], upper part y ∈ [3, 4].",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(2, 0, 2, 2), rect(2, 3, 2, 4, "compare")]),
              caption: CAPTION,
            },
            { kind: "calc", label: "mid_y", left: "(4 + 0)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Lower part → True",
          body:
            "`hasShips((2, 2), (2, 0))` → True - (2, 2) sits exactly on the boundary y = 2. Boundaries are included in the rectangle, so the ship counts as inside.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(2, 0, 2, 2)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((2,2),(2,0))", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Upper part → False → prune",
          body:
            "`hasShips((2, 4), (2, 3))` → False. No ship has y ≥ 3 in this column, so the whole upper rectangle is thrown away without looking at any cell.\n\nThat is the payoff of the approach: one False deletes an entire region.",
          pseudoLine: 13,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why pruning is safe",
            text: "hasShips answers “any ship inside?”. False means every sub-rectangle is empty too, so no split of it could ever return a ship.",
          },
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(2, 0, 2, 2), rect(2, 3, 2, 4, "out")]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((2,4),(2,3))", value: "False", state: "muted" },
                { name: "calls into that region", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Halve until a single cell",
          body:
            "Inside [2..2]×[0..2]: `mid_y = 1` → `hasShips((2, 1), (2, 0))` is False, and `hasShips((2, 2), (2, 2))` is True - a single cell, so that branch returns 1.\n\nEvery other branch repeats the same halving: True splits, False disappears, until a single cell is counted. Total for the mock sea: **3**.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(2, 0, 2, 1, "out"), rect(2, 2, 2, 2)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "[2..2]×[0..1]", value: "False → prune", state: "muted" },
                { name: "[2..2]×[2..2]", value: "True → single cell → 1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(s·(log m + log n)) hasShips calls" },
          ],
        },
      ],
    },
    {
      id: "quad-tree",
      name: "Quad-tree",
      tagline: "Halve both dimensions at once into four quadrants and prune empty ones.",
      time: "O(s·log(m·n)) calls",
      space: "O(log(m·n))",
      pseudocode: [
        "def count(topRight, bottomLeft):",
        "    if not sea.hasShips(topRight, bottomLeft):",
        "        return 0",
        "    if topRight == bottomLeft:",
        "        return 1",
        "    mid_x = (topRight.x + bottomLeft.x) // 2",
        "    mid_y = (topRight.y + bottomLeft.y) // 2",
        "    return count(topRight, (mid_x + 1, mid_y + 1))               # top-right",
        "         + count((mid_x, topRight.y), (bottomLeft.x, mid_y + 1))  # top-left",
        "         + count((topRight.x, mid_y), (mid_x + 1, bottomLeft.y))  # bottom-right",
        "         + count((mid_x, mid_y), bottomLeft)                      # bottom-left",
      ],
      code: `def count_ships(sea, topRight, bottomLeft):
    if not sea.hasShips(topRight, bottomLeft):
        return 0
    if topRight.x == bottomLeft.x and topRight.y == bottomLeft.y:
        return 1
    mid_x = (topRight.x + bottomLeft.x) // 2
    mid_y = (topRight.y + bottomLeft.y) // 2
    return (count_ships(sea, topRight, Point(mid_x + 1, mid_y + 1)) +
            count_ships(sea, Point(mid_x, topRight.y), Point(bottomLeft.x, mid_y + 1)) +
            count_ships(sea, Point(topRight.x, mid_y), Point(mid_x + 1, bottomLeft.y)) +
            count_ships(sea, Point(mid_x, mid_y), bottomLeft))`,
      steps: [
        {
          title: "The root question",
          body:
            "`hasShips((4, 4), (0, 0))` → True: at least one ship is in the whole rectangle, so we cannot prune it.\n\nTrue only earns a split - the number of ships is still unknown.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(0, 0, 4, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((4,4),(0,0))", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Split at (2, 2)",
          body:
            "Line 6 computes `mid_x = (4 + 0) // 2 = 2`, line 7 computes `mid_y = (4 + 0) // 2 = 2`. The rectangle becomes four quadrants:\n\ntop-right [3..4]×[3..4] · top-left [0..2]×[3..4] · bottom-right [3..4]×[0..2] · bottom-left [0..2]×[0..2].",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([
                rect(3, 3, 4, 4),
                rect(0, 3, 2, 4, "compare"),
                rect(3, 0, 4, 2, "visited"),
                rect(0, 0, 2, 2, "active"),
              ]),
              caption: "the four quadrants, each shaded differently · x → right, y ↑ up · S = ship",
            },
            {
              kind: "vars",
              items: [
                { name: "mid_x", value: "2" },
                { name: "mid_y", value: "2" },
                { name: "quadrants", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Top-right → True",
          body:
            "First recursive call (line 8): `hasShips((4, 4), (3, 3))` → True. (3, 3) is inside, so this quadrant is kept and split further.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(3, 3, 4, 4)]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((4,4),(3,3))", value: "True", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count([3..4]×[3..4])", args: "top-right", state: "active" },
                { name: "count([0..4]×[0..4])", args: "on line 8", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Top-left → False → prune",
          body:
            "Second call (line 9): `hasShips((2, 4), (0, 3))` → False. Nothing is there, so this quadrant returns 0 immediately - no cell of it is ever examined.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(3, 3, 4, 4), rect(0, 3, 2, 4, "out")]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((2,4),(0,3))", value: "False", state: "muted" },
                { name: "top-left returns", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bottom-right → False → prune",
          body:
            "Third call (line 10): `hasShips((4, 2), (3, 0))` → False → returns 0 as well. Two of the four quadrants are gone after two questions.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([rect(3, 3, 4, 4), rect(0, 3, 2, 4, "out"), rect(3, 0, 4, 2, "out")]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "hasShips((4,2),(3,0))", value: "False", state: "muted" },
                { name: "bottom-right returns", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Bottom-left → True",
          body:
            "Fourth call (line 11): `hasShips((2, 2), (0, 0))` → True - (1, 1) and (2, 2) are in there.\n\nSo the root splits the work into one empty top-left, one empty bottom-right, and two quadrants that must be split again.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([
                rect(3, 3, 4, 4),
                rect(0, 3, 2, 4, "out"),
                rect(3, 0, 4, 2, "out"),
                rect(0, 0, 2, 2),
              ]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              items: [{ name: "hasShips((2,2),(0,0))", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Resolve the top-right quadrant",
          body:
            "Splitting [3..4]×[3..4] at (3, 3) gives four single cells. The four hasShips answers are listed on the right: only the bottom-left one is True.\n\nA True on a single cell means exactly one ship there → this branch returns **1**.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([
                rect(4, 4, 4, 4, "out"),
                rect(3, 4, 3, 4, "out"),
                rect(4, 3, 4, 3, "out"),
                rect(3, 3, 3, 3),
              ]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              label: "four questions",
              items: [
                { name: "[4..4]×[4..4]", value: "False", state: "muted" },
                { name: "[3..3]×[4..4]", value: "False", state: "muted" },
                { name: "[4..4]×[3..3]", value: "False", state: "muted" },
                { name: "[3..3]×[3..3]", value: "True → 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Split the bottom-left quadrant",
          body:
            "Now [0..2]×[0..2]: `mid_x = (2 + 0) // 2 = 1`, `mid_y = (2 + 0) // 2 = 1`. Again four quadrants, each 2×2 or smaller:\n\ntop-right [2..2]×[2..2] · top-left [0..1]×[2..2] · bottom-right [2..2]×[0..1] · bottom-left [0..1]×[0..1].",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([
                rect(2, 2, 2, 2),
                rect(0, 2, 1, 2, "compare"),
                rect(2, 0, 2, 1, "visited"),
                rect(0, 0, 1, 1),
              ]),
              caption: CAPTION,
            },
            { kind: "calc", label: "mid_x = mid_y", left: "(2 + 0)", op: "//", right: "2", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count([0..2]×[0..2])", args: "bottom-left", state: "active" },
                { name: "count([0..4]×[0..4])", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Two of four survive",
          body:
            "The four answers: [2..2]×[2..2] → True, [0..1]×[2..2] → False, [2..2]×[0..1] → False, [0..1]×[0..1] → True.\n\n[2..2]×[2..2] is already a single cell → **1**. [0..1]×[0..1] still has to split.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([
                rect(2, 2, 2, 2),
                rect(0, 2, 1, 2, "out"),
                rect(2, 0, 2, 1, "out"),
                rect(0, 0, 1, 1),
              ]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              label: "four questions",
              items: [
                { name: "[2..2]×[2..2]", value: "True → single cell → 1", state: "found" },
                { name: "[0..1]×[2..2]", value: "False", state: "muted" },
                { name: "[2..2]×[0..1]", value: "False", state: "muted" },
                { name: "[0..1]×[0..1]", value: "True → split", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The last 2×2 block",
          body:
            "[0..1]×[0..1] splits at (0, 0) into four single cells: [1..1]×[1..1] → True, the other three → False. One more ship → **1**.\n\nEvery branch has now bottomed out: 1 + 1 + 1 = 3 ships, found with 17 hasShips calls.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sea",
              rows: seaRows,
              states: seaStates([
                rect(1, 1, 1, 1),
                rect(0, 1, 0, 1, "out"),
                rect(1, 0, 1, 0, "out"),
                rect(0, 0, 0, 0, "out"),
              ]),
              caption: CAPTION,
            },
            {
              kind: "vars",
              label: "four questions",
              items: [
                { name: "[1..1]×[1..1]", value: "True → 1", state: "found" },
                { name: "[0..0]×[1..1]", value: "False", state: "muted" },
                { name: "[1..1]×[0..0]", value: "False", state: "muted" },
                { name: "[0..0]×[0..0]", value: "False", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "quad-tree · 17 hasShips calls · O(s·log(m·n))" },
          ],
        },
      ],
    },
  ],
};
