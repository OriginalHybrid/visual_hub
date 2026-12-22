import type { Lesson } from "../../lib/types";

export const reorderRoutesToMakeAllPathsLeadToCityZero: Lesson = {
  question: 1466,
  statement:
    "There are `n` cities numbered `0` to `n-1`, connected by `n-1` one-way roads that form a tree. You may reorder roads - reverse their direction - and want every city to be able to reach city `0`. Return the minimum number of roads that must be reordered.",
  example: {
    input: "n = 6, connections = [[0,1],[1,3],[2,3],[4,0],[4,5]]",
    output: "3",
    explanation:
      "Reverse 0→1, 1→3 and 4→5. The roads then read 1→0, 2→3, 3→1, 4→0, 5→4 - every city points toward 0.",
  },
  tags: ["Graph", "Tree", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "walk-every-path",
      name: "Walk every city's path",
      tagline: "For each city, trace the unique route to 0 and flag every road that points the wrong way.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "adj = undirected neighbours of the tree",
        "wrong = empty set",
        "for start in 1 .. n-1:",
        "    par = {start: None}; stack = [start]",
        "    while stack and 0 not in par:",
        "        u = stack.pop()",
        "        for w in adj[u] unseen: par[w] = u; push w",
        "    u = 0",
        "    while par[u] is not None:",
        "        if road (u, par[u]) exists: wrong.add((u, par[u]))",
        "        u = par[u]",
        "return len(wrong)",
      ],
      code: `def min_reorder(n, connections):
    adj = [[] for _ in range(n)]
    for u, v in connections:
        adj[u].append(v)
        adj[v].append(u)
    wrong = set()
    for start in range(1, n):
        par, stack = {start: None}, [start]
        while stack and 0 not in par:
            u = stack.pop()
            for w in adj[u]:
                if w not in par:
                    par[w] = u
                    stack.append(w)
        u = 0
        while par[u] is not None:
            if [u, par[u]] in connections:
                wrong.add((u, par[u]))
            u = par[u]
    return len(wrong)`,
      steps: [
        {
          title: "Undirected tree, directed roads",
          body:
            "`connections` lists one-way roads, but to travel from any city toward 0 we only need the tree's shape. Store every road in both directions: `adj[0] = [1, 4]`, `adj[1] = [0, 3]`, `adj[2] = [3]`, and so on.\n\nThe original directed roads stay in `connections`, so later we can still ask whether a specific road exists.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "connections (one-way)",
              values: ["0→1", "1→3", "2→3", "4→0", "4→5"],
            },
            {
              kind: "hash",
              label: "adj (undirected)",
              entries: [
                { key: "0", value: "1, 4" },
                { key: "1", value: "0, 3" },
                { key: "2", value: "3" },
                { key: "3", value: "1, 2" },
                { key: "4", value: "0, 5" },
                { key: "5", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "start = 1: search until 0 appears",
          body:
            "For each city `start`, DFS over the undirected tree and record each city's parent in `par`. A tree has exactly one path between two cities, so the parent chain from `0` is that path.\n\nFrom 1: `par[0] = 1` (city 3 is marked too, but only 0's chain matters). The chain reads `0 → 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "start", value: "1" }] },
            {
              kind: "hash",
              label: "par (chain from 0)",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "None (start)", state: "muted" },
                { key: "3", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Road 0→1 exists → reverse it",
          body:
            "Start at `u = 0` and test the road to its parent: is `[0, 1]` in `connections`? Yes - it points away from 0, so it must be reversed. Add it to `wrong`.\n\nThen climb: `u = 1`, whose parent is `None`, so this city is finished.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "connections (one-way)",
              values: ["0→1", "1→3", "2→3", "4→0", "4→5"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "u", value: "0" },
                { name: "par[u]", value: "1" },
                { name: "test [0, 1]", value: "found → reverse", state: "found" },
              ],
            },
            { kind: "hash", label: "wrong", entries: [{ key: "0 → 1", value: "reverse", state: "new" }] },
          ],
        },
        {
          title: "start = 2: chain 0 → 1 → 3 → 2",
          body:
            "Next city: `start = 2`. The search marks `par[3] = 2`, then `par[1] = 3`, then `par[0] = 1` and stops.\n\nThe chain from 0 now has three roads - each city on it is one step farther from 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "start", value: "2" }] },
            {
              kind: "hash",
              label: "par (chain from 0)",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "3" },
                { key: "3", value: "2" },
                { key: "2", value: "None (start)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Walk back: 1→3 is also wrong",
          body:
            "Climb from 0: `[0, 1]` was already counted. At `u = 1` with parent 3, the road `[1, 3]` exists - add it to `wrong`.\n\nAt `u = 3` with parent 2, `[3, 2]` is not a road: the real road is `2→3`, which already points toward 0.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "u", value: "1" },
                { name: "par[u]", value: "3" },
                { name: "test [1, 3]", value: "found → reverse", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "wrong",
              entries: [
                { key: "0 → 1", value: "reverse" },
                { key: "1 → 3", value: "reverse", state: "new" },
              ],
            },
          ],
        },
        {
          title: "start = 4: road 4→0 is fine",
          body:
            "`start = 4` gives the chain `0 → 4`. Test `[0, 4]` against `connections`: not found - the road is `[4, 0]`, which already points at 0.\n\nNothing is added; `wrong` stays at two roads.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "u", value: "0" },
                { name: "par[u]", value: "4" },
                { name: "test [0, 4]", value: "not found", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "wrong",
              entries: [
                { key: "0 → 1", value: "reverse" },
                { key: "1 → 3", value: "reverse" },
              ],
            },
          ],
        },
        {
          title: "start = 5: 4→5 must flip",
          body:
            "The last city gives `0 → 4 → 5`. `[0, 4]` is not a road, but `[4, 5]` is - so 4→5 points away from 0 and joins `wrong`.\n\nEvery road has now been examined from both sides.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "u", value: "4" },
                { name: "par[u]", value: "5" },
                { name: "test [4, 5]", value: "found → reverse", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "wrong",
              entries: [
                { key: "0 → 1", value: "reverse" },
                { key: "1 → 3", value: "reverse" },
                { key: "4 → 5", value: "reverse", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return |wrong| = 3",
          body:
            "Reversing those three roads makes every route lead to 0: `1→0`, `3→1`, `5→4`, while `2→3` and `4→0` were already correct.\n\nCorrect, but each city re-searches the tree - O(n²) worst case. The next approach does it in one pass.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "roads to reverse",
              values: ["0→1", "1→3", "4→5"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "three roads reordered" },
          ],
        },
      ],
    },
    {
      id: "bfs-direction-cost",
      name: "BFS with direction costs",
      tagline: "Store each road with a cost: 1 if crossing it goes away from 0, 0 if it comes back. BFS from 0 and sum.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "for each road u -> v:",
        "    adj[u].append((v, 1))     # crossing with the road",
        "    adj[v].append((u, 0))     # crossing against it",
        "seen, queue, total = {0}, [0], 0",
        "while queue:",
        "    u = queue.popleft()",
        "    for v, cost in adj[u]:",
        "        if v in seen: continue",
        "        seen.add(v)",
        "        total += cost",
        "        queue.append(v)",
        "return total",
      ],
      code: `from collections import deque
def min_reorder(n, connections):
    adj = [[] for _ in range(n)]
    for u, v in connections:
        adj[u].append((v, 1))
        adj[v].append((u, 0))
    seen, q, total = {0}, deque([0]), 0
    while q:
        u = q.popleft()
        for v, cost in adj[u]:
            if v in seen:
                continue
            seen.add(v)
            total += cost
            q.append(v)
    return total`,
      steps: [
        {
          title: "Direction becomes a cost",
          body:
            "Root the tree at 0: every road must end up pointing from a child to its parent. Crossing a road from the parent side to the child side costs 1 reversal if it points that way, and 0 if it already points back.\n\nSo store road `u→v` twice - at `u` as `(v, 1)` and at `v` as `(u, 0)`. A BFS from 0 can now simply add costs.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "connections (one-way)",
              values: ["0→1", "1→3", "2→3", "4→0", "4→5"],
            },
            {
              kind: "hash",
              label: "adj (neighbour, cost)",
              entries: [
                { key: "0", value: "(1, 1), (4, 0)" },
                { key: "1", value: "(0, 0), (3, 1)" },
                { key: "2", value: "(3, 1)" },
                { key: "3", value: "(1, 0), (2, 0)" },
                { key: "4", value: "(0, 1), (5, 1)" },
                { key: "5", value: "(4, 0)" },
              ],
            },
          ],
        },
        {
          title: "Seed the BFS at city 0",
          body:
            "`seen = {0}` because we start there; the queue holds `[0]` and `total` starts at 0.\n\nBFS visits each city exactly once - when it is first discovered from its parent - so every road is crossed exactly once, in the parent-to-child direction.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "start", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[0]" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Cross 0 → 1: cost 1",
          body:
            "Pop `0`. Its first neighbour is `1` with cost `1` - the road `0→1` points away from 0, so it must be reversed. `total = 0 + 1 = 1`.\n\nCity 1 is marked seen and joins the queue.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "(1, 1), (4, 0)", state: "active" },
                { key: "1", value: "(0, 0), (3, 1)" },
                { key: "2", value: "(3, 1)" },
                { key: "3", value: "(1, 0), (2, 0)" },
                { key: "4", value: "(0, 1), (5, 1)" },
                { key: "5", value: "(4, 0)" },
              ],
            },
            {
              kind: "calc",
              label: "total += cost",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "0→1 points away → reverse",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[1]" },
                { name: "seen", value: "{0, 1}" },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cross 0 → 4: cost 0",
          body:
            "The other road from 0 leads to `4` with cost `0`: it is `4→0`, already pointing at 0. `total = 1 + 0 = 1` does not change.\n\nQueue is now `[1, 4]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "total += cost",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdictText: "4→0 already points at 0",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[1, 4]" },
                { name: "seen", value: "{0, 1, 4}" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cross 1 → 3: cost 1",
          body:
            "Pop `1`. The road to `3` is `1→3` - away from 0 - so cost `1`: `total = 1 + 1 = 2`. The road back to 0 is already seen and is skipped.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "total += cost",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "1→3 points away → reverse",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[4, 3]" },
                { name: "seen", value: "{0, 1, 4, 3}" },
                { name: "total", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cross 4 → 5: cost 1",
          body:
            "Pop `4`. Its road `4→5` also points away from 0: `total = 2 + 1 = 3`.\n\nQueue is `[3, 5]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "total += cost",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "4→5 points away → reverse",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[3, 5]" },
                { name: "seen", value: "{0, 1, 4, 3, 5}" },
                { name: "total", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Cross 3 → 2: cost 0",
          body:
            "Pop `3`. The road between 3 and 2 is `2→3`, so crossing 3→2 goes against it - cost `0`: `total = 3 + 0 = 3` stays.\n\nCity 2 was already pointing toward 0.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "total += cost",
              left: "3",
              op: "+",
              right: "0",
              result: "3",
              verdictText: "2→3 already points at 0",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[5, 2]" },
                { name: "seen", value: "{0, 1, 4, 3, 5, 2}" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Queue drains → return 3",
          body:
            "Cities 5 and 2 are popped with only already-seen neighbours, so no more cost is added.\n\nEvery city was visited once and every road crossed once: O(n) time, O(n) space.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "start", state: "muted" },
                { key: "1", value: "seen", state: "found" },
                { key: "2", value: "seen", state: "found" },
                { key: "3", value: "seen", state: "found" },
                { key: "4", value: "seen", state: "found" },
                { key: "5", value: "seen", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "dfs-direction",
      name: "DFS with direction check",
      tagline: "One recursive walk from 0: at each node check the road to its parent, then add the children's answers.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "roads = set of directed roads",
        "adj = undirected neighbours",
        "def dfs(u, parent):",
        "    count = 1 if road (parent -> u) else 0",
        "    for v in adj[u] where v != parent:",
        "        count += dfs(v, u)",
        "    return count",
        "return dfs(0, -1)",
      ],
      code: `def min_reorder(n, connections):
    roads = set(map(tuple, connections))
    adj = [[] for _ in range(n)]
    for u, v in connections:
        adj[u].append(v)
        adj[v].append(u)
    def dfs(u, parent):
        count = 1 if (parent, u) in roads else 0
        for v in adj[u]:
            if v != parent:
                count += dfs(v, u)
        return count
    return dfs(0, -1)`,
      steps: [
        {
          title: "Roads as a set, tree as adjacency",
          body:
            "Same setup, but this time the one-way roads live in a **set of tuples**, so `(parent, u) in roads` is an O(1) question: does the road point from my parent to me?\n\nThe undirected adjacency lets the DFS move in both directions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "roads (set)",
              values: ["(0,1)", "(1,3)", "(2,3)", "(4,0)", "(4,5)"],
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "1, 4" },
                { key: "1", value: "0, 3" },
                { key: "2", value: "3" },
                { key: "3", value: "1, 2" },
                { key: "4", value: "0, 5" },
                { key: "5", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Call dfs(0, -1): count = 0",
          body:
            "`parent = -1` is a sentinel: city 0 has no city above it. Each call asks one question - does the road from my parent to me point away from 0? - and adds the answers of all children.\n\nAt the root, `(-1, 0)` is not a road, so `count = 0` before any child is visited.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, -1)", args: "count = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "check", value: "(-1, 0) in roads?", state: "muted" }] },
          ],
        },
        {
          title: "Child dfs(1, 0): road 0→1 exists",
          body:
            "Walk to neighbour 1. Its parent is 0, and `(0, 1)` is in the set - the road points away from 0, so this subtree owes one reversal: `count = 1`.\n\nBut 1 cannot return yet: it must first ask its own children.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "count = 1 · children of 1 pending", state: "active" },
                { name: "dfs(0, -1)", args: "count = 0 · waiting for 1", state: "waiting" },
              ],
            },
            { kind: "hash", label: "roads", entries: [{ key: "(0, 1)", value: "exists", state: "found" }] },
          ],
        },
        {
          title: "Child dfs(3, 1): road 1→3 exists",
          body:
            "Neighbour 3 has parent 1. `(1, 3)` is a road - away from 0 again - so this call starts at `count = 1` and still has to visit 3's children.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1)", args: "count = 1 · children of 3 pending", state: "active" },
                { name: "dfs(1, 0)", args: "count = 1 · waiting for 3", state: "waiting" },
                { name: "dfs(0, -1)", args: "count = 0 · waiting for 1", state: "waiting" },
              ],
            },
            { kind: "hash", label: "roads", entries: [{ key: "(1, 3)", value: "exists", state: "found" }] },
          ],
        },
        {
          title: "Child dfs(2, 3): road 3→2 missing",
          body:
            "Neighbour 2 has parent 3. Is `(3, 2)` a road? No - the road is `2→3`, already pointing toward 0 - so `count = 0` here.\n\nCity 2 has no other neighbours, so it can return immediately.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 3)", args: "count = 0 · no children", state: "active" },
                { name: "dfs(3, 1)", args: "count = 1 · waiting for 2", state: "waiting" },
                { name: "dfs(1, 0)", args: "count = 1 · waiting for 3", state: "waiting" },
                { name: "dfs(0, -1)", args: "count = 0 · waiting for 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "test", value: "(3, 2) not in roads", state: "muted" }],
            },
          ],
        },
        {
          title: "2 returns 0: 3 keeps 1 + 0 = 1",
          body:
            "The call for 2 returns 0, so the `count +=` line leaves 3's counter at `1`. City 3 has no other children and returns 1 to city 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dfs(3, 1)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1)", args: "returns 1", state: "returning" },
                { name: "dfs(1, 0)", args: "count = 1 · waiting for 3", state: "waiting" },
                { name: "dfs(0, -1)", args: "count = 0 · waiting for 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 returns 1: 1 keeps 1 + 1 = 2",
          body:
            "Back in `dfs(1, 0)`: `count = 1 + 1 = 2`. City 1 is done and hands 2 up to the root, which stores `0 + 2 = 2` and moves on to its next neighbour, 4.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "dfs(1, 0)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "returns 2", state: "returning" },
                { name: "dfs(0, -1)", args: "count = 2 · next child 4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4, 0): road 0→4 missing → 0",
          body:
            "Neighbour 4 has parent 0. `(0, 4)` is not a road - only `(4, 0)` is - so `count = 0` for now.\n\nCity 4 has a child, 5, so it pushes `dfs(5, 4)` before returning.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 4)", args: "count = 1 · road (4, 5)", state: "active" },
                { name: "dfs(4, 0)", args: "count = 0 · waiting for 5", state: "waiting" },
                { name: "dfs(0, -1)", args: "count = 2 · waiting for 4", state: "waiting" },
              ],
            },
            { kind: "hash", label: "roads", entries: [{ key: "(4, 5)", value: "exists", state: "found" }] },
          ],
        },
        {
          title: "4 returns 1: root keeps 2 + 1 = 3",
          body:
            "`dfs(5, 4)` returns 1, so 4 returns `0 + 1 = 1`. The root adds it to its counter: `2 + 1 = 3` - three roads point away from city 0.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "root total",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, -1)", args: "count = 3 · all children done", state: "active" }],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every city was entered once and every road was checked once - O(n) time. The minimum number of roads to reorder is `3`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · one DFS pass" },
          ],
        },
      ],
    },
  ],
};
