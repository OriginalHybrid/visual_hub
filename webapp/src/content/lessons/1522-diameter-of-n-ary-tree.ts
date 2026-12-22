import type { Lesson } from "../../lib/types";

export const diameterOfNAryTree: Lesson = {
  question: 1522,
  statement:
    "Given the `root` of an n-ary tree, return its diameter - the number of edges on the longest path between any two nodes. The path does not have to pass through the root. Each node stores its children in `node.children`.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "3",
    explanation:
      "A null ends one node's children list: 1's children are 3, 2, 4 and 3's children are 5, 6. The longest path is 5 → 3 → 1 → 2 (or 6 → 3 → 1 → 2) - 3 edges.",
  },
  tags: ["Tree", "Depth-First Search", "Recursion"],
  approaches: [
    {
      id: "height-from-scratch",
      name: "Height from scratch",
      tagline: "For every node, measure each child's height with a fresh walk - then keep the widest bend.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def height(node):                     # edges down to the deepest leaf",
        "    h = 0",
        "    for child in node.children:",
        "        h = max(h, height(child) + 1)",
        "    return h",
        "def visit(node):",
        "    arms = sorted(height(child) + 1 for each child, longest first)",
        "    best = max(best, sum(arms[:2]))       # path bending at node",
        "    for child in node.children:",
        "        visit(child)",
        "visit(root)",
        "return best",
      ],
      code: `def diameter(root):
    best = 0
    def height(node):
        return max([height(c) + 1 for c in node.children], default=0)
    def visit(node):
        nonlocal best
        arms = sorted((height(c) + 1 for c in node.children), reverse=True)
        best = max(best, sum(arms[:2]))
        for child in node.children:
            visit(child)
    visit(root)
    return best`,
      steps: [
        {
          title: "Diameter is the widest bend",
          body:
            "Every path between two nodes has one highest node - at that node it comes down through two arms (or one, if an endpoint is the node itself). So the diameter is the largest `arm1 + arm2` over all nodes.\n\nAn arm is `height(child) + 1`: the deepest leaf below that child, plus the edge to reach it. Start at the root with `best = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
              caption: "∅ ends each children list",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "At root 1: height(3) from scratch",
          body:
            "`visit(1)` measures its first child by walking 3's whole subtree. Both children of 3 are leaves returning 0, so `height(3) = max(0 + 1, 0 + 1) = 1`.\n\nThat walk will be repeated for every node - that is where the quadratic cost comes from.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "active", 6: "compare", 7: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(3)", args: "children 5, 6", state: "active" },
                { name: "visit(1)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "height(3)", left: "max(0 + 1, 0 + 1)", op: "=", right: "h", result: "1" },
          ],
        },
        {
          title: "height(2) and height(4) = 0",
          body:
            "The other two children of the root are leaves, so their height is 0. The three arms at the root are therefore `height + 1` = 2, 1, 1.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 3: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "height(2)", value: "0" },
                { name: "height(4)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Arms 2, 1, 1 → best = 3",
          body:
            "Sort the arms longest first: `[2, 1, 1]`. The two longest are `2` and `1`, and `2 + 1 = 3` - the path 5 → 3 → 1 → 2.\n\n`best = max(0, 3) = 3`.",
          pseudoLine: 9,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "calc", label: "two longest arms", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "visit(3): recompute 5 and 6",
          body:
            "Now `visit` recurses into 3. Its arms are `1` and `1`, so the candidate is `1 + 1 = 2`.\n\n`2 < best 3`, so nothing changes - but the heights were walked again.",
          pseudoLine: 9,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "active", 6: "visited", 7: "visited" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 3 → keep 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "visit(2) and visit(4): no children",
          body:
            "The last two nodes are leaves: no arms, so the candidate is `0 + 0 = 0`. Every node has now been tried as the bend of a path.",
          pseudoLine: 9,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 3: "active", 4: "active" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < best 3 → keep 3",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The answer is 3 edges.\n\nThe cost: every node re-walks its children's subtrees from scratch. On a chain of n nodes that is 1 + 2 + ... + n steps - O(n²).",
          pseudoLine: 13,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Why this is only the easy approach",
            text: "height(5) is computed once for 3 and again inside any other walk that passes through 5. The same subtree is measured many times.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 3: "visited", 4: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "answer", label: "return", value: "3", sub: "5 → 3 → 1 → 2" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes",
      tagline: "In a tree, the farthest node from anywhere is an endpoint - walk once to find it, then walk again.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def farthest(start):              # (deepest node, its distance)",
        "    best, best_dist = start, 0",
        "    stack = [(start, 0)]",
        "    while stack:",
        "        node, d = stack.pop()",
        "        if d > best_dist: best, best_dist = node, d",
        "        push every child with d + 1",
        "    return best, best_dist",
        "u, _ = farthest(root)              # one end of a longest path",
        "v, d = farthest(u)                # the opposite end: d is the diameter",
        "return d",
      ],
      code: `def diameter(root):
    def farthest(start):
        node, dist = start, 0
        stack = [(start, 0)]
        while stack:
            cur, d = stack.pop()
            if d > dist:
                node, dist = cur, d
            for child in cur.children:
                stack.append((child, d + 1))
        return node, dist
    u, _ = farthest(root)
    v, d = farthest(u)
    return d`,
      steps: [
        {
          title: "Farthest from any node is an endpoint",
          body:
            "Fact: in a tree, if you walk away from any node until you cannot go farther, you land on an endpoint of some longest path. Then the farthest node from that endpoint is the other end - and the distance is the diameter.\n\nSo no node needs to compare all pairs: two walks are enough. Start the first walk at the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(1, 0)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "(1, 0)" }, { name: "pass", value: "1" }] },
          ],
        },
        {
          title: "Expand 1: children at 0 + 1",
          body:
            "Pop `(1, 0)` - distance 0 is not greater than the current best 0. Its children are one edge away: `0 + 1 = 1` each.\n\nThey are pushed in order 3, 2, 4, so 4 is on top and pops first.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "child distance", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(3, 1)" }, { value: "(2, 1)" }, { value: "(4, 1)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (4, 1): 1 > 0 → best = (4, 1)",
          body:
            "Node 4 sits at distance 1, farther than the best-so-far 0: `1 > 0` is True, so the best pair becomes `(4, 1)`.\n\n4 is a leaf, so nothing is pushed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "compare",
              left: "1",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(3, 1)" }, { value: "(2, 1)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "(4, 1)", state: "found" }] },
          ],
        },
        {
          title: "Pop 2 and 3: no update, push 5 and 6",
          body:
            "`(2, 1)`: `1 > 1` is False. `(3, 1)`: also False - but 3 has children, pushed at `1 + 1 = 2`.\n\nStack again, with 6 on top.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "child distance", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(5, 2)" }, { value: "(6, 2)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "(4, 1)" }] },
          ],
        },
        {
          title: "Pop (6, 2): 2 > 1 → best = (6, 2)",
          body:
            "`2 > 1` is True, so 6 becomes the farthest node seen: `best = (6, 2)`.\n\n`(5, 2)` comes next with `2 > 2` = False - a tie does not move the best.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "compare",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "stack", label: "stack", items: [{ value: "(5, 2)", state: "muted" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "(6, 2)", state: "found" }] },
          ],
        },
        {
          title: "Pass 1 done: u = 6",
          body:
            "The stack is empty, so the first walk is over: from the root, node 6 is farthest, 2 edges away (5 ties).\n\nKeep only the node - it is one end of a longest path.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 7: "found" },
            },
            { kind: "vars", items: [{ name: "u", value: "6", state: "new" }, { name: "dist", value: "2" }] },
          ],
        },
        {
          title: "Pass 2 from 6: distances 1, 2, 3",
          body:
            "Walk again from 6. Each edge adds one: 3 is at `0 + 1 = 1`, 1 at `1 + 1 = 2`, and 2 (or 4) at `2 + 1 = 3`.\n\nThis time the farthest distance is the answer itself.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 7: "visited", 2: "visited", 0: "visited", 3: "active" },
            },
            { kind: "calc", label: "6 → 3", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "3 → 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "1 → 2", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Return d = 3",
          body:
            "The second walk's farthest distance is 3: the path 2 → 1 → 3 → 6 (or 4 → 1 → 3 → 6).\n\nEach node is visited once per pass, so the total is O(n) time with an O(n) stack.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 3: "visited", 4: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-postorder",
      name: "One pass: diameter + height",
      tagline: "Each call returns both numbers every parent needs - the diameter so far and the height - in a single walk.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node):                    # returns (diameter, height) of the subtree",
        "    max_dia, max_depth = 0, 0",
        "    for child in node.children:",
        "        child_dia, child_depth = dfs(child)",
        "        max_dia = max(max_dia, child_dia, max_depth + child_depth + 1)",
        "        max_depth = max(max_depth, child_depth + 1)",
        "    return max_dia, max_depth",
        "return dfs(root)[0]",
      ],
      code: `def diameter(root):
    def dfs(node):
        max_dia, max_depth = 0, 0
        for child in node.children:
            child_dia, child_depth = dfs(child)
            max_dia = max(max_dia, child_dia, max_depth + child_depth + 1)
            max_depth = max(max_depth, child_depth + 1)
        return max_dia, max_depth
    return dfs(root)[0]`,
      steps: [
        {
          title: "One call, two answers",
          body:
            "`dfs(node)` returns a pair: the **diameter** inside this subtree, and its **height** (edges from the node down to its deepest leaf). The height is the only thing a parent can extend; the diameter may already be finished deeper.\n\nAt each node, a candidate path either bends inside a child (that child's diameter) or passes through the node joining two arms.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "(max_dia, max_depth) = ?", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "max_dia", value: "0" },
                { name: "max_depth", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Root descends into child 3",
          body:
            "The loop processes children one at a time, and `dfs(3)` must finish before the root can combine anything. The root's frame waits with its numbers untouched.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "(max_dia, max_depth) = ?", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(5): a leaf returns (0, 0)",
          body:
            "Node 5 has no children, so the loop is empty and the pair stays `(0, 0)`: no path inside a leaf, and its height is 0.\n\nThat pair is handed back to 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 6: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "returns (0, 0)", state: "returning" },
                { name: "dfs(3)", args: "waiting", state: "waiting" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 3: first arm 0 + 0 + 1",
          body:
            "Child 5 returned `child_dia = 0`, `child_depth = 0`, and no earlier child has been seen (`max_depth = 0`). The candidate through 3 is `0 + 0 + 1 = 1` edge.\n\nSo `max_dia = max(0, 0, 1) = 1`, and `max_depth = max(0, 0 + 1) = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "active", 6: "visited" },
            },
            {
              kind: "calc",
              label: "candidate at 3",
              left: "0 + 0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "max_dia", value: "1", state: "new" },
                { name: "max_depth", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second child 6: 1 + 0 + 1",
          body:
            "Child 6 also returns depth 0, but now `max_depth = 1` from child 5. The candidate is `1 + 0 + 1 = 2` - the path 5 → 3 → 6.\n\n`max_dia = max(1, 0, 2) = 2`, while `max_depth = max(1, 0 + 1) = 1` stays.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "active", 7: "visited", 6: "visited" },
            },
            {
              kind: "calc",
              label: "candidate at 3",
              left: "1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "new diameter 2",
            },
            {
              kind: "vars",
              items: [
                { name: "max_dia", value: "2", state: "found" },
                { name: "max_depth", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(3) returns (2, 1)",
          body:
            "Subtree 3 is done: diameter 2 (5 → 3 → 6), height 1. The root receives both numbers in one value - no re-walking.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns (2, 1)", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "child of 1", value: "(2, 1)", state: "found" }] },
          ],
        },
        {
          title: "Root joins child 3: 0 + 1 + 1",
          body:
            "At the root, `max_depth` is 0 (no earlier child) and child 3 reports depth 1. Candidate: `0 + 1 + 1 = 2`.\n\n`max_dia = max(0, 2, 2) = 2` and `max_depth = max(0, 1 + 1) = 2` - the root now remembers the arm to 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active", 2: "visited" },
            },
            { kind: "calc", label: "candidate at 1", left: "0 + 1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "max_dia", value: "2" },
                { name: "max_depth", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Child 2: 2 + 0 + 1 = 3",
          body:
            "Node 2 is a leaf, returning depth 0. With `max_depth = 2` the candidate is `2 + 0 + 1 = 3` - the path 5 → 3 → 1 → 2.\n\n`max_dia = max(2, 0, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active", 3: "visited" },
            },
            {
              kind: "calc",
              label: "candidate at 1",
              left: "2 + 0",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "new diameter 3",
            },
            { kind: "vars", items: [{ name: "max_dia", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Child 4: 2 + 0 + 1 = 3 → tie",
          body:
            "The last child repeats the same arithmetic: `2 + 0 + 1 = 3`. `max(3, 0, 3) = 3`, so the best does not move.\n\nFinally `max_depth = max(2, 0 + 1) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active", 4: "visited" },
            },
            {
              kind: "calc",
              label: "candidate at 1",
              left: "2 + 0",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "3 ties best 3 → keep",
            },
          ],
        },
        {
          title: "Return dfs(1)[0] = 3",
          body:
            "The root returns `(3, 2)`, and the diameter is the first element: 3.\n\nEvery node is entered exactly once and each child's pair is used twice - once for the candidate, once for the height - so it is O(n) time and O(h) stack space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 3: "visited", 4: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "answer", label: "return", value: "3", sub: "dfs(1) = (3, 2) · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
