import type { Lesson } from "../../lib/types";

const STONES = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 2],
  [2, 1],
  [2, 2],
];

export const mostStonesRemoved: Lesson = {
  question: 947,
  statement:
    "There are `n` stones on a 2D plane at integer coordinates `stones[i] = [xi, yi]`. A stone can be removed if it shares its row or its column with at least one other stone that has not been removed yet. Return the largest possible number of stones that can be removed.",
  example: {
    input: "stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]",
    output: "5",
    explanation:
      "All six stones are connected through shared rows and columns, so five can be removed and one must remain.",
  },
  tags: ["Graph", "Depth-First Search", "Union Find", "Hash Table"],
  approaches: [
    {
      id: "pair-scan-dfs",
      name: "DFS, comparing every pair",
      tagline: "Treat stones as nodes and shared rows/columns as edges, then flood each group.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "seen = [False] * n",
        "components = 0",
        "def dfs(i):",
        "    seen[i] = True",
        "    for j in range(n):",
        "        if not seen[j] and shares a row or column with i:",
        "            dfs(j)",
        "for i in range(n):",
        "    if not seen[i]:",
        "        components += 1",
        "        dfs(i)",
        "return n - components",
      ],
      code: `def remove_stones(stones):
    n = len(stones)
    seen = [False] * n
    components = 0
    def dfs(i):
        seen[i] = True
        for j in range(n):
            if not seen[j] and (stones[i][0] == stones[j][0] or stones[i][1] == stones[j][1]):
                dfs(j)
    for i in range(n):
        if not seen[i]:
            components += 1
            dfs(i)
    return n - components`,
      steps: [
        {
          title: "Groups of stones connected by lines",
          body:
            "Two stones belong together if they share a row or a column - directly or through a chain of other stones. Inside such a group of k stones you can always remove k - 1 and leave exactly one: peel leaves off a spanning tree, and every removed stone still touches its parent when it goes.\n\nSo the answer is `n - number of groups`. This first approach finds the groups with DFS, comparing every pair of stones.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              caption: "row i = stones[i] = [x, y]",
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no stone visited yet" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "components", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 unseen → start a component",
          body:
            "The outer loop asks one question per stone: already seen? `seen[0]` is False, so stone 0 begins a new group. `components` goes from 0 to 1, and `dfs(0)` will flood everything connected to it.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "0 not seen" },
            {
              kind: "vars",
              items: [{ name: "seen[0]", value: "False → new group", state: "found" }],
            },
            {
              kind: "calc",
              label: "components += 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "dfs(0) marks stone 0",
          body:
            "Inside the flood the first action is `seen[0] = True`. From now on the outer loop skips stone 0 - this mark is what makes each group counted exactly once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "0,0": "visited", "0,1": "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(0) scans all stones",
          body:
            "Now compare stone 0 = (0,0) with every j, skipping seen ones:\n\nstone 1 = (0,1): same row 0 → `dfs(1)`.\nstone 2 = (1,0): same column 0 → `dfs(2)` later.\nstones 3 = (1,2), 4 = (2,1), 5 = (2,2): no shared coordinate.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: {
                "0,0": "active",
                "0,1": "active",
                "1,0": "active",
                "2,0": "compare",
                "2,1": "compare",
                "3,0": "compare",
                "3,1": "compare",
                "4,0": "compare",
                "4,1": "compare",
                "5,0": "compare",
                "5,1": "compare",
              },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "row match", value: "stone 1" },
                { name: "column match", value: "stone 2" },
              ],
            },
          ],
        },
        {
          title: "The flood spreads: 1 → 4 → 5 → 3 → 2",
          body:
            "Each recursive call repeats the scan, and the chain pulls in the rest:\n\ndfs(1) = (0,1) finds stone 4 = (2,1) via column 1.\ndfs(4) = (2,1) finds stone 5 = (2,2) via row 2.\ndfs(5) = (2,2) finds stone 3 = (1,2) via column 2.\ndfs(3) = (1,2) finds stone 2 = (1,0) via row 1.\n\nEvery stone is now seen - a single group.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "4,0": "visited",
                "4,1": "visited",
                "5,0": "visited",
                "5,1": "visited",
              },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
                { key: "3", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1..5 are all seen → skip",
          body:
            "Back in the outer loop, every remaining stone is already marked, so the `if` fails five times and no second group is ever started. `components` stays 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "components", value: "1" }] },
          ],
        },
        {
          title: "Return 6 − 1 = 5",
          body:
            "One group of six stones: keep one, remove five. `n - components = 6 - 1 = 5`.\n\nThe pair scan makes each dfs O(n), so this whole approach is O(n²) - the bucket version fixes that.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "n - components",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "one group of 6 → 5 removable",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-dfs",
      name: "DFS with row/column buckets",
      tagline: "Index stones by row and column once, so each neighbour lookup is a dictionary hit.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "by_row, by_col = {}, {}",
        "for i, (r, c) in enumerate(stones):",
        "    by_row[r].append(i); by_col[c].append(i)",
        "seen = [False] * n; components = 0",
        "def dfs(i):",
        "    seen[i] = True",
        "    for j in by_row[stones[i][0]] + by_col[stones[i][1]]:",
        "        if not seen[j]: dfs(j)",
        "for i in range(n):",
        "    if not seen[i]:",
        "        components += 1",
        "        dfs(i)",
        "return n - components",
      ],
      code: `def remove_stones(stones):
    n = len(stones)
    by_row, by_col = {}, {}
    for i, (r, c) in enumerate(stones):
        by_row.setdefault(r, []).append(i)
        by_col.setdefault(c, []).append(i)
    seen = [False] * n
    components = 0
    def dfs(i):
        seen[i] = True
        r, c = stones[i]
        for j in by_row[r] + by_col[c]:
            if not seen[j]:
                dfs(j)
    for i in range(n):
        if not seen[i]:
            components += 1
            dfs(i)
    return n - components`,
      steps: [
        {
          title: "Index stones by row and column",
          body:
            "The pair scan re-compares every stone with every other stone. Instead, build two dictionaries once: `by_row[r]` = indexes of stones in row r, `by_col[c]` = indexes in column c. Then the neighbours of stone i are exactly `by_row[x] + by_col[y]` - no scanning.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              caption: "row i = stones[i] = [x, y]",
            },
            { kind: "hash", label: "by_row", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "by_col", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Fill the two buckets",
          body:
            "For each stone i, append i to its row bucket and its column bucket:\n\nrow 0 → stones 0, 1 · row 1 → stones 2, 3 · row 2 → stones 4, 5\ncol 0 → stones 0, 2 · col 1 → stones 1, 4 · col 2 → stones 3, 5",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "by_row",
              entries: [
                { key: "0", value: "[0, 1]", state: "new" },
                { key: "1", value: "[2, 3]", state: "new" },
                { key: "2", value: "[4, 5]", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "by_col",
              entries: [
                { key: "0", value: "[0, 2]", state: "new" },
                { key: "1", value: "[1, 4]", state: "new" },
                { key: "2", value: "[3, 5]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0 unseen → component 1",
          body:
            "The outer loop is the same as before: `seen[0]` is False, so a new group starts and `components` becomes 1.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "0 not seen" },
            {
              kind: "calc",
              label: "components += 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "dfs(0): mark, then read its buckets",
          body:
            "Mark stone 0 seen, then look up its row and column: `by_row[0] + by_col[0] = [0, 1] + [0, 2]`. Ignoring the already seen 0 leaves stones 1 and 2 → recurse into both.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "by_row",
              entries: [
                { key: "0", value: "[0, 1]", state: "active" },
                { key: "1", value: "[2, 3]" },
                { key: "2", value: "[4, 5]" },
              ],
            },
            {
              kind: "hash",
              label: "by_col",
              entries: [
                { key: "0", value: "[0, 2]", state: "active" },
                { key: "1", value: "[1, 4]" },
                { key: "2", value: "[3, 5]" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [{ name: "new neighbours", value: "1, 2", state: "found" }],
            },
          ],
        },
        {
          title: "dfs(1) reaches stone 4",
          body:
            "dfs(1): mark 1, then `by_row[0] + by_col[1] = [0, 1] + [1, 4]`. Stones 0 and 1 are seen; stone 4 is new → dfs(4).",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "by_col",
              entries: [
                { key: "0", value: "[0, 2]" },
                { key: "1", value: "[1, 4]", state: "active" },
                { key: "2", value: "[3, 5]" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "4", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The chain continues: 4 → 5 → 3 → 2",
          body:
            "dfs(4): `by_row[2] + by_col[1]` → stone 5 is new.\ndfs(5): `by_row[2] + by_col[2]` → stone 3 is new.\ndfs(3): `by_row[1] + by_col[2]` → stone 2 is new.\n\nEvery stone is marked - the whole plane is one group.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "5", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Return 6 − 1 = 5",
          body:
            "All stones are seen, so the outer loop adds no more components. `6 - 1 = 5`.\n\nEach stone is marked once and each bucket entry is read a constant number of times, so this version is O(n) - but it still stores a dictionary per row and column.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "n - components",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "union-find-rows-columns",
      name: "Union-Find on rows and columns",
      tagline: "Each stone is an edge between a row node and a column node - count the components.",
      time: "O(n α(n))",
      space: "O(n)",
      pseudocode: [
        "parent = {}",
        "def find(x):",
        "    parent.setdefault(x, x)",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]",
        "        x = parent[x]",
        "    return x",
        "for r, c in stones:",
        "    parent[find(('r', r))] = find(('c', c))",
        "return len(stones) - len({find(('r', r)) for r, _ in stones})",
      ],
      code: `def remove_stones(stones):
    parent = {}
    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for r, c in stones:
        parent[find(("r", r))] = find(("c", c))
    return len(stones) - len({find(("r", r)) for r, _ in stones})`,
      steps: [
        {
          title: "Rows and columns as graph nodes",
          body:
            "Read each stone `[r, c]` as an **edge** between node `row r` and node `col c`. Stones connected by shared lines are exactly edges in the same connected component.\n\nA component of k stones keeps one stone and loses k - 1, so the answer is `n - number of components`. Union-Find tracks the components while we add the edges.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              caption: "each stone row r - col c is one edge",
            },
            { kind: "hash", label: "parent", entries: [], emptyHint: "no nodes yet" },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "Stone (0,0): create r0 and c0, union",
          body:
            "`find` creates a node the first time it sees it and returns its root. For stone 0: `find(('r', 0))` = r0 and `find(('c', 0))` = c0 - two different roots, so `parent[r0] = c0` merges them.\n\nRow 0 and column 0 are now one component.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "row 0", value: "→ col 0", state: "new" },
                { key: "col 0", value: "col 0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(row 0)", value: "row 0" },
                { name: "find(col 0)", value: "col 0" },
                { name: "same root?", value: "no → union" },
              ],
            },
          ],
        },
        {
          title: "Stone (0,1): col 1 joins the group",
          body:
            "`find(('r', 0))` walks row 0 → col 0, so it returns **c0**. `find(('c', 1))` creates and returns c1. Different roots → `parent[c0] = c1`.\n\nThe chain is now row 0 → col 0 → col 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "row 0", value: "→ col 0" },
                { key: "col 0", value: "→ col 1", state: "new" },
                { key: "col 1", value: "col 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(row 0)", value: "col 0" },
                { name: "find(col 1)", value: "col 1" },
              ],
            },
          ],
        },
        {
          title: "Stone (1,0): row 1 joins via col 0",
          body:
            "`find(('r', 1))` = r1 (new). `find(('c', 0))` follows col 0 → col 1 and returns **c1**. Union: `parent[r1] = c1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "1,0": "muted", "1,1": "muted", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "row 0", value: "→ col 0" },
                { key: "col 0", value: "→ col 1" },
                { key: "col 1", value: "col 1" },
                { key: "row 1", value: "→ col 1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(row 1)", value: "row 1" },
                { name: "find(col 0)", value: "col 1" },
              ],
            },
          ],
        },
        {
          title: "Stone (1,2): merge the chain with col 2",
          body:
            "`find(('r', 1))` = c1 and `find(('c', 2))` = c2. Union: `parent[c1] = c2` - now row 0, col 0, col 1 and row 1 all hang under c2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "3,0": "active", "3,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "row 0", value: "→ col 0" },
                { key: "col 0", value: "→ col 1" },
                { key: "col 1", value: "→ col 2", state: "new" },
                { key: "row 1", value: "→ col 1" },
                { key: "col 2", value: "col 2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(row 1)", value: "col 1" },
                { name: "find(col 2)", value: "col 2" },
              ],
            },
          ],
        },
        {
          title: "Stone (2,1): row 2 joins",
          body:
            "`find(('r', 2))` = r2 (new), `find(('c', 1))` climbs col 1 → col 2 = **c2**. Union: `parent[r2] = c2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "4,0": "active", "4,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "row 0", value: "→ col 0" },
                { key: "col 0", value: "→ col 1" },
                { key: "col 1", value: "→ col 2" },
                { key: "row 1", value: "→ col 1" },
                { key: "col 2", value: "col 2" },
                { key: "row 2", value: "→ col 2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find(row 2)", value: "row 2" },
                { name: "find(col 1)", value: "col 2" },
              ],
            },
          ],
        },
        {
          title: "Stone (2,2): same root, nothing changes",
          body:
            "`find(('r', 2))` = c2 and `find(('c', 2))` = c2 - identical roots. The union is a no-op: this stone connects two nodes that were already together.\n\nSix stones, but only five unions did anything - the sixth added nothing new.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stones",
              rows: STONES,
              states: { "5,0": "active", "5,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "row 0", value: "→ col 0" },
                { key: "col 0", value: "→ col 1" },
                { key: "col 1", value: "→ col 2" },
                { key: "row 1", value: "→ col 1" },
                { key: "col 2", value: "col 2" },
                { key: "row 2", value: "→ col 2" },
              ],
            },
            {
              kind: "calc",
              label: "find(row 2) == find(col 2)",
              left: "col 2",
              op: "==",
              right: "col 2",
              result: "True",
              verdict: "match",
              verdictText: "already together - skip the union",
            },
          ],
        },
        {
          title: "Count components: 6 − 1 = 5",
          body:
            "Collect the root of each stone's row: `find(r0) = c2`, `find(r1) = c2`, `find(r2) = c2` - one distinct root, so there is one component. `6 - 1 = 5` stones can be removed.\n\nWith path compression each find is nearly O(1): O(n α(n)) overall.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "roots of rows",
              entries: [
                { key: "row 0", value: "col 2" },
                { key: "row 1", value: "col 2" },
                { key: "row 2", value: "col 2" },
              ],
            },
            {
              kind: "calc",
              label: "n - components",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "O(n α(n)) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
