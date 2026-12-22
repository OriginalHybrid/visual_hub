import type { Lesson } from "../../lib/types";

export const shortestPathVisitingAllNodes: Lesson = {
  question: 847,
  statement:
    "You are given a connected undirected graph with `n` nodes, described by an adjacency list. Return the length (number of edges) of the shortest path that visits every node. You may start and stop anywhere, and you may revisit nodes.",
  example: {
    input: "graph = [[1,2,3],[0],[0],[0]]",
    output: "4",
    explanation: "1 → 0 → 2 → 0 → 3 visits all four nodes in 4 edges.",
  },
  tags: ["Graph", "Breadth-First Search", "Bitmask", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-bfs",
      name: "Plain BFS (no dedup)",
      tagline: "Breadth-first search over walks, storing every walk - correct, but states repeat forever.",
      time: "Exponential",
      space: "Exponential",
      pseudocode: [
        "full = (1 << n) - 1",
        "queue = [(i, 1 << i, 0) for every start i]",
        "while queue:",
        "    node, mask, steps = pop left",
        "    if mask == full: return steps",
        "    for nei in graph[node]:",
        "        push (nei, mask | (1 << nei), steps + 1)",
      ],
      code: `from collections import deque

def shortest_path_length(graph):
    n = len(graph)
    full = (1 << n) - 1
    queue = deque()
    for i in range(n):
        queue.append((i, 1 << i, 0))
    while queue:
        node, mask, steps = queue.popleft()
        if mask == full:
            return steps
        for nei in graph[node]:
            queue.append((nei, mask | (1 << nei), steps + 1))`,
      steps: [
        {
          title: "Encode what we have visited as bits",
          body:
            "A walk only cares about two things: where it is (`node`) and which nodes it has already touched (`mask`). Bit `i` of the mask is 1 when node `i` was visited.\n\nWith `n = 4`, the goal mask is `full = 1111`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2, 3" },
                { key: "1", value: "→ 0" },
                { key: "2", value: "→ 0" },
                { key: "3", value: "→ 0" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "full", value: "1111" }] },
          ],
        },
        {
          title: "Seed the queue with every start",
          body:
            "A path may begin anywhere, so all four single-node states enter the queue at distance 0: `(0,0001)`, `(1,0010)`, `(2,0100)`, `(3,1000)`.\n\nBFS processes them level by level, so the first time the goal mask appears it is at the shortest distance.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue (front → back)",
              values: ["(0,0001,0)", "(1,0010,0)", "(2,0100,0)", "(3,1000,0)"],
            },
          ],
        },
        {
          title: "Pop (0,0001,0)",
          body:
            "The mask `0001` is not `1111`, so this state is expanded: every neighbour of 0 is pushed with its bit added.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "0" },
                { name: "mask", value: "0001" },
                { name: "steps", value: "0" },
                { name: "mask == full?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push 1, 2, 3 from node 0",
          body:
            "For each neighbour the new mask is `mask | (1 << nei)`. The arithmetic is shown before anything is pushed: `0001 | 0010 = 0011`, `0001 | 0100 = 0101`, `0001 | 1000 = 1001`.\n\nAll three states land in the queue at `steps = 1`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0001",
              op: "|",
              right: "0010",
              result: "0011",
              verdict: "match",
              verdictText: "visited {0,1}",
            },
            {
              kind: "calc",
              left: "0001",
              op: "|",
              right: "0100",
              result: "0101",
              verdictText: "visited {0,2}",
            },
            {
              kind: "calc",
              left: "0001",
              op: "|",
              right: "1000",
              result: "1001",
              verdictText: "visited {0,3}",
            },
          ],
        },
        {
          title: "Pop (1,0010,0) → push (0,0011,1)",
          body:
            "From node 1 the only neighbour is 0: `0010 | 0001 = 0011`, pushed at distance 1.\n\nNote this is the same `(node, mask)` pair that another walk already produced - but nothing remembers that yet.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0010",
              op: "|",
              right: "0001",
              result: "0011",
              verdictText: "visited {0,1}",
            },
            {
              kind: "array",
              label: "queue (front → back)",
              values: ["(2,0100,0)", "(3,1000,0)", "(1,0011,1)", "(2,0101,1)", "(3,1001,1)", "(0,0011,1)"],
              caption: "the queue keeps growing",
            },
          ],
        },
        {
          title: "The same state appears again",
          body:
            "Popping `(1,0011,1)` later pushes `(0,0011,2)` - the exact `(node, mask)` pair we already had at distance 1, now stored again at distance 2.\n\nEvery revisit creates a copy. The queue grows exponentially while all those copies can never improve the answer.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "same key, different distance",
              entries: [
                { key: "(0, 0011)", value: "steps 1", state: "found" },
                { key: "(0, 0011)", value: "steps 2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "useful copies", value: "1" }, { name: "stored copies", value: "2" }],
            },
          ],
        },
        {
          title: "Pop (0,0011,1) → push masks 0111, 1011",
          body:
            "Following one useful copy: node 0 is reached with `{0,1}` already visited at distance 1. Its neighbours 2 and 3 give `0011 | 0100 = 0111` and `0011 | 1000 = 1011`, both pushed at distance 2.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0011",
              op: "|",
              right: "0100",
              result: "0111",
              verdictText: "visited {0,1,2}",
            },
            {
              kind: "calc",
              left: "0011",
              op: "|",
              right: "1000",
              result: "1011",
              verdictText: "visited {0,1,3}",
            },
          ],
        },
        {
          title: "Pop (2,0111,2) → push (0,0111,3)",
          body:
            "From node 2 with `{0,1,2}` visited, the only neighbour is 0, and `0111 | 0001 = 0111` adds nothing new. The walk still costs one edge, so `(0,0111,3)` is pushed.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0111",
              op: "|",
              right: "0001",
              result: "0111",
              verdictText: "0 was already visited",
            },
          ],
        },
        {
          title: "Pop (0,0111,3) → push (3,1111,4)",
          body:
            "Now `0111 | 1000 = 1111` - the full mask. The state `(3,1111,4)` enters the queue at distance 4.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "0111",
              op: "|",
              right: "1000",
              result: "1111",
              verdict: "match",
              verdictText: "all four nodes visited",
            },
          ],
        },
        {
          title: "Pop (3,1111,4) → return 4",
          body:
            "BFS pops states in increasing distance, so the first state with `mask == full` is optimal: 4.\n\nThe algorithm is correct but the missing `seen` check makes it exponentially wasteful - the next approach fixes exactly that.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "mask", value: "1111" },
                { name: "steps", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "1 → 0 → 2 → 0 → 3" },
          ],
        },
      ],
    },
    {
      id: "bfs-per-start",
      name: "BFS from each start + seen set",
      tagline: "Deduplicate (node, mask) states inside each BFS, and run one BFS per starting node.",
      time: "O(n² · 2ⁿ)",
      space: "O(n · 2ⁿ)",
      pseudocode: [
        "full = (1 << n) - 1",
        "best = infinity",
        "for start in 0..n-1:",
        "    seen = {(start, 1 << start)}",
        "    queue = [(start, 1 << start, 0)]",
        "    while queue:",
        "        node, mask, steps = pop left",
        "        if mask == full: best = min(best, steps); break",
        "        for nei in graph[node]:",
        "            new_mask = mask | (1 << nei)",
        "            if (nei, new_mask) not in seen:",
        "                seen.add((nei, new_mask))",
        "                push (nei, new_mask, steps + 1)",
        "return best",
      ],
      code: `from collections import deque

def shortest_path_length(graph):
    n = len(graph)
    full = (1 << n) - 1
    best = float("inf")
    for start in range(n):
        seen = {(start, 1 << start)}
        queue = deque([(start, 1 << start, 0)])
        while queue:
            node, mask, steps = queue.popleft()
            if mask == full:
                best = min(best, steps)
                break
            for nei in graph[node]:
                state = (nei, mask | (1 << nei))
                if state not in seen:
                    seen.add(state)
                    queue.append((nei, mask | (1 << nei), steps + 1))
    return best`,
      steps: [
        {
          title: "Fix a start: 1",
          body:
            "Now the BFS is run separately from every starting node, and each run remembers which `(node, mask)` pairs it has already queued.\n\nStart with 1: `seen = {(1, 0010)}`, queue = one entry at distance 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "(1, 0010)", value: "steps 0", state: "new" }],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(1,0010,0)"],
            },
          ],
        },
        {
          title: "Pop (1,0010,0) → 0 is new",
          body:
            "Mask `0010` is not `1111`. Neighbour 0 gives `0010 | 0001 = 0011`; that pair is not in `seen`, so it is recorded and queued at distance 1.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "0010",
              op: "|",
              right: "0001",
              result: "0011",
              verdictText: "visited {0,1}",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(1, 0010)", value: "steps 0" },
                { key: "(0, 0011)", value: "steps 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0011,1) → 2 is new",
          body:
            "From node 0, neighbour 2: `0011 | 0100 = 0111`. Not seen before, so `(2, 0111)` is queued at distance 2.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "0011",
              op: "|",
              right: "0100",
              result: "0111",
              verdictText: "visited {0,1,2}",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0011)", value: "steps 1" },
                { key: "(2, 0111)", value: "steps 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,0111,2) → 0 again",
          body:
            "Neighbour 0: `0111 | 0001 = 0111`. The mask does not change because 0 was visited long ago, but the position does - `(0, 0111)` is a new pair, queued at distance 3.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "0111",
              op: "|",
              right: "0001",
              result: "0111",
              verdictText: "0 already visited, position changes",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(2, 0111)", value: "steps 2" },
                { key: "(0, 0111)", value: "steps 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0111,3) → 3 is new",
          body:
            "`0111 | 1000 = 1111`, the full mask, queued at distance 4.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "0111",
              op: "|",
              right: "1000",
              result: "1111",
              verdict: "match",
              verdictText: "all four nodes visited",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "(3, 1111)", value: "steps 4", state: "new" }],
            },
          ],
        },
        {
          title: "Pop (3,1111,4) → best = 4",
          body:
            "The popped state has the full mask. Inside one BFS the first such pop is the shortest for that start, so `best = 4` and the run stops.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "mask", value: "1111" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Repeat for every start → min is 4",
          body:
            "Start 0 needs 5 edges, while starts 2 and 3 are symmetric to 1 and also need 4. `best` keeps the minimum: 4.\n\nDeduplication makes each run polynomial in the state space, but we still pay for `n` separate runs.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "best per start",
              values: ["start 0: 5", "start 1: 4", "start 2: 4", "start 3: 4"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "minimum over all starts" },
          ],
        },
      ],
    },
    {
      id: "multi-source-bfs",
      name: "Multi-source BFS",
      tagline: "Seed every start at once and let one shared BFS explore all walks together.",
      time: "O(n · 2ⁿ)",
      space: "O(n · 2ⁿ)",
      pseudocode: [
        "full = (1 << n) - 1",
        "queue = deque()",
        "seen = set()",
        "for i in 0..n-1:",
        "    push (i, 1 << i, 0); seen.add((i, 1 << i))",
        "while queue:",
        "    node, mask, steps = pop left",
        "    if mask == full: return steps",
        "    for nei in graph[node]:",
        "        new_mask = mask | (1 << nei)",
        "        if (nei, new_mask) not in seen:",
        "            seen.add((nei, new_mask)); push (nei, new_mask, steps + 1)",
      ],
      code: `from collections import deque

def shortest_path_length(graph):
    n = len(graph)
    full = (1 << n) - 1
    queue = deque()
    seen = set()
    for i in range(n):
        queue.append((i, 1 << i, 0))
        seen.add((i, 1 << i))
    while queue:
        node, mask, steps = queue.popleft()
        if mask == full:
            return steps
        for nei in graph[node]:
            new_mask = mask | (1 << nei)
            if (nei, new_mask) not in seen:
                seen.add((nei, new_mask))
                queue.append((nei, new_mask, steps + 1))`,
      steps: [
        {
          title: "Seed all starts at once",
          body:
            "Instead of restarting the BFS, put every starting state in the same queue at distance 0, and share one `seen` set across all of them.\n\nThis is exactly a BFS on the state graph `(node, mask)` with 4 sources.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0001)", value: "steps 0", state: "new" },
                { key: "(1, 0010)", value: "steps 0", state: "new" },
                { key: "(2, 0100)", value: "steps 0", state: "new" },
                { key: "(3, 1000)", value: "steps 0", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue size", value: "4" }, { name: "full", value: "1111" }] },
          ],
        },
        {
          title: "Pop (0,0001,0): push three states",
          body:
            "Mask `0001` is not full. For neighbours 1, 2, 3 compute `0001 | 0010 = 0011`, `0001 | 0100 = 0101`, `0001 | 1000 = 1001` - all new, all pushed at distance 1.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "0001",
              op: "|",
              right: "0010",
              result: "0011",
              verdictText: "visited {0,1}",
            },
            {
              kind: "calc",
              left: "0001",
              op: "|",
              right: "0100",
              result: "0101",
              verdictText: "visited {0,2}",
            },
            {
              kind: "calc",
              left: "0001",
              op: "|",
              right: "1000",
              result: "1001",
              verdictText: "visited {0,3}",
            },
            {
              kind: "hash",
              label: "seen (added)",
              entries: [
                { key: "(1, 0011)", value: "steps 1", state: "new" },
                { key: "(2, 0101)", value: "steps 1", state: "new" },
                { key: "(3, 1001)", value: "steps 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,0010,0): nothing new",
          body:
            "`0010 | 0001 = 0011` - but `(0, 0011)` is already in `seen`, so the check `(nei, new_mask) not in seen` is false and nothing is pushed.\n\nOne shared set kills the duplicates that the plain BFS kept.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "0010",
              op: "|",
              right: "0001",
              result: "0011",
              verdictText: "already seen as (0, 0011)",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "(0, 0011)", value: "steps 1", state: "found" }],
            },
          ],
        },
        {
          title: "Pop (2,0100,0) and (3,1000,0): nothing new",
          body:
            "`0100 | 0001 = 0101` is already `(0, 0101)`, and `1000 | 0001 = 1001` is already `(0, 1001)`. Both starts are absorbed by states discovered from start 0.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "0100",
              op: "|",
              right: "0001",
              result: "0101",
              verdictText: "already seen",
            },
            {
              kind: "calc",
              left: "1000",
              op: "|",
              right: "0001",
              result: "1001",
              verdictText: "already seen",
            },
          ],
        },
        {
          title: "Pop (0,0011,1): push 0111 and 1011",
          body:
            "Now the walk has visited `{0,1}` and stands on 0. Neighbours 2 and 3 give `0011 | 0100 = 0111` and `0011 | 1000 = 1011`, both new at distance 2.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "0011",
              op: "|",
              right: "0100",
              result: "0111",
              verdictText: "visited {0,1,2}",
            },
            {
              kind: "calc",
              left: "0011",
              op: "|",
              right: "1000",
              result: "1011",
              verdictText: "visited {0,1,3}",
            },
            {
              kind: "hash",
              label: "seen (added)",
              entries: [
                { key: "(2, 0111)", value: "steps 2", state: "new" },
                { key: "(3, 1011)", value: "steps 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0101,1): only 1101 is new",
          body:
            "`0101 | 0010 = 0111` is already seen, but `0101 | 1000 = 1101` is new at distance 2. The pop `(0,1001,1)` afterwards adds nothing: `1011` and `1101` already exist.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "0101",
              op: "|",
              right: "1000",
              result: "1101",
              verdictText: "visited {0,2,3}",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(2, 0111)", value: "steps 2", state: "found" },
                { key: "(3, 1101)", value: "steps 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,0111,2): (0,0111) at 3",
          body:
            "`0111 | 0001 = 0111` - node 0 is already in the mask, so only the position changes. `(0, 0111)` is new, pushed at distance 3.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "0111",
              op: "|",
              right: "0001",
              result: "0111",
              verdictText: "mask unchanged",
            },
          ],
        },
        {
          title: "Pop (0,0111,3): push (3,1111) at 4",
          body:
            "`0111 | 1000 = 1111` reaches the full mask, so `(3, 1111)` is queued at distance 4.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "0111",
              op: "|",
              right: "1000",
              result: "1111",
              verdict: "match",
              verdictText: "all nodes visited",
            },
          ],
        },
        {
          title: "Pop (3,1111,4) → return 4",
          body:
            "The full mask is popped at distance 4. Because this is a single BFS over all starts at once, that is the global shortest path - no per-start loop, no `min`.\n\nEach `(node, mask)` pair is queued at most once, so the work is O(n · 2ⁿ).",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "mask", value: "1111" },
                { name: "steps", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n · 2ⁿ) · 1 → 0 → 2 → 0 → 3" },
          ],
        },
      ],
    },
  ],
};
