import type { Lesson } from "../../lib/types";

export const minimumKnightMoves: Lesson = {
  question: 1197,
  statement:
    "A knight starts at `(0, 0)` on an infinite chessboard and moves in an L-shape: two squares along one axis, then one square along the other. Given `x` and `y`, return the minimum number of moves needed to reach `(x, y)`.",
  example: {
    input: "x = 5, y = 5",
    output: "4",
    explanation: "(0,0) → (2,1) → (4,2) → (6,3) → (5,5): four moves, and no three-move route exists.",
  },
  tags: ["Breadth-First Search", "Math", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-bfs",
      name: "Plain BFS",
      tagline: "Explore the board ring by ring - the first time the target leaves the queue, its distance is minimal.",
      time: "O(d²), d = max(|x|, |y|)",
      space: "O(d²)",
      pseudocode: [
        "dist = {(0, 0): 0}",
        "queue = [(0, 0)]",
        "while queue:",
        "    cx, cy = queue.pop(0)",
        "    if (cx, cy) == (x, y):",
        "        return dist[(cx, cy)]",
        "    for dx, dy in MOVES:",
        "        nxt = (cx + dx, cy + dy)",
        "        if nxt not in dist:",
        "            dist[nxt] = dist[(cx, cy)] + 1",
        "            queue.append(nxt)",
      ],
      code: `from collections import deque

MOVES = ((1, 2), (2, 1), (-1, 2), (-2, 1),
         (1, -2), (2, -1), (-1, -2), (-2, -1))

def min_knight_moves(x, y):
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        cx, cy = queue.popleft()
        if (cx, cy) == (x, y):
            return dist[(cx, cy)]
        for dx, dy in MOVES:
            nxt = (cx + dx, cy + dy)
            if nxt not in dist:
                dist[nxt] = dist[(cx, cy)] + 1
                queue.append(nxt)`,
      steps: [
        {
          title: "Start at (0,0) with distance 0",
          body:
            "Every square of the board is a node and every knight move is an edge of weight 1. BFS then gives shortest paths: the first time a square is seen is the fewest moves to reach it.\n\n`dist` maps a square to its distance, seeded with the origin, and the queue holds the squares waiting to be expanded.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "(0, 0)", value: "0" }] },
            { kind: "array", label: "queue", values: ["(0, 0)"], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "(5, 5)" },
                { name: "moves", value: "8 directions" },
              ],
            },
          ],
        },
        {
          title: "Expand (0,0): eight moves",
          body:
            "A knight jumps `(±1, ±2)` or `(±2, ±1)` - the eight dots around the center. For each neighbour, compute its distance before doing anything else: `dist = dist[(0, 0)] + 1 = 1`.\n\nThat single addition is the whole bookkeeping: one more move than the square we came from.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board around (0,0)",
              rows: [
                ["·", "o", "·", "o", "·"],
                ["o", "·", "·", "·", "o"],
                ["·", "·", "K", "·", "·"],
                ["o", "·", "·", "·", "o"],
                ["·", "o", "·", "o", "·"],
              ],
              states: {
                "2,2": "active",
                "0,1": "found",
                "0,3": "found",
                "1,0": "found",
                "1,4": "found",
                "3,0": "found",
                "3,4": "found",
                "4,1": "found",
                "4,3": "found",
              },
              caption: "K = knight · o = one move away · columns x = -2..2, rows y = 2..-2",
            },
            { kind: "calc", left: "dist[(0, 0)]", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Queue: eight squares at distance 1",
          body:
            "All eight neighbours are new, so all eight enter the queue at distance 1 - and the origin has been popped for good.\n\nFrom here the queue is processed front to back, which is exactly what keeps distances nondecreasing.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0, 0)", value: "0", state: "muted" },
                { key: "(1, 2)", value: "1" },
                { key: "(2, 1)", value: "1" },
                { key: "(-1, 2)", value: "1" },
                { key: "(-2, 1)", value: "1" },
                { key: "(1, -2)", value: "1" },
                { key: "(2, -1)", value: "1" },
                { key: "(-1, -2)", value: "1" },
                { key: "(-2, -1)", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(1, 2)", "(2, 1)", "(-1, 2)", "(-2, 1)", "(1, -2)", "(2, -1)", "(-1, -2)", "(-2, -1)"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop (1,2): the next ring is 2",
          body:
            "Take the front, `(1, 2)`. Its eight neighbours are `(2,4)`, `(3,3)`, `(0,4)`, `(-1,3)`, `(2,0)`, `(3,1)`, `(0,0)` and `(-1,1)`.\n\nThe origin is already known, so seven are new. Before enqueueing each: `dist = dist[(1, 2)] + 1 = 2`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "dist (excerpt)",
              entries: [
                { key: "(0, 0)", value: "0", state: "muted" },
                { key: "(1, 2)", value: "1", state: "active" },
                { key: "(2, 4)", value: "2", state: "new" },
                { key: "(3, 3)", value: "2", state: "new" },
                { key: "(0, 4)", value: "2", state: "new" },
                { key: "(-1, 3)", value: "2", state: "new" },
                { key: "(2, 0)", value: "2", state: "new" },
                { key: "(3, 1)", value: "2", state: "new" },
                { key: "(-1, 1)", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "dist[(1, 2)]", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "The guard keeps (3,3) at 2",
          body:
            "Next pop `(2, 1)`. One of its neighbours is `(3, 3)`, already recorded at distance 2 by the previous step.\n\nThe test `(3, 3) not in dist` is false, so nothing happens. Overwriting it with another 2 would not help - and BFS can never find a shorter path later.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "pop", value: "(2, 1)" },
                { name: "nxt", value: "(3, 3)" },
                { name: "stored", value: "2" },
                { name: "candidate", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "True",
              verdictText: "already known - skip",
            },
          ],
        },
        {
          title: "Level 3 reaches (5,5)",
          body:
            "Distance-3 squares are expanded next. From `(4, 3)` - three moves out - the jump `(1, 2)` lands exactly on `(5, 5)`, which is new: `dist = 3 + 1 = 4`.\n\n`(6, 3)` is also three moves away and reaches the target with `(-1, 2)`: several shortest parents, one distance.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "dist (excerpt)",
              entries: [
                { key: "(4, 3)", value: "3", state: "active" },
                { key: "(6, 3)", value: "3", state: "active" },
                { key: "(5, 5)", value: "4", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "dist[(4, 3)]",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "first visit → shortest",
            },
          ],
        },
        {
          title: "Pop (5,5) → return 4",
          body:
            "When `(5, 5)` reaches the front, the target test is true and its stored distance comes back: `4`. Anything shorter would have been popped earlier - that is the BFS guarantee.\n\nBut the queue held hundreds of squares on the way: the frontier grew 1 → 8 → 32 → 68 → 96. The next approaches stop paying for all of that.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "minimum knight moves" },
          ],
        },
      ],
    },
    {
      id: "symmetry-bfs",
      name: "BFS with symmetry + box",
      tagline: "Fold the target into one octant and search a small box around it instead of the whole plane.",
      time: "O(x·y) after folding",
      space: "O(x·y)",
      pseudocode: [
        "x, y = abs(x), abs(y)",
        "if x < y: swap x, y            # fold onto the diagonal",
        "dist = {(0, 0): 0}",
        "queue = [(0, 0)]",
        "while queue:",
        "    cx, cy = queue.pop(0)",
        "    if (cx, cy) == (x, y):",
        "        return dist[(cx, cy)]",
        "    for dx, dy in MOVES:",
        "        nx, ny = cx + dx, cy + dy",
        "        if nx < -2 or ny < -2 or nx > x+2 or ny > y+2:",
        "            continue            # outside the box",
        "        if (nx, ny) not in dist:",
        "            dist[(nx, ny)] = dist[(cx, cy)] + 1",
        "            queue.append((nx, ny))",
      ],
      code: `from collections import deque

def min_knight_moves(x, y):
    x, y = abs(x), abs(y)
    if x < y:
        x, y = y, x
    moves = ((1, 2), (2, 1), (-1, 2), (-2, 1),
             (1, -2), (2, -1), (-1, -2), (-2, -1))
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        cx, cy = queue.popleft()
        if (cx, cy) == (x, y):
            return dist[(cx, cy)]
        for dx, dy in moves:
            nx, ny = cx + dx, cy + dy
            if nx < -2 or ny < -2 or nx > x + 2 or ny > y + 2:
                continue
            if (nx, ny) not in dist:
                dist[(nx, ny)] = dist[(cx, cy)] + 1
                queue.append((nx, ny))`,
      steps: [
        {
          title: "Only |x| and |y| matter",
          body:
            "Reflecting the board across an axis changes nothing about the number of moves, so `abs` folds all four quadrants into the first: `(5, -5)` and `(-5, 5)` become `(5, 5)`.\n\nThe trace target `(5, 5)` is already in the folded corner - `(-3, 5)` would become `(3, 5)`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "folded board (x,y)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "T", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "5,5": "active" },
              caption: "row = y, column = x · T = target (5,5)",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "y", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Sort the pair: x ≥ y",
          body:
            "Swapping is legal too - `(3, 5)` and `(5, 3)` are mirror images across the diagonal - so we force `x >= y`. The target now sits on or below the diagonal, and the box can be widest along x.\n\n`(5, 5)` is unchanged again: it is exactly on the diagonal.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "folded board (x,y)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "T", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "5,5": "active", "0,0": "muted", "1,1": "muted", "2,2": "muted", "3,3": "muted", "4,4": "muted", "6,6": "muted" },
              caption: "the diagonal y = x · everything above it is a mirror",
            },
            { kind: "calc", label: "x ≥ y after swap", left: "5", op: "≥", right: "5", result: "True" },
          ],
        },
        {
          title: "Search box: [-2..7] × [-2..7]",
          body:
            "Instead of the infinite plane, explore only a box that sticks out 2 squares beyond the target: `[-2 .. x+2] × [-2 .. y+2]`, here `[-2 .. 7]` on both axes - 100 cells.\n\nWhy the margin? A shortest route sometimes steps just outside the target: `(1, 1)` is 2 moves away, and one of its routes passes through `(2, -1)`. Two squares of slack is enough; anything further is cut with `continue`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "box bounds",
              left: "5",
              op: "+",
              right: "2",
              result: "7",
              verdictText: "upper bound · lower bound -2",
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[-2..7] × [-2..7]" },
                { name: "cells", value: "10 × 10 = 100" },
              ],
            },
          ],
        },
        {
          title: "Level 1: (1,2) and (2,1)",
          body:
            "Expanding the origin gives its eight neighbours at distance 1. In the folded quadrant they are just two cells - `(1, 2)` and `(2, 1)` - and the other six are their reflections: `dist[(1, 2)] = dist[(0, 0)] + 1 = 1`.\n\nThe grid shows every known distance on the 7×7 corner, unknown cells as dots.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, "·", "·", "·", "·", "·", "·"],
                ["·", "·", 1, "·", "·", "·", "·"],
                ["·", 1, "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "0,0": "visited", "1,2": "found", "2,1": "found" },
              caption: "row = y, column = x",
            },
            { kind: "calc", left: "dist[(0, 0)]", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Level 2: ten more cells",
          body:
            "Every distance-1 cell expands to distance 2. In the quadrant that fills ten cells, including `(1, 1)`, `(3, 3)` and `(4, 2)` - for example `dist[(4, 2)] = dist[(2, 1)] + 1 = 2`.\n\nThe wave is symmetric, so the grid shows one octant of it. The box keeps the whole explored area at 100 cells - here it filled 90; plain BFS had already touched 205 by the same distance.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, "·", 2, "·", 2, "·", "·"],
                ["·", 2, 1, 2, "·", "·", "·"],
                [2, 1, "·", "·", 2, "·", "·"],
                ["·", 2, "·", 2, "·", "·", "·"],
                [2, "·", 2, "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: {
                "0,2": "active",
                "0,4": "active",
                "1,1": "active",
                "1,3": "active",
                "2,0": "active",
                "2,4": "active",
                "3,1": "active",
                "3,3": "active",
                "4,0": "active",
                "4,2": "active",
              },
              caption: "row = y, column = x · highlighted = the new ring",
            },
            { kind: "calc", left: "dist[(2, 1)]", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Level 3: the ring before the target",
          body:
            "One more expansion fills distance 3 - including `(4, 3)`, `(5, 4)` and `(6, 3)`, the last ring around `(5, 5)`.\n\n`dist[(4, 3)] = dist[(2, 4)] + 1 = 3`: `(2, 4)` was a 2 and `(4, 3)` is the move `(2, -1)` away.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 2, 3, 2, 3, "·"],
                [3, 2, 1, 2, 3, "·", 3],
                [2, 1, "·", 3, 2, 3, "·"],
                [3, 2, 3, 2, 3, "·", 3],
                [2, 3, 2, 3, "·", 3, "·"],
                [3, "·", 3, "·", 3, "·", "·"],
                ["·", 3, "·", 3, "·", "·", "·"],
              ],
              states: { "3,4": "active", "3,6": "active", "4,5": "active" },
              caption: "row = y, column = x · highlighted = the ring at distance 3 around the target",
            },
            { kind: "calc", left: "dist[(2, 4)]", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Level 4: (5,5) is reached",
          body:
            "From `(4, 3)` the move `(1, 2)` lands on `(5, 5)`: `dist[(5, 5)] = 3 + 1 = 4`. BFS pops in distance order, so this is the minimum - no shorter route exists.\n\nThe box did the pruning: nothing outside `[-2..7]` was ever enqueued.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 2, 3, 2, 3, 4],
                [3, 2, 1, 2, 3, 4, 3],
                [2, 1, 4, 3, 2, 3, 4],
                [3, 2, 3, 2, 3, 4, 3],
                [2, 3, 2, 3, 4, 3, 4],
                [3, 4, 3, 4, 3, 4, "·"],
                [4, 3, 4, 3, 4, "·", 4],
              ],
              states: { "5,5": "found", "3,4": "visited", "3,6": "visited" },
              caption: "row = y, column = x · dots = distance greater than 4",
            },
            {
              kind: "calc",
              left: "dist[(4, 3)]",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "reached the target",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The target is popped and its distance returned: `4`. Same answer as plain BFS, but the search never left a 10×10 box - and after folding, one box serves all four quadrants.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "folded box search · O(x·y) states" },
          ],
        },
      ],
    },
    {
      id: "math-formula",
      name: "Closed-form math",
      tagline: "The distance table repeats with period 3 near the diagonal and 4 away from it - so compute it in O(1).",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "x, y = abs(x), abs(y)",
        "if x < y: swap x, y            # now x >= y >= 0",
        "special = {(1, 0): 3, (2, 2): 4}",
        "if (x, y) in special:",
        "    return special[(x, y)]",
        "k = x - y",
        "if y > k:                     # 2y > x",
        "    return k - 2 * ((k - y) // 3)",
        "return k - 2 * ((k - y) // 4)",
      ],
      code: `def min_knight_moves(x, y):
    x, y = abs(x), abs(y)
    if x < y:
        x, y = y, x
    special = {(1, 0): 3, (2, 2): 4}
    if (x, y) in special:
        return special[(x, y)]
    k = x - y
    if y > k:
        return k - 2 * ((k - y) // 3)
    return k - 2 * ((k - y) // 4)`,
      steps: [
        {
          title: "Fold: x = 5, y = 5",
          body:
            "Same normalization as before: `abs`, then swap so `x >= y >= 0`. `(5, 5)` is already canonical, sitting exactly on the diagonal.\n\nEverything below assumes this octant - the reflections cost nothing.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "folded board (x,y)",
              rows: [
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·", "T", "·"],
                ["·", "·", "·", "·", "·", "·", "·"],
              ],
              states: { "5,5": "active", "0,0": "muted", "1,1": "muted", "2,2": "muted", "3,3": "muted", "4,4": "muted", "6,6": "muted" },
              caption: "row = y, column = x · T = target on the diagonal y = x",
            },
          ],
        },
        {
          title: "Special cases? No",
          body:
            "Two cells break the pattern: `(1, 0)` needs 3 moves (not 2) and `(2, 2)` needs 4 (not 2). They are answered from a tiny lookup before any arithmetic.\n\n`(5, 5)` is not in the table - continue.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "special",
              entries: [
                { key: "(1, 0)", value: "3" },
                { key: "(2, 2)", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "(5, 5)" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = x − y = 0",
          body:
            "`k` is how far the target lies past the diagonal `y = x`. Here `k = 5 - 5 = 0`: exactly on it.\n\nThe two branches below are really about how `y` compares with `k`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "y", value: "5" },
                { name: "k", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "5 > 0 → period-3 branch",
          body:
            "Two regimes repeat forever: close to the diagonal (`y > k`, i.e. `2y > x`) the count grows by 2 every 3 steps; far from it (`2y <= x`) by 2 every 4 steps.\n\n`5 > 0` is true, so this target takes the period-3 formula.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "y > k", left: "5", op: ">", right: "0", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "branch", value: "period 3", state: "found" },
                { name: "formula", value: "k − 2·((k − y) // 3)" },
              ],
            },
          ],
        },
        {
          title: "(0 − 5) // 3 = −2, not −1",
          body:
            "`(k - y) // 3` counts how many full periods fit - and it is negative here because `y` overshoots `k`. Python's `//` floors toward minus infinity: `-5 // 3 = -2`.\n\nTruncating division (C, Java) would give `-1` and the formula would return `2` - the wrong answer.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "0 - 5",
              op: "//",
              right: "3",
              result: "-2",
              verdictText: "floor(-1.67) = -2",
            },
          ],
        },
        {
          title: "k − 2·(−2) = 4",
          body:
            "Each period removes 2 moves from `k`: `0 - 2 × (-2) = 0 + 4 = 4`.\n\nSo the closed form says four moves for `(5, 5)` - the same number BFS found, without touching a single board cell.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "2 × (−2)", result: "4" },
          ],
        },
        {
          title: "Return 4",
          body:
            "Cross-check against the distance grid: `(5, 5)` is 4 there too. The formula is exact for every target, with the two special cells handled by the lookup.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
