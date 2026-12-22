import type { Lesson } from "../../lib/types";

/** The canonical example grid. */
const base: number[][] = [
  [1, 1, 1],
  [1, 1, 0],
  [1, 0, 1],
];

/** A copy of the grid with the given cells repainted to the new color 2. */
const filled = (cells: [number, number][]): number[][] => {
  const out = base.map((row) => [...row]);
  for (const [r, c] of cells) out[r][c] = 2;
  return out;
};

export const floodFill: Lesson = {
  question: 733,
  statement:
    "You are given an `m × n` grid `image`, a starting pixel `(sr, sc)` and a new `color`. Repaint the starting pixel and every pixel connected to it 4-directionally (up, down, left, right) that has the same value as the starting pixel. Pixels of other values - and same-valued pixels cut off by them - keep their color.",
  example: {
    input: "image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2",
    output: "[[2,2,2],[2,2,0],[2,0,1]]",
    explanation:
      "The 1-region connected to (1,1) has six cells. (2,2) is also a 1 but touches the region only diagonally, so it stays 1.",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "sweep-until-stable",
      name: "Sweep until nothing changes",
      tagline: "No recursion, no queue: repaint any cell touching the growing region, pass after pass, until a pass paints nothing.",
      time: "O((m · n)²)",
      space: "O(1) extra",
      pseudocode: [
        "color0 = image[sr][sc]",
        "if color0 == color: return image",
        "image[sr][sc] = color",
        "repeat:",
        "    changed = false",
        "    for every cell (r, c) of the grid:",
        "        if image[r][c] != color0: skip",
        "        if any 4-neighbour already equals color:",
        "            image[r][c] = color; changed = true",
        "until changed is false",
        "return image",
      ],
      code: `def flood_fill(image, sr, sc, color):
    color0 = image[sr][sc]
    if color0 == color:
        return image
    image[sr][sc] = color
    changed = True
    while changed:
        changed = False
        for r in range(len(image)):
            for c in range(len(image[0])):
                if image[r][c] != color0:
                    continue
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < len(image) and 0 <= nc < len(image[0]) and image[nr][nc] == color:
                        image[r][c] = color
                        changed = True
                        break
    return image`,
      steps: [
        {
          title: "Seed (1,1) holds 1",
          body:
            "The fill starts from one pixel. Read its value first: `color0 = image[1][1] = 1`. That value defines the region - only cells that currently hold a 1 will ever be repainted.\n\nThe target `color` is 2. Since `1 != 2` there is real work to do.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: base,
              states: { "1,1": "active" },
              caption: "the starting pixel",
            },
            {
              kind: "vars",
              items: [
                { name: "color0", value: "image[1][1] = 1" },
                { name: "color", value: "2" },
                { name: "same?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Paint the seed",
          body:
            "The starting pixel always belongs to the region, so it is repainted at once: `image[1][1] = 2`. It now acts as the source that neighbouring 1s can touch.\n\n`changed` starts as True so at least one full sweep runs.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([[1, 1]]),
              states: { "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "True", state: "active" },
                { name: "pass", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · (0,0): no painted neighbour",
          body:
            "Now the whole grid is swept in row-major order. At (0,0) the value is 1, so it is a candidate. Check its four neighbours: (0,1) = 1 and (1,0) = 1 - the diagonal (1,1) does not count.\n\nNeither neighbour is 2 yet, so nothing happens to this cell.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([[1, 1]]),
              states: { "0,0": "compare", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0,0) = 1" },
                { name: "neighbours", value: "(0,1) = 1 · (1,0) = 1" },
                { name: "paint?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · (0,1): below is 2 → paint",
          body:
            "Next cell (0,1) is also a 1. Its neighbour below is (1,1), which was painted 2. A 1 touching a painted cell belongs to the same region, so `image[0][1] = 2` and `changed` becomes True.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [1, 1],
                [0, 1],
              ]),
              states: { "0,1": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0,1) = 1" },
                { name: "neighbour", value: "(1,1) = 2" },
                { name: "paint?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · (0,2): left neighbour is fresh",
          body:
            "(0,2) is a 1 and its left neighbour (0,1) was painted moments ago **in this same pass**. Because the sweep paints immediately, the wave can travel forward within one pass.\n\n`image[0][2] = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [1, 1],
                [0, 1],
                [0, 2],
              ]),
              states: { "0,2": "found", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0,2) = 1" },
                { name: "neighbour", value: "(0,1) = 2 (painted this pass)" },
                { name: "paint?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · (1,0): also touches (1,1)",
          body:
            "The sweep continues. (1,0) is a 1 and its right neighbour is (1,1) = 2 - the same reasoning applies, so `image[1][0] = 2`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [1, 1],
                [0, 1],
                [0, 2],
                [1, 0],
              ]),
              states: { "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(1,0) = 1" },
                { name: "neighbour", value: "(1,1) = 2" },
                { name: "paint?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · (2,0): above is painted",
          body:
            "Row 2: (2,0) is a 1 and (1,0) above it was just painted, so `image[2][0] = 2`. The pass ends with `changed = True`, which means another full sweep is required.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [1, 1],
                [0, 1],
                [1, 0],
                [0, 2],
                [2, 0],
              ]),
              states: { "2,0": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(2,0) = 1" },
                { name: "neighbour", value: "(1,0) = 2" },
                { name: "changed", value: "True → go again", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pass 2 · (0,0) finally paints",
          body:
            "In pass 1, (0,0) was checked before its neighbours had been painted. On the second sweep both (0,1) and (1,0) are 2, so `image[0][0] = 2`.\n\nThat is the cost of the brute force: information moves only one cell per pass in the unlucky direction.",
          pseudoLine: 9,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "One step per pass",
            text: "A long corridor can need as many passes as it has cells - each pass is O(m · n), giving O((m · n)²) in the worst case.",
          },
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [1, 1],
                [0, 1],
                [1, 0],
                [0, 2],
                [2, 0],
                [0, 0],
              ]),
              states: { "0,0": "found", "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0,0) = 1" },
                { name: "neighbours", value: "(0,1) = 2 · (1,0) = 2" },
                { name: "paint?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pass 3 · (2,2) is never painted",
          body:
            "(2,2) is still a 1, but look at its neighbours: (1,2) = 0 and (2,1) = 0. Its diagonal neighbour (1,1) is 2, yet diagonals do not connect.\n\nDuring pass 3 no cell is painted, so `changed` stays False and the loop stops.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [0, 2],
                [2, 0],
                [1, 1],
              ]),
              states: { "2,2": "compare", "1,2": "muted", "2,1": "muted" },
              caption: "the diagonal 2 at (1,1) is not a neighbour",
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(2,2) = 1" },
                { name: "neighbours", value: "(1,2) = 0 · (2,1) = 0" },
                { name: "changed", value: "False → stop" },
              ],
            },
          ],
        },
        {
          title: "Return the image",
          body:
            "Every pass painted at least one cell until pass 3 painted none - the region cannot grow further. Six cells became 2 and (2,2) is untouched.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "image (final)",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [0, 2],
                [2, 0],
                [1, 1],
              ]),
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,2": "out",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[2,2,2],[2,2,0],[2,0,1]]",
              sub: "6 cells repainted · (2,2) stays 1",
            },
          ],
        },
      ],
    },
    {
      id: "dfs",
      name: "DFS (recursive)",
      tagline: "Paint a cell, then recurse into its four neighbours. The call stack remembers where to continue.",
      time: "O(m · n)",
      space: "O(m · n) recursion",
      pseudocode: [
        "color0 = image[sr][sc]",
        "if color0 == color: return image",
        "dfs(r, c):",
        "    if (r, c) is outside the grid: return",
        "    if image[r][c] != color0: return",
        "    image[r][c] = color",
        "    for each neighbour (nr, nc) of (r, c):",
        "        dfs(nr, nc)",
        "dfs(sr, sc)",
        "return image",
      ],
      code: `def flood_fill(image, sr, sc, color):
    color0 = image[sr][sc]
    if color0 == color:
        return image
    def dfs(r, c):
        if not (0 <= r < len(image) and 0 <= c < len(image[0])):
            return
        if image[r][c] != color0:
            return
        image[r][c] = color
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc)
    dfs(sr, sc)
    return image`,
      steps: [
        {
          title: "Seed (1,1) holds 1",
          body:
            "Same start as before: `color0 = image[1][1] = 1` and the target is 2. Because they differ, we call `dfs(1, 1)` instead of returning early.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: base,
              states: { "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "color0", value: "1" },
                { name: "color", value: "2" },
                { name: "call", value: "dfs(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "dfs(1,1) paints the seed",
          body:
            "Inside `dfs`, two guards run first: (1,1) is inside the grid, and `image[1][1] = 1` equals `color0`. Both pass, so the cell is painted: `image[1][1] = 2`.\n\nThen the function starts recursing into its four neighbours.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([[1, 1]]),
              states: { "1,1": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [{ name: "dfs(1, 1)", args: "1 = color0 → paint", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "inside grid?", value: "yes" },
                { name: "image[1][1]", value: "1 = color0" },
              ],
            },
          ],
        },
        {
          title: "Up neighbour (0,1) paints",
          body:
            "The first neighbour tried is up: `(0,1)`. It is inside the grid and `image[0][1] = 1` equals `color0`, so the call paints it: `image[0][1] = 2`.\n\nThe new frame now sits on top of the stack.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
              ]),
              states: { "0,1": "found", "1,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(0, 1)", args: "paints 2", state: "active" },
                { name: "dfs(1, 1)", args: "waiting on up", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Up again: (-1,1) is outside",
          body:
            "From (0,1) the up neighbour is (-1,1). The bounds guard computes `0 <= -1 < 3` → False, so the call returns immediately without touching the grid.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
              ]),
              states: { "0,1": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(-1, 1)", args: "row -1 → outside → return", state: "returning" },
                { name: "dfs(0, 1)", args: "waiting on up", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "inside grid?", value: "no → return" }] },
          ],
        },
        {
          title: "Down: (1,1) is already 2",
          body:
            "The next neighbour is down: (1,1). It is inside the grid, but `image[1][1] = 2` no longer equals `color0 = 1` - the second guard fires and returns.\n\nThis is what stops the recursion from going in circles.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
              ]),
              states: { "0,1": "found", "1,1": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(1, 1)", args: "image = 2 ≠ 1 → return", state: "returning" },
                { name: "dfs(0, 1)", args: "waiting on down", state: "waiting" },
                { name: "dfs(1, 1)", args: "original call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left: dfs(0,0) paints",
          body:
            "After up and down, the loop tries left: (0,0). It holds a 1, so it is painted: `image[0][0] = 2`. The stack grows one frame deeper.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 1],
              ]),
              states: { "0,0": "found", "0,1": "found", "1,1": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(0, 0)", args: "paints 2", state: "active" },
                { name: "dfs(0, 1)", args: "waiting on left", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Down the left edge: (1,0) paints",
          body:
            "From (0,0) the neighbours are tried in order; down is (1,0), which holds a 1 → `image[1][0] = 2`.\n\nNotice up and left were out of bounds and right led back to (0,1), already painted - only down found new work.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [1, 1],
              ]),
              states: { "1,0": "found", "0,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(1, 0)", args: "paints 2", state: "active" },
                { name: "dfs(0, 0)", args: "waiting on down", state: "waiting" },
                { name: "dfs(0, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2,0) paints the corner",
          body:
            "Down again: (2,0) holds a 1 → `image[2][0] = 2`. The stack is now five calls deep - that depth is exactly the space cost of this approach.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [2, 0],
                [1, 1],
              ]),
              states: { "2,0": "found", "1,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(2, 0)", args: "paints 2", state: "active" },
                { name: "dfs(1, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 1)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right: (2,1) is a 0 → return",
          body:
            "From (2,0) the right neighbour is (2,1), which holds 0. `0 != 1` fails the color guard, so nothing is painted and no further call is made.\n\nWhen all neighbours of a frame are done, the frame returns and its caller continues.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [2, 0],
                [1, 1],
              ]),
              states: { "2,1": "muted", "2,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(2, 1)", args: "image = 0 ≠ 1 → return", state: "returning" },
                { name: "dfs(2, 0)", args: "waiting on right", state: "waiting" },
                { name: "dfs(1, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "After unwinding, (0,2) paints",
          body:
            "All the calls on the left side return one by one. Back in `dfs(0, 1)`, the only neighbour left is right: (0,2), still a 1 → `image[0][2] = 2`.\n\nEvery reachable 1 is now painted.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [2, 0],
                [1, 1],
                [0, 2],
              ]),
              states: { "0,2": "found", "0,1": "visited" },
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "dfs(0, 2)", args: "paints 2", state: "active" },
                { name: "dfs(0, 1)", args: "right branch", state: "waiting" },
                { name: "dfs(1, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return the image",
          body:
            "The stack empties and the final grid is returned. (2,2) is never visited: its only neighbours are 0s, so no call ever reaches it.\n\nEach cell is entered at most once, so the total work is O(m · n); the stack can hold every cell, hence O(m · n) space.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "image (final)",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [2, 0],
                [1, 1],
                [0, 2],
              ]),
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,2": "out",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[2,2,2],[2,2,0],[2,0,1]]",
              sub: "O(m · n) time · O(m · n) recursion",
            },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS (queue)",
      tagline: "Push the seed, then pop cells one by one, painting and pushing their neighbours - a queue instead of recursion.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "color0 = image[sr][sc]",
        "if color0 == color: return image",
        "queue = [(sr, sc)]",
        "while queue is not empty:",
        "    (r, c) = pop from the front",
        "    if (r, c) outside the grid or image[r][c] != color0: continue",
        "    image[r][c] = color",
        "    push (r±1, c) and (r, c±1)",
        "return image",
      ],
      code: `from collections import deque
def flood_fill(image, sr, sc, color):
    color0 = image[sr][sc]
    if color0 == color:
        return image
    queue = deque([(sr, sc)])
    while queue:
        r, c = queue.popleft()
        if not (0 <= r < len(image) and 0 <= c < len(image[0])) or image[r][c] != color0:
            continue
        image[r][c] = color
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            queue.append((r + dr, c + dc))
    return image`,
      steps: [
        {
          title: "Seed (1,1) holds 1",
          body:
            "Read the starting value: `color0 = image[1][1] = 1`, target 2. Different, so the search begins.\n\nBFS keeps its frontier in a queue - first in, first out - so cells are painted in rings around the seed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: base,
              states: { "1,1": "active" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: [],
              caption: "empty before the seed is pushed",
            },
            {
              kind: "vars",
              items: [
                { name: "color0", value: "1" },
                { name: "color", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Enqueue the seed",
          body:
            "The seed is the only cell known to be in the region so far, so it is pushed: `queue = deque([(1, 1)])`.\n\nFrom now on the loop is always: take the front, test it, paint it, push its neighbours.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: base,
              states: { "1,1": "active" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: ["(1,1)"],
              pointers: [{ name: "front", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Pop (1,1): paint, push neighbours",
          body:
            "Pop the front: `(1,1)`. It is inside the grid and `image[1][1] = 1` equals `color0`, so paint it 2 and push all four neighbours - down, up, right, left, in that order.\n\nNo neighbour is checked yet; validity is tested when each one is popped.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([[1, 1]]),
              states: { "1,1": "found", "0,1": "compare", "2,1": "compare", "1,0": "compare", "1,2": "compare" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: ["(2,1)", "(0,1)", "(1,0)", "(1,2)"],
              pointers: [{ name: "front", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1,1)" },
                { name: "image[1][1]", value: "1 = color0 → paint" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,1): 0 ≠ 1 → skip",
          body:
            "The front is (2,1). Its value is 0, which is not `color0 = 1` - this cell is a wall, not part of the region. The `continue` skips it: nothing painted, nothing pushed.\n\nIt is simply dropped from the queue.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([[1, 1]]),
              states: { "2,1": "muted", "1,1": "found" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: ["(0,1)", "(1,0)", "(1,2)"],
              pointers: [{ name: "front", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(2,1)" },
                { name: "image[2][1]", value: "0 ≠ 1 → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,1): paint, push neighbours",
          body:
            "Now (0,1) is popped: value 1 → paint 2 and push its four neighbours. Two of them, (1,1) and (-1,1), are repeats or off the board - they will be filtered later.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
              ]),
              states: { "0,1": "found", "1,1": "found", "0,2": "compare", "0,0": "compare" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: ["(1,0)", "(1,2)", "(1,1)", "(-1,1)", "(0,2)", "(0,0)"],
              pointers: [{ name: "front", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Pop (1,0): paint, push neighbours",
          body:
            "`(1,0)` holds a 1 → paint it and push (2,0), (0,0), (1,1), (1,-1). The queue is getting long: that is normal, BFS trades memory for an even, ring-by-ring order.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
                [1, 0],
              ]),
              states: { "1,0": "found", "2,0": "compare", "0,0": "compare" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: ["(1,2)", "(1,1)", "(-1,1)", "(0,2)", "(0,0)", "(2,0)", "…"],
              pointers: [{ name: "front", index: 0, tone: "mint" }],
              caption: "… = more entries already waiting",
            },
          ],
        },
        {
          title: "Pop (1,2): 0 ≠ 1 → skip",
          body:
            "`(1,2)` holds 0 - the wall on the right side of the seed. It is skipped exactly like (2,1).\n\nBecause walls are never painted, they are never able to push their neighbours either.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
                [1, 0],
              ]),
              states: { "1,2": "muted", "1,1": "found" },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: ["(1,1)", "(-1,1)", "(0,2)", "(0,0)", "(2,0)", "…"],
              pointers: [{ name: "front", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Pop (1,1) again: already 2 → skip",
          body:
            "`(1,1)` was pushed a second time by (0,1), but it is already painted: `image[1][1] = 2 ≠ 1`, so the guard skips it.\n\nThe color check doubles as the visited check - there is no separate `seen` set.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "image",
              rows: filled([
                [0, 1],
                [1, 1],
                [1, 0],
              ]),
              states: { "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1,1) (again)" },
                { name: "image[1][1]", value: "2 ≠ 1 → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Queue drains → final image",
          body:
            "The remaining entries are processed the same way: (0,2), (0,0) and (2,0) are painted, offsets off the board and repeats are skipped. (2,2) is never pushed, because both cells next to it are walls.\n\nWhen the queue is empty the whole region has been painted - O(m · n) time, O(m · n) queue space.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "image (final)",
              rows: filled([
                [0, 0],
                [0, 1],
                [1, 0],
                [2, 0],
                [1, 1],
                [0, 2],
              ]),
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,2": "out",
              },
            },
            {
              kind: "array",
              label: "queue (left = front)",
              values: [],
              caption: "empty → while loop ends",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[2,2,2],[2,2,0],[2,0,1]]",
              sub: "O(m · n) time · O(m · n) space",
            },
          ],
        },
      ],
    },
  ],
};
