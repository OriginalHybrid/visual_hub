import type { CellState, Lesson } from "../../lib/types";

/* The canonical example tree, in LeetCode level order:
       1
      / \
     1   1
      \ 
       1
      / \
     1   1
      \
       1
   Positions 3, 5, 6, 9 are empty slots ("·"). */
const TREE: (string | number)[] = [1, 1, 1, "·", 1, "·", "·", 1, 1, "·", 1];
const PATHS = ["root", "L", "R", "·", "LR", "·", "·", "LRL", "LRR", "·", "LRLR"];

const tree = (states: Record<number, CellState>, caption?: string) => ({
  kind: "array" as const,
  label: "tree (level order)",
  values: TREE,
  indexLabels: PATHS,
  states,
  caption,
});

export const longestZigZagPathInABinaryTree: Lesson = {
  question: 1372,
  statement:
    "Given the `root` of a binary tree, return the length of the longest ZigZag path contained in it. A ZigZag path starts at any node, moves to a child, then alternates between left and right children at each step; its length is the number of edges it uses.",
  example: {
    input: "root = [1, 1, 1, null, 1, null, null, 1, 1, null, 1]",
    output: "4",
    explanation: "The longest ZigZag goes root → L → LR → LRL → LRLR: left, right, left, right - 4 edges.",
  },
  tags: ["Tree", "Depth-First Search", "Dynamic Programming", "Binary Tree"],
  approaches: [
    {
      id: "walk-from-every-node",
      name: "Walk from every node",
      tagline: "Start at each node in both directions and follow the forced alternation to the end.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "for every node u:",
        "    for go_left in (True, False):",
        "        best = max(best, walk(u, go_left))",
        "return best",
        "walk(u, go_left):",
        "    length = 0",
        "    while u:",
        "        u = u.left if go_left else u.right",
        "        go_left = not go_left",
        "        if u: length += 1",
        "    return length",
      ],
      code: `def longest_zig_zag(root):
    best = 0
    def walk(node, go_left):
        length = 0
        while node:
            node = node.left if go_left else node.right
            go_left = not go_left
            if node:
                length += 1
        return length
    def visit(node):
        nonlocal best
        if node is None:
            return
        best = max(best, walk(node, True), walk(node, False))
        visit(node.left)
        visit(node.right)
    visit(root)
    return best`,
      steps: [
        {
          title: "Every start, both first directions",
          body:
            "A ZigZag path may start at any node. Once the first edge is chosen the walk is forced: after a left step the next must be right, then left, and so on - at each turn there is only one child that keeps the zigzag alive.\n\nSo the literal solution tries every node as a start, in both directions, and keeps the longest walk.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            tree({ 0: "active" }, "· = missing child · labels show the path from the root"),
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Start at root, first step left",
          body:
            "From the root, going left reaches L. The alternation then forces right to LR, left to LRL and right to LRLR - four edges, and then nothing.\n\n`walk(root, True) = 4`, so `best = 4` immediately.",
          pseudoLine: 9,
          codeLine: 6,
          visual: [
            {
              ...tree({
                0: "found",
                1: "found",
                2: "muted",
                3: "muted",
                4: "found",
                5: "muted",
                6: "muted",
                7: "found",
                8: "muted",
                9: "muted",
                10: "found",
              }),
              pointers: [{ name: "start", index: 0 }],
              connectors: [
                { from: 0, to: 1, label: "L", tone: "mint" },
                { from: 1, to: 4, label: "R", tone: "mint" },
                { from: 4, to: 7, label: "L", tone: "mint" },
                { from: 7, to: 10, label: "R", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "walk(root, left)", value: "4", state: "found" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other direction: root → right",
          body:
            "Now try the right child first: root → R, and the next step must be left - but R has no children.\n\nLength 1, which does not beat 4.",
          pseudoLine: 9,
          codeLine: 6,
          visual: [
            {
              ...tree({ 0: "found", 1: "muted", 2: "found", 4: "muted", 7: "muted", 8: "muted", 10: "muted" }),
              pointers: [{ name: "start", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "R", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "walk(root, right)", value: "1" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Start at L: the same tail, again",
          body:
            "Next start: L. Going left is impossible, going right gives L → LR → LRL → LRLR - the exact three edges we already walked from the root.\n\n`walk(L, False) = 3`, still below 4. The work is simply repeated.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              ...tree({ 0: "visited", 1: "active", 4: "found", 7: "found", 10: "found", 2: "muted", 8: "muted" }),
              pointers: [{ name: "start", index: 1 }],
              connectors: [
                { from: 1, to: 4, label: "R", tone: "amber" },
                { from: 4, to: 7, label: "L", tone: "amber" },
                { from: 7, to: 10, label: "R", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "walk(L, right)", value: "3" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Start at LR: two more walks",
          body:
            "From LR: going left gives LR → LRL → LRLR = 2, going right gives LR → LRR = 1 (LRR is a leaf).\n\nEvery start re-walks its whole tail from scratch - in a long path-shaped tree that is O(n²) total.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              ...tree({ 0: "visited", 1: "visited", 4: "active", 7: "found", 10: "found", 8: "found", 2: "muted" }),
              pointers: [{ name: "start", index: 4 }],
              connectors: [
                { from: 4, to: 7, label: "L", tone: "mint" },
                { from: 7, to: 10, label: "R", tone: "mint" },
                { from: 4, to: 8, label: "R", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "walk(LR, left)", value: "2" },
                { name: "walk(LR, right)", value: "1" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Starts R, LRL, LRR and LRLR give 0, 1, 0 and 0 - none beats 4.\n\nThe edge LRL → LRLR was walked from four different starts. The next approach shares that work instead of repeating it.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            tree({ 0: "found", 1: "found", 4: "found", 7: "found", 10: "found", 2: "muted", 8: "muted" }),
            { kind: "answer", label: "return", value: "4", sub: "L → R → L → R" },
          ],
        },
      ],
    },
    {
      id: "top-down-dfs",
      name: "Top-down DFS",
      tagline: "One traversal carrying the last direction and the current length: a turn extends, the same direction restarts.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "dfs(root, last=None, length=0)",
        "return best",
        "dfs(node, last, length):",
        "    if node is None: return",
        "    best = max(best, length)",
        "    for child, direction in ((node.left, \"L\"), (node.right, \"R\")):",
        "        if child:",
        "            step = length + 1 if direction != last else 1",
        "            dfs(child, direction, step)",
      ],
      code: `def longest_zig_zag(root):
    best = 0
    def dfs(node, last, length):
        nonlocal best
        if node is None:
            return
        best = max(best, length)
        for child, direction in ((node.left, "L"), (node.right, "R")):
            if child:
                step = length + 1 if direction != last else 1
                dfs(child, direction, step)
    dfs(root, None, 0)
    return best`,
      steps: [
        {
          title: "Carry the last direction down",
          body:
            "Instead of restarting from every node, one DFS carries three things into each call: the node, the direction of the edge we just used (`last`), and the current zigzag `length`.\n\nAt each node the opposite direction extends the zigzag (+1) while the same direction restarts it at 1.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            tree({ 0: "active" }),
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root)", args: "last=None · length=0", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "root: both children start fresh",
          body:
            "At the root `best = max(0, 0) = 0`. Then both children are entered: nothing came before, so each first edge starts a path of length 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            tree({ 0: "active", 1: "compare", 2: "compare" }),
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root)", args: "last=None · length=0", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "dfs(L, last=L, length=1)",
          body:
            "At L, `best = max(0, 1) = 1`. Its only child is LR, and the direction flips from L to R - the zigzag continues with length 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ 0: "visited", 1: "active", 4: "compare", 2: "muted" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(L)", args: "last=L · length=1", state: "active" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "turn L → R", left: "1", op: "+", right: "1", result: "2", verdictText: "direction changed → continue" },
          ],
        },
        {
          title: "At LR: continue left, restart right",
          body:
            "`best = 2` at LR. The left child LRL turns (L after R), so it enters with length 3. The right child LRR would repeat R, so its zigzag restarts at 1.\n\nThat restart is the whole rule: only an alternating turn extends a path.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active", 7: "compare", 8: "compare", 2: "muted" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(LR)", args: "last=R · length=2", state: "active" },
                { name: "dfs(L)", state: "waiting" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "turn R → L at LRL", left: "2", op: "+", right: "1", result: "3", verdictText: "direction changed → continue" },
            {
              kind: "vars",
              items: [
                { name: "LRR gets", value: "1 (restart)" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "dfs(LRL, last=L, length=3)",
          body:
            "`best = 3`. LRLR turns again (R after L), so it is entered with length `3 + 1 = 4` - a new best waiting to be recorded.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "visited", 7: "active", 10: "compare", 8: "muted" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(LRL)", args: "last=L · length=3", state: "active" },
                { name: "dfs(LR)", state: "waiting" },
                { name: "dfs(L)", state: "waiting" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "turn L → R at LRLR", left: "3", op: "+", right: "1", result: "4", verdictText: "direction changed → continue" },
          ],
        },
        {
          title: "LRLR: best = 4, then unwind",
          body:
            "At LRLR, `best = max(3, 4) = 4`. It has no children, so the branch ends and the calls unwind: LRR and R were leaves, everything else restarted.\n\nThe deepest call needed only five frames - the state travelled down, nothing was recomputed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "visited", 7: "visited", 10: "active", 8: "muted", 2: "muted" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(LRLR)", args: "last=R · length=4", state: "returning" },
                { name: "dfs(LRL)", state: "waiting" },
                { name: "dfs(LR)", state: "waiting" },
                { name: "dfs(L)", state: "waiting" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every node is entered exactly once, with one carried state - O(n) time and O(h) space for the call stack.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            tree({ 0: "found", 1: "found", 4: "found", 7: "found", 10: "found", 2: "found", 8: "found" }),
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "post-order-pairs",
      name: "Post-order pairs",
      tagline: "Each subtree reports its best zigzag starting left and starting right; the parent stitches them with one edge.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "dfs(node) -> [go_left, go_right]:",
        "    if node is None: return [-1, -1]",
        "    left  = dfs(node.left)",
        "    right = dfs(node.right)",
        "    go_left  = left[1] + 1      # step left, then must go right",
        "    go_right = right[0] + 1     # step right, then must go left",
        "    best = max(best, go_left, go_right)",
        "    return [go_left, go_right]",
        "dfs(root)",
        "return best",
      ],
      code: `def longest_zig_zag(root):
    best = 0
    def dfs(node):
        nonlocal best
        if node is None:
            return [-1, -1]
        left = dfs(node.left)
        right = dfs(node.right)
        best = max(best, left[1] + 1, right[0] + 1)
        return [left[1] + 1, right[0] + 1]
    dfs(root)
    return best`,
      steps: [
        {
          title: "Return both directions upward",
          body:
            "Flip the flow: instead of carrying state down, each subtree reports two numbers up - the longest zigzag starting with a **left** edge and the longest starting with a **right** edge.\n\nIf we step left into a child, the next edge must be right, so the answer is `left_child[1] + 1`. Symmetrically `go_right = right_child[0] + 1`. An empty subtree reports `[-1, -1]` so a leaf becomes `[0, 0]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            tree({ 0: "active" }),
            { kind: "hash", label: "dp: node → [go_left, go_right]", entries: [], emptyHint: "filled bottom-up" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Descend to the deepest node LRLR",
          body:
            "Post-order visits children first: root → L → LR → LRL → LRLR. At LRLR both children are missing, so both calls return `[-1, -1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "visited", 7: "visited", 10: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(LRLR)", state: "active" },
                { name: "dfs(LRL)", state: "waiting" },
                { name: "dfs(LR)", state: "waiting" },
                { name: "dfs(L)", state: "waiting" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "dp", entries: [], emptyHint: "nothing returned yet" },
          ],
        },
        {
          title: "A leaf returns [0, 0]",
          body:
            "With `left = right = [-1, -1]`: `go_left = -1 + 1 = 0` and `go_right = -1 + 1 = 0`. A leaf has no edges in either direction.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "visited", 7: "visited", 10: "active" }),
            { kind: "calc", label: "go_left = left[1] + 1", left: "(−1)", op: "+", right: "1", result: "0" },
            { kind: "hash", label: "dp", entries: [{ key: "LRLR", value: "[0, 0]", state: "new" }] },
          ],
        },
        {
          title: "At LRL: right = dfs(LRLR) = [0, 0]",
          body:
            "Back at LRL (it has no left child, so `left` stays `[-1, -1]`). The right child returned `[0, 0]` - the pair we just computed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "visited", 7: "active", 10: "found" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(LRL)", state: "active" },
                { name: "dfs(LR)", state: "waiting" },
                { name: "dfs(L)", state: "waiting" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "dp", entries: [{ key: "LRLR", value: "[0, 0]" }] },
          ],
        },
        {
          title: "Combine at LRL: 0 + 1 = 1",
          body:
            "`go_right = right[0] + 1 = 0 + 1 = 1` - one edge right to LRLR. `go_left = left[1] + 1 = 0`.\n\n`best = max(0, 0, 1) = 1`, and LRL reports `[0, 1]` upward.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "visited", 7: "active", 10: "found" }),
            { kind: "calc", label: "right[0] + 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "best = 1" },
            { kind: "hash", label: "dp", entries: [{ key: "LRLR", value: "[0, 0]" }, { key: "LRL", value: "[0, 1]", state: "new" }] },
          ],
        },
        {
          title: "At LR: left = dfs(LRL) = [0, 1]",
          body:
            "LR asks its left child first: LRL reported `[0, 1]`. A left edge followed by the child's best right-starting path gives `go_left = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active", 7: "found", 10: "found" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(LR)", state: "active" },
                { name: "dfs(L)", state: "waiting" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "dp", entries: [{ key: "LRLR", value: "[0, 0]" }, { key: "LRL", value: "[0, 1]" }] },
          ],
        },
        {
          title: "At LR: right = dfs(LRR) = [0, 0]",
          body:
            "The right child LRR is a leaf, so it returns `[0, 0]` as well. Both arms of LR are now measured.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active", 7: "found", 10: "found", 8: "found" }),
            { kind: "hash", label: "dp", entries: [{ key: "LRLR", value: "[0, 0]" }, { key: "LRL", value: "[0, 1]" }, { key: "LRR", value: "[0, 0]", state: "new" }] },
          ],
        },
        {
          title: "Combine at LR: best = 2",
          body:
            "`go_left = left[1] + 1 = 1 + 1 = 2` and `go_right = right[0] + 1 = 0 + 1 = 1`.\n\n`best = max(1, 2, 1) = 2`, and LR reports `[2, 1]` upward.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active", 7: "found", 10: "found", 8: "found" }),
            { kind: "calc", label: "left[1] + 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "best = 2" },
            { kind: "hash", label: "dp", entries: [{ key: "LRLR", value: "[0, 0]" }, { key: "LRL", value: "[0, 1]" }, { key: "LRR", value: "[0, 0]" }, { key: "LR", value: "[2, 1]", state: "new" }] },
          ],
        },
        {
          title: "At L: right[0] + 1 = 2 + 1 = 3",
          body:
            "L has no left child; its right child LR reported `[2, 1]`. A right edge followed by LR's best left-starting path gives `go_right = 2 + 1 = 3`.\n\n`best = max(2, 0, 3) = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ 0: "visited", 1: "active", 4: "found", 7: "found", 10: "found", 8: "found" }),
            { kind: "calc", label: "right[0] + 1", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "best = 3" },
            { kind: "hash", label: "dp", entries: [{ key: "LR", value: "[2, 1]" }, { key: "L", value: "[0, 3]", state: "new" }] },
          ],
        },
        {
          title: "At root: left[1] + 1 = 3 + 1 = 4",
          body:
            "The root's left child L reported `[0, 3]`, so stepping left and then following L's best right-starting path gives `go_left = 3 + 1 = 4`.\n\n`best = max(3, 4, 1) = 4` - the answer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ 0: "active", 1: "found", 2: "found", 4: "found", 7: "found", 10: "found", 8: "found" }),
            { kind: "calc", label: "left[1] + 1", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "best = 4" },
            { kind: "hash", label: "dp", entries: [{ key: "L", value: "[0, 3]" }, { key: "root", value: "[4, 1]", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Each node is visited once and returns a pair - no state is carried down, so nothing is recomputed. O(n) time, O(h) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            tree({ 0: "found", 1: "found", 2: "found", 4: "found", 7: "found", 10: "found", 8: "found" }),
            { kind: "answer", label: "return", value: "4", sub: "L → R → L → R" },
          ],
        },
      ],
    },
  ],
};
