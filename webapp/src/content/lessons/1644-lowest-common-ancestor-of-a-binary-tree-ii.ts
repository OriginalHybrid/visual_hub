import type { Lesson } from "../../lib/types";

export const lcaOfABinaryTreeII: Lesson = {
  question: 1644,
  statement:
    "Given the `root` of a binary tree and two nodes `p` and `q`, return their lowest common ancestor (LCA) - the lowest node that has both `p` and `q` as descendants, where a node counts as a descendant of itself. Unlike the classic LCA problem, `p` or `q` may be missing from the tree: if either one is absent, return `None`.",
  example: {
    input: "root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 4",
    output: "5",
    explanation:
      "4 lives in 5's subtree (5 → 2 → 4), so 5 is the lowest node containing both. If q were 10, the answer would be null.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "find-paths",
      name: "Find both paths",
      tagline: "Record the root-to-p and root-to-q paths, then return the last node they share.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "find(node, target, path):",
        "    if node is None: return None",
        "    if node == target: return path + [node]",
        "    return find(left) or find(right)",
        "path_p = find(root, p, [])",
        "path_q = find(root, q, [])",
        "if path_p is None or path_q is None:",
        "    return None          # p or q is missing",
        "lca = None",
        "for a, b in zip(path_p, path_q):",
        "    if a != b: break",
        "    lca = a",
        "return lca",
      ],
      code: `def lowest_common_ancestor(root, p, q):
    def find(node, target, path):
        if node is None:
            return None
        if node == target:
            return path + [node]
        return (find(node.left, target, path + [node])
                or find(node.right, target, path + [node]))
    path_p, path_q = find(root, p, []), find(root, q, [])
    if not path_p or not path_q:
        return None
    lca = None
    for a, b in zip(path_p, path_q):
        if a != b:
            break
        lca = a
    return lca`,
      steps: [
        {
          title: "Search p: 3 is not 5",
          body:
            "The most literal plan: the LCA of two nodes is the last node shared by their root paths. So first collect the path to `p`.\n\n`find(3, 5, [])`: 3 is not the target, so the path becomes `[3]` and the search tries the left child first.\n\nThe tree is stored level by level; the tiny label under each cell is its position (L = left child, R = right child) and `∅` is a missing node.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i sit at 2i+1 (left) and 2i+2 (right); ∅ marks a missing node",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "find(3)", args: "target=5 · path=[]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "path", value: "[3]" }] },
          ],
        },
        {
          title: "5 matches → path_p = [3, 5]",
          body:
            "`find(5, 5, [3])` hits the target check: return `path + [5] = [3, 5]`.\n\nBecause the caller used `or`, the right subtree of 3 is never even visited for `p`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(5)", args: "target=5 · path=[3]", state: "active" },
                { name: "find(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "hash", label: "path_p", entries: [{ key: "root → p", value: "[3, 5]", state: "found" }] },
          ],
        },
        {
          title: "Search q: 3 → 5 → 2",
          body:
            "Now `find(3, 4, [])`. 3 is not 4, so go left: 5 is not 4, and its left child 6 is a leaf that fails, so the search turns right into 2.\n\nThe path so far is `[3, 5, 2]` - 6 was explored and rejected.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "muted", 4: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(2)", args: "target=4 · path=[3, 5]", state: "active" },
                { name: "find(5)", args: "left 6 returned None", state: "waiting" },
                { name: "find(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "[3, 5, 2]" }] },
          ],
        },
        {
          title: "4 matches → path_q = [3, 5, 2, 4]",
          body:
            "Inside `find(2)`: left child 7 is a dead end, right child 4 matches. Return `[3, 5, 2] + [4]`.\n\nBoth paths are now in hand.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "muted", 4: "visited", 9: "muted", 10: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find(4)", args: "target=4 · path=[3, 5, 2]", state: "active" },
                { name: "find(2)", args: "left 7 returned None", state: "waiting" },
                { name: "find(5)", args: "waiting on right", state: "waiting" },
                { name: "find(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "hash", label: "path_q", entries: [{ key: "root → q", value: "[3, 5, 2, 4]", state: "found" }] },
          ],
        },
        {
          title: "Both paths exist",
          body:
            "`if not path_p or not path_q` - both lists are non-empty, so we may continue.\n\nThis is where the second LCA problem differs: if `q` were 10, `find` would return `None` and we would return `None` right here.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Missing node check",
            text: "A target that is not in the tree yields an empty path. Returning None is exactly what the problem asks for in that case.",
          },
          visual: [
            {
              kind: "hash",
              label: "paths",
              entries: [
                { key: "path_p", value: "[3, 5]", state: "found" },
                { key: "path_q", value: "[3, 5, 2, 4]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path_p is None", value: "False" },
                { name: "path_q is None", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Compare the paths element by element",
          body:
            "Walk both paths together and write down each comparison: index 0 gives `3 == 3`, index 1 gives `5 == 5`, index 2 gives `2 != 4`.\n\nThe first mismatch means the paths split - everything before it is shared.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [3, 5],
              indexLabels: ["[0]", "[1]"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "path_q",
              values: [3, 5, 2, 4],
              indexLabels: ["[0]", "[1]", "[2]", "[3]"],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "index 0", value: "3 == 3" },
                { name: "index 1", value: "5 == 5" },
                { name: "index 2", value: "2 != 4 → break" },
              ],
            },
          ],
        },
        {
          title: "First mismatch → LCA = 5",
          body:
            "The loop broke at index 2, so `lca` holds the last equal node: 5. Return it.\n\nWhy is that the LCA? Any common ancestor must appear on both root paths, and the deepest one is the last shared entry.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "found", 10: "visited" },
            },
            { kind: "answer", label: "return", value: "5", sub: "last common node of [3, 5] and [3, 5, 2, 4]" },
          ],
        },
      ],
    },
    {
      id: "recursive-count",
      name: "Count matches",
      tagline: "Return how many of p and q live in each subtree; the first node that sees 2 is the LCA.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = None",
        "dfs(node):",
        "    if node is None: return 0",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    curr = 1 if node is p or node is q else 0",
        "    total = curr + left + right",
        "    if total == 2 and result is None:",
        "        result = node",
        "    return total",
        "dfs(root)",
        "return result",
      ],
      code: `def lowest_common_ancestor(root, p, q):
    result = None
    def dfs(node):
        nonlocal result
        if node is None:
            return 0
        left = dfs(node.left)
        right = dfs(node.right)
        curr = int(node == p or node == q)
        total = curr + left + right
        if total == 2 and result is None:
            result = node
        return total
    dfs(root)
    return result`,
      steps: [
        {
          title: "Each subtree reports a count",
          body:
            "A subtree can tell its parent one number: how many of `{p, q}` it contains. A parent adds its own hit to its children's counts, so the first node whose total reaches 2 has both targets below it - and it is the lowest such node.\n\nStart `dfs(3)` with `p = 5`, `q = 4` and `result = None`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i sit at 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "node=3", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "5" },
                { name: "q", value: "4" },
                { name: "result", value: "None" },
              ],
            },
            { kind: "hash", label: "returned counts", entries: [], emptyHint: "no subtree has finished yet" },
          ],
        },
        {
          title: "6 is a leaf → returns 0",
          body:
            "The recursion dives to 6 first. Its two children are `None`, so both calls return 0, and 6 is neither `p` nor `q`: `curr = 0`.\n\n`total = 0 + 0 + 0 = 0`, returned to the parent 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "left 0 · right 0 · curr 0", state: "active" },
                { name: "dfs(5)", args: "waiting on left", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "hash", label: "returned counts", entries: [{ key: "6", value: "0", state: "new" }] },
          ],
        },
        {
          title: "7 is a leaf → returns 0",
          body:
            "Back in 5, the right child 2 is explored. Its left child 7 is a leaf and not a target, so it returns 0.\n\nStill nothing from `{5, 4}` has been counted.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "visited", 9: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "leaf · curr 0", state: "active" },
                { name: "dfs(2)", args: "waiting on left", state: "waiting" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "hash", label: "returned counts", entries: [{ key: "6", value: "0" }, { key: "7", value: "0", state: "new" }] },
          ],
        },
        {
          title: "4 is q → returns 1",
          body:
            "Node 4 is a leaf, but it equals `q`, so `curr = 1`. With both children at 0: `total = 1`.\n\nThis 1 travels up to 2 - one target found so far.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "visited", 9: "visited", 10: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "4 == q → curr 1", state: "active" },
                { name: "dfs(2)", args: "waiting on right", state: "waiting" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "0", result: "1" },
            { kind: "hash", label: "returned counts", entries: [{ key: "6", value: "0" }, { key: "7", value: "0" }, { key: "4", value: "1", state: "new" }] },
          ],
        },
        {
          title: "2 combines: 0 + 0 + 1 = 1",
          body:
            "Node 2 is not a target (`curr = 0`), but it inherits the 1 from 4. `total = 0 + 0 + 1 = 1`, returned to 5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "left 0 · right 1 · curr 0", state: "active" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "returned counts", entries: [{ key: "6", value: "0" }, { key: "7", value: "0" }, { key: "4", value: "1" }, { key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "5 sees 2: curr 1 + left 0 + right 1",
          body:
            "Node 5 is `p`, so `curr = 1`; its left returned 0 and its right returned 1.\n\n`total = 1 + 0 + 1 = 2` - both targets are inside this subtree.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "active", 3: "visited", 4: "visited", 9: "visited", 10: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "left 0 · right 1 · curr 1", state: "active" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "1", result: "2", verdict: "match", verdictText: "both targets found" },
            { kind: "hash", label: "returned counts", entries: [{ key: "6", value: "0" }, { key: "7", value: "0" }, { key: "4", value: "1" }, { key: "2", value: "1" }, { key: "5", value: "2", state: "new" }] },
          ],
        },
        {
          title: "total == 2 → result = 5",
          body:
            "The first node whose count reaches 2 is recorded: `result = 5`.\n\nDeeper nodes could not have reached 2 - they are processed earlier and each saw at most one target - so this is the lowest common ancestor.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 1: "found", 10: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "5", state: "new" },
                { name: "count at 5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Right subtree returns 0",
          body:
            "`dfs(1)` explores 0 and 8; neither is a target and both are leaves, so 1 returns `0 + 0 + 0 = 0`.\n\nThe right half of the tree contributes nothing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 2: "active", 5: "visited", 6: "visited", 10: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "left 0 · right 0 · curr 0", state: "active" },
                { name: "dfs(3)", args: "waiting on right", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "hash", label: "returned counts", entries: [{ key: "6", value: "0" }, { key: "7", value: "0" }, { key: "4", value: "1" }, { key: "2", value: "1" }, { key: "5", value: "2" }, { key: "1", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Root also counts 2 - ignored",
          body:
            "Back at the root: `0 + 2 + 0 = 2`. The condition `total == 2` holds again, but `result is None` is False, so nothing is overwritten.\n\nThat guard keeps the first (deepest) answer.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "left 2 · right 0 · curr 0", state: "active" }],
            },
            { kind: "calc", left: "0 + 2", op: "+", right: "0", result: "2", verdict: "match", verdictText: "but result is already set" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "result", value: "5 (kept)" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "`dfs(root)` finished and `result` still holds 5. One post-order traversal, O(n) time and O(h) stack space.\n\nIf `q` had been missing, every total would have stayed ≤ 1 and `result` would still be `None`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "array", label: "tree (level order)", values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4], states: { 1: "found" } },
            { kind: "answer", label: "return", value: "5", sub: "first node whose subtree count reached 2" },
          ],
        },
      ],
    },
    {
      id: "iterative-count",
      name: "Iterative post-order",
      tagline: "Same count, but with an explicit stack so a deep tree cannot overflow the call stack.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result, count = None, {}",
        "stack = [(root, False)]     # False = enter, True = exit",
        "while stack:",
        "    node, done = stack.pop()",
        "    if node is None: continue",
        "    if not done:",
        "        push (node, True), (node.right, False), (node.left, False)",
        "    else:",
        "        total = 1 if node is p or node is q else 0",
        "        total += count[left] + count[right]",
        "        count[node] = total",
        "        if total == 2 and result is None:",
        "            result = node",
        "return result",
      ],
      code: `def lowest_common_ancestor(root, p, q):
    result, count = None, {}
    stack = [(root, False)]                 # (node, children_done)
    while stack:
        node, done = stack.pop()
        if node is None:
            continue
        if not done:
            stack += [(node, True), (node.right, False), (node.left, False)]
        else:
            total = int(node == p or node == q)
            total += count.get(node.left, 0) + count.get(node.right, 0)
            count[node] = total
            if total == 2 and result is None:
                result = node
    return result`,
      steps: [
        {
          title: "Stack holds (node, phase) pairs",
          body:
            "The recursion is replaced by an explicit stack. `done = False` means “enter this node and push its children”; `done = True` means “children are finished, combine them now”.\n\nBecause children are pushed after the exit marker, they pop before it - exactly post-order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i sit at 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(3, enter)", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "nothing combined yet" },
          ],
        },
        {
          title: "Expand 3, then 5",
          body:
            "Pop `(3, enter)` and push `(3, exit)`, then its right child, then its left child - so 5 pops first. Expanding 5 does the same and puts 6 on top.\n\nRead the stack bottom to top: the last entry is always the next to run.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, exit)" },
                { value: "(1, enter)" },
                { value: "(5, exit)" },
                { value: "(2, enter)" },
                { value: "(6, enter)", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "6 finishes → count[6] = 0",
          body:
            "Pop `(6, enter)`: it pushes `(6, exit)` and two `(None, enter)` entries. The `None` entries pop immediately (`continue`), then `(6, exit)` computes `0 + 0 + 0 = 0`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, exit)" },
                { value: "(1, enter)" },
                { value: "(5, exit)" },
                { value: "(2, enter)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "0", result: "0" },
            { kind: "hash", label: "count", entries: [{ key: "6", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Expand 2 → children 7 and 4",
          body:
            "Pop `(2, enter)` and push `(2, exit)`, `(4, enter)`, `(7, enter)`. 7 is on top.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, exit)" },
                { value: "(1, enter)" },
                { value: "(5, exit)" },
                { value: "(2, exit)" },
                { value: "(4, enter)" },
                { value: "(7, enter)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              states: { 4: "active", 9: "compare", 10: "compare" },
            },
          ],
        },
        {
          title: "7 finishes → count[7] = 0",
          body: "Leaf 7, not a target: `total = 0`. Its exit entry records `count[7] = 0` and pops.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, exit)" },
                { value: "(1, enter)" },
                { value: "(5, exit)" },
                { value: "(2, exit)" },
                { value: "(4, enter)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "hash", label: "count", entries: [{ key: "6", value: "0" }, { key: "7", value: "0", state: "new" }] },
          ],
        },
        {
          title: "4 finishes → count[4] = 1",
          body:
            "4 equals `q`, so `curr = 1`; both children are `None` and contribute 0.\n\n`total = 1 + 0 + 0 = 1` is stored under key 4.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              states: { 9: "visited", 10: "found" },
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "0", result: "1" },
            { kind: "hash", label: "count", entries: [{ key: "6", value: "0" }, { key: "7", value: "0" }, { key: "4", value: "1", state: "new" }] },
          ],
        },
        {
          title: "2 finishes → count[2] = 1",
          body:
            "Node 2 is not a target (`curr = 0`). It looks up both children - `count[7] = 0`, `count[4] = 1` - and stores `0 + 0 + 1 = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0 + 0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "0" },
                { key: "7", value: "0" },
                { key: "4", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, exit)" },
                { value: "(1, enter)" },
                { value: "(5, exit)", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "5 finishes → total = 2",
          body:
            "5 is `p` (`curr = 1`), its left child 6 counted 0 and its right child 2 counted 1.\n\n`total = 1 + 0 + 1 = 2`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              states: { 1: "active", 3: "visited", 4: "visited", 9: "visited", 10: "visited" },
            },
            { kind: "calc", left: "1 + 0", op: "+", right: "1", result: "2", verdict: "match", verdictText: "both targets found" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "0" },
                { key: "7", value: "0" },
                { key: "4", value: "1" },
                { key: "2", value: "1" },
                { key: "5", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "total == 2 → result = 5",
          body: "The exit check fires for the first time: `result = 5`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "result", value: "5", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, exit)" },
                { value: "(1, enter)", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Right subtree counts 0",
          body:
            "1 expands, 0 and 8 pop as leaves with count 0, then `(1, exit)` stores `0 + 0 + 0 = 0`.\n\nThe whole right side of the tree contributes nothing.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LRL", "LRR"],
              states: { 2: "active", 5: "visited", 6: "visited", 1: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "0" },
                { key: "7", value: "0" },
                { key: "4", value: "1" },
                { key: "2", value: "1" },
                { key: "5", value: "2" },
                { key: "1", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root total 2 again - kept 5",
          body:
            "Finally `(3, exit)`: `curr = 0`, `count[5] = 2`, `count[1] = 0`, so total is 2.\n\nThe guard `result is None` fails, so the deeper answer survives.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [],
              topLabel: "top",
            },
            { kind: "calc", left: "0 + 2", op: "+", right: "0", result: "2", verdict: "match", verdictText: "but result is already set" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "5 (kept)" },
                { name: "count[3]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The stack is empty and `result = 5` is returned. Same logic as the recursion, but the explicit stack makes the O(h) memory visible - and a very deep tree cannot overflow Python's recursion limit.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "array", label: "tree (level order)", values: [3, 5, 1, 6, 2, 0, 8, "∅", "∅", 7, 4], states: { 1: "found" } },
            { kind: "answer", label: "return", value: "5", sub: "first exit whose total reached 2" },
          ],
        },
      ],
    },
  ],
};
