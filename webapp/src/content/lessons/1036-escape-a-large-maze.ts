import type { Lesson } from "../../lib/types";

export const escapeALargeMaze: Lesson = {
  question: 1036,
  statement:
    "You are given a `10⁶ × 10⁶` grid, a list of `blocked` squares, a `source` and a `target`, each written as `[x, y]`. You may move one square at a time up, down, left or right, and may never step on a blocked square. Return `true` if the target is reachable from the source.",
  example: {
    input: "blocked = [[0,1],[1,0]], source = [0,0], target = [0,2]",
    output: "false",
    explanation:
      "[0,0] sits in the corner: [0,1] and [1,0] are blocked, while [0,-1] and [-1,0] lie outside the grid - there is nowhere to go.",
  },
  tags: ["Array", "Breadth-First Search", "Depth-First Search"],
  approaches: [
    {
      id: "plain-bfs",
      name: "Plain BFS",
      tagline: "Flood the whole grid from the source until you reach the target or run out of cells.",
      time: "O(10¹²) worst case",
      space: "O(10¹²) worst case",
      pseudocode: [
        "walls = set(blocked)",
        "seen = {source}; q = [source]",
        "while q:",
        "    cell = q.popleft()",
        "    if cell == target: return True",
        "    for each neighbour of cell:",
        "        if inside grid and not seen and not in walls:",
        "            seen.add(neighbour); q.append(neighbour)",
        "return False",
      ],
      code: `from collections import deque

def is_escape_possible(blocked, source, target):
    n = 10**6
    walls = set(map(tuple, blocked))
    seen = {tuple(source)}
    q = deque([tuple(source)])
    while q:
        x, y = q.popleft()
        if (x, y) == tuple(target):
            return True
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < n and 0 <= ny < n and (nx, ny) not in seen and (nx, ny) not in walls:
                seen.add((nx, ny))
                q.append((nx, ny))
    return False`,
      steps: [
        {
          title: "Turn blocked into a set",
          body:
            "`blocked` arrives as a list of pairs, but the search only ever asks *is this square a wall?*. Convert it once to a set of tuples so every check is O(1).\n\nThe grid itself is 10⁶ by 10⁶ - we never build it, we only store squares we actually touch.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "corner of the grid",
              rows: [
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["#", "·", "·", "·"],
                ["S", "#", "·", "·"],
              ],
              states: { "3,0": "active", "2,0": "compare", "1,0": "out", "3,1": "out" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "hash",
              label: "walls",
              entries: [
                { key: "(0, 1)", value: "✓" },
                { key: "(1, 0)", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Queue the source",
          body:
            "BFS keeps two containers: `seen`, every square ever discovered, and `q`, the frontier of squares whose neighbours still need checking.\n\nBoth start with just `[0,0]` - visited count 1.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "corner of the grid",
              rows: [
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["#", "·", "·", "·"],
                ["S", "#", "·", "·"],
              ],
              states: { "3,0": "active", "2,0": "compare", "1,0": "out", "3,1": "out" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "vars",
              label: "frontier",
              items: [
                { name: "seen", value: "1 square" },
                { name: "queue", value: "[[0, 0]]" },
              ],
            },
          ],
        },
        {
          title: "Pop [0,0] - is it the target?",
          body:
            "Take the oldest square out of the queue and compare it with `target = [0,2]`.\n\n`(0,0) == (0,2)` is False, so we do not return - we expand this square's neighbours instead.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "popped vs target", left: "(0, 0)", op: "==", right: "(0, 2)", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "[0, 0]", state: "active" },
                { name: "target", value: "[0, 2]" },
              ],
            },
          ],
        },
        {
          title: "Test the four neighbours",
          body:
            "For `[0,0]` the candidates are `[1,0]`, `[-1,0]`, `[0,1]` and `[0,-1]`. Each one must pass three tests: inside the grid, not seen, not a wall.\n\nTwo are walls and two fall outside the grid - none passes, so nothing is enqueued.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "corner of the grid",
              rows: [
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["#", "·", "·", "·"],
                ["S", "#", "·", "·"],
              ],
              states: { "3,0": "compare", "2,0": "compare", "1,0": "out", "3,1": "out" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "vars",
              label: "neighbours of [0,0]",
              items: [
                { name: "[1,0]", value: "blocked", state: "muted" },
                { name: "[-1,0]", value: "outside grid", state: "muted" },
                { name: "[0,1]", value: "blocked", state: "muted" },
                { name: "[0,-1]", value: "outside grid", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → stop",
          body:
            "No neighbour was added, so `q` is empty and `while q` fails. Exactly 1 square was reached.\n\nOn an open grid the same loop would keep growing - up to almost 10¹² squares if the target were unreachable.",
          pseudoLine: 3,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "The cost",
            text: "The grid is huge and mostly empty, so a plain flood fill can visit a trillion squares just to answer false.",
          },
          visual: [
            {
              kind: "vars",
              label: "frontier",
              items: [
                { name: "seen", value: "1 square" },
                { name: "queue", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The search exhausted everything reachable from the source without ever touching the target, so the answer is False.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "1 square reached, target never seen" }],
        },
      ],
    },
    {
      id: "bounded-bfs",
      name: "Bounded two-way BFS",
      tagline: "Stop once you have visited more squares than n blocks could ever enclose - then the start is not trapped.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "limit = n(n−1)/2                  # n = number of blocked cells",
        "def bfs(start, goal):",
        "    seen = {start}; q = [start]",
        "    while q:",
        "        cell = q.popleft()",
        "        if cell == goal: return True",
        "        if len(seen) > limit: return True    # not enclosed",
        "        for each neighbour of cell:",
        "            if inside grid and not seen and not in walls:",
        "                seen.add(neighbour); q.append(neighbour)",
        "    return False",
        "return bfs(source, target) and bfs(target, source)",
      ],
      code: `from collections import deque

def is_escape_possible(blocked, source, target):
    walls = set(map(tuple, blocked))
    limit = len(walls) * (len(walls) - 1) // 2
    def bfs(start, goal):
        seen = {tuple(start)}
        q = deque([tuple(start)])
        while q:
            x, y = q.popleft()
            if (x, y) == tuple(goal):
                return True
            if len(seen) > limit:
                return True
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < 10**6 and 0 <= ny < 10**6 and (nx, ny) not in seen and (nx, ny) not in walls:
                    seen.add((nx, ny))
                    q.append((nx, ny))
        return False
    return bfs(source, target) and bfs(target, source)`,
      steps: [
        {
          title: "A pocket can only be so big",
          body:
            "Why would a cap be enough? With `n` blocked cells you can draw a wall at most `n` long, and the largest region such a wall can seal off is the triangle `n(n−1)/2`.\n\nHere `limit = 2·1/2 = 1`. If a BFS ever holds **more** than `limit` cells, its start cannot be sealed in - it is free.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "limit with n = 2", left: "2 × 1", op: "÷", right: "2", result: "1" },
            {
              kind: "hash",
              label: "walls",
              entries: [
                { key: "(0, 1)", value: "✓" },
                { key: "(1, 0)", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Start the source BFS",
          body:
            "`bfs(source, target)` begins exactly like the plain version: `seen = {[0,0]}` and the queue holds `[0,0]`.\n\nVisited count: 1.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "corner of the grid",
              rows: [
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["#", "·", "·", "·"],
                ["S", "#", "·", "·"],
              ],
              states: { "3,0": "active", "2,0": "compare", "1,0": "out", "3,1": "out" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "vars",
              label: "source BFS",
              items: [
                { name: "seen", value: "1 square" },
                { name: "queue", value: "[[0, 0]]" },
                { name: "limit", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop [0,0] - is it the goal?",
          body:
            "The oldest square is `[0,0]`. Compare it with the goal `[0,2]`: `(0,0) == (0,2)` is False.\n\nSo we fall through to the bound check.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "calc", label: "popped vs goal", left: "(0, 0)", op: "==", right: "(0, 2)", result: "False" }],
        },
        {
          title: "Visited 1 > limit 1? No",
          body:
            "Now the cap: is the number of visited squares already larger than `limit`?\n\n`1 > 1` is False - one square is exactly what two blocks could enclose, so nothing proves we are free yet. Keep searching.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "the cap",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
              verdict: "too-small",
              verdictText: "not past the bound yet",
            },
          ],
        },
        {
          title: "Neighbours: none pass",
          body:
            "Expanding `[0,0]`: `[1,0]` and `[0,1]` are walls, `[-1,0]` and `[0,-1]` are outside the grid. No square is added, so `seen` stays at 1.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "corner of the grid",
              rows: [
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["#", "·", "·", "·"],
                ["S", "#", "·", "·"],
              ],
              states: { "3,0": "compare", "2,0": "compare", "1,0": "out", "3,1": "out" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "vars",
              label: "neighbours of [0,0]",
              items: [
                { name: "[1,0]", value: "blocked", state: "muted" },
                { name: "[-1,0]", value: "outside grid", state: "muted" },
                { name: "[0,1]", value: "blocked", state: "muted" },
                { name: "[0,-1]", value: "outside grid", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → bfs returns False",
          body:
            "The queue is empty and the goal was never reached, so this BFS returns False.\n\nWith `and`, a single False decides the whole expression - `bfs(target, source)` is never even called.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              label: "source BFS",
              items: [
                { name: "seen", value: "1 square" },
                { name: "queue", value: "[]", state: "muted" },
                { name: "result", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body: "`False and ...` short-circuits to False: the source corner is sealed by the two blocks.",
          pseudoLine: 12,
          codeLine: 21,
          note: {
            kind: "tip",
            title: "Why run from both ends?",
            text: "An open source would blow past the limit and return True even if the target were trapped in its own pocket. Testing the target as well catches that - both starts must be free (or connected directly).",
          },
          visual: [{ kind: "answer", label: "return", value: "false", sub: "source sealed after 1 visited square" }],
        },
      ],
    },
  ],
};
