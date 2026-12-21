import type { Lesson } from "../../lib/types";

export const shortestDistanceFromAllBuildings: Lesson = {
  question: 317,
  statement:
    "You are given an `m × n` grid where `0` is empty land, `1` is a building and `2` is an obstacle. Return the minimum total travel distance from an empty land cell to **all** buildings, moving only up, down, left or right through empty land. If no empty cell can reach every building, return `-1`.",
  example: {
    input: "grid = [[1,0,2,0,1],[0,0,0,0,0],[0,0,1,0,0]]",
    output: "7",
    explanation:
      "Building at (1,2) gives 3 + 1 + 3 = 7: it is 3 steps from the building at (0,0), 1 step from (2,2) and 3 steps from (0,4). Every other empty cell needs at least 8.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "bfs-per-cell",
      name: "BFS from every empty cell",
      tagline:
        "For each empty cell run one BFS until every building is reached, sum the distances and keep the smallest total.",
      time: "O((m · n)²)",
      space: "O(m · n)",
      pseudocode: [
        "for each empty cell (r, c):",
        "    total, reached, dist = 0, 0, {(r, c): 0}",
        "    q = deque([(r, c)])",
        "    while q:",
        "        i, j = q.popleft()",
        "        for each neighbour (ni, nj):",
        "            if inside and not visited and grid[ni][nj] != 2:",
        "                d = dist[(i, j)] + 1",
        "                if grid[ni][nj] == 1:",
        "                    total += d; reached += 1",
        "                else:",
        "                    dist[(ni, nj)] = d; q.append((ni, nj))",
        "    if reached == buildings:",
        "        best = min(best, total)",
        "return best if best != inf else -1",
      ],
      code: `from collections import deque
def shortest_distance(grid):
    rows, cols = len(grid), len(grid[0])
    buildings = sum(row.count(1) for row in grid)
    best = float("inf")
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 0:
                continue
            total, reached, dist = 0, 0, {(r, c): 0}
            q = deque([(r, c)])
            while q:
                i, j = q.popleft()
                for ni, nj in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
                    if 0 <= ni < rows and 0 <= nj < cols and (ni, nj) not in dist and grid[ni][nj] != 2:
                        dist[(ni, nj)] = dist[(i, j)] + 1
                        if grid[ni][nj] == 1:
                            total += dist[(ni, nj)]
                            reached += 1
                        else:
                            q.append((ni, nj))
            if reached == buildings:
                best = min(best, total)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "The most literal plan",
          body:
            "For every empty cell, imagine building the house there and measure how far it is from each building with a BFS. The BFS walks only through empty land, so obstacles and other buildings act as walls - a building is a destination, not a corridor.\n\nIf a BFS reaches all 3 buildings, its summed distance is a candidate answer; otherwise the cell is impossible. `best` keeps the smallest candidate.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,4": "found", "2,2": "found", "0,2": "muted" },
              caption: "1 = building, 0 = empty, 2 = obstacle",
            },
            {
              kind: "vars",
              items: [
                { name: "buildings", value: "3" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Start the BFS at (1,2)",
          body:
            "Take the empty cell (1,2). Its distance is 0 by definition and it is the only entry in the queue, so `dist = {(1,2): 0}` and `q = [(1,2)]`.\n\nEvery cell we pop expands to its neighbours with distance `dist + 1`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "1,2": "active", "0,0": "found", "0,4": "found", "2,2": "found" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(1,2)", value: "0", state: "new" }] },
            { kind: "array", label: "q", values: ["(1,2)"], caption: "front on the left" },
          ],
        },
        {
          title: "(2,2) is a building: 0 + 1 = 1",
          body:
            "Pop (1,2). Its neighbours are (2,2) - a building - (1,1), (1,3), and (0,2), an obstacle that is skipped.\n\nFor (2,2) the candidate distance is `dist[(1,2)] + 1 = 0 + 1 = 1`. Compute it first; the next step decides what to do with it.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "1,2": "active", "2,2": "compare", "1,1": "compare", "1,3": "compare", "0,2": "muted" },
            },
            { kind: "calc", label: "d = dist[(i, j)] + 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "(1,2) at 0" },
                { name: "neighbour", value: "(2,2) is a building" },
              ],
            },
          ],
        },
        {
          title: "Accumulate: total = 1, reached = 1",
          body:
            "Because (2,2) is a building, we do **not** enqueue it - the path stops there. Instead `total += 1` and `reached += 1`, so `total = 0 + 1 = 1` and `reached = 1`.\n\nThe other neighbours (1,1) and (1,3) are ordinary empty cells and get enqueued with distance 1.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "2,2": "found", "1,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0 + 1 = 1", state: "found" },
                { name: "reached", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Wave 2: 1 + 1 = 2",
          body:
            "The distance-1 cells (1,1), (1,3) and (2,1) are popped next. Each empty neighbour of theirs is 2 steps away: `1 + 1 = 2`. They are stored in `dist` and pushed into the queue.\n\nNone of them is a building, so `total` does not change during this wave.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "d = dist[(1, 1)] + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dist so far",
              rows: [
                ["-", 2, "#", 2, "-"],
                [2, 1, 0, 1, 2],
                [2, 1, "B", 2, "-"],
              ],
              states: { "1,1": "active", "1,3": "active", "2,1": "active", "0,1": "visited", "1,0": "visited", "0,3": "visited", "1,4": "visited", "2,0": "visited", "2,3": "visited" },
              caption: "- not reached yet · B building · # obstacle",
            },
            { kind: "vars", items: [{ name: "total", value: "1" }, { name: "reached", value: "1" }] },
          ],
        },
        {
          title: "Wave 3 reaches both buildings: 2 + 1 = 3",
          body:
            "The distance-2 cells expand once more. (0,1) and (1,0) are next to the building (0,0), while (0,3) and (1,4) touch (0,4): `2 + 1 = 3` for both.\n\nEach building is counted once even though two different paths reach it - `dist` marks it on the first arrival.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "to (0,0)", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "to (0,4)", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "dist so far",
              rows: [
                [3, 2, "#", 2, 3],
                [2, 1, 0, 1, 2],
                [2, 1, "B", 2, 3],
              ],
              states: { "0,0": "compare", "0,4": "compare", "0,1": "active", "1,0": "active", "0,3": "active", "1,4": "active" },
            },
          ],
        },
        {
          title: "Accumulate: total = 7, reached = 3",
          body:
            "Both remaining buildings are added: `total = 1 + 3 + 3 = 7` and `reached = 3`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "1 + 3 + 3 = 7", state: "found" },
                { name: "reached", value: "3", state: "found" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,4": "found", "2,2": "found", "1,2": "active" },
            },
          ],
        },
        {
          title: "reached == buildings → best = 7",
          body:
            "The BFS from (1,2) reached every building, so the candidate is valid: `best = min(∞, 7) = 7`.\n\n`best` is the running minimum over every starting cell, so it can only ever shrink as the outer loops continue.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              label: "reached == buildings",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "candidate 7 accepted",
            },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Every cell tried → return 7",
          body:
            "The outer loops repeat this BFS for all empty cells. Before (1,2), the best total was 8 (at (1,1)); the other cells give 9 or more. After (1,2), nothing beats 7.\n\nThat is O(m·n) cells times O(m·n) BFS work - the reason we look for something smarter next.",
          pseudoLine: 15,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "best total per empty cell",
              entries: [
                { key: "(0,1)", value: "9" },
                { key: "(0,3)", value: "9" },
                { key: "(1,0)", value: "9" },
                { key: "(1,1)", value: "8" },
                { key: "(1,2)", value: "7", state: "found" },
                { key: "others", value: "≥ 8", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "house at (1,2) · O((m · n)²) time" },
          ],
        },
      ],
    },
    {
      id: "bfs-per-building",
      name: "BFS from every building",
      tagline:
        "One BFS per building accumulating into dists and cnts - after k passes each cell knows its total distance and how many buildings it reached.",
      time: "O(k · m · n), k = buildings",
      space: "O(m · n)",
      pseudocode: [
        "buildings = 0",
        "for each cell (r, c) in the grid:",
        "    if grid[r][c] == 1:",
        "        buildings += 1",
        "        bfs(r, c)",
        "(bfs) d = 0; q = [(sr, sc)]; seen = {(sr, sc)}",
        "while q:",
        "    d += 1",
        "    for each (i, j) in the current level:",
        "        for each neighbour (ni, nj):",
        "            if inside and grid[ni][nj] == 0 and not seen:",
        "                seen.add((ni, nj))",
        "                dists[ni][nj] += d",
        "                cnts[ni][nj] += 1",
        "                q.append((ni, nj))",
        "candidates = cells with cnts == buildings",
        "return min(candidates) or -1",
      ],
      code: `from collections import deque
def shortest_distance(grid):
    rows, cols = len(grid), len(grid[0])
    dists = [[0] * cols for _ in range(rows)]
    cnts = [[0] * cols for _ in range(rows)]
    buildings = 0
    def bfs(sr, sc):
        q, seen, d = deque([(sr, sc)]), {(sr, sc)}, 0
        while q:
            d += 1
            for _ in range(len(q)):
                i, j = q.popleft()
                for ni, nj in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
                    if 0 <= ni < rows and 0 <= nj < cols and grid[ni][nj] == 0 and (ni, nj) not in seen:
                        seen.add((ni, nj))
                        dists[ni][nj] += d
                        cnts[ni][nj] += 1
                        q.append((ni, nj))
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                buildings += 1
                bfs(r, c)
    candidates = [dists[r][c] for r in range(rows) for c in range(cols) if cnts[r][c] == buildings]
    return min(candidates) if candidates else -1`,
      steps: [
        {
          title: "Flip the direction",
          body:
            "The brute force runs one BFS per empty cell. Flip it: run **one BFS per building** and let every empty cell collect the distance. After all buildings are done, a cell that was reached by every building holds the exact total.\n\nTwo grids do the bookkeeping: `dists` sums the distances and `cnts` counts how many buildings reached the cell.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,4": "found", "2,2": "found", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "buildings", value: "0 (counted as we go)" },
                { name: "dists", value: "all 0" },
                { name: "cnts", value: "all 0" },
              ],
            },
          ],
        },
        {
          title: "Building (0,0): seed the BFS",
          body:
            "The scan finds a building at (0,0), so `buildings` becomes 1 and a BFS starts there: `q = [(0,0)]`, `seen = {(0,0)}`, `d = 0`.\n\n`d` will be the distance of the level about to be discovered.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 2, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 0, 1, 0, 0],
              ],
              states: { "0,0": "active", "0,4": "found", "2,2": "found" },
            },
            { kind: "array", label: "q", values: ["(0,0)"] },
            { kind: "hash", label: "seen", entries: [{ key: "(0,0)", value: "building", state: "new" }] },
          ],
        },
        {
          title: "d = 1: write 0 + 1 = 1",
          body:
            "Pop the building and expand: `d` becomes 1. The empty neighbours (0,1) and (1,0) receive `dists += d`, i.e. `0 + 1 = 1`, and `cnts` becomes 1.\n\nObstacles and the building itself are never written.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "dists[0][1] += d", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dists",
              rows: [
                ["B", 1, "#", "-", "B"],
                [1, "-", "-", "-", "-"],
                ["-", "-", "B", "-", "-"],
              ],
              caption: "- never reached · B building · # obstacle",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "cnts[0][1]", value: "1" },
                { name: "cnts[1][0]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "d = 2: (1,1) is counted once",
          body:
            "The level-1 cells expand: `d = 2`, so (2,0) and (1,1) get `1 + 1 = 2`.\n\n(1,1) is adjacent to **both** (1,0) and (0,1), but the first expansion adds it to `seen` - the second encounter is skipped. `cnts[1][1]` is 1, not 2.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "dists[1][1] += d", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dists",
              rows: [
                ["B", 1, "#", "-", "B"],
                [1, 2, "-", "-", "-"],
                [2, "-", "B", "-", "-"],
              ],
            },
            {
              kind: "matrix",
              label: "cnts",
              rows: [
                ["-", 1, "#", "-", "-"],
                [1, 1, "-", "-", "-"],
                [1, "-", "B", "-", "-"],
              ],
              states: { "1,1": "found" },
            },
          ],
        },
        {
          title: "Finish building 1: 5 + 1 = 6",
          body:
            "The waves continue: `d = 3` writes (1,2) and (2,1), `d = 4` writes (1,3), `d = 5` writes (0,3), (1,4), (2,3) and `d = 6` writes (2,4) with `5 + 1 = 6`.\n\nAfter this BFS, all 11 reachable empty cells have `cnts = 1` and `dists` equal to their distance from (0,0).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "dists[2][4] += d", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "matrix",
              label: "dists after building (0,0)",
              rows: [
                ["B", 1, "#", 5, "B"],
                [1, 2, 3, 4, 5],
                [2, 3, "B", 5, 6],
              ],
              states: { "2,4": "found" },
            },
            {
              kind: "matrix",
              label: "cnts",
              rows: [
                ["-", 1, "#", 1, "-"],
                [1, 1, 1, 1, 1],
                [1, 1, "B", 1, 1],
              ],
            },
          ],
        },
        {
          title: "Building (0,4): 5 + 1 = 6",
          body:
            "The scan finds the second building. Its BFS writes again into the same grids: (0,3) and (1,4) were 5, now `d = 1` adds one more: `5 + 1 = 6`. Their `cnts` grows from 1 to 2.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "dists[0][3] += d", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "matrix",
              label: "dists",
              rows: [
                ["B", 1, "#", 6, "B"],
                [1, 2, 3, 4, 6],
                [2, 3, "B", 5, 6],
              ],
              states: { "0,3": "found", "1,4": "found", "0,4": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cnts[0][3]", value: "1 → 2", state: "new" },
                { name: "cnts[1][4]", value: "1 → 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 2 and d = 3: 4 + 2, 3 + 3",
          body:
            "The d = 2 wave reaches (1,3): `4 + 2 = 6`. The d = 3 wave reaches (1,2): `3 + 3 = 6`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "dists[1][3] += d", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", label: "dists[1][2] += d", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "matrix",
              label: "dists",
              rows: [
                ["B", 1, "#", 6, "B"],
                [1, 2, 6, 6, 6],
                [2, 3, "B", 5, 6],
              ],
              states: { "1,2": "found", "1,3": "found" },
            },
          ],
        },
        {
          title: "After two buildings: sums and counts",
          body:
            "Every cell reached by both buildings now has `cnts = 2`. For example (1,1) holds `2 + 4 = 6` and (2,4) holds `6 + 2 = 8`.\n\nCells with `cnts < 2` will never be candidates: a house there cannot reach every building.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dists",
              rows: [
                ["B", 6, "#", 6, "B"],
                [6, 6, 6, 6, 6],
                [7, 7, "B", 8, 8],
              ],
            },
            {
              kind: "matrix",
              label: "cnts",
              rows: [
                ["-", 2, "#", 2, "-"],
                [2, 2, 2, 2, 2],
                [2, 2, "B", 2, 2],
              ],
              states: { "1,1": "active" },
            },
          ],
        },
        {
          title: "Building (2,2): 6 + 1 = 7",
          body:
            "The third building's first wave adds 1 to its neighbours. At (1,2): `6 + 1 = 7`; at (2,1): `7 + 1 = 8`; at (2,3): `8 + 1 = 9`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "dists[1][2] += d", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "matrix",
              label: "dists",
              rows: [
                ["B", 6, "#", 6, "B"],
                [6, 6, 7, 6, 6],
                [7, 8, "B", 9, 8],
              ],
              states: { "1,2": "found", "2,1": "found", "2,3": "found", "2,2": "active" },
            },
          ],
        },
        {
          title: "Keep only cells seen by all",
          body:
            "After the third BFS every empty cell has `cnts = 3`, so all of them are candidates. The final dists are 9, 8, 7, 8, 9 in the middle row and 9, 8, 9, 10 around it - the minimum is 7 at (1,2).\n\nCells with a smaller count were reached by fewer buildings, so the list comprehension silently skips them.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "dists (final)",
              rows: [
                ["B", 9, "#", 9, "B"],
                [9, 8, 7, 8, 9],
                [9, 8, "B", 9, 10],
              ],
              states: { "1,2": "found" },
            },
            { kind: "array", label: "candidates", values: [9, 9, 9, 8, 7, 8, 9, 9, 8, 9, 10], caption: "all 11 empty cells have cnts == 3" },
          ],
        },
        {
          title: "Return 7",
          body:
            "`min(candidates)` is 7. Each building runs one BFS over at most m·n cells, so the total is O(k · m · n) - much better than a BFS per empty cell when the grid is large.\n\nA small extra optimisation: only expand into cells that were reached by **every** previous building, which prunes hopeless regions early without changing the result.",
          pseudoLine: 17,
          codeLine: 25,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "house at (1,2) · O(k · m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
  ],
};
