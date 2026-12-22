import type { Lesson } from "../../lib/types";

export const courseScheduleIV: Lesson = {
  question: 1462,
  statement:
    "There are `numCourses` courses numbered `0` to `numCourses - 1`. A pair `[a, b]` in `prerequisites` means course `a` must be taken before course `b`. For each query `[u, v]`, answer whether `u` is a prerequisite of `v`, directly or indirectly.",
  example: {
    input: "numCourses = 2, prerequisites = [[1, 0]], queries = [[0, 1], [1, 0]]",
    output: "[false, true]",
    explanation:
      "Course 1 must be taken before course 0, so 1 is a prerequisite of 0: query [1, 0] is true, while [0, 1] is false.",
  },
  tags: ["Graph", "DFS", "BFS", "Transitive Closure"],
  approaches: [
    {
      id: "dfs-per-query",
      name: "DFS per query",
      tagline: "For every query, walk the graph from u and see whether v shows up.",
      time: "O(q · (n + p))",
      space: "O(n + p)",
      pseudocode: [
        "graph = defaultdict(list)",
        "for u, v in prerequisites:",
        "    graph[u].append(v)",
        "result = []",
        "for i, j in queries:",
        "    stack, seen = [i], {i}",
        "    while stack:",
        "        node = stack.pop()",
        "        for nei in graph[node]:",
        "            if nei not in seen:",
        "                seen.add(nei)",
        "                stack.append(nei)",
        "    result.append(j in seen)",
        "return result",
      ],
      code: `def check_if_prerequisite(n, prerequisites, queries):
    graph = defaultdict(list)
    for u, v in prerequisites:
        graph[u].append(v)
    result = []
    for i, j in queries:
        stack, seen = [i], {i}
        while stack:
            node = stack.pop()
            for nei in graph[node]:
                if nei not in seen:
                    seen.add(nei)
                    stack.append(nei)
        result.append(j in seen)
    return result`,
      steps: [
        {
          title: "Turn each pair into an edge",
          body:
            "`[a, b]` means course `a` must come before course `b`, so each pair becomes a directed edge `a → b`: `graph[a].append(b)`.\n\nWith `[[1, 0]]` course 1 points at course 0 - to take 1 you first need 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "prerequisites",
              rows: [[1, 0]],
              caption: "each row is [a, b] → a must come before b",
            },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "Query [0, 1]: start at 0",
          body:
            "Handle the queries one at a time. For `[i, j]` the question is: can we walk from `i` to `j` along the edges?\n\nStart a DFS at `i = 0`: `stack = [0]`, `seen = {0}`. The start is marked seen immediately so the walk never loops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "0,0": "active" },
              caption: "query 0 asks: is 0 a prerequisite of 1?",
            },
            { kind: "array", label: "stack", values: [0], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "seen", value: "{0}" }] },
          ],
        },
        {
          title: "Pop 0 - no outgoing edges",
          body:
            "`node = 0` leaves the stack, and `graph[0]` is empty: course 0 is not required before anything else. The `for` loop has no neighbor to iterate, so nothing is pushed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[0]" },
              ],
            },
            { kind: "array", label: "stack", values: [], caption: "empty after the pop" },
            { kind: "vars", items: [{ name: "node", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Is 1 in seen? No → false",
          body:
            "The stack is empty, so the walk ends. `seen = {0}` does not contain `j = 1`: there is no path `0 → 1`, and the query answers **false**.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "j in seen?", value: "false", state: "muted" },
              ],
            },
            { kind: "array", label: "result", values: ["false"], states: { 0: "active" }, caption: "answer for [0, 1]" },
          ],
        },
        {
          title: "Query [1, 0]: start at 1",
          body: "Reset for the second query: `stack = [1]`, `seen = {1}`. This time we are asking whether the walk can reach 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [0, 1],
                [1, 0],
              ],
              states: { "1,0": "active" },
              caption: "query 1 asks: is 1 a prerequisite of 0?",
            },
            { kind: "array", label: "stack", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "seen", value: "{1}" }] },
          ],
        },
        {
          title: "Pop 1 → neighbor 0 is new",
          body:
            "`graph[1] = [0]`, so the loop reads `nei = 0`. Before acting, check membership: is 0 in `seen`? No - 0 has not been visited on this walk.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "nei", value: "0" },
                { name: "0 in seen?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mark 0 seen and push it",
          body: "Both lines of the `if` body run: `seen.add(0)` then `stack.append(0)`. Now `seen = {1, 0}` and the walk continues from 0.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "start" },
                { key: "0", value: "reached", state: "new" },
              ],
            },
            { kind: "array", label: "stack", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "Is 0 in seen? Yes → true",
          body:
            "0 is popped again, has no outgoing edges, and the stack empties. The final check finds `j = 0` in `seen = {1, 0}`, so this query answers **true**.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "array", label: "stack", values: [] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "start" },
                { key: "0", value: "reached", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["false", "true"],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "Return both answers",
          body:
            "Every query ran its own DFS, so the result is `[false, true]`.\n\nThe cost: one query can visit every course and every edge, so q queries cost `O(q · (n + p))`. The next approach computes reachability once instead of per query.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[false, true]", sub: "one DFS per query" }],
        },
      ],
    },
    {
      id: "floyd-warshall",
      name: "Floyd-Warshall",
      tagline: "One boolean table and three nested loops: every pair tries every course as an intermediate hop.",
      time: "O(n³ + q)",
      space: "O(n²)",
      pseudocode: [
        "reach = [[False] * n for _ in range(n)]",
        "for u, v in prerequisites:",
        "    reach[u][v] = True",
        "for k in range(n):",
        "    for i in range(n):",
        "        for j in range(n):",
        "            if reach[i][k] and reach[k][j]:",
        "                reach[i][j] = True",
        "return [reach[i][j] for i, j in queries]",
      ],
      code: `def check_if_prerequisite(n, prerequisites, queries):
    reach = [[False] * n for _ in range(n)]
    for u, v in prerequisites:
        reach[u][v] = True
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if reach[i][k] and reach[k][j]:
                    reach[i][j] = True
    return [reach[i][j] for i, j in queries]`,
      steps: [
        {
          title: "A boolean reachability table",
          body:
            "`reach[i][j]` will be True exactly when course i is a prerequisite of course j, directly or through a chain.\n\nStart with everything False, then stamp every direct edge: `[1, 0]` sets `reach[1][0] = True`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "prerequisites", rows: [[1, 0]], caption: "[a, b] → a before b" },
            {
              kind: "matrix",
              label: "reach",
              rows: [
                ["F", "F"],
                ["T", "F"],
              ],
              states: { "1,0": "found" },
              caption: "row = from · column = to",
            },
          ],
        },
        {
          title: "k = 0: detour through 0",
          body:
            "The triple loop is ordered k, i, j: `k` is the only intermediate allowed in the current round. For every pair (i, j) we ask whether `i → 0 → j` exists.\n\nTake `i = 1, j = 1`: `reach[1][0]` is True, but `reach[0][1]` is False - course 0 leads nowhere.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "reach",
              rows: [
                ["F", "F"],
                ["T", "F"],
              ],
              states: { "1,0": "active", "0,1": "compare", "1,1": "compare" },
            },
            {
              kind: "calc",
              label: "i = 1, j = 1",
              left: "reach[1][0]",
              op: "and",
              right: "reach[0][1]",
              result: "False",
              verdict: "too-small",
              verdictText: "no update",
            },
          ],
        },
        {
          title: "k = 1: detour through 1",
          body:
            "Now try `i → 1 → j`. For `i = 0, j = 0`: `reach[0][1]` is False, so the conjunction fails even though `reach[1][0]` is True.\n\nDirection matters: nobody reaches course 1 yet, so 1 cannot extend any path.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "reach",
              rows: [
                ["F", "F"],
                ["T", "F"],
              ],
              states: { "0,1": "active", "1,0": "compare", "0,0": "compare" },
            },
            {
              kind: "calc",
              label: "i = 0, j = 0",
              left: "reach[0][1]",
              op: "and",
              right: "reach[1][0]",
              result: "False",
              verdict: "too-small",
              verdictText: "no update",
            },
          ],
        },
        {
          title: "Closure unchanged: only 1 → 0",
          body:
            "No pair was updated, so the final table still has a single True. That is correct here - the only prerequisite relation is `1 → 0`.\n\nWith a longer chain such as `[[1, 0], [2, 1]]`, the round k = 1 would combine `reach[2][1]` and `reach[1][0]` into `reach[2][0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "reach (final)",
              rows: [
                ["F", "F"],
                ["T", "F"],
              ],
              states: { "1,0": "found" },
              caption: "after every k round: the full transitive closure",
            },
          ],
        },
        {
          title: "Query [0, 1]: reach[0][1] = F",
          body:
            "Finally map each query to a table lookup: `reach[i][j]`.\n\n`[0, 1]` → `reach[0][1] = False`: course 0 is not a prerequisite of course 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "reach",
              rows: [
                ["F", "F"],
                ["T", "F"],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "[0, 1]" },
                { name: "lookup", value: "reach[0][1] = F", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query [1, 0] → true",
          body:
            "`[1, 0]` → `reach[1][0] = True`, so the answer is `[false, true]`.\n\nFloyd-Warshall answers **all** pairs at once in `O(n³)` time and `O(n²)` space - with n ≤ 100 that is at most a million checks.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "reach",
              rows: [
                ["F", "F"],
                ["T", "F"],
              ],
              states: { "1,0": "found" },
            },
            { kind: "answer", label: "return", value: "[false, true]", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "reachability-sets",
      name: "Reachability sets",
      tagline: "Run one DFS per course, store what each course can reach, then answer every query in O(1).",
      time: "O(n · (n + p) + q)",
      space: "O(n²)",
      pseudocode: [
        "graph = defaultdict(list)",
        "for u, v in prerequisites:",
        "    graph[u].append(v)",
        "def reachable(start):",
        "    seen, stack = set(), [start]",
        "    while stack:",
        "        node = stack.pop()",
        "        for nei in graph[node]:",
        "            if nei not in seen:",
        "                seen.add(nei)",
        "                stack.append(nei)",
        "    return seen",
        "closure = [reachable(c) for c in range(n)]",
        "return [j in closure[i] for i, j in queries]",
      ],
      code: `def check_if_prerequisite(n, prerequisites, queries):
    graph = defaultdict(list)
    for u, v in prerequisites:
        graph[u].append(v)
    def reachable(start):
        seen, stack = set(), [start]
        while stack:
            node = stack.pop()
            for nei in graph[node]:
                if nei not in seen:
                    seen.add(nei)
                    stack.append(nei)
        return seen
    closure = [reachable(c) for c in range(n)]
    return [j in closure[i] for i, j in queries]`,
      steps: [
        {
          title: "Build the graph once",
          body:
            "Same edges as before: `[a, b]` becomes `a → b`.\n\nBut now, instead of answering queries one by one, we precompute for every course the full set of courses reachable from it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "prerequisites", rows: [[1, 0]], caption: "[a, b] → a before b" },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "reachable(0): stack [0], seen {}",
          body:
            "The helper walks from a start course and returns everything it can reach. `seen` starts **empty** - we only want courses reached *from* the start, not the start itself.\n\n`stack = [0]` seeds the walk.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "stack", values: [0], states: { 0: "active" } },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing reached yet" },
          ],
        },
        {
          title: "0 reaches nothing → {}",
          body:
            "Pop 0: `graph[0]` is empty, the stack empties, and the helper returns an empty set. So `closure[0] = {}` - course 0 is not a prerequisite of anything.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[0]" },
              ],
            },
            { kind: "hash", label: "closure", entries: [{ key: "0", value: "{}", state: "new" }] },
          ],
        },
        {
          title: "reachable(1): stack [1]",
          body: "Next start: course 1. `seen = {}` again and `stack = [1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "stack", values: [1], states: { 0: "active" } },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing reached yet" },
          ],
        },
        {
          title: "Neighbor 0 is not seen",
          body: "Pop 1 and read `graph[1] = [0]`. The membership check `0 not in seen` is true - nothing has been reached yet.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "nei", value: "0" },
                { name: "0 in seen?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Add 0 to seen, push it",
          body: "`seen.add(0)` and `stack.append(0)`. The set is now `{0}` and course 0 is processed next.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "reached", state: "new" }] },
            { kind: "array", label: "stack", values: [0] },
          ],
        },
        {
          title: "reachable(1) returns {0}",
          body:
            "Popping 0 adds nothing new, so the helper returns `{0}`: course 1 can reach course 0. Store it as `closure[1] = {0}`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "closure",
              entries: [
                { key: "0", value: "{}" },
                { key: "1", value: "{0}", state: "new" },
              ],
            },
            { kind: "hash", label: "graph", entries: [{ key: "1", value: "[0]", state: "muted" }] },
          ],
        },
        {
          title: "Query [0, 1]: 1 in {}?",
          body:
            "Now each query is a single set membership test: `j in closure[i]`.\n\nFor `[0, 1]`: is 1 in `closure[0] = {}`? No → **false**.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "closure",
              entries: [
                { key: "0", value: "{}", state: "active" },
                { key: "1", value: "{0}" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "query", value: "[0, 1]" },
                { name: "1 in {}", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query [1, 0]: 0 ∈ {0} → true",
          body:
            "For `[1, 0]`: is 0 in `closure[1] = {0}`? Yes → **true**. The answer is `[false, true]`.\n\nCost: n closures, each one DFS of `O(n + p)`, then every query is O(1) - `O(n · (n + p) + q)` is the best of the three when the graph is sparse.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "closure",
              entries: [
                { key: "0", value: "{}" },
                { key: "1", value: "{0}", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[false, true]", sub: "O(n · (n + p) + q) time" },
          ],
        },
      ],
    },
  ],
};
