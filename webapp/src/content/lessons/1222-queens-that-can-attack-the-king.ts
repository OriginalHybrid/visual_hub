import type { Lesson } from "../../lib/types";

export const queensThatCanAttackTheKing: Lesson = {
  question: 1222,
  statement:
    "On an 8 × 8 chessboard there is one white king and several black queens, given as `queens[i] = [x, y]` (row `x`, column `y`) and `king = [x, y]`. Return every queen that can attack the king directly - same row, column or diagonal, with no other piece in between.",
  example: {
    input: "queens = [[0,1],[1,0],[4,0],[0,4],[3,3],[2,4]], king = [0,0]",
    output: "[[0,1],[1,0],[3,3]]",
    explanation:
      "(0,1) and (1,0) are adjacent on the king's row and column, (3,3) is the first queen on the main diagonal. (4,0) and (0,4) are blocked by (1,0) and (0,1); (2,4) shares no line with the king.",
  },
  tags: ["Array", "Matrix", "Simulation"],
  approaches: [
    {
      id: "line-of-sight",
      name: "Walk every line of sight",
      tagline: "For each queen, step from the king toward it and check whether another queen stands in the way.",
      time: "O(q · d)",
      space: "O(q)",
      pseudocode: [
        "result = []",
        "queen_set = set(queens)",
        "for q in queens:",
        "    dr, dc = q - king",
        "    if not (dr == 0 or dc == 0 or |dr| == |dc|): continue",
        "    blocked = False",
        "    step = (sign(dr), sign(dc))",
        "    cell = king + step",
        "    while cell != q:",
        "        if cell in queen_set: blocked = True",
        "        cell = cell + step",
        "    if not blocked: result.append(q)",
        "return result",
      ],
      code: `def queens_attack_the_king(queens, king):
    queen_set = {tuple(q) for q in queens}
    result = []
    for q in queens:
        dr, dc = q[0] - king[0], q[1] - king[1]
        if not (dr == 0 or dc == 0 or abs(dr) == abs(dc)):
            continue
        step_r = (dr > 0) - (dr < 0)
        step_c = (dc > 0) - (dc < 0)
        blocked = False
        r, c = king[0] + step_r, king[1] + step_c
        while (r, c) != (q[0], q[1]):
            if (r, c) in queen_set:
                blocked = True
            r += step_r
            c += step_c
        if not blocked:
            result.append(q)
    return result`,
      steps: [
        {
          title: "Six queens, one set",
          body:
            "A queen attacks only if it shares the king's row, column or diagonal **and** no other piece stands between them. The literal plan: handle the queens one at a time and walk from the king toward each one.\n\n`queen_set` makes every 'is there a piece on this cell?' check O(1). `result` is still empty.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: {
                "0,0": "active",
                "0,1": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "2,4": "visited",
                "3,3": "visited",
                "4,0": "visited",
              },
              caption: "row = x (down), column = y (right) · K = king, Q = queen",
            },
            {
              kind: "vars",
              items: [
                { name: "queens", value: "6" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Queen (0, 1): compute the offset",
          body:
            "Take the first queen `[0, 1]`. Offset from the king: `dr = 0 - 0 = 0`, `dc = 1 - 0 = 1`.\n\n`dr == 0` means they share a row, so this queen is on a line through the king - no `continue`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "dr", value: "0" },
                { name: "dc", value: "1" },
                { name: "on a line?", value: "row" },
              ],
            },
          ],
        },
        {
          title: "Walk: (0, 1) is the queen itself",
          body:
            "Step one cell from the king toward the queen: `(0 + 0, 0 + 1) = (0, 1)`. That is exactly where the queen sits, so the `while` loop stops before checking anything - nothing can stand between the king and an adjacent queen.\n\n`blocked` stays False, so `[0, 1]` is appended.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0, 1)" },
                { name: "loop", value: "cell == q → stop" },
                { name: "blocked", value: "False" },
                { name: "result", value: "[[0, 1]]" },
              ],
            },
          ],
        },
        {
          title: "Queen (1, 0): the column ray",
          body:
            "`dr = 1`, `dc = 0` → same column. The first cell on the way is `(1, 0)`, again the queen itself, so the walk is empty and the queen is appended: `result = [[0,1],[1,0]]`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1, 0)" },
                { name: "blocked", value: "False" },
                { name: "result", value: "[[0, 1], [1, 0]]" },
              ],
            },
          ],
        },
        {
          title: "Queen (4, 0): (1, 0) stands in the way",
          body:
            "`dr = 4`, `dc = 0` → same column again. Walk: the first cell is `(1, 0)` - and `(1, 0)` **is in `queen_set`**, so `blocked = True`. The walk still continues to `(2, 0)` and `(3, 0)`, but the verdict is sealed.\n\nBecause a queen sits between them, `(4, 0)` cannot attack the king.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "compare", "4,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1, 0)" },
                { name: "in queen_set", value: "True" },
                { name: "blocked", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Queen (0, 4): blocked by (0, 1)",
          body:
            "`dr = 0`, `dc = 4` → same row. The first cell is `(0, 1)` - a queen - so this one is blocked too. Same computation, different ray.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "compare", "0,4": "out", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0, 1)" },
                { name: "in queen_set", value: "True" },
                { name: "blocked", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Queen (3, 3): walk the diagonal",
          body:
            "`dr = 3`, `dc = 3` → `|dr| == |dc|`, a diagonal. Walk `(1, 1)`: empty. `(2, 2)`: empty. `(3, 3)`: the queen itself → stop.\n\nNo blocker was ever found, so `(3, 3)` is appended.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "1,1": "visited", "2,2": "visited", "3,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "probes", value: "(1,1) miss · (2,2) miss · (3,3) stop" },
                { name: "blocked", value: "False" },
                { name: "result", value: "[[0, 1], [1, 0], [3, 3]]" },
              ],
            },
          ],
        },
        {
          title: "Queen (2, 4): not on a line",
          body:
            "`dr = 2`, `dc = 4`: neither is 0 and `|2| != |4|`, so there is no shared row, column or diagonal. The `continue` skips the queen before any walk.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "2,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "dr", value: "2" },
                { name: "dc", value: "4" },
                { name: "on a line?", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Return three attackers",
          body:
            "Three queens survived: the two adjacent ones and the diagonal one. The other three were blocked or off-line.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: {
                "0,0": "active",
                "0,1": "found",
                "1,0": "found",
                "3,3": "found",
                "0,4": "out",
                "4,0": "out",
                "2,4": "muted",
              },
            },
            { kind: "answer", label: "return", value: "[[0, 1], [1, 0], [3, 3]]", sub: "order does not matter" },
          ],
        },
      ],
    },
    {
      id: "closest-per-direction",
      name: "Closest queen per direction",
      tagline: "One pass over the queens, keeping only the nearest one on each of the eight rays.",
      time: "O(q)",
      space: "O(1)",
      pseudocode: [
        "closest = {}",
        "for q in queens:",
        "    dr, dc = q - king",
        "    if not (dr == 0 or dc == 0 or |dr| == |dc|): continue",
        "    direction = (sign(dr), sign(dc))",
        "    dist = max(|dr|, |dc|)",
        "    if direction not in closest or dist < closest[direction]:",
        "        closest[direction] = (dist, q)",
        "return [q for dist, q in closest]",
      ],
      code: `def queens_attack_the_king(queens, king):
    closest = {}
    for q in queens:
        dr, dc = q[0] - king[0], q[1] - king[1]
        if not (dr == 0 or dc == 0 or abs(dr) == abs(dc)):
            continue
        direction = ((dr > 0) - (dr < 0), (dc > 0) - (dc < 0))
        dist = max(abs(dr), abs(dc))
        if direction not in closest or dist < closest[direction][0]:
            closest[direction] = (dist, q)
    return [q for _, q in closest.values()]`,
      steps: [
        {
          title: "One entry per ray",
          body:
            "Walking every queen repeats work: queens on the same ray all walk the same cells. Instead, summarize each queen by `(direction, distance)` - only the nearest queen per direction can attack.\n\n`closest` maps a direction to its best `(distance, queen)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: {
                "0,0": "active",
                "0,1": "muted",
                "0,4": "muted",
                "1,0": "muted",
                "2,4": "muted",
                "3,3": "muted",
                "4,0": "muted",
              },
            },
            { kind: "hash", label: "closest", entries: [], emptyHint: "no direction seen yet" },
          ],
        },
        {
          title: "Queen (0, 1): direction (0, 1), distance 1",
          body:
            "`dr = 0`, `dc = 1` → on a line. Direction is the sign pair `(0, 1)` (no row change, column grows). Distance is `max(|0|, |1|) = 1`.\n\nThe direction is new, so store it: `closest[(0, 1)] = (1, [0, 1])`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "(0, 1)" },
                { name: "dist", value: "max(|0|, |1|) = 1" },
              ],
            },
            { kind: "hash", label: "closest", entries: [{ key: "(0, 1)", value: "dist 1 · [0, 1]", state: "new" }] },
          ],
        },
        {
          title: "Queen (1, 0): direction (1, 0)",
          body:
            "`dr = 1`, `dc = 0` → direction `(1, 0)`, distance `max(1, 0) = 1`. A new direction, so it is stored.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "visited", "1,0": "active" },
            },
            {
              kind: "hash",
              label: "closest",
              entries: [
                { key: "(0, 1)", value: "dist 1 · [0, 1]" },
                { key: "(1, 0)", value: "dist 1 · [1, 0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Queen (4, 0): 4 < 1 is False",
          body:
            "Same direction `(1, 0)`, but `dist = max(4, 0) = 4`. Compare with the stored distance: `4 < 1` is False, so the entry is not replaced.\n\nThis is the whole saving - the far queen is discarded without walking three cells.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "found", "4,0": "out" },
            },
            {
              kind: "hash",
              label: "closest",
              entries: [
                { key: "(0, 1)", value: "dist 1 · [0, 1]" },
                { key: "(1, 0)", value: "dist 1 · [1, 0]", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "new distance vs stored",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "keep the closer [1, 0]",
            },
          ],
        },
        {
          title: "Queen (0, 4): 4 < 1 is False",
          body:
            "Direction `(0, 1)` again, distance `max(0, 4) = 4`. Same comparison, same outcome: `[0, 1]` stays.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found", "0,4": "out", "1,0": "found" },
            },
            {
              kind: "calc",
              label: "new distance vs stored",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "keep [0, 1]",
            },
          ],
        },
        {
          title: "Queen (3, 3): direction (1, 1)",
          body:
            "`dr = 3`, `dc = 3` → direction `(1, 1)`, distance `max(3, 3) = 3`. A new direction, so it is stored.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "3,3": "active" },
            },
            {
              kind: "hash",
              label: "closest",
              entries: [
                { key: "(0, 1)", value: "dist 1 · [0, 1]" },
                { key: "(1, 0)", value: "dist 1 · [1, 0]" },
                { key: "(1, 1)", value: "dist 3 · [3, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Queen (2, 4): reject before normalizing",
          body:
            "`dr = 2`, `dc = 4`: no zero, `|2| != |4|` → `continue`. Notice why alignment must come first: the signs of `(2, 4)` are `(1, 1)`, the same key as `(3, 3)` - normalization alone does not prove two queens share a ray.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "3,3": "found", "2,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "dr", value: "2" },
                { name: "dc", value: "4" },
                { name: "on a line?", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Return the nearest queen of each ray",
          body:
            "`closest` holds exactly three directions. Collect their queens: `[[0, 1], [1, 0], [3, 3]]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: {
                "0,0": "active",
                "0,1": "found",
                "1,0": "found",
                "3,3": "found",
                "0,4": "out",
                "4,0": "out",
                "2,4": "muted",
              },
            },
            {
              kind: "hash",
              label: "closest (final)",
              entries: [
                { key: "(0, 1)", value: "dist 1 · [0, 1]", state: "found" },
                { key: "(1, 0)", value: "dist 1 · [1, 0]", state: "found" },
                { key: "(1, 1)", value: "dist 3 · [3, 3]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[[0, 1], [1, 0], [3, 3]]", sub: "O(q) time · at most 8 entries" },
          ],
        },
      ],
    },
    {
      id: "eight-rays",
      name: "Eight rays from the king",
      tagline: "Walk outward from the king in all eight directions; the first queen on a ray is the only one that can attack.",
      time: "O(1)",
      space: "O(q)",
      pseudocode: [
        "queen_set = set(queens)",
        "result = []",
        "for dr, dc in 8 directions:",
        "    r, c = king + (dr, dc)",
        "    while (r, c) inside the board:",
        "        if (r, c) in queen_set:",
        "            result.append((r, c)); break",
        "        r, c = r + dr, c + dc",
        "return result",
      ],
      code: `DIRS = [(0, 1), (1, 0), (1, 1), (1, -1),
        (0, -1), (-1, 0), (-1, 1), (-1, -1)]
def queens_attack_the_king(queens, king):
    queen_set = {tuple(q) for q in queens}
    result = []
    for dr, dc in DIRS:
        r, c = king[0] + dr, king[1] + dc
        while 0 <= r < 8 and 0 <= c < 8:
            if (r, c) in queen_set:
                result.append([r, c])
                break
            r, c = r + dr, c + dc
    return result`,
      steps: [
        {
          title: "All queens in a set",
          body:
            "The optimal idea flips the loop: instead of visiting queens, walk outward from the king along the eight rays. The first queen met on a ray is the only attacker on it - anything behind it is shielded.\n\n`queen_set` answers 'is this cell occupied?' in O(1); `result` starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: {
                "0,0": "active",
                "0,1": "muted",
                "0,4": "muted",
                "1,0": "muted",
                "2,4": "muted",
                "3,3": "muted",
                "4,0": "muted",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "rays", value: "8" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Ray (0, 1): probe (0, 1)",
          body:
            "First ray to the right. The first cell is `(0 + 0, 0 + 1) = (0, 1)`. Check it against the set: `(0, 1)` is a queen.\n\nThe membership test comes first - the ray only stops once we know what is on the cell.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0, 1)" },
                { name: "in queen_set", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Append [0, 1], stop the ray",
          body:
            "A queen was found, so `[0, 1]` is appended and the ray `break`s - no cell behind a queen can ever attack the king.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[[0, 1]]" }] },
          ],
        },
        {
          title: "Ray (1, 0): probe (1, 0)",
          body:
            "Next ray downward: the first cell `(1, 0)` is a queen, so `[1, 0]` is appended and this ray stops too. Same two lines as the previous ray.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1, 0)" },
                { name: "in queen_set", value: "True" },
                { name: "result", value: "[[0, 1], [1, 0]]" },
              ],
            },
          ],
        },
        {
          title: "Ray (1, 1): (1, 1) and (2, 2) are empty",
          body:
            "Down-right diagonal. Probe `(1, 1)`: not in the set. Probe `(2, 2)`: not in the set either. Keep walking.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "1,1": "visited", "2,2": "visited" },
            },
            {
              kind: "vars",
              items: [{ name: "probes", value: "(1,1) miss · (2,2) miss" }],
            },
          ],
        },
        {
          title: "Ray (1, 1): (3, 3) hits",
          body:
            "Next cell `(3, 3)` - a queen. Append `[3, 3]` and break. Note that `(2, 4)` is never even probed: it is not on any ray from the king.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "1,1": "visited", "2,2": "visited", "3,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(3, 3)" },
                { name: "in queen_set", value: "True" },
                { name: "result", value: "[[0, 1], [1, 0], [3, 3]]" },
              ],
            },
          ],
        },
        {
          title: "Ray (1, -1): off the board",
          body:
            "First cell `(1, -1)`: the column is negative, so the `while` condition fails and the ray ends with no probes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active", "3,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1, -1)" },
                { name: "inside board", value: "False" },
              ],
            },
          ],
        },
        {
          title: "The four upper-left rays leave at once",
          body:
            "From the corner king, directions `(0, -1)`, `(-1, 0)`, `(-1, 1)` and `(-1, -1)` all start outside the board. Nothing to probe - the loop finishes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "rays left", value: "(0,-1) · (-1,0) · (-1,1) · (-1,-1)" },
                { name: "inside board", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Return three attackers",
          body:
            "Each ray stopped at its first queen. There are only 8 rays and at most 7 cells per ray, so at most 56 cells are ever probed - O(1) on a fixed board. This is the reference solution.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["K", "Q", ".", ".", "Q", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", "Q", ".", ".", "."],
                [".", ".", ".", "Q", ".", ".", ".", "."],
                ["Q", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
                [".", ".", ".", ".", ".", ".", ".", "."],
              ],
              states: {
                "0,0": "active",
                "0,1": "found",
                "1,0": "found",
                "3,3": "found",
                "0,4": "out",
                "4,0": "out",
                "2,4": "muted",
              },
            },
            { kind: "answer", label: "return", value: "[[0, 1], [1, 0], [3, 3]]", sub: "O(1) time on a fixed board" },
          ],
        },
      ],
    },
  ],
};
