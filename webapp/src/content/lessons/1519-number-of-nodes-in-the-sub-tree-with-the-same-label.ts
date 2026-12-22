import type { Lesson } from "../../lib/types";

export const numberOfNodesInTheSubTreeWithTheSameLabel: Lesson = {
  question: 1519,
  statement:
    "Given a tree of `n` nodes labelled 0 to `n - 1` and rooted at 0, described by `edges` and a string `labels`, return an array `ans` where `ans[i]` is the number of nodes in the subtree of `i` that carry the same label as node `i`.",
  example: {
    input: "n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], labels = \"abaedcd\"",
    output: "[2,1,1,1,1,1,1]",
    explanation:
      "Only node 0 has a same-label partner inside its subtree: node 2 is also 'a', so ans[0] = 2. Every other subtree contains its root's label exactly once.",
  },
  tags: ["Tree", "Depth-First Search", "Hash Table"],
  approaches: [
    {
      id: "walk-every-subtree",
      name: "Walk every subtree",
      tagline: "For each node, collect its whole subtree and count matching labels. Literal, but quadratic.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "build graph from edges",
        "root at 0 → parent array",
        "for node in 0..n-1:",
        "    group = node + all its descendants",
        "    ans[node] = count of x in group with labels[x] == labels[node]",
        "return ans",
      ],
      code: `def count_sub_trees(n, edges, labels):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    parent = [-1] * n
    stack = [0]
    while stack:
        node = stack.pop()
        for child in graph[node]:
            if child != parent[node]:
                parent[child] = node
                stack.append(child)

    ans = [0] * n
    for node in range(n):
        group, stack = [], [node]
        while stack:
            x = stack.pop()
            group.append(x)
            stack += [c for c in graph[x] if c != parent[x]]
        ans[node] = sum(labels[x] == labels[node] for x in group)
    return ans`,
      steps: [
        {
          title: "Build the tree",
          body:
            "`edges` are undirected pairs, so each one is written in both directions. The result is an adjacency list - a node's neighbours are exactly its parent and its children.\n\nThe tree is rooted at 0, but the graph itself does not know that yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "labels",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "node index → label",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "1, 2" },
                { key: "1", value: "0, 4, 5" },
                { key: "2", value: "0, 3, 6" },
                { key: "3", value: "2" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Root it at 0",
          body:
            "A DFS from 0 records each node's parent: a neighbour is a child only if it is not the node we came from.\n\nNow `parent` tells us which direction is “up”, so a subtree walk can refuse to climb out of its own subtree.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 2, 1, 1, 2],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
              caption: "parent[0] = -1: the root has no parent",
            },
          ],
        },
        {
          title: "Subtree of 0 is everything",
          body:
            "Collect the group for node 0: start with `[0]`, then repeatedly pop a node and push its children (neighbours that are not its parent).\n\nSince 0 has no parent, all 7 nodes land in the group: `[0, 2, 6, 3, 1, 5, 4]`.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "subtree of 0",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active" },
            },
            { kind: "vars", items: [{ name: "group", value: "7 nodes" }, { name: "size", value: "7" }] },
          ],
        },
        {
          title: "Count the a's: 2",
          body:
            "`labels[0] = 'a'`, so scan the group and count every node labelled 'a'. Nodes 0 and 2 match - `ans[0] = 2`.\n\nEverything else in the group is ignored for this node.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "subtree of 0",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
            },
            { kind: "vars", items: [{ name: "labels[0]", value: "'a'" }, { name: "matches", value: "2" }, { name: "ans[0]", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Node 1: one b in {1, 4, 5}",
          body:
            "Move to node 1. Its group is only `[1, 5, 4]` - the walk never crosses back to 0 because 0 is `parent[1]`. Labels b, c, d contain just one 'b', so `ans[1] = 1`.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "subtree of 1",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "muted" },
            },
            { kind: "vars", items: [{ name: "group", value: "[1, 5, 4]" }, { name: "labels", value: "b, c, d" }, { name: "ans[1]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Node 2: one a in {2, 3, 6}",
          body:
            "Node 2's group is `[2, 6, 3]` with labels a, d, e. Again only the root shares its own label: `ans[2] = 1`.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "subtree of 2",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "muted", 5: "muted", 6: "active" },
            },
            { kind: "vars", items: [{ name: "group", value: "[2, 6, 3]" }, { name: "labels", value: "a, d, e" }, { name: "ans[2]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Leaves count themselves",
          body:
            "Nodes 3, 4, 5 and 6 have no children, so each group is a single node and every answer is 1.\n\nThe full result is `[2, 1, 1, 1, 1, 1, 1]`. Correct, but node 0's subtree was walked again and again - on a chain of n nodes this is O(n²).",
          pseudoLine: 6,
          codeLine: 23,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "Each node re-collects and re-scans its whole subtree. Deep trees make that quadratic - the next approach shares the counting instead.",
          },
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [2, 1, 1, 1, 1, 1, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 3: "found", 4: "found", 5: "found", 6: "found" },
              caption: "leaves are their own subtree",
            },
            { kind: "answer", label: "return", value: "[2, 1, 1, 1, 1, 1, 1]", sub: "O(n²) time in the worst case" },
          ],
        },
      ],
    },
    {
      id: "post-order-merge",
      name: "Post-order count merge",
      tagline: "Each child returns a label histogram; the parent merges them and answers from its own slot.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "build graph from edges",
        "def dfs(node, parent):",
        "    count = [0] * 26",
        "    for child in graph[node]:",
        "        if child == parent: continue",
        "        merge dfs(child, node) into count",
        "    count[label[node]] += 1",
        "    ans[node] = count[label[node]]",
        "    return count",
        "dfs(0, -1)",
        "return ans",
      ],
      code: `def count_sub_trees(n, edges, labels):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    ans = [0] * n

    def dfs(node, parent):
        count = [0] * 26
        for child in graph[node]:
            if child != parent:
                for k, c in enumerate(dfs(child, node)):
                    count[k] += c
        i = ord(labels[node]) - 97
        count[i] += 1
        ans[node] = count[i]
        return count

    dfs(0, -1)
    return ans`,
      steps: [
        {
          title: "One DFS, rooted at 0",
          body:
            "Same adjacency list, but now we call `dfs(0, -1)` once and let the tree structure do the work.\n\nEvery call returns a **label histogram** of its subtree. A parent merges its children's histograms instead of re-walking them.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "children of each node",
              entries: [
                { key: "0", value: "1, 2" },
                { key: "1", value: "4, 5" },
                { key: "2", value: "3, 6" },
                { key: "3", value: "none", state: "muted" },
                { key: "4", value: "none", state: "muted" },
                { key: "5", value: "none", state: "muted" },
                { key: "6", value: "none", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "labels",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
          ],
        },
        {
          title: "Dive to leaf 4",
          body:
            "`dfs(0)` loops over children 1 and 2. It descends into 1 first, which descends into its own first child 4.\n\nNode 4 has no children, so the recursion bottoms out there. The stack shows who is waiting for whom.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 1)", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
                { name: "dfs(0, -1)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "labels",
              values: ["a", "b", "a", "e", "d", "c", "d"],
              chars: true,
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "active" },
            },
          ],
        },
        {
          title: "Leaf 4: count d → ans[4] = 1",
          body:
            "The histogram starts all zeros. Line 15 bumps the slot for 'd', line 16 reads it back into `ans[4]`.\n\nThen node 4 returns `{d: 1}` to its parent.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "count from dfs(4)", entries: [{ key: "d", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "label[4]", value: "'d'" }, { name: "ans[4]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Leaf 5: count c → ans[5] = 1",
          body:
            "Back at node 1, the next child is 5. It is also a leaf, so its histogram is `{c: 1}` and `ans[5] = 1`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "count from dfs(5)", entries: [{ key: "c", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "label[5]", value: "'c'" }, { name: "ans[5]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Node 1 merges its children",
          body:
            "Now node 1's own `count` receives both returned histograms: `{d: 1}` plus `{c: 1}` → `{c: 1, d: 1}`.\n\nThis merge is the whole improvement: child work is combined, never repeated.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "count at node 1",
              entries: [
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "calc", label: "merge", left: "d: 1", op: "+", right: "c: 1", result: "2 kinds" },
          ],
        },
        {
          title: "Node 1 adds b → ans[1] = 1",
          body:
            "Node 1 itself is labelled 'b', so its slot becomes 1. `ans[1]` reads that slot: exactly **1** node labelled 'b' in this subtree.\n\nReturn `{b: 1, c: 1, d: 1}` upward.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count from dfs(1)",
              entries: [
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ans[1]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right subtree: leaves 3 and 6",
          body:
            "The same story on the other side. Leaf 3 is 'e' → `ans[3] = 1`; leaf 6 is 'd' → `ans[6] = 1`.\n\nTheir histograms `{e: 1}` and `{d: 1}` travel up to node 2.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "returned to node 2", entries: [{ key: "e", value: "1" }, { key: "d", value: "1" }] },
            { kind: "vars", items: [{ name: "ans[3]", value: "1", state: "found" }, { name: "ans[6]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Node 2 adds a → ans[2] = 1",
          body:
            "Node 2 merges `{e: 1, d: 1}`, adds its own 'a', and answers from the 'a' slot: `ans[2] = 1`. It returns `{a: 1, d: 1, e: 1}`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count from dfs(2)",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "d", value: "1" },
                { key: "e", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "ans[2]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Root merges both sides: d appears twice",
          body:
            "At the root the histograms meet: left `{b: 1, c: 1, d: 1}` and right `{a: 1, d: 1, e: 1}`.\n\nLabel 'd' is the only one present on both sides, so its slot becomes `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "count at node 0",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "2", state: "new" },
                { key: "e", value: "1" },
              ],
            },
            { kind: "calc", label: "d merge", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Root adds a: 1 + 1 = 2",
          body:
            "The root is 'a' as well, so the 'a' slot goes from 1 (node 2) to 2 (nodes 0 and 2). `ans[0] = 2`.\n\nEvery node was visited once and each 26-slot merge is constant work, so the total is O(n) time.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "nodes 0 and 2 are both 'a'" },
            { kind: "answer", label: "return", value: "[2, 1, 1, 1, 1, 1, 1]", sub: "one post-order pass over the tree" },
          ],
        },
      ],
    },
    {
      id: "running-count-snapshot",
      name: "Running count with entry snapshot",
      tagline: "Keep one global counter per label; snapshot it on entry, subtract on exit.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "build graph from edges",
        "count = [0] * 26",
        "def dfs(node, parent):",
        "    i = label index of labels[node]",
        "    before = count[i]",
        "    for child in graph[node]:",
        "        if child != parent: dfs(child, node)",
        "    count[i] += 1",
        "    ans[node] = count[i] - before",
        "dfs(0, -1)",
        "return ans",
      ],
      code: `def count_sub_trees(n, edges, labels):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    ans = [0] * n
    count = [0] * 26

    def dfs(node, parent):
        i = ord(labels[node]) - 97
        before = count[i]
        for child in graph[node]:
            if child != parent:
                dfs(child, node)
        count[i] += 1
        ans[node] = count[i] - before

    dfs(0, -1)
    return ans`,
      steps: [
        {
          title: "Snapshot on entry, measure on exit",
          body:
            "Instead of returning histograms, keep **one** shared counter array for the whole walk.\n\nOn entry to a node, remember `before = count[label]`. Everything counted while inside the subtree increases that slot - so on exit, `count[label] - before` is exactly the number of same-label nodes in the subtree, including the node itself.",
          pseudoLine: 5,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why subtraction works",
            text: "Nodes outside the subtree are counted either before entry or after exit, never in between. The difference isolates the subtree.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "on entry", value: "before = count[i]", state: "active" },
                { name: "on exit", value: "ans = count[i] − before", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enter 0: before[a] = 0",
          body:
            "The counter is all zeros. Entering the root, its label is 'a', so `before = count[a] = 0`.\n\nThat snapshot is saved on the call stack while the children run.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "count", entries: [], emptyHint: "all labels at 0" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, -1)", args: "before[a] = 0", state: "active" }] },
          ],
        },
        {
          title: "Enter 4 (via 1): before[d] = 0",
          body:
            "The walk drills down 0 → 1 → 4. Node 4 is a leaf labelled 'd', and no 'd' has been counted yet, so its snapshot is 0 as well.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 1)", args: "before[d] = 0", state: "active" },
                { name: "dfs(1, 0)", args: "before[b] = 0", state: "waiting" },
                { name: "dfs(0, -1)", args: "before[a] = 0", state: "waiting" },
              ],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "all labels at 0" },
          ],
        },
        {
          title: "Leaf 4 exits: 1 − 0 = 1",
          body:
            "No children, so the walk immediately increments the 'd' slot: `count[d] = 1`. Then `ans[4] = 1 − 0 = 1`.\n\nThe counter keeps the 1 - it is global and never resets between nodes.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "d", value: "1", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdict: "match", verdictText: "ans[4] = 1" },
          ],
        },
        {
          title: "Leaf 5 exits: count[c] = 1 → ans[5] = 1",
          body:
            "Node 5 is 'c' with snapshot 0, so it stores `count[c] = 1` and `ans[5] = 1 − 0 = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "c", value: "1", state: "new" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "before[c]", value: "0" }, { name: "ans[5]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Node 1 exits: count[b] = 1 → ans[1] = 1",
          body:
            "Children are done, so node 1 increments 'b' and answers `1 − 0 = 1`. Its snapshot was taken before both children, yet it still only measures its own subtree - because the children's contributions were added after the snapshot.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdictText: "ans[1] = 1" },
          ],
        },
        {
          title: "Enter 2: before[a] is still 0",
          body:
            "We move to the root's second child. No 'a' has been counted yet, so node 2 snapshots `before = 0`.\n\nIts children 3 and 6 will run next.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "before[a] = 0", state: "active" },
                { name: "dfs(0, -1)", args: "before[a] = 0", state: "waiting" },
              ],
            },
            { kind: "hash", label: "count", entries: [{ key: "b", value: "1" }, { key: "c", value: "1" }, { key: "d", value: "1" }] },
          ],
        },
        {
          title: "Leaf 3 exits: count[e] = 1 → ans[3] = 1",
          body:
            "Node 3 is 'e', seen for the first time: snapshot 0, then `count[e] = 1`, so `ans[3] = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "b", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
                { key: "e", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "ans[3]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Leaf 6 exits: before[d] = 1 already!",
          body:
            "Here is the interesting case. Node 6 is also 'd', but `count[d]` is **already 1** - node 4 was counted earlier, outside this subtree.\n\nSnapshot `before = 1`, increment to 2, answer `2 − 1 = 1`. The subtraction correctly ignores node 4.",
          pseudoLine: 9,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "The snapshot protects us",
            text: "Without subtracting `before`, node 6 would wrongly claim 2 matching nodes.",
          },
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "d", value: "2", state: "new" }] },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "ans[6] = 1" },
          ],
        },
        {
          title: "Node 2 exits: count[a] = 1 → ans[2] = 1",
          body:
            "Node 2 increments 'a' and answers `1 − 0 = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "a", value: "1", state: "new" }, { key: "d", value: "2" }, { key: "e", value: "1" }] },
            { kind: "vars", items: [{ name: "ans[2]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Root exits: 2 − 0 = 2",
          body:
            "Finally the root increments 'a' to 2 and answers `2 − 0 = 2` - nodes 0 and 2.\n\nOne pass, one 26-slot counter, O(h) stack space: `[2, 1, 1, 1, 1, 1, 1]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "a", value: "2", state: "new" }, { key: "b", value: "1" }, { key: "c", value: "1" }, { key: "d", value: "2" }, { key: "e", value: "1" }] },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdict: "match", verdictText: "ans[0] = 2" },
            { kind: "answer", label: "return", value: "[2, 1, 1, 1, 1, 1, 1]", sub: "single global counter, O(h) space" },
          ],
        },
      ],
    },
  ],
};
