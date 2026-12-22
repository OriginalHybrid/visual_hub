import type { Lesson } from "../../lib/types";

export const busiestServers: Lesson = {
  question: 1606,
  statement:
    "You have `k` servers numbered `0` to `k-1`. Request `i` arrives at `arrival[i]`, takes `load[i]` time, and goes to server `i % k` if that server is free - otherwise to the next free server in round-robin order, wrapping past `k-1` back to `0`. A request is dropped when every server is busy. Return the ids of the servers that handled the most requests, sorted ascending.",
  example: {
    input: "k = 3, arrival = [1,2,3,4,5], load = [5,2,3,3,3]",
    output: "[1]",
    explanation:
      "Server 0 takes request 0, server 2 takes request 2, and server 1 takes requests 1 and 3. Request 4 finds every server busy and is dropped, so server 1 has the most (2).",
  },
  tags: ["Array", "Heap (Priority Queue)", "Ordered Set"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Keep every server's free time and scan in round-robin order for each request.",
      time: "O(n·k)",
      space: "O(k)",
      pseudocode: [
        "free_at = [0] * k",
        "count = [0] * k",
        "for i in range(len(arrival)):",
        "    t, dur = arrival[i], load[i]",
        "    for s in range(k):",
        "        j = (i + s) % k",
        "        if free_at[j] <= t:",
        "            count[j] += 1",
        "            free_at[j] = t + dur",
        "            break",
        "best = max(count)",
        "return [s for s in range(k) if count[s] == best]",
      ],
      code: `def busiest_servers(k, arrival, load):
    free_at = [0] * k
    count = [0] * k
    for i in range(len(arrival)):
        t, dur = arrival[i], load[i]
        for s in range(k):
            j = (i + s) % k
            if free_at[j] <= t:
                count[j] += 1
                free_at[j] = t + dur
                break
    best = max(count)
    return [s for s in range(k) if count[s] == best]`,
      steps: [
        {
          title: "Two arrays per server",
          body:
            "`free_at[s]` is the time server s finishes its current job (0 = idle right now), and `count[s]` is how many requests it has handled.\n\nRequests are processed in arrival order and each one prefers server `i % k` - with `k = 3` that is server 0, 1, 2, 0, 1, ...",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
              caption: "0 means idle right now",
            },
            {
              kind: "array",
              label: "count",
              values: [0, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "Request 0: hunt starts at server 0",
          body:
            "Request 0 arrives at `t = 1` and runs for `dur = 5`.\n\nThe scan begins at `j = i % k = 0 % 3 = 0` and then walks 0, 1, 2, 0, ... until it meets a server with `free_at[j] <= t`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [0, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "t", value: "1" },
                { name: "dur", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Server 0 is free → assign",
          body:
            "Check first: `free_at[0] = 0 <= 1` is true, so server 0 is idle.\n\nAssign it: `count[0]` becomes 1 and `free_at[0] = t + dur = 1 + 5 = 6`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [6, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "count",
              values: [1, 0, 0],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "0", op: "≤", right: "1", result: "True", verdict: "match", verdictText: "server 0 is idle" },
            { kind: "calc", label: "free_at[0]", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "Request 1 → server 1, free at 4",
          body:
            "`t = 2`, `dur = 2`, so the hunt starts at `1 % 3 = 1`. Server 1 is idle: `free_at[1] = 0 <= 2`.\n\n`count[1] = 1` and `free_at[1] = 2 + 2 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [6, 4, 0],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0],
              indexLabels: ["s0", "s1", "s2"],
              states: { 1: "found" },
            },
            { kind: "calc", left: "0", op: "≤", right: "2", result: "True", verdictText: "server 1 is idle" },
            { kind: "calc", label: "free_at[1]", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "Request 2 → server 2, free at 6",
          body:
            "`t = 3`, `dur = 3`, start at 2. Server 2 is idle (`0 <= 3`).\n\n`count[2] = 1` and `free_at[2] = 3 + 3 = 6`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [6, 4, 6],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            {
              kind: "array",
              label: "count",
              values: [1, 1, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 2: "found" },
            },
            { kind: "calc", left: "0", op: "≤", right: "3", result: "True", verdictText: "server 2 is idle" },
            { kind: "calc", label: "free_at[2]", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Request 3: server 0 busy, server 1 free",
          body:
            "`t = 4`, start at `3 % 3 = 0`. But `free_at[0] = 6 > 4`: busy. The scan moves on to server 1: `free_at[1] = 4 <= 4` - it just finished.\n\nServer 1 takes request 3: `count[1] = 2` and `free_at[1] = 4 + 3 = 7`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [6, 7, 6],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "out", 1: "found", 2: "out" },
            },
            {
              kind: "array",
              label: "count",
              values: [1, 2, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 1: "found" },
            },
            { kind: "calc", left: "6", op: "≤", right: "4", result: "False", verdictText: "busy → try the next server" },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "server 1 is free" },
            { kind: "calc", label: "free_at[1]", left: "4", op: "+", right: "3", result: "7" },
          ],
        },
        {
          title: "Request 4 is dropped",
          body:
            "`t = 5`, start at `4 % 3 = 1`. The scan tries 1, then 2, then 0 - every `free_at` is above 5 (the smallest is 6).\n\nNo server can take it, so the request is discarded.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free_at",
              values: [6, 7, 6],
              indexLabels: ["s0", "s1", "s2"],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", label: "min(free_at)", left: "6", op: ">", right: "5", result: "True", verdictText: "every server is busy → dropped" },
          ],
        },
        {
          title: "Most requests: server 1",
          body:
            "`count = [1, 2, 1]`, so `best = 2` and the only server with 2 requests is server 1.\n\nReturn `[1]`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 2, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "[1]", sub: "O(n·k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "heap-sorted-free",
      name: "Busy heap + sorted free list",
      tagline: "Release finished servers through a heap and pick with a binary search.",
      time: "O(n·k) worst case",
      space: "O(k)",
      pseudocode: [
        "free = sorted ids of idle servers",
        "busy = min-heap of (end time, server)",
        "for each request i at time t with duration d:",
        "    release servers while busy[0].end <= t",
        "    if free is empty: drop the request",
        "    pos = bisect_left(free, i % k)",
        "    s = free.pop(pos % len(free))",
        "    count[s] += 1",
        "    push (t + d, s) onto busy",
        "best = max(count)",
        "return [s for s in range(k) if count[s] == best]",
      ],
      code: `import heapq
from bisect import insort, bisect_left

def busiest_servers(k, arrival, load):
    free = list(range(k))
    busy = []
    count = [0] * k
    for i, (t, dur) in enumerate(zip(arrival, load)):
        while busy and busy[0][0] <= t:
            _, s = heapq.heappop(busy)
            insort(free, s)
        if not free:
            continue
        pos = bisect_left(free, i % k) % len(free)
        s = free.pop(pos)
        count[s] += 1
        heapq.heappush(busy, (t + dur, s))
    best = max(count)
    return [s for s in range(k) if count[s] == best]`,
      steps: [
        {
          title: "Idle servers sorted, busy servers in a heap",
          body:
            "Instead of rescanning `free_at`, keep two structures: a sorted list `free` of idle server ids and a min-heap `busy` of `(end time, server)`.\n\nThe heap always exposes the server that finishes first, so releasing finished servers costs O(log k) each instead of a full scan.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "free (sorted)", values: [0, 1, 2] },
            { kind: "hash", label: "busy heap · key = end time", entries: [], emptyHint: "no busy servers" },
            { kind: "vars", items: [{ name: "count", value: "[0, 0, 0]" }] },
          ],
        },
        {
          title: "Request 0: first free id ≥ 0",
          body:
            "`start = i % k = 0`. `bisect_left(free, 0)` gives the position of the first id ≥ 0 - here position 0.\n\nThe `% len(free)` only matters when every free id is smaller than start: then we wrap to the front.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "free (sorted)",
              values: [0, 1, 2],
              states: { 0: "compare" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "pos", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Server 0 takes it, ends at 6",
          body:
            "Pop position 0: server 0 is now busy. `count[0] = 1`, and it will be free again at `1 + 5 = 6`, pushed onto the busy heap as `(6, 0)`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "free (sorted)",
              values: [0, 1, 2],
              states: { 0: "found" },
              caption: "server 0 pops out → free = [1, 2]",
            },
            { kind: "hash", label: "busy heap · key = end time", entries: [{ key: "6", value: "server 0", state: "new" }] },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "[1, 0, 0]" }] },
          ],
        },
        {
          title: "Request 1: nothing finished yet",
          body:
            "`t = 2`. The earliest end time is 6, and `6 <= 2` is false, so the while loop releases nothing.\n\n`free` is still `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "busy heap · key = end time", entries: [{ key: "6", value: "server 0", state: "active" }] },
            { kind: "calc", left: "6", op: "≤", right: "2", result: "False", verdictText: "no server to release" },
            { kind: "array", label: "free (sorted)", values: [1, 2] },
          ],
        },
        {
          title: "Request 1 → server 1, ends at 4",
          body:
            "`start = 1 % 3 = 1`. `bisect_left([1, 2], 1) = 0` → pop server 1.\n\n`count[1] = 1`, and `(2 + 2, 1) = (4, 1)` joins the heap, which now has its minimum at 4.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "free (sorted)",
              values: [1, 2],
              states: { 0: "found" },
              caption: "server 1 pops out → free = [2]",
            },
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "4", value: "server 1", state: "new" },
                { key: "6", value: "server 0" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "count", value: "[1, 1, 0]" }] },
          ],
        },
        {
          title: "Request 2 → server 2, ends at 6",
          body:
            "`t = 3`, start 2. The earliest end is 4 > 3, so nothing is released. `bisect_left([2], 2) = 0` → server 2.\n\n`count[2] = 1`, and the heap gains `(6, 2)`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "free (sorted)", values: [2], states: { 0: "found" } },
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "4", value: "server 1" },
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "False", verdictText: "no server to release" },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "[1, 1, 1]" }] },
          ],
        },
        {
          title: "t = 4 releases server 1",
          body:
            "Request 3 arrives at `t = 4`. Now `busy[0] = (4, 1)` and `4 <= 4` - server 1 is free.\n\nPop it and insert it back into the sorted list: `free = [1]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "4", value: "server 1", state: "found" },
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "release server 1" },
            { kind: "array", label: "free (sorted)", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Request 3 → server 1 again",
          body:
            "`start = 3 % 3 = 0`. `bisect_left([1], 0) = 0` → server 1 is the first free id ≥ 0, so it takes a second request.\n\n`count[1] = 2`, and it ends at `4 + 3 = 7`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "free (sorted)", values: [1], states: { 0: "found" }, caption: "free is empty afterwards" },
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2" },
                { key: "7", value: "server 1", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            { kind: "vars", items: [{ name: "count", value: "[1, 2, 1]" }] },
          ],
        },
        {
          title: "Request 4: every server busy → drop",
          body:
            "`t = 5`, start `4 % 3 = 1`. The earliest end is 6 > 5, so nothing is released - and `free` is empty.\n\nThe request is skipped.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2" },
                { key: "7", value: "server 1" },
              ],
            },
            { kind: "calc", left: "6", op: "≤", right: "5", result: "False", verdictText: "nothing released" },
            { kind: "array", label: "free (sorted)", values: [], caption: "empty → continue" },
          ],
        },
        {
          title: "Most requests: server 1",
          body:
            "`count = [1, 2, 1]` → `[1]`.\n\nThe heap made releases cheap, but `insort` and `pop` still shift a list of up to k ids. The next approach removes that cost.",
          pseudoLine: 11,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "With a balanced tree",
            text: "A sorted container such as sortedcontainers.SortedList makes insert and pop O(log k) too, giving O(n log k) without changing the shape of the code.",
          },
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 2, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "[1]", sub: "the server that handled the most requests" },
          ],
        },
      ],
    },
    {
      id: "two-free-heaps",
      name: "Two free heaps",
      tagline: "Split free servers at i % k: the successor is just the top of a heap.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "busy = min-heap of (end time, server)",
        "after = heap of free servers with id >= i % k",
        "before = heap of free servers with id < i % k",
        "for each request i at time t with duration d:",
        "    if i % k == 0: move every server from before to after",
        "    release finished servers into before or after",
        "    if both heaps are empty: drop the request",
        "    s = pop the smallest from after, or from before if after is empty",
        "    count[s] += 1",
        "    push (t + d, s) onto busy",
        "best = max(count)",
        "return [s for s in range(k) if count[s] == best]",
      ],
      code: `import heapq

def busiest_servers(k, arrival, load):
    count = [0] * k
    busy, after, before = [], list(range(k)), []
    for i, (t, dur) in enumerate(zip(arrival, load)):
        if i % k == 0:
            while before:
                heapq.heappush(after, heapq.heappop(before))
        while busy and busy[0][0] <= t:
            _, s = heapq.heappop(busy)
            heapq.heappush(before if s < i % k else after, s)
        if not after and not before:
            continue
        s = heapq.heappop(after if after else before)
        count[s] += 1
        heapq.heappush(busy, (t + dur, s))
    best = max(count)
    return [s for s in range(k) if count[s] == best]`,
      steps: [
        {
          title: "Split the free servers at the start",
          body:
            "The round-robin rule is: take the smallest free id ≥ `start = i % k`, or - if none exists - the smallest free id overall (wrap around).\n\nSo keep two heaps: `after` (ids ≥ start) and `before` (ids < start). The pick is always `min(after)` when `after` is non-empty, else `min(before)`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "busy heap · key = end time", entries: [], emptyHint: "nothing busy yet" },
            { kind: "array", label: "after heap", values: [0, 1, 2], caption: "free ids ≥ start" },
            { kind: "array", label: "before heap", values: [], caption: "free ids < start - empty at the start" },
          ],
        },
        {
          title: "Request 0 wraps to start 0",
          body:
            "`i % k = 0 % 3 = 0`. A new round begins, so every free server is ≥ start: move everything from `before` to `after`.\n\n`before` is already empty - nothing moves.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why the split works",
            text: "Each released server enters before or after once, and a wrap moves it from before to after once - every heap operation is O(log k), so the whole run is O(n log k).",
          },
          visual: [
            { kind: "array", label: "after heap", values: [0, 1, 2] },
            { kind: "array", label: "before heap", values: [] },
            { kind: "vars", items: [{ name: "start", value: "0" }] },
          ],
        },
        {
          title: "Request 0 → server 0, ends at 6",
          body:
            "No busy servers, so nothing to release. `min(after) = 0` is popped: `count[0] = 1` and `(1 + 5, 0) = (6, 0)` joins the busy heap.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "after heap", values: [0, 1, 2], states: { 0: "found" }, caption: "0 is popped → after = [1, 2]" },
            { kind: "array", label: "before heap", values: [] },
            { kind: "hash", label: "busy heap · key = end time", entries: [{ key: "6", value: "server 0", state: "new" }] },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "[1, 0, 0]" }] },
          ],
        },
        {
          title: "Request 1 → server 1, ends at 4",
          body:
            "`t = 2`, start 1. Earliest end time 6 > 2, so nothing is released. `after = [1, 2]`, so pop 1.\n\n`count[1] = 1` and `(2 + 2, 1) = (4, 1)` joins the heap.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "after heap", values: [1, 2], states: { 0: "found" }, caption: "1 is popped → after = [2]" },
            { kind: "array", label: "before heap", values: [] },
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "4", value: "server 1", state: "new" },
                { key: "6", value: "server 0" },
              ],
            },
            { kind: "calc", left: "6", op: "≤", right: "2", result: "False", verdictText: "nothing to release" },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "count", value: "[1, 1, 0]" }] },
          ],
        },
        {
          title: "Request 2 → server 2, ends at 6",
          body:
            "`t = 3`, start 2. Earliest end 4 > 3 - no release. `after = [2]` → pop 2.\n\n`count[2] = 1`, and the heap gains `(6, 2)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "after heap", values: [2], states: { 0: "found" }, caption: "2 is popped → after = []" },
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "4", value: "server 1" },
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "False", verdictText: "nothing to release" },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "count", value: "[1, 1, 1]" }] },
          ],
        },
        {
          title: "Request 3 wraps to start 0",
          body:
            "Request 3 gives `i % k = 3 % 3 = 0`, so a new round begins and `before` would be merged into `after`.\n\n`before` is empty right now, so the heaps are unchanged.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "after heap", values: [] },
            { kind: "array", label: "before heap", values: [] },
            { kind: "vars", items: [{ name: "start", value: "0" }] },
          ],
        },
        {
          title: "Release server 1 (ends at 4)",
          body:
            "`t = 4`. The busy heap's minimum is `(4, 1)` and `4 <= 4` - server 1 finished.\n\nIt is pushed into `after` because `1 >= i % k = 0`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "4", value: "server 1", state: "found" },
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "release server 1" },
            { kind: "array", label: "after heap", values: [1], states: { 0: "active" } },
            { kind: "array", label: "before heap", values: [] },
          ],
        },
        {
          title: "Request 3 → server 1 again",
          body:
            "`after` is non-empty, so pop its minimum: server 1. `count[1] = 2` and it ends at `4 + 3 = 7`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "after heap", values: [1], states: { 0: "found" }, caption: "1 is popped → after = []" },
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2" },
                { key: "7", value: "server 1", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            { kind: "vars", items: [{ name: "count", value: "[1, 2, 1]" }] },
          ],
        },
        {
          title: "Request 4: both heaps empty → drop",
          body:
            "`t = 5`, start `4 % 3 = 1`. Earliest end time 6 > 5, so nothing is released, and both `after` and `before` are empty.\n\nNo free server - the request is dropped.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "busy heap · key = end time",
              entries: [
                { key: "6", value: "server 0" },
                { key: "6", value: "server 2" },
                { key: "7", value: "server 1" },
              ],
            },
            { kind: "calc", left: "6", op: "≤", right: "5", result: "False", verdictText: "nothing released" },
            { kind: "array", label: "after heap", values: [] },
            { kind: "array", label: "before heap", values: [] },
          ],
        },
        {
          title: "Most requests: server 1",
          body:
            "`count = [1, 2, 1]` → `[1]`.\n\nEvery server is pushed and popped from a heap only a constant number of times per request, so the whole simulation is O(n log k).",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 2, 1],
              indexLabels: ["s0", "s1", "s2"],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "[1]", sub: "O(n log k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
