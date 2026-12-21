import type { Lesson } from "../../lib/types";

export const evaluateDivision: Lesson = {
  question: 399,
  statement:
    "You are given `equations` and `values`, where `equations[i] = [A, B]` means `A / B = values[i]`. Each query `[C, D]` asks for `C / D`: return `-1.0` when the ratio cannot be determined. The equations are consistent, so no cycle ever contradicts another.",
  example: {
    input:
      'equations = [["a","b"],["b","c"]], values = [2.0,3.0], queries = [["a","c"],["b","a"],["a","e"],["a","a"],["x","x"]]',
    output: "[6.00000, 0.50000, -1.00000, 1.00000, -1.00000]",
    explanation:
      "a/b = 2 and b/c = 3, so a/c = 2 × 3 = 6; b/a = 1/2 = 0.5; e and x never appear; a/a = 1.",
  },
  tags: ["Graph", "DFS", "Union Find"],
  approaches: [
    {
      id: "dfs-per-query",
      name: "DFS per query",
      tagline: "Model the ratios as a weighted graph and walk it for every query.",
      time: "O(q · (V + E))",
      space: "O(V + E)",
      pseudocode: [
        "build graph: a → b = v, b → a = 1/v",
        "for each query (src, dst):",
        "    if src or dst missing: append -1",
        "    else: append dfs(src, dst, seen=∅)",
        "dfs(x, target):",
        "    if x == target: return 1",
        "    for (nxt, w) in graph[x]:",
        "        got = dfs(nxt, target)",
        "        if got != -1: return w * got",
        "    return -1",
      ],
      code: `def calc_equation(equations, values, queries):
    graph = {}
    for (a, b), v in zip(equations, values):
        graph.setdefault(a, {})[b] = v
        graph.setdefault(b, {})[a] = 1.0 / v
    def dfs(src, dst, seen):
        if src not in graph or dst not in graph:
            return -1.0
        if src == dst:
            return 1.0
        seen.add(src)
        for nxt, w in graph[src].items():
            if nxt in seen:
                continue
            got = dfs(nxt, dst, seen)
            if got != -1.0:
                return w * got
        return -1.0
    return [dfs(a, b, set()) for a, b in queries]`,
      steps: [
        {
          title: "Build the ratio graph",
          body:
            "A ratio is a directed edge: `a / b = v` means walking `a → b` multiplies by `v`, and walking back `b → a` multiplies by `1 / v`.\n\nSo each equation becomes two edges (lines 4 and 5). The inverse weights are computed right away: `1 / 2.0 = 0.5` and `1 / 3.0 ≈ 0.333`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "graph (node → neighbours)",
              entries: [
                { key: "a", value: "→ b : 2.0" },
                { key: "b", value: "→ a : 0.5 · → c : 3.0" },
                { key: "c", value: "→ b : 0.333" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nodes", value: "a, b, c" },
                { name: "directed edges", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Query a/c: descend a → b",
          body:
            "For the first query `src = a`, `dst = c`. Neither is missing and they differ, so the base cases do not fire: `seen = {a}` and we enter a's neighbour loop.\n\nThe only edge out of `a` is `a → b` with weight `2.0` - that weight will multiply whatever the recursive call returns.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "a → c · seen = {a}", state: "active" }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "a", value: "→ b : 2.0", state: "active" },
                { key: "b", value: "→ a : 0.5 · → c : 3.0" },
                { key: "c", value: "→ b : 0.333" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "b" }, { name: "w", value: "2.0", state: "active" }] },
          ],
        },
        {
          title: "From b: skip a, take b → c",
          body:
            "Inside `dfs(b, c)` the neighbours of `b` are `a` (weight `0.5`) and `c` (weight `3.0`). `a` is already in `seen`, so line 13 skips it.\n\nNext is `c` with `w = 3.0`. Remember that weight - it is the multiplier on the way back up.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "b → c · seen = {a, b}", state: "active" },
                { name: "dfs", args: "a → c", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "a", value: "→ b : 2.0", state: "muted" },
                { key: "b", value: "→ a : 0.5 (seen) · → c : 3.0", state: "active" },
                { key: "c", value: "→ b : 0.333" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "c" }, { name: "w", value: "3.0", state: "active" }] },
          ],
        },
        {
          title: "Base case: c == c → 1.0",
          body:
            "The recursion reaches `dfs(c, c)`. Here `src == dst`, so instead of walking further it returns `1.0` - the ratio of a thing to itself.\n\nThat `1.0` is the seed the waiting frames will multiply.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "c → c · base case", state: "returning" },
                { name: "dfs", args: "b → c", state: "waiting" },
                { name: "dfs", args: "a → c", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1.0", state: "found" }] },
          ],
        },
        {
          title: "Unwind b: 3.0 × 1.0 = 3.0",
          body:
            "Back in `dfs(b, c)`, `got = 1.0`. Because it is not `-1.0`, the frame returns `w * got`.\n\nFirst the multiplication: `3.0 × 1.0 = 3.0`, which is exactly `b / c`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "3.0",
              op: "×",
              right: "1.0",
              result: "3.0",
              verdict: "match",
              verdictText: "b / c = 3.0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "b → c", state: "returning" },
                { name: "dfs", args: "a → c", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind a: 2.0 × 3.0 = 6.0",
          body:
            "Back in `dfs(a, c)`, `got = 3.0`, so it returns `2.0 × 3.0 = 6.0`.\n\nSanity check: `a / c = (a / b) · (b / c) = 2 · 3 = 6`. The first query is answered.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "2.0",
              op: "×",
              right: "3.0",
              result: "6.0",
              verdict: "match",
              verdictText: "a / c = 6.0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "a → c", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "answers", value: "[6.0]", state: "found" }] },
          ],
        },
        {
          title: "Query b/a: 0.5 × 1.0 = 0.5",
          body:
            "The next query is `b / a`. `b`'s first edge is `b → a` with weight `0.5`, and the recursion hits `dfs(a, a)`, which returns `1.0` immediately.\n\nSo the answer is `0.5 × 1.0 = 0.5` - the inverse of the stored `a / b = 2.0`, exactly as expected.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "0.5",
              op: "×",
              right: "1.0",
              result: "0.5",
              verdict: "match",
              verdictText: "b / a = 0.5",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "a → a · returned 1.0", state: "done" },
                { name: "dfs", args: "b → a · w = 0.5", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Query a/e: e is not in the graph",
          body:
            "`e` never appeared in any equation, so `dst not in graph` is true and the function returns `-1.0` before any recursion.\n\nThat is the convention for “cannot be determined”.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "a", value: "→ b : 2.0" },
                { key: "b", value: "→ a : 0.5 · → c : 3.0" },
                { key: "c", value: "→ b : 0.333" },
                { key: "e", value: "not in graph", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "src", value: "a" },
                { name: "dst", value: "e", state: "muted" },
                { name: "answers", value: "[6.0, 0.5, -1.0]" },
              ],
            },
          ],
        },
        {
          title: "Query a/a: src == dst → 1.0",
          body:
            "Both endpoints are known and equal, so the base case at line 9 returns `1.0`. No edges are walked at all.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "src", value: "a" },
                { name: "dst", value: "a" },
                { name: "answers", value: "[6.0, 0.5, -1.0, 1.0]" },
              ],
            },
          ],
        },
        {
          title: "Query x/x: unknown wins over equal",
          body:
            "Here `src == dst` too - but `x` is not in the graph, and the missing check on line 7 runs *before* the equality check. So the answer is `-1.0`, not `1.0`.\n\nThe order of the two base cases matters.",
          pseudoLine: 3,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Check the graph first",
            text: "LeetCode expects -1.0 for x/x when x never appears; only known variables get 1.0 for a/a.",
          },
          visual: [
            {
              kind: "hash",
              label: "results",
              entries: [
                { key: "a / c", value: "6.0", state: "found" },
                { key: "b / a", value: "0.5", state: "found" },
                { key: "a / e", value: "-1.0", state: "muted" },
                { key: "a / a", value: "1.0", state: "found" },
                { key: "x / x", value: "-1.0", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[6.0, 0.5, -1.0, 1.0, -1.0]",
              sub: "one answer per query",
            },
          ],
        },
      ],
    },
    {
      id: "floyd-warshall",
      name: "Floyd–Warshall",
      tagline: "Precompute every ratio at once: let each node take a turn as the middle of a path.",
      time: "O(V³ + q)",
      space: "O(V²)",
      pseudocode: [
        "nodes = every variable in equations",
        "ratio[i, j] = direct ratio (v or 1/v)",
        "ratio[x, x] = 1 for every node x",
        "for k in nodes:              # k = middle node",
        "    for i in nodes:",
        "        for j in nodes:",
        "            if i→k and k→j are known:",
        "                ratio[i, j] = ratio[i, k] * ratio[k, j]",
        "answer queries: ratio.get((src, dst), -1)",
      ],
      code: `def calc_equation(equations, values, queries):
    nodes, ratio = set(), {}
    for (a, b), v in zip(equations, values):
        nodes.update([a, b])
        ratio[a, b], ratio[b, a] = v, 1.0 / v
    for x in nodes:
        ratio[x, x] = 1.0
    for k in nodes:
        for i in nodes:
            for j in nodes:
                if (i, k) in ratio and (k, j) in ratio:
                    ratio[i, j] = ratio[i, k] * ratio[k, j]
    return [ratio.get((a, b), -1.0) for a, b in queries]`,
      steps: [
        {
          title: "Seed the direct ratios",
          body:
            "Start with only what the equations state outright: `a / b = 2.0` and `b / c = 3.0`, plus each inverse. Unknown pairs are simply absent from the dictionary.\n\nThe key is an `(i, j)` pair, the value is the best known ratio `i / j`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "ratio",
              entries: [
                { key: "(a, b)", value: "2.0" },
                { key: "(b, a)", value: "0.5" },
                { key: "(b, c)", value: "3.0" },
                { key: "(c, b)", value: "0.333" },
              ],
            },
            { kind: "vars", items: [{ name: "nodes", value: "a, b, c" }] },
          ],
        },
        {
          title: "Every node equals itself",
          body:
            "Set `ratio[x, x] = 1.0` for every variable. These entries let a query like `a/a` succeed, and they keep multiplications through a node correct (`i/k · k/i = 1`).\n\nEverything else is still unknown (`?`).",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "ratio[i][j]",
              rows: [
                ["i\\j", "a", "b", "c"],
                ["a", "1", "2", "?"],
                ["b", "0.5", "1", "3"],
                ["c", "?", "0.333", "1"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "? = unknown ratio",
            },
          ],
        },
        {
          title: "k = a: b → a → b gives 1.0",
          body:
            "Now allow paths that stop at `a`. For every pair `i, j` check whether both `i → a` and `a → j` are known, then multiply them.\n\nExample `i = b, j = b`: `0.5 × 2.0 = 1.0`. That value is already stored, so nothing changes - but this is the same computation that creates new entries later.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "ratio[i][j]",
              rows: [
                ["i\\j", "a", "b", "c"],
                ["a", "1", "2", "?"],
                ["b", "0.5", "1", "3"],
                ["c", "?", "0.333", "1"],
              ],
              states: { "2,1": "active", "1,2": "compare" },
            },
            {
              kind: "calc",
              left: "0.5",
              op: "×",
              right: "2.0",
              result: "1.0",
              verdictText: "already known → no change",
            },
          ],
        },
        {
          title: "k = b: a → b → c = 6.0",
          body:
            "With `b` as the middle node, a path from `a` to `c` finally exists: `a / b = 2.0` and `b / c = 3.0`.\n\nMultiply them: `2.0 × 3.0 = 6.0`, and store `ratio[a, c]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "ratio[i][j]",
              rows: [
                ["i\\j", "a", "b", "c"],
                ["a", "1", "2", "6"],
                ["b", "0.5", "1", "3"],
                ["c", "?", "0.333", "1"],
              ],
              states: { "1,2": "active", "2,3": "compare", "1,3": "found" },
            },
            {
              kind: "calc",
              left: "2.0",
              op: "×",
              right: "3.0",
              result: "6.0",
              verdict: "match",
              verdictText: "new ratio a / c",
            },
          ],
        },
        {
          title: "k = b: c → b → a = 0.167",
          body:
            "The same middle node gives the inverse pair: `c / b = 0.333` and `b / a = 0.5`.\n\n`0.333 × 0.5 = 0.167`. Note that `6.0 × 0.167 ≈ 1`: the two directions are consistent.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "ratio[i][j]",
              rows: [
                ["i\\j", "a", "b", "c"],
                ["a", "1", "2", "6"],
                ["b", "0.5", "1", "3"],
                ["c", "0.167", "0.333", "1"],
              ],
              states: { "3,2": "active", "2,1": "compare", "3,1": "found" },
            },
            {
              kind: "calc",
              left: "0.333",
              op: "×",
              right: "0.5",
              result: "0.167",
              verdict: "match",
              verdictText: "new ratio c / a",
            },
          ],
        },
        {
          title: "k = c: a → c → b = 2.0",
          body:
            "Last middle node. For `i = a, j = b`: `6.0 × 0.333 = 2.0`, which is exactly the stored `a / b`. A path through `c` found nothing better - the table is now closed under multiplication.\n\nEvery entry equals the true ratio, or stays unknown.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "ratio[i][j]",
              rows: [
                ["i\\j", "a", "b", "c"],
                ["a", "1", "2", "6"],
                ["b", "0.5", "1", "3"],
                ["c", "0.167", "0.333", "1"],
              ],
              states: { "1,3": "active", "3,2": "compare", "1,2": "compare" },
            },
            {
              kind: "calc",
              left: "6.0",
              op: "×",
              right: "0.333",
              result: "2.0",
              verdictText: "already known → no change",
            },
          ],
        },
        {
          title: "Read each query off the matrix",
          body:
            "A query is one dictionary lookup: `ratio.get((src, dst), -1.0)`. Known pairs return their ratio; anything involving `e` or `x` was never added, so it falls back to `-1.0`.\n\nOne O(V³) preprocessing pass answers every query in O(1).",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "queries → answers",
              entries: [
                { key: "a / c", value: "6.0", state: "found" },
                { key: "b / a", value: "0.5", state: "found" },
                { key: "a / e", value: "-1.0", state: "muted" },
                { key: "a / a", value: "1.0", state: "found" },
                { key: "x / x", value: "-1.0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[6.0, 0.5, -1.0, 1.0, -1.0]" },
          ],
        },
      ],
    },
    {
      id: "weighted-union-find",
      name: "Weighted union-find",
      tagline: "Each variable stores its ratio to a parent; path compression keeps that ratio honest.",
      time: "O((E + q) · α(V))",
      space: "O(V)",
      pseudocode: [
        "parent[x] = x, weight[x] = 1  # weight = x / root",
        "find(x): compress the path to the root",
        "for each equation a/b = v:",
        "    ra, rb = find(a), find(b)",
        "    if ra != rb: parent[ra] = rb",
        "        weight[ra] = v * weight[b] / weight[a]",
        "for each query a/b:",
        "    if a or b unknown: answer -1",
        "    elif find(a) != find(b): answer -1",
        "    else: answer weight[a] / weight[b]",
      ],
      code: `def calc_equation(equations, values, queries):
    parent, weight = {}, {}
    def find(x):
        if x not in parent:
            parent[x], weight[x] = x, 1.0
        elif parent[x] != x:
            p = parent[x]
            parent[x] = find(p)
            weight[x] *= weight[p]
        return parent[x]
    for (a, b), v in zip(equations, values):
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            weight[ra] = v * weight[b] / weight[a]
    def query(a, b):
        if a not in parent or b not in parent:
            return -1.0
        if find(a) != find(b):
            return -1.0
        return weight[a] / weight[b]
    return [query(a, b) for a, b in queries]`,
      steps: [
        {
          title: "find(a): a is its own root",
          body:
            "Each variable points at a parent, and `weight[x]` stores `x / parent[x]`. A variable never seen before gets `parent[x] = x` and `weight[x] = 1.0`.\n\nFor the first equation, `find(a)` creates `a` as a root.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "parent · weight",
              entries: [{ key: "a", value: "parent a · w 1.0", state: "new" }],
            },
          ],
        },
        {
          title: "Union a/b = 2.0: weight[a] = 2.0",
          body:
            "`find(b)` creates `b` the same way, so the roots differ and `a` is attached under `b`. The weight must keep `a / b = v` true: `a / b = weight[a] · ra / (weight[b] · rb)`, so attaching `ra` under `rb` needs `weight[ra] = v · weight[b] / weight[a]`.\n\nCompute it: `2.0 × 1.0 / 1.0 = 2.0`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "2.0 × 1.0",
              op: "÷",
              right: "1.0",
              result: "2.0",
              verdict: "match",
              verdictText: "a / b = 2.0",
            },
            {
              kind: "hash",
              label: "parent · weight",
              entries: [
                { key: "a", value: "parent b · w 2.0", state: "new" },
                { key: "b", value: "parent b · w 1.0" },
              ],
            },
          ],
        },
        {
          title: "Union b/c = 3.0: weight[b] = 3.0",
          body:
            "Second equation. `find(b)` returns `b` (still a root) and `find(c)` creates `c`. Attach `b` under `c` with `weight[b] = 3.0 × 1.0 / 1.0 = 3.0`.\n\nNow the chain is `a → b → c`, so `a`'s stored weight only describes the first hop - exactly what path compression will fix.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "3.0 × 1.0",
              op: "÷",
              right: "1.0",
              result: "3.0",
              verdict: "match",
              verdictText: "b / c = 3.0",
            },
            {
              kind: "hash",
              label: "parent · weight",
              entries: [
                { key: "a", value: "parent b · w 2.0" },
                { key: "b", value: "parent c · w 3.0", state: "new" },
                { key: "c", value: "parent c · w 1.0" },
              ],
            },
          ],
        },
        {
          title: "Query a/c: find(a) climbs to b",
          body:
            "To answer `a / c`, both variables must be measured against the **same** root. `find(a)` sees `parent[a] = b ≠ a`, so it remembers `p = b` and recurses on `b` first.\n\nNo multiplication yet - the chain has to reach a root.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "x", value: "a" },
                { name: "p", value: "b" },
                { name: "weight[a]", value: "2.0" },
              ],
            },
            {
              kind: "hash",
              label: "parent · weight",
              entries: [
                { key: "a", value: "parent b · w 2.0", state: "active" },
                { key: "b", value: "parent c · w 3.0" },
                { key: "c", value: "parent c · w 1.0" },
              ],
            },
          ],
        },
        {
          title: "find(b): weight[b] = 3.0 × 1.0",
          body:
            "`b`'s parent is `c`, whose parent is itself - the root. So the recursion stops, and on the way back `weight[b]` is corrected from `b / c` to `b / root`: `3.0 × 1.0 = 3.0`.\n\n`weight[c] = 1.0` because `c` is the root.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3.0",
              op: "×",
              right: "1.0",
              result: "3.0",
              verdictText: "b / c after compression",
            },
            {
              kind: "hash",
              label: "parent · weight",
              entries: [
                { key: "a", value: "parent b · w 2.0" },
                { key: "b", value: "parent c · w 3.0", state: "active" },
                { key: "c", value: "parent c · w 1.0" },
              ],
            },
          ],
        },
        {
          title: "Back at a: weight[a] = 2.0 × 3.0 = 6.0",
          body:
            "The first frame finishes: `weight[a] *= weight[b]` → `2.0 × 3.0 = 6.0`, and `parent[a]` is set straight to `c`.\n\nThe invariant is restored: `weight[a] = a / c`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2.0",
              op: "×",
              right: "3.0",
              result: "6.0",
              verdict: "match",
              verdictText: "a / c = 6.0",
            },
            {
              kind: "hash",
              label: "parent · weight",
              entries: [
                { key: "a", value: "parent c · w 6.0", state: "found" },
                { key: "b", value: "parent c · w 3.0" },
                { key: "c", value: "parent c · w 1.0" },
              ],
            },
          ],
        },
        {
          title: "Answer a/c: 6.0 / 1.0 = 6.0",
          body:
            "Both `find` calls now return `c`, so the query divides the compressed weights: `weight[a] / weight[c] = 6.0 / 1.0 = 6.0`.\n\nThat is `(a/c) / (c/c) = a/c`.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "6.0",
              op: "÷",
              right: "1.0",
              result: "6.0",
              verdict: "match",
              verdictText: "a / c = 6.0",
            },
            { kind: "vars", items: [{ name: "answers", value: "[6.0]", state: "found" }] },
          ],
        },
        {
          title: "Answer b/a: 3.0 / 6.0 = 0.5",
          body:
            "Next query. `b` and `a` share the root `c`, so divide their weights: `3.0 / 6.0 = 0.5`.\n\nConsistency check: `a / b = 6.0 / 3.0 = 2.0`, the original value.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "3.0",
              op: "÷",
              right: "6.0",
              result: "0.5",
              verdict: "match",
              verdictText: "b / a = 0.5",
            },
            { kind: "vars", items: [{ name: "answers", value: "[6.0, 0.5]" }] },
          ],
        },
        {
          title: "a/e: e was never seen → -1.0",
          body:
            "`e` is not a key in `parent`, so the query returns `-1.0` immediately - there is no root to compare against.\n\nNo recursion, no division.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "parent · weight",
              entries: [
                { key: "a", value: "parent c · w 6.0" },
                { key: "b", value: "parent c · w 3.0" },
                { key: "c", value: "parent c · w 1.0" },
                { key: "e", value: "not in parent", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "answers", value: "[6.0, 0.5, -1.0]" }] },
          ],
        },
        {
          title: "a/a: same root → 6.0 / 6.0 = 1.0",
          body:
            "A variable always shares a root with itself, so `find(a) == find(a)` and the answer is `weight[a] / weight[a] = 6.0 / 6.0 = 1.0`.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "6.0",
              op: "÷",
              right: "6.0",
              result: "1.0",
              verdict: "match",
              verdictText: "a / a = 1.0",
            },
            { kind: "vars", items: [{ name: "answers", value: "[6.0, 0.5, -1.0, 1.0]" }] },
          ],
        },
        {
          title: "x/x: unknown again → -1.0",
          body:
            "Same trap as in the DFS version: `x == x`, but `x` is not in `parent`, and the unknown check comes first. The answer is `-1.0`.\n\nEach equation and each query costs almost O(1) - this is the fastest approach here.",
          pseudoLine: 8,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why weights work",
            text: "weight[x] always means x divided by its root; compression keeps that meaning while flattening the tree.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[6.0, 0.5, -1.0, 1.0, -1.0]",
              sub: "O((E + q) α(V)) time · O(V) space",
            },
          ],
        },
      ],
    },
  ],
};
