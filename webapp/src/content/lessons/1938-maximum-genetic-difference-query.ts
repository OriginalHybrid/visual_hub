import type { Lesson } from "../../lib/types";

export const maximumGeneticDifferenceQuery: Lesson = {
  question: 1938,
  statement:
    "There is a rooted tree of `n` nodes labelled `0..n-1`, where `parents[i]` is the parent of node `i` and the root has `parents[root] = -1`. For a query `[node, val]`, the genetic difference with an ancestor `u` is `val XOR u`. For every query return the maximum genetic difference over all ancestors of `node` (including `node` itself).",
  example: {
    input: "parents = [-1,0,1,1], queries = [[0,2],[3,2],[2,5]]",
    output: "[2,3,7]",
    explanation:
      "Ancestors of 3 are {3,1,0}: 2^3 = 1, 2^1 = 3, 2^0 = 2 → 3. Ancestors of 2 are {2,1,0}: 5^2 = 7, 5^1 = 4, 5^0 = 5 → 7.",
  },
  tags: ["Array", "Bit Manipulation", "Tree", "Depth-First Search", "Trie"],
  approaches: [
    {
      id: "climb",
      name: "Climb to the root",
      tagline: "For each query walk parent pointers to the root and keep the best XOR.",
      time: "O(q · n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for node, val in queries:",
        "    best = 0",
        "    u = node",
        "    while u != -1:",
        "        best = max(best, val ^ u)",
        "        u = parents[u]",
        "    result.append(best)",
        "return result",
      ],
      code: `def max_genetic_difference(parents, queries):
    result = []
    for node, val in queries:
        best = 0
        u = node
        while u != -1:
            best = max(best, val ^ u)
            u = parents[u]
        result.append(best)
    return result`,
      steps: [
        {
          title: "The tree behind the queries",
          body:
            "`parents[0] = -1`, so 0 is the root; 1's parent is 0; 2 and 3 hang off 1. A query `[node, val]` may use `node` and every node on the path up to the root.\n\nThe first query is `[0, 2]`: start at `u = node = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 0 }],
              states: { 0: "active" },
              caption: "parents[u] = the node above u, -1 at the root",
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "[0, 2]" },
                { name: "val", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 XOR 0 = 2, then stop",
          body:
            "`2 ^ 0 = 2`, so `best = 2`. Then `u = parents[0] = -1` ends the while loop, and 2 is stored as the answer for query 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "^", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
            {
              kind: "array",
              label: "result",
              values: [2, "·", "·"],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Query [3, 2] starts at 3",
          body: "The second query is `[3, 2]`: `val = 2`, and the walk starts at node 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 3 }],
              states: { 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "[3, 2]" },
                { name: "val", value: "2" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: [2, "·", "·"],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "u = 3: 2 XOR 3 = 1",
          body: "First candidate: `2 ^ 3 = 1` → `best = 1`.\n\nThen climb: `u = parents[3] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 3 }],
              states: { 3: "active" },
            },
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "u = 1: 2 XOR 1 = 3",
          body: "At the parent 1: `2 ^ 1 = 3`, which beats 1 → `best = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 1 }],
              states: { 3: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "^", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "u = 0: 2 XOR 0 = 2 → still 3",
          body:
            "`2 ^ 0 = 2` does not beat 3. `parents[0] = -1` stops the walk, so query 1 answers 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 0 }],
              states: { 3: "visited", 1: "visited", 0: "active" },
            },
            { kind: "calc", left: "2", op: "^", right: "0", result: "2", verdict: "too-small", verdictText: "best stays 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
            {
              kind: "array",
              label: "result",
              values: [2, 3, "·"],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Query [2, 5]: u = 2, 5 XOR 2 = 7",
          body: "The third query `[2, 5]` starts at node 2: `5 ^ 2 = 7` → `best = 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 2 }],
              states: { 2: "active" },
            },
            { kind: "calc", left: "5", op: "^", right: "2", result: "7" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Climb to 1: 5 XOR 1 = 4",
          body: "`u = parents[2] = 1`; `5 ^ 1 = 4` does not beat 7.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 1 }],
              states: { 2: "visited", 1: "active" },
            },
            { kind: "calc", left: "5", op: "^", right: "1", result: "4", verdict: "too-small", verdictText: "best stays 7" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Climb to 0: 5 XOR 0 = 5 → answer 7",
          body: "`5 ^ 0 = 5`, still below 7. The root's parent is -1, so the walk ends and 7 is stored.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "u", index: 0 }],
              states: { 2: "visited", 1: "visited", 0: "active" },
            },
            { kind: "calc", left: "5", op: "^", right: "0", result: "5", verdict: "too-small", verdictText: "best stays 7" },
            {
              kind: "array",
              label: "result",
              values: [2, 3, 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return [2, 3, 7]",
          body:
            "Every query walked its ancestor chain and kept the best XOR. A chain-shaped tree of n nodes and q queries costs `O(q · n)` - the next approaches share one walk instead.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 3, 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3, 7]", sub: "O(q·n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "dfs-path",
      name: "DFS with the ancestor path",
      tagline: "Walk the tree once, keep the current root path, and scan it for each query.",
      time: "O(n + q · depth)",
      space: "O(n + q)",
      pseudocode: [
        "children = adjacency lists from parents",
        "root = the node with parent -1",
        "by_node[node] = queries attached to node",
        "path = []                # ancestors of the current node",
        "def dfs(u):",
        "    path.append(u)",
        "    for (i, val) in by_node[u]:",
        "        answer[i] = max(val ^ a for a in path)",
        "    for child in children[u]:",
        "        dfs(child)",
        "    path.pop()",
        "dfs(root)",
        "return answer",
      ],
      code: `def max_genetic_difference(parents, queries):
    children = [[] for _ in parents]
    for node, parent in enumerate(parents):
        if parent != -1:
            children[parent].append(node)
    root = parents.index(-1)
    by_node = [[] for _ in parents]
    for i, (node, val) in enumerate(queries):
        by_node[node].append((i, val))
    answer, path = [0] * len(queries), []

    def dfs(u):
        path.append(u)
        for i, val in by_node[u]:
            answer[i] = max(val ^ a for a in path)
        for child in children[u]:
            dfs(child)
        path.pop()

    dfs(root)
    return answer`,
      steps: [
        {
          title: "Group queries by node",
          body:
            "One DFS can answer every query: keep the current root path in `path`, and scan it only when a query is attached to the current node.\n\n`by_node[0] = [(0, 2)]`, `by_node[2] = [(2, 5)]`, `by_node[3] = [(1, 2)]` - node 1 has none.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "root 0 → 1 → {2, 3}",
            },
            {
              kind: "hash",
              label: "by_node",
              entries: [
                { key: "0", value: "(0, 2)" },
                { key: "2", value: "(2, 5)" },
                { key: "3", value: "(1, 2)" },
              ],
            },
          ],
        },
        {
          title: "Enter 0: path = [0]",
          body:
            "The DFS from the root pushes each node on `path` before looking at its queries. At node 0 the path is just `[0]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "path", items: [{ value: "0", state: "active" }], topLabel: "current" },
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Query [0, 2]: scan [0] → 2",
          body:
            "The only ancestor is 0: `2 ^ 0 = 2` → `answer[0] = 2`. Then the DFS descends to child 1, and `path` becomes `[0, 1]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "path", items: [{ value: "0", state: "active" }], topLabel: "current" },
            { kind: "calc", left: "2", op: "^", right: "0", result: "2" },
            {
              kind: "array",
              label: "answer",
              values: [2, "·", "·"],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Enter 1: no queries",
          body:
            "Node 1 has no queries, but it stays on the path - children 2 and 3 need it as an ancestor. `path = [0, 1]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "hash",
              label: "by_node",
              entries: [
                { key: "0", value: "(0, 2)", state: "muted" },
                { key: "2", value: "(2, 5)" },
                { key: "3", value: "(1, 2)" },
              ],
            },
          ],
        },
        {
          title: "Enter 2: scan [0, 1, 2] for 5",
          body:
            "The query at node 2 is `[2, 5]`: `5 ^ 2 = 7`, `5 ^ 1 = 4`, `5 ^ 0 = 5` → max 7, so `answer[2] = 7`.\n\nLeaving node 2 pops it again.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1" }, { value: "2", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "vars",
              items: [
                { name: "5 ^ 2", value: "7", state: "found" },
                { name: "5 ^ 1", value: "4" },
                { name: "5 ^ 0", value: "5" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [2, "·", 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Enter 3: scan [0, 1, 3] for 2",
          body:
            "After popping 2, the DFS enters 3: `path = [0, 1, 3]`. For `val = 2`: `2 ^ 3 = 1`, `2 ^ 1 = 3`, `2 ^ 0 = 2` → max 3.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1" }, { value: "3", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "vars",
              items: [
                { name: "2 ^ 3", value: "1" },
                { name: "2 ^ 1", value: "3", state: "found" },
                { name: "2 ^ 0", value: "2" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [2, 3, 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Pop on the way out",
          body:
            "When a subtree is done, `path.pop()` removes the node so its siblings see the right ancestors. After the whole DFS `path` is empty and the answer is `[2, 3, 7]`.\n\nScanning the path costs `O(depth)` per query - a chain of n nodes would still be quadratic.",
          pseudoLine: 11,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "Still quadratic on a chain",
            text: "If the tree is one long chain, every query scans almost n ancestors. The trie in the next approach fixes exactly that.",
          },
          visual: [
            { kind: "stack", label: "path", items: [], topLabel: "current" },
            {
              kind: "array",
              label: "answer",
              values: [2, 3, 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3, 7]", sub: "O(n + q·depth) time · O(n + q) space" },
          ],
        },
      ],
    },
    {
      id: "trie",
      name: "Binary trie with counts",
      tagline: "Keep the ancestor path in a bit trie and greedily walk opposite bits.",
      time: "O((n + q) · log K)",
      space: "O(n · log K)",
      pseudocode: [
        "build children, root and by_node from parents and queries",
        "bits = bit length of the largest value",
        "trie = {}                      # each node: {\"n\": active count}",
        "def add(num, delta):            # +1 on enter, -1 on exit",
        "    node = trie",
        "    for b from bits-1 down to 0:",
        "        node = node.setdefault(bit of num at b, {\"n\": 0})",
        "        node[\"n\"] += delta",
        "def best(num):",
        "    node, res = trie, 0",
        "    for b from bits-1 down to 0:",
        "        if the opposite bit has count > 0:",
        "            res |= 1 << b",
        "            node = opposite child",
        "        else:",
        "            node = same-bit child",
        "    return res",
        "def dfs(u):",
        "    add(u, +1)",
        "    for (i, val) in by_node[u]:",
        "        answer[i] = best(val)",
        "    for child in children[u]:",
        "        dfs(child)",
        "    add(u, -1)",
        "dfs(root)",
        "return answer",
      ],
      code: `def max_genetic_difference(parents, queries):
    children = [[] for _ in parents]
    for node, parent in enumerate(parents):
        if parent != -1:
            children[parent].append(node)
    root = parents.index(-1)
    by_node = [[] for _ in parents]
    for i, (node, val) in enumerate(queries):
        by_node[node].append((i, val))
    bits = max(len(parents) - 1, max(v for _, v in queries)).bit_length()
    trie, answer = {}, [0] * len(queries)

    def add(num, delta):
        node = trie
        for b in reversed(range(bits)):
            node = node.setdefault((num >> b) & 1, {"n": 0})
            node["n"] += delta

    def best(num):
        node, res = trie, 0
        for b in reversed(range(bits)):
            bit = (num >> b) & 1
            if node.get(bit ^ 1, {}).get("n", 0) > 0:
                res |= 1 << b
                node = node[bit ^ 1]
            else:
                node = node[bit]
        return res

    def dfs(u):
        add(u, 1)
        for i, val in by_node[u]:
            answer[i] = best(val)
        for child in children[u]:
            dfs(child)
        add(u, -1)

    dfs(root)
    return answer`,
      steps: [
        {
          title: "A trie of the current path",
          body:
            "Every active ancestor is stored bit by bit, highest bit first. Each trie node keeps a count `n` of active numbers passing through it - that count is what lets the DFS remove a value again.\n\nValues here go up to 5, which needs 3 bits (4, 2, 1).",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "trie (active values)", entries: [], emptyHint: "nothing inserted yet" },
            { kind: "stack", label: "path", items: [], topLabel: "current" },
            { kind: "vars", items: [{ name: "bits", value: "3" }] },
          ],
        },
        {
          title: "Enter 0: insert 000",
          body:
            "The DFS pushes node 0 on the path and calls `add(0, +1)`: `0 = 000`, so the count on each of its three trie nodes becomes 1.\n\nQuery `[0, 2]` is attached to node 0 - it may only use 0 itself.",
          pseudoLine: 19,
          codeLine: 31,
          visual: [
            { kind: "stack", label: "path", items: [{ value: "0", state: "active" }], topLabel: "current" },
            { kind: "hash", label: "trie (active values)", entries: [{ key: "000", value: "value 0 · count 1", state: "new" }] },
          ],
        },
        {
          title: "Greedy bits for 2 = 010",
          body:
            "To maximize `val XOR u`, walk the trie from the top bit and always prefer the opposite of `val`'s bit - that makes the XOR bit 1.\n\nbit 2: val has 0, only 0 exists → take 0, XOR bit 0. bit 1: val has 1, opposite 0 exists → take it, +2. bit 0: val has 0, opposite 1 missing → take 0. Result `010 = 2`.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "bit 2 (4)", value: "want 1 · missing → 0" },
                { name: "bit 1 (2)", value: "want 0 · take → +2", state: "found" },
                { name: "bit 0 (1)", value: "want 1 · missing → 0" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [2, "·", "·"],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Enter 1: insert 001",
          body:
            "After answering, the DFS descends to child 1 and inserts it: `1 = 001`. The path is `[0, 1]` and node 1 has no queries.",
          pseudoLine: 19,
          codeLine: 31,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "hash",
              label: "trie (active values)",
              entries: [
                { key: "000", value: "value 0 · count 1" },
                { key: "001", value: "value 1 · count 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Enter 2: insert 010",
          body: "Node 2 is pushed and inserted: `2 = 010`. Its query `[2, 5]` is next: `5 = 101`.",
          pseudoLine: 19,
          codeLine: 31,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1" }, { value: "2", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "hash",
              label: "trie (active values)",
              entries: [
                { key: "000", value: "value 0 · count 1" },
                { key: "001", value: "value 1 · count 1" },
                { key: "010", value: "value 2 · count 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Greedy 5 = 101",
          body:
            "bit 2: val 1, opposite 0 is present → +4, follow 0. bit 1: val 0, opposite 1 is present (the 2) → +2, follow 1. bit 0: val 1, opposite 0 is present (still the 2) → +1.\n\n`4 + 2 + 1 = 7` → `answer[2] = 7`.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "bit 2 (4)", value: "want 0 · take → +4", state: "found" },
                { name: "bit 1 (2)", value: "want 1 · take → +2", state: "found" },
                { name: "bit 0 (1)", value: "want 0 · take → +1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [2, "·", 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Pop 2: counts go back down",
          body:
            "Leaving node 2 calls `add(2, -1)`: the counts along its path drop back to 0, so node 3's query will not treat 2 as an ancestor. Without the counts the trie would keep stale values forever.",
          pseudoLine: 24,
          codeLine: 36,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "hash",
              label: "trie (active values)",
              entries: [
                { key: "000", value: "count 1" },
                { key: "001", value: "count 1" },
                { key: "010", value: "count 0 · removed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Enter 3: insert 011",
          body: "Node 3 is pushed: `path = [0, 1, 3]`, and `3 = 011` is inserted. Its query is `[3, 2]`.",
          pseudoLine: 19,
          codeLine: 31,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "0" }, { value: "1" }, { value: "3", state: "active" }],
              topLabel: "current",
            },
            {
              kind: "hash",
              label: "trie (active values)",
              entries: [
                { key: "000", value: "count 1" },
                { key: "001", value: "count 1" },
                { key: "010", value: "count 0", state: "muted" },
                { key: "011", value: "value 3 · count 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Greedy 2 = 010 against {0, 1, 3}",
          body:
            "bit 2: val 0, opposite 1 missing → 0. bit 1: val 1, opposite 0 is present → +2. bit 0: val 0, opposite 1 is present → +1.\n\nResult 3 → `answer[1] = 3`.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "bit 2 (4)", value: "want 1 · missing → 0" },
                { name: "bit 1 (2)", value: "want 0 · take → +2", state: "found" },
                { name: "bit 0 (1)", value: "want 1 · take → +1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [2, 3, 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Answers: [2, 3, 7]",
          body:
            "Every query was answered while its node was current, so the trie always held exactly the ancestors. Each insert, remove and query walks `bits` levels: `O((n + q) · log K)`.\n\nCompare with the path scan: it looked at up to `depth` numbers per query; the trie looks at one bit per level.",
          pseudoLine: 26,
          codeLine: 39,
          visual: [
            { kind: "hash", label: "trie (active values)", entries: [], emptyHint: "all counts back to 0" },
            {
              kind: "array",
              label: "answer",
              values: [2, 3, 7],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3, 7]", sub: "O((n + q)·log K) time · O(n·log K) space" },
          ],
        },
      ],
    },
  ],
};
