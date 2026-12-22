import type { Lesson } from "../../lib/types";

export const processTasksUsingServers: Lesson = {
  question: 1882,
  statement:
    "You are given `servers`, where `servers[i]` is the weight of server `i`, and `tasks`, where `tasks[j]` is how many seconds task `j` needs. Task `j` arrives at time `j` and is assigned to a free server - the one with the smallest weight, ties broken by smallest index. If every server is busy, wait until one frees up. A server that finishes at time `t` is free at time `t`. Return `ans`, where `ans[j]` is the server that handled task `j`.",
  example: {
    input: "servers = [3, 3, 2], tasks = [1, 2, 3, 2, 1, 2]",
    output: "[2, 2, 0, 2, 1, 2]",
    explanation:
      "Server 2 (weight 2) wins whenever it is free; at time 2 servers 0 and 1 tie on weight 3, so the smaller index (server 0) is chosen.",
  },
  tags: ["Array", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-every-server",
      name: "Scan every server",
      tagline: "For each task, look at all servers, pick the best free one, and update its free time.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "free_at = [0] * n                      # all servers idle at time 0",
        "ans = []",
        "for j, dur in enumerate(tasks):",
        "    t = max(j, min(free_at))           # wait if everyone is busy",
        "    best = -1",
        "    for s in 0 .. n-1:",
        "        if free_at[s] <= t:            # server s is free",
        "            if best == -1 or (weight[s], s) < (weight[best], best):",
        "                best = s",
        "    ans.append(best)",
        "    free_at[best] = t + dur",
        "return ans",
      ],
      code: `def assign_tasks(servers, tasks):
    n = len(servers)
    free_at = [0] * n
    ans = []
    for j, dur in enumerate(tasks):
        t = max(j, min(free_at))
        best = -1
        for s in range(n):
            if free_at[s] <= t:
                if best == -1 or (servers[s], s) < (servers[best], best):
                    best = s
        ans.append(best)
        free_at[best] = t + dur
    return ans`,
      steps: [
        {
          title: "Three servers, all idle",
          body:
            "`free_at[s]` is the first time server s can take work - all zeros means everyone is idle right now. `ans` collects the chosen server for each task, in order.\n\nTask j arrives at time j, so task 0 is due immediately.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "servers",
              values: [3, 3, 2],
              indexLabels: ["s0", "s1", "s2"],
              caption: "weight of each server",
            },
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
              caption: "0 = idle right now",
            },
            {
              kind: "vars",
              items: [
                { name: "ans", value: "[]" },
                { name: "tasks", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Task 0 at t = 0",
          body:
            "`t = max(j, min(free_at)) = max(0, 0) = 0` - some server is free at time 0, so no waiting.\n\nAll three servers are free, so the weights decide: 3, 3 and 2. The smallest is 2, on server 2.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "When everyone is busy",
            text: "min(free_at) would be greater than j, and max(j, min(free_at)) jumps the clock forward to the first time a server frees up.",
          },
          visual: [
            {
              kind: "array",
              label: "servers",
              values: [3, 3, 2],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "dur", value: "1" },
                { name: "t", value: "0" },
                { name: "pick", value: "s2 (w = 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Assign task 0 → server 2",
          body:
            "`free_at[2] = t + dur = 0 + 1 = 1`, so server 2 is busy until time 1, and `ans = [2]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "ans",
              values: [2],
              indexLabels: ["task 0"],
              states: { 0: "found" },
            },
            { kind: "calc", label: "free_at[2] = t + dur", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Task 1 at t = 1: server 2 just freed",
          body:
            "`t = max(1, min([0, 0, 1])) = max(1, 0) = 1`. A server that finishes at time t is free at time t, and `free_at[2] = 1 <= 1` - so all three are available again.\n\nThe smallest weight is still 2 → server 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "found", 1: "found", 2: "compare" },
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "True",
              verdictText: "server 2 is free at t = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "dur", value: "2" },
                { name: "t", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Assign task 1 → server 2 again",
          body:
            "`free_at[2] = 1 + 2 = 3` and `ans = [2, 2]`.\n\nServer 2 has now handled both tasks because its weight is the smallest - the other two only get work when it is busy.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 3],
              indexLabels: ["s0", "s1", "s2"],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "ans",
              values: [2, 2],
              indexLabels: ["task 0", "task 1"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "free_at[2] = t + dur", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Task 2: tie-break between servers 0 and 1",
          body:
            "At t = 2, server 2 is still busy (`free_at[2] = 3 > 2`), so only servers 0 and 1 are free.\n\nTheir weights both equal 3, so the pair comparison decides: `(3, 0) < (3, 1)` because `0 < 1` - server 0 is the better pick.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "servers",
              values: [3, 3, 2],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "compare", 1: "compare", 2: "out" },
            },
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 3],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "calc",
              left: "(3, s0)",
              op: "<",
              right: "(3, s1)",
              result: "True",
              verdict: "match",
              verdictText: "equal weight → smaller index wins",
            },
          ],
        },
        {
          title: "Assign task 2 → server 0",
          body: "`free_at[0] = 2 + 3 = 5` and `ans = [2, 2, 0]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [5, 0, 3],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "active", 1: "muted", 2: "out" },
            },
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0],
              indexLabels: ["task 0", "task 1", "task 2"],
              states: { 2: "found" },
            },
            { kind: "calc", label: "free_at[0] = t + dur", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Task 3 → server 2 (frees at t = 3)",
          body:
            "At t = 3, `free_at[2] = 3 <= 3` and `free_at[1] = 0`; server 0 is still busy until 5.\n\nWeights 2 (server 2) vs 3 (server 1): server 2 again. `free_at[2] = 3 + 2 = 5`, `ans = [2, 2, 0, 2]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [5, 0, 5],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "out", 1: "found", 2: "active" },
            },
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0, 2],
              indexLabels: ["task 0", "task 1", "task 2", "task 3"],
              states: { 3: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "3",
              result: "True",
              verdictText: "server 2 is free at t = 3",
            },
          ],
        },
        {
          title: "Task 4 → server 1 (the only free one)",
          body:
            "At t = 4, `free_at = [5, 0, 5]`: servers 0 and 2 are busy, only server 1 can start.\n\n`free_at[1] = 4 + 1 = 5`, `ans = [2, 2, 0, 2, 1]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [5, 5, 5],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "out", 1: "active", 2: "out" },
            },
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0, 2, 1],
              indexLabels: ["task 0", "task 1", "task 2", "task 3", "task 4"],
              states: { 4: "found" },
            },
            { kind: "calc", label: "free_at[1] = t + dur", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Task 5 → server 2 (all free at t = 5)",
          body:
            "At t = 5 every `free_at` equals 5, so all three servers are available and the smallest weight (2) wins one last time: `free_at[2] = 5 + 2 = 7`.\n\n`ans = [2, 2, 0, 2, 1, 2]` - this example never had to wait, but `t = max(j, min(free_at))` is exactly what would handle it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [5, 5, 7],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0, 2, 1, 2],
              indexLabels: ["task 0", "task 1", "task 2", "task 3", "task 4", "task 5"],
              states: { 5: "found" },
            },
            { kind: "calc", label: "free_at[2] = t + dur", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "Return ans",
          body: "All six tasks are placed; return the list of server indexes.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0, 2, 1, 2],
              indexLabels: ["t0", "t1", "t2", "t3", "t4", "t5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 2, 0, 2, 1, 2]",
              sub: "O(m·n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "two-heaps",
      name: "Two heaps",
      tagline: "One heap for free servers, one for busy ones - each task costs O(log n) instead of O(n).",
      time: "O((n + m) log n)",
      space: "O(n)",
      pseudocode: [
        "free = min-heap of (weight, index)",
        "busy = min-heap of (free_time, weight, index)",
        "ans = []",
        "for j, dur in enumerate(tasks):",
        "    if not free: j = busy[0].free_time     # wait for the first finish",
        "    while busy[0].free_time <= j:",
        "        move busy[0] into free",
        "    w, i = pop free                       # smallest weight, then index",
        "    ans.append(i)",
        "    push (j + dur, w, i) into busy",
        "return ans",
      ],
      code: `import heapq

def assign_tasks(servers, tasks):
    free = [(w, i) for i, w in enumerate(servers)]
    heapq.heapify(free)
    busy = []                        # (free_time, weight, index)
    ans = []
    for j, dur in enumerate(tasks):
        if not free and busy:        # everyone busy: wait
            j = busy[0][0]
        while busy and busy[0][0] <= j:
            _, w, i = heapq.heappop(busy)
            heapq.heappush(free, (w, i))
        w, i = heapq.heappop(free)
        ans.append(i)
        heapq.heappush(busy, (j + dur, w, i))
    return ans`,
      steps: [
        {
          title: "Two heaps, two jobs",
          body:
            "`free` is a min-heap of `(weight, index)`: the server we should use next is always at index 0. `busy` holds `(free_time, weight, index)` for working servers, so the earliest finish is also at index 0.\n\nEvery heap operation is O(log n), which is what makes this fast.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: ["(2, s2)", "(3, s0)", "(3, s1)"],
              states: { 0: "active" },
              caption: "smallest (weight, index) first",
            },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [],
              emptyHint: "no server is busy",
            },
            { kind: "vars", items: [{ name: "ans", value: "[]" }] },
          ],
        },
        {
          title: "Task 0 at t = 0: pop server 2",
          body:
            "`free` is not empty, so no waiting; `busy` is empty, so nothing is released.\n\nPop the top of `free`: `(2, s2)` - server 2 has the smallest weight. `ans = [2]`, then push `(0 + 1, 2, 2)` into `busy`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "free (min-heap)", values: ["(3, s0)", "(3, s1)"] },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [{ key: "t = 1", value: "s2 · w = 2", state: "new" }],
            },
            { kind: "array", label: "ans", values: [2], states: { 0: "found" } },
            { kind: "calc", label: "busy until", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Task 1 at t = 1: release server 2",
          body:
            "Look at the top of `busy`: `free_time = 1 <= 1`, so server 2 finished just in time. Pop `(1, 2, 2)` from `busy` and push `(2, 2)` back into `free`.\n\nNow `free` is whole again: `[(2, s2), (3, s0), (3, s1)]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: ["(2, s2)", "(3, s0)", "(3, s1)"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [],
              emptyHint: "server 2 released",
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "True",
              verdictText: "finished → move to free",
            },
          ],
        },
        {
          title: "Task 1 → server 2 again",
          body:
            "Pop `(2, s2)` - still the smallest weight. `ans = [2, 2]`, and it is busy until `1 + 2 = 3`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "free (min-heap)", values: ["(3, s0)", "(3, s1)"] },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [{ key: "t = 3", value: "s2 · w = 2", state: "new" }],
            },
            { kind: "array", label: "ans", values: [2, 2], states: { 1: "found" } },
            { kind: "calc", label: "busy until", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Task 2 → server 0 (tie-break)",
          body:
            "At t = 2 the busy top is `(3, 2, 2)`: `3 > 2`, so nothing is released and `free` stays `[(3, s0), (3, s1)]`.\n\nTheir weights tie, so the tuple order decides: `(3, 0) < (3, 1)` → server 0. `ans = [2, 2, 0]`, busy until `2 + 3 = 5`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "free (min-heap)", values: ["(3, s1)"] },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [
                { key: "t = 3", value: "s2 · w = 2" },
                { key: "t = 5", value: "s0 · w = 3", state: "new" },
              ],
            },
            { kind: "array", label: "ans", values: [2, 2, 0], states: { 2: "found" } },
            {
              kind: "calc",
              left: "(3, s0)",
              op: "<",
              right: "(3, s1)",
              result: "True",
              verdict: "match",
              verdictText: "equal weight → index 0 wins",
            },
          ],
        },
        {
          title: "Task 3 at t = 3: server 2 returns",
          body:
            "The busy top is `(3, 2, 2)`: `3 <= 3`, so server 2 is released into `free` as `(2, 2)` - straight to the top.\n\nThe remaining busy server finishes at 5.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: ["(2, s2)", "(3, s1)"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [{ key: "t = 5", value: "s0 · w = 3" }],
            },
            { kind: "array", label: "ans", values: [2, 2, 0], states: { 2: "found" } },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "3",
              result: "True",
              verdictText: "finished → move to free",
            },
          ],
        },
        {
          title: "Task 3 → server 2 again",
          body:
            "Pop `(2, s2)`: `ans = [2, 2, 0, 2]`, and it is busy until `3 + 2 = 5` - the same time as server 0.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "free (min-heap)", values: ["(3, s1)"] },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [
                { key: "t = 5", value: "s2 · w = 2", state: "new" },
                { key: "t = 5", value: "s0 · w = 3" },
              ],
            },
            { kind: "array", label: "ans", values: [2, 2, 0, 2], states: { 3: "found" } },
            { kind: "calc", label: "busy until", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Task 4 → server 1",
          body:
            "`free` holds only `(3, s1)`, so server 1 is next: `ans = [2, 2, 0, 2, 1]`, busy until `4 + 1 = 5`.\n\nNow `free` is empty and all three servers are busy, all finishing at t = 5.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [], caption: "empty - everyone is busy" },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [
                { key: "t = 5", value: "s2 · w = 2" },
                { key: "t = 5", value: "s0 · w = 3" },
                { key: "t = 5", value: "s1 · w = 3", state: "new" },
              ],
            },
            { kind: "array", label: "ans", values: [2, 2, 0, 2, 1], states: { 4: "found" } },
            { kind: "calc", label: "busy until", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Task 5: wait until t = 5, release all",
          body:
            "`free` is empty, so the clock is set to the earliest finish: `busy[0][0] = 5` - which is exactly now. The while loop then moves all three servers back into `free`.\n\nIf the next finish were later than j, this same line would jump the clock forward and the task would start then.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: ["(2, s2)", "(3, s0)", "(3, s1)"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "busy (min-heap)", entries: [], emptyHint: "all released at t = 5" },
            { kind: "vars", items: [{ name: "j", value: "5 (unchanged)" }, { name: "busy[0][0]", value: "5" }] },
          ],
        },
        {
          title: "Task 5 → server 2, done",
          body:
            "Pop `(2, s2)` one final time: `ans = [2, 2, 0, 2, 1, 2]`, busy until `5 + 2 = 7`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "free (min-heap)", values: ["(3, s0)", "(3, s1)"] },
            {
              kind: "hash",
              label: "busy (min-heap)",
              entries: [{ key: "t = 7", value: "s2 · w = 2", state: "new" }],
            },
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0, 2, 1, 2],
              states: { 5: "found" },
            },
            { kind: "calc", label: "busy until", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "Return ans",
          body:
            "Every task was assigned in O(log n) heap work instead of an O(n) scan - that is O((n + m) log n) overall.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [2, 2, 0, 2, 1, 2],
              indexLabels: ["t0", "t1", "t2", "t3", "t4", "t5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 2, 0, 2, 1, 2]",
              sub: "O((n + m) log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
