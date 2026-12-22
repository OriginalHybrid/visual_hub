import type { Lesson } from "../../lib/types";

const MAZE: number[][] = [
  [0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 1, 0],
  [1, 1, 0, 1, 1],
  [0, 0, 0, 0, 0],
];

export const theMaze: Lesson = {
  question: 490,
  statement:
    "There is a ball in a maze with empty spaces (`0`) and walls (`1`). The ball can roll up, down, left or right, and it keeps rolling in that direction until it hits a wall - then it stops on the empty cell just before the wall. Given `maze`, `start` and `destination`, return `true` if the ball can stop at `destination`.",
  example: {
    input:
      "maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [4,4]",
    output: "true",
    explanation: "one route of rolls: (0,4) ← (0,3) ↓ (1,3) ← (1,0) ↓ (2,0) → (2,2) ↓ (4,2) → (4,4)",
  },
  tags: ["DFS", "BFS", "Graph", "Matrix"],
  approaches: [
    {
      id: "dfs-rolling",
      name: "DFS rolling ball",
      tagline: "Slide to the next wall, recurse from every stop you have not visited, backtrack when stuck.",
      time: "O(m·n·(m+n))",
      space: "O(m·n)",
      pseudocode: [
        "roll(r, c, dr, dc):",
        "    while next cell is inside and open:",
        "        step one cell",
        "    return r, c",
        "dfs(r, c):",
        "    if (r, c) == destination: return True",
        "    seen.add((r, c))",
        "    for (dr, dc) in [up, right, down, left]:",
        "        nr, nc = roll(r, c, dr, dc)",
        "        if (nr, nc) not in seen and dfs(nr, nc):",
        "            return True",
        "    return False",
        "return dfs(start)",
      ],
      code: `def has_path(maze, start, destination):
    rows, cols = len(maze), len(maze[0])
    seen = set()

    def roll(r, c, dr, dc):
        while (0 <= r + dr < rows and 0 <= c + dc < cols
               and maze[r + dr][c + dc] == 0):
            r, c = r + dr, c + dc
        return r, c

    def dfs(r, c):
        if (r, c) == tuple(destination):
            return True
        seen.add((r, c))
        for dr, dc in [(-1, 0), (0, 1), (1, 0), (0, -1)]:
            nr, nc = roll(r, c, dr, dc)
            if (nr, nc) not in seen and dfs(nr, nc):
                return True
        return False

    return dfs(*start)`,
      steps: [
        {
          title: "Start at (0,4)",
          body:
            "The ball begins at `start = [0, 4]`. Before anything else, `dfs` checks whether this is already the destination.\n\n`(0, 4) == (4, 4)` is `False`, so the search continues. The destination is highlighted in amber for reference.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "(r, c) == destination",
              left: "(0, 4)",
              op: "==",
              right: "(4, 4)",
              result: "False",
            },
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "active", "4,4": "compare" }, caption: "0 = open · 1 = wall · start (0, 4), destination (4, 4)" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 4)", state: "active" }] },
          ],
        },
        {
          title: "Mark (0,4) seen",
          body:
            "`seen` records stop cells the search has already explored from. Without it the ball would bounce between the same stops forever - `(2, 4)` rolls up back to `(0, 4)`, which rolls down back to `(2, 4)`, and so on.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "4,4": "compare" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 4)", state: "active" }] },
            { kind: "vars", items: [{ name: "seen", value: "{ (0, 4) }" }] },
          ],
        },
        {
          title: "Up and right: border rolls",
          body:
            "First direction: up. The next row would be `0 + (-1) = -1` - outside the maze - so the ball cannot roll at all and stays at `(0, 4)`.\n\nSecond direction: right. Column `4 + 1 = 5` is also outside. Both rolls return `(0, 4)`, which is already in `seen`, so there is nothing to recurse into.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "roll up: next row", left: "0", op: "+", right: "(−1)", result: "−1", verdict: "too-small", verdictText: "outside the maze - stop immediately" },
            { kind: "calc", label: "roll right: next col", left: "4", op: "+", right: "1", result: "5", verdict: "too-big", verdictText: "outside the maze - stop immediately" },
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "4,4": "compare" } },
          ],
        },
        {
          title: "Down: slide into (2,4)",
          body:
            "Third direction: down. `(1, 4)` is open, so the ball enters it; then `(2, 4)` is open too; then `(3, 4)` is a wall, so the ball stops at `(2, 4)`.\n\nThe roll does not stop on the first open cell - it keeps going until the cell ahead is a wall or the border.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: MAZE,
              states: { "0,4": "visited", "1,4": "compare", "2,4": "active", "3,4": "out", "4,4": "compare" },
              caption: "the ball passes (1,4) and stops at (2,4) - (3,4) is a wall",
            },
            { kind: "vars", items: [{ name: "from", value: "(0, 4)" }, { name: "roll", value: "down" }, { name: "stop", value: "(2, 4)", state: "new" }] },
          ],
        },
        {
          title: "New stop → recurse",
          body:
            "`(2, 4)` is not in `seen`, so `dfs(2, 4)` is called - a second frame on the stack. From now on the inner call tries all four rolls from `(2, 4)`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "2,4": "active", "4,4": "compare" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 4)", state: "active" },
                { name: "dfs(0, 4)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (2,4): no new exit → return",
          body:
            "From `(2, 4)`: up rolls back to `(0, 4)` (seen), right is the border, down hits the wall at `(3, 4)`, left hits the wall at `(2, 3)` - every roll lands on a seen stop.\n\nSo `dfs(2, 4)` returns `False` and its frame is popped. Back at `(0, 4)`, the loop continues with the next direction.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "active", "2,4": "visited", "4,4": "compare" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 4)", args: "child returned False", state: "active" }] },
            { kind: "vars", items: [{ name: "returned", value: "False from (2, 4)", state: "muted" }] },
          ],
        },
        {
          title: "Left: roll to (0,3) → recurse",
          body:
            "The subtree under `(1, 4)` has returned, so the loop turns right once more - now the ball faces left. It slides one cell and stops at `(0, 3)` - `(0, 2)` is a wall.\n\n`(0, 3)` is new, so `dfs(0, 3)` is pushed and the whole spiral repeats one cell further.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "2,4": "visited", "0,3": "active", "0,2": "out", "4,4": "compare" }, caption: "stops at (0,3): (0,2) is a wall" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 3)", state: "active" },
                { name: "dfs(0, 4)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (0,3): down rolls to (1,3)",
          body:
            "At `(0, 3)`: up is the border, left is blocked by the wall at `(0, 2)`, right rolls back to the seen `(0, 4)`. Down: `(1, 3)` is open and `(2, 3)` is a wall, so the ball stops at `(1, 3)`.\n\nNew stop → another frame. The stack keeps growing while the ball finds new ground.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "2,4": "visited", "0,3": "visited", "1,3": "active", "2,3": "out", "4,4": "compare" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 3)", state: "active" },
                { name: "dfs(0, 3)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(0, 4)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Later: a long slide from (1,2)",
          body:
            "The search has already passed through `(1, 4)`, `(1, 0)`, `(0, 0)`, `(0, 1)`, `(2, 1)` and `(2, 2)`, and the ball now sits at `(1, 2)`.\n\nRoll down: `(2, 2)` open, `(3, 2)` open, `(4, 2)` open, then the bottom border. The ball stops at `(4, 2)` after a 3-cell slide.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: MAZE,
              states: {
                "0,4": "visited", "2,4": "visited", "0,3": "visited", "1,3": "visited", "1,4": "visited",
                "1,0": "visited", "0,0": "visited", "0,1": "visited", "2,1": "visited", "2,2": "visited",
                "1,2": "active", "3,2": "compare", "4,2": "compare", "4,4": "compare",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 2)", state: "active" },
                { name: "dfs(2, 2)", args: "waiting on the call", state: "waiting" },
                { name: "…", args: "7 more frames", state: "waiting" },
                { name: "dfs(0, 4)", args: "the original call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (4,2): right rolls to (4,4)",
          body:
            "`(4, 2)` is new, so it gets a frame. Right: `(4, 3)` open, `(4, 4)` open, then the right border - the ball stops exactly on the destination.\n\n`dfs(4, 4)` is called; its very first check is the destination test.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "1,2": "visited", "4,2": "visited", "4,3": "compare", "4,4": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 4)", state: "active" },
                { name: "dfs(4, 2)", args: "waiting on the call", state: "waiting" },
                { name: "…", args: "9 more frames", state: "waiting" },
                { name: "dfs(0, 4)", args: "the original call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Destination reached → True",
          body:
            "`(4, 4) == (4, 4)` is `True`: `dfs(4, 4)` returns `True` immediately. Every caller receives that `True` and returns it too, unwinding the whole stack.\n\nThe worst case explores every stop cell with 4 rolls each - `O(m·n·(m+n))` time.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "(r, c) == destination", left: "(4, 4)", op: "==", right: "(4, 4)", result: "True", verdict: "match", verdictText: "the ball can stop on the destination" },
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "1,2": "visited", "4,2": "visited", "4,4": "found" } },
            { kind: "answer", label: "return", value: "true", sub: "the ball stopped at (4, 4)" },
          ],
        },
      ],
    },
    {
      id: "bfs-rolling",
      name: "BFS rolling ball",
      tagline: "Same rolls, but stops are processed in discovery order - the first time the destination is popped, the answer is yes.",
      time: "O(m·n·(m+n))",
      space: "O(m·n)",
      pseudocode: [
        "roll(r, c, dr, dc):",
        "    while next cell is inside and open:",
        "        step one cell",
        "    return r, c",
        "queue = [start]; seen = {start}",
        "while queue:",
        "    r, c = queue.popleft()",
        "    if (r, c) == destination: return True",
        "    for (dr, dc) in [up, right, down, left]:",
        "        nr, nc = roll(r, c, dr, dc)",
        "        if (nr, nc) not in seen:",
        "            seen.add((nr, nc)); queue.append((nr, nc))",
        "return False",
      ],
      code: `from collections import deque

def has_path(maze, start, destination):
    rows, cols = len(maze), len(maze[0])
    start, destination = tuple(start), tuple(destination)
    queue = deque([start])
    seen = {start}

    def roll(r, c, dr, dc):
        while (0 <= r + dr < rows and 0 <= c + dc < cols
               and maze[r + dr][c + dc] == 0):
            r, c = r + dr, c + dc
        return r, c

    while queue:
        r, c = queue.popleft()
        if (r, c) == destination:
            return True
        for dr, dc in [(-1, 0), (0, 1), (1, 0), (0, -1)]:
            nr, nc = roll(r, c, dr, dc)
            if (nr, nc) not in seen:
                seen.add((nr, nc))
                queue.append((nr, nc))
    return False`,
      steps: [
        {
          title: "Start: queue = [(0,4)]",
          body:
            "BFS keeps a queue of stop cells to process. It begins with the start cell, already marked `seen`, and processes cells **first in, first out**.\n\nThat is the only difference from DFS - the same rolls, the same `seen` - but the order changes which stop the ball explores next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "active", "4,4": "compare" }, caption: "0 = open · 1 = wall · start (0, 4), destination (4, 4)" },
            { kind: "array", label: "queue", values: ["(0, 4)"], pointers: [{ name: "front", index: 0 }], caption: "pop from the left, push on the right" },
          ],
        },
        {
          title: "Pop (0,4) · not the goal",
          body:
            "The front cell is removed: `(0, 4)`. First check it against the destination: `(0, 4) == (4, 4)` is `False`.\n\nThen roll in all four directions and enqueue every stop that has never been seen.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "(r, c) == destination", left: "(0, 4)", op: "==", right: "(4, 4)", result: "False" },
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "active", "4,4": "compare" } },
            { kind: "array", label: "queue", values: [], caption: "just popped (0, 4)" },
          ],
        },
        {
          title: "Enqueue the stops: (2,4), (0,3)",
          body:
            "Rolling down slides to `(2, 4)` - new, enqueue it. Rolling left stops at `(0, 3)` - new, enqueue it. Rolling up and right cannot leave the border, so both return `(0, 4)`, already seen.\n\nThe queue now holds both discoveries, in the order they were found.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "2,4": "compare", "0,3": "compare", "1,4": "muted", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(2, 4)", "(0, 3)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "seen", value: "{ (0,4), (2,4), (0,3) }" }] },
          ],
        },
        {
          title: "Pop (2,4): nothing new",
          body:
            "`(2, 4) != (4, 4)`. Its four rolls land on `(0, 4)` (up), or back on `(2, 4)` itself (right, down, left - blocked immediately). All are in `seen`, so nothing is enqueued and the cell is simply discarded.\n\nBFS never dives deeper from here - it just moves to the next queue entry.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "2,4": "visited", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(0, 3)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop (0,3): down → (1,3)",
          body:
            "From `(0, 3)`: right returns `(0, 4)` (seen), up is the border, left is blocked by the wall at `(0, 2)`. Down slides one cell and stops at `(1, 3)` - `(2, 3)` is a wall - so `(1, 3)` joins the queue.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "0,4": "visited", "2,4": "visited", "0,3": "visited", "1,3": "compare", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(1, 3)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop (1,3): right and left",
          body:
            "`(1, 3)` is a crossroads: right stops at `(1, 4)` and left slides all the way to `(1, 0)`. Both are new, so both are enqueued - right first because it is tried first.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "1,3": "visited", "1,4": "compare", "1,2": "muted", "1,1": "muted", "1,0": "compare", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(1, 4)", "(1, 0)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop (1,4): a wasted stop",
          body:
            "`(1, 4)` has nothing new: up is `(0, 4)`, down is `(2, 4)`, right is the border, left rolls to `(1, 0)`. All seen already - the queue drops to `[(1, 0)]`.\n\nDFS would have dived into this dead end before trying anything else; BFS pays one cheap visit and moves on.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "1,4": "visited", "0,4": "visited", "2,4": "visited", "1,0": "compare", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(1, 0)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop (1,0): up and down",
          body:
            "From `(1, 0)`: up stops at `(0, 0)` and down stops at `(2, 0)` - both new. Right rolls back to `(1, 4)` (seen), left is the border.\n\nQueue: `[(0, 0), (2, 0)]`.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "1,0": "visited", "0,0": "compare", "2,0": "compare", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(0, 0)", "(2, 0)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Later: (2,2) finds the bottom lane",
          body:
            "The queue has ground through `(0, 0)` → `(0, 1)`, `(2, 0)` → `(2, 2)`, `(0, 1)` → `(2, 1)`, and `(2, 2)` is now at the front.\n\nRolling down from `(2, 2)`: `(3, 2)` open, `(4, 2)` open, bottom border - stop at `(4, 2)`. It is enqueued, so the queue below is the state right after.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: MAZE,
              states: {
                "0,4": "visited", "2,4": "visited", "0,3": "visited", "1,3": "visited", "1,4": "visited", "1,0": "visited",
                "0,0": "visited", "2,0": "visited", "0,1": "visited", "2,1": "visited", "2,2": "visited",
                "3,2": "compare", "4,2": "compare", "4,4": "compare",
              },
            },
            { kind: "array", label: "queue", values: ["(2, 1)", "(1, 2)", "(4, 2)"], pointers: [{ name: "front", index: 0 }], caption: "after (2, 2): it enqueued (1, 2) then (4, 2)" },
          ],
        },
        {
          title: "Pop (4,2): right → (4,4)",
          body:
            "After `(2, 1)` and `(1, 2)` are discarded, `(4, 2)` reaches the front. Rolling right slides over `(4, 3)` and stops at `(4, 4)` - the destination is enqueued.\n\nNote it is only a candidate for now: BFS confirms it when it reaches the front.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "maze", rows: MAZE, states: { "4,2": "visited", "4,3": "compare", "4,4": "compare" } },
            { kind: "array", label: "queue", values: ["(4, 4)", "(4, 0)"], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop (4,4) → return True",
          body:
            "The front is `(4, 4)`: `(4, 4) == (4, 4)` is `True` - return `true`.\n\nEvery stop is processed once and rolled at most 4 times, so BFS costs the same `O(m·n·(m+n))` as DFS, with the same `O(m·n)` memory.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "(r, c) == destination", left: "(4, 4)", op: "==", right: "(4, 4)", result: "True", verdict: "match", verdictText: "the ball can stop on the destination" },
            { kind: "matrix", label: "maze", rows: MAZE, states: { "4,2": "visited", "4,4": "found" } },
            { kind: "answer", label: "return", value: "true", sub: "the ball stopped at (4, 4)" },
          ],
        },
      ],
    },
  ],
};
