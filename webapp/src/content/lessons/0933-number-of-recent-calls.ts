import type { Lesson } from "../../lib/types";

export const numberOfRecentCalls: Lesson = {
  question: 933,
  statement:
    "Design a `RecentCounter` class: `ping(t)` records a call at time `t` (always strictly increasing) and returns how many calls fall inside the inclusive window `[t - 3000, t]`.",
  example: {
    input: 'ops = ["RecentCounter", "ping", "ping", "ping", "ping"], args = [[], [1], [100], [3001], [3002]]',
    output: "[null, 1, 2, 3, 3]",
    explanation:
      "At t = 3002 the window is [2, 3002]: the call at 1 expires, leaving 100, 3001 and 3002 → 3.",
  },
  tags: ["Queue", "Design", "Binary Search"],
  approaches: [
    {
      id: "rescan-every-call",
      name: "Rescan every call",
      tagline: "Keep all pings in a list and recount the window from scratch on each ping.",
      time: "O(n) per ping",
      space: "O(n)",
      pseudocode: [
        "calls = []",
        "ping(t):",
        "    calls.append(t)",
        "    start = t - 3000",
        "    count = 0",
        "    for c in calls:",
        "        if c >= start: count += 1",
        "    return count",
      ],
      code: `class RecentCounter:
    def __init__(self):
        self.calls = []

    def ping(self, t):
        self.calls.append(t)
        start = t - 3000
        count = 0
        for c in self.calls:
            if c >= start:
                count += 1
        return count`,
      steps: [
        {
          title: "Nothing stored yet",
          body:
            "`RecentCounter()` starts with an empty list of calls. Each `ping(t)` will append `t` and then re-scan **everything** - the most literal design.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "calls", values: [], caption: "empty" },
            { kind: "vars", items: [{ name: "window", value: "[t − 3000, t]" }] },
          ],
        },
        {
          title: "ping(1): append 1",
          body: "The first call arrives at time 1 and is appended: `calls = [1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "calls", values: [1], pointers: [{ name: "t", index: 0 }] },
            { kind: "vars", items: [{ name: "t", value: "1" }] },
          ],
        },
        {
          title: "start = 1 − 3000 = −2999",
          body:
            "The window is `[t - 3000, t]`, so compute its left edge before looking at any call: `1 − 3000 = −2999`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calls", values: [1] },
            { kind: "calc", left: "1", op: "−", right: "3000", result: "−2999" },
          ],
        },
        {
          title: "1 ≥ −2999 → count = 1",
          body:
            "Scan the only call: `1` is inside `[−2999, 1]`, so `count` becomes 1 and `ping(1)` returns 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "start", value: "−2999" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "ping(100): start = −2900",
          body:
            "100 is appended (`calls = [1, 100]`) and the left edge moves: `100 − 3000 = −2900`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calls", values: [1, 100], pointers: [{ name: "t", index: 1 }] },
            { kind: "calc", left: "100", op: "−", right: "3000", result: "−2900" },
          ],
        },
        {
          title: "Both calls pass → 2",
          body:
            "The scan tests `1 ≥ −2900` and `100 ≥ −2900`: both pass, so it returns 2. Notice it re-reads 1 even though nothing about 1 changed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "1 ≥ −2900", value: "true" },
                { name: "100 ≥ −2900", value: "true" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "ping(3001): start = 1",
          body:
            "Append 3001 and compute `3001 − 3000 = 1`. The window is `[1, 3001]` - the call at 1 sits exactly on the edge.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calls", values: [1, 100, 3001], pointers: [{ name: "t", index: 2 }] },
            { kind: "calc", left: "3001", op: "−", right: "3000", result: "1" },
          ],
        },
        {
          title: "Edge included: 1 ≥ 1 → 3",
          body:
            "The test is `>=`, not `>`: `1` still counts. All three calls pass and `ping(3001)` returns 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "1 ≥ 1", value: "true" },
                { name: "count", value: "3" },
              ],
            },
          ],
        },
        {
          title: "ping(3002): start = 2",
          body:
            "Append 3002 → `calls = [1, 100, 3001, 3002]`; the left edge is now `3002 − 3000 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "calls", values: [1, 100, 3001, 3002], pointers: [{ name: "t", index: 3 }] },
            { kind: "calc", left: "3002", op: "−", right: "3000", result: "2" },
          ],
        },
        {
          title: "First compare: 1 < 2 → expired",
          body:
            "The scan starts at the oldest call. `c = 1` and `1 < 2`, so this call is outside the window and is skipped. The counter never forgets it though - the next ping will scan it again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              states: { 0: "out" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "start", value: "2" },
                { name: "c ≥ start", value: "false" },
              ],
            },
          ],
        },
        {
          title: "The rest pass → return 3",
          body:
            "`100 ≥ 2`, `3001 ≥ 2`, `3002 ≥ 2` → `count = 3`. Across the four pings the returns are `1, 2, 3, 3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              states: { 0: "out", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "answer", label: "return", value: "[null, 1, 2, 3, 3]", sub: "ping returns 1, 2, 3, 3" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the start",
      tagline: "Times only grow, so the calls in the window are a sorted suffix - bisect to find where it begins.",
      time: "O(log n) per ping",
      space: "O(n)",
      pseudocode: [
        "calls = []          # t only grows → sorted",
        "ping(t):",
        "    calls.append(t)",
        "    start = t - 3000",
        "    i = first index with calls[i] >= start",
        "    return len(calls) - i",
      ],
      code: `from bisect import bisect_left

class RecentCounter:
    def __init__(self):
        self.calls = []

    def ping(self, t):
        self.calls.append(t)
        start = t - 3000
        i = bisect_left(self.calls, start)
        return len(self.calls) - i`,
      steps: [
        {
          title: "The window is a suffix",
          body:
            "`t` strictly increases, so `calls` is always sorted. Everything inside `[t − 3000, t]` is one contiguous block at the end - find where that block starts and the count is `len(calls) - i`.\n\n`bisect_left` finds the first index whose value is `>= start`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              window: { from: 1, to: 3 },
              caption: "for t = 3002 the window keeps indices 1..3",
            },
          ],
        },
        {
          title: "ping(3002): append",
          body:
            "The call at 3002 joins the end: `calls = [1, 100, 3001, 3002]` - still sorted, because 3002 is the largest time so far.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              pointers: [{ name: "new", index: 3 }],
            },
          ],
        },
        {
          title: "start = 3002 − 3000 = 2",
          body: "Compute the left edge: `3002 − 3000 = 2`. We need the first call with time `>= 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "calls", values: [1, 100, 3001, 3002] },
            { kind: "calc", left: "3002", op: "−", right: "3000", result: "2" },
          ],
        },
        {
          title: "Search: mid = (0 + 3) // 2 = 1",
          body:
            "Binary search on `lo = 0`, `hi = 3` (inclusive). The middle index is `(0 + 3) // 2 = 1`, and `calls[1] = 100`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "hi", index: 3, tone: "muted" },
              ],
            },
            { kind: "calc", left: "(0 + 3)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "calls[1]", value: "100", state: "active" }] },
          ],
        },
        {
          title: "100 ≥ 2 → hi = 0",
          body:
            "`calls[1] = 100` is `>= 2`, and the array is sorted - so index 1 and everything right of it is too large to be the first. Move `hi` to `mid − 1 = 0`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              states: { 1: "visited" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "calls[mid]", value: "100" },
                { name: "100 ≥ 2", value: "true" },
                { name: "hi", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 0) // 2 = 0",
          body: "The range is now just index 0. `calls[0] = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              states: { 1: "visited" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 0, tone: "muted" },
              ],
            },
            { kind: "calc", left: "(0 + 0)", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "calls[0]", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 < 2 → lo = 1",
          body:
            "`calls[0] = 1` is below `start = 2`, so index 0 and everything left of it is too small. Move `lo` to `mid + 1 = 1` - now `lo = 1 > hi = 0`, and the search ends.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              states: { 0: "out", 1: "visited" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "calls[0]", value: "1" },
                { name: "1 ≥ 2", value: "false" },
                { name: "lo", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 → return 4 − 1 = 3",
          body:
            "The first index with `calls[i] >= 2` is 1 (the call at 100). Count the suffix: `len(calls) - i = 4 − 1 = 3` - the calls 100, 3001 and 3002.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: [1, 100, 3001, 3002],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "answer", label: "return", value: "[null, 1, 2, 3, 3]", sub: "ping returns 1, 2, 3, 3" },
          ],
        },
      ],
    },
    {
      id: "queue",
      name: "Queue",
      tagline: "One deque in arrival order: pop the front while it is too old, then the length is the answer.",
      time: "O(1) amortized per ping",
      space: "O(w), w = calls in the last 3000 ms",
      pseudocode: [
        "q = deque()",
        "ping(t):",
        "    q.append(t)",
        "    while q[0] < t - 3000:",
        "        q.popleft()",
        "    return len(q)",
      ],
      code: `from collections import deque

class RecentCounter:
    def __init__(self):
        self.q = deque()

    def ping(self, t):
        self.q.append(t)
        while self.q[0] < t - 3000:
            self.q.popleft()
        return len(self.q)`,
      steps: [
        {
          title: "The queue is the window",
          body:
            "Keep the calls in a `deque` in arrival order: oldest at the front, newest at the back. The window `[t − 3000, t]` is always a suffix of the queue.\n\nSo when the front is too old, pop it. Whatever remains is exactly the recent calls - no scanning at all.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "queue", label: "q", items: [], frontLabel: "front", backLabel: "back" },
            { kind: "vars", items: [{ name: "window", value: "[t − 3000, t]" }] },
          ],
        },
        {
          title: "ping(1): edge −2999, keep 1",
          body:
            "Append 1, then compute the left edge `1 − 3000 = −2999`. The front is 1, and `1 < −2999` is false, so nothing is popped: `len(q) = 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "calc", left: "1", op: "−", right: "3000", result: "−2999" },
            {
              kind: "vars",
              items: [
                { name: "front", value: "1" },
                { name: "front < edge", value: "false" },
                { name: "len", value: "1" },
              ],
            },
          ],
        },
        {
          title: "ping(100): edge −2900, keep both",
          body:
            "Append 100 → `q = [1, 100]`. Edge: `100 − 3000 = −2900`. The front 1 is not less than that, so no pops: it returns 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }, { value: "100" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "calc", left: "100", op: "−", right: "3000", result: "−2900" },
            { kind: "vars", items: [{ name: "len", value: "2" }] },
          ],
        },
        {
          title: "ping(3001): edge 1, keep all",
          body:
            "Append 3001 → `q = [1, 100, 3001]`. Edge: `3001 − 3000 = 1`. The front call is exactly 1 and `1 < 1` is false - the left edge is inclusive - so nothing pops: it returns 3.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }, { value: "100" }, { value: "3001" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "calc", left: "3001", op: "−", right: "3000", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "front", value: "1" },
                { name: "front < edge", value: "false" },
                { name: "len", value: "3" },
              ],
            },
          ],
        },
        {
          title: "ping(3002): append 3002",
          body: "The next call arrives: `q = [1, 100, 3001, 3002]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1" }, { value: "100" }, { value: "3001" }, { value: "3002" }],
              frontLabel: "front",
              backLabel: "back",
            },
          ],
        },
        {
          title: "Compute the edge: 3002 − 3000 = 2",
          body: "Before popping anything, compute the window's left edge: `3002 − 3000 = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "queue", label: "q", items: [{ value: "1" }, { value: "100" }, { value: "3001" }, { value: "3002" }], frontLabel: "front", backLabel: "back" },
            { kind: "calc", left: "3002", op: "−", right: "3000", result: "2" },
          ],
        },
        {
          title: "front 1 < 2 → expired, pop",
          body:
            "The front call is 1, and `1 < 2`, so it is outside the window: `popleft()` removes it and the queue becomes `[100, 3001, 3002]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "1", state: "out" }, { value: "100" }, { value: "3001" }, { value: "3002" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "vars",
              items: [
                { name: "front", value: "1" },
                { name: "1 < 2", value: "true" },
                { name: "action", value: "popleft", state: "active" },
              ],
            },
          ],
        },
        {
          title: "100 ≥ 2 → stop; return 3",
          body:
            "The new front is 100, and `100 < 2` is false - the while loop stops. `len(q) = 3`, so `ping(3002)` returns 3.\n\nEach call enters and leaves the queue at most once, so all pings together are `O(n)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "queue",
              label: "q",
              items: [{ value: "100" }, { value: "3001" }, { value: "3002" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "vars", items: [{ name: "len", value: "3" }] },
            { kind: "answer", label: "return", value: "[null, 1, 2, 3, 3]", sub: "ping returns 1, 2, 3, 3" },
          ],
        },
      ],
    },
  ],
};
