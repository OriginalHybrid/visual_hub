import type { Lesson } from "../../lib/types";

export const minimumMovesToMoveBox: Lesson = {
  question: 1263,
  statement:
    "You are given an `m × n` grid: `'#'` is a wall, `'.'` is floor, `'B'` is a box, `'S'` is the player and `'T'` is the target. The player walks freely on floor and can only **push** the box (never pull) by standing on the opposite side. Return the minimum number of pushes that brings the box onto the target, or `-1` if it is impossible.",
  example: {
    input:
      'grid = [["#","#","#","#","#","#"],["#","T","#","#","#","#"],["#",".",".","B",".","#"],["#",".","#","#",".","#"],["#",".",".",".","S","#"],["#","#","#","#","#","#"]]',
    output: "3",
    explanation:
      "Push the box left twice (to column 1), then up onto T. Walking is free - only pushes count.",
  },
  tags: ["Array", "Breadth-First Search", "Heap (Priority Queue)", "Matrix"],
  approaches: [
    {
      id: "walk-push-bfs",
      name: "Walk-and-push BFS",
      tagline:
        "One state per (box, player) pair: walking costs 0, pushing costs 1, and a deque always expands the cheapest action first.",
      time: "O(m²n²)",
      space: "O(m²n²)",
      pseudocode: [
        "dist = {(box, player): 0}, deque = [(box, player)]",
        "while deque is not empty:",
        "    b, p = pop front",
        "    if b == target: return dist[(b, p)]",
        "    for each direction d:",
        "        np = p + d",
        "        if np is a wall: skip",
        "        if np == b:                    # player walks into the box",
        "            nb = b + d",
        "            if nb is a wall: skip",
        "            relax (nb, b) with cost + 1  → back of deque",
        "        else:",
        "            relax (b, np) with cost + 0  → front of deque",
        "return -1",
      ],
      code: `from collections import deque

DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))

def min_push_box(grid):
    m, n = len(grid), len(grid[0])
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 'B': box = (r, c)
            elif grid[r][c] == 'S': player = (r, c)
            elif grid[r][c] == 'T': target = (r, c)

    def open_cell(cell):
        r, c = cell
        return 0 <= r < m and 0 <= c < n and grid[r][c] != '#'

    dist = {(box, player): 0}
    dq = deque([(box, player)])
    while dq:
        b, p = dq.popleft()
        pushes = dist[(b, p)]
        if b == target:
            return pushes
        for dr, dc in DIRS:
            np = (p[0] + dr, p[1] + dc)
            if not open_cell(np):
                continue
            if np == b:                    # player steps into the box
                nb = (b[0] + dr, b[1] + dc)
                if not open_cell(nb):
                    continue
                state, cost = (nb, b), pushes + 1
            else:                          # ordinary walk
                state, cost = (b, np), pushes
            if cost < dist.get(state, float('inf')):
                dist[state] = cost
                if cost > pushes:
                    dq.append(state)
                else:
                    dq.appendleft(state)
    return -1`,
      steps: [
        {
          title: "State = (box, player)",
          body:
            "A push is possible only from one specific side of the box, so the full situation is captured by **two positions**: where the box is and where the player is.\n\nFrom each state there are four actions: walk (cost 0) or push (cost 1). A deque keeps 0-cost states at the front, so walks are explored for free while pushes are counted like BFS levels.",
          pseudoLine: 1,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "2,3": "active", "4,4": "compare", "1,1": "found" },
              caption: "box (2,3) · player (4,4) · target (1,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "(2, 3)" },
                { name: "player", value: "(4, 4)" },
                { name: "target", value: "(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "Pop the start: 0 pushes",
          body:
            "Pop `(box (2,3), player (4,4))`; its stored distance is 0. The box is not on `T` yet, so all four actions are expanded.\n\nWalking comes first because it is free.",
          pseudoLine: 3,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "2,3": "active", "4,4": "compare", "1,1": "found" },
              caption: "box ≠ target → expand",
            },
            { kind: "vars", items: [{ name: "pushes", value: "0" }] },
          ],
        },
        {
          title: "Walk up: (4,4) → (3,4)",
          body:
            "Moving up lands on `(3,4)`: open floor, and not the box. That is a plain walk, so the state `(box (2,3), player (3,4))` costs **0** and goes to the **front** of the deque.\n\nThe box has not moved - no push happened.",
          pseudoLine: 13,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", "S", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,3": "active",
                "3,4": "compare",
                "4,4": "visited",
                "1,1": "found",
              },
              caption: "walk costs 0 → appendleft",
            },
            { kind: "vars", items: [{ name: "cost", value: "0" }] },
          ],
        },
        {
          title: "Walk again: (3,4) → (2,4)",
          body:
            "Pop the free state and walk up once more. `(2,4)` is floor too, so `(box (2,3), player (2,4))` also costs 0.\n\nThe player now stands directly right of the box - exactly the position needed for a left push.",
          pseudoLine: 13,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", "S", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,3": "active",
                "2,4": "compare",
                "3,4": "visited",
                "4,4": "visited",
                "1,1": "found",
              },
              caption: "player beside the box",
            },
          ],
        },
        {
          title: "Push left: step into the box",
          body:
            "The player tries to move left into `(2,3)` - the box. That is legal only if the box can slide one cell further, to `(2,2)`: it is open floor, so the push succeeds.\n\nThe new state `(box (2,2), player (2,3))` costs **1** and goes to the **back** of the deque.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", "B", "S", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,2": "active",
                "2,3": "compare",
                "2,4": "visited",
                "1,1": "found",
              },
              caption: "box (2,2) · player (2,3) · 1 push",
            },
            { kind: "vars", items: [{ name: "pushes", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Next state: push left again",
          body:
            "The front of the deque is `(box (2,2), player (2,3))` with 1 push. The player is already on the right of the box, so the same left push is available: box → `(2,1)`, player → `(2,2)`.\n\nThat is **2** pushes - still no walk needed.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", "B", "S", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,1": "active",
                "2,2": "compare",
                "1,1": "found",
              },
              caption: "box (2,1) · player (2,2) · 2 pushes",
            },
            { kind: "vars", items: [{ name: "pushes", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Walk around to (3,1)",
          body:
            "To push the box **up**, the player must stand below it at `(3,1)`. Walking there is free: right along row 2, down column 4, left along row 4, then up column 1.\n\nEvery intermediate state costs 0, so they all jump to the front of the deque.",
          pseudoLine: 13,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", "B", ".", ".", ".", "#"],
                ["#", "S", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,1": "active",
                "3,1": "compare",
                "2,2": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,4": "visited",
                "4,4": "visited",
                "4,3": "visited",
                "4,2": "visited",
                "4,1": "visited",
                "1,1": "found",
              },
              caption: "the player walks the whole way for 0 pushes",
            },
          ],
        },
        {
          title: "Push up: box reaches T",
          body:
            "From `(3,1)` the player pushes up: the box at `(2,1)` slides onto `(1,1)` - the target - and the player takes the box's old cell.\n\nThat is **3** pushes, and the box is finally on `T`.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "B", "#", "#", "#", "#"],
                ["#", "S", ".", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "1,1": "found",
                "2,1": "compare",
                "2,2": "visited",
              },
              caption: "box (1,1) = target · player (2,1)",
            },
            { kind: "vars", items: [{ name: "pushes", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pop target → return 3",
          body:
            "When a state with the box on `T` reaches the front of the deque, its distance is minimal: the deque pops states in non-decreasing cost order.\n\nReturn **3** - two left pushes and one up push.",
          pseudoLine: 4,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "B", "#", "#", "#", "#"],
                ["#", "S", ".", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "1,1": "found" },
              caption: "box on target",
            },
            { kind: "answer", label: "return", value: "3", sub: "the minimum number of pushes" },
          ],
        },
      ],
    },
    {
      id: "push-bfs-reachability",
      name: "Push BFS + reachability check",
      tagline:
        "BFS over push counts only. Before every push, run a small BFS to check the player can actually get behind the box.",
      time: "O(m²n²)",
      space: "O(m²n²)",
      pseudocode: [
        "find box, player, target in the grid",
        "queue = [(box, player, 0)], seen = {(box, player)}",
        "while queue is not empty:",
        "    b, p, pushes = pop front",
        "    if b == target: return pushes",
        "    for each direction d:",
        "        behind = b - d        # where the player must stand",
        "        nbox = b + d          # where the box would go",
        "        if nbox is wall: skip",
        "        if can_reach(p, behind, b):",
        "            if (nbox, b) not in seen:",
        "                seen.add((nbox, b))",
        "                queue.append((nbox, b, pushes + 1))",
        "return -1",
      ],
      code: `from collections import deque

DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))

def min_push_box(grid):
    m, n = len(grid), len(grid[0])
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 'B': box = (r, c)
            elif grid[r][c] == 'S': player = (r, c)
            elif grid[r][c] == 'T': target = (r, c)

    def open_cell(cell):
        r, c = cell
        return 0 <= r < m and 0 <= c < n and grid[r][c] != '#'

    def can_reach(start, goal, box):
        seen, q = {start}, deque([start])
        while q:
            cell = q.popleft()
            if cell == goal:
                return True
            for dr, dc in DIRS:
                nxt = (cell[0] + dr, cell[1] + dc)
                if open_cell(nxt) and nxt != box and nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
        return False

    q = deque([(box, player, 0)])
    seen = {(box, player)}
    while q:
        box, player, pushes = q.popleft()
        if box == target:
            return pushes
        for dr, dc in DIRS:
            behind = (box[0] - dr, box[1] - dc)
            nbox = (box[0] + dr, box[1] + dc)
            if open_cell(nbox) and can_reach(player, behind, box) and (nbox, box) not in seen:
                seen.add((nbox, box))
                q.append((nbox, box, pushes + 1))
    return -1`,
      steps: [
        {
          title: "Locate B, S and T",
          body:
            "Scan the grid once to find the three special cells: the box at `(2,3)`, the player at `(4,4)` and the target at `(1,1)`.\n\nEverything else is just wall or floor - the only thing that matters is whether the player can walk somewhere.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "2,3": "active", "4,4": "compare", "1,1": "found" },
              caption: "B = box · S = player · T = target",
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "(2, 3)" },
                { name: "player", value: "(4, 4)" },
                { name: "target", value: "(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "Pop (B, S): 0 pushes",
          body:
            "The queue starts with the initial state and push count 0. Pop it: the box is not on the target, so try the four directions in order.",
          pseudoLine: 4,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "2,3": "active", "4,4": "compare", "1,1": "found" },
              caption: "box (2,3) ≠ target (1,1)",
            },
            { kind: "vars", items: [{ name: "pushes", value: "0" }] },
          ],
        },
        {
          title: "Left: player must reach (2,4)",
          body:
            "A push to the left moves the box from `(2,3)` to `(2,2)`, so the player has to stand at `(2,4)` - the opposite side. Both cells are floor, so the push is geometrically possible.\n\nNow check the player: BFS from `(4,4)` with the box as an obstacle. It visits the whole bottom half and reaches `(2,4)` via `(3,4)`.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,3": "active",
                "4,4": "compare",
                "2,4": "compare",
                "3,4": "visited",
                "4,3": "visited",
                "4,2": "visited",
                "4,1": "visited",
                "3,1": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "1,1": "visited",
              },
              caption: "can_reach: every ringed cell is walkable, (2,4) is reached",
            },
            {
              kind: "vars",
              items: [
                { name: "behind", value: "(2, 4)" },
                { name: "nbox", value: "(2, 2)" },
                { name: "can_reach", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push left → enqueue 1 push",
          body:
            "The reachability check succeeded, so the push is real: the new state is `(box (2,2), player (2,3))` - after a push the player stands where the box was - at cost 1.\n\nIt is appended to the back of the queue.",
          pseudoLine: 13,
          codeLine: 39,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", "B", "S", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,2": "active",
                "2,3": "compare",
                "1,1": "found",
              },
              caption: "enqueue (box (2,2), player (2,3), 1)",
            },
            { kind: "vars", items: [{ name: "pushes", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Right: player must reach (2,2)",
          body:
            "Next direction: push right. The box would go to `(2,4)` and the player must stand at `(2,2)`. The same BFS region from `(4,4)` also contains `(2,2)` - it is reached through `(3,1)` and `(2,1)`.\n\nSo this push is legal too, and `(box (2,4), player (2,3), 1)` is enqueued.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,3": "active",
                "4,4": "compare",
                "2,2": "compare",
                "3,4": "visited",
                "4,3": "visited",
                "4,2": "visited",
                "4,1": "visited",
                "3,1": "visited",
                "2,1": "visited",
                "2,4": "visited",
              },
              caption: "the same region already covers (2,2)",
            },
          ],
        },
        {
          title: "Up/Down: the box would hit a wall",
          body:
            "Push up would put the box at `(1,3)`, push down at `(3,3)` - both are `'#'`. No player position can help, so these directions are skipped before any reachability check.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,3": "active",
                "4,4": "compare",
                "1,3": "out",
                "3,3": "out",
                "1,1": "found",
              },
              caption: "red cells: the box cannot go there",
            },
          ],
        },
        {
          title: "Pop (2,2): push left to (2,1)",
          body:
            "The queue is FIFO, so the 1-push states come next. Pop `(box (2,2), player (2,3))`. For a left push the player must stand at `(2,3)` - that is exactly where it already is, so `can_reach` succeeds immediately.\n\nThe box slides to `(2,1)`: enqueue `(box (2,1), player (2,2), 2)`.",
          pseudoLine: 12,
          codeLine: 38,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", "B", "S", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,1": "active",
                "2,2": "compare",
                "1,1": "found",
              },
              caption: "enqueue (box (2,1), player (2,2), 2)",
            },
            { kind: "vars", items: [{ name: "pushes", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pop (2,1): player must reach (3,1)",
          body:
            "To push the box up from `(2,1)`, the player needs `(3,1)`. Start the BFS at `(2,2)` with the box blocking `(2,1)`: the only way round is right along row 2, down column 4, left along row 4 and up column 1.\n\n`(3,1)` is reached - note that `T` itself is **not** reachable, because the box covers its only opening.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", "B", "S", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,1": "active",
                "2,2": "compare",
                "3,1": "compare",
                "2,3": "visited",
                "2,4": "visited",
                "3,4": "visited",
                "4,4": "visited",
                "4,3": "visited",
                "4,2": "visited",
                "4,1": "visited",
                "1,1": "muted",
              },
              caption: "goal (3,1) reached · T stays unreachable while the box sits at (2,1)",
            },
          ],
        },
        {
          title: "Push up: box on T with 3 pushes",
          body:
            "The check passed, so push up: box `(2,1)` → `(1,1)`, player → `(2,1)`. Enqueue `(box (1,1), player (2,1), 3)`.\n\nNo shorter route exists: each push was the next BFS layer.",
          pseudoLine: 13,
          codeLine: 39,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "B", "#", "#", "#", "#"],
                ["#", "S", ".", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "1,1": "found", "2,1": "compare" },
              caption: "enqueue (box (1,1), player (2,1), 3)",
            },
            { kind: "vars", items: [{ name: "pushes", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pop target → return 3",
          body:
            "The next pop has the box on `T`, so return its push count immediately. BFS guarantees it is the smallest one.",
          pseudoLine: 5,
          codeLine: 35,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "B", "#", "#", "#", "#"],
                ["#", "S", ".", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "1,1": "found" },
              caption: "box on target",
            },
            { kind: "answer", label: "return", value: "3", sub: "minimum pushes" },
          ],
        },
      ],
    },
    {
      id: "astar",
      name: "A* with Manhattan heuristic",
      tagline:
        "Same push BFS, but the priority is pushes + Manhattan distance from the box to the target - so the search aims at T instead of fanning out.",
      time: "O(m²n² log(mn))",
      space: "O(m²n²)",
      pseudocode: [
        "find box, player, target",
        "h(b) = |b.row - T.row| + |b.col - T.col|",
        "best = {(box, player): 0}, heap = [(h(box), 0, box, player)]",
        "while heap is not empty:",
        "    f, pushes, b, p = pop smallest f",
        "    if b == target: return pushes",
        "    if pushes > best[(b, p)]: skip (stale entry)",
        "    for each direction d:",
        "        behind = b - d, nbox = b + d",
        "        if nbox is wall: skip",
        "        if can_reach(p, behind, b):",
        "            if pushes + 1 < best[(nbox, b)]:",
        "                best[(nbox, b)] = pushes + 1",
        "                push (pushes + 1 + h(nbox), pushes + 1, nbox, b)",
        "return -1",
      ],
      code: `from collections import deque
import heapq

DIRS = ((1, 0), (-1, 0), (0, 1), (0, -1))

def min_push_box(grid):
    m, n = len(grid), len(grid[0])
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 'B': box = (r, c)
            elif grid[r][c] == 'S': player = (r, c)
            elif grid[r][c] == 'T': target = (r, c)

    def open_cell(cell):
        r, c = cell
        return 0 <= r < m and 0 <= c < n and grid[r][c] != '#'

    def can_reach(start, goal, box):
        seen, q = {start}, deque([start])
        while q:
            cell = q.popleft()
            if cell == goal:
                return True
            for dr, dc in DIRS:
                nxt = (cell[0] + dr, cell[1] + dc)
                if open_cell(nxt) and nxt != box and nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
        return False

    def h(b):
        return abs(b[0] - target[0]) + abs(b[1] - target[1])

    best = {(box, player): 0}
    heap = [(h(box), 0, box, player)]
    while heap:
        f, pushes, b, p = heapq.heappop(heap)
        if b == target:
            return pushes
        if pushes > best.get((b, p), float('inf')):
            continue
        for dr, dc in DIRS:
            behind = (b[0] - dr, b[1] - dc)
            nbox = (b[0] + dr, b[1] + dc)
            if open_cell(nbox) and can_reach(p, behind, b):
                if pushes + 1 < best.get((nbox, b), float('inf')):
                    best[(nbox, b)] = pushes + 1
                    heapq.heappush(heap, (pushes + 1 + h(nbox), pushes + 1, nbox, b))
    return -1`,
      steps: [
        {
          title: "f = pushes + Manhattan(box, T)",
          body:
            "A* is BFS with a guess. `g` is the pushes spent so far; `h` is the Manhattan distance from the box to the target - the pushes still needed if every wall politely disappeared.\n\nStart: `h((2,3)) = |2-1| + |3-1| = 3`, so `f = 0 + 3 = 3`.",
          pseudoLine: 2,
          codeLine: 30,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "2,3": "active", "4,4": "compare", "1,1": "found" },
              caption: "box (2,3) → target (1,1): 1 row + 2 columns",
            },
            {
              kind: "calc",
              label: "h(box)",
              left: "|2 − 1|",
              op: "+",
              right: "|3 − 1|",
              result: "3",
              verdictText: "f = g + h = 0 + 3 = 3",
            },
          ],
        },
        {
          title: "Expand start: two legal pushes",
          body:
            "From `(2,3)` the box can go left or right. Left → `(2,2)`: `g = 1`, `h = 1 + 1 = 2`, `f = 3`. Right → `(2,4)`: `g = 1`, `h = 1 + 3 = 4`, `f = 5`.\n\nUp and down would put the box in a wall, so the heap receives exactly these two entries.",
          pseudoLine: 8,
          codeLine: 39,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", ".", ".", "B", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", "S", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,3": "active",
                "2,2": "compare",
                "2,4": "compare",
                "1,1": "found",
              },
              caption: "two candidate boxes: (2,2) and (2,4)",
            },
            {
              kind: "hash",
              label: "heap (frontier)",
              entries: [
                { key: "(2,2) g=1 h=2", value: "f = 3", state: "new" },
                { key: "(2,4) g=1 h=4", value: "f = 5" },
              ],
            },
          ],
        },
        {
          title: "Pop f = 3: box (2,2)",
          body:
            "The heap pops the smallest `f`, not the oldest entry - that is the whole difference from BFS.\n\n`(2,2)` with `f = 3` wins over `(2,4)` with `f = 5`. From `(2,2)` the player at `(2,3)` can push left again: box → `(2,1)`, `g = 2`, `h = |2-1| + |1-1| = 1`, `f = 3`.",
          pseudoLine: 13,
          codeLine: 43,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", "B", "S", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,1": "active",
                "2,2": "compare",
                "1,1": "found",
              },
              caption: "push left again: box (2,1)",
            },
            {
              kind: "hash",
              label: "heap (frontier)",
              entries: [
                { key: "(2,1) g=2 h=1", value: "f = 3", state: "new" },
                { key: "(2,4) g=1 h=4", value: "f = 5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push up? Player must reach (3,1)",
          body:
            "Box `(2,1)` has `f = 3` and is popped next. Pushing it up needs the player at `(3,1)`; the reachability BFS from `(2,2)` finds the long way around the walls.\n\nThe same check rejects pushing right: the box would return to `(2,3)`, which is already known with `g = 0` - never revisit a worse state.",
          pseudoLine: 11,
          codeLine: 37,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "T", "#", "#", "#", "#"],
                ["#", "B", "S", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: {
                "2,1": "active",
                "2,2": "compare",
                "3,1": "compare",
                "2,3": "visited",
                "2,4": "visited",
                "3,4": "visited",
                "4,4": "visited",
                "4,3": "visited",
                "4,2": "visited",
                "4,1": "visited",
                "1,1": "muted",
              },
              caption: "can_reach((2,2), (3,1), box=(2,1)) → true",
            },
          ],
        },
        {
          title: "Push up: f = 3 + 0",
          body:
            "The push is legal, so the box lands on `(1,1)` - the target. `g = 3` and `h = 0`, giving `f = 3`, and that entry is pushed into the heap.\n\nEvery state on this route had `f = 3`: the heuristic never misled the search.",
          pseudoLine: 14,
          codeLine: 43,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "B", "#", "#", "#", "#"],
                ["#", "S", ".", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "1,1": "found", "2,1": "compare" },
              caption: "box on target: h = 0",
            },
            {
              kind: "calc",
              label: "f at the target",
              left: "g = 3",
              op: "+",
              right: "h = 0",
              result: "3",
              verdict: "match",
              verdictText: "smallest possible f for the answer",
            },
          ],
        },
        {
          title: "Pop target → return 3",
          body:
            "The target entry has the smallest `f` in the heap, so it pops next and the search stops with **3** pushes.\n\nA* expanded only the states with `f ≤ 3` - plain BFS had already queued every 1-push state, including the useless one at `(2,4)`.",
          pseudoLine: 6,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "#", "#"],
                ["#", "B", "#", "#", "#", "#"],
                ["#", "S", ".", ".", ".", "#"],
                ["#", ".", "#", "#", ".", "#"],
                ["#", ".", ".", ".", ".", "#"],
                ["#", "#", "#", "#", "#", "#"],
              ],
              states: { "1,1": "found" },
              caption: "box on target",
            },
            { kind: "answer", label: "return", value: "3", sub: "A* with a Manhattan heuristic" },
          ],
        },
      ],
    },
  ],
};
