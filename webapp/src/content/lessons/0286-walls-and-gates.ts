import type { Lesson } from "../../lib/types";

export const wallsAndGates: Lesson = {
  question: 286,
  statement:
    "You are given an `m × n` grid `rooms` where `-1` is a wall, `0` is a gate and `INF = 2147483647` is an empty room. Fill every empty room with its distance to the nearest gate (moving up, down, left or right), in place. Rooms that cannot reach a gate keep `INF`.",
  example: {
    input:
      "rooms = [[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]",
    output: "[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]",
    explanation:
      "The gate at (0,2) fills the top-right region and the gate at (3,0) fills the bottom-left; every room ends with its shortest distance to either gate. In the visuals ∞ stands for INF.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "per-gate-bfs",
      name: "BFS from every gate",
      tagline: "One full BFS per gate, then keep the smallest distance each room ever saw.",
      time: "O(g · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "for each cell (r, c) where rooms[r][c] == 0:",
        "    dist = {(r, c): 0}; q = deque([(r, c)])",
        "    while q:",
        "        (i, j) = q.popleft()",
        "        for each neighbour (ni, nj) of (i, j):",
        "            if inside and rooms[ni][nj] > 0 and (ni, nj) not in dist:",
        "                dist[(ni, nj)] = dist[(i, j)] + 1",
        "                q.append((ni, nj))",
        "    for (i, j), d in dist.items():",
        "        rooms[i][j] = min(rooms[i][j], d)",
        "return rooms",
      ],
      code: `from collections import deque
def walls_and_gates(rooms):
    rows, cols = len(rooms), len(rooms[0])
    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] != 0:
                continue
            dist = {(r, c): 0}
            q = deque([(r, c)])
            while q:
                i, j = q.popleft()
                for ni, nj in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
                    if 0 <= ni < rows and 0 <= nj < cols and rooms[ni][nj] > 0 and (ni, nj) not in dist:
                        dist[(ni, nj)] = dist[(i, j)] + 1
                        q.append((ni, nj))
            for (i, j), d in dist.items():
                rooms[i][j] = min(rooms[i][j], d)
    return rooms`,
      steps: [
        {
          title: "First gate found at (0,2)",
          body:
            "The outer loops scan every cell. `rooms[r][c] != 0` is true for walls and empty rooms, so those are skipped; at (0,2) the value **is** 0 and the check lets us through.\n\nA gate is a source at distance 0, so this cell now gets its own BFS.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, "∞"],
                ["∞", "∞", "∞", -1],
                ["∞", -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,2": "found" },
              caption: "∞ = INF = 2147483647",
            },
            {
              kind: "vars",
              items: [
                { name: "rooms[0][2]", value: "0", state: "found" },
                { name: "gate", value: "(0,2)" },
              ],
            },
          ],
        },
        {
          title: "Seed dist and the queue",
          body:
            "For this gate: `dist = {(0,2): 0}` and `q = [(0,2)]`. The dict records the distance to every room this gate can reach; the queue is the BFS frontier.\n\nNothing has been written into `rooms` yet - that happens only after the BFS drains.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, "∞"],
                ["∞", "∞", "∞", -1],
                ["∞", -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,2": "active" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,2)", value: "0", state: "new" }] },
            { kind: "array", label: "q", values: ["(0,2)"], caption: "front on the left" },
          ],
        },
        {
          title: "Pop (0,2) and test neighbours",
          body:
            "`popleft` removes the gate. Its neighbours are examined in the order down, up, right, left: (1,2) is ∞, above is outside the grid, (0,3) is ∞, (0,1) is a wall (-1).\n\nThe condition `rooms[ni][nj] > 0 and (ni, nj) not in dist` keeps only empty rooms this BFS has not visited yet.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, "∞"],
                ["∞", "∞", "∞", -1],
                ["∞", -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,2": "active", "1,2": "compare", "0,3": "compare", "0,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "(1,2)", value: "∞ → candidate" },
                { name: "(0,3)", value: "∞ → candidate" },
                { name: "(0,1)", value: "-1 wall → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both neighbours get 0 + 1 = 1",
          body:
            "The gate sits at distance 0, so one step away is `0 + 1 = 1`. Both (1,2) and (0,3) are stored in `dist` and appended to the queue.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "dist so far",
              rows: [
                ["∞", -1, 0, 1],
                ["∞", "∞", 1, -1],
                ["∞", -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,2": "active", "1,2": "visited", "0,3": "visited" },
              caption: "distances from gate (0,2); walls and gates keep their values",
            },
            { kind: "array", label: "q", values: ["(1,2)", "(0,3)"] },
          ],
        },
        {
          title: "Next wave: 1 + 1 = 2",
          body:
            "Pop (1,2) - distance 1 - and look at its neighbours: (2,2) and (1,1) are still ∞, so they get `1 + 1 = 2`.\n\nThe neighbour (0,2) is already in `dist`, so it is skipped.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "dist so far",
              rows: [
                ["∞", -1, 0, 1],
                ["∞", 2, 1, -1],
                ["∞", -1, 2, -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "1,2": "active", "2,2": "visited", "1,1": "visited", "0,2": "muted" },
            },
            { kind: "array", label: "q", values: ["(0,3)", "(2,2)", "(1,1)"] },
          ],
        },
        {
          title: "Then 2 + 1 = 3",
          body:
            "The distance-2 rooms expand: (2,2) reaches (3,2) and (1,1) reaches (1,0), both `2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "dist so far",
              rows: [
                ["∞", -1, 0, 1],
                [3, 2, 1, -1],
                ["∞", -1, 2, -1],
                [0, -1, 3, "∞"],
              ],
              states: { "1,1": "active", "1,0": "visited", "3,2": "visited" },
            },
            { kind: "array", label: "q", values: ["(3,2)", "(1,0)"] },
          ],
        },
        {
          title: "Last wave: 3 + 1 = 4",
          body:
            "From distance 3: (1,0) reaches (0,0) and (2,0), while (3,2) reaches (3,3) - all `3 + 1 = 4`. Then the queue drains.",
          pseudoLine: 7,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "One gate only",
            text: "(2,0) is 4 steps from gate (0,2) even though gate (3,0) sits right below it - this BFS knows nothing about the other gate. That is exactly what the min pass fixes.",
          },
          visual: [
            { kind: "calc", label: "neighbour distance", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "matrix",
              label: "dist so far",
              rows: [
                [4, -1, 0, 1],
                [3, 2, 1, -1],
                [4, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "1,0": "active", "0,0": "visited", "2,0": "visited", "3,3": "visited" },
            },
            { kind: "array", label: "q", values: [], caption: "empty → while ends" },
          ],
        },
        {
          title: "Merge with min into rooms",
          body:
            "The completed `dist` is folded into `rooms`: `rooms[i][j] = min(rooms[i][j], d)`. Every room was ∞ before, so the values are simply copied - gates never entered `dist` and stay 0.\n\nThat was gate 1. The whole BFS runs again for the gate at (3,0).",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "rooms after gate (0,2)",
              rows: [
                [4, -1, 0, 1],
                [3, 2, 1, -1],
                [4, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "0,2": "found", "3,0": "found" },
            },
          ],
        },
        {
          title: "Gate (3,0): candidate 0 + 1 = 1",
          body:
            "The second gate starts its own BFS. Its first neighbour (2,0) is a room, so the candidate distance is `0 + 1 = 1` - but `rooms[2][0]` already holds 4 from the first gate.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "candidate from (3,0)", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [4, -1, 0, 1],
                [3, 2, 1, -1],
                [4, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "3,0": "active", "2,0": "compare" },
            },
            { kind: "vars", items: [{ name: "rooms[2][0]", value: "4 (from gate 1)" }] },
          ],
        },
        {
          title: "4 > 1 → the room improves",
          body:
            "Compare the offer with the stored value: `4 > 1` is true, so `min(4, 1) = 1` is written. Most other rooms do not improve - for example (1,1) is offered 3 but already holds 2.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "keep the smaller distance 1",
            },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [4, -1, 0, 1],
                [3, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "2,0": "found" },
            },
          ],
        },
        {
          title: "Final rooms",
          body:
            "Both BFS passes are done. Every room now holds its shortest distance to **either** gate - each pass only knew one gate, and `min` combined them.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "rooms (final)",
              rows: [
                [3, -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "0,2": "found", "3,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]]",
              sub: "in place · O(g · m · n) time",
            },
          ],
        },
      ],
    },
    {
      id: "multi-source-bfs",
      name: "Multi-source BFS",
      tagline: "Put every gate in one queue and expand in waves - the first time a room is reached is its shortest distance.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "INF = 2147483647",
        "q = deque(every cell that is a gate)          # all at distance 0",
        "while q:",
        "    (i, j) = q.popleft()",
        "    for each neighbour (ni, nj) of (i, j):",
        "        if inside and rooms[ni][nj] == INF:",
        "            rooms[ni][nj] = rooms[i][j] + 1",
        "            q.append((ni, nj))",
        "return rooms",
      ],
      code: `from collections import deque
def walls_and_gates(rooms):
    INF = 2147483647
    rows, cols = len(rooms), len(rooms[0])
    q = deque((r, c) for r in range(rows) for c in range(cols) if rooms[r][c] == 0)
    while q:
        i, j = q.popleft()
        for ni, nj in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
            if 0 <= ni < rows and 0 <= nj < cols and rooms[ni][nj] == INF:
                rooms[ni][nj] = rooms[i][j] + 1
                q.append((ni, nj))
    return rooms`,
      steps: [
        {
          title: "Seed the queue with every gate",
          body:
            "Instead of one BFS per gate, put **all** gates in a single queue. Each gate is a source at distance 0, so the waves from different gates run in parallel - and a room is reached first by whichever gate is closest.\n\nThis grid has exactly two gates: (0,2) and (3,0).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, "∞"],
                ["∞", "∞", "∞", -1],
                ["∞", -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,2": "found", "3,0": "found" },
              caption: "∞ = INF = 2147483647",
            },
            { kind: "array", label: "q", values: ["(0,2)", "(3,0)"], caption: "front on the left" },
          ],
        },
        {
          title: "Pop (0,2): 0 + 1 = 1",
          body:
            "Pop the first gate. Its neighbours down (1,2) and right (0,3) are ∞, so their distance is `rooms[0][2] + 1 = 0 + 1 = 1`. Left is a wall, up is outside the grid.\n\nBoth rooms get 1 and join the queue.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                ["∞", "∞", 1, -1],
                ["∞", -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,2": "active", "1,2": "visited", "0,3": "visited" },
            },
            { kind: "array", label: "q", values: ["(3,0)", "(1,2)", "(0,3)"] },
          ],
        },
        {
          title: "Pop (3,0): (2,0) = 1",
          body:
            "The other gate sends its first wave too: (2,0) is ∞ → `0 + 1 = 1`. Down is outside, right is a wall.\n\nAfter this pop both gates have expanded once.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                ["∞", "∞", 1, -1],
                [1, -1, "∞", -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "3,0": "active", "2,0": "visited" },
            },
            { kind: "array", label: "q", values: ["(1,2)", "(0,3)", "(2,0)"] },
          ],
        },
        {
          title: "Pop (1,2): 1 + 1 = 2",
          body:
            "Rooms leave the queue in the order they were discovered, so BFS handles them by increasing distance. (1,2) holds 1: (2,2) and (1,1) are ∞ → `1 + 1 = 2`.\n\nNeighbour (0,2) is 0, not ∞ - the gate is skipped because it already has an answer.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                ["∞", 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "1,2": "active", "2,2": "visited", "1,1": "visited", "0,2": "muted" },
            },
            { kind: "array", label: "q", values: ["(0,3)", "(2,0)", "(2,2)", "(1,1)"] },
          ],
        },
        {
          title: "Pop (0,3): no room behind it",
          body:
            "Check each neighbour: (1,3) is a wall and (0,2) is a gate. None is ∞, so nothing is written and nothing is enqueued - the guard does its job.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                ["∞", 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "0,3": "active", "0,2": "muted", "1,3": "muted" },
            },
            { kind: "vars", items: [{ name: "neighbours", value: "0 not INF → no write", state: "muted" }] },
            { kind: "array", label: "q", values: ["(2,0)", "(2,2)", "(1,1)"] },
          ],
        },
        {
          title: "Pop (2,0): (1,0) = 1 + 1 = 2",
          body:
            "(2,0) holds 1 from the second gate; (1,0) is ∞ → `1 + 1 = 2`. Below it is gate (3,0) with 0, skipped again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, "∞", "∞"],
              ],
              states: { "2,0": "active", "1,0": "visited", "3,0": "muted" },
            },
            { kind: "array", label: "q", values: ["(2,2)", "(1,1)", "(1,0)"] },
          ],
        },
        {
          title: "Pop (2,2): (3,2) = 2 + 1 = 3",
          body:
            "A distance-2 room expands: (3,2) is ∞ → `2 + 1 = 3`. Its other neighbours are walls or already numbered.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, "∞"],
              ],
              states: { "2,2": "active", "3,2": "visited" },
            },
            { kind: "array", label: "q", values: ["(1,1)", "(1,0)", "(3,2)"] },
          ],
        },
        {
          title: "Pop (1,1): everything already filled",
          body:
            "Both open neighbours already hold smaller values - (1,0) = 2 and (1,2) = 1 - so `== INF` is false and nothing changes. No room is ever overwritten.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                ["∞", -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, "∞"],
              ],
              states: { "1,1": "active", "1,0": "muted", "1,2": "muted", "0,1": "muted", "2,1": "muted" },
            },
            { kind: "vars", items: [{ name: "writes", value: "none", state: "muted" }] },
            { kind: "array", label: "q", values: ["(1,0)", "(3,2)"] },
          ],
        },
        {
          title: "Pop (1,0): (0,0) = 2 + 1 = 3",
          body: "(0,0) is the last ∞ neighbour of (1,0): `2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [3, -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, "∞"],
              ],
              states: { "1,0": "active", "0,0": "visited" },
            },
            { kind: "array", label: "q", values: ["(3,2)", "(0,0)"] },
          ],
        },
        {
          title: "Pop (3,2): (3,3) = 3 + 1 = 4",
          body:
            "The last empty room is (3,3): `3 + 1 = 4`. It is the far corner, four steps from the gate at (0,2).",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "neighbour distance", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [3, -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "3,2": "active", "3,3": "visited" },
            },
            { kind: "array", label: "q", values: ["(0,0)", "(3,3)"] },
          ],
        },
        {
          title: "Queue empty → all distances set",
          body:
            "The remaining pops (0,0) and (3,3) find no ∞ neighbours, so the queue empties and the `while` ends.\n\nWhy is the first visit the shortest? BFS pops rooms in nondecreasing distance order, so when a room is first reached no shorter path can still be waiting in the queue.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Each room is enqueued at most once, and each pop checks 4 neighbours - O(m · n) work in total instead of one full BFS per gate.",
          },
          visual: [
            {
              kind: "matrix",
              label: "rooms (final)",
              rows: [
                [3, -1, 0, 1],
                [2, 2, 1, -1],
                [1, -1, 2, -1],
                [0, -1, 3, 4],
              ],
              states: { "0,2": "found", "3,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]]",
              sub: "O(m · n) time · O(m · n) queue",
            },
          ],
        },
      ],
    },
  ],
};
