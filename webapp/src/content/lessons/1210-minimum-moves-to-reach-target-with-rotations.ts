import type { Lesson } from "../../lib/types";

export const minimumMovesToReachTargetWithRotations: Lesson = {
  question: 1210,
  statement:
    "An `n × n` grid holds a snake that spans two adjacent cells, starting horizontally at `(0, 0)` and `(0, 1)`. A move slides the whole snake one cell right or down (the destination cells must be empty), or rotates it - clockwise when horizontal, counterclockwise when vertical - when the two cells it would sweep into are empty. Return the minimum number of moves to reach `(n-1, n-2)` and `(n-1, n-1)`, or `-1` if it is impossible.",
  example: {
    input:
      "grid = [[0,0,0,0,0,1],[1,1,0,0,1,0],[0,0,0,0,1,1],[0,0,1,0,1,0],[0,1,1,0,0,0],[0,1,1,0,0,0]]",
    output: "11",
    explanation: "A shortest sequence is right, right, rotate clockwise, right, down, down, down, down, rotate counterclockwise, right, down.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "pair-bfs",
      name: "Literal BFS over both cells",
      tagline: "Store the snake as the pair of cells it occupies and test every move against the grid - the most direct simulation.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "q = deque([(start, 0)]); seen = {start}",
        "while q:",
        "    (a, b), d = q.popleft()",
        "    if (a, b) == goal: return d",
        "    for each legal move from (a, b):",
        "        if new state not in seen:",
        "            seen.add(new state)",
        "            q.append((new state, d + 1))",
        "return -1",
      ],
      code: `from collections import deque
def minimum_moves(grid):
    n = len(grid)
    goal = ((n-1, n-2), (n-1, n-1))
    q = deque([(((0, 0), (0, 1)), 0)])
    seen = {((0, 0), (0, 1))}
    while q:
        (a, b), d = q.popleft()
        if (a, b) == goal:
            return d
        (r1, c1), (r2, c2) = a, b
        cand = []
        for dr, dc in ((0, 1), (1, 0)):
            if r2+dr < n and c2+dc < n and grid[r1+dr][c1+dc] == grid[r2+dr][c2+dc] == 0:
                cand.append(((r1+dr, c1+dc), (r2+dr, c2+dc)))
        if r1 == r2 and r1+1 < n and grid[r1+1][c1] == grid[r1+1][c2] == 0:
            cand.append(((r1, c1), (r1+1, c1)))
        if c1 == c2 and c1+1 < n and grid[r1][c1+1] == grid[r2][c1+1] == 0:
            cand.append(((r1, c1), (r1, c1+1)))
        for s in cand:
            if s not in seen:
                seen.add(s)
                q.append((s, d + 1))
    return -1`,
      steps: [
        {
          title: "The state is both cells",
          body:
            "The snake always occupies exactly two adjacent cells, so the most literal state is the pair `(a, b)`. The queue starts with that pair at distance 0, and `seen` starts with the same pair.\n\nFrom here every move is spelled out explicitly: slide right, slide down, or rotate - each checked against the grid.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "snake at (0,0) and (0,1); 1 = wall",
            },
            {
              kind: "vars",
              items: [
                { name: "state", value: "((0,0), (0,1))" },
                { name: "dist", value: "0" },
                { name: "queued", value: "1 state" },
              ],
            },
          ],
        },
        {
          title: "Pop the start, compare with the goal",
          body:
            "Pop the only state: `a = (0,0)`, `b = (0,1)`, `d = 0`. The goal is `((5,4), (5,5))` - highlighted below - and we are nowhere near it, so the state is expanded.\n\nOnly two directions exist in this problem: right and down. Each shifts both cells by the same offset.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "5,4": "active",
                "5,5": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "goal highlighted: horizontal at (5,4)-(5,5)",
            },
            {
              kind: "vars",
              items: [
                { name: "(a, b)", value: "((0,0), (0,1))" },
                { name: "d", value: "0" },
                { name: "at goal?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Right: (0,2) is empty",
          body:
            "For the right slide both cells shift one column. `(0,1)` is already occupied - so it is empty - and the only new cell is `(0,2)`, with `grid[0][2] = 0`.\n\nThis move is legal.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "checking the cell the snake would enter",
            },
            {
              kind: "vars",
              items: [
                { name: "grid[0][2]", value: "0 → free", state: "found" },
                { name: "right", value: "legal" },
              ],
            },
          ],
        },
        {
          title: "Down: (1,0) is a wall",
          body:
            "Sliding down shifts both cells one row down, so it needs `(1,0)` and `(1,1)` to be empty. `grid[1][0] = 1` - a wall.\n\nOne blocked cell is enough to kill the move.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "active",
                "1,1": "active",
                "0,5": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "cells below the snake",
            },
            {
              kind: "vars",
              items: [
                { name: "grid[1][0]", value: "1 → wall", state: "muted" },
                { name: "grid[1][1]", value: "1 → wall", state: "muted" },
                { name: "down", value: "blocked" },
              ],
            },
          ],
        },
        {
          title: "Rotate: same two cells → blocked",
          body:
            "A clockwise rotation from horizontal turns `(r, c), (r, c+1)` into `(r, c), (r+1, c)` - the two cells under the snake are exactly the ones the down move needed.\n\nSo the single check on `(1,0)` and `(1,1)` rejects both moves at once.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "active",
                "1,1": "active",
                "0,5": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "rotation needs the 2×2 block to be empty",
            },
            {
              kind: "vars",
              items: [
                { name: "rotate", value: "blocked" },
                { name: "candidates", value: "1 (right only)" },
              ],
            },
          ],
        },
        {
          title: "Enqueue the survivor at d = 1",
          body:
            "Only the right move survived, so the queue becomes `[(((0,1), (0,2)), 1)]`. A state enters `seen` exactly when it is enqueued, which is what keeps the search from doing the same work twice.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,1": "found",
                "0,2": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "snake after one right slide",
            },
            {
              kind: "vars",
              items: [
                { name: "queued", value: "((0,1), (0,2))" },
                { name: "dist", value: "1" },
                { name: "seen", value: "2 states" },
              ],
            },
          ],
        },
        {
          title: "Level 2 opens three doors",
          body:
            "Two right slides put the snake at `((0,2), (0,3))` with `d = 2`. Right needs `(0,4) = 0` - free. Down needs `(1,2)` and `(1,3)` - both 0, so the down slide is legal **and** so is the clockwise rotation.\n\nThree states enter the queue at distance 3.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,2": "found",
                "0,3": "found",
                "0,4": "active",
                "1,2": "active",
                "1,3": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "new cells for right, down and rotate",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "((0,3), (0,4))" },
                { name: "down", value: "((1,2), (1,3))" },
                { name: "rotate", value: "((0,2), (1,2))" },
                { name: "dist", value: "3" },
              ],
            },
          ],
        },
        {
          title: "seen blocks the way back",
          body:
            "Expand the vertical state `((0,2), (1,2))`, reached by rotating at distance 3. Rotating counterclockwise would return to `((0,2), (0,3))` - a state already enqueued at distance 2.\n\nThe test `s not in seen` rejects it. Without `seen`, the search would bounce between the two orientations forever.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,2": "found",
                "1,2": "found",
                "0,3": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "rotating would land back on (0,2)-(0,3)",
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "((0,2), (0,3))" },
                { name: "in seen?", value: "yes → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The goal pops at distance 11",
          body:
            "BFS pops states in distance order, so the first time the goal `((5,4), (5,5))` leaves the queue, 11 is guaranteed to be minimal - every shorter path was fully explored first.\n\nOn this grid each state is expanded at most once, which is what makes the search fast.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "5,4": "found",
                "5,5": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "snake horizontal in the bottom-right corner",
            },
            { kind: "answer", label: "return", value: "11", sub: "minimum moves" },
          ],
        },
      ],
    },
    {
      id: "compact-bfs",
      name: "BFS over (top-left, orientation)",
      tagline: "Since the snake only moves right or down, one cell plus a boolean already describes it - and only the new cells need checking.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "level, q, seen = 0, [(0, 0, horizontal)], set()",
        "while q:",
        "    for (r, c, vertical) in q:",
        "        if state in seen: continue",
        "        if state == target: return level",
        "        seen.add(state)",
        "        if horizontal:",
        "            right if grid[r][c+2] is empty",
        "            down / rotate if grid[r+1][c] and grid[r+1][c+1] are empty",
        "        else:  # vertical",
        "            down if grid[r+2][c] is empty",
        "            right / rotate if grid[r][c+1] and grid[r+1][c+1] are empty",
        "    level += 1",
        "return -1",
      ],
      code: `def minimum_moves(grid):
    n = len(grid)
    level, q, seen = 0, [(0, 0, False)], set()
    while q:
        nxt = []
        for r, c, vertical in q:
            if (r, c, vertical) in seen:
                continue
            if (r, c, vertical) == (n-1, n-2, False):
                return level
            seen.add((r, c, vertical))
            if not vertical:
                if c+2 < n and grid[r][c+2] == 0:
                    nxt.append((r, c+1, vertical))
                if r+1 < n and grid[r+1][c] == grid[r+1][c+1] == 0:
                    nxt.append((r+1, c, vertical))
                    nxt.append((r, c, not vertical))
            else:
                if r+2 < n and grid[r+2][c] == 0:
                    nxt.append((r+1, c, vertical))
                if c+1 < n and grid[r][c+1] == grid[r+1][c+1] == 0:
                    nxt.append((r, c+1, vertical))
                    nxt.append((r, c, not vertical))
        q, level = nxt, level + 1
    return -1`,
      steps: [
        {
          title: "Drop the second cell",
          body:
            "The snake only ever moves right or down, so the top-left cell `(r, c)` plus the orientation fixes the other cell: horizontal → `(r, c+1)`, vertical → `(r+1, c)`.\n\nOne state is now `(r, c, vertical)` - half the key - and the target is simply `(n-1, n-2, horizontal)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "horizontal at (0,0): cells (0,0) and (0,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "0" },
                { name: "vertical", value: "False" },
                { name: "level", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Right: check only (0,2)",
          body:
            "The two occupied cells are empty by construction, so a right slide only has to check the cell it enters: `c + 2 = 2 < 6` and `grid[0][2] = 0`.\n\nLegal - `(0, 1, False)` is enqueued.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "the only new cell for a right slide",
            },
            {
              kind: "vars",
              items: [
                { name: "c + 2", value: "2 < 6" },
                { name: "grid[0][2]", value: "0 → free", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Down / rotate: (1,0) and (1,1) are walls",
          body:
            "A down slide enters `(1,0)` and `(1,1)`; a clockwise rotation sweeps exactly those two cells. `grid[1][0] = 1` kills both moves with one test.\n\nThis shared check is why the rotation lives inside the same `if` as the down move.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "active",
                "1,1": "active",
                "0,5": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "cells below the snake",
            },
            {
              kind: "vars",
              items: [
                { name: "grid[1][0]", value: "1 → wall", state: "muted" },
                { name: "down / rotate", value: "blocked" },
              ],
            },
          ],
        },
        {
          title: "Level 1 frontier",
          body:
            "After the first expansion the queue holds a single state: `(0, 1, False)` at `level = 1`. Every state in the queue has been reached in exactly `level` moves.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,1": "found",
                "0,2": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "q = [(0, 1, False)]",
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1" },
                { name: "queue", value: "1 state" },
              ],
            },
          ],
        },
        {
          title: "Level 2: right again",
          body:
            "Pop `(0, 1, False)`: the right check is `c + 2 = 3 < 6` and `grid[0][3] = 0` - free, so `(0, 2, False)` is enqueued.\n\nThe down / rotate check hits `grid[1][1] = 1` and is rejected.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,1": "found",
                "0,2": "found",
                "0,3": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "right needs (0,3); down / rotate would need (1,1) and (1,2)",
            },
            {
              kind: "vars",
              items: [
                { name: "grid[0][3]", value: "0 → free", state: "found" },
                { name: "grid[1][1]", value: "1 → wall", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Level 3: three states at once",
          body:
            "From `(0, 2, False)`: right enters `(0,4)` - free. Down enters `(1,2)` and `(1,3)` - both free, so `(1, 2, False)` and the rotation `(0, 2, True)` are enqueued too.\n\nOne state can branch into three.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,2": "found",
                "0,3": "found",
                "0,4": "active",
                "1,2": "active",
                "1,3": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "new cells for right, down and rotate",
            },
            {
              kind: "vars",
              items: [
                { name: "(0,3,False)", value: "right" },
                { name: "(1,2,False)", value: "down" },
                { name: "(0,2,True)", value: "rotate" },
              ],
            },
          ],
        },
        {
          title: "Frontier after level 3",
          body:
            "The next queue holds exactly three states: `(0,3,False)`, `(1,2,False)` and `(0,2,True)`. The highlighted cells are every cell touched by at least one of them.\n\n`seen` is checked when a state is popped, so a state may be queued twice - cheap, and harmless.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "0,2": "active",
                "0,3": "active",
                "0,4": "active",
                "1,2": "active",
                "1,3": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "all cells occupied by a level-3 state",
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "3" },
                { name: "queue", value: "3 states" },
              ],
            },
          ],
        },
        {
          title: "Level 8: down hits the bottom edge",
          body:
            "Eight moves in, the snake is vertical at `(4, 3)` - occupying `(4,3)` and `(5,3)`. A down slide would need `r + 2 = 6`, which is outside the 6×6 grid.\n\nThis is a bounds check, not a wall check: the `r+2 < n` test fails before the grid is even indexed.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "4,3": "found",
                "5,3": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "vertical at (4,3): cells (4,3) and (5,3)",
            },
            {
              kind: "vars",
              items: [
                { name: "r + 2", value: "6 = n → out" },
                { name: "down", value: "blocked" },
              ],
            },
          ],
        },
        {
          title: "Level 8: right / rotate are free",
          body:
            "The horizontal check needs `(4,4)` and `(5,4)`: both are 0. So the snake can slide right to `(4, 4, True)` or rotate counterclockwise to `(4, 3, False)` - both at level 9.\n\nThe rotation is the useful one: from `(4,3,False)` a right slide reaches `(4,4,False)` at level 10, and one more down slide lands on the goal at level 11.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "4,3": "found",
                "5,3": "found",
                "4,4": "active",
                "5,4": "active",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "cells to the right of the vertical snake",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "(4, 4, True)" },
                { name: "rotate", value: "(4, 3, False)" },
                { name: "level", value: "9" },
              ],
            },
          ],
        },
        {
          title: "The target pops at level 11",
          body:
            "`(5, 4, False)` is the target `(n-1, n-2, horizontal)`. It is popped at level 11, and because BFS processes levels in order, no shorter sequence exists.\n\nThe whole search visited at most `2 · n²` states - one per cell and orientation.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0, 0, 1],
                [1, 1, 0, 0, 1, 0],
                [0, 0, 0, 0, 1, 1],
                [0, 0, 1, 0, 1, 0],
                [0, 1, 1, 0, 0, 0],
                [0, 1, 1, 0, 0, 0],
              ],
              states: {
                "5,4": "found",
                "5,5": "found",
                "0,5": "out",
                "1,0": "out",
                "1,1": "out",
                "1,4": "out",
                "2,4": "out",
                "2,5": "out",
                "3,2": "out",
                "3,4": "out",
                "4,1": "out",
                "4,2": "out",
                "5,1": "out",
                "5,2": "out",
              },
              caption: "target: horizontal snake at (5,4)-(5,5)",
            },
            { kind: "answer", label: "return", value: "11", sub: "levels 0 … 11 · O(n²) states" },
          ],
        },
      ],
    },
  ],
};
