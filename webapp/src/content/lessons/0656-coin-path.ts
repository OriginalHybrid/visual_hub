import type { Lesson } from "../../lib/types";

export const coinPath: Lesson = {
  question: 656,
  statement:
    "You are given an integer array `coins` of length `n` (positions are numbered 1 to n) and an integer `maxJump`. Start at position 1, end at position n, and jump forward at most `maxJump` positions at a time. Landing on position p costs `coins[p - 1]` (the start and the end are paid too), and a value of `-1` means the position cannot be used. Return the 1-based path with the minimum total cost - the lexicographically smallest one among ties - or `[]` if position n cannot be reached.",
  example: {
    input: "coins = [1, 2, 4, -1, 2], maxJump = 2",
    output: "[1, 3, 5]",
    explanation:
      "1 → 3 → 5 uses coins 1 + 4 + 2 = 7; the only other complete route, 1 → 2 → 3 → 5, costs 1 + 2 + 4 + 2 = 9.",
  },
  tags: ["Array", "Dynamic Programming", "Depth-First Search"],
  approaches: [
    {
      id: "dfs-enumerate",
      name: "DFS - enumerate every path",
      tagline: "Try every legal jump, keep the cheapest complete path, break ties lexicographically.",
      time: "O(Bⁿ) exponential",
      space: "O(n) recursion depth",
      pseudocode: [
        "best = [infinity, None]        # (cost, path)",
        "dfs(i, cost, path):",
        "    if i == n - 1:",
        "        keep (cost, path) if it beats best",
        "        return",
        "    for j in i+1 .. min(i+B, n-1):",
        "        if A[j] != -1:",
        "            dfs(j, cost + A[j], path + [j+1])",
        "dfs(0, A[0], [1])",
        "return best path or []",
      ],
      code: `def cheapest_jump(A, B):
    n = len(A)
    best = [float("inf"), None]
    def dfs(i, cost, path):
        if i == n - 1:
            if cost < best[0] or (cost == best[0] and path < best[1]):
                best[0], best[1] = cost, path
            return
        for j in range(i + 1, min(i + B + 1, n)):
            if A[j] != -1:
                dfs(j, cost + A[j], path + [j + 1])
    if A[0] != -1 and A[-1] != -1:
        dfs(0, A[0], [1])
    return best[1] or []`,
      steps: [
        {
          title: "Start: dfs(0, cost=1, path=[1])",
          body:
            "The search starts at position 1 with its coin already paid: `cost = 1`, `path = [1]`. Every branch extends this path until it reaches position n.\n\n`best` is still `(∞, None)` - no complete path has been seen.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 cost=1 path=[1]", state: "active" }],
            },
          ],
        },
        {
          title: "Jump to 2: 1 + 2 = 3",
          body:
            "From index 0 with `maxJump = 2` the first allowed jump is `j = 1`. Landing on coin 2 adds it: `1 + 2 = 3`.\n\nThe call stack now holds dfs(1) on top of the waiting dfs(0).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "+2", tone: "accent" }],
            },
            { kind: "calc", label: "cost + A[1]", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1 cost=3 path=[1,2]", state: "active" },
                { name: "dfs", args: "i=0 cost=1 path=[1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Jump to 3: 3 + 4 = 7",
          body:
            "Inside dfs(1) the first jump is to index 2, whose coin is 4. The cost grows to `3 + 4 = 7` and the path to `[1, 2, 3]`.\n\nThree frames are stacked - each one is suspended until its child returns.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "+4", tone: "accent" }],
            },
            { kind: "calc", label: "cost + A[2]", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2 cost=7 path=[1,2,3]", state: "active" },
                { name: "dfs", args: "i=1 cost=3 path=[1,2]", state: "waiting" },
                { name: "dfs", args: "i=0 cost=1 path=[1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Index 3 is blocked → skip",
          body:
            "From index 2 the loop first tries `j = 3`. `A[3] = -1`: there is no coin there, so the branch is never entered. A blocked cell is simply skipped, not explored.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "active", 3: "out" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 3, tone: "muted" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=2 cost=7 path=[1,2,3]", state: "active" }],
            },
          ],
        },
        {
          title: "Jump to 5 → end: best = 9",
          body:
            "The next jump `j = 4` lands on the last position: `7 + 2 = 9`. A complete path `[1, 2, 3, 5]` exists, so the base case records `best = (9, [1, 2, 3, 5])` and returns.\n\nEverything unwinds back to dfs(0).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "visited", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "+2", tone: "accent" }],
            },
            { kind: "calc", label: "cost + A[4]", left: "7", op: "+", right: "2", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "best cost", value: "9", state: "new" },
                { name: "best path", value: "[1, 2, 3, 5]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: jump to 3 instead",
          body:
            "After the first branch returns, dfs(0) tries its second jump `j = 2`: `1 + 4 = 5`, path `[1, 3]`. The stack is shallow again - the whole first subtree was undone.\n\nThis is the brute-force blow-up: every alternative is explored from scratch.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "+4", tone: "accent" }],
            },
            { kind: "calc", label: "cost + A[2]", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2 cost=5 path=[1,3]", state: "active" },
                { name: "dfs", args: "i=0 cost=1 path=[1]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "End again: 7 < 9 → replace best",
          body:
            "From index 2 the jump `j = 4` reaches the end: `5 + 2 = 7`. Since 7 < 9 the pair `(7, [1, 3, 5])` replaces the old best - and on an equal cost the lexicographically smaller path would win.\n\nThe comparison is `cost < best[0]`, or equal cost with a smaller path.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "visited", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "+2", tone: "accent" }],
            },
            { kind: "calc", label: "cost + A[4]", left: "5", op: "+", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "best cost", value: "7", state: "found" },
                { name: "best path", value: "[1, 3, 5]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 3, 5]",
          body:
            "All branches are explored: the cheapest path is `1 → 3 → 5` with cost 7.\n\nEnumeration is correct but exponential - with n = 1000 the number of paths is astronomical. The next approach remembers the best way to reach each index instead.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "coins · the winning path",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5]", sub: "cost 1 + 4 + 2 = 7" },
          ],
        },
      ],
    },
    {
      id: "forward-dp",
      name: "Forward DP with full paths",
      tagline: "Sweep left to right, keeping the best (cost, path) pair that can reach each index.",
      time: "O(n²·B) worst (paths copied)",
      space: "O(n²) stored paths",
      pseudocode: [
        "best[0] = (A[0], [1])",
        "for j in 1 .. n-1:",
        "    if A[j] == -1: continue",
        "    for i in max(0, j-B) .. j-1:",
        "        if best[i] is reachable:",
        "            cand = (best[i].cost + A[j], best[i].path + [j+1])",
        "            best[j] = min(best[j], cand)    # cost first, then path",
        "return best[n-1].path if reachable else []",
      ],
      code: `def cheapest_jump(A, B):
    n = len(A)
    if A[0] == -1 or A[-1] == -1:
        return []
    best = [(float("inf"), [])] * n
    best[0] = (A[0], [1])
    for j in range(1, n):
        if A[j] == -1:
            continue
        for i in range(max(0, j - B), j):
            if best[i][0] == float("inf"):
                continue
            cand = (best[i][0] + A[j], best[i][1] + [j + 1])
            best[j] = min(best[j], cand)
    return best[n - 1][1] if best[n - 1][0] < float("inf") else []`,
      steps: [
        {
          title: "Init: best[0] = (1, [1])",
          body:
            "`best[j]` stores the cheapest cost to reach index j together with the path that achieved it. Index 0 starts at cost 1 with path `[1]`; every other entry starts unreachable.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "best  ·  (cost, path)",
              entries: [
                { key: "best[0]", value: "(1, [1])", state: "found" },
                { key: "best[1..4]", value: "(∞, [])", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 1: from 0 → 1 + 2 = 3",
          body:
            "Positions are processed left to right. To reach `j = 1` the only predecessor in range is `i = 0`: `best[0].cost + A[1] = 1 + 2 = 3`, candidate path `[1, 2]`.\n\n`best[1]` was infinity, so the candidate is stored.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "best[i].cost + A[j]", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "best  ·  (cost, path)",
              entries: [
                { key: "best[0]", value: "(1, [1])", state: "muted" },
                { key: "best[1]", value: "(3, [1, 2])", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 2: from 0 → 1 + 4 = 5",
          body:
            "For `j = 2` both `i = 0` and `i = 1` are within `maxJump`. The first candidate comes from `i = 0`: `1 + 4 = 5`, path `[1, 3]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "best[i].cost + A[j]", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "hash",
              label: "best  ·  (cost, path)",
              entries: [
                { key: "best[1]", value: "(3, [1, 2])", state: "muted" },
                { key: "best[2]", value: "(5, [1, 3])", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 2: from 1 → 3 + 4 = 7",
          body:
            "The second candidate: `best[1].cost + A[2] = 3 + 4 = 7`, path `[1, 2, 3]`. As tuples, `(5, [1, 3]) < (7, [1, 2, 3])` - cost decides first - so `best[2]` keeps `(5, [1, 3])`.\n\nThat is why the pair comparison matters: the candidate with the smaller prefix still loses on cost.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "best[i].cost + A[j]",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
              verdict: "too-big",
              verdictText: "7 > 5 → rejected",
            },
            {
              kind: "hash",
              label: "best  ·  (cost, path)",
              entries: [{ key: "best[2]", value: "(5, [1, 3])", state: "found" }],
            },
          ],
        },
        {
          title: "j = 3 is blocked → skip",
          body:
            "`A[3] = -1`, so no path may end there. `continue` jumps straight to `j = 4` - the predecessor loop never runs.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [{ name: "j", index: 3, tone: "muted" }],
              states: { 3: "out" },
            },
            {
              kind: "hash",
              label: "best  ·  (cost, path)",
              entries: [
                { key: "best[2]", value: "(5, [1, 3])", state: "muted" },
                { key: "best[3]", value: "unreachable", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 4: from 2 → 5 + 2 = 7",
          body:
            "`j = 4` is the last position. Predecessors in range are `i = 2` and `i = 3`. From `i = 2`: `5 + 2 = 7`, candidate `[1, 3, 5]`, stored because `best[4]` was infinity.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", label: "best[i].cost + A[j]", left: "5", op: "+", right: "2", result: "7" },
            {
              kind: "hash",
              label: "best  ·  (cost, path)",
              entries: [{ key: "best[4]", value: "(7, [1, 3, 5])", state: "new" }],
            },
          ],
        },
        {
          title: "i = 3 has no path → skip",
          body:
            "`best[3]` is still `(∞, [])` because index 3 is blocked, so there is nothing to extend. The reachability check prevents `∞ + 2` from sneaking into the table.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 3, tone: "muted" }, { name: "j", index: 4, tone: "mint" }],
              states: { 3: "out" },
            },
            {
              kind: "vars",
              items: [{ name: "best[3]", value: "(∞, [])", state: "muted" }],
            },
          ],
        },
        {
          title: "Return [1, 3, 5]",
          body:
            "`best[4] = (7, [1, 3, 5])`, so the answer is `[1, 3, 5]` with total cost 7.\n\nThe table is filled once, left to right - O(n·B) transitions. The only waste is copying whole paths; the next approach keeps one next pointer per index instead.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "coins · the winning path",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5]", sub: "cost 7" },
          ],
        },
      ],
    },
    {
      id: "backward-dp",
      name: "Backward DP + next pointers",
      tagline: "Fill the cheapest cost from each index to the end, right to left, then walk the stored jumps.",
      time: "O(n·B)",
      space: "O(n)",
      pseudocode: [
        "dp, nxt = [infinity]*n, [-1]*n",
        "dp[n-1] = A[n-1]",
        "for i from n-2 down to 0:",
        "    if A[i] == -1: continue",
        "    for j in i+1 .. min(i+B, n-1):",
        "        if A[i] + dp[j] < dp[i]:",
        "            dp[i], nxt[i] = A[i] + dp[j], j",
        "if dp[0] == infinity: return []",
        "walk k = 0 while k != -1: output k+1; k = nxt[k]",
      ],
      code: `def cheapest_jump(A, B):
    n = len(A)
    if A[0] == -1 or A[-1] == -1:
        return []
    dp, nxt = [float("inf")] * n, [-1] * n
    dp[n - 1] = A[n - 1]
    for i in range(n - 2, -1, -1):
        if A[i] == -1:
            continue
        for j in range(i + 1, min(i + B + 1, n)):
            if A[i] + dp[j] < dp[i]:
                dp[i], nxt[i] = A[i] + dp[j], j
    if dp[0] == float("inf"):
        return []
    path, k = [], 0
    while k != -1:
        path.append(k + 1)
        k = nxt[k]
    return path`,
      steps: [
        {
          title: "Base: dp[4] = 2",
          body:
            "`dp[i]` will hold the cheapest cost from index i to the end, including `A[i]`. Standing on the last index costs exactly its coin: `dp[4] = A[4] = 2`.\n\n`nxt` stays -1 everywhere - no jump has been chosen yet.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "dp · cheapest cost from i to the end",
              values: ["∞", "∞", "∞", "∞", 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "i = 3 is blocked → skip",
          body:
            "Index 3 holds -1, so no path may stand there. Its `dp` stays infinity and nothing is updated.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 3: "out" },
              pointers: [{ name: "i", index: 3, tone: "muted" }],
            },
            {
              kind: "array",
              label: "dp · cheapest cost from i to the end",
              values: ["∞", "∞", "∞", "∞", 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 3: "out", 4: "found" },
            },
          ],
        },
        {
          title: "i = 2: 4 + dp[4] = 6",
          body:
            "Sweep right to left. From index 2 (coin 4) the jumps are `j = 3` (blocked, `dp = ∞`) and `j = 4` (`dp = 2`). The second gives `4 + 2 = 6 < ∞`, so `dp[2] = 6` and `nxt[2] = 4`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "active", 4: "visited" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 2, to: 4, label: "jump", tone: "accent" }],
            },
            { kind: "calc", label: "A[i] + dp[j]", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "dp[2]", value: "6", state: "new" },
                { name: "nxt[2]", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 + dp[2] = 8",
          body:
            "From index 1 (coin 2), `j = 2` has `dp = 6`: `2 + 6 = 8`. Index 3 is still unreachable, so nothing else can improve it. `dp[1] = 8`, `nxt[1] = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "jump", tone: "accent" }],
            },
            { kind: "calc", label: "A[i] + dp[j]", left: "2", op: "+", right: "6", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "dp[1]", value: "8", state: "new" },
                { name: "nxt[1]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 + dp[1] = 9",
          body:
            "From index 0 (coin 1), the first jump `j = 1` offers `1 + 8 = 9`. It is finite, so `dp[0] = 9` and `nxt[0] = 1` - temporarily.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "jump", tone: "accent" }],
            },
            { kind: "calc", label: "A[i] + dp[j]", left: "1", op: "+", right: "8", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "dp[0]", value: "9", state: "new" },
                { name: "nxt[0]", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 + dp[2] = 7 < 9",
          body:
            "The next jump `j = 2` gives `1 + 6 = 7`. Because 7 < 9 the entry is replaced: `dp[0] = 7`, `nxt[0] = 2`.\n\nScanning j upward with a strict `<` is the tie-break: on equal cost the smaller next index wins, which makes the reconstructed path lexicographically smallest.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "coins · cells are 1-based positions",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active", 2: "visited" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "better", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "A[i] + dp[j]",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
            },
            {
              kind: "calc",
              label: "candidate vs current dp[i]",
              left: "7",
              op: "<",
              right: "9",
              result: "True",
              verdict: "too-small",
              verdictText: "7 < 9 → replace",
            },
            {
              kind: "vars",
              items: [
                { name: "dp[0]", value: "7", state: "found" },
                { name: "nxt[0]", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Walk nxt: 0 → 2 → 4 → [1, 3, 5]",
          body:
            "Start at `k = 0`: output 1, jump to `nxt[0] = 2`. Output 3, jump to `nxt[2] = 4`. Output 5, and `nxt[4] = -1` stops the walk.\n\nThe result is `[1, 3, 5]` with total cost `dp[0] = 7`. If `maxJump` were 1, index 3 would block the only route and `dp[0]` would stay ∞ → `[]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "coins · the winning path",
              values: [1, 2, 4, -1, 2],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "array",
              label: "dp · final",
              values: [7, 8, 6, "∞", 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5]", sub: "dp[0] = 7 · O(n·B) time, O(n) space" },
          ],
        },
      ],
    },
  ],
};
