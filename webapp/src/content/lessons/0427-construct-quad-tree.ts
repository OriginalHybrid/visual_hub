import type { Lesson } from "../../lib/types";

export const constructQuadTree: Lesson = {
  question: 427,
  statement:
    "Given an `n × n` grid of `0`s and `1`s where `n` is a power of 2, build the Quad-Tree that represents it. Each node covers a square region: a node is a leaf when every cell of its region has the same value, otherwise it is internal with four children - `topLeft`, `topRight`, `bottomLeft`, `bottomRight` - each covering one quadrant. Return the root.",
  example: {
    input: "grid = [[0,1],[1,0]]",
    output: "[[0,1],[1,0],[1,1],[1,1],[1,0]]",
    explanation:
      "Level order, each node written as `[isLeaf, val]`: the root is internal (its `val` is ignored), then its four children are leaves 0, 1, 1, 0 (TL, TR, BL, BR).",
  },
  tags: ["Array", "Divide and Conquer", "Tree", "Matrix"],
  approaches: [
    {
      id: "split-then-merge",
      name: "Split first, merge after",
      tagline: "Recurse down to single cells, then merge four equal leaf children into one leaf on the way back up.",
      time: "O(n²)",
      space: "O(log n)",
      pseudocode: [
        "def dfs(x, y, length):",
        "    if length == 1: return a leaf holding grid[x][y]",
        "    half = length // 2",
        "    tl = dfs(x, y, half)                # top-left quadrant",
        "    tr = dfs(x, y + half, half)         # top-right",
        "    bl = dfs(x + half, y, half)         # bottom-left",
        "    br = dfs(x + half, y + half, half)  # bottom-right",
        "    if tl, tr, bl, br are leaves with one common val:",
        "        return a leaf with that val",
        "    return an internal node with the four children",
      ],
      code: `def construct(grid):
    def dfs(x, y, length):
        if length == 1:
            return Node(grid[x][y] == 1, True)
        half = length // 2
        tl = dfs(x, y, half)
        tr = dfs(x, y + half, half)
        bl = dfs(x + half, y, half)
        br = dfs(x + half, y + half, half)
        if all(n.isLeaf for n in (tl, tr, bl, br)) and tl.val == tr.val == bl.val == br.val:
            return Node(tl.val, True)
        return Node(True, False, tl, tr, bl, br)
    return dfs(0, 0, len(grid))`,
      steps: [
        {
          title: "dfs(0, 0, 2) must split",
          body:
            "The recursion owns one square region at a time - here the whole grid, so `length = 2`. Only a 1×1 region can become a leaf directly, so this call has to split.\n\nThe matrix highlights the region this call is responsible for.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "dfs(0, 0, 2) owns the whole 2×2",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "2" },
                { name: "half", value: "?" },
              ],
            },
          ],
        },
        {
          title: "half = 1 → four quadrants",
          body:
            "`half = 2 // 2 = 1`, so each quadrant is a single cell: TL `(0,0) = 0`, TR `(0,1) = 1`, BL `(1,0) = 1`, BR `(1,1) = 0`.\n\nThe code recurses in TL → TR → BL → BR order, starting with the top-left.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "quadrants: TL | TR on top, BL | BR below",
            },
            { kind: "vars", items: [{ name: "half", value: "1", state: "new" }] },
          ],
        },
        {
          title: "TL: single cell 0 → leaf(0)",
          body:
            "`dfs(0, 0, 1)` hits `length == 1`. One cell is trivially uniform, so it returns at once: `Node(grid[0][0] == 1, True)` - a leaf holding `0`.\n\nThe call stack shows the child frame on top of the waiting parent.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "top-left quadrant → leaf 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 0, 1)", args: "returns leaf 0", state: "returning" },
                { name: "dfs(0, 0, 2)", args: "tl = ?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "TR: cell 1 → leaf(1)",
          body:
            "Back in the parent, the next quadrant is top-right: `dfs(0, 1, 1)`. Again `length == 1`, and `grid[0][1] = 1`, so this leaf holds `1`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "muted", "1,1": "muted" },
              caption: "top-right quadrant → leaf 1",
            },
            {
              kind: "vars",
              items: [
                { name: "tl", value: "leaf 0", state: "found" },
                { name: "tr", value: "leaf 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "BL: cell 1 → leaf(1)",
          body:
            "Bottom-left: `dfs(1, 0, 1)` returns a leaf holding `grid[1][0] = 1`. Three quadrants are done, one to go.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "muted" },
              caption: "bottom-left quadrant → leaf 1",
            },
          ],
        },
        {
          title: "BR: cell 0 → leaf(0)",
          body:
            "Bottom-right: `dfs(1, 1, 1)` returns a leaf holding `grid[1][1] = 0`. All four recursive calls have now returned.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "found" },
              caption: "bottom-right quadrant → leaf 0",
            },
          ],
        },
        {
          title: "Merge check: 0, 1, 1, 0",
          body:
            "Now the parent decides whether it can collapse. First condition: are all four children leaves? Yes - each one is a single cell.\n\nSecond condition: do they share one value? Compare them: `0, 1, 1, 0` - no, they differ.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "four leaves: TL 0 · TR 1 · BL 1 · BR 0",
            },
            {
              kind: "vars",
              label: "merge test",
              items: [
                { name: "all leaves", value: "yes", state: "found" },
                { name: "tl.val", value: "0" },
                { name: "tr.val", value: "1" },
                { name: "bl.val", value: "1" },
                { name: "br.val", value: "0" },
                { name: "all equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not equal → internal root",
          body:
            "Because the values differ, no merge happens: `Node(True, False, tl, tr, bl, br)`. For an internal node `val` is meaningless - LeetCode's serializer prints `1` - the four leaf children carry the real data.\n\nThe root is not a leaf; its quadrants read `0, 1, 1, 0`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "returned quad tree",
              entries: [
                { key: "root", value: "internal", state: "active" },
                { key: "topLeft", value: "leaf 0", state: "found" },
                { key: "topRight", value: "leaf 1", state: "found" },
                { key: "bottomLeft", value: "leaf 1", state: "found" },
                { key: "bottomRight", value: "leaf 0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "root: isLeaf=false",
              sub: "children TL 0 · TR 1 · BL 1 · BR 0",
            },
          ],
        },
      ],
    },
    {
      id: "scan-then-split",
      name: "Scan, then split",
      tagline: "Check a region for uniformity before recursing - uniform regions stop immediately.",
      time: "O(n² log n)",
      space: "O(log n)",
      pseudocode: [
        "def same(x, y, length):",
        "    first = grid[x][y]",
        "    for every cell in the region:",
        "        if cell != first: return False",
        "    return True",
        "def dfs(x, y, length):",
        "    if same(x, y, length):",
        "        return a leaf holding grid[x][y]",
        "    half = length // 2",
        "    return an internal node with dfs(TL), dfs(TR), dfs(BL), dfs(BR)",
      ],
      code: `def construct(grid):
    def same(x, y, length):
        first = grid[x][y]
        for i in range(x, x + length):
            for j in range(y, y + length):
                if grid[i][j] != first:
                    return False
        return True
    def dfs(x, y, length):
        if same(x, y, length):
            return Node(grid[x][y] == 1, True)
        half = length // 2
        return Node(True, False,
                    dfs(x, y, half), dfs(x, y + half, half),
                    dfs(x + half, y, half), dfs(x + half, y + half, half))
    return dfs(0, 0, len(grid))`,
      steps: [
        {
          title: "same(0,0,2): first = 0",
          body:
            "This version checks a region **before** recursing: if every cell equals `grid[x][y]`, the whole region is one value and can be a leaf. For the full grid `first = grid[0][0] = 0` - now the scan compares the other cells against it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "first = grid[0][0] = 0",
            },
            { kind: "vars", items: [{ name: "first", value: "0" }] },
          ],
        },
        {
          title: "grid[0][1] = 1 ≠ 0 → not uniform",
          body:
            "The scan walks row by row. The very next cell is `1`, which differs from `first = 0`, so `same` returns `False` immediately - the remaining cells do not need to be looked at.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "muted", "1,1": "muted" },
              caption: "1 differs from first = 0 → stop scanning",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "cell", value: "1", state: "active" },
                { name: "same", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not uniform → split, half = 1",
          body:
            "`same(...)` was `False`, so this region cannot be a leaf. Compute `half = 2 // 2 = 1` and recurse into the four quadrants - again top-left first.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "split into four 1×1 quadrants",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 0, 2)", args: "same = False → split", state: "active" },
              ],
            },
          ],
        },
        {
          title: "TL: same(0,0,1) → True",
          body:
            "For the top-left quadrant, `same(0, 0, 1)` has only one cell to check: `grid[0][0] = 0` equals `first = 0`. The check returns `True`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "single cell 0 → uniform",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "same", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "→ uniform, so return leaf(0)",
          body:
            "Since the check passed, `dfs` returns `Node(grid[0][0] == 1, True)` - a leaf holding `0` - without splitting any further.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
              caption: "top-left quadrant → leaf 0",
            },
          ],
        },
        {
          title: "TR: single cell 1 → leaf(1)",
          body:
            "Next quadrant `(0,1)`: the only cell is `1`, so `same` is trivially `True` and the result is a leaf holding `1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "muted", "1,1": "muted" },
              caption: "top-right quadrant → leaf 1",
            },
          ],
        },
        {
          title: "BL: single cell 1 → leaf(1)",
          body:
            "Bottom-left `(1,0)` holds `1`: uniform, so another leaf holding `1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "muted" },
              caption: "bottom-left quadrant → leaf 1",
            },
          ],
        },
        {
          title: "BR: single cell 0 → leaf(0)",
          body:
            "Bottom-right `(1,1)` holds `0`: uniform, leaf holding `0`. The four children are collected into one internal node.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "found" },
              caption: "bottom-right quadrant → leaf 0",
            },
            {
              kind: "hash",
              label: "returned quad tree",
              entries: [
                { key: "root", value: "internal", state: "active" },
                { key: "topLeft", value: "leaf 0", state: "found" },
                { key: "topRight", value: "leaf 1", state: "found" },
                { key: "bottomLeft", value: "leaf 1", state: "found" },
                { key: "bottomRight", value: "leaf 0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "root: isLeaf=false",
              sub: "children TL 0 · TR 1 · BL 1 · BR 0",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Precompute 2D prefix sums once, then every uniformity check is one O(1) arithmetic expression.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "build P with P[i+1][j+1] = grid[i][j] + P[i][j+1] + P[i+1][j] - P[i][j]",
        "def ones(x, y, length):",
        "    return P[x+length][y+length] - P[x][y+length] - P[x+length][y] + P[x][y]",
        "def dfs(x, y, length):",
        "    total = ones(x, y, length)",
        "    area = length * length",
        "    if total == 0 or total == area:",
        "        return a leaf holding (total > 0)",
        "    half = length // 2",
        "    return an internal node with dfs(TL), dfs(TR), dfs(BL), dfs(BR)",
      ],
      code: `def construct(grid):
    n = len(grid)
    P = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n):
        for j in range(n):
            P[i+1][j+1] = grid[i][j] + P[i][j+1] + P[i+1][j] - P[i][j]
    def ones(x, y, length):
        return (P[x+length][y+length] - P[x][y+length]
                - P[x+length][y] + P[x][y])
    def dfs(x, y, length):
        total = ones(x, y, length)
        area = length * length
        if total == 0 or total == area:
            return Node(total > 0, True)
        half = length // 2
        return Node(True, False,
                    dfs(x, y, half), dfs(x, y + half, half),
                    dfs(x + half, y, half), dfs(x + half, y + half, half))
    return dfs(0, 0, n)`,
      steps: [
        {
          title: "Fill the prefix table",
          body:
            "`P[i+1][j+1]` stores the sum of `grid` rows `0..i` and columns `0..j`, so any region sum becomes four lookups. For our grid: `P[1][2] = 0 + 1 = 1`, `P[2][1] = 0 + 1 = 1`, and `P[2][2] = 0 + 1 + 1 + 0 = 2`.\n\nThe extra first row and column of zeros are the sentinels that make the formula uniform at the border.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
            },
            {
              kind: "matrix",
              label: "P (prefix sums)",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 2],
              ],
              states: { "2,2": "found" },
              caption: "P[i+1][j+1] = sum of grid[0..i][0..j]",
            },
          ],
        },
        {
          title: "ones(0,0,2) = 2",
          body:
            "For the whole grid the formula is `P[2][2] − P[0][2] − P[2][0] + P[0][0]`. The first term covers everything up to the bottom-right corner; subtracting the strip above and the strip to the left removes the double-counted corner, which is added back.\n\n`2 − 0 − 0 + 0 = 2` ones inside the region.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "P (prefix sums)",
              rows: [
                [0, 0, 0],
                [0, 0, 1],
                [0, 1, 2],
              ],
              states: { "0,0": "active", "0,2": "out", "2,0": "out", "2,2": "found" },
              caption: "P[2][2] − P[0][2] − P[2][0] + P[0][0]",
            },
            {
              kind: "calc",
              label: "ones(0, 0, 2)",
              left: "2 − 0 − 0",
              op: "+",
              right: "0",
              result: "2",
            },
          ],
        },
        {
          title: "area = 4 → 2 is neither 0 nor 4",
          body:
            "The region has `2 × 2 = 4` cells. A region is uniform only if it holds `0` ones (all zeros) or `area` ones (all ones). Here `total = 2`, so it is mixed - we must split.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "area", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "area", value: "4" },
                { name: "uniform", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mixed → split, half = 1",
          body:
            "`half = 2 // 2 = 1`: recurse into four 1×1 regions. Each will have `area = 1`, so its sum is either `0` (all zeros) or `1` (all ones) - always uniform.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "four 1×1 quadrants",
            },
          ],
        },
        {
          title: "TL: ones = 0 → leaf 0",
          body:
            "`ones(0,0,1) = P[1][1] − P[0][1] − P[1][0] + P[0][0] = 0 − 0 − 0 + 0 = 0`. The sum equals `0`, so the quadrant is all zeros and becomes a leaf holding `0`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
            },
            {
              kind: "calc",
              label: "ones(0, 0, 1)",
              left: "0 − 0 − 0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "total == 0 → all zeros",
            },
          ],
        },
        {
          title: "TR: ones = 1 → leaf 1",
          body:
            "`ones(0,1,1) = P[1][2] − P[0][2] − P[1][1] + P[0][1] = 1 − 0 − 0 + 0 = 1`. Here the sum equals `area = 1`, so every cell is a one - leaf holding `1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "muted", "1,1": "muted" },
            },
            {
              kind: "calc",
              label: "ones(0, 1, 1)",
              left: "1 − 0 − 0",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "total == area 1 → all ones",
            },
          ],
        },
        {
          title: "BL: ones = 1 → leaf 1",
          body:
            "`ones(1,0,1) = P[2][1] − P[1][1] − P[2][0] + P[1][0] = 1 − 0 − 0 + 0 = 1`, equal to the area, so this quadrant is all ones - leaf holding `1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "muted" },
            },
            {
              kind: "calc",
              label: "ones(1, 0, 1)",
              left: "1 − 0 − 0",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "total == area 1 → all ones",
            },
          ],
        },
        {
          title: "BR: ones = 0 → leaf 0",
          body:
            "`ones(1,1,1) = P[2][2] − P[1][2] − P[2][1] + P[1][1] = 2 − 1 − 1 + 0 = 0`, so the last quadrant is all zeros - leaf holding `0`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "ones(1, 1, 1)",
              left: "2 − 1 − 1",
              op: "+",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "total == 0 → all zeros",
            },
          ],
        },
        {
          title: "Same tree, all checks O(1)",
          body:
            "The root was mixed, so it stays internal; the four quadrants were uniform, so they are leaves. The tree is identical to the one from the previous approaches - but every uniformity test cost four array lookups instead of scanning a region.\n\nBuilding `P` is `O(n²)` once, and the recursion visits each quad-tree node once: total `O(n²)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "returned quad tree",
              entries: [
                { key: "root", value: "internal", state: "active" },
                { key: "topLeft", value: "leaf 0", state: "found" },
                { key: "topRight", value: "leaf 1", state: "found" },
                { key: "bottomLeft", value: "leaf 1", state: "found" },
                { key: "bottomRight", value: "leaf 0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "root: isLeaf=false",
              sub: "O(n²) time · O(n²) space",
            },
          ],
        },
      ],
    },
  ],
};
