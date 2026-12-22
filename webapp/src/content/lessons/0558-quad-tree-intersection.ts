import type { Lesson } from "../../lib/types";

export const quadTreeIntersection: Lesson = {
  question: 558,
  statement:
    "A Quad-Tree represents an `n × n` binary grid: a leaf node holds one value for its whole square, while an internal node has exactly four children - `topLeft`, `topRight`, `bottomLeft`, `bottomRight` - covering the four quadrants. Given two Quad-Trees `quadTree1` and `quadTree2` for two `n × n` grids, return a Quad-Tree representing the bitwise OR of the two grids.",
  example: {
    input:
      "quadTree1 = [[0,1],[1,1],[1,1],[1,0],[1,0]], quadTree2 = [[0,1],[1,1],[0,1],[1,1],[1,0],null,null,null,null,[1,0],[1,0],[1,1],[1,1]]",
    output: "[[0,0],[1,1],[1,1],[1,1],[1,0]]",
    explanation:
      "Nodes serialize level by level as `[isLeaf, val]` (`null` = no child). The two 4×4 grids OR into `[[1,1,1,1],[1,1,1,1],[1,1,0,0],[1,1,0,0]]`: its TL, TR and BL quadrants are all ones and BR is all zeros, so the result root has the four leaf children `1, 1, 1, 0` (an internal node's `val` is ignored).",
  },
  tags: ["Tree", "Divide and Conquer", "Matrix"],
  approaches: [
    {
      id: "expand-and-recurse",
      name: "Expand leaves, then recurse",
      tagline: "OR the trees pairwise; when one side is a leaf, copy it four times and keep descending.",
      time: "O(n²) worst case",
      space: "O(h)",
      pseudocode: [
        "def intersect(t1, t2):",
        "    if t1 and t2 are both leaves:",
        "        return a leaf of (t1.val or t2.val)",
        "    if t1 is a leaf: replace it by an internal node with 4 copies",
        "    if t2 is a leaf: replace it by an internal node with 4 copies",
        "    tl, tr, bl, br = recurse pairwise",
        "    if all four results are leaves with one common value:",
        "        return a single leaf with that value",
        "    return an internal node holding tl, tr, bl, br",
      ],
      code: `def intersect(t1, t2):
    if t1.isLeaf and t2.isLeaf:
        return Node(t1.val or t2.val, True)
    if t1.isLeaf:
        t1 = Node(t1.val, False, t1, t1, t1, t1)
    if t2.isLeaf:
        t2 = Node(t2.val, False, t2, t2, t2, t2)
    tl = intersect(t1.topLeft, t2.topLeft)
    tr = intersect(t1.topRight, t2.topRight)
    bl = intersect(t1.bottomLeft, t2.bottomLeft)
    br = intersect(t1.bottomRight, t2.bottomRight)
    if all(x.isLeaf for x in (tl, tr, bl, br)) and tl.val == tr.val == bl.val == br.val:
        return Node(tl.val, True)
    return Node(True, False, tl, tr, bl, br)`,
      steps: [
        {
          title: "Neither root is a leaf",
          body:
            "`intersect(t1, t2)` begins by asking what each argument is. `t1` serializes as `[0,1]` and `t2` as `[0,1]` - the first number is `isLeaf` - so both are internal nodes.\n\nCompute the tests before acting: the both-leaf check is `False and False = False`, and neither single-leaf expansion (`t1.isLeaf`, `t2.isLeaf`) fires either. The call can only recurse into the quadrants, starting with `topLeft`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "quadTree1 (level order)",
              values: ["[0,1]", "[1,1]", "[1,1]", "[1,0]", "[1,0]"],
              indexLabels: ["root", "TL", "TR", "BL", "BR"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "quadTree2 (level order)",
              values: ["[0,1]", "[1,1]", "[0,1]", "[1,1]", "[1,0]", "null", "null", "null", "null", "[1,0]", "[1,0]", "[1,1]", "[1,1]"],
              states: { 0: "active" },
              caption: "each node is [isLeaf, val] · null = no child",
            },
            {
              kind: "vars",
              items: [
                { name: "t1.isLeaf", value: "False" },
                { name: "t2.isLeaf", value: "False" },
                { name: "both leaves?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "TL: 1 | 1 → leaf 1",
          body:
            "First pair: `intersect(t1.topLeft, t2.topLeft)` - leaf(1) against leaf(1). Now the both-leaf test is True, so compute the OR: `1 or 1 = 1`, and return a brand-new leaf holding it.\n\nThe root stores this result as `tl`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "quadTree1 as a 4×4 grid",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "top-left quadrant of t1",
            },
            {
              kind: "matrix",
              label: "quadTree2 as a 4×4 grid",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "top-left quadrant of t2",
            },
            { kind: "calc", left: "1", op: "|", right: "1", result: "1", verdict: "match", verdictText: "tl = leaf 1" },
          ],
        },
        {
          title: "TR: one leaf, one internal → expand",
          body:
            "Next pair: `t1.topRight` is leaf(1) but `t2.topRight` is internal - it has four leaf children `0, 0, 1, 1`. The both-leaf test is False, then the first expansion check is True: `t1` is a leaf, so line 5 replaces it with `Node(1, False, t1, t1, t1, t1)` - an internal node whose four children are the very same leaf.\n\nSemantically nothing changed: that whole 2×2 square was already all ones.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "quadTree2 as a 4×4 grid",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,2": "active", "0,3": "active", "1,2": "active", "1,3": "active" },
              caption: "t2's top-right quadrant is the internal one",
            },
            {
              kind: "vars",
              label: "t1.topRight",
              items: [
                { name: "before", value: "leaf 1" },
                { name: "after", value: "internal · 4 × leaf 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "TR's children: four ORs, all 1 → merge",
          body:
            "The recursion now pairs the expanded children (all leaf 1) with t2's TR children `0, 0, 1, 1`: `1|0 = 1`, `1|0 = 1`, `1|1 = 1`, `1|1 = 1`.\n\nBefore building a node, the merge test computes: all four results are leaves (yes) and all hold the same value (yes). So a single leaf 1 is returned instead of an internal node with four redundant children.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "quadTree2 as a 4×4 grid",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,2": "compare", "0,3": "compare", "1,2": "compare", "1,3": "compare" },
              caption: "the four children being OR-ed are 0, 0, 1, 1",
            },
            {
              kind: "vars",
              label: "child results",
              items: [
                { name: "1 | 0", value: "1" },
                { name: "1 | 0", value: "1" },
                { name: "1 | 1", value: "1" },
                { name: "1 | 1", value: "1" },
                { name: "merged TR", value: "leaf 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "BL: 0 | 1 → leaf 1",
          body:
            "Both sides are leaves again: `t1.bottomLeft` is leaf(0) and `t2.bottomLeft` is leaf(1). Compute `0 or 1 = 1` and return a leaf holding 1.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "quadTree1 as a 4×4 grid",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "2,0": "active", "2,1": "active", "3,0": "active", "3,1": "active" },
              caption: "bottom-left quadrant of t1 is all zeros",
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1", verdict: "match", verdictText: "bl = leaf 1" },
          ],
        },
        {
          title: "BR: 0 | 0 → leaf 0",
          body:
            "Last pair: leaf(0) with leaf(0). Compute `0 or 0 = 0` and return a leaf holding 0.\n\nThe four child results are now `tl = 1, tr = 1, bl = 1, br = 0`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "quadTree2 as a 4×4 grid",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "2,2": "active", "2,3": "active", "3,2": "active", "3,3": "active" },
              caption: "bottom-right quadrant of t2 is all zeros",
            },
            { kind: "calc", left: "0", op: "|", right: "0", result: "0", verdict: "match", verdictText: "br = leaf 0" },
            {
              kind: "hash",
              label: "collected children",
              entries: [
                { key: "tl", value: "leaf 1", state: "found" },
                { key: "tr", value: "leaf 1", state: "found" },
                { key: "bl", value: "leaf 1", state: "found" },
                { key: "br", value: "leaf 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge test: 1, 1, 1, 0 differ",
          body:
            "Back at the root, before creating the answer node the code asks whether the four children could collapse into one leaf. All leaves? Yes. All equal? Compute `1 == 1` → True, `True == 1` → True, `True == 0` → **False**.\n\nThe values are not all equal, so no merge happens here.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "merge test",
              items: [
                { name: "all leaves", value: "yes", state: "found" },
                { name: "tl.val", value: "1" },
                { name: "tr.val", value: "1" },
                { name: "bl.val", value: "1" },
                { name: "br.val", value: "0" },
                { name: "all equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the internal root",
          body:
            "Line 14 returns `Node(True, False, tl, tr, bl, br)`. Serialized level by level (an internal node's `val` prints as 0) it is `[[0,0],[1,1],[1,1],[1,1],[1,0]]`.\n\nExpanding a leaf into four copies can happen at every level, so one leaf against a depth-d tree costs O(4^d) = O(n²) calls - the next approaches show how to avoid that.",
          pseudoLine: 9,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Where the waste is",
            text: "The expanded node has four identical children; the recursion below it repeats the same comparison four times per level. The shortcut approach answers the whole square in one call instead.",
          },
          visual: [
            {
              kind: "hash",
              label: "returned quad tree",
              entries: [
                { key: "root", value: "internal", state: "active" },
                { key: "topLeft", value: "leaf 1", state: "found" },
                { key: "topRight", value: "leaf 1", state: "found" },
                { key: "bottomLeft", value: "leaf 1", state: "found" },
                { key: "bottomRight", value: "leaf 0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[1,1],[1,1],[1,1],[1,0]]",
              sub: "internal root · children 1, 1, 1, 0",
            },
          ],
        },
      ],
    },
    {
      id: "flatten-grids",
      name: "Flatten to grids",
      tagline: "Turn each Quad-Tree into its full n×n matrix, OR cell by cell, then compress the result back into a tree.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "n = max(size(t1), size(t2))",
        "a = flatten(t1, n);  b = flatten(t2, n)",
        "merged[i][j] = a[i][j] | b[i][j]",
        "def build(grid):",
        "    if grid has a single distinct value:",
        "        return a leaf of that value",
        "    h = len(grid) // 2",
        "    return internal node of build of the 4 quadrant sub-grids",
        "return build(merged)",
      ],
      code: `def size(node):
    if node.isLeaf:
        return 1
    kids = (node.topLeft, node.topRight, node.bottomLeft, node.bottomRight)
    return 2 * max(size(k) for k in kids)
def flatten(node, n):
    grid = [[0] * n for _ in range(n)]
    def fill(node, r, c, s):
        if node.isLeaf:
            for row in grid[r:r + s]:
                row[c:c + s] = [node.val] * s
            return
        h = s // 2
        fill(node.topLeft, r, c, h)
        fill(node.topRight, r, c + h, h)
        fill(node.bottomLeft, r + h, c, h)
        fill(node.bottomRight, r + h, c + h, h)
    fill(node, 0, 0, n)
    return grid
def build(grid):
    values = {v for row in grid for v in row}
    if len(values) == 1:
        return Node(values.pop(), True)
    h = len(grid) // 2
    top, bottom = grid[:h], grid[h:]
    return Node(True, False,
                build([row[:h] for row in top]), build([row[h:] for row in top]),
                build([row[:h] for row in bottom]), build([row[h:] for row in bottom]))
def intersect(t1, t2):
    n = max(size(t1), size(t2))
    a, b = flatten(t1, n), flatten(t2, n)
    merged = [[x | y for x, y in zip(ra, rb)] for ra, rb in zip(a, b)]
    return build(merged)`,
      steps: [
        {
          title: "The deeper tree fixes n",
          body:
            "A Quad-Tree does not store its size, so `size` recovers the grid side it implies: a leaf counts as 1×1 and an internal node is twice its biggest child. `size(t1) = 2` (all four children are leaves), `size(t2) = 4` (its TR child is internal), so `n = max(2, 4) = 4`.\n\nBoth trees are then flattened onto 4×4 grids.",
          pseudoLine: 1,
          codeLine: 30,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "size(t1)", value: "2 × max(1,1,1,1) = 2" },
                { name: "size(t2)", value: "2 × max(1,2,1,1) = 4" },
                { name: "n", value: "max(2, 4) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "t1: leaves paint 2×2 blocks",
          body:
            "`flatten(t1, 4)` starts at the root with the whole 4×4 region, so `s = 4` and `h = 2`. The root is internal, so `fill` is called on its four children with 2×2 regions: TL paints ones, TR ones, BL zeros, BR zeros.\n\nA leaf paints its **entire** region - that is why a 5-node tree can fill 16 cells.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "a = flatten(t1, 4)",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "fill(t1.topLeft, 0, 0, 2) paints a 2×2 block of ones",
            },
            { kind: "vars", items: [{ name: "s", value: "4" }, { name: "h", value: "2" }] },
          ],
        },
        {
          title: "t2: the TR quadrant splits again",
          body:
            "`flatten(t2, 4)` starts the same way, but t2's `topRight` child is internal: inside its 2×2 region (`s = 2`, `h = 1`) it recurses once more, and its four children are single cells `0, 0, 1, 1`.\n\nEvery other child of the root is a leaf, so it paints its whole 2×2 block in one call.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "b = flatten(t2, 4)",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,2": "active", "0,3": "active", "1,2": "active", "1,3": "active" },
              caption: "fill(t2.topRight, 0, 2, 2) → h = 1 → four single cells",
            },
            {
              kind: "vars",
              items: [
                { name: "t2.topRight.isLeaf", value: "False" },
                { name: "TR cells", value: "0 0 · 1 1" },
              ],
            },
          ],
        },
        {
          title: "OR cell by cell",
          body:
            "With both grids materialized, `merged[i][j] = a[i][j] | b[i][j]` is a plain elementwise OR. Spot-check three cells: `a[0][2] | b[0][2] = 1|0 = 1`, `a[2][0] | b[2][0] = 0|1 = 1`, `a[2][2] | b[2][2] = 0|0 = 0`.\n\nSixteen cheap operations replace all the tree bookkeeping - this is the appeal of the brute force.",
          pseudoLine: 3,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "merged = a | b",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,2": "compare", "2,0": "compare", "2,2": "compare" },
              caption: "highlighted cells: 1|0, 0|1 and 0|0",
            },
            {
              kind: "vars",
              items: [
                { name: "a[0][2] | b[0][2]", value: "1 | 0 = 1" },
                { name: "a[2][0] | b[2][0]", value: "0 | 1 = 1" },
                { name: "a[2][2] | b[2][2]", value: "0 | 0 = 0" },
              ],
            },
          ],
        },
        {
          title: "Root region: mixed → split",
          body:
            "`build(merged)` inspects its square first: the values present are `{0, 1}`, so `len(values) = 2`, not 1 - the region is not uniform and cannot be a leaf. Compute `h = 4 // 2 = 2` and recurse into the four 2×2 quadrants.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "merged",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "active", "0,3": "active", "3,0": "active", "3,3": "active" },
              caption: "the whole 4×4 is being tested",
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "{0, 1}" },
                { name: "len(values)", value: "2", state: "active" },
                { name: "uniform", value: "no", state: "muted" },
                { name: "h", value: "4 // 2 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "TL, TR, BL: uniform ones → leaves",
          body:
            "Each of the first three 2×2 quadrants contains only ones: `values = {1}`, so `len(values) == 1` is True and the leaf branch returns `Node(1, True)`.\n\nOnly the bottom-right quadrant remains to be checked.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "merged",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "0,2": "found", "0,3": "found", "1,2": "found", "1,3": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found", "2,2": "muted", "2,3": "muted", "3,2": "muted", "3,3": "muted" },
              caption: "three quadrants are all ones · BR still untested",
            },
            {
              kind: "hash",
              label: "children so far",
              entries: [
                { key: "tl", value: "leaf 1", state: "found" },
                { key: "tr", value: "leaf 1", state: "found" },
                { key: "bl", value: "leaf 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "BR: uniform zeros → leaf 0",
          body:
            "The bottom-right 2×2 region is `[[0,0],[0,0]]`: `values = {0}`, one value again, so it becomes a leaf holding 0.\n\nFour quadrants, four leaves: `1, 1, 1, 0`.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "merged",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "2,2": "found", "2,3": "found", "3,2": "found", "3,3": "found" },
              caption: "bottom-right quadrant → leaf 0",
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "{0}" },
                { name: "len(values)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root assembles [1, 1, 1, 0]",
          body:
            "Back at the root, the four children are leaves `1, 1, 1, 0`, so line 26 returns an internal node with exactly those children - the same tree the shortcut approach builds directly from the input.\n\nSerialized: `[[0,0],[1,1],[1,1],[1,1],[1,0]]`.",
          pseudoLine: 8,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "root children",
              entries: [
                { key: "topLeft", value: "leaf 1", state: "found" },
                { key: "topRight", value: "leaf 1", state: "found" },
                { key: "bottomLeft", value: "leaf 1", state: "found" },
                { key: "bottomRight", value: "leaf 0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[1,1],[1,1],[1,1],[1,0]]",
              sub: "O(n²) time · O(n²) space",
            },
          ],
        },
      ],
    },
    {
      id: "leaf-shortcut",
      name: "Leaf shortcut + merge",
      tagline: "If one side is a leaf you can answer immediately - and merge four equal leaf children on the way back.",
      time: "O(m)",
      space: "O(h)",
      pseudocode: [
        "def intersect(t1, t2):",
        "    if t1 is a leaf:",
        "        return t1 if t1.val == 1 else t2",
        "    if t2 is a leaf:",
        "        return t2 if t2.val == 1 else t1",
        "    tl, tr, bl, br = intersect of each matching pair",
        "    if all four are leaves with the same value:",
        "        return one leaf with that value",
        "    return an internal node with the four children",
      ],
      code: `def intersect(t1, t2):
    if t1.isLeaf:
        return t1 if t1.val else t2
    if t2.isLeaf:
        return t2 if t2.val else t1
    tl = intersect(t1.topLeft, t2.topLeft)
    tr = intersect(t1.topRight, t2.topRight)
    bl = intersect(t1.bottomLeft, t2.bottomLeft)
    br = intersect(t1.bottomRight, t2.bottomRight)
    if all(n.isLeaf for n in (tl, tr, bl, br)) and \\
       tl.val == tr.val == bl.val == br.val:
        return Node(tl.val, True)
    return Node(True, False, tl, tr, bl, br)`,
      steps: [
        {
          title: "Both roots internal → recurse",
          body:
            "The shortcut version checks leaves first. `t1.isLeaf` is False (serialized `[0,1]`) and `t2.isLeaf` is False (`[0,1]`), so neither early return fires and the code goes straight to the four recursive calls, beginning with `topLeft`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "quadTree1 as a 4×4 grid",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              caption: "root internal → four 2×2 quadrants",
            },
            {
              kind: "matrix",
              label: "quadTree2 as a 4×4 grid",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              caption: "root internal → four 2×2 quadrants",
            },
            {
              kind: "vars",
              items: [
                { name: "t1.isLeaf", value: "False" },
                { name: "t2.isLeaf", value: "False" },
                { name: "next", value: "recurse TL", state: "new" },
              ],
            },
          ],
        },
        {
          title: "TL: 1 | 1 → return leaf 1",
          body:
            "`intersect(t1.topLeft, t2.topLeft)` gets two leaves. The first check fires: `t1.isLeaf` is True. Now the value decides - compute `t1.val = 1` (truthy) → return `t1` itself, already a leaf holding 1.\n\nNo new node is needed; the existing subtree is reused as-is.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "quadTree1",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "t1.topLeft = leaf 1",
            },
            {
              kind: "matrix",
              label: "quadTree2",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "t2.topLeft = leaf 1",
            },
            { kind: "calc", left: "1", op: "|", right: "1", result: "1", verdict: "match", verdictText: "val == 1 → return t1" },
          ],
        },
        {
          title: "TR: leaf 1 short-circuits an internal tree",
          body:
            "This pair is leaf(1) against the internal TR subtree of t2. Again `t1.isLeaf` is True - and again `t1.val` is 1, so `t1` is returned immediately.\n\nThe entire TR subtree of t2 is never even looked at: OR-ing anything with a square full of ones can only give ones. The previous approach expanded this leaf and recursed four times per level; here it is one call.",
          pseudoLine: 3,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why the shortcut is safe",
            text: "If t1 is a leaf holding 1, every cell of the region is 1, so the OR is 1 whatever t2 holds there. If the leaf held 0, the answer is exactly t2 - the other branch of the ternary.",
          },
          visual: [
            {
              kind: "matrix",
              label: "quadTree2",
              rows: [
                [1, 1, 0, 0],
                [1, 1, 1, 1],
                [1, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,2": "compare", "0,3": "compare", "1,2": "compare", "1,3": "compare" },
              caption: "t2.topRight is internal - and never inspected",
            },
            {
              kind: "vars",
              items: [
                { name: "t1.topRight", value: "leaf 1" },
                { name: "t2.topRight", value: "internal", state: "muted" },
                { name: "decision", value: "return t1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "BL: leaf 0 → return t2 = leaf 1",
          body:
            "Here `t1.bottomLeft` is leaf(0). The first check still fires, but `t1.val` is 0 (falsy), so the ternary picks `t2` - the other side, leaf 1.\n\nCompute `0 | 1 = 1` to confirm: handing back t2 is exactly right because `0 | x = x`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "quadTree1",
              rows: [
                [1, 1, 1, 1],
                [1, 1, 1, 1],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "2,0": "muted", "2,1": "muted", "3,0": "muted", "3,1": "muted" },
              caption: "t1.bottomLeft = leaf 0",
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1", verdict: "match", verdictText: "val == 0 → return t2" },
          ],
        },
        {
          title: "BR: leaf 0 → return t2 = leaf 0",
          body:
            "Same rule, last pair: leaf(0) against leaf(0) returns the second one. `0 | 0 = 0`, so both are equally correct - the ternary simply picks `t2`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "0", op: "|", right: "0", result: "0", verdict: "match", verdictText: "val == 0 → return t2" },
            {
              kind: "hash",
              label: "collected children",
              entries: [
                { key: "tl", value: "leaf 1", state: "found" },
                { key: "tr", value: "leaf 1", state: "found" },
                { key: "bl", value: "leaf 1", state: "found" },
                { key: "br", value: "leaf 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Merge test: all equal? no",
          body:
            "Before building the node, line 10 checks the children: all four leaves? Yes. All equal? Compute `1 == 1 == 1 == 0` → **False**.\n\nSo the children cannot be collapsed into a single leaf and the root must stay internal.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              label: "merge test",
              items: [
                { name: "all leaves", value: "yes", state: "found" },
                { name: "tl.val", value: "1" },
                { name: "tr.val", value: "1" },
                { name: "bl.val", value: "1" },
                { name: "br.val", value: "0" },
                { name: "all equal", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the internal root",
          body:
            "Line 13 returns `Node(True, False, tl, tr, bl, br)` - serialized `[[0,0],[1,1],[1,1],[1,1],[1,0]]`.\n\nOnly the five node pairs on the path to the leaves were visited: O(m) calls where m is the smaller tree's node count, with O(h) stack space.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[0,0],[1,1],[1,1],[1,1],[1,0]]",
              sub: "internal root · children 1, 1, 1, 0",
            },
          ],
        },
      ],
    },
  ],
};
