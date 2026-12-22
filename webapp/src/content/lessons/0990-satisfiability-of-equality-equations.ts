import type { Lesson } from "../../lib/types";

const EQUATIONS = ["a==b", "b!=c", "c==a"];

const REACH_IDENTITY = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

const REACH_ALL = [
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
];

export const satisfiabilityOfEqualityEquations: Lesson = {
  question: 990,
  statement:
    "You are given an array of strings `equations`, each exactly 4 characters long and shaped like `\"x==y\"` or `\"x!=y\"`, where `x` and `y` are single lowercase letters. Return `true` if you can assign integer values to the letters so that every equation holds, and `false` otherwise.",
  example: {
    input: 'equations = ["a==b","b!=c","c==a"]',
    output: "false",
    explanation:
      "a == b and c == a force a, b and c to share one value, but b != c forbids that. With [\"b==a\",\"a==b\"] the answer would be true.",
  },
  tags: ["Array", "String", "Graph", "Union Find"],
  approaches: [
    {
      id: "transitive-closure",
      name: "Transitive closure",
      tagline: "Treat == as an edge, then let Floyd-Warshall fill in every equality that is implied.",
      time: "O(26³ + n)",
      space: "O(26²)",
      pseudocode: [
        "reach = 26x26 identity     # reach[i][j]: i can be forced equal to j",
        "for eq in equations:",
        "    if eq[1] == '=':",
        "        reach[x][y] = reach[y][x] = True",
        "for k in range(26):         # Floyd-Warshall closure",
        "    for i in range(26):",
        "        for j in range(26):",
        "            reach[i][j] |= reach[i][k] and reach[k][j]",
        "for eq in equations:",
        "    if eq[1] == '!' and reach[x][y]:",
        "        return False",
        "return True",
      ],
      code: `def equations_possible(equations):
    reach = [[i == j for j in range(26)] for i in range(26)]
    for eq in equations:
        if eq[1] == '=':
            x, y = ord(eq[0]) - 97, ord(eq[3]) - 97
            reach[x][y] = reach[y][x] = True
    for k in range(26):
        for i in range(26):
            for j in range(26):
                reach[i][j] |= reach[i][k] and reach[k][j]
    for eq in equations:
        if eq[1] == '!' and reach[ord(eq[0]) - 97][ord(eq[3]) - 97]:
            return False
    return True`,
      steps: [
        {
          title: "Start: every letter equals itself",
          body:
            "`reach[i][j]` answers one question: can the equalities force letter i to be the same as letter j? Initially only the diagonal is true - a letter always equals itself.\n\nThe table in the code is 26×26, but only the letters that actually appear are shown: a, b and c.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "equations", values: EQUATIONS },
            { kind: "matrix", label: "reach", rows: REACH_IDENTITY, caption: "row / column order: a, b, c" },
            { kind: "vars", items: [{ name: "letters", value: "a, b, c" }] },
          ],
        },
        {
          title: "a==b: mark both directions",
          body:
            "The first equation is an equality, so a and b must share a value. Reachability is symmetric: `reach[a][b]` and `reach[b][a]` are set together.\n\nBoth new cells light up in the table - nothing is decided yet, we only record the fact.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "active" },
            },
            {
              kind: "matrix",
              label: "reach",
              rows: REACH_IDENTITY,
              states: { "0,1": "active", "1,0": "active" },
              caption: "row / column order: a, b, c",
            },
            { kind: "vars", items: [{ name: "x, y", value: "a, b" }] },
          ],
        },
        {
          title: "c==a: mark both directions",
          body:
            "Same rule for `c==a`: `reach[c][a] = reach[a][c] = True`.\n\nNow a is linked to b and to c, but the table still does not know that b and c are linked to each other.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "matrix",
              label: "reach",
              rows: REACH_IDENTITY,
              states: {
                "0,1": "found",
                "1,0": "found",
                "2,0": "active",
                "0,2": "active",
              },
              caption: "row / column order: a, b, c",
            },
            { kind: "vars", items: [{ name: "x, y", value: "c, a" }] },
          ],
        },
        {
          title: "Closure: c→a plus a→b",
          body:
            "Direct entries are not the whole truth. Floyd-Warshall tries every middle letter k: if i reaches k and k reaches j, then i must reach j.\n\nTake k = a, i = c, j = b. Compute first: `reach[c][a]` is True and `reach[a][b]` is True, so their combination is True. The table update happens in the next panel.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "reach",
              rows: REACH_IDENTITY,
              states: { "2,0": "compare", "0,1": "compare" },
              caption: "k = a · i = c · j = b",
            },
            {
              kind: "vars",
              items: [
                { name: "reach[c][a]", value: "True" },
                { name: "reach[a][b]", value: "True" },
                { name: "⇒ reach[c][b]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Fill reach[c][b] and reach[b][c]",
          body:
            "The closure writes the implied equality into the table: `reach[c][b] = True`, and by symmetry `reach[b][c] = True`.\n\nAfter all 26 middles are tried, the table holds every equality the equations force, directly or through a chain.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "reach",
              rows: REACH_ALL,
              states: { "2,1": "found", "1,2": "found" },
              caption: "a, b, c are now one equality class",
            },
          ],
        },
        {
          title: "Check b!=c: read reach[b][c]",
          body:
            "Now the inequality pass. For `b!=c` the question is whether equality between b and c is already forced. The lookup `reach[b][c]` returns `True`.\n\nThat is the computation - the verdict comes next.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            {
              kind: "matrix",
              label: "reach",
              rows: REACH_ALL,
              states: { "1,2": "compare" },
              caption: "row / column order: a, b, c",
            },
            { kind: "vars", items: [{ name: "reach[b][c]", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Contradiction → return False",
          body:
            "b and c are forced equal, yet the equation says they differ. No assignment satisfies both, so return `False`.\n\nHad no inequality lived inside one equality class (like [\"b==a\",\"a==b\"]), the loop would finish and `return True` would run instead.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "False", sub: "b != c but b and c are forced equal" },
          ],
        },
      ],
    },
    {
      id: "graph-coloring",
      name: "Graph coloring",
      tagline: "Flood fill each equality component once, then every inequality is just a color comparison.",
      time: "O(n + 26)",
      space: "O(26)",
      pseudocode: [
        "graph = adjacency lists from the == equations",
        "for eq in equations:",
        "    if eq[1] == '=':",
        "        add both directions eq[0] <-> eq[3]",
        "color = {}",
        "for start in graph:",
        "    if start already colored: continue",
        "    color[start] = start",
        "    stack = [start]",
        "    while stack:",
        "        node = stack.pop()",
        "        for nei in graph[node]:",
        "            if nei not colored:",
        "                color[nei] = start",
        "                stack.append(nei)",
        "for eq in equations:",
        "    if eq[1] == '!' and color[x] == color[y]:",
        "        return False",
        "return True",
      ],
      code: `def equations_possible(equations):
    graph = {}
    for eq in equations:
        if eq[1] == '=':
            graph.setdefault(eq[0], []).append(eq[3])
            graph.setdefault(eq[3], []).append(eq[0])
    color = {}
    for start in graph:
        if start in color:
            continue
        color[start] = start
        stack = [start]
        while stack:
            node = stack.pop()
            for nei in graph[node]:
                if nei not in color:
                    color[nei] = start
                    stack.append(nei)
    for eq in equations:
        if eq[1] == '!' and color.get(eq[0], eq[0]) == color.get(eq[3], eq[3]):
            return False
    return True`,
      steps: [
        {
          title: "Build the equality graph",
          body:
            "Instead of a 26×26 table, store only the edges that `==` equations create. `graph[a]` will list every letter that a must equal.\n\nStart empty and read the equations one at a time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "equations", values: EQUATIONS },
            { kind: "hash", label: "graph", entries: [], emptyHint: "no edges yet" },
          ],
        },
        {
          title: "a==b adds a↔b",
          body:
            "Equality is symmetric, so one equation adds two directed edges: `a → b` and `b → a`.\n\nThe graph grows with both directions, which is what lets a flood fill walk freely in either direction.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "a", value: "→ b", state: "new" },
                { key: "b", value: "→ a", state: "new" },
              ],
            },
          ],
        },
        {
          title: "c==a adds c↔a",
          body:
            "The third equation adds `c → a` and `a → c`. The adjacency list of a now reads `b, c`.\n\nNotice that b and c only meet through a - that is exactly what a connected component captures.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "a", value: "→ b, c", state: "new" },
                { key: "b", value: "→ a" },
                { key: "c", value: "→ a", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Open a component at a",
          body:
            "Now label components. The first uncolored start is a, so `color[a] = a` and a is pushed on the stack.\n\nEvery letter that the flood reaches from here gets the same color - one color per equality class.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "color", entries: [{ key: "a", value: "a", state: "new" }] },
            { kind: "stack", label: "stack", items: [{ value: "a" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop a: color b and c",
          body:
            "Pop a and scan `graph[a] = [b, c]`. Compute the situation first: b is uncolored and c is uncolored, so both qualify.\n\nAssign `color[b] = a` and `color[c] = a`, then push them. The whole component is now labeled with a single color.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "graph[a]",
              entries: [
                { key: "b", value: "uncolored → color b", state: "active" },
                { key: "c", value: "uncolored → color c", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "a", value: "a" },
                { key: "b", value: "a", state: "new" },
                { key: "c", value: "a", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b and c are already colored → skip",
          body:
            "The outer loop still visits b and c as possible starts, but `b in color` and `c in color` are true, so both are skipped with `continue`.\n\nOne flood fill covered all three letters - no second component is opened.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "b in color", value: "True → skip" }, { name: "c in color", value: "True → skip" }] },
          ],
        },
        {
          title: "Check b!=c: compare colors",
          body:
            "For every inequality, look up both colors: `color[b] = a` and `color[c] = a`.\n\nThe two values are equal, which means the equalities force b == c. An uncolored letter falls back to itself, so `a!=a` would be caught as well.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            {
              kind: "hash",
              label: "color",
              entries: [
                { key: "a", value: "a" },
                { key: "b", value: "a", state: "found" },
                { key: "c", value: "a", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "color[b] == color[c]", value: "a == a → True", state: "found" }] },
          ],
        },
        {
          title: "Same color → return False",
          body:
            "An inequality inside one color class is a contradiction, so return `False`.\n\nIf every `!=` connected two different colors, the final `return True` would report a satisfiable system.",
          pseudoLine: 18,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "False", sub: "b != c but color[b] == color[c]" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Merge every == pair first, then reject any != pair whose letters share a root.",
      time: "O(n · α(26)) ≈ O(n)",
      space: "O(26)",
      pseudocode: [
        "parent = list(range(26))",
        "def find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]   # path halving",
        "        x = parent[x]",
        "    return x",
        "for eq in equations:                  # pass 1: equalities",
        "    if eq[1] == '=':",
        "        rx, ry = find(x), find(y)",
        "        parent[rx] = ry",
        "for eq in equations:                  # pass 2: inequalities",
        "    if eq[1] == '!':",
        "        rx, ry = find(x), find(y)",
        "        if rx == ry:",
        "            return False",
        "return True",
      ],
      code: `def equations_possible(equations):
    parent = list(range(26))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for eq in equations:
        if eq[1] == '=':
            rx, ry = find(ord(eq[0]) - 97), find(ord(eq[3]) - 97)
            parent[rx] = ry

    for eq in equations:
        if eq[1] == '!':
            rx, ry = find(ord(eq[0]) - 97), find(ord(eq[3]) - 97)
            if rx == ry:
                return False
    return True`,
      steps: [
        {
          title: "Every letter is its own root",
          body:
            "`parent[x]` points from a letter toward its representative. At the start `parent[x] = x`, so each of the 26 letters is a one-element set.\n\nOnly a, b and c are shown; the cells are labeled with letters and their values are parents.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: ["a", "b", "c"],
              indexLabels: ["a", "b", "c"],
              caption: "index = letter · value = its parent",
            },
          ],
        },
        {
          title: "a==b: compute find(a) and find(b)",
          body:
            "The first pass only looks at equalities. Before merging anything, resolve both roots: `find(a)` walks `parent[a] = a` and stops at a; `find(b)` stops at b.\n\nTwo different roots - the merge decision comes next.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: ["a", "b", "c"],
              indexLabels: ["a", "b", "c"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "x", index: 0 },
                { name: "y", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "rx = find(a)", value: "a" }, { name: "ry = find(b)", value: "b" }] },
          ],
        },
        {
          title: "Roots differ → parent[a] = b",
          body:
            "`a ≠ b`, so the sets are distinct and must be merged: `parent[rx] = ry` makes a point at b. The two sets become one, with root b.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: ["b", "b", "c"],
              indexLabels: ["a", "b", "c"],
              states: { 0: "found", 1: "found" },
              caption: "a now points at root b",
            },
            { kind: "vars", items: [{ name: "merge", value: "a → b", state: "found" }] },
          ],
        },
        {
          title: "b!=c: skipped in pass 1",
          body:
            "The next equation is an inequality, and pass 1 guards with `if eq[1] == '='`. It is simply ignored here - inequalities are checked only after all equalities have been merged.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "visited", 1: "muted" },
            },
            {
              kind: "array",
              label: "parent",
              values: ["b", "b", "c"],
              indexLabels: ["a", "b", "c"],
              caption: "unchanged",
            },
          ],
        },
        {
          title: "c==a: compute find(c) and find(a)",
          body:
            "Resolve both roots: `find(c)` stops immediately at c. `find(a)` reads `parent[a] = b`, then `parent[b] = b` - so the root of a is b.\n\nCompare the computed roots: c vs b, still different.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "parent",
              values: ["b", "b", "c"],
              indexLabels: ["a", "b", "c"],
              states: { 0: "visited", 1: "compare", 2: "compare" },
              pointers: [
                { name: "x", index: 2 },
                { name: "y", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "rx = find(c)", value: "c" }, { name: "ry = find(a)", value: "b" }] },
          ],
        },
        {
          title: "Roots differ → parent[c] = b",
          body:
            "`c ≠ b`, so merge again: `parent[c] = b`. Now a, b and c all walk up to the same root b - one equivalence class.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: ["b", "b", "b"],
              indexLabels: ["a", "b", "c"],
              states: { 2: "found", 1: "found" },
              caption: "every letter now reaches root b",
            },
          ],
        },
        {
          title: "Pass 2 · b!=c: compute roots",
          body:
            "Second pass, inequalities only. Resolve both sides: `find(b) = b` and `find(c)`: `parent[c] = b`, and `parent[b] = b`, so the root is b.\n\nBoth computations are done - the roots are equal.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "equations",
              values: EQUATIONS,
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            {
              kind: "array",
              label: "parent",
              values: ["b", "b", "b"],
              indexLabels: ["a", "b", "c"],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "x", index: 1 },
                { name: "y", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "rx = find(b)", value: "b" }, { name: "ry = find(c)", value: "b" }] },
          ],
        },
        {
          title: "Equal roots → return False",
          body:
            "`rx == ry` means b and c are already forced equal, contradicting `b!=c`. Return `False`.\n\nUnion-Find answers the same question as the closure table, but touches only the letters that appear - nearly linear instead of 26³.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "False", sub: "b != c but find(b) == find(c)" },
          ],
        },
      ],
    },
  ],
};
