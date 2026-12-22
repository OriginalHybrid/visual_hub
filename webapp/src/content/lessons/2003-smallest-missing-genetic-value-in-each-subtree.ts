import type { Lesson } from "../../lib/types";

export const smallestMissingGeneticValue: Lesson = {
  question: 2003,
  statement:
    "There is a family tree rooted at node `0` with `n` nodes numbered `0` to `n - 1`. `parents[i]` is the parent of node `i` (`parents[0] = -1`), and `nums[i]` is the genetic value of node `i` - all values are distinct and in `[1, n]`. Return an array where the `i`-th element is the smallest positive integer missing from the subtree rooted at node `i`.",
  example: {
    input: "parents = [-1,0,0,2], nums = [1,2,3,4]",
    output: "[5,1,1,1]",
    explanation:
      "Node 0 sees values 1-4, so its smallest missing value is 5. The subtrees of 1, 2 and 3 all miss 1.",
  },
  tags: ["Tree", "Depth-First Search", "Union Find"],
  approaches: [
    {
      id: "recompute",
      name: "Recompute every subtree",
      tagline: "For each node, walk its whole subtree again and find the first missing value.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "children = adjacency from parents",
        "result = []",
        "for u in range(n):",
        "    seen = set()",
        "    collect(u, seen)",
        "    mex = 1",
        "    while mex in seen:",
        "        mex += 1",
        "    result.append(mex)",
        "return result",
      ],
      code: `def smallest_missing(parents, nums):
    n = len(parents)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parents[v]].append(v)

    def collect(u, seen):
        seen.add(nums[u])
        for w in children[u]:
            collect(w, seen)

    result = []
    for u in range(n):
        seen = set()
        collect(u, seen)
        mex = 1
        while mex in seen:
            mex += 1
        result.append(mex)
    return result`,
      steps: [
        {
          title: "Build the children lists",
          body:
            "`parents[i]` says who node `i` hangs under, so invert it once: node 0 is the root, 1 and 2 are its children, and 3 hangs under 2.\n\nEvery approach needs this tree shape, so it is built first.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "parents",
              values: [-1, 0, 0, 2],
              indexLabels: [0, 1, 2, 3],
              caption: "index = node, value = its parent",
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[]" },
                { key: "2", value: "[3]" },
                { key: "3", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "u = 0: collect the whole tree",
          body:
            "For node 0 the subtree is everything, so `collect(0, seen)` walks 0 → 1 → 2 → 3 and adds the values 1, 2, 3 and 4.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "nums",
              nodes: [
                { label: "1", tag: "node 0", state: "visited" },
                { label: "2", parent: 0, side: "L", tag: "node 1", state: "visited" },
                { label: "3", parent: 0, side: "R", tag: "node 2", state: "visited" },
                { label: "4", parent: 2, side: "L", tag: "node 3", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "node 0" },
                { key: "2", value: "node 1" },
                { key: "3", value: "node 2" },
                { key: "4", value: "node 3" },
              ],
            },
          ],
        },
        {
          title: "u = 0: mex scan 1 → 5",
          body:
            "Start `mex = 1` and climb while the value is present: 1 is in, 2 is in, 3 is in, 4 is in - and 5 is not.\n\nSo `result[0] = 5`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "present", state: "found" },
                { key: "2", value: "present", state: "found" },
                { key: "3", value: "present", state: "found" },
                { key: "4", value: "present", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mex", value: "5 (missing)", state: "found" },
                { name: "result[0]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "u = 1: seen = {2} → mex 1",
          body:
            "Node 1 has no children, so its subtree is just `{2}`. Value 1 is missing immediately: `result[1] = 1`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "nums",
              nodes: [
                { label: "1", tag: "node 0" },
                { label: "2", parent: 0, side: "L", tag: "node 1", state: "active" },
                { label: "3", parent: 0, side: "R", tag: "node 2" },
                { label: "4", parent: 2, side: "L", tag: "node 3" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "node 1" }] },
          ],
        },
        {
          title: "u = 2: seen = {3, 4} → mex 1",
          body:
            "The subtree of 2 contains nodes 2 and 3, so `seen = {3, 4}`. Again 1 is absent: `result[2] = 1`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "nums",
              nodes: [
                { label: "1", tag: "node 0" },
                { label: "2", parent: 0, side: "L", tag: "node 1" },
                { label: "3", parent: 0, side: "R", tag: "node 2", state: "active" },
                { label: "4", parent: 2, side: "L", tag: "node 3", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "node 2" },
                { key: "4", value: "node 3" },
              ],
            },
          ],
        },
        {
          title: "u = 3: seen = {4} → mex 1",
          body:
            "Node 3 is a leaf with value 4, so `seen = {4}` and `result[3] = 1`.\n\nNotice the waste: node 4 is re-collected once for every ancestor, and on a long chain that repeats O(n) times per node.",
          pseudoLine: 9,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "Repeated work",
            text:
              "Summing subtree sizes over all nodes is n + (n-1) + ... = O(n²) on a chain. The next approach computes each subtree set only once.",
          },
          visual: [
            {
              kind: "tree",
              label: "nums",
              nodes: [
                { label: "1", tag: "node 0" },
                { label: "2", parent: 0, side: "L", tag: "node 1" },
                { label: "3", parent: 0, side: "R", tag: "node 2" },
                { label: "4", parent: 2, side: "L", tag: "node 3", state: "active" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "4", value: "node 3" }] },
          ],
        },
        {
          title: "Answer [5,1,1,1]",
          body:
            "Each node got the mex of its own subtree: `[5, 1, 1, 1]`.\n\nCorrect, but every node re-walks its subtree from scratch.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "[5, 1, 1, 1]", sub: "mex of each subtree" },
          ],
        },
      ],
    },
    {
      id: "postorder-small-to-large",
      name: "Post-order + small-to-large merge",
      tagline: "Return each subtree's value set upward and merge the smaller set into the larger one.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "children = adjacency from parents",
        "def dfs(u):",
        "    big, start = set(), 1",
        "    for w in children[u]:",
        "        child, child_mex = dfs(w)",
        "        start = max(start, child_mex)",
        "        merge child into big, keeping the larger set as big",
        "    big.add(nums[u])",
        "    mex = start",
        "    while mex in big:",
        "        mex += 1",
        "    result[u] = mex",
        "    return big, mex",
        "dfs(0)",
        "return result",
      ],
      code: `def smallest_missing(parents, nums):
    n = len(parents)
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parents[v]].append(v)

    result = [0] * n

    def dfs(u):
        big = set()
        start = 1
        for w in children[u]:
            child, child_mex = dfs(w)
            start = max(start, child_mex)
            if len(child) > len(big):
                big, child = child, big
            big |= child
        big.add(nums[u])
        mex = start
        while mex in big:
            mex += 1
        result[u] = mex
        return big, mex

    dfs(0)
    return result`,
      steps: [
        {
          title: "Post-order: children first",
          body:
            "`dfs(u)` returns the set of values in `u`'s subtree plus its mex. To do that it must finish every child before it can compute `u`.\n\nCompletion order on this tree: 1, 3, 2, 0.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[]" },
                { key: "2", value: "[3]" },
                { key: "3", value: "[]" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "call order", value: "0 → 1, then 2 → 3" }],
            },
          ],
        },
        {
          title: "dfs(1): big = {2}, mex 1",
          body:
            "Node 1 is a leaf: `big` stays empty and `nums[1] = 2` is added. The scan finds 1 missing, so `result[1] = 1` and the pair `({2}, 1)` is returned.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "big",
              entries: [{ key: "2", value: "from node 1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "mex", value: "1", state: "active" },
                { name: "result[1]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): big = {4}, mex 1",
          body:
            "The next leaf: `{4}` with mex 1, so `result[3] = 1`. Small sets like these will be merged upward.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "big",
              entries: [{ key: "4", value: "from node 3", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "mex", value: "1", state: "active" },
                { name: "result[3]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): adopt child {4}",
          body:
            "Node 2 has one child, which returned `{4}`. Since `big` is empty, the child set becomes `big` - no copying at all, just a swap of references.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "big",
              entries: [{ key: "4", value: "adopted from node 3", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "child", value: "set() after swap" },
                { name: "start", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): add 3 → {3, 4}, mex 1",
          body:
            "`nums[2] = 3` joins the set, and the scan starts at `start = 1`: 1 is missing, so `result[2] = 1`.\n\nThe set `{3, 4}` travels up to node 0.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "big",
              entries: [
                { key: "4", value: "from node 3" },
                { key: "3", value: "from node 2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mex", value: "1", state: "active" },
                { name: "result[2]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(0): merge small into large",
          body:
            "The root has two children: `{2}` and `{3, 4}`. Keep the larger set as `big` and pour the smaller one in - `{2}` moves into `{3, 4}`.\n\nThat is the whole trick: a value only moves when its set is the smaller one, and then the set at least doubles - so each value moves O(log n) times.",
          pseudoLine: 7,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why small-to-large is fast",
            text:
              "Merging always copies the smaller set. A copied value lands in a set at least twice as large, so it can be copied at most log₂(n) times.",
          },
          visual: [
            {
              kind: "hash",
              label: "big",
              entries: [
                { key: "4", value: "kept" },
                { key: "3", value: "kept" },
                { key: "2", value: "poured in", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "swapped", value: "big = {3, 4}, child = {2}" }] },
          ],
        },
        {
          title: "dfs(0): add 1, scan to 5",
          body:
            "`nums[0] = 1` is added, so `big = {1, 2, 3, 4}`. The scan starts from the largest child mex (1) and walks up: 1, 2, 3, 4 are present, 5 is not.\n\n`result[0] = 5`.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "big",
              entries: [
                { key: "1", value: "from node 0", state: "found" },
                { key: "2", value: "from node 1", state: "found" },
                { key: "3", value: "from node 2", state: "found" },
                { key: "4", value: "from node 3", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mex", value: "1 → 2 → 3 → 4 → 5" },
                { name: "result[0]", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer [5,1,1,1]",
          body:
            "Every subtree set was built exactly once per merge, so the total is O(n log n) expected time and O(n) space.",
          pseudoLine: 15,
          codeLine: 26,
          visual: [
            { kind: "answer", label: "return", value: "[5, 1, 1, 1]", sub: "O(n log n) · O(n)" },
          ],
        },
      ],
    },
    {
      id: "climb-from-one",
      name: "Climb up from the node holding 1",
      tagline: "Only ancestors of value 1 can answer more than 1 - extend one shared set as you climb.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [1] * n",
        "children = adjacency from parents",
        "u = index with nums[u] == 1, else -1",
        "if u == -1: return result",
        "seen, miss = set(), 1",
        "while u >= 0:",
        "    stack = [u]",
        "    while stack:",
        "        v = stack.pop()",
        "        if nums[v] in seen: continue",
        "        seen.add(nums[v])",
        "        stack.extend(children[v])",
        "    while miss in seen:",
        "        miss += 1",
        "    result[u] = miss",
        "    u = parents[u]",
        "return result",
      ],
      code: `def smallest_missing(parents, nums):
    n = len(parents)
    result = [1] * n
    children = [[] for _ in range(n)]
    for v in range(1, n):
        children[parents[v]].append(v)

    u = next((i for i in range(n) if nums[i] == 1), -1)
    if u == -1:
        return result

    seen = set()
    missing = 1
    while u >= 0:
        stack = [u]
        while stack:
            v = stack.pop()
            if nums[v] in seen:
                continue
            seen.add(nums[v])
            stack.extend(children[v])
        while missing in seen:
            missing += 1
        result[u] = missing
        u = parents[u]
    return result`,
      steps: [
        {
          title: "Only ancestors of 1 can exceed 1",
          body:
            "A subtree misses 1 unless it contains the value 1. So every node except the ancestors of the node holding 1 already has answer 1 - start with `result = [1, 1, 1, 1]`.\n\nHere `nums[0] = 1`, so the walk starts at `u = 0`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "nums",
              nodes: [
                { label: "1", tag: "node 0", state: "active" },
                { label: "2", parent: 0, side: "L", tag: "node 1" },
                { label: "3", parent: 0, side: "R", tag: "node 2" },
                { label: "4", parent: 2, side: "L", tag: "node 3" },
              ],
              pointers: [{ name: "u", node: 0 }],
            },
            {
              kind: "array",
              label: "result",
              values: [1, 1, 1, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
          ],
        },
        {
          title: "Pop 0 → seen {1}, push 1 and 2",
          body:
            "An explicit stack drives the subtree walk. Pop 0, add `nums[0] = 1` to `seen`, then push its children 1 and 2 - the stack becomes `[1, 2]` with 2 on top.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2", state: "active" }, { value: "1" }],
              topLabel: "top",
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "node 0", state: "new" }] },
          ],
        },
        {
          title: "Pop 2 → seen {1, 3}, push 3",
          body:
            "Pop 2, add `nums[2] = 3`, and push its only child 3. The stack is now `[1, 3]`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3", state: "active" }, { value: "1" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "node 0" },
                { key: "3", value: "node 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → seen {1, 3, 4}",
          body:
            "Pop 3, add `nums[3] = 4`. It has no children, so nothing is pushed - the stack shrinks to `[1]`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "node 0" },
                { key: "3", value: "node 2" },
                { key: "4", value: "node 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → seen {1, 2, 3, 4}",
          body:
            "Pop the last entry: `nums[1] = 2` joins `seen` and the stack is empty. The whole tree under node 0 has been absorbed.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "node 0" },
                { key: "3", value: "node 2" },
                { key: "4", value: "node 3" },
                { key: "2", value: "node 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Advance miss: 1, 2, 3, 4 → 5",
          body:
            "`miss` only ever moves up, because `seen` only grows: 1 is in, 2 is in, 3 is in, 4 is in, 5 is not.\n\n`result[0] = 5`.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "miss", value: "1 → 2 → 3 → 4 → 5", state: "found" },
                { name: "result[0]", value: "5" },
              ],
            },
            {
              kind: "array",
              label: "mex candidates",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "miss", index: 4 }],
              caption: "1-4 are in seen; 5 is the first missing value",
            },
          ],
        },
        {
          title: "Climb: u = parents[0] = -1 → stop",
          body:
            "After recording node 0, move to its parent: `u = -1`, so the while loop ends.\n\nNodes 1, 2 and 3 were never on this climb, so their answers stay 1.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [5, 1, 1, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
          ],
        },
        {
          title: "Answer [5,1,1,1]",
          body:
            "Each node is pushed and added to `seen` at most once across the whole climb, and `miss` only increases - so the total is O(n) time and O(n) space.",
          pseudoLine: 17,
          codeLine: 26,
          visual: [
            { kind: "answer", label: "return", value: "[5, 1, 1, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
