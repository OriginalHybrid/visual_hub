import type { Lesson } from "../../lib/types";

export const strangePrinterII: Lesson = {
  question: 1591,
  statement:
    "The grid starts white. In one step you pick any rectangle and paint every cell in it with one color, covering whatever is already there. Given `targetGrid`, return `true` if it can be produced by some sequence of such steps.",
  example: {
    input: "targetGrid = [[1,1,1,1],[1,2,2,1],[1,2,2,1],[1,1,1,1]]",
    output: "true",
    explanation: "Paint 1 over the whole 4×4 grid, then paint 2 on the 2×2 centre.",
  },
  tags: ["Array", "Hash Table", "Graph", "Topological Sort", "Matrix"],
  approaches: [
    {
      id: "peel-the-last-color",
      name: "Peel the last color",
      tagline: "Undo the painting: the last stroke is always fully visible, so remove it and repeat.",
      time: "O(c² · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "grid = copy of targetGrid",
        "colors = all colors still present",
        "while colors:",
        "    for c in colors:",
        "        box = bounding box of c",
        "        if every cell in box is c (or already peeled):",
        "            erase box · colors.remove(c) · break",
        "    else: return False",
        "return True",
      ],
      code: `def is_printable(target_grid):
    grid = [row[:] for row in target_grid]
    colors = {c for row in grid for c in row}
    while colors:
        for c in colors:
            rs = [r for r in range(len(grid))
                  for k in range(len(grid[0])) if grid[r][k] == c]
            ks = [k for r in range(len(grid))
                  for k in range(len(grid[0])) if grid[r][k] == c]
            box = [(r, k) for r in range(min(rs), max(rs) + 1)
                   for k in range(min(ks), max(ks) + 1)]
            if all(grid[r][k] in (c, 0) for r, k in box):
                for r, k in box:
                    grid[r][k] = 0
                colors.remove(c)
                break
        else:
            return False
    return True`,
      steps: [
        {
          title: "Run the painting backwards",
          body:
            "Forward painting is hard to guess, but the **last** rectangle is easy to spot: nothing is painted after it, so every cell of its bounding box still shows that color.\n\nSo: find a color whose box is clean, erase it, and repeat. If at some point no color is clean, the grid is impossible.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "active", "1,2": "active", "2,1": "active", "2,2": "active" },
              caption: "two colors: 1 and 2",
            },
            { kind: "vars", items: [{ name: "colors", value: "{1, 2}" }] },
          ],
        },
        {
          title: "Color 1's box: the whole grid",
          body:
            "The 1s sit on the entire border, so the smallest rectangle containing all of them is the full 4×4 grid: rows 0…3, columns 0…3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active",
                "1,0": "active", "1,3": "active",
                "2,0": "active", "2,3": "active",
                "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active",
              },
              caption: "every 1 lies on the border of its box",
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "1" },
                { name: "rows", value: "0 … 3" },
                { name: "cols", value: "0 … 3" },
              ],
            },
          ],
        },
        {
          title: "Inside it there are 2s → 1 is not last",
          body:
            "Scan the box: four cells hold 2 instead of 1. That means 2 was painted **after** 1 somewhere, so 1 cannot be the last stroke.\n\nReject it and try the next color.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "compare", "1,2": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "box(1) contains four cells of color 2",
            },
            {
              kind: "vars",
              items: [{ name: "1 can be last?", value: "no", state: "muted" }],
            },
          ],
        },
        {
          title: "Color 2's box: the 2×2 centre",
          body:
            "Now the 2s: they occupy rows 1…2 and columns 1…2, a tight 2×2 square in the middle.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "active", "1,2": "active", "2,1": "active", "2,2": "active" },
              caption: "box(2) is exactly the four 2s",
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "2" },
                { name: "rows", value: "1 … 2" },
                { name: "cols", value: "1 … 2" },
              ],
            },
          ],
        },
        {
          title: "Every cell is 2 → peel it",
          body:
            "All four cells of the box hold 2, so 2 is a valid last stroke: no later paint covered it. The condition `grid[r][k] in (c, 0)` is true for every cell of the box.\n\nThe loop accepts 2 and stops looking at the other colors for this round.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
              caption: "all four cells are 2 → clean",
            },
            { kind: "vars", items: [{ name: "2 can be last?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Erase 2 and look again",
          body:
            "The centre is wiped - those cells become 0, meaning “already peeled” - and 2 leaves `colors`. Only color 1 remains.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid after peeling 2",
              rows: [
                [1, 1, 1, 1],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "out", "1,2": "out", "2,1": "out", "2,2": "out" },
              caption: "0 = already peeled, ignore it",
            },
          ],
        },
        {
          title: "Now 1's box is clean",
          body:
            "Box(1) is still the whole grid, but every cell is now either 1 or 0 - and 0 means “painted later, already removed”. So 1 can be peeled too.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1, 1],
                [1, 0, 0, 1],
                [1, 0, 0, 1],
                [1, 1, 1, 1],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active", "0,3": "active",
                "1,0": "active", "1,3": "active",
                "2,0": "active", "2,3": "active",
                "3,0": "active", "3,1": "active", "3,2": "active", "3,3": "active",
                "1,1": "muted", "1,2": "muted", "2,1": "muted", "2,2": "muted",
              },
              caption: "box(1) holds only 1s and peeled cells",
            },
            {
              kind: "vars",
              items: [{ name: "1 can be last?", value: "yes", state: "found" }],
            },
          ],
        },
        {
          title: "Everything peeled → true",
          body:
            "Erase 1 as well: `colors` becomes empty and the loop ends. Every color found a moment when it could have been the last stroke - so the painting 1 then 2 really produces the grid.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              caption: "peeling order 2, 1 → painting order 1, 2",
            },
            { kind: "answer", label: "return", value: "true", sub: "a valid stroke order exists" },
          ],
        },
      ],
    },
    {
      id: "topological-sort",
      name: "Topological sort (Kahn)",
      tagline: "Turn “inside a box” into arrows, then peel colors that have no arrows pointing at them.",
      time: "O(c · m · n + c²)",
      space: "O(c²)",
      pseudocode: [
        "box[c] = bounding box of every color c",
        "for c, (r0, k0, r1, k1) in box:",
        "    for cell in box:",
        "        if cell != c: adj[c].add(cell)",
        "indeg[d] = number of arrows into d",
        "queue = colors with indeg 0",
        "order = []",
        "while queue:",
        "    c = queue.pop()",
        "    order.append(c)",
        "    for d in adj[c]:",
        "        indeg[d] -= 1",
        "        if indeg[d] == 0: queue.append(d)",
        "return len(order) == number of colors",
      ],
      code: `def is_printable(target_grid):
    box = {}
    for r, row in enumerate(target_grid):
        for k, c in enumerate(row):
            r0, k0, r1, k1 = box.get(c, (r, k, r, k))
            box[c] = (min(r0, r), min(k0, k), max(r1, r), max(k1, k))
    adj = {}
    for c, (r0, k0, r1, k1) in box.items():
        adj[c] = {target_grid[r][k] for r in range(r0, r1 + 1)
                  for k in range(k0, k1 + 1)} - {c}
    indeg = {c: 0 for c in box}
    for ds in adj.values():
        for d in ds:
            indeg[d] += 1
    queue = [c for c in box if indeg[c] == 0]
    order = []
    while queue:
        c = queue.pop()
        order.append(c)
        for d in adj[c]:
            indeg[d] -= 1
            if indeg[d] == 0:
                queue.append(d)
    return len(order) == len(box)`,
      steps: [
        {
          title: "Inside a box means painted later",
          body:
            "If color `d` appears inside color `c`'s bounding box, then `d` must have been painted **after** `c`. Draw an arrow `c → d` for every such pair.\n\nThe box of 1 is the whole grid and the box of 2 is the centre - so 1's box certainly contains 2.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "active", "1,2": "active", "2,1": "active", "2,2": "active" },
              caption: "box(2) sits inside box(1)",
            },
            {
              kind: "vars",
              items: [
                { name: "box(1)", value: "rows 0…3 × cols 0…3" },
                { name: "box(2)", value: "rows 1…2 × cols 1…2" },
              ],
            },
          ],
        },
        {
          title: "From 1: arrow 1 → 2",
          body:
            "Scan 1's box cell by cell. The four centre cells hold 2, so the arrow `1 → 2` is added: 1 must come before 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "compare", "1,2": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "inside box(1), the only foreign color is 2",
            },
            { kind: "hash", label: "adj", entries: [{ key: "1", value: "→ 2", state: "new" }] },
          ],
        },
        {
          title: "From 2: no arrow out",
          body:
            "Scan 2's box: all four cells are 2, so there is nothing 2 needs to be painted before. `adj[2]` stays empty.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "targetGrid",
              rows: [
                [1, 1, 1, 1],
                [1, 2, 2, 1],
                [1, 2, 2, 1],
                [1, 1, 1, 1],
              ],
              states: { "1,1": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
              caption: "every cell in box(2) is 2",
            },
            { kind: "hash", label: "adj", entries: [{ key: "1", value: "→ 2" }, { key: "2", value: "-", state: "muted" }] },
          ],
        },
        {
          title: "Indegrees: one arrow lands on 2",
          body:
            "Count the arrows arriving at each color: `indeg[1] = 0` and `indeg[2] = 1`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "indeg[1]", value: "0", state: "active" },
                { name: "indeg[2]", value: "1" },
              ],
            },
            { kind: "hash", label: "arrows", entries: [{ key: "1 → 2", value: "gives indeg[2] = 1", state: "new" }] },
          ],
        },
        {
          title: "Pop 1 → 2 becomes free",
          body:
            "The queue starts with the colors that have no prerequisites: `[1]`. Pop 1, append it to `order`, and remove its arrow - `indeg[2]` drops to 0, so 2 joins the queue.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "indeg[2]",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "no prerequisites left → enqueue 2",
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[1]" },
                { name: "queue", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: order [1, 2] → true",
          body:
            "Pop 2 as well. `order` now holds both colors, so `len(order) == 2 == len(box)` - a full painting order exists: paint 1, then 2.\n\nIf any color were stuck in a cycle, the queue would empty early and the lengths would differ → `false`.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              label: "final",
              items: [
                { name: "order", value: "[1, 2]", state: "found" },
                { name: "colors", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "paint 1 first, then 2" },
          ],
        },
      ],
    },
    {
      id: "dfs-cycle-detection",
      name: "DFS cycle detection",
      tagline: "Walk the arrow graph with three states; meeting a color that is still “visiting” proves a cycle.",
      time: "O(c · m · n + c²)",
      space: "O(c²)",
      pseudocode: [
        "box[c] = bounding box of every color c",
        "adj[c] = colors found inside c's box",
        "state = {}              # 1 = visiting, 2 = done",
        "def has_cycle(c):",
        "    state[c] = 1",
        "    for d in adj[c]:",
        "        if state[d] == 1: return True    # back edge",
        "        if d not in state and has_cycle(d): return True",
        "    state[c] = 2",
        "    return False",
        "return not any(has_cycle(c) for c in box)",
      ],
      code: `def is_printable(target_grid):
    box = {}
    for r, row in enumerate(target_grid):
        for k, c in enumerate(row):
            r0, k0, r1, k1 = box.get(c, (r, k, r, k))
            box[c] = (min(r0, r), min(k0, k), max(r1, r), max(k1, k))
    adj = {c: set() for c in box}
    for c, (r0, k0, r1, k1) in box.items():
        for r in range(r0, r1 + 1):
            for k in range(k0, k1 + 1):
                if target_grid[r][k] != c:
                    adj[c].add(target_grid[r][k])
    state = {}                      # 1 = visiting, 2 = done
    def has_cycle(c):
        state[c] = 1
        for d in adj[c]:
            if state.get(d) == 1 or (d not in state and has_cycle(d)):
                return True
        state[c] = 2
        return False
    return not any(c not in state and has_cycle(c) for c in box)`,
      steps: [
        {
          title: "Three states while walking",
          body:
            "A color is **visiting** while its subtree is being explored and **done** once finished. If a DFS ever reaches a color that is still visiting, the arrows form a cycle - impossible grid.\n\nThe arrow graph here is just `1 → 2`.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "1", value: "→ 2" }, { key: "2", value: "-", state: "muted" }] },
            { kind: "hash", label: "state", entries: [], emptyHint: "no color visited yet" },
          ],
        },
        {
          title: "Enter has_cycle(1): mark visiting",
          body:
            "The outer loop calls `has_cycle` on an unseen color: 1. It is marked visiting (state 1) before looking at its neighbours.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "state",
              entries: [{ key: "1", value: "visiting", state: "active" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_cycle(1)", args: "neighbours: 2", state: "active" }],
            },
          ],
        },
        {
          title: "Follow 1 → 2: mark 2 visiting",
          body:
            "2 is not in `state` yet, so recurse into `has_cycle(2)`. It is marked visiting too.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "state",
              entries: [
                { key: "1", value: "visiting", state: "active" },
                { key: "2", value: "visiting", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_cycle(2)", args: "no neighbours", state: "active" },
                { name: "has_cycle(1)", args: "waiting on 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 has no arrows → done",
          body:
            "`adj[2]` is empty, so the loop ends immediately and 2 is marked done. Its frame returns `False`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "state",
              entries: [
                { key: "1", value: "visiting" },
                { key: "2", value: "done", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "has_cycle(2)", args: "return False", state: "returning" },
                { name: "has_cycle(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in 1: 2 is done, not visiting",
          body:
            "1's only neighbour is 2, already done - no back edge, no cycle. 1 is marked done and the outer loop skips 2, which is already in `state`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "state",
              entries: [
                { key: "1", value: "done", state: "found" },
                { key: "2", value: "done", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "has_cycle(1)", args: "return False", state: "returning" }],
            },
          ],
        },
        {
          title: "All colors finished → true",
          body:
            "No call ever returned `True`, so the grid is printable: `not any(...)` is `true`.\n\nOn the checkerboard `[[1,2,1],[2,1,2],[1,2,1]]` the arrows are `1 → 2` and `2 → 1`: DFS from 1 would reach 2 and then find 1 still visiting - a back edge, and the answer would be `false`.",
          pseudoLine: 11,
          codeLine: 21,
          note: {
            kind: "tip",
            title: "Why a cycle is fatal",
            text: "An arrow c → d says c must be painted before d. A cycle would demand c before d and d before c at once - no painting order can satisfy it.",
          },
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "no cycle in the dependency graph" },
          ],
        },
      ],
    },
  ],
};
