import type { Lesson } from "../../lib/types";

export const jumpGameIV: Lesson = {
  question: 1345,
  statement:
    "You are given an array of integers `arr` and start at index 0. In one step you can jump to `i + 1`, to `i - 1` (while staying inside the array), or to any index `j` where `arr[j] == arr[i]`. Return the minimum number of steps to reach the last index.",
  example: {
    input: "arr = [100, -23, -23, 404, 100, 23, 23, 23, 3, 404]",
    output: "3",
    explanation: "0 → 4 (both are 100), 4 → 3 (adjacent), 3 → 9 (both are 404).",
  },
  tags: ["Array", "Breadth-First Search", "Hash Table"],
  approaches: [
    {
      id: "bfs-full-groups",
      name: "BFS over full neighbour lists",
      tagline: "Plain BFS - but every pop rescans the whole group of equal values.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "groups = defaultdict(list)",
        "for i, x in enumerate(arr):",
        "    groups[x].append(i)",
        "dist = {0: 0}; q = deque([0])",
        "while q:",
        "    pos = q.popleft()",
        "    if pos == n - 1: return dist[pos]",
        "    for nxt in [pos-1, pos+1] + groups[arr[pos]]:",
        "        if in bounds and not visited:",
        "            dist[nxt] = dist[pos] + 1",
        "            q.append(nxt)",
      ],
      code: `from collections import deque, defaultdict

def min_jumps(arr):
    n = len(arr)
    groups = defaultdict(list)
    for i, x in enumerate(arr):
        groups[x].append(i)
    dist = {0: 0}
    q = deque([0])
    while q:
        pos = q.popleft()
        if pos == n - 1:
            return dist[pos]
        for nxt in [pos - 1, pos + 1] + groups[arr[pos]]:
            if 0 <= nxt < n and nxt not in dist:
                dist[nxt] = dist[pos] + 1
                q.append(nxt)
    return dist[n - 1]`,
      steps: [
        {
          title: "Group equal values first",
          body:
            "A value-jump needs to know **where** a value lives, so build an index list per value: 100 → [0, 4], -23 → [1, 2], 404 → [3, 9], 23 → [5, 6, 7], 3 → [8].\n\nThese lists never change - and in this version they are scanned again and again.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[0, 4]" },
                { key: "-23", value: "[1, 2]" },
                { key: "404", value: "[3, 9]" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
          ],
        },
        {
          title: "BFS starts at index 0",
          body:
            "Breadth-first search expands positions in order of distance, so the first time the last index is reached its distance is minimal. `dist[0] = 0` and the queue is `[0]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[0]" },
                { name: "dist[0]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 0: three kinds of neighbours",
          body:
            "From `pos = 0` the moves are `-1` (outside the array), `1` (one step right), and every index holding 100: `[0, 4]`. Index 0 itself is already visited.\n\nFresh neighbours: 1 and 4.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "active", 4: "compare" },
              pointers: [{ name: "pos", index: 0 }],
              connectors: [
                { from: 0, to: 4, label: "same 100", tone: "amber" },
                { from: 0, to: 1, label: "+1", tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "neighbours", value: "-1, 1, [0, 4]" }],
            },
          ],
        },
        {
          title: "Enqueue 1 and 4 at distance 1",
          body:
            "Both pass the bounds and visited checks, so `dist[1] = dist[4] = 1` and the queue becomes `[1, 4]`.\n\nThe 100 group was scanned completely even though only 4 was new - and it will be scanned again each time another 100 is popped.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "visited", 1: "active", 4: "active" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[0, 4]", state: "active" },
                { key: "-23", value: "[1, 2]" },
                { key: "404", value: "[3, 9]" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[1, 4]" },
                { name: "dist[1]", value: "1" },
                { name: "dist[4]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 (-23): the group is rescanned",
          body:
            "`pos = 1`: neighbours are 0, 2 and the whole -23 group `[1, 2]`. Both 0 and 1 are already visited, so only 2 enters at distance 2.\n\nThe group list was walked end to end to find a single new node.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "pos", index: 1 }],
              connectors: [
                { from: 1, to: 2, label: "same -23", tone: "amber" },
                { from: 1, to: 0, label: "-1", tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[0, 4]" },
                { key: "-23", value: "[1, 2]", state: "active" },
                { key: "404", value: "[3, 9]" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[4, 2]" },
                { name: "dist[2]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 4 (100): the same group again",
          body:
            "`pos = 4`: neighbours are 3, 5 and `[0, 4]` once more. The 100 group is rescanned a second time; only 3 and 5 are new, at distance 2.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 4: "active", 3: "compare", 5: "compare" },
              pointers: [{ name: "pos", index: 4 }],
              connectors: [{ from: 4, to: 0, label: "same 100 again", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[2, 3, 5]" },
                { name: "dist[3]", value: "2" },
                { name: "dist[5]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: wasted work",
          body:
            "`pos = 2`: neighbours 1, 3 and `[1, 2]` - all visited. The pop discovers nothing, yet still scans the whole -23 group.\n\nIf every value were equal, every pop would scan n neighbours: O(n²) total.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "The cost of rescanning",
            text: "Group lists are walked for every popped index, even when every member is already visited. That repeated scan is what makes this version quadratic in the worst case.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "vars",
              items: [{ name: "queue", value: "[3, 5]" }],
            },
          ],
        },
        {
          title: "Pop 3 (404) → discover 9",
          body:
            "`pos = 3`: neighbours are 2, 4 and the 404 group `[3, 9]`. Index 9 is new, so `dist[9] = dist[3] + 1 = 3` and it enters the queue.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 3: "active", 9: "compare" },
              pointers: [{ name: "pos", index: 3 }],
              connectors: [{ from: 3, to: 9, label: "same 404", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[5, 9]" },
                { name: "dist[9]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 5 (23) → enqueue 6, 7",
          body:
            "`pos = 5`: neighbours are 4, 6 and `[5, 6, 7]`. Index 4 is visited; 6 and 7 enter at distance 3.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 5: "active", 6: "compare", 7: "compare" },
              pointers: [{ name: "pos", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[9, 6, 7]" },
                { name: "dist[6]", value: "3" },
                { name: "dist[7]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 9: it is the last index",
          body:
            "9 is at the front of the queue and equals `n - 1`, so return `dist[9] = 3`. BFS order guarantees that no shorter path exists.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 9: "found" },
              pointers: [{ name: "pos", index: 9 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) worst case · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-burn-groups",
      name: "BFS + burn value groups",
      tagline: "Expand each value group exactly once: after that, its indices are already in the queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "groups = defaultdict(list)",
        "for i, x in enumerate(arr):",
        "    groups[x].append(i)",
        "dist = {0: 0}; q = deque([0])",
        "while q:",
        "    pos = q.popleft()",
        "    if pos == n - 1: return dist[pos]",
        "    nxts = [pos-1, pos+1] + groups[arr[pos]]",
        "    groups[arr[pos]] = []      # burn the group",
        "    for nxt in nxts:",
        "        if in bounds and not visited:",
        "            dist[nxt] = dist[pos] + 1",
        "            q.append(nxt)",
      ],
      code: `from collections import deque, defaultdict

def min_jumps(arr):
    n = len(arr)
    groups = defaultdict(list)
    for i, x in enumerate(arr):
        groups[x].append(i)
    dist = {0: 0}
    q = deque([0])
    while q:
        pos = q.popleft()
        if pos == n - 1:
            return dist[pos]
        nxts = [pos - 1, pos + 1] + groups[arr[pos]]
        groups[arr[pos]] = []          # burn: never expand this value again
        for nxt in nxts:
            if 0 <= nxt < n and nxt not in dist:
                dist[nxt] = dist[pos] + 1
                q.append(nxt)
    return dist[n - 1]`,
      steps: [
        {
          title: "Group equal values once",
          body:
            "Same grouping as before: 100 → [0, 4], -23 → [1, 2], 404 → [3, 9], 23 → [5, 6, 7], 3 → [8].\n\nThe difference comes later: each group will be used **once** and then burned.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[0, 4]" },
                { key: "-23", value: "[1, 2]" },
                { key: "404", value: "[3, 9]" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
          ],
        },
        {
          title: "BFS starts at index 0",
          body:
            "`dist[0] = 0`, queue `[0]`. A distance is recorded the moment a position is first discovered, so every position enters the queue at most once.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[0]" },
                { name: "dist[0]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 0: list the neighbours",
          body:
            "From `pos = 0`: `-1` is outside, `1` is adjacent, and the 100 group is `[0, 4]`. Index 0 itself is already visited.\n\nFresh neighbours: 1 and 4.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "active", 4: "compare" },
              pointers: [{ name: "pos", index: 0 }],
              connectors: [
                { from: 0, to: 4, label: "same 100", tone: "amber" },
                { from: 0, to: 1, label: "+1", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "nxts", value: "-1, 1, [0, 4]" }] },
          ],
        },
        {
          title: "Burn the 100 group",
          body:
            "Every index worth reaching through value 100 is in the neighbour list right now, so empty the list: `groups[100] = []`.\n\nNo later pop of a 100 will scan it again - this single line is the whole optimisation.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why burning is safe",
            text: "All members of the group are relaxed during this pop (they are all in nxts). Any future visit through this value would only rediscover visited indices, so the list can be thrown away.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[]", state: "muted" },
                { key: "-23", value: "[1, 2]" },
                { key: "404", value: "[3, 9]" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 1 and 4 at distance 1",
          body:
            "Both are in bounds and unvisited: `dist[1] = dist[4] = 1`, queue `[1, 4]`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 0: "visited", 1: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[1, 4]" },
                { name: "dist[1]", value: "1" },
                { name: "dist[4]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 1: burn -23, enqueue 2",
          body:
            "`pos = 1`: neighbours are 0, 2 and `[1, 2]`. Burn -23 immediately, then only 2 is new: `dist[2] = 2`.\n\nQueue: `[4, 2]`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[]", state: "muted" },
                { key: "-23", value: "[]", state: "muted" },
                { key: "404", value: "[3, 9]" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[4, 2]" },
                { name: "dist[2]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 4: neighbours without the group",
          body:
            "`pos = 4`: neighbours are 3, 5 and the 100 group - which is now empty. Enqueue 3 and 5 at distance 2.\n\nIn the naive version this pop rescanned `[0, 4]`; here it does zero extra work.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 4: "active", 3: "compare", 5: "compare" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[2, 3, 5]" },
                { name: "dist[3]", value: "2" },
                { name: "dist[5]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: group already empty",
          body:
            "`pos = 2`: neighbours are 1, 3 and the -23 group `[]`. Both positions are visited anyway - nothing to do, and nothing to scan.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "vars", items: [{ name: "queue", value: "[3, 5]" }] },
          ],
        },
        {
          title: "Pop 3: burn 404 → enqueue 9",
          body:
            "`pos = 3`: neighbours are 2, 4 and `[3, 9]`. Burn 404, then 9 is new: `dist[9] = dist[3] + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 3: "active", 9: "compare" },
              pointers: [{ name: "pos", index: 3 }],
              connectors: [{ from: 3, to: 9, label: "same 404", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "100", value: "[]", state: "muted" },
                { key: "-23", value: "[]", state: "muted" },
                { key: "404", value: "[]", state: "muted" },
                { key: "23", value: "[5, 6, 7]" },
                { key: "3", value: "[8]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[5, 9]" },
                { name: "dist[9]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 5: burn 23 → enqueue 6, 7",
          body:
            "`pos = 5`: neighbours are 4, 6 and `[5, 6, 7]`. Burn 23; 6 and 7 enter at distance 3.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 5: "active", 6: "compare", 7: "compare" },
              pointers: [{ name: "pos", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[9, 6, 7]" },
                { name: "dist[6]", value: "3" },
                { name: "dist[7]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop 9: the last index → return 3",
          body:
            "9 equals `n - 1`, so return `dist[9] = 3`.\n\nEach index is enqueued once and each group is expanded once, so the total work is O(n).",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [100, -23, -23, 404, 100, 23, 23, 23, 3, 404],
              states: { 9: "found" },
              pointers: [{ name: "pos", index: 9 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
