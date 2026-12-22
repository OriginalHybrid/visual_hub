import type { Lesson } from "../../lib/types";

export const loudAndRich: Lesson = {
  question: 851,
  statement:
    "There are `n` people, each with a quietness `quiet[i]` - a smaller number means quieter - and pairs `richer = [a, b]` meaning person `a` has more money than person `b`. For every person `x`, return the quietest person among everyone who is richer than `x` (directly or indirectly), including `x` itself.",
  example: {
    input:
      "richer = [[1,0],[2,1],[3,1],[3,7],[4,3],[5,3],[6,3]], quiet = [3,2,5,4,6,1,7,0]",
    output: "[5,5,2,5,4,5,6,7]",
    explanation:
      "For person 0, people 1, 2, 3, 4, 5, 6 are richer (directly or via chains) plus 0 itself; the quietest is person 5 with quiet 1.",
  },
  tags: ["Depth-First Search", "Graph", "Topological Sort", "Memoization"],
  approaches: [
    {
      id: "collect-everyone",
      name: "Brute force: collect everyone richer",
      tagline: "For each person, walk the whole richer graph and take the minimum quiet.",
      time: "O(n · (n + r))",
      space: "O(n)",
      pseudocode: [
        "graph = [[] for _ in range(n)]",
        "for a, b in richer: graph[b].append(a)",
        "for start in range(n):",
        "    seen, stack = set(), [start]",
        "    while stack:",
        "        v = stack.pop()",
        "        if v in seen: continue",
        "        seen.add(v)",
        "        stack.extend(graph[v])",
        "    answer[start] = min(seen, key=quiet)",
        "return answer",
      ],
      code: `def loud_and_rich(richer, quiet):
    n = len(quiet)
    graph = [[] for _ in range(n)]
    for a, b in richer:
        graph[b].append(a)          # a is richer than b
    answer = []
    for start in range(n):
        seen, stack = set(), [start]
        while stack:
            person = stack.pop()
            if person in seen:
                continue
            seen.add(person)
            stack.extend(graph[person])
        answer.append(min(seen, key=lambda p: quiet[p]))
    return answer`,
      steps: [
        {
          title: "Build the richer graph",
          body:
            "Edge `[a, b]` means a is richer than b, so from b the way up leads to a: `graph[b].append(a)`.\n\nPerson 0 can climb to 1, person 1 to 2 and 3, person 3 to 4, 5, 6, and person 7 to 3. The quiet array gives each person's quietness - lower is quieter.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "graph (richer than me)",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[2, 3]" },
                { key: "2", value: "[]", state: "muted" },
                { key: "3", value: "[4, 5, 6]" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[]", state: "muted" },
                { key: "6", value: "[]", state: "muted" },
                { key: "7", value: "[3]" },
              ],
            },
            { kind: "array", label: "quiet", values: [3, 2, 5, 4, 6, 1, 7, 0] },
            { kind: "vars", items: [{ name: "n", value: "8" }] },
          ],
        },
        {
          title: "start = 0: begin the walk",
          body:
            "For person 0 we need everyone richer than 0, plus 0 itself. Start a fresh search: `seen = {}` and `stack = [0]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "quiet", values: [3, 2, 5, 4, 6, 1, 7, 0], pointers: [{ name: "start", index: 0 }] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing visited yet" },
            { kind: "stack", label: "stack", items: [{ value: "0" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 0 → climb to 1",
          body:
            "Pop 0, mark it seen, and push its richer neighbors - just person 1.\n\nThe stack now holds the frontier: people richer than someone we already reached.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "quiet",
              values: [3, 2, 5, 4, 6, 1, 7, 0],
              states: { 0: "visited" },
              connectors: [{ from: 0, to: 1, label: "richer", tone: "amber" }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 1 → push 2 and 3",
          body:
            "Person 1 is richer than 0 and has two richer people above: 2 and 3. Both are pushed.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "quiet",
              values: [3, 2, 5, 4, 6, 1, 7, 0],
              states: { 0: "visited", 1: "visited" },
              connectors: [{ from: 1, to: 2, tone: "amber" }, { from: 1, to: 3, tone: "amber" }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }] },
            { kind: "stack", label: "stack", items: [{ value: "2" }, { value: "3" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop 3 → push 4, 5, 6",
          body:
            "Last in, first out: 3 is on top, so it is popped next. It is richer than 4, 5 and 6 - all pushed.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "quiet",
              values: [3, 2, 5, 4, 6, 1, 7, 0],
              states: { 0: "visited", 1: "visited", 3: "visited" },
              connectors: [{ from: 3, to: 4, tone: "amber" }, { from: 3, to: 5, tone: "amber" }, { from: 3, to: 6, tone: "amber" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "3", value: "✓" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "4" }, { value: "5" }, { value: "6" }],
              topLabel: "pop",
            },
          ],
        },
        {
          title: "Leaves 6, 5, 4, 2 drain → seen = {0,1,2,3,4,5,6}",
          body:
            "None of the remaining people has someone richer above them, so the stack drains one by one and each is marked seen.\n\nPerson 7 never enters `seen`: nobody reachable from 0 is richer through 7.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "quiet",
              values: [3, 2, 5, 4, 6, 1, 7, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "muted" },
            },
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
                { key: "6", value: "✓" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Pick the quietest of seen: 5",
          body:
            "Compare quietness across `seen`: 3, 2, 5, 4, 6, 1, 7. The minimum is **1**, owned by person 5 - so `answer[0] = 5`.\n\nPerson 7 has quiet 0, the global minimum, but is not richer than 0 and is correctly excluded.",
          pseudoLine: 10,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Richer means reachable",
            text: "Only people on some chain above x count - being quieter globally is not enough.",
          },
          visual: [
            {
              kind: "array",
              label: "quiet",
              values: [3, 2, 5, 4, 6, 1, 7, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found", 6: "visited", 7: "muted" },
              pointers: [{ name: "min", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "answer[0]", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Repeat for all 8 starts",
          body:
            "Each start repeats the same walk. The final answers are `[5,5,2,5,4,5,6,7]` - for example person 7 answers 7, since 7 has nobody richer than them.\n\nThe total work is one graph walk per person, which is where the n × factor comes from.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [5, 5, 2, 5, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[5,5,2,5,4,5,6,7]", sub: "one full walk per person" },
          ],
        },
      ],
    },
    {
      id: "topo-dp",
      name: "Topological DP",
      tagline: "Process people richest-first and let each answer flow down to poorer neighbors.",
      time: "O(n + r)",
      space: "O(n + r)",
      pseudocode: [
        "poorer = [[] for _ in range(n)]",
        "indeg = [0] * n",
        "for a, b in richer: poorer[a].append(b); indeg[b] += 1",
        "answer = list(range(n))",
        "queue = [v for v in range(n) if indeg[v] == 0]",
        "while queue:",
        "    u = queue.pop()",
        "    for v in poorer[u]:",
        "        if quiet[answer[u]] < quiet[answer[v]]: answer[v] = answer[u]",
        "        indeg[v] -= 1",
        "        if indeg[v] == 0: queue.append(v)",
        "return answer",
      ],
      code: `def loud_and_rich(richer, quiet):
    n = len(quiet)
    poorer = [[] for _ in range(n)]
    indeg = [0] * n
    for a, b in richer:
        poorer[a].append(b)      # a richer than b → b waits for a
        indeg[b] += 1
    answer = list(range(n))
    queue = [v for v in range(n) if indeg[v] == 0]
    while queue:
        u = queue.pop()
        for v in poorer[u]:
            if quiet[answer[u]] < quiet[answer[v]]:
                answer[v] = answer[u]
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    return answer`,
      steps: [
        {
          title: "Count who must be processed first",
          body:
            "Flip the edges: `poorer[a]` lists people a is richer than, and `indeg[b]` counts how many richer people b is waiting on.\n\nPerson 3 waits for 4, 5 and 6, so `indeg[3] = 3`. Person 2 waits for nobody: `indeg[2] = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "poorer (edges down)",
              entries: [
                { key: "1", value: "→ [0]" },
                { key: "2", value: "→ [1]" },
                { key: "3", value: "→ [1, 7]" },
                { key: "4", value: "→ [3]" },
                { key: "5", value: "→ [3]" },
                { key: "6", value: "→ [3]" },
              ],
            },
            { kind: "array", label: "indeg", values: [1, 2, 0, 3, 0, 0, 0, 1] },
            { kind: "array", label: "answer", values: [0, 1, 2, 3, 4, 5, 6, 7], caption: "starts as each person itself" },
          ],
        },
        {
          title: "Seed the queue with indeg 0",
          body:
            "People nobody is richer than can be processed immediately: 2, 4, 5 and 6. The code pops from the right, so 6 goes first.\n\n`answer` still says 'myself' for everyone - it will only improve.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: [2, 4, 5, 6],
              pointers: [{ name: "pop", index: 3, tone: "mint" }],
              caption: "pop from the right",
            },
            { kind: "array", label: "indeg", values: [1, 2, 0, 3, 0, 0, 0, 1], states: { 2: "found", 4: "found", 5: "found", 6: "found" } },
          ],
        },
        {
          title: "Pop 6: quiet 7 vs quiet 4 → keep 3",
          body:
            "Person 6 is richer than 3. Compare first: `quiet[6] = 7` against `quiet[answer[3]] = quiet[3] = 4`. Since 7 is not smaller, `answer[3]` stays 3.\n\nThen 6 is done, so `indeg[3]` drops from 3 to 2.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "answer", values: [0, 1, 2, 3, 4, 5, 6, 7], states: { 3: "active", 6: "visited" } },
            { kind: "array", label: "indeg", values: [1, 2, 0, 2, 0, 0, 0, 1], states: { 3: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "quiet[6]", value: "7" },
                { name: "quiet[3]", value: "4" },
                { name: "7 < 4?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 5: quiet 1 < 4 → answer[3] = 5",
          body:
            "Person 5 is richer than 3 as well. Now `quiet[5] = 1` is smaller than `quiet[3] = 4`, so the answer for 3 improves to 5.\n\n`indeg[3]` drops to 1.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "answer", values: [0, 1, 2, 5, 4, 5, 6, 7], states: { 3: "found", 5: "active" } },
            { kind: "array", label: "indeg", values: [1, 2, 0, 1, 0, 0, 0, 1], states: { 3: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "quiet[5]", value: "1" },
                { name: "quiet[3]", value: "4" },
                { name: "1 < 4?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 4: quiet 6 vs 1 → no; indeg[3] = 0 → push 3",
          body:
            "Compare `quiet[4] = 6` with `quiet[answer[3]] = quiet[5] = 1`: not smaller, so nothing changes.\n\nBut this was the last richer person of 3, so `indeg[3]` hits 0 and 3 joins the queue.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "answer", values: [0, 1, 2, 5, 4, 5, 6, 7], states: { 3: "found", 4: "active" } },
            { kind: "array", label: "indeg", values: [1, 2, 0, 0, 0, 0, 0, 1], states: { 3: "found" } },
            { kind: "array", label: "queue", values: [2, 3], caption: "3 is ready now" },
          ],
        },
        {
          title: "Pop 3: quiet 1 < 2 → answer[1] = 5",
          body:
            "Person 3 is richer than 1 and 7. For 1: `quiet[5] = 1 < quiet[1] = 2`, so `answer[1] = 5`.\n\nFor 7: `quiet[5] = 1 < quiet[7] = 0` is false, so 7 keeps 7 - but its indeg reaches 0 and it is queued.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "answer", values: [0, 5, 2, 5, 4, 5, 6, 7], states: { 1: "found", 3: "active" } },
            { kind: "array", label: "indeg", values: [1, 1, 0, 0, 0, 0, 0, 0], states: { 1: "compare", 7: "found" } },
            { kind: "array", label: "queue", values: [2, 7] },
          ],
        },
        {
          title: "Pop 7, then 2: 2 finishes → push 1",
          body:
            "7 has nobody below it, so it does nothing. Then 2: compare `quiet[2] = 5` with `quiet[answer[1]] = quiet[5] = 1` - not smaller, so no change.\n\n`indeg[1]` drops to 0 and 1 is queued.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "answer", values: [0, 5, 2, 5, 4, 5, 6, 7], states: { 1: "found", 2: "active" } },
            { kind: "array", label: "indeg", values: [1, 0, 0, 0, 0, 0, 0, 0], states: { 1: "found" } },
            { kind: "array", label: "queue", values: [1] },
          ],
        },
        {
          title: "Pop 1: quiet 1 < 3 → answer[0] = 5",
          body:
            "Person 1 is richer than 0. `quiet[answer[1]] = quiet[5] = 1` is smaller than `quiet[0] = 3`, so `answer[0] = 5`.\n\n`indeg[0]` reaches 0 and 0 is queued - the last person.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "answer", values: [5, 5, 2, 5, 4, 5, 6, 7], states: { 0: "found", 1: "active" } },
            { kind: "array", label: "indeg", values: [0, 0, 0, 0, 0, 0, 0, 0] },
            { kind: "array", label: "queue", values: [0] },
          ],
        },
        {
          title: "Return the settled answers",
          body:
            "Every person was processed exactly once and each edge relaxed once: `[5,5,2,5,4,5,6,7]`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [5, 5, 2, 5, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[5,5,2,5,4,5,6,7]", sub: "O(n + r) time · O(n + r) space" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "Memoized DFS",
      tagline: "dfs(v) answers v once; every later call is a one-line memo lookup.",
      time: "O(n + r)",
      space: "O(n + r)",
      pseudocode: [
        "graph[v] = people directly richer than v",
        "memo = [None] * n",
        "def dfs(v):",
        "    if memo[v] is not None: return memo[v]",
        "    best = v",
        "    for u in graph[v]:",
        "        cand = dfs(u)",
        "        if quiet[cand] < quiet[best]: best = cand",
        "    memo[v] = best",
        "    return best",
        "return [dfs(v) for v in range(n)]",
      ],
      code: `def loud_and_rich(richer, quiet):
    n = len(quiet)
    graph = [[] for _ in range(n)]
    for a, b in richer:
        graph[b].append(a)              # a is richer than b
    memo = [None] * n

    def dfs(v):
        if memo[v] is not None:
            return memo[v]
        best = v
        for u in graph[v]:
            cand = dfs(u)
            if quiet[cand] < quiet[best]:
                best = cand
        memo[v] = best
        return best

    return [dfs(v) for v in range(n)]`,
      steps: [
        {
          title: "Memo: one answer per person",
          body:
            "Same graph as before, plus `memo` - one slot per person, all empty. The first `dfs(v)` computes v's answer and stores it; every later call just reads it.\n\nThat turns an exponential-looking recursion into a single pass over the graph.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph (richer than me)",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[2, 3]" },
                { key: "3", value: "[4, 5, 6]" },
                { key: "7", value: "[3]" },
              ],
            },
            { kind: "array", label: "memo", values: ["-", "-", "-", "-", "-", "-", "-", "-"] },
            { kind: "array", label: "quiet", values: [3, 2, 5, 4, 6, 1, 7, 0] },
          ],
        },
        {
          title: "dfs(0): best = 0 (quiet 3)",
          body:
            "Call `dfs(0)`. It has no memo yet, so start the candidate at 0 itself: `best = 0`, quietness 3.\n\nNow look at 0's richer neighbors - person 1.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "best = 0", state: "active" }],
            },
            { kind: "array", label: "quiet", values: [3, 2, 5, 4, 6, 1, 7, 0], states: { 0: "active" }, pointers: [{ name: "best", index: 0 }] },
          ],
        },
        {
          title: "dfs(1): best = 1 (quiet 2)",
          body:
            "Recurse into `dfs(1)`: `memo[1]` is empty, so `best = 1` with quietness 2. Person 1 has two richer neighbors, 2 and 3 - visit 2 first.\n\ndfs(0) waits until this call returns.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "best = 1 · next u = 2", state: "active" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "quiet", values: [3, 2, 5, 4, 6, 1, 7, 0], states: { 0: "visited", 1: "active" }, pointers: [{ name: "best", index: 1 }] },
          ],
        },
        {
          title: "dfs(2): no neighbors → memo[2] = 2",
          body:
            "`dfs(2)` has no richer people, so the loop body never runs and it returns itself: `memo[2] = 2`, quietness 5.\n\nThat answer is now cached forever.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns 2", state: "returning" },
                { name: "dfs(1)", args: "waiting on 2", state: "waiting" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "memo", values: ["-", "-", "2", "-", "-", "-", "-", "-"], states: { 2: "found" } },
          ],
        },
        {
          title: "Back in dfs(1): quiet 5 vs 2 → keep 1",
          body:
            "`cand = 2` with `quiet[2] = 5`. Compare it with `quiet[best] = quiet[1] = 2` - 5 is not smaller, so `best` stays 1.\n\nNext neighbor: person 3.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "cand = 2 · next u = 3", state: "active" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "quiet[2]", value: "5" },
                { name: "quiet[best=1]", value: "2" },
                { name: "5 < 2?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): best = 3 (quiet 4)",
          body:
            "Recurse into `dfs(3)`: `best = 3`, quietness 4. Its richer neighbors are 4, 5 and 6 - explore them in order.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "best = 3 · next u = 4", state: "active" },
                { name: "dfs(1)", args: "waiting on 3", state: "waiting" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "quiet", values: [3, 2, 5, 4, 6, 1, 7, 0], states: { 2: "visited", 3: "active" }, pointers: [{ name: "best", index: 3 }] },
          ],
        },
        {
          title: "dfs(4) returns 4 (quiet 6): 6 > 4 → keep 3",
          body:
            "`dfs(4)` is a leaf and returns 4, quietness 6. Compare with `quiet[3] = 4` - not smaller, so nothing changes.\n\n`memo[4] = 4` is stored for later.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "cand = 4 · next u = 5", state: "active" },
                { name: "dfs(1)", args: "waiting on 3", state: "waiting" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "quiet[4]", value: "6" },
                { name: "quiet[best=3]", value: "4" },
                { name: "6 < 4?", value: "no", state: "muted" },
              ],
            },
            { kind: "array", label: "memo", values: ["-", "-", "2", "-", "4", "-", "-", "-"], states: { 4: "found" } },
          ],
        },
        {
          title: "dfs(5) returns 5 (quiet 1): 1 < 4 → best = 5",
          body:
            "`dfs(5)` returns 5, quietness 1. This time `1 < 4`, so the candidate wins: `best = 5`.\n\nPerson 5 is the quietest found so far above person 3.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "best = 5 · next u = 6", state: "active" },
                { name: "dfs(1)", args: "waiting on 3", state: "waiting" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "quiet[5]", value: "1" },
                { name: "quiet[best=3]", value: "4" },
                { name: "1 < 4?", value: "yes", state: "found" },
              ],
            },
            { kind: "array", label: "memo", values: ["-", "-", "2", "-", "4", "5", "-", "-"], states: { 5: "found" } },
          ],
        },
        {
          title: "dfs(6): 7 > 1 → keep 5; memo[3] = 5",
          body:
            "`dfs(6)` returns 6, quietness 7. Compare `7` with `quiet[5] = 1`: not smaller, so `best` stays 5.\n\nAll neighbors are done - store `memo[3] = 5` and return 5.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns 5", state: "returning" },
                { name: "dfs(1)", args: "waiting on 3", state: "waiting" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "memo", values: ["-", "-", "2", "5", "4", "5", "6", "-"], states: { 3: "found", 6: "found" } },
            {
              kind: "vars",
              items: [
                { name: "quiet[6]", value: "7" },
                { name: "quiet[best=5]", value: "1" },
                { name: "7 < 1?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dfs(1) finishes: 1 < 2 → memo[1] = 5",
          body:
            "Back in `dfs(1)`: `cand = 5`, and `quiet[5] = 1 < quiet[1] = 2`, so `best = 5`. Store `memo[1] = 5` and return.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "returns 5", state: "returning" },
                { name: "dfs(0)", args: "waiting on 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "memo", values: ["-", "5", "2", "5", "4", "5", "6", "-"], states: { 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "quiet[5]", value: "1" },
                { name: "quiet[best=1]", value: "2" },
                { name: "1 < 2?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dfs(0) finishes: 1 < 3 → memo[0] = 5",
          body:
            "Finally `dfs(0)`: `cand = 5`, and `quiet[5] = 1 < quiet[0] = 3`, so `memo[0] = 5`.\n\nThe answer for person 0 is 5, computed from shared sub-answers instead of re-walking the graph.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "returns 5", state: "returning" }],
            },
            { kind: "array", label: "memo", values: ["5", "5", "2", "5", "4", "5", "6", "-"], states: { 0: "found" } },
          ],
        },
        {
          title: "All people answered",
          body:
            "The top-level loop calls `dfs` for every person. Calls 1-6 are instant memo hits; only 7 is computed fresh - it has nobody richer, so `memo[7] = 7`. Final: `[5,5,2,5,4,5,6,7]`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "memo",
              values: [5, 5, 2, 5, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[5,5,2,5,4,5,6,7]", sub: "each person computed once" },
          ],
        },
      ],
    },
  ],
};
