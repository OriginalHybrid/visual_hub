import type { Lesson } from "../../lib/types";

export const pathWithMaximumProbability: Lesson = {
  question: 1514,
  statement:
    "You are given an undirected weighted graph of `n` nodes (0-indexed), represented by an edge list where `edges[i] = [a, b]` connects nodes `a` and `b` with probability `succProb[i]` of success. Given `start` and `end`, return the maximum probability of success along any path between them, or `0` if no path exists.",
  example: {
    input: "n = 3, edges = [[0,1],[1,2],[0,2]], succProb = [0.5,0.5,0.2], start = 0, end = 2",
    output: "0.25",
    explanation: "0 → 1 → 2 succeeds with 0.5 × 0.5 = 0.25, beating the direct edge 0 → 2 = 0.2.",
  },
  tags: ["Graph", "Shortest Path", "Dijkstra", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS: enumerate every path",
      tagline: "Walk every simple path, multiply the edge probabilities, keep the best product.",
      time: "Exponential",
      space: "O(V + E)",
      pseudocode: [
        "adj = [[] for _ in range(n)]",
        "for (u, v), p in zip(edges, succ_prob):",
        "    adj[u].append((v, p)); adj[v].append((u, p))",
        "best = 0.0",
        "def dfs(u, prob, visited):",
        "    if u == end:",
        "        best = max(best, prob); return",
        "    for v, p in adj[u]:",
        "        if v not in visited:",
        "            cand = prob * p",
        "            visited.add(v); dfs(v, cand, visited); visited.remove(v)",
        "dfs(start, 1.0, {start})",
        "return best",
      ],
      code: `def max_probability(n, edges, succ_prob, start, end):
    adj = [[] for _ in range(n)]
    for (u, v), p in zip(edges, succ_prob):
        adj[u].append((v, p))
        adj[v].append((u, p))

    best = 0.0
    def dfs(u, prob, visited):
        nonlocal best
        if u == end:
            best = max(best, prob)
            return
        for v, p in adj[u]:
            if v not in visited:
                cand = prob * p
                visited.add(v); dfs(v, cand, visited); visited.remove(v)

    dfs(start, 1.0, {start})
    return best`,
      steps: [
        {
          title: "Build the undirected graph",
          body:
            "Every edge can be travelled both ways, so each entry of `edges` is stored twice: once in `adj[u]` and once in `adj[v]`, together with its success probability.\n\nNode 0 reaches 1 with 0.5 and 2 with 0.2; node 1 mirrors those edges; node 2 mirrors node 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              caption: "each row is [u, v, p] - one undirected edge",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "1 (0.5), 2 (0.2)" },
                { key: "1", value: "0 (0.5), 2 (0.5)" },
                { key: "2", value: "1 (0.5), 0 (0.2)" },
              ],
            },
          ],
        },
        {
          title: "Call dfs from node 0",
          body:
            "`best` starts at 0.0 and the search begins at `start = 0` with probability 1.0 - an empty path always succeeds. The `visited` set keeps the current path acyclic.\n\nThe frame for the current call sits on top; callers wait below it.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 1.0)", args: "visited = {0}", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0.0" },
                { name: "start", value: "0" },
                { name: "end", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Try edge 0 → 1",
          body:
            "Node 0 is not the target, so we loop over its neighbours. The first is `v = 1` with `p = 0.5`, and 1 is not visited yet.\n\nThe probability of reaching 1 through this edge is the path so far times the edge: `1.0 × 0.5`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "0", value: "1 (0.5), 2 (0.2)", state: "active" }] },
            { kind: "calc", label: "cand = prob × p", left: "1.0", op: "×", right: "0.5", result: "0.5" },
            { kind: "vars", items: [{ name: "v", value: "1" }, { name: "p", value: "0.5" }, { name: "cand", value: "0.5", state: "new" }] },
          ],
        },
        {
          title: "Recurse into dfs(1, 0.5)",
          body:
            "Mark 1 as visited and call `dfs(1, 0.5)`. The new frame goes on top and the frame for node 0 waits for it to return.\n\nFrom node 1, the only unvisited neighbour is 2.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0.5)", args: "visited = {0, 1}", state: "active" },
                { name: "dfs(0, 1.0)", args: "visited = {0}", state: "waiting" },
              ],
            },
            { kind: "hash", label: "adj", entries: [{ key: "1", value: "0 (0.5), 2 (0.5)", state: "active" }] },
          ],
        },
        {
          title: "Try edge 1 → 2",
          body:
            "`v = 2`, `p = 0.5` and 2 is unvisited, so the candidate probability is `0.5 × 0.5`. This path's chance is the product of every edge on it.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "cand = prob × p", left: "0.5", op: "×", right: "0.5", result: "0.25" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0.5)", args: "visited = {0, 1}", state: "active" },
                { name: "dfs(0, 1.0)", args: "visited = {0}", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 0.25) reaches the target",
          body:
            "Node 2 equals `end`, so this branch stops immediately - no deeper recursion. The frame for 2 sits on top of the stack.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0.25)", args: "visited = {0, 1, 2}", state: "active" },
                { name: "dfs(1, 0.5)", args: "visited = {0, 1}", state: "waiting" },
                { name: "dfs(0, 1.0)", args: "visited = {0}", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "u", value: "2" }, { name: "end", value: "2" }, { name: "prob", value: "0.25" }] },
          ],
        },
        {
          title: "Record best = 0.25",
          body:
            "The first complete path has probability 0.25, so `best = max(0.0, 0.25)` becomes 0.25. The frame then returns and 2 is removed from `visited`.\n\nNode 1 has nothing else to explore, so it returns too.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0.25)", state: "returning" },
                { name: "dfs(1, 0.5)", state: "waiting" },
                { name: "dfs(0, 1.0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "best", left: "best", op: "=", right: "max(0.0, 0.25)", result: "0.25" },
            { kind: "vars", items: [{ name: "best", value: "0.25", state: "found" }] },
          ],
        },
        {
          title: "Back at 0: try edge 0 → 2",
          body:
            "After the backtrack, node 0 tries its second neighbour: `v = 2`, `p = 0.2`, so the candidate is `1.0 × 0.2`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 1.0)", args: "visited = {0}", state: "active" }] },
            { kind: "hash", label: "adj", entries: [{ key: "0", value: "1 (0.5), 2 (0.2)", state: "active" }] },
            { kind: "calc", label: "cand = prob × p", left: "1.0", op: "×", right: "0.2", result: "0.2" },
          ],
        },
        {
          title: "0.2 does not beat 0.25",
          body:
            "`dfs(2, 0.2)` reaches the target again, but `max(0.25, 0.2)` is still 0.25 - this path is worse.\n\nEvery path has now been explored.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0.2)", state: "returning" },
                { name: "dfs(0, 1.0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "best", left: "best", op: "=", right: "max(0.25, 0.2)", result: "0.25", verdictText: "no improvement" },
            { kind: "vars", items: [{ name: "best", value: "0.25", state: "found" }] },
          ],
        },
        {
          title: "Return the best probability",
          body:
            "The search is exhausted and the largest product seen was 0.25. Note the cost: every simple path was walked - fine for tiny graphs, hopeless for large ones.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "0.25", sub: "path 0 → 1 → 2 · 0.5 × 0.5" }],
        },
      ],
    },
    {
      id: "bellman-ford",
      name: "Bellman-Ford relaxation",
      tagline: "Sweep every edge n − 1 times; each sweep lets a good probability travel one hop further.",
      time: "O(V · E)",
      space: "O(V)",
      pseudocode: [
        "best = [0.0] * n; best[start] = 1.0",
        "for _ in range(n - 1):",
        "    changed = False",
        "    for (u, v), p in zip(edges, succ_prob):",
        "        for a, b in ((u, v), (v, u)):",
        "            cand = best[a] * p",
        "            if cand > best[b]:",
        "                best[b] = cand; changed = True",
        "    if not changed: break",
        "return best[end]",
      ],
      code: `def max_probability(n, edges, succ_prob, start, end):
    best = [0.0] * n
    best[start] = 1.0
    for _ in range(n - 1):
        changed = False
        for (u, v), p in zip(edges, succ_prob):
            for a, b in ((u, v), (v, u)):
                cand = best[a] * p
                if cand > best[b]:
                    best[b] = cand
                    changed = True
        if not changed:
            break
    return best[end]`,
      steps: [
        {
          title: "Seed best[start] = 1.0",
          body:
            "`best[v]` is the best probability found so far from `start` to `v`. The start gets 1.0; every other node starts at 0 - unreachable.\n\nThe loop will relax every edge in both directions, `n − 1 = 2` times. After `r` passes, every path with at most `r` edges has been considered.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0", state: "found" },
                { key: "1", value: "0.0" },
                { key: "2", value: "0.0" },
              ],
            },
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              caption: "each edge is relaxed in both directions",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "passes", value: "n − 1 = 2" }] },
          ],
        },
        {
          title: "Edge 0–1, direction 0 → 1",
          body:
            "Take the first edge `(0, 1)` with `p = 0.5`. In direction `a = 0, b = 1` the candidate is `best[0] × 0.5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
              caption: "relaxing 0 → 1",
            },
            { kind: "calc", label: "cand", left: "1.0", op: "×", right: "0.5", result: "0.5", verdictText: "compare with best[1] = 0.0" },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.0", state: "active" },
                { key: "2", value: "0.0" },
              ],
            },
          ],
        },
        {
          title: "0.5 > 0.0 → update",
          body:
            "The candidate is larger, so `best[1] = 0.5` and `changed` becomes True. The same edge is relaxed backwards next.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.5", state: "new" },
                { key: "2", value: "0.0" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Reverse 1 → 0: 0.5 × 0.5",
          body:
            "Now `a = 1, b = 0`: `best[1] × 0.5 = 0.25`, but `best[0]` is already 1.0, so nothing is written.\n\nA path back to the start can never beat 1.0 - that is exactly why cycles are harmless.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "cand", left: "0.5", op: "×", right: "0.5", result: "0.25", verdictText: "0.25 > 1.0 is False → skip" },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0", state: "muted" },
                { key: "1", value: "0.5" },
                { key: "2", value: "0.0" },
              ],
            },
          ],
        },
        {
          title: "Edge 1–2, direction 1 → 2",
          body:
            "`best[1]` is already 0.5 from the previous edge, so this edge chains on it: `0.5 × 0.5 = 0.25`, compared with `best[2] = 0.0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "compare" },
              caption: "relaxing 1 → 2",
            },
            { kind: "calc", label: "cand", left: "0.5", op: "×", right: "0.5", result: "0.25", verdictText: "compare with best[2] = 0.0" },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.5" },
                { key: "2", value: "0.0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "0.25 > 0.0 → update",
          body: "`best[2] = 0.25`, reached through 0 → 1 → 2. `changed` stays True, so another pass will run.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.5" },
                { key: "2", value: "0.25", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "The remaining directions change nothing",
          body:
            "Reverse `2 → 1`: `0.0 × 0.5 = 0.0`, worse than 0.5. Edge `0–2`: `1.0 × 0.2 = 0.2`, worse than 0.25; reverse `2 → 0`: `0.25 × 0.2 = 0.05`, worse than 1.0.\n\nEvery candidate was smaller than the stored value.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              label: "candidates",
              items: [
                { name: "1 ← 2: 0.0 × 0.5", value: "0.0 ≤ 0.5 → skip", state: "muted" },
                { name: "0 → 2: 1.0 × 0.2", value: "0.2 ≤ 0.25 → skip", state: "muted" },
                { name: "0 ← 2: 0.25 × 0.2", value: "0.05 ≤ 1.0 → skip", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.5" },
                { key: "2", value: "0.25" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: no changes → stop",
          body:
            "One more full sweep recomputes the same candidates - none beats the stored values, so `changed` stays False and the loop breaks.\n\nWhen no edge can improve anything, the probabilities are final.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }] },
            {
              kind: "hash",
              label: "best",
              entries: [
                { key: "0", value: "1.0", state: "found" },
                { key: "1", value: "0.5", state: "found" },
                { key: "2", value: "0.25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best[end]",
          body: "`best[2] = 0.25` - the best probability of getting from 0 to 2. Return it.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "0.25", sub: "O(V · E) time · O(V) space" }],
        },
      ],
    },
    {
      id: "dijkstra-max-heap",
      name: "Dijkstra (max-heap)",
      tagline: "Always expand the most promising node first, so the first fresh pop of a node already has its best probability.",
      time: "O(E log V)",
      space: "O(V + E)",
      pseudocode: [
        "adj = [[] for _ in range(n)]",
        "for (u, v), p in zip(edges, succ_prob):",
        "    adj[u].append((v, p)); adj[v].append((u, p))",
        "dist = [0.0] * n; dist[start] = 1.0",
        "heap = [(-1.0, start)]        # min-heap of (-prob, node)",
        "while heap:",
        "    neg, u = heappop(heap)",
        "    if -neg < dist[u]: continue",
        "    if u == end: return dist[u]",
        "    for v, p in adj[u]:",
        "        cand = dist[u] * p",
        "        if cand > dist[v]:",
        "            dist[v] = cand",
        "            heappush(heap, (-cand, v))",
        "return 0.0",
      ],
      code: `import heapq

def max_probability(n, edges, succ_prob, start, end):
    adj = [[] for _ in range(n)]
    for (u, v), p in zip(edges, succ_prob):
        adj[u].append((v, p)); adj[v].append((u, p))
    dist = [0.0] * n
    dist[start] = 1.0
    heap = [(-1.0, start)]
    while heap:
        neg, u = heapq.heappop(heap)
        if -neg < dist[u]:
            continue
        if u == end:
            return dist[u]
        for v, p in adj[u]:
            cand = dist[u] * p
            if cand > dist[v]:
                dist[v] = cand
                heapq.heappush(heap, (-cand, v))
    return 0.0`,
      steps: [
        {
          title: "Build the adjacency list",
          body:
            "As before, each undirected edge is stored twice with its probability. The graph is ready to be explored from `start = 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              caption: "each row is [u, v, p]",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "1 (0.5), 2 (0.2)" },
                { key: "1", value: "0 (0.5), 2 (0.5)" },
                { key: "2", value: "1 (0.5), 0 (0.2)" },
              ],
            },
          ],
        },
        {
          title: "dist[start] = 1.0",
          body:
            "`dist[v]` holds the best known probability from the start. Only the start is known for free: reaching it is certain, `dist[0] = 1.0`.\n\nEvery other entry stays 0.0 - unreachable until proven otherwise.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "0", value: "1.0", state: "new" }, { key: "1", value: "0.0" }, { key: "2", value: "0.0" }] },
          ],
        },
        {
          title: "Seed the heap",
          body:
            "The heap starts with `(−1.0, 0)`. Python has a min-heap, so probabilities are stored **negated**: the most negative key is the largest probability, and it pops first.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(-1.0, 0)]" }] },
            { kind: "vars", items: [{ name: "meaning", value: "best probability 1.0 at node 0", state: "muted" }] },
          ],
        },
        {
          title: "Pop (−1.0, 0)",
          body:
            "The stale check compares `−neg = 1.0` with `dist[0] = 1.0` - equal, so the entry is fresh. Node 0 is expanded and `adj[0]` offers two neighbours.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "0", value: "1 (0.5), 2 (0.2)", state: "active" }] },
            { kind: "hash", label: "dist", entries: [{ key: "0", value: "1.0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(-1.0, 0)" },
                { name: "stale? -neg < dist[0]", value: "1.0 < 1.0 → no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbour 1: 1.0 × 0.5",
          body: "For the edge `0 → 1` with `p = 0.5`: `cand = dist[0] × 0.5 = 0.5`, compared with `dist[1] = 0.0`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "cand", left: "1.0", op: "×", right: "0.5", result: "0.5", verdictText: "0.5 > dist[1] = 0.0" },
          ],
        },
        {
          title: "0.5 > 0.0 → write and push",
          body: "Record `dist[1] = 0.5` and push `(−0.5, 1)` on the heap.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "0", value: "1.0" }, { key: "1", value: "0.5", state: "new" }] },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(-0.5, 1)]" }] },
          ],
        },
        {
          title: "Neighbour 2: 1.0 × 0.2",
          body: "The second edge from 0: `1.0 × 0.2 = 0.2`, compared with `dist[2] = 0.0`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "cand", left: "1.0", op: "×", right: "0.2", result: "0.2", verdictText: "0.2 > dist[2] = 0.0" },
          ],
        },
        {
          title: "0.2 > 0.0 → write and push",
          body: "`dist[2] = 0.2` and the heap becomes `[(−0.5, 1), (−0.2, 2)]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.5" },
                { key: "2", value: "0.2", state: "new" },
              ],
            },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(-0.5, 1), (-0.2, 2)]" }] },
          ],
        },
        {
          title: "Pop (−0.5, 1)",
          body:
            "Node 1 has the largest probability on the frontier, so it pops. It is fresh (`0.5 < 0.5` is false) and its neighbours are 0 and 2.\n\nGoing back to 0, `0.5 × 0.5 = 0.25` loses to `dist[0] = 1.0`, so only node 2 matters.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "1", value: "0 (0.5), 2 (0.5)", state: "active" }] },
            { kind: "hash", label: "dist", entries: [{ key: "1", value: "0.5", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(-0.5, 1)" },
                { name: "0.5 × 0.5 to node 0", value: "0.25 ≤ 1.0 → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbour 2: 0.5 × 0.5",
          body: "`cand = dist[1] × 0.5 = 0.25`, and this time it is compared with `dist[2] = 0.2`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "edges + succProb",
              rows: [
                [0, 1, 0.5],
                [1, 2, 0.5],
                [0, 2, 0.2],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "cand", left: "0.5", op: "×", right: "0.5", result: "0.25", verdictText: "0.25 > dist[2] = 0.2" },
          ],
        },
        {
          title: "0.25 > 0.2 → improve dist[2]",
          body:
            "The path 0 → 1 → 2 beats the direct edge, so `dist[2] = 0.25` and `(−0.25, 2)` is pushed. The old `(−0.2, 2)` entry stays in the heap as a stale duplicate.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0", value: "1.0" },
                { key: "1", value: "0.5" },
                { key: "2", value: "0.25", state: "new" },
              ],
            },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(-0.25, 2), (-0.2, 2)]" }] },
          ],
        },
        {
          title: "Pop (−0.25, 2) → target",
          body:
            "The best entry is node 2 with 0.25. It is fresh and `u == end`, so return `dist[2] = 0.25` immediately - no need to drain the heap.\n\nThe stale `(−0.2, 2)` entry is never looked at again.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0.25", state: "found" }] },
            { kind: "answer", label: "return", value: "0.25", sub: "O(E log V) time · O(V + E) space" },
          ],
        },
      ],
    },
  ],
};
