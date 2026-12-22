import type { Lesson } from "../../lib/types";

export const slidingPuzzle: Lesson = {
  question: 773,
  statement:
    "On a 2×3 board holding the tiles `1`-`5` and one empty cell `0`, a move slides a tile adjacent to the empty cell into it. Return the minimum number of moves needed to reach `[[1,2,3],[4,5,0]]`, or `-1` if it is impossible.",
  example: {
    input: "board = [[1,2,3],[4,0,5]]",
    output: "1",
    explanation: "Slide tile 5 into the empty cell: [[1,2,3],[4,5,0]] is already the goal.",
  },
  tags: ["Matrix", "Breadth-First Search", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "bfs",
      name: "Breadth-first search",
      tagline: "Every board is a node, every slide an edge - BFS finds the closest goal board.",
      time: "O(m · n · (m · n)!)",
      space: "O(m · n · (m · n)!)",
      pseudocode: [
        "start = tuple(board[0] + board[1]); goal = (1,2,3,4,5,0)",
        "queue = deque([(start, 0)]); seen = {start}",
        "while queue:",
        "    state, moves = queue.popleft()",
        "    if state == goal: return moves",
        "    zero = state.index(0); r, c = divmod(zero, 3)",
        "    for each (nr, nc) adjacent to (r, c) on the 2×3 grid:",
        "        nxt = swap 0 with nr*3 + nc in state",
        "        if nxt not in seen:",
        "            seen.add(nxt); queue.append((nxt, moves + 1))",
        "return -1",
      ],
      code: `from collections import deque

def sliding_puzzle(board):
    start = tuple(board[0] + board[1])
    goal = (1, 2, 3, 4, 5, 0)
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        state, moves = queue.popleft()
        if state == goal:
            return moves
        zero = state.index(0)
        r, c = divmod(zero, 3)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < 2 and 0 <= nc < 3:
                j = nr * 3 + nc
                nxt = list(state)
                nxt[zero], nxt[j] = nxt[j], nxt[zero]
                nxt = tuple(nxt)
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, moves + 1))
    return -1`,
      steps: [
        {
          title: "Flatten the board, set the goal",
          body:
            "A board is just six numbers in row-major order: `[[1,2,3],[4,0,5]]` becomes `(1,2,3,4,0,5)`, and the goal is `(1,2,3,4,5,0)`.\n\nTuples are immutable and hashable, so a whole board can live in a set - that is what makes searching over boards possible.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "board", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active" }, caption: "0 is the empty cell" },
            {
              kind: "array",
              label: "flattened state",
              values: [1, 2, 3, 4, 0, 5],
              states: { 4: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "(1,2,3,4,0,5)" },
                { name: "goal", value: "(1,2,3,4,5,0)" },
              ],
            },
          ],
        },
        {
          title: "Queue starts with the begin board",
          body:
            "BFS keeps a FIFO queue of `(state, moves)` pairs. The begin board enters at 0 moves, and `seen` already contains it so it can never be enqueued twice.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "queue", values: ["(1,2,3,4,0,5) @ 0"] },
            { kind: "hash", label: "seen", entries: [{ key: "(1,2,3,4,0,5)", value: "✓" }] },
          ],
        },
        {
          title: "Pop start - is it the goal?",
          body:
            "Take the front pair: `state = (1,2,3,4,0,5)`, `moves = 0`. Compare it with the goal element by element - they differ at index 4 (`0` vs `5`) and index 5 (`5` vs `0`), so the answer is **False** and the board must be expanded.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "state", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active" } },
            {
              kind: "calc",
              left: "(1,2,3,4,0,5)",
              op: "==",
              right: "(1,2,3,4,5,0)",
              result: "False",
              verdictText: "not the goal - expand it",
            },
          ],
        },
        {
          title: "Find the hole: index 4",
          body:
            "`state.index(0)` scans the tuple and stops at the empty cell: index `4`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "state",
              values: [1, 2, 3, 4, 0, 5],
              states: { 4: "active" },
              pointers: [{ name: "zero", index: 4 }],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "zero", value: "4", state: "active" }] },
          ],
        },
        {
          title: "divmod(4, 3) → row 1, column 1",
          body:
            "A flat index maps onto the board with `r = index // 3` and `c = index % 3`: `4 // 3 = 1` and `4 % 3 = 1`.\n\nSo the hole sits in the middle cell of the second row.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "state", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active" } },
            { kind: "calc", label: "row", left: "4", op: "//", right: "3", result: "1" },
            { kind: "calc", label: "column", left: "4", op: "%", right: "3", result: "1" },
          ],
        },
        {
          title: "Legal neighbors of (1, 1)",
          body:
            "The four directions are checked from `(1, 1)`: up `(0,1)`, down `(2,1)`, left `(1,0)`, right `(1,2)`. Down leaves the 2×3 board, so the bounds check rejects it and only **three** swaps are legal.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "state",
              rows: [[1, 2, 3], [4, 0, 5]],
              states: { "1,1": "active", "0,1": "compare", "1,0": "compare", "1,2": "compare" },
              caption: "down (2,1) is off the board",
            },
            { kind: "vars", items: [{ name: "legal moves", value: "3" }] },
          ],
        },
        {
          title: "Swap the hole with each neighbor",
          body:
            "Swapping `0` with index 1 gives `(1,0,3,4,2,5)`; with index 3 gives `(1,2,3,0,4,5)`; with index 5 gives `(1,2,3,4,5,0)` - the goal itself.\n\nEach swap is a complete board, ready to be queued.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "generated states",
              entries: [
                { key: "(1,0,3,4,2,5)", value: "swap idx 1", state: "new" },
                { key: "(1,2,3,0,4,5)", value: "swap idx 3", state: "new" },
                { key: "(1,2,3,4,5,0)", value: "swap idx 5 = goal", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All three are new → enqueue at 1 move",
          body:
            "`seen` only holds the start board, so none of the three is a duplicate: each is added to `seen` and appended with `moves + 1 = 1`.\n\nThis `seen` check is what keeps BFS from bouncing between two boards forever.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1,2,3,4,0,5)", value: "✓" },
                { key: "(1,0,3,4,2,5)", value: "✓", state: "new" },
                { key: "(1,2,3,0,4,5)", value: "✓", state: "new" },
                { key: "(1,2,3,4,5,0)", value: "✓", state: "found" },
              ],
            },
            { kind: "array", label: "queue", values: ["(1,0,3,4,2,5) @ 1", "(1,2,3,4,5,0) @ 1", "(1,2,3,0,4,5) @ 1"] },
          ],
        },
        {
          title: "Goal popped → return 1",
          body:
            "The first queued board expands one level deeper without reaching the goal. Next in line is `(1,2,3,4,5,0)` - the goal, at 1 move.\n\nBFS pops boards in increasing move order, so the first goal pop is guaranteed to be the minimum: return **1**.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "state", rows: [[1, 2, 3], [4, 5, 0]], states: { "1,2": "found" }, caption: "the goal board" },
            { kind: "answer", label: "return", value: "1", sub: "slide tile 5 to the right" },
          ],
        },
      ],
    },
    {
      id: "bidirectional-bfs",
      name: "Bidirectional BFS",
      tagline: "Grow a frontier from the start and one from the goal, always expanding the smaller - they meet in the middle.",
      time: "O(b^(d/2)) states explored",
      space: "O(b^(d/2))",
      pseudocode: [
        "start, goal = flatten(board), (1,2,3,4,5,0)",
        "if start == goal: return 0",
        "front, back, seen, steps = {start}, {goal}, {start, goal}, 0",
        "while front:",
        "    steps += 1",
        "    nxt = set()",
        "    for state in front:",
        "        for s in neighbors(state):",
        "            if s in back: return steps",
        "            if s not in seen:",
        "                seen.add(s); nxt.add(s)",
        "    front = nxt",
        "    if len(front) > len(back): swap front and back",
        "return -1",
      ],
      code: `ADJ = ((1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4))

def sliding_puzzle(board):
    start, goal = tuple(board[0] + board[1]), (1, 2, 3, 4, 5, 0)
    if start == goal:
        return 0
    front, back, seen, steps = {start}, {goal}, {start, goal}, 0
    while front:
        steps += 1
        nxt = set()
        for state in front:
            zero = state.index(0)
            for j in ADJ[zero]:
                s = list(state)
                s[zero], s[j] = s[j], s[zero]
                s = tuple(s)
                if s in back:
                    return steps
                if s not in seen:
                    seen.add(s)
                    nxt.add(s)
        front = nxt
        if len(front) > len(back):
            front, back = back, front
    return -1`,
      steps: [
        {
          title: "Start is not the goal",
          body:
            "Before searching, compare the two boards. `(1,2,3,4,0,5)` differs from `(1,2,3,4,5,0)`, so the answer is not trivially 0.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "start", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active" } },
            { kind: "matrix", label: "goal", rows: [[1, 2, 3], [4, 5, 0]], states: { "1,2": "found" } },
            {
              kind: "calc",
              left: "(1,2,3,4,0,5)",
              op: "==",
              right: "(1,2,3,4,5,0)",
              result: "False",
              verdictText: "not solved yet",
            },
          ],
        },
        {
          title: "Grow from both ends",
          body:
            "Instead of one frontier of boards, keep two: `front` starts at the begin board and `back` at the goal. `seen` holds both so a board is expanded at most once, and `steps` counts how many frontier layers have been expanded.\n\n`ADJ` lists, for each of the six cells, the cells sharing an edge with it - that replaces the row/column bounds check.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "(1,2,3,4,0,5)", value: "front", state: "active" },
                { key: "(1,2,3,4,5,0)", value: "back", state: "active" },
              ],
            },
            { kind: "array", label: "ADJ[0..2]", values: ["(1,3)", "(0,2,4)", "(1,5)"], indexLabels: [0, 1, 2], caption: "cell 1 touches 0, 2 and 4" },
            { kind: "vars", items: [{ name: "steps", value: "0" }] },
          ],
        },
        {
          title: "Expand the front: steps = 1",
          body:
            "One layer is about to be expanded, so `steps` becomes 1. The hole is at index 4 again, and `ADJ[4] = (1, 3, 5)` gives its three legal swap partners.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "front state", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active", "0,1": "compare", "1,0": "compare", "1,2": "compare" } },
            { kind: "vars", items: [{ name: "steps", value: "1", state: "new" }, { name: "zero", value: "4" }] },
          ],
        },
        {
          title: "Swap the hole with each neighbor",
          body:
            "The three swaps produce `(1,0,3,4,2,5)`, `(1,2,3,0,4,5)` and `(1,2,3,4,5,0)` - exactly the boards the plain BFS generated, one layer deeper.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "neighbors of the front",
              entries: [
                { key: "(1,0,3,4,2,5)", value: "new", state: "new" },
                { key: "(1,2,3,0,4,5)", value: "new", state: "new" },
                { key: "(1,2,3,4,5,0)", value: "in back!", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A neighbor is in back → meet",
          body:
            "The third board is already in `back` - the goal frontier. The two searches have touched, so a path of `steps = 1` move exists, and because both sides expand level by level it cannot be beaten.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "meeting board", rows: [[1, 2, 3], [4, 5, 0]], states: { "1,2": "found" } },
            {
              kind: "calc",
              left: "(1,2,3,4,5,0)",
              op: "∈",
              right: "back",
              result: "True",
              verdict: "match",
              verdictText: "frontiers touch",
            },
          ],
        },
        {
          title: "Return steps = 1",
          body:
            "The number of expanded layers is the number of moves: return **1**.\n\nOn a puzzle with a long solution, each side only searches half as deep, which is exponentially cheaper than one full BFS.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "front and back met after one layer" }],
        },
      ],
    },
    {
      id: "a-star",
      name: "A* search",
      tagline: "Order the frontier by g + h, where h is the Manhattan distance to the goal - the most promising board pops first.",
      time: "O(m · n · (m · n)!) worst case",
      space: "O(m · n · (m · n)!)",
      pseudocode: [
        "start, goal = flatten(board), (1,2,3,4,5,0)",
        "h(state) = sum of Manhattan distances of tiles to their goal cells",
        "heap = [(h(start), 0, start)]; best = {start: 0}",
        "while heap:",
        "    f, g, state = pop the smallest f",
        "    if state == goal: return g",
        "    if g > best[state]: skip this stale entry",
        "    for s in neighbors(state):",
        "        if g + 1 < best.get(s, ∞):",
        "            best[s] = g + 1",
        "            push (g + 1 + h(s), g + 1, s)",
        "return -1",
      ],
      code: `import heapq

ADJ = ((1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4))

def sliding_puzzle(board):
    start, goal = tuple(board[0] + board[1]), (1, 2, 3, 4, 5, 0)

    def h(state):
        return sum(abs(i // 3 - (v - 1) // 3) + abs(i % 3 - (v - 1) % 3)
                   for i, v in enumerate(state) if v)

    heap, best = [(h(start), 0, start)], {start: 0}
    while heap:
        f, g, state = heapq.heappop(heap)
        if state == goal:
            return g
        if g > best[state]:
            continue
        zero = state.index(0)
        for j in ADJ[zero]:
            s = list(state)
            s[zero], s[j] = s[j], s[zero]
            s = tuple(s)
            if g + 1 < best.get(s, 99):
                best[s] = g + 1
                heapq.heappush(heap, (g + 1 + h(s), g + 1, s))
    return -1`,
      steps: [
        {
          title: "Manhattan distance of the start board",
          body:
            "The heuristic sums how far each tile is from its home. Tile `v` belongs at index `v - 1`, so its goal cell is `((v-1)//3, (v-1)%3)`.\n\nHere tiles 1-4 are already home and tile 5 sits one column right of its cell: `h = 1`. The empty cell is ignored.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "start", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,2": "compare", "1,1": "active" }, caption: "5 wants (1,1), it is at (1,2)" },
            {
              kind: "hash",
              label: "tile → |dr| + |dc|",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "0" },
                { key: "3", value: "0" },
                { key: "4", value: "0" },
                { key: "5", value: "1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "h(start)", value: "1" }] },
          ],
        },
        {
          title: "Push start: f = g + h = 0 + 1",
          body:
            "A* orders the heap by `f = g + h`: moves already spent plus the estimate of moves still needed. For the start board `g = 0` and `h = 1`, so `f = 1`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "priority", left: "0 + 1", op: "=", right: "f", result: "1" },
            { kind: "array", label: "heap", values: ["(f=1, g=0, (1,2,3,4,0,5))"] },
          ],
        },
        {
          title: "Pop the smallest f: the start",
          body:
            "The heap has one entry, so the start board pops. It is not the goal - the check `state == goal` fails - so its neighbors get generated.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "state", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active" } },
            { kind: "vars", items: [{ name: "g", value: "0" }, { name: "popped", value: "start" }] },
          ],
        },
        {
          title: "Generate the three neighbors",
          body:
            "`ADJ[4] = (1, 3, 5)` - the hole can swap with cells 1, 3 and 5. Each swap produces a board with `g = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            { kind: "matrix", label: "state", rows: [[1, 2, 3], [4, 0, 5]], states: { "1,1": "active", "0,1": "compare", "1,0": "compare", "1,2": "compare" } },
            {
              kind: "hash",
              label: "neighbors (g = 1)",
              entries: [
                { key: "(1,0,3,4,2,5)", value: "h = 2", state: "new" },
                { key: "(1,2,3,0,4,5)", value: "h = 2", state: "new" },
                { key: "(1,2,3,4,5,0)", value: "h = 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute f for each: 1 + h",
          body:
            "For `(1,0,3,4,2,5)`: tiles 2 and 5 are each one step off, so `h = 2` and `f = 1 + 2 = 3`. For `(1,2,3,0,4,5)`: tiles 4 and 5 are off by one each, `h = 2`, `f = 3`.\n\nFor the goal board `h = 0`, so `f = 1 + 0 = 1` - the smallest of the three.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "heap after pushing (f, g, state)",
              entries: [
                { key: "(1,2,3,4,5,0)", value: "f = 1", state: "found" },
                { key: "(1,0,3,4,2,5)", value: "f = 3", state: "new" },
                { key: "(1,2,3,0,4,5)", value: "f = 3", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdict: "match", verdictText: "smallest f - pops next" },
          ],
        },
        {
          title: "Pop the goal → return g = 1",
          body:
            "The goal board has the smallest `f`, so it pops first. Both BFS and A* return the same answer here, but on harder boards A* reaches it after expanding far fewer boards.\n\nReturn **1**.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "state", rows: [[1, 2, 3], [4, 5, 0]], states: { "1,2": "found" } },
            { kind: "answer", label: "return", value: "1", sub: "g = 1 move" },
          ],
        },
      ],
    },
  ],
};
