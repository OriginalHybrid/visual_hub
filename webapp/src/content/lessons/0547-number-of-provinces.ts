import type { Lesson } from "../../lib/types";

const IS_CONNECTED = [
  [1, 1, 0],
  [1, 1, 0],
  [0, 0, 1],
];

export const numberOfProvinces: Lesson = {
  question: 547,
  statement:
    "There are `n` cities. `isConnected[i][j] = 1` means city i and city j are directly connected, and 0 means they are not. Connection is transitive: if a is connected to b and b to c, then a is connected to c. A province is a maximal group of directly or indirectly connected cities. Return the number of provinces.",
  example: {
    input: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
    output: "2",
    explanation: "Cities 0 and 1 form one province; city 2 is isolated, so it is a province of its own.",
  },
  tags: ["Graph", "Matrix", "Depth-First Search", "Breadth-First Search", "Union Find"],
  approaches: [
    {
      id: "dfs",
      name: "DFS flood fill",
      tagline: "Scan the cities; whenever an unvisited one appears, flood its whole province and count it once.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "seen = [False] * n",
        "count = 0",
        "def dfs(city):",
        "    seen[city] = True",
        "    for other in range(n):",
        "        if isConnected[city][other] and not seen[other]:",
        "            dfs(other)",
        "for city in range(n):",
        "    if not seen[city]:",
        "        count += 1",
        "        dfs(city)",
        "return count",
      ],
      code: `def find_circle_num(isConnected):
    n = len(isConnected)
    seen = [False] * n

    def dfs(city):
        seen[city] = True
        for other in range(n):
            if isConnected[city][other] == 1 and not seen[other]:
                dfs(other)

    count = 0
    for city in range(n):
        if not seen[city]:
            count += 1
            dfs(city)
    return count`,
      steps: [
        {
          title: "The matrix is the graph",
          body:
            "Row `i` of `isConnected` lists city i's direct links: a `1` in column j means i and j are connected. The diagonal is always `1` (a city is connected to itself), but that never creates a new province.\n\nSo no adjacency list is needed - the matrix already is one. Two variables drive the algorithm: `seen` (which cities a flood has reached) and `count` (how many provinces we have started).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              caption: "row = city · column = other city",
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nobody reached yet" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "city = 0: check seen[0]",
          body:
            "The outer loop asks one question per city, and it is asked **before** any flooding: has city 0 already been reached? `seen[0]` is `False` - no flood has touched it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "city", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "0 not seen" },
            {
              kind: "vars",
              items: [{ name: "seen[0]", value: "False → unvisited", state: "found" }],
            },
          ],
        },
        {
          title: "New province: count 0 → 1",
          body:
            "The miss is the decision point: city 0 cannot belong to an already counted province, so a new one starts. `count` becomes 1, then `dfs(0)` is launched to pull every city of this province into `seen`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "count += 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "city", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "dfs(0): mark city 0",
          body:
            "Inside the flood the first action is `seen[0] = True`. From now on the outer loop will skip city 0 - this mark is what makes each province counted exactly once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,0": "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "city=0", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(0): scan row 0",
          body:
            "Now the loop over row `[1, 1, 0]`, one column at a time. The condition has two parts and both are checked:\n\ncolumn 0: `1` but `seen[0]` is `True` → skip.\ncolumn 1: `1` and `seen[1]` is `False` → call `dfs(1)`.\ncolumn 2: `0` → no edge.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,0": "muted", "0,1": "active", "0,2": "out" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "isConnected[0][1]", value: "1" },
                { name: "seen[1]", value: "False" },
                { name: "→ dfs(1)", value: "call", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): mark city 1",
          body:
            "The recursive call marks city 1 before touching its row - same order as before. The call stack now has two frames: dfs(1) on top, dfs(0) waiting below.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,0": "visited", "1,1": "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "city=1", state: "active" },
                { name: "dfs", args: "city=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): row 1 → return",
          body:
            "Row 1 is `[1, 1, 0]`: column 0 is already seen, column 1 is itself (seen), column 2 is 0. No call happens, so dfs(1) returns - and so does dfs(0). The whole province {0, 1} is marked.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "1,0": "muted", "1,1": "muted", "1,2": "out" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "city=1 → return", state: "returning" },
                { name: "dfs", args: "city=0 → return", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "city = 1: already seen → skip",
          body:
            "Back in the outer loop. `seen[1]` is `True` because the flood just marked it, so the `if` fails and city 1 is skipped instantly - no second province is started for it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "city", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "seen[1]", value: "True → skip", state: "muted" }] },
          ],
        },
        {
          title: "city = 2: check seen[2]",
          body:
            "Next city. `seen[2]` is still `False` - nothing has reached it - so another province is about to begin.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "city", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "seen[2]", value: "False → unvisited", state: "found" }],
            },
          ],
        },
        {
          title: "Second province: count 1 → 2",
          body:
            "`count` becomes 2 and `dfs(2)` floods city 2. Its row `[0, 0, 1]` has a `1` only on the diagonal, and that cell is already seen - so dfs(2) marks 2 and returns immediately.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "count += 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "2,2": "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every city has been visited once and `count` was incremented exactly once per province. Return 2.\n\nThe flood touches each row up to n times, so the whole algorithm costs O(n²) - the size of the matrix.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "provinces {0, 1} and {2}",
            },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS flood fill",
      tagline: "Same marking, but with a queue: expand a province level by level, then move on.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "seen = [False] * n",
        "count = 0",
        "for start in range(n):",
        "    if seen[start]: continue",
        "    count += 1",
        "    queue = deque([start])",
        "    seen[start] = True",
        "    while queue:",
        "        city = queue.popleft()",
        "        for other in range(n):",
        "            if isConnected[city][other] and not seen[other]:",
        "                seen[other] = True",
        "                queue.append(other)",
        "return count",
      ],
      code: `from collections import deque

def find_circle_num(isConnected):
    n = len(isConnected)
    seen = [False] * n
    count = 0
    for start in range(n):
        if seen[start]:
            continue
        count += 1
        queue = deque([start])
        seen[start] = True
        while queue:
            city = queue.popleft()
            for other in range(n):
                if isConnected[city][other] == 1 and not seen[other]:
                    seen[other] = True
                    queue.append(other)
    return count`,
      steps: [
        {
          title: "Set up seen and count",
          body:
            "Same matrix, same bookkeeping - but the flood uses a **queue** instead of recursion. `seen` starts empty and `count = 0`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              caption: "row = city · column = other city",
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nobody reached yet" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "start = 0: check seen[0]",
          body:
            "For each city the first question is: already seen? If yes, `continue` skips it. `seen[0]` is `False`, so we do not skip - a province starts here.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "vars", items: [{ name: "seen[0]", value: "False → continue?", state: "found" }] },
          ],
        },
        {
          title: "New province: count = 1",
          body:
            "An unseen city always starts a new province, so `count` goes from 0 to 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "count += 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Queue city 0 and mark it",
          body:
            "The queue holds the frontier: cities reached but whose row has not been scanned yet. Put 0 in it and mark it seen immediately.\n\nMarking on **enqueue** (not on dequeue) keeps a city from ever being queued twice.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,0": "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "queue", value: "[0]" }] },
          ],
        },
        {
          title: "Pop 0 → enqueue city 1",
          body:
            "Dequeue 0 and scan row 0 = `[1, 1, 0]`. Column 0 is seen, column 1 is `1` and unseen → mark it and append, column 2 is 0. The queue becomes `[1]`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,0": "muted", "0,1": "active", "0,2": "out" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1]" }] },
          ],
        },
        {
          title: "Pop 1 → nothing new",
          body:
            "Row 1 = `[1, 1, 0]`: both 1s point at already seen cities, so nothing is enqueued. The queue drains to `[]` and province {0, 1} is complete.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "1,0": "muted", "1,1": "muted", "1,2": "out" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "start = 1: seen → skip",
          body:
            "`seen[1]` is `True`, so `continue` jumps to the next iteration without touching `count`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "seen[1]", value: "True → skip", state: "muted" }] },
          ],
        },
        {
          title: "start = 2: check seen[2]",
          body:
            "`seen[2]` is `False` - city 2 was never reached - so a second province begins here too.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "seen[2]", value: "False → continue?", state: "found" }],
            },
          ],
        },
        {
          title: "Second province: count = 2, queue [2]",
          body:
            "`count` 1 → 2, and city 2 is marked and queued. Its row is the last one left to scan.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "count += 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "found" },
                { name: "queue", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → row 2 only itself",
          body:
            "Row 2 = `[0, 0, 1]`: the single 1 is the diagonal, already seen. The queue empties - province {2} is done.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "2,0": "out", "2,1": "out", "2,2": "muted" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every city entered the queue exactly once, and `count` was bumped once per province: the answer is 2.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "provinces {0, 1} and {2}",
            },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Start with n provinces and merge the two ends of every connection - count drops only on a real merge.",
      time: "O(n² · α(n)) ≈ O(n²)",
      space: "O(n)",
      pseudocode: [
        "parent = list(range(n))",
        "count = n",
        "def find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]",
        "        x = parent[x]",
        "    return x",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        if isConnected[i][j]:",
        "            ri, rj = find(i), find(j)",
        "            if ri != rj:",
        "                parent[ri] = rj",
        "                count -= 1",
        "return count",
      ],
      code: `def find_circle_num(isConnected):
    n = len(isConnected)
    parent = list(range(n))
    count = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(n):
        for j in range(i + 1, n):
            if isConnected[i][j] == 1:
                ri, rj = find(i), find(j)
                if ri != rj:
                    parent[ri] = rj
                    count -= 1
    return count`,
      steps: [
        {
          title: "Three cities, three provinces",
          body:
            "`parent[x]` is x's parent pointer; the root of a set is the city that points at itself. Initially `parent = [0, 1, 2]`, so with `count = n` we start with 3 provinces.\n\nOnly pairs `j > i` are examined: the matrix is symmetric, and the diagonal `i == j` can never merge two different cities.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "index = city · value = its parent",
            },
            { kind: "vars", items: [{ name: "count", value: "3" }] },
          ],
        },
        {
          title: "Pair (0,1): find both roots",
          body:
            "`isConnected[0][1]` is 1, so these cities must end up in the same province. Before merging, look up both roots: `find(0) = 0` and `find(1) = 1`.\n\nTwo different roots - they are currently in different sets.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,1": "active", "1,0": "muted" },
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ri = find(0)", value: "0" },
                { name: "rj = find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Roots differ → merge; count 3 → 2",
          body:
            "Attach one root under the other: `parent[0] = 1`. The sets {0} and {1} become one, so the province count drops by exactly one: `3 - 1 = 2`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2],
              states: { 0: "found", 1: "found" },
              caption: "0 now points at root 1",
            },
            { kind: "calc", label: "count -= 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Pair (0,2): matrix says 0 → skip",
          body:
            "Next pair. `isConnected[0][2] = 0`, so the `if` is false and no union happens. The count stays 2.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "0,2": "out" },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Pair (1,2): matrix says 0 → skip",
          body:
            "Last pair for n = 3: `isConnected[1][2] = 0` as well. Nothing to merge, so nothing changes.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "isConnected",
              rows: IS_CONNECTED,
              states: { "1,2": "out" },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2],
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "All pairs are processed. `count` only ever drops when two different roots were merged - exactly one merge happened - so the answer is 2.\n\nWith path compression each `find` is nearly constant, so the O(n²) matrix scan dominates.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "3 cities − 1 merge" },
          ],
        },
      ],
    },
  ],
};
