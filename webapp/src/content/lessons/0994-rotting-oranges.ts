import type { Lesson } from "../../lib/types";

export const rottingOranges: Lesson = {
  question: 994,
  statement:
    "You are given an `m x n` grid where each cell is `0` (empty), `1` (a fresh orange) or `2` (a rotten orange). Every minute, every fresh orange 4-directionally adjacent to a rotten one turns rotten. Return the minimum number of minutes until no fresh orange remains, or `-1` if that can never happen.",
  example: {
    input: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
    output: "4",
    explanation:
      "Minute 1: (0,1) and (1,0). Minute 2: (0,2) and (1,1). Minute 3: (2,1). Minute 4: (2,2) - the last fresh orange.",
  },
  tags: ["Breadth-First Search", "Matrix", "Queue"],
  approaches: [
    {
      id: "round-scan",
      name: "Round-by-round scan",
      tagline: "Redo a full grid scan every minute, rot everything that touches rot, and stop when a scan finds nothing.",
      time: "O((mn)²)",
      space: "O(mn)",
      pseudocode: [
        "minutes = 0",
        "while True:",
        "    rot = []",
        "    for every cell (r, c) in grid:",
        "        if grid[r][c] == 1 and a neighbor is 2:",
        "            rot.append((r, c))",
        "    if rot is empty:",
        "        break",
        "    for (r, c) in rot: grid[r][c] = 2",
        "    minutes += 1",
        "return -1 if any fresh remains else minutes",
      ],
      code: `def has_rotten(grid, r, c):
    rows, cols = len(grid), len(grid[0])
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 2:
            return True
    return False

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    minutes = 0
    while True:
        rot = [(r, c) for r in range(rows) for c in range(cols)
               if grid[r][c] == 1 and has_rotten(grid, r, c)]
        if not rot:
            break
        for r, c in rot:
            grid[r][c] = 2
        minutes += 1
    return -1 if any(1 in row for row in grid) else minutes`,
      steps: [
        {
          title: "One round = one minute",
          body:
            "The statement is almost the algorithm: scan the whole grid, rot every fresh orange that touches rot, count a minute, repeat.\n\nCollect first, rot after - an orange that turns rotten this round must not infect anyone until the next round. When a scan finds nothing, the simulation stops.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 1],
                [1, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,2": "out", "2,0": "out" },
              caption: "2 = rotten · 1 = fresh · 0 = empty",
            },
            {
              kind: "vars",
              items: [
                { name: "minutes", value: "0" },
                { name: "fresh", value: "6" },
                { name: "rotten", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 1 scan: (0,1) and (1,0)",
          body:
            "Check every cell. (0,0) is rotten, and two fresh oranges touch it: (0,1) and (1,0). Both go into `rot`.\n\nNothing on the grid changes yet - this round's candidates are only collected.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 1],
                [1, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "compare", "1,0": "compare", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "rot", value: "[(0,1), (1,0)]" },
                { name: "minutes", value: "0" },
                { name: "fresh", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Round 1: rot both → minute 1",
          body:
            "Apply the list: both candidates become 2. Only now does the clock tick - `rot` had 2 entries, so `minutes = 0 + 1 = 1`.\n\nRotten: (0,0), (0,1), (1,0). Fresh left: 4.",
          pseudoLine: 10,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why collect first",
            text: "Rotting while scanning would let a chain of oranges rot inside a single minute. Collecting keeps each round exactly one layer deep.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "minutes", value: "1", state: "new" },
                { name: "fresh", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Round 2 scan: (0,2) and (1,1)",
          body:
            "New scan on the updated grid. (0,2) touches (0,1), and (1,1) touches both (0,1) and (1,0). Two candidates again.\n\n(2,1) only touches (1,1), which is still fresh, so it waits.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "0,2": "compare", "1,1": "compare", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "rot", value: "[(0,2), (1,1)]" },
                { name: "minutes", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 2: minute 2",
          body: "Rot both. `fresh` drops from 4 to 2 and `minutes` becomes 2.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 1, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "minutes", value: "2", state: "new" },
                { name: "fresh", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Round 3 scan: only (2,1)",
          body:
            "(2,1) now touches (1,1). (2,2) still has only empty neighbors, so it stays fresh.\n\nOne candidate this round.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 1, 1],
              ],
              states: { "2,1": "compare", "1,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "rot", value: "[(2,1)]" },
                { name: "minutes", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Round 3: minute 3",
          body: "(2,1) becomes rotten - `fresh` is 1 now - and `minutes` becomes 3.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 1],
              ],
              states: { "2,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "minutes", value: "3", state: "new" },
                { name: "fresh", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 4 scan: (2,2)",
          body: "The last fresh orange, (2,2), now touches (2,1). One candidate.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 1],
              ],
              states: { "2,2": "compare", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "rot", value: "[(2,2)]" },
                { name: "minutes", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Round 4: minute 4",
          body:
            "(2,2) rots. `fresh = 0` and `minutes = 4`.\n\nThe next scan will find no candidate, so the loop is about to end.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "2,2": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "minutes", value: "4", state: "new" },
                { name: "fresh", value: "0" },
              ],
            },
          ],
        },
        {
          title: "No fresh left → return 4",
          body:
            "Round 5 collects nothing, so the loop breaks. The final check finds no 1 anywhere and returns the 4 minutes counted.\n\nHad a fresh orange been walled off by empty cells - like (2,2) in [[2,1,1],[1,1,0],[0,0,1]] - the loop would end with it still fresh and return -1.",
          pseudoLine: 11,
          codeLine: 20,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Every round rescans the whole grid, and a snake of oranges can need O(mn) rounds - that is O((mn)²) work. The next approach only ever looks at newly rotten cells.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "2,1": "found", "2,2": "found", "1,2": "out", "2,0": "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "every orange rotted after 4 minutes" },
          ],
        },
      ],
    },
    {
      id: "frontier-rounds",
      name: "Frontier rounds",
      tagline: "Only newly rotten oranges can spread rot, so keep a frontier of them and expand just that list each minute.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "frontier = all rotten cells · minutes = 0",
        "while frontier is not empty:",
        "    nxt = []",
        "    for (r, c) in frontier:",
        "        for each neighbor (nr, nc):",
        "            if grid[nr][nc] == 1:",
        "                grid[nr][nc] = 2",
        "                nxt.append((nr, nc))",
        "    frontier = nxt",
        "    if frontier: minutes += 1",
        "return -1 if any fresh remains else minutes",
      ],
      code: `def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    frontier = [(r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 2]
    minutes = 0
    while frontier:
        nxt = []
        for r, c in frontier:
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    nxt.append((nr, nc))
        frontier = nxt
        if frontier:
            minutes += 1
    return -1 if any(1 in row for row in grid) else minutes`,
      steps: [
        {
          title: "Start from the rot",
          body:
            "Rescanning the whole grid repeats work: a cell that did not rot cannot suddenly start spreading rot. So keep a `frontier` - the oranges that turned rotten last minute - and expand only those.\n\nAt minute 0 the frontier is just the original rotten oranges.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 1],
                [1, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[(0,0)]" },
                { name: "minutes", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Minute 1: expand (0,0)",
          body:
            "For (0,0) check the four neighbors: (0,1) holds 1, (1,0) holds 1, the other two are outside the grid. Both fresh oranges rot and enter `nxt`.\n\n`nxt` has 2 cells, so the clock ticks: `minutes = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "found", "1,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "2" },
                { name: "minutes", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 2: expand both",
          body:
            "(0,1) rots (0,2) and (1,1). Then (1,0) is expanded: (1,1) is already 2 now, so it is skipped - each orange rots exactly once.\n\n`nxt` = 2 cells → `minutes = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 1, 1],
              ],
              states: { "0,1": "active", "1,0": "active", "0,2": "found", "1,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "2" },
                { name: "minutes", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 3: only (2,1)",
          body:
            "(0,2) has no fresh neighbor - (1,2) is empty. (1,1) rots (2,1).\n\n`nxt` = 1 cell → `minutes = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 1],
              ],
              states: { "0,2": "active", "1,1": "active", "2,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "1" },
                { name: "minutes", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 4: the last orange",
          body: "(2,1) rots (2,2). `nxt` = 1 cell → `minutes = 4`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "2,1": "active", "2,2": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "1" },
                { name: "minutes", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 5: nothing spreads",
          body:
            "(2,2) has no fresh neighbors, so `nxt` is empty. The frontier becomes empty and no minute is counted - the clock stops at 4.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "2,2": "active", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "0" },
                { name: "minutes", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Check leftovers → return 4",
          body:
            "Every cell is rotten, so the final scan finds no 1 and returns `minutes = 4`.\n\nIf any fresh orange were unreachable, the same scan would return -1.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "2,1": "found", "2,2": "found", "1,2": "out", "2,0": "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "each orange expanded at most once" },
          ],
        },
      ],
    },
    {
      id: "multi-source-bfs",
      name: "Multi-source BFS",
      tagline: "Seed one queue with every rotten orange, count the fresh ones, and let BFS layers be the minutes.",
      time: "O(mn)",
      space: "O(mn)",
      pseudocode: [
        "queue = every rotten cell · fresh = count of 1s",
        "minutes = 0",
        "while queue is not empty and fresh > 0:",
        "    minutes += 1                    # one frontier = one minute",
        "    repeat len(queue) times:",
        "        r, c = queue.popleft()",
        "        for each neighbor (nr, nc):",
        "            if grid[nr][nc] == 1:",
        "                rot it · fresh -= 1 · queue.append(nr, nc)",
        "return minutes if fresh == 0 else -1",
      ],
      code: `from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while queue and fresh:
        minutes += 1
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
    return minutes if fresh == 0 else -1`,
      steps: [
        {
          title: "Seed the queue with every rotten orange",
          body:
            "One queue holds all rotten oranges from the start - that is the *multi-source* part: a single BFS then computes the distance to the nearest rot for every cell.\n\n`fresh` counts the 1s. Here: queue = [(0,0)] and fresh = 6.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 1],
                [1, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[(0,0)]" },
                { name: "fresh", value: "6" },
                { name: "minutes", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Minute 1 begins: frontier = 1",
          body:
            "Read the state before touching the clock: 6 fresh oranges remain and the frontier has 1 cell. There is work, so `minutes` goes from 0 to 1.\n\n`for _ in range(len(queue))` snapshots that size - oranges added during this minute wait for the next one.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 1, 1],
                [1, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "6" },
                { name: "frontier", value: "1" },
                { name: "minutes", value: "0 → 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Expand (0,0): fresh 6 → 4",
          body:
            "Pop (0,0). Neighbor (0,1) is 1 → rot it, fresh 5. Neighbor (1,0) is 1 → rot it, fresh 4. The other two directions leave the grid. Both new rotten oranges join the queue.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "4" },
                { name: "queue", value: "2" },
                { name: "minutes", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Minute 2 begins: frontier = 2",
          body: "fresh = 4, frontier = 2 → `minutes` becomes 2.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 1],
                [2, 1, 0],
                [0, 1, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "4" },
                { name: "frontier", value: "2" },
                { name: "minutes", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Expand minute 2: fresh 4 → 2",
          body:
            "(0,1) rots (0,2) and (1,1) - fresh drops to 2. Then (1,0) checks (1,1), which is already rotten, so nothing happens.\n\nQueue = [(0,2), (1,1)].",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 1, 1],
              ],
              states: { "0,1": "visited", "1,0": "visited", "0,2": "found", "1,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "2" },
                { name: "queue", value: "2" },
                { name: "minutes", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Minute 3 begins: frontier = 2",
          body: "fresh = 2, frontier = 2 → `minutes` becomes 3.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 1, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "2" },
                { name: "frontier", value: "2" },
                { name: "minutes", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Expand minute 3: fresh 2 → 1",
          body: "(0,2) has no fresh neighbor. (1,1) rots (2,1) → fresh = 1, queue = [(2,1)].",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 1],
              ],
              states: { "0,2": "visited", "1,1": "visited", "2,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "1" },
                { name: "queue", value: "1" },
                { name: "minutes", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Minute 4 begins: frontier = 1",
          body: "fresh = 1, frontier = 1 → `minutes` becomes 4.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 1],
              ],
              states: { "2,1": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "1" },
                { name: "frontier", value: "1" },
                { name: "minutes", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Expand minute 4: fresh 1 → 0",
          body:
            "(2,1) rots (2,2). Now fresh = 0, so `while queue and fresh` fails on the next check - no empty minute is added.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "2,1": "visited", "2,2": "found", "1,2": "out", "2,0": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fresh", value: "0" },
                { name: "queue", value: "1" },
                { name: "minutes", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return minutes = 4",
          body:
            "fresh = 0 → return 4. If an orange were unreachable, fresh would still be positive and the same line would return -1.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 2, 2],
                [2, 2, 0],
                [0, 2, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "2,1": "found", "2,2": "found", "1,2": "out", "2,0": "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(mn) time · O(mn) space" },
          ],
        },
      ],
    },
  ],
};
