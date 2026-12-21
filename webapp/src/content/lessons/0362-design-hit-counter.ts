import type { Lesson } from "../../lib/types";

export const designHitCounter: Lesson = {
  question: 362,
  statement:
    "Design a hit counter. `hit(timestamp)` records one hit at that second, and `getHits(timestamp)` returns how many hits landed in the last 300 seconds. A hit exactly 300 seconds old has already expired - only hits with `t > timestamp - 300` count.",
  example: {
    input: "hit(1), hit(2), hit(3), getHits(4), hit(300), getHits(300), getHits(301)",
    output: "[3, 4, 3]",
    explanation:
      "At second 4 the three hits are fresh, so the first query returns 3. The hit at 300 joins them, so getHits(300) returns 4. At 301 the hit at 1 is exactly 300 seconds old and expires, leaving 3.",
  },
  tags: ["Design", "Queue", "Array"],
  approaches: [
    {
      id: "all-hits-scan",
      name: "Store every hit",
      tagline: "Append each timestamp to a list and rescan the whole list on every query.",
      time: "O(1) hit · O(n) getHits",
      space: "O(n)",
      pseudocode: [
        "hits = []                     # every timestamp ever recorded",
        "hit(timestamp):",
        "    hits.append(timestamp)",
        "getHits(timestamp):",
        "    cutoff = timestamp - 300   # a hit must be strictly newer",
        "    total = 0",
        "    for t in hits:",
        "        if t > cutoff:",
        "            total += 1",
        "    return total",
      ],
      code: `class HitCounter:
    def __init__(self):
        self.hits = []
    def hit(self, timestamp):
        self.hits.append(timestamp)
    def getHits(self, timestamp):
        cutoff = timestamp - 300
        total = 0
        for t in self.hits:
            if t > cutoff:
                total += 1
        return total`,
      steps: [
        {
          title: "Three hits arrive",
          body:
            "The most literal design: one list holds every timestamp ever recorded, and `hit` does nothing but append.\n\nAfter `hit(1), hit(2), hit(3)` the list is `[1, 2, 3]` - nothing is grouped, nothing is dropped.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "hits", values: [1, 2, 3], caption: "one entry per hit" },
          ],
        },
        {
          title: "getHits(4): compute the cutoff",
          body:
            "Before counting anything, work out which hits are still alive. A hit at time `t` counts only if `t > timestamp - 300`.\n\n`cutoff = 4 - 300 = -296`, so every hit must be strictly newer than -296.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "hits", values: [1, 2, 3] },
            { kind: "calc", label: "cutoff", left: "4", op: "−", right: "300", result: "−296" },
          ],
        },
        {
          title: "Scan: all three pass",
          body:
            "Walk the list and test each entry against the cutoff. Even the oldest hit passes: `1 > -296` is true, and 2 and 3 are even newer.\n\n`total` ends at 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hits",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "−296",
              result: "True",
              verdict: "match",
              verdictText: "the oldest hit is still inside the window",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "hit(300) joins the list",
          body:
            "A new hit is just another entry - the list becomes `[1, 2, 3, 300]`. Nothing is expired yet: expiry only ever happens inside `getHits`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hits",
              values: [1, 2, 3, 300],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "getHits(300): cutoff = 0",
          body:
            "`cutoff = 300 - 300 = 0`. A hit at second 0 would now be expired, but the oldest stored hit is at 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "hits", values: [1, 2, 3, 300] },
            { kind: "calc", label: "cutoff", left: "300", op: "−", right: "300", result: "0" },
          ],
        },
        {
          title: "Four hits > 0 → 4",
          body:
            "1, 2, 3 and 300 are all strictly greater than 0, so all four count. Return 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hits",
              values: [1, 2, 3, 300],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "getHits(301): cutoff = 1",
          body:
            "One second later: `cutoff = 301 - 300 = 1`. The boundary now matters - a hit must be **strictly** greater than 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "hits", values: [1, 2, 3, 300] },
            { kind: "calc", label: "cutoff", left: "301", op: "−", right: "300", result: "1" },
          ],
        },
        {
          title: "The hit at 1 expires",
          body:
            "`1 > 1` is false: the hit at second 1 is exactly 300 seconds old and falls out of the window. The other three stay.\n\n`total = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hits",
              values: [1, 2, 3, 300],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "1",
              result: "False",
              verdictText: "exactly 300 seconds old → expired",
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return [3, 4, 3]",
          body:
            "The three queries returned 3, 4 and 3 - correct, but every `getHits` rescanned the entire list, and the list only ever grows.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[3, 4, 3]",
              sub: "getHits(4) · getHits(300) · getHits(301)",
            },
          ],
        },
      ],
    },
    {
      id: "circular-buckets",
      name: "Circular bucket array",
      tagline: "300 fixed buckets indexed by second % 300 - each remembers its timestamp and count, so memory never grows.",
      time: "O(1) hit · O(300) getHits",
      space: "O(300)",
      pseudocode: [
        "times = [0] * 300            # times[i]: second stored in bucket i",
        "counts = [0] * 300           # counts[i]: hits at that second",
        "hit(timestamp):",
        "    i = timestamp % 300     # one fixed bucket per second",
        "    if times[i] != timestamp:   # bucket holds an older second",
        "        times[i] = timestamp",
        "        counts[i] = 1",
        "    else:",
        "        counts[i] += 1",
        "getHits(timestamp):",
        "    total = 0",
        "    for i in range(300):",
        "        if timestamp - times[i] < 300:   # inside the window",
        "            total += counts[i]",
        "    return total",
      ],
      code: `class HitCounter:
    def __init__(self):
        self.times = [0] * 300
        self.counts = [0] * 300
    def hit(self, timestamp):
        i = timestamp % 300
        if self.times[i] != timestamp:
            self.times[i] = timestamp
            self.counts[i] = 1
        else:
            self.counts[i] += 1
    def getHits(self, timestamp):
        total = 0
        for i in range(300):
            if timestamp - self.times[i] < 300:
                total += self.counts[i]
        return total`,
      steps: [
        {
          title: "300 buckets, reused forever",
          body:
            "At any moment only 300 seconds can be alive, so 300 slots are enough. A timestamp maps to exactly one slot: `i = timestamp % 300` - second 301 reuses the slot of second 1.\n\nEach bucket remembers which second it currently holds and how many hits that second had.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [],
              emptyHint: "all 300 buckets: time 0, count 0",
            },
          ],
        },
        {
          title: "hit(1): 1 % 300 = 1",
          body:
            "Compute the bucket index first: `1 % 300 = 1`, so second 1 belongs to bucket 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "bucket", left: "1", op: "%", right: "300", result: "1" },
            {
              kind: "hash",
              label: "buckets",
              entries: [],
              emptyHint: "bucket 1 still holds time 0",
            },
          ],
        },
        {
          title: "Bucket 1 is stale → store time 1",
          body:
            "The bucket's timestamp is `0`, not `1`, so whatever it held is older than the whole window. Overwrite it: `times[1] = 1` and `counts[1] = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [{ key: "bucket 1", value: "time 1 · count 1", state: "new" }],
            },
          ],
        },
        {
          title: "hit(2), hit(3) fill buckets 2 and 3",
          body:
            "Each second takes its own bucket: `2 % 300 = 2` and `3 % 300 = 3`. Both were empty, so each gets time = itself, count = 1.\n\nIf a second hit landed on the same timestamp, `times[i]` would already match and the `else` branch would just bump the count.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 1", value: "time 1 · count 1" },
                { key: "bucket 2", value: "time 2 · count 1", state: "new" },
                { key: "bucket 3", value: "time 3 · count 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "getHits(4): age of bucket 1",
          body:
            "A bucket is inside the window when its age is under 300: `timestamp - times[i] < 300`.\n\nStart with the oldest: `4 - 1 = 3`, far below 300, so bucket 1 is fresh.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "age of bucket 1",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 < 300 → fresh",
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 1", value: "time 1 · count 1", state: "active" },
                { key: "bucket 2", value: "time 2 · count 1" },
                { key: "bucket 3", value: "time 3 · count 1" },
              ],
            },
          ],
        },
        {
          title: "All three fresh → total 3",
          body:
            "`4 - 2 = 2` and `4 - 3 = 1` are fresh too, and untouched buckets have count 0. Sum the counts: `1 + 1 + 1 = 3`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 1", value: "count 1", state: "found" },
                { key: "bucket 2", value: "count 1", state: "found" },
                { key: "bucket 3", value: "count 1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "hit(300): 300 % 300 = 0",
          body:
            "Compute the index: `300 % 300 = 0`. Bucket 0 last held second 0 with count 0, so it is stale - overwrite it with `time 300 · count 1`.\n\nBucket 1 still holds second 1: nothing is deleted, the age check ignores stale buckets later.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "bucket", left: "300", op: "%", right: "300", result: "0" },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "time 300 · count 1", state: "new" },
                { key: "bucket 1", value: "time 1 · count 1" },
                { key: "bucket 2", value: "time 2 · count 1" },
                { key: "bucket 3", value: "time 3 · count 1" },
              ],
            },
          ],
        },
        {
          title: "getHits(300): oldest age = 299",
          body:
            "`300 - 1 = 299 < 300` - bucket 1 survives by one second. Every bucket is fresh, so the total is `1 + 1 + 1 + 1 = 4`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "age of bucket 1",
              left: "300",
              op: "−",
              right: "1",
              result: "299",
              verdict: "match",
              verdictText: "299 < 300 → still inside",
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "getHits(301): age = 300 → expired",
          body:
            "`301 - 1 = 300`, and `300 < 300` is false - bucket 1 sits exactly on the boundary and is skipped, so its count is not added.\n\n`total = 1 + 1 + 1 = 3`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "age of bucket 1",
              left: "301",
              op: "−",
              right: "1",
              result: "300",
              verdict: "too-big",
              verdictText: "not < 300 → skip bucket 1",
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "bucket 0", value: "time 300 · count 1", state: "found" },
                { key: "bucket 1", value: "time 1 · count 1", state: "muted" },
                { key: "bucket 2", value: "time 2 · count 1", state: "found" },
                { key: "bucket 3", value: "time 3 · count 1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return [3, 4, 3]",
          body:
            "Same answers as the list scan, but each query touches at most 300 buckets and the memory never grows - even after a billion hits.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[3, 4, 3]",
              sub: "O(1) hit · O(300) query · O(300) space",
            },
          ],
        },
      ],
    },
    {
      id: "deque-running-total",
      name: "Queue + running total",
      tagline: "Keep only the live window in a deque of (timestamp, count) pairs and maintain the total as entries enter and leave.",
      time: "O(1) amortized",
      space: "O(300)",
      pseudocode: [
        "window = deque()            # [timestamp, count], oldest first",
        "total = 0",
        "hit(timestamp):",
        "    getHits(timestamp)      # expire first",
        "    if window and window[-1][0] == timestamp:",
        "        window[-1][1] += 1  # merge same second",
        "    else:",
        "        window.append([timestamp, 1])",
        "    total += 1",
        "getHits(timestamp):",
        "    while window and window[0][0] <= timestamp - 300:",
        "        total -= window.popleft()[1]",
        "    return total",
      ],
      code: `from collections import deque
class HitCounter:
    def __init__(self):
        self.window = deque()   # [timestamp, count], oldest first
        self.total = 0
    def hit(self, timestamp):
        self.getHits(timestamp)
        if self.window and self.window[-1][0] == timestamp:
            self.window[-1][1] += 1
        else:
            self.window.append([timestamp, 1])
        self.total += 1
    def getHits(self, timestamp):
        while self.window and self.window[0][0] <= timestamp - 300:
            self.total -= self.window.popleft()[1]
        return self.total`,
      steps: [
        {
          title: "Only the live window is kept",
          body:
            "Instead of every hit or every bucket, keep a deque of `[timestamp, count]` pairs - oldest at the front - plus a running `total`.\n\nWhen a second leaves the window, its count is subtracted once. No query ever rescans anything.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "window", values: [] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "hit(1): expire, then append",
          body:
            "`hit` first calls `getHits(timestamp)`, so old entries are removed before the new one arrives. Nothing can expire at time 1.\n\nThe deque gets `[1, 1]` and `total` becomes 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["[1, 1]"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "hit(2), hit(3): three pairs",
          body:
            "Each new second appends its own pair because the back timestamp differs every time. If a hit repeated the same second, the `if` would merge it into `window[-1][1]` instead.\n\n`total = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["[1, 1]", "[2, 1]", "[3, 1]"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "getHits(4): cutoff = 4 − 300 = −296",
          body:
            "Expiry compares the front timestamp with `timestamp - 300`. Compute the cutoff first: `4 - 300 = -296`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["[1, 1]", "[2, 1]", "[3, 1]"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "cutoff", left: "4", op: "−", right: "300", result: "−296" },
          ],
        },
        {
          title: "Front 1 > −296 → nothing expires",
          body:
            "`1 <= -296` is false, so the while loop stops immediately and no count is subtracted. Return `total = 3`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["[1, 1]", "[2, 1]", "[3, 1]"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "3" }] },
          ],
        },
        {
          title: "hit(300): append [300, 1]",
          body:
            "Expire at 300: the front is 1 and `1 <= 0` is false, so nothing is popped. The back holds 3, not 300, so a new pair is appended.\n\n`total` becomes 4.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["[1, 1]", "[2, 1]", "[3, 1]", "[300, 1]"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "getHits(300): cutoff 0, front stays",
          body:
            "`300 - 300 = 0`, and `1 <= 0` is false - the hit at second 1 is 299 seconds old, still inside. Return 4.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "cutoff", left: "300", op: "−", right: "300", result: "0" },
            { kind: "vars", items: [{ name: "returned", value: "4" }] },
          ],
        },
        {
          title: "getHits(301): cutoff 1 → pop [1, 1]",
          body:
            "`301 - 300 = 1`, and now `1 <= 1` is true: `[1, 1]` is popped and its count subtracted, `total = 4 - 1 = 3`.\n\nThe next front is 2 and `2 <= 1` is false, so the loop stops.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["[1, 1]", "[2, 1]", "[3, 1]", "[300, 1]"],
              states: { 0: "out" },
              pointers: [{ name: "front", index: 1 }],
            },
            { kind: "calc", label: "cutoff", left: "301", op: "−", right: "300", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return [3, 4, 3]",
          body:
            "Each hit is appended once and popped at most once, so over any sequence of calls the work is linear - O(1) amortized per call.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[3, 4, 3]",
              sub: "O(1) amortized · O(300) space",
            },
          ],
        },
      ],
    },
  ],
};
