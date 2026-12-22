import type { Lesson } from "../../lib/types";

export const coloringABorder: Lesson = {
  question: 1034,
  statement:
    "You are given an `m × n` grid of colors, a starting cell `(row, col)` and a new `color`. Two cells are connected when they share an edge and have the same color. Color the border of the connected component that contains `(row, col)`: a component cell is on the border when at least one of its four sides touches the outside of the grid or a cell of a different color.",
  example: {
    input: "grid = [[1,1],[1,2]], row = 0, col = 0, color = 3",
    output: "[[3,3],[3,2]]",
    explanation:
      "The 1s at (0,0), (0,1) and (1,0) form one component - each one touches an edge or the 2, so all three become 3. The 2 is untouched.",
  },
  tags: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "collect-then-test",
      name: "Collect, then test",
      tagline: "Flood the component first, then ask every cell whether one of its sides fails.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "old = grid[row][col]",
        "component = flood from (row, col) over cells of colour old",
        "borders = []",
        "for (r, c) in component:",
        "    if a neighbour is outside the grid or has a different colour:",
        "        borders.append((r, c))",
        "for (r, c) in borders: grid[r][c] = color",
        "return grid",
      ],
      code: `def color_border(grid, row, col, color):
    m, n, old = len(grid), len(grid[0]), grid[row][col]
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    component, stack = {(row, col)}, [(row, col)]
    while stack:
        r, c = stack.pop()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if (0 <= nr < m and 0 <= nc < n and grid[nr][nc] == old
                    and (nr, nc) not in component):
                component.add((nr, nc))
                stack.append((nr, nc))
    borders = []
    for r, c in component:
        if any(not (0 <= r + dr < m and 0 <= c + dc < n)
               or grid[r + dr][c + dc] != old for dr, dc in dirs):
            borders.append((r, c))
    for r, c in borders:
        grid[r][c] = color
    return grid`,
      steps: [
        {
          title: "Seed: old = 1",
          body:
            "The colour we expand is whatever sits at the start cell: `grid[0][0] = 1`. Every cell reachable from here through 1s belongs to the same component.\n\nA new `color = 3` will later replace only the cells on that component's rim.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active" },
              caption: "start (row, col) = (0, 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "old", value: "1" },
                { name: "color", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Flood the 1s",
          body:
            "From (0,0) every equal-coloured neighbour is pushed: right (0,1) and down (1,0). From those, (1,1) is checked too - but it holds 2, a different colour, so it is never added.\n\nThe component is exactly the three 1s. The 2 is outside it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "muted" },
              caption: "3 cells in the component · (1,1) rejected: colour 2",
            },
            {
              kind: "vars",
              items: [
                { name: "component", value: "3 cells" },
                { name: "stack", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "Test (0,0): read its four sides",
          body:
            "Second pass. For each component cell, first compute its four neighbours - the decision comes after.\n\nUp and left leave the grid; right and down are 1s.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "no cell" },
                { name: "left", value: "no cell" },
                { name: "right", value: "1" },
                { name: "down", value: "1" },
              ],
            },
          ],
        },
        {
          title: "(0,0) fails → border",
          body:
            "A missing neighbour or one with a different colour makes the cell a border cell. Up and left are missing, so (0,0) is appended to `borders`.\n\nNothing is painted yet - the list is only collected.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "found" },
              caption: "borders = [(0,0)]",
            },
          ],
        },
        {
          title: "Test (0,1): three sides fail",
          body:
            "Neighbours of (0,1): up and right are outside the grid, down is the 2 at (1,1), left is the 1 at (0,0).\n\nThree sides fail the test, so (0,1) is border as well.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "active", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "no cell" },
                { name: "right", value: "no cell" },
                { name: "down", value: "2" },
                { name: "left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Test (1,0): bottom-left corner",
          body:
            "Neighbours of (1,0): down and left are outside, up is 1, right is 2.\n\nAgain several sides fail → (1,0) is the third and last border cell.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "active", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "down", value: "no cell" },
                { name: "left", value: "no cell" },
                { name: "up", value: "1" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Paint the three border cells",
          body:
            "Walk the recorded list and set each cell to `color = 3`. The 2 at (1,1) is not in the component, so it keeps its colour.\n\nIf `color` happened to equal `old`, this loop would repaint the border with the same value - harmless.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 3],
                [3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "muted" },
              caption: "the 2 was never in the component",
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "The grid is modified in place and returned. Flood and test each touch a cell a constant number of times: O(m · n) time, O(m · n) extra space for the component set.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[3,3],[3,2]]",
              sub: "three 1s became 3 · the 2 stayed",
            },
          ],
        },
      ],
    },
    {
      id: "border-during-flood",
      name: "Border detection during flood",
      tagline: "One BFS pass: decide border while visiting and enqueue same-colour neighbours.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "lookup, queue, borders = {(row, col)}, [(row, col)], []",
        "while queue:",
        "    r, c = queue.popleft()",
        "    is_border = False",
        "    for (dr, dc) in 4 directions:",
        "        nr, nc = r + dr, c + dc",
        "        if outside grid or grid[nr][nc] != grid[r][c]:",
        "            is_border = True",
        "        elif (nr, nc) not in lookup:",
        "            lookup.add((nr, nc)); queue.append((nr, nc))",
        "    if is_border: borders.append((r, c))",
        "for (r, c) in borders: grid[r][c] = color",
        "return grid",
      ],
      code: `from collections import deque

def color_border(grid, row, col, color):
    m, n = len(grid), len(grid[0])
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    lookup, queue, borders = {(row, col)}, deque([(row, col)]), []
    while queue:
        r, c = queue.popleft()
        is_border = False
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < m and 0 <= nc < n) or grid[nr][nc] != grid[r][c]:
                is_border = True
            elif (nr, nc) not in lookup:
                lookup.add((nr, nc))
                queue.append((nr, nc))
        if is_border:
            borders.append((r, c))
    for r, c in borders:
        grid[r][c] = color
    return grid`,
      steps: [
        {
          title: "Seed queue and lookup",
          body:
            "This version does both jobs at once: a cell decides its own border-ness the moment it is popped, and its equal-coloured neighbours join the queue.\n\n`lookup` prevents revisits, `queue` holds cells to process and `borders` collects the rim.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active" },
              caption: "the seed is already in lookup",
            },
            {
              kind: "vars",
              items: [
                { name: "lookup", value: "{(0,0)}" },
                { name: "queue", value: "[(0,0)]" },
                { name: "borders", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0): read the four sides",
          body:
            "Take the first cell and compute its neighbours before any decision.\n\nUp and left are outside the grid; right and down are 1s.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 0" },
                { name: "up", value: "no cell" },
                { name: "left", value: "no cell" },
                { name: "right", value: "1" },
                { name: "down", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Outside → border; 1s → queue",
          body:
            "Any failing side flips `is_border` to True. Then the equal neighbours that are still unknown are added: (0,1) and (1,0).\n\nAfter this cell: borders = [(0,0)], queue = [(0,1), (1,0)].",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "is_border", value: "True" },
                { name: "enqueued", value: "(0,1), (1,0)" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,1): top and right fall off",
          body:
            "Neighbours of (0,1): up and right are outside, down is 2, left is (0,0) - already in lookup, so it is not enqueued again.\n\nThree sides fail, so (0,1) is border.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "active", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "no cell" },
                { name: "right", value: "no cell" },
                { name: "down", value: "2" },
                { name: "left", value: "1 (seen)" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,0): bottom-left corner",
          body:
            "Neighbours of (1,0): down and left are outside, up is (0,0) (seen), right is 2.\n\nThree sides fail → (1,0) is border, and the queue is empty.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "active", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "down", value: "no cell" },
                { name: "left", value: "no cell" },
                { name: "up", value: "1 (seen)" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Paint every recorded border",
          body:
            "The flood is over: borders = [(0,0), (0,1), (1,0)]. Only now are they painted with `color = 3`, so no repaint can disturb a later border test.\n\nThe 2 at (1,1) never entered the queue - its colour differs from the seed's.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 3],
                [3, 2],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "muted" },
              caption: "painted after the flood, not during it",
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "Each cell enters the queue at most once and is tested once, so the flood is O(m · n). The queue and lookup hold up to O(m · n) cells.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[3,3],[3,2]]",
              sub: "one BFS pass · border decided on the fly",
            },
          ],
        },
      ],
    },
    {
      id: "in-place-dfs",
      name: "In-place DFS markers",
      tagline: "Use the grid itself as the visited set: negate cells, then repaint from the marks.",
      time: "O(m · n)",
      space: "O(m · n) recursion",
      pseudocode: [
        "old = grid[row][col]",
        "dfs(r, c):",
        "    grid[r][c] = -old",
        "    for each neighbour (nr, nc):",
        "        if inside and grid[nr][nc] == old: dfs(nr, nc)",
        "dfs(row, col)",
        "for every cell (r, c) with grid[r][c] == -old:",
        "    if a neighbour is outside or != -old: border = True",
        "    grid[r][c] = color if border else old",
        "return grid",
      ],
      code: `def color_border(grid, row, col, color):
    m, n, old = len(grid), len(grid[0]), grid[row][col]
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))

    def dfs(r, c):
        grid[r][c] = -old
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == old:
                dfs(nr, nc)

    dfs(row, col)
    for r in range(m):
        for c in range(n):
            if grid[r][c] == -old:
                border = any(not (0 <= r + dr < m and 0 <= c + dc < n)
                             or grid[r + dr][c + dc] != -old for dr, dc in dirs)
                grid[r][c] = color if border else old
    return grid`,
      steps: [
        {
          title: "Start the in-place DFS",
          body:
            "No set, no queue: the grid itself remembers what was visited. A component cell is marked by negating it.\n\nCall `dfs(0, 0)` with `old = grid[0][0] = 1`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "old", value: "1" },
                { name: "color", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Mark (0,0) = -1, recurse",
          body:
            "`grid[0][0] = -1` marks it visited. Real colours are positive, so -1 can never be mistaken for one.\n\nThen the neighbours are read: right is 1 and down is 1, both equal `old` → recursive calls.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [-1, 1],
                [1, 2],
              ],
              states: { "0,0": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "marker", value: "-1" },
                { name: "recurse into", value: "(0,1), (1,0)" },
              ],
            },
          ],
        },
        {
          title: "Mark (0,1) and (1,0)",
          body:
            "(0,1): mark -1 - right and up are outside, left is -1, down is 2 → stop. (1,0): mark -1 - down and left are outside, up is -1, right is 2 → stop.\n\nNo unmarked 1 is reachable anymore. The grid now encodes the whole component.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [-1, -1],
                [-1, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "muted" },
            },
            {
              kind: "vars",
              items: [{ name: "component", value: "3 cells marked -1" }],
            },
          ],
        },
        {
          title: "Scan (0,0): up and left outside → 3",
          body:
            "Now a plain scan looks for marks. At (0,0): up and left are outside the grid, right and down are -1 (component cells).\n\nAt least one side fails → border → paint `color`.",
          pseudoLine: 8,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Interior cells",
            text: "The condition is 'a neighbour is outside or not -old'. A cell surrounded by component cells on all four sides is interior and gets its original colour back.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, -1],
                [-1, 2],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "no cell" },
                { name: "left", value: "no cell" },
                { name: "right", value: "-1" },
                { name: "down", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Scan (0,1): up and right outside → 3",
          body:
            "At (0,1): up and right are outside, left is -1, down is 2 (≠ -1). Failing sides → border → paint 3.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 3],
                [-1, 2],
              ],
              states: { "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "no cell" },
                { name: "right", value: "no cell" },
                { name: "down", value: "2" },
                { name: "left", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Scan (1,0): down and left outside → 3",
          body:
            "At (1,0): down and left are outside, up is -1, right is 2. Border again → paint 3.\n\nThe 2 at (1,1) is never touched because it was never marked.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [3, 3],
                [3, 2],
              ],
              states: { "1,0": "found", "1,1": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "down", value: "no cell" },
                { name: "left", value: "no cell" },
                { name: "up", value: "-1" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "The DFS touches every component cell once and the scan visits each grid cell once: O(m · n) time. No visited set was allocated - the recursion stack is the only extra memory.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[3,3],[3,2]]",
              sub: "the grid itself was the visited set",
            },
          ],
        },
      ],
    },
  ],
};
